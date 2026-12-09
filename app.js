/**
 * =====================================================================
 * 【學測英文・全方位自學系統 Core Engine】app.js
 * 支援多年度題庫熱切換、IndexedDB 跨年度單字庫與 SRS 排程、全螢幕精讀視窗
 * =====================================================================
 */
let currentYear = localStorage.getItem('gsat_active_year') || (window.GSAT_YEAR_ORDER && window.GSAT_YEAR_ORDER[0]) || '111';
if (!window.GSAT_YEARS[currentYear]) {
  currentYear = Object.keys(window.GSAT_YEARS)[0] || '111';
}

let SECTIONS_META = [];
let VOCAB_SEED = [];
let QUESTIONS_DATA = [];
let PASSAGES_DATA = [];
let TRANSLATION_DATA = [];
let ESSAY_DATA = {};

function bindYearData(yearKey) {
  const pack = window.GSAT_YEARS[yearKey];
  if (!pack) return false;
  currentYear = yearKey;
  localStorage.setItem('gsat_active_year', yearKey);
  SECTIONS_META = pack.sectionsMeta || [];
  VOCAB_SEED = pack.vocabSeed || [];
  QUESTIONS_DATA = pack.questionsData || [];
  PASSAGES_DATA = pack.passagesData || [];
  TRANSLATION_DATA = pack.translationData || [];
  ESSAY_DATA = pack.essayData || {};
  return true;
}

bindYearData(currentYear);

function getAllYearsVocabSeed() {
  const all = [];
  const keys = window.GSAT_YEAR_ORDER || Object.keys(window.GSAT_YEARS);
  keys.forEach(yk => {
    const pack = window.GSAT_YEARS[yk];
    if (pack && Array.isArray(pack.vocabSeed)) {
      all.push(...pack.vocabSeed);
    }
  });
  return all;
}

/* =====================================================================
   IndexedDB 儲存引擎 (儲存單字勾選狀態 + SRS 複習排程)
   ===================================================================== */
const DB_NAME = 'GSAT111_English_DB';
const DB_VERSION = 1;
const STORE_VOCAB = 'vocab_state';

let dbInstance = null;
let vocabStateMap = {};

// 記錄使用者在本次瀏覽階段中的作答狀態，切換分頁或開啟彈窗時保留作答紀錄
let userAnswersMap = {}; // { 'q1': 'B', 'p_11': 'A', 'p_21': 'C' }
let revealedMap = {};    // { '111::p_banked': true } 記錄題組是否已按下 [公布答案]

function ansKey(rawKey) {
  return `${currentYear}::${rawKey}`;
}
function getAns(rawKey) {
  return userAnswersMap[ansKey(rawKey)];
}
function setAns(rawKey, val) {
  userAnswersMap[ansKey(rawKey)] = val;
}
function delAns(rawKey) {
  delete userAnswersMap[ansKey(rawKey)];
}
function getRev(rawKey) {
  return Boolean(revealedMap[ansKey(rawKey)]);
}
function setRev(rawKey, val) {
  revealedMap[ansKey(rawKey)] = val;
}
function delRev(rawKey) {
  delete revealedMap[ansKey(rawKey)];
}

let activeModePage = localStorage.getItem('gsat_active_page') || 'year'; // 'year' | 'solver'
let solverQuestionText = '';
let solverQuestionType = '詞彙題';
let solverPromptText = '';
let solverSolutionPaste = '';
let solvedPackCache = null;
let solverUploadedImageDataUrl = '';
let solverUploadedImageName = '';
let solverPhotoVisionPromptText = '';

// 全螢幕解題視窗內的作答與子視圖狀態
let solverModalAnswers = {};
let solverModalRevealed = {};
let solverSubView = { mode: 'main', qnum: null }; // 'main' | 'quiz' | 'sent' | 'disc'

function renderYearSelector() {
  const sel = document.getElementById('yearSelector');
  if (!sel) return;
  const yearKeys = window.GSAT_YEAR_ORDER || Object.keys(window.GSAT_YEARS);
  const yearOptions = yearKeys.map(yk => {
    const label = yk === '111' ? '111年學測' : (window.GSAT_YEARS[yk]?.meta?.label || `${yk}年學測`);
    const selected = activeModePage === 'year' && yk === currentYear ? 'selected' : '';
    return `<option value="year:${yk}" ${selected}>${label}</option>`;
  });
  const toolOptions = (window.GSAT_TOOLS || [{ id: 'solver', label: '幫我解題' }]).map(t => {
    const selected = activeModePage === 'solver' && t.id === 'solver' ? 'selected' : '';
    return `<option value="tool:${t.id}" ${selected}>${t.label}</option>`;
  });
  sel.innerHTML = yearOptions.join('') + toolOptions.join('');

  sel.onchange = () => {
    const val = sel.value;
    window.speechSynthesis.cancel();
    resetTtsButtons();
    if (val.startsWith('tool:')) {
      activeModePage = 'solver';
      localStorage.setItem('gsat_active_page', 'solver');
      renderSolverPage();
      return;
    }
    const nextYear = val.replace('year:', '');
    activeModePage = 'year';
    localStorage.setItem('gsat_active_page', 'year');
    if (!bindYearData(nextYear)) return;
    currentSectionId = SECTIONS_META[0] ? SECTIONS_META[0].id : 'sec01_vocab';
    srsSelectedSections.clear();
    setExamChromeVisible(true);
    renderYearSelector();
    renderSectionNav();
    renderMainContent();
    updateDueBadge();
  };
}

function setExamChromeVisible(visible) {
  const secNav = document.getElementById('sectionNav');
  const modeTabs = document.querySelector('.mode-tabs');
  const viewSrs = document.getElementById('viewSrs');
  const viewBank = document.getElementById('viewBank');
  const viewPractice = document.getElementById('viewPractice');
  if (secNav) secNav.classList.toggle('hidden', !visible);
  if (modeTabs) modeTabs.classList.toggle('hidden', !visible);
  if (!visible) {
    if (viewSrs) viewSrs.classList.add('hidden');
    if (viewBank) viewBank.classList.add('hidden');
    if (viewPractice) viewPractice.classList.remove('hidden');
  }
}

function buildPhotoToTextPrompt(qType) {
  return `這是一張「${qType}」的考題圖片／照片。請幫我完整擷取圖片中的所有文字（包含題號、題幹、選項或文章段落）；如果圖片中有情境圖、圖表、漫畫或表情符號等視覺元素，請用清楚客觀的繁體中文描述圖片內容與細節，整理成一段純文字讓我貼回自學系統使用。`;
}

function needsQuestionNumberRule(qType) {
  return ['綜合測驗', '文意選填', '篇章結構', '閱讀測驗', '混合題'].includes(qType);
}

function extractByQuestionTypeFromFullExam(rawText, qType) {
  const txt = String(rawText || '').replace(/\r\n/g, '\n');
  const lines = txt.split('\n');
  const findSectionSlice = (startPatterns, stopPatterns) => {
    let startIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (startPatterns.some(re => re.test(lines[i]))) {
        startIdx = i;
        break;
      }
    }
    if (startIdx === -1) return '';
    let endIdx = lines.length;
    for (let j = startIdx + 1; j < lines.length; j++) {
      if (stopPatterns.some(re => re.test(lines[j]))) {
        endIdx = j;
        break;
      }
    }
    return lines.slice(startIdx, endIdx).join('\n').trim();
  };

  if (qType === '詞彙題') {
    return findSectionSlice([/詞彙題/, /第\s*1\s*至\s*10\s*題/], [/綜合測驗/, /文意選填/, /第\s*11\s*至/]);
  }
  if (qType === '綜合測驗') {
    return findSectionSlice([/綜合測驗/, /第\s*11\s*至\s*20\s*題/], [/文意選填/, /篇章結構/, /第\s*21\s*至/]);
  }
  if (qType === '文意選填') {
    return findSectionSlice([/文意選填/, /第\s*21\s*至\s*30\s*題/], [/篇章結構/, /閱讀測驗/, /第\s*31\s*至/]);
  }
  if (qType === '篇章結構') {
    return findSectionSlice([/篇章結構/, /第\s*31\s*至\s*34\s*題/], [/閱讀測驗/, /混合題/, /第\s*35\s*至/]);
  }
  if (qType === '閱讀測驗') {
    return findSectionSlice([/閱讀測驗/, /第\s*35\s*至\s*46\s*題/], [/混合題/, /第貳部分/, /第參部分/, /第\s*47\s*至/]);
  }
  if (qType === '混合題') {
    return findSectionSlice([/混合題/, /第貳部分/, /第\s*47\s*至\s*50\s*題/], [/第參部分/, /中譯英/]);
  }
  if (qType === '中譯英') {
    return findSectionSlice([/中譯英/], [/英文作文/, /二、英文作文/]);
  }
  if (qType === '英文作文') {
    return findSectionSlice([/英文作文/, /二、英文作文/], []);
  }
  return txt.trim();
}

async function runImageOcrToText(file, statusEl, inputTa) {
  if (typeof window.Tesseract === 'undefined') {
    statusEl.textContent = '⚠️ 目前無法載入網頁端 OCR 辨識器，請改用下方「Gemini 圖片轉文字備案」。';
    return;
  }
  statusEl.textContent = '🔍 正在辨識圖片中的文字（英／中），請稍候...';
  try {
    const worker = await window.Tesseract.createWorker('eng+chi_tra');
    const ret = await worker.recognize(file);
    await worker.terminate();
    const recognized = (ret && ret.data && ret.data.text ? ret.data.text : '').trim();
    if (recognized) {
      solverQuestionText = solverQuestionText
        ? `${solverQuestionText}\n\n--- 圖片辨識內容 ---\n${recognized}`
        : recognized;
      inputTa.value = solverQuestionText;
      statusEl.textContent = '✅ 圖片文字辨識完成！若圖片有情境圖或圖表，建議搭配下方「Gemini 圖片轉文字備案」補充畫面敘述。';
    } else {
      statusEl.textContent = '⚠️ 未辨識出明顯文字，建議改用下方「Gemini 圖片轉文字備案」。';
    }
  } catch (err) {
    statusEl.textContent = '⚠️ 圖片文字辨識失敗，請改用下方「Gemini 圖片轉文字備案」取得文字與圖片敘述。';
  }
}

async function extractPdfTextByType(file, qType) {
  if (typeof window.pdfjsLib === 'undefined') {
    throw new Error('目前無法載入 PDF 解析器，請改用文字檔或貼上內容。');
  }
  if (window.pdfjsLib.GlobalWorkerOptions && !window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }
  const buf = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
  let allPagesText = '';
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const pageStr = tc.items.map(it => it.str).join(' ');
    allPagesText += `\n[第${p}頁]\n${pageStr}`;
  }
  const extracted = extractByQuestionTypeFromFullExam(allPagesText, qType);
  return extracted || allPagesText.trim();
}

async function extractDocxTextByType(file, qType) {
  if (typeof window.mammoth === 'undefined') {
    throw new Error('目前無法載入 Word 解析器，請改用 .txt 或 PDF 檔。');
  }
  const buf = await file.arrayBuffer();
  const res = await window.mammoth.extractRawText({ arrayBuffer: buf });
  const fullTxt = res && res.value ? res.value : '';
  const extracted = extractByQuestionTypeFromFullExam(fullTxt, qType);
  return extracted || fullTxt.trim();
}

function extractDetectedLv36Words(text) {
  if (typeof window.lookupCeecLevel !== 'function') return [];
  const seen = new Set();
  const res = [];
  const tokens = String(text || '').match(/[A-Za-z]+/g) || [];
  for (const tok of tokens) {
    const info = window.lookupCeecLevel(tok);
    if (info && info.level >= 3 && info.level <= 6 && !seen.has(info.lemma)) {
      seen.add(info.lemma);
      res.push(`${info.lemma} (${info.tag})`);
    }
  }
  return res;
}

function getSchemaHintByType(qType) {
  switch (qType) {
    case '詞彙題':
      return `{
  "kind": "single_q",
  "title": "詞彙題精讀與解析",
  "questions": [
    {
      "num": 1,
      "fullSentence": "完整英文句子（填入正解後的完整句）",
      "displayStem": "含 _______ 挖空的英文題幹",
      "zhTranslation": "完整中文翻譯",
      "options": [
        {"key": "A", "text": "選項A", "zh": "中文釋義"},
        {"key": "B", "text": "選項B", "zh": "中文釋義"},
        {"key": "C", "text": "選項C", "zh": "中文釋義"},
        {"key": "D", "text": "選項D", "zh": "中文釋義"}
      ],
      "answer": "A",
      "chunks": [{"text": "意群片段", "role": "句法角色", "type": "c1"}],
      "grammarNote": "文法與搭配詞重點",
      "discourseNote": "語境與解題線索解析",
      "vocab": [
        {
          "word": "單字原形",
          "syllables": "音-節",
          "pos": "詞性",
          "cefr": "Lv. 4",
          "zh": "中文釋義",
          "collocations": ["搭配詞 1", "搭配詞 2"],
          "context": "例句"
        }
      ]
    }
  ]
}`;
    case '綜合測驗':
      return `{
  "kind": "cloze",
  "title": "綜合測驗精讀與解析",
  "fullPassageAudio": "填入正解後的完整文章朗讀文字",
  "paragraphs": [
    {"num": 1, "text": "第一段文字，空格務必用 {{11}} 格式標示（對應題號）"}
  ],
  "questions": [
    {
      "num": 11,
      "answer": "A",
      "answerText": "正確選項文字",
      "contextSnippet": "題目所在語境（空格用 [ 11 ] 標示）",
      "options": [{"key": "A", "text": "選項", "zh": "中譯"}],
      "explanation": "解題關鍵說明"
    }
  ],
  "sentences": [
    {
      "pNum": 1, "sNum": 1,
      "en": "完整英文句子", "zh": "中文翻譯",
      "chunks": [{"text": "意群片段", "role": "句法角色", "type": "c1"}],
      "grammar": "文法重點",
      "vocab": [{"word": "單字原形", "syllables": "音-節", "pos": "詞性", "cefr": "Lv. 4", "zh": "中譯", "collocations": ["搭配詞"], "context": "例句"}]
    }
  ],
  "discourseAnalysis": {
    "overallStructure": "全篇宏觀架構說明",
    "paragraphsBreakdown": [{"paraTitle": "段落標題", "internalLogic": "段落內部邏輯"}]
  }
}`;
    case '文意選填':
    case '篇章結構':
      return `{
  "kind": "${qType === '篇章結構' ? 'discourse' : 'banked'}",
  "title": "${qType}精讀與解析",
  "fullPassageAudio": "填入正解後的完整文章朗讀文字",
  "sharedOptions": [{"key": "A", "text": "${qType === '篇章結構' ? '完整句子選項' : '單字或片語選項'}", "pos": "詞性", "zh": "中譯"}],
  "paragraphs": [{"num": 1, "text": "段落文字，空格務必用 {{21}} 格式標示（對應題號）"}],
  "questions": [
    {
      "num": 21,
      "answer": "A",
      "answerText": "${qType === '篇章結構' ? '(A) 完整句子選項' : '選項文字'}",
      "contextSnippet": "題目所在語境（空格用 [ 21 ] 標示）",
      "options": [{"key": "A", "text": "選項", "zh": "中譯"}],
      "explanation": "解題關鍵說明"
    }
  ],
  "sentences": [
    {
      "pNum": 1, "sNum": 1,
      "en": "完整英文句子", "zh": "中文翻譯",
      "chunks": [{"text": "意群片段", "role": "句法角色", "type": "c1"}],
      "grammar": "文法重點",
      "vocab": [{"word": "單字原形", "syllables": "音-節", "pos": "詞性", "cefr": "Lv. 4", "zh": "中譯", "collocations": ["搭配詞"], "context": "例句"}]
    }
  ],
  "discourseAnalysis": {
    "overallStructure": "全篇宏觀架構說明",
    "paragraphsBreakdown": [{"paraTitle": "段落標題", "internalLogic": "段落內部邏輯"}]
  }
}`;
    case '閱讀測驗':
      return `{
  "kind": "reading",
  "title": "閱讀測驗精讀與解析",
  "fullPassageAudio": "全文朗讀文字",
  "paragraphs": [{"num": 1, "text": "段落內容"}],
  "questions": [
    {
      "num": 35,
      "answer": "A",
      "answerText": "(A)",
      "stem": "英文題幹",
      "stemZh": "題幹中譯",
      "options": [{"key": "A", "text": "選項", "zh": "中譯"}],
      "explanation": "解題關鍵說明"
    }
  ],
  "sentences": [
    {
      "pNum": 1, "sNum": 1,
      "en": "英文句子", "zh": "中文翻譯",
      "chunks": [{"text": "意群片段", "role": "句法角色", "type": "c1"}],
      "grammar": "文法重點",
      "vocab": [{"word": "單字原形", "syllables": "音-節", "pos": "詞性", "cefr": "Lv. 4", "zh": "中譯", "collocations": ["搭配詞"], "context": "例句"}]
    }
  ],
  "discourseAnalysis": {
    "overallStructure": "全篇宏觀架構說明",
    "paragraphsBreakdown": [{"paraTitle": "段落標題", "internalLogic": "段落內部邏輯"}]
  }
}`;
    case '混合題':
      return `{
  "kind": "hybrid",
  "title": "混合題精讀與解析",
  "fullPassageAudio": "全文朗讀文字",
  "paragraphs": [{"num": 1, "text": "段落內容"}],
  "questions": [
    {
      "num": 47,
      "qType": "fill_blank",
      "answerText": "參考答案",
      "stem": "題目說明（qType 可為 fill_blank 填空 / short_answer 簡答 / multi_choice 多選）",
      "stemZh": "題意中譯",
      "fields": [{"id": "f1", "label": "空格 1：", "placeholder": "請輸入單字"}],
      "options": [{"key": "A", "text": "若為 multi_choice 多選題則填選項", "zh": "中譯"}],
      "answer": ["A"],
      "explanation": "解題關鍵說明"
    }
  ],
  "sentences": [
    {
      "pNum": 1, "sNum": 1,
      "en": "英文句子", "zh": "中文翻譯",
      "chunks": [{"text": "意群片段", "role": "句法角色", "type": "c1"}],
      "grammar": "文法重點",
      "vocab": [{"word": "單字原形", "syllables": "音-節", "pos": "詞性", "cefr": "Lv. 4", "zh": "中譯", "collocations": ["搭配詞"], "context": "例句"}]
    }
  ],
  "discourseAnalysis": {
    "overallStructure": "全篇宏觀架構說明",
    "paragraphsBreakdown": [{"paraTitle": "段落標題", "internalLogic": "段落內部邏輯"}]
  }
}`;
    case '中譯英':
      return `{
  "kind": "translation",
  "title": "中譯英精讀與解析",
  "items": [
    {
      "num": 1,
      "points": 4,
      "zhPrompt": "中文原題",
      "sampleAnswers": [
        {"label": "參考譯文 A（標準高分版）", "en": "英文參考譯文"},
        {"label": "參考譯文 B（同義替換版）", "en": "另一組英文參考譯文"}
      ],
      "chunks": [{"text": "意群片段", "role": "句法角色", "type": "c1"}],
      "grammarNote": "文法與句型解析",
      "discourseNote": "中翻英斷句與避錯解析",
      "vocab": [{"word": "單字原形", "syllables": "音-節", "pos": "詞性", "cefr": "Lv. 4", "zh": "中譯", "collocations": ["搭配詞"], "context": "例句"}]
    }
  ]
}`;
    case '英文作文':
      return `{
  "kind": "essay",
  "title": "英文作文精讀與解析（比照 111 學測雙段式與雙程度範文格式）",
  "prompt": "<strong>說明：</strong>依提示寫一篇英文作文，文長至少 120 個單詞（words）。<br><strong>提示：</strong>請依題目與圖片／情境提示寫一篇英文作文，文分兩段。<strong>第一段說明題目情境或圖示重點與特色</strong>，<strong>第二段則說明個人看法、理想做法或主張並解釋理由</strong>。",
  "vocabCategories": [
    {
      "category": "實用詞彙與短句",
      "items": [
        {"en": "core phrase 1", "zh": "核心片語中譯 1"},
        {"en": "core phrase 2", "zh": "核心片語中譯 2"}
      ]
    }
  ],
  "patternCategories": [
    {
      "category": "高分句型（第一、二段適用）",
      "items": [
        {"pattern": "... is characterized by ...", "example": "The park is characterized by tall trees and clean paths.", "zh": "以…為特色"}
      ]
    }
  ],
  "outlineGuide": {
    "reminder": "寫作前請先花 2～3 分鐘規劃各段落骨架大綱，確認每句功能定位後再下筆，避免離題或結構鬆散。",
    "para1": ["<strong>破題與重點描寫：</strong>清楚說明第一段核心現象或圖示特色。"],
    "para2": ["<strong>立場與理由闡述：</strong>提出個人看法／理想做法，並舉例或解釋理由。"]
  },
  "models": [
    {
      "id": "m1",
      "levelTag": "範文一（A1–A2 程度｜每段約 100–120 字）",
      "para1Plain": "第一段純英文",
      "para1Formatted": "第一段英文（轉承詞加粗、套用句型用 <mark> 標示）",
      "para1Zh": "第一段中文翻譯",
      "para2Plain": "第二段純英文",
      "para2Formatted": "第二段英文（轉承詞加粗、套用句型用 <mark> 標示）",
      "para2Zh": "第二段中文翻譯"
    },
    {
      "id": "m2",
      "levelTag": "範文二（A2–B1 程度｜每段約 120–150 字）",
      "para1Plain": "第一段純英文",
      "para1Formatted": "第一段英文（轉承詞加粗、套用句型用 <mark> 標示）",
      "para1Zh": "第一段中文翻譯",
      "para2Plain": "第二段純英文",
      "para2Formatted": "第二段英文（轉承詞加粗、套用句型用 <mark> 標示）",
      "para2Zh": "第二段中文翻譯"
    }
  ],
  "sentences": [
    {
      "modelId": "m1", "modelTitle": "範文一（A1–A2 程度）", "pNum": 1, "sNum": 1,
      "en": "英文句子", "zh": "中文翻譯",
      "chunks": [{"text": "意群片段", "role": "句法角色", "type": "c1"}],
      "grammar": "文法重點",
      "vocab": [{"word": "單字原形", "syllables": "音-節", "pos": "詞性", "cefr": "Lv. 4", "zh": "中譯", "collocations": ["搭配詞"], "context": "例句"}]
    }
  ],
  "discourseAnalysis": {
    "overallStructure": "全篇雙段式寫作架構說明",
    "paragraphsBreakdown": [
      {"paraTitle": "第一段寫作邏輯", "internalLogic": "說明如何鋪陳與描寫重點"},
      {"paraTitle": "第二段寫作邏輯", "internalLogic": "說明如何提出主張、理由與舉例"}
    ]
  }
}`;
    default: // 一般文章
      return `{
  "kind": "article",
  "title": "一般文章精讀解說",
  "fullPassageAudio": "全文朗讀文字",
  "paragraphs": [{"num": 1, "text": "文章段落內容"}],
  "questions": [],
  "sentences": [
    {
      "pNum": 1, "sNum": 1,
      "en": "英文句子", "zh": "中文翻譯",
      "chunks": [{"text": "意群片段", "role": "句法角色", "type": "c1"}],
      "grammar": "文法重點",
      "vocab": [{"word": "單字原形", "syllables": "音-節", "pos": "詞性", "cefr": "Lv. 4", "zh": "中譯", "collocations": ["搭配詞"], "context": "例句"}]
    }
  ],
  "discourseAnalysis": {
    "overallStructure": "全篇宏觀架構與主旨脈絡",
    "paragraphsBreakdown": [{"paraTitle": "段落標題", "internalLogic": "段落功能與邏輯"}]
  }
}`;
  }
}

function buildSolverPrompt(qType, rawQuestion) {
  const detected = extractDetectedLv36Words(rawQuestion);
  const detectedHint = detected.length > 0
    ? `系統已依據《高中英文參考詞彙表（111學年度起適用）》初步比對出題目中出現的 Lv. 3 ～ Lv. 6 詞彙參考：${detected.slice(0, 60).join(', ')}。請務必逐一核對詞性與大考中心六級表（Lv. 1 ~ Lv. 6），僅將屬於 Lv. 3 ～ Lv. 6 的單字納入 vocab 陣列，並將等級欄位標註為 "Lv. 3"、"Lv. 4"、"Lv. 5" 或 "Lv. 6"。`
    : `請嚴格依據大考中心《高中英文參考詞彙表（111學年度起適用）》判定詞彙級別（第一級至第六級，簡稱 Lv. 1 ~ Lv. 6），僅收錄屬於 Lv. 3 ～ Lv. 6 的高中核心單字，並標註 "Lv. 3" ～ "Lv. 6"。`;

  const modeInstruction = qType === '一般文章'
    ? `本題型為「一般文章」：請套用 111 年學測閱讀測驗的【逐句解說】與【篇章解說】格式，但「不要」出考題（questions 陣列請留空 []）。`
    : qType === '英文作文'
      ? `本題型為「英文作文」：請嚴格比照 111 學測作文格式與高中生易掌握的實戰難度，提供兩段式引導、詞彙短句、高分句型、段落骨架大綱，以及「範文一（A1–A2 程度，每段約 100–120 字）」與「範文二（A2–B1 程度，每段約 120–150 字）」雙程度範文、逐句拆解與寫作架構解析。`
      : `本題型為「${qType}」：請完全比照 111 年學測同題型的解題深度、作答結構、逐句拆解（含中譯、意群切分 chunks、文法說明與 Lv. 3 ～ Lv. 6 單字）與篇章／解題邏輯解說輸出。`;

  return `你是一位專業的台灣高中學測英文解題老師。請根據下方學生提供的題目內容，產生完全對齊 111 年學測自學系統格式的解題資料。

【題型類別】${qType}
【詞彙等級規範】${detectedHint}
【題型輸出要求】${modeInstruction}

請只輸出一個合法的 JSON 物件（不要加上多餘的前言或結語，若使用程式碼區塊請用 json），結構如下：
${getSchemaHintByType(qType)}

【學生輸入的題目內容】
${rawQuestion}`;
}

function filterVocabLv36(rawVocab) {
  if (!Array.isArray(rawVocab)) return [];
  return rawVocab.filter(v => {
    if (!v || !v.word) return false;
    const lvInfo = typeof window.lookupCeecLevel === 'function' ? window.lookupCeecLevel(v.word) : null;
    if (lvInfo) {
      if (lvInfo.level < 3 || lvInfo.level > 6) return false;
      v.cefr = lvInfo.tag;
      return true;
    }
    const tagStr = String(v.cefr || '');
    const m = tagStr.match(/Lv\.\s*([3-6])/i);
    if (m) {
      v.cefr = `Lv. ${m[1]}`;
      return true;
    }
    return false;
  });
}

function normalizeSolvedData(rawInput) {
  let cleaned = String(rawInput || '').trim();
  const fenceMatch = cleaned.match(/```(?:json|javascript|js)?\s*([\s\S]*?)```/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  }
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  let parsed = null;
  try {
    parsed = JSON.parse(cleaned);
  } catch (e) {
    try {
      parsed = (new Function('return (' + cleaned + ')'))();
    } catch (e2) {
      throw new Error('無法解析解題內容格式，請確認貼上的內容為有效的 JSON 或物件格式。');
    }
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('解題內容必須是物件格式。');
  }

  const qType = solverQuestionType;
  const sentences = Array.isArray(parsed.sentences) ? parsed.sentences : [];
  const normalizedSentences = sentences.map((s, idx) => ({
    modelId: s.modelId || 'm1',
    modelTitle: s.modelTitle || '範文一',
    pNum: s.pNum || 1,
    sNum: s.sNum || (idx + 1),
    en: s.en || '',
    zh: s.zh || '',
    chunks: Array.isArray(s.chunks) && s.chunks.length > 0
      ? s.chunks
      : [{ text: s.en || '', role: '完整語意句', type: 'c1' }],
    grammar: s.grammar || '請留意本句核心句構與詞彙搭配。',
    vocab: filterVocabLv36(s.vocab)
  }));

  const rawQuestions = Array.isArray(parsed.questions) ? parsed.questions : [];
  const normalizedQuestions = qType === '一般文章'
    ? []
    : rawQuestions.map((q, idx) => ({
        ...q,
        num: q.num || (idx + 1),
        vocab: filterVocabLv36(q.vocab)
      }));

  const rawTransItems = Array.isArray(parsed.items)
    ? parsed.items
    : (Array.isArray(parsed.translationItems) ? parsed.translationItems : []);
  const normalizedTransItems = rawTransItems.map((t, idx) => ({
    num: t.num || (idx + 1),
    points: t.points || 4,
    zhPrompt: t.zhPrompt || t.stem || '',
    sampleAnswers: Array.isArray(t.sampleAnswers) && t.sampleAnswers.length > 0
      ? t.sampleAnswers
      : [{ label: '參考譯文', en: t.answerText || t.en || '' }],
    chunks: Array.isArray(t.chunks) && t.chunks.length > 0
      ? t.chunks
      : [{ text: t.sampleAnswers?.[0]?.en || '', role: '核心句構', type: 'c1' }],
    grammarNote: t.grammarNote || t.explanation || '',
    discourseNote: t.discourseNote || t.explanation || '',
    vocab: filterVocabLv36(t.vocab)
  }));

  const isBankedOrDisc = qType === '文意選填' || qType === '篇章結構';
  const isSentenceOpts = qType === '篇章結構';
  const isReadingComp = qType === '閱讀測驗';
  const isHybrid = qType === '混合題';
  const isArticleOnly = qType === '一般文章';

  const paragraphs = Array.isArray(parsed.paragraphs) && parsed.paragraphs.length > 0
    ? parsed.paragraphs
    : (parsed.fullPassageAudio || parsed.fullText
        ? [{ num: 1, text: parsed.fullPassageAudio || parsed.fullText }]
        : []);

  return {
    title: parsed.title || `「${qType}」精讀與解題`,
    qType,
    isSingleQ: qType === '詞彙題',
    isPassageLike: qType === '綜合測驗' || isBankedOrDisc || isReadingComp || isHybrid || isArticleOnly,
    isDelayedReveal: isBankedOrDisc,
    isSentenceOptions: isSentenceOpts,
    isReadingComp,
    isHybrid,
    isArticleOnly,
    isTranslation: qType === '中譯英',
    isEssay: qType === '英文作文',
    fullPassageAudio: parsed.fullPassageAudio || parsed.fullText || solverQuestionText,
    sharedOptions: Array.isArray(parsed.sharedOptions) ? parsed.sharedOptions : [],
    paragraphs,
    questions: normalizedQuestions,
    transItems: normalizedTransItems,
    essayData: parsed,
    sentences: normalizedSentences,
    discourseAnalysis: parsed.discourseAnalysis || {
      overallStructure: '請參考下方逐句拆解與段落邏輯分析。',
      paragraphsBreakdown: []
    }
  };
}

function renderSolvedVocabCardsHTML(vocabList) {
  if (!Array.isArray(vocabList) || vocabList.length === 0) {
    return `<div style="font-size:0.86rem; color:var(--text-muted); padding:0.35rem 0;">（本句無符合大考中心 Lv. 3 ～ Lv. 6 之單字）</div>`;
  }
  return vocabList.map(v => `
    <div class="vocab-item-card">
      <div class="vocab-top">
        <div>
          <span class="word-title">${v.word}</span>
          <span class="syllables">${v.syllables || v.word}</span>
          <span style="font-size:0.85rem; color:var(--text-secondary);">(${v.pos || 'n./v.'})</span>
          <span class="cefr-tag">${v.cefr}</span>
        </div>
        <button class="tts-btn" data-speak="${escapeAttr(v.word)}">🔊 單字</button>
      </div>
      <div style="font-weight:600;">${v.zh || ''}</div>
      ${Array.isArray(v.collocations) && v.collocations.length > 0 ? `
        <div class="collocation-box">
          <strong>高頻搭配與語塊：</strong>${v.collocations.join(' ／ ')}
        </div>
      ` : ''}
      ${v.context ? `
        <div style="margin-top:0.45rem; font-size:0.9rem; display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <span><em>Ex:</em> ${v.context}</span>
          <button class="tts-btn" data-speak="${escapeAttr(v.context)}">🔊 例句</button>
        </div>
      ` : ''}
    </div>
  `).join('');
}

function renderSolvedSentSubViewHTML(data, filterQNum = null) {
  let targetSentences = data.sentences || [];
  let extraSingleQHTML = '';

  if (data.isEssay && Array.isArray(data.essayData?.models) && data.essayData.models.length > 1) {
    const activeMid = solverModalAnswers['essay_sent_mid'] || 'm1';
    const filteredByModel = targetSentences.filter(s => (s.modelId || 'm1') === activeMid);
    if (filteredByModel.length > 0) targetSentences = filteredByModel;
    const switcherHTML = `
      <div style="display:flex; gap:0.5rem; margin-bottom:0.85rem; flex-wrap:wrap;">
        ${data.essayData.models.map((m, i) => {
          const mid = m.id || `m${i + 1}`;
          return `<button type="button" class="srs-pill-btn ${activeMid === mid ? 'active' : ''}" data-essay-sent-tab="${mid}">📘 ${m.levelTag || `範文 ${i + 1}`}</button>`;
        }).join('')}
      </div>
    `;
    extraSingleQHTML += switcherHTML;
  }

  if (data.isSingleQ) {
    const qs = filterQNum
      ? (data.questions || []).filter(q => q.num === filterQNum)
      : (data.questions || []);
    extraSingleQHTML = qs.map(q => {
      const fullSent = q.fullSentence || q.stem || '';
      const chunksHTML = (q.chunks || []).map(c => `
        <span class="chunk-seg ${c.type || 'c1'}">
          <span class="chunk-tag">${c.role || '語意區塊'}</span>
          ${c.text}
        </span>
      `).join(' / ');
      return `
        <div class="sent-breakdown-card" style="margin-bottom:0.95rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.45rem;">
            <span class="q-badge">第 ${q.num} 題・完整原句</span>
            <button class="tts-btn" data-speak="${escapeAttr(fullSent)}">🔊 朗讀整句</button>
          </div>
          <div style="font-weight:700; margin-bottom:0.55rem;">${fullSent}</div>
          <div class="sentence-zh-box"><strong>🇹🇼 中譯：</strong>${q.zhTranslation || ''}</div>
          <div class="panel-section-title"><span>① 意群切分 (Chunking) 與文法結構</span></div>
          <div class="chunk-box">${chunksHTML}</div>
          <div style="font-size:0.93rem; margin-bottom:0.95rem; line-height:1.65;">${q.grammarNote || ''}</div>
          <div class="panel-section-title"><span>② 核心單字（Lv. 3 ～ Lv. 6）與搭配詞</span></div>
          ${renderSolvedVocabCardsHTML(q.vocab)}
        </div>
      `;
    }).join('');
  } else if (data.isTranslation) {
    const items = filterQNum
      ? (data.transItems || []).filter(t => t.num === filterQNum)
      : (data.transItems || []);
    extraSingleQHTML = items.map(t => {
      const chunksHTML = (t.chunks || []).map(c => `
        <span class="chunk-seg ${c.type || 'c1'}">
          <span class="chunk-tag">${c.role || '句構'}</span>
          ${c.text}
        </span>
      `).join(' / ');
      const samplesHTML = (t.sampleAnswers || []).map(sa => `
        <div style="margin-bottom:0.45rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <span style="font-size:0.78rem; font-weight:800; color:var(--accent-primary);">${sa.label || '參考譯文'}</span>
            <button class="tts-btn" data-speak="${escapeAttr(sa.en)}">🔊 朗讀</button>
          </div>
          <div style="font-weight:700;">${sa.en}</div>
        </div>
      `).join('');
      return `
        <div class="sent-breakdown-card" style="margin-bottom:0.95rem;">
          <div class="q-header"><span class="q-badge">中譯英 第 ${t.num} 題・逐句解說</span></div>
          <div class="sentence-zh-box" style="margin-bottom:0.65rem;"><strong>🇹🇼 原題：</strong>${t.zhPrompt}</div>
          ${samplesHTML}
          <div class="panel-section-title"><span>① 意群切分 (Chunking) 與核心句型</span></div>
          <div class="chunk-box">${chunksHTML}</div>
          <div style="font-size:0.93rem; margin-bottom:0.95rem; line-height:1.65;">${t.grammarNote || ''}</div>
          <div class="panel-section-title"><span>② 核心單字（Lv. 3 ～ Lv. 6）與搭配詞</span></div>
          ${renderSolvedVocabCardsHTML(t.vocab)}
        </div>
      `;
    }).join('');
  }

  const passageSentsHTML = targetSentences.map(s => {
    const chunksHTML = (s.chunks || []).map(c => `
      <span class="chunk-seg ${c.type || 'c1'}">
        <span class="chunk-tag">${c.role || '語意區塊'}</span>
        ${c.text}
      </span>
    `).join(' / ');

    return `
      <div class="sent-breakdown-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem; gap:0.5rem; flex-wrap:wrap;">
          <span class="q-badge">${data.isEssay ? `${s.modelTitle}・` : ''}第 ${s.pNum} 段・第 ${s.sNum} 句</span>
          <button class="tts-btn" data-speak="${escapeAttr(s.en)}">🔊 朗讀本句</button>
        </div>
        <div style="font-weight:700; margin-bottom:0.55rem; color:var(--text-primary);">${s.en}</div>
        <div class="sentence-zh-box"><strong>🇹🇼 中譯：</strong>${s.zh}</div>
        <div class="chunk-box">${chunksHTML}</div>
        <div style="font-size:0.9rem; margin-bottom:0.75rem; line-height:1.6;"><strong>文法與句構重點：</strong>${s.grammar}</div>
        <div style="font-size:0.84rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.35rem;">Lv. 3 ～ Lv. 6單字：</div>
        ${renderSolvedVocabCardsHTML(s.vocab)}
      </div>
    `;
  }).join('');

  return `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.9rem; flex-wrap:wrap; gap:0.5rem;">
      <button type="button" class="toggle-pill" data-subview-back="main">← 返回題目作答頁</button>
      <span class="q-badge">🔍 逐句解說（單字 Lv. 3 ～ Lv. 6 ＋ 意群句構）</span>
    </div>
    ${extraSingleQHTML}
    ${passageSentsHTML}
  `;
}

function renderSolvedDiscSubViewHTML(data, filterQNum = null) {
  let contentHTML = '';

  if (data.isSingleQ) {
    const qs = filterQNum
      ? (data.questions || []).filter(q => q.num === filterQNum)
      : (data.questions || []);
    contentHTML = qs.map(q => `
      <div class="discourse-card" style="border-left: 4px solid var(--accent-primary); margin-bottom:0.85rem;">
        <div class="discourse-role-badge">第 ${q.num} 題・句間邏輯與解題線索</div>
        <div style="font-size:0.96rem; line-height:1.7;">${q.discourseNote || ''}</div>
      </div>
      <div class="sent-breakdown-card" style="margin-bottom:0.95rem;">
        <div style="font-weight:700; margin-bottom:0.45rem;">${q.fullSentence || q.stem || ''}</div>
        <div class="sentence-zh-box" style="margin-bottom:0;">${q.zhTranslation || ''}</div>
      </div>
    `).join('');
  } else if (data.isTranslation) {
    const items = filterQNum
      ? (data.transItems || []).filter(t => t.num === filterQNum)
      : (data.transItems || []);
    contentHTML = items.map(t => `
      <div class="discourse-card" style="border-left: 4px solid var(--accent-primary); margin-bottom:0.85rem;">
        <div class="discourse-role-badge">中譯英 第 ${t.num} 題・斷句與避錯解析</div>
        <div style="font-size:0.96rem; line-height:1.7;">${t.discourseNote || ''}</div>
      </div>
      <div class="sent-breakdown-card" style="margin-bottom:0.95rem;">
        <div class="sentence-zh-box" style="margin-bottom:0.55rem;"><strong>🇹🇼 中文題目：</strong>${t.zhPrompt}</div>
        <div style="font-weight:700; color:var(--success-text);">✅ 標準譯文：${t.sampleAnswers?.[0]?.en || ''}</div>
      </div>
    `).join('');
  } else {
    const da = data.discourseAnalysis || {};
    const parasBreakdown = Array.isArray(da.paragraphsBreakdown)
      ? da.paragraphsBreakdown.map(pb => `
          <div class="discourse-card">
            <div style="font-weight:800; color:var(--accent-primary); margin-bottom:0.3rem;">${pb.paraTitle || ''}</div>
            <div style="font-size:0.92rem; line-height:1.65;">${pb.internalLogic || ''}</div>
          </div>
        `).join('')
      : '';

    contentHTML = `
      <div class="discourse-card" style="border-left: 4px solid var(--accent-primary);">
        <div class="discourse-role-badge">全篇宏觀架構</div>
        <div style="font-size:0.95rem; line-height:1.65;">${da.overallStructure || ''}</div>
      </div>
      ${parasBreakdown}
    `;
  }

  return `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.9rem; flex-wrap:wrap; gap:0.5rem;">
      <button type="button" class="toggle-pill" data-subview-back="main">← 返回題目作答頁</button>
      <span class="q-badge">🧭 篇章／語境邏輯解說</span>
    </div>
    ${contentHTML}
  `;
}

function renderSolvedQuestionDrillSubViewHTML(data, qnum) {
  const q = (data.questions || []).find(item => item.num === qnum);
  if (!q) {
    return `<button type="button" class="toggle-pill" data-subview-back="main">← 返回題目</button><p>找不到該題資料。</p>`;
  }

  const backBarHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.9rem; flex-wrap:wrap; gap:0.5rem;">
      <button type="button" class="toggle-pill" data-subview-back="main">← 返回文章</button>
      <span class="q-badge">第 ${q.num} 題 ✍ 作答與解析</span>
    </div>
  `;

  if (data.isHybrid) {
    const hRev = Boolean(solverModalRevealed[`hq_${q.num}`]);
    const fVals = solverModalAnswers[`hf_${q.num}`] || {};
    const mPicked = new Set(solverModalAnswers[`hm_${q.num}`] || []);
    const ansSet = new Set(Array.isArray(q.answer) ? q.answer : []);
    const stemZhHTML = (hRev && q.stemZh)
      ? `<div class="sentence-zh-box" style="margin-top:0.55rem; margin-bottom:0;"><strong>🇹🇼 題意說明：</strong>${q.stemZh}</div>`
      : '';

    const fieldsHTML = (Array.isArray(q.fields) && q.fields.length > 0) ? `
      <div class="sent-breakdown-card" style="margin-bottom:0.85rem;">
        ${q.fields.map(f => `
          <div class="hybrid-field-row">
            <label style="font-size:0.9rem; font-weight:700; color:var(--accent-primary);">${f.label}</label>
            <input type="text" class="hybrid-input solver-hf-inp" data-qnum="${q.num}" data-fid="${f.id}" value="${escapeAttr(fVals[f.id] || '')}" placeholder="${escapeAttr(f.placeholder || '請輸入答案')}">
          </div>
        `).join('')}
      </div>
    ` : '';

    const multiOptsHTML = (Array.isArray(q.options) && q.options.length > 0) ? `
      <div class="options-grid single-col">
        ${q.options.map(opt => {
          let cls = '';
          if (hRev) {
            if (ansSet.has(opt.key)) cls = 'correct';
            else if (mPicked.has(opt.key)) cls = 'wrong';
          } else if (mPicked.has(opt.key)) {
            cls = 'multi-picked';
          }
          return `
            <button type="button" class="opt-btn ${cls}" style="flex-direction:column; align-items:flex-start;" data-hm-q="${q.num}" data-hm-key="${opt.key}">
              <span><strong>(${opt.key})</strong> ${opt.text}</span>
              <span class="opt-zh ${hRev ? '' : 'hidden'}" style="font-size:0.85rem; display:block; margin-top:0.35rem; color:var(--text-secondary);">${opt.zh || ''}</span>
            </button>
          `;
        }).join('')}
      </div>
    ` : '';

    return `
      ${backBarHTML}
      <div class="sent-breakdown-card" style="margin-bottom:0.9rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.35rem;">
          <span class="q-badge">第 ${q.num} 題</span>
          <button class="tts-btn" data-speak="${escapeAttr(String(q.stem || '').replace(/<[^>]*>/g, ' '))}">🔊 朗讀題目</button>
        </div>
        <div style="font-weight:700; font-size:1.03rem; line-height:1.7;">${q.stem || ''}</div>
        ${stemZhHTML}
      </div>
      ${fieldsHTML}
      ${multiOptsHTML}
      <button type="button" class="hybrid-submit-btn" data-hq-reveal="${q.num}">👁️ 核對參考答案與解題關鍵</button>
      ${hRev ? `
        <div style="background:var(--success-bg); color:var(--success-text); padding:0.7rem 0.9rem; border-radius:10px; margin-bottom:0.85rem; font-weight:800;">
          🎯 參考答案：${q.answerText || ''}
        </div>
        <div style="font-size:0.94rem; background:var(--bg-tertiary); padding:0.9rem; border-radius:10px; border-left:4px solid var(--success-text); line-height:1.65;">
          <strong>✅ 解題關鍵：</strong>${q.explanation || ''}
        </div>
      ` : ''}
    `;
  }

  const isBanked = Boolean(data.isDelayedReveal);
  const allBankedRevealed = Boolean(solverModalRevealed['all_banked']);
  const chosenKey = solverModalAnswers[`pq_${q.num}`];
  const isRevealed = isBanked ? allBankedRevealed : Boolean(chosenKey);

  let promptCardHTML = '';
  if (data.isReadingComp) {
    const stemZhHTML = (isRevealed && q.stemZh)
      ? `<div class="sentence-zh-box" style="margin-top:0.55rem; margin-bottom:0;"><strong>🇹🇼 題幹中譯：</strong>${q.stemZh}</div>`
      : '';
    promptCardHTML = `
      <div class="sent-breakdown-card" style="margin-bottom:0.9rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.35rem;">
          <span style="font-size:0.8rem; color:var(--text-muted); font-weight:700;">閱讀測驗題幹：</span>
          <button class="tts-btn" data-speak="${escapeAttr(q.stem || '')}">🔊 朗讀題幹</button>
        </div>
        <div style="font-weight:700; font-size:1.04rem; line-height:1.7;">${q.stem || ''}</div>
        ${stemZhHTML}
      </div>
    `;
  } else {
    let displaySnippet = q.contextSnippet || '';
    if (isBanked && !isRevealed && chosenKey) {
      const chosenOpt = (q.options || []).find(o => o.key === chosenKey) || (data.sharedOptions || []).find(o => o.key === chosenKey);
      const chosenLabel = data.isSentenceOptions && chosenOpt ? `(${chosenOpt.key}) ${chosenOpt.text}` : (chosenOpt ? chosenOpt.text : '');
      displaySnippet = displaySnippet.replace(/\[\s*\d+\s*\]/, `【 ${chosenLabel} 】`);
    } else if (isRevealed) {
      displaySnippet = displaySnippet.replace(/\[\s*\d+\s*\]/, `【 ${q.answerText || q.answer} 】`);
    }
    promptCardHTML = `
      <div class="sent-breakdown-card" style="margin-bottom:0.9rem;">
        <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.3rem;">題目所在語境：</div>
        <div style="font-weight:600; line-height:1.7;">${displaySnippet}</div>
      </div>
    `;
  }

  const optsToRender = (Array.isArray(q.options) && q.options.length > 0) ? q.options : (data.sharedOptions || []);

  return `
    ${backBarHTML}
    ${promptCardHTML}
    <div class="options-grid ${data.isSentenceOptions || data.isReadingComp ? 'single-col' : ''}">
      ${optsToRender.map(opt => {
        let cls = '';
        if (isRevealed) {
          if (opt.key === q.answer) cls = 'correct';
          else if (opt.key === chosenKey) cls = 'wrong';
        } else if (isBanked && opt.key === chosenKey) {
          cls = 'selected';
        }
        const usedInOtherQ = isBanked && !isRevealed
          ? (data.questions || []).find(otherQ => otherQ.num !== q.num && solverModalAnswers[`pq_${otherQ.num}`] === opt.key)
          : null;
        return `
          <button type="button" class="opt-btn ${cls}" style="${data.isSentenceOptions || data.isReadingComp ? 'flex-direction:column; align-items:flex-start;' : ''}" data-pq-num="${q.num}" data-pq-key="${opt.key}">
            <span>
              <strong>(${opt.key})</strong> ${opt.text}
              ${isRevealed && opt.pos ? `<small style="color:var(--text-muted); font-weight:600;">(${opt.pos})</small>` : ''}
              ${usedInOtherQ ? `<span class="opt-used-tag">原用於第${usedInOtherQ.num}題・點選將自動移轉</span>` : ''}
            </span>
            <span class="opt-zh ${isRevealed ? '' : 'hidden'}" style="font-size:0.85rem; ${data.isSentenceOptions || data.isReadingComp ? 'display:block; margin-top:0.35rem; color:var(--text-secondary);' : ''}">${opt.zh || ''}</span>
          </button>
        `;
      }).join('')}
    </div>
    ${isBanked && !isRevealed ? `
      <div style="font-size:0.84rem; color:var(--text-secondary); background:var(--bg-tertiary); padding:0.65rem 0.85rem; border-radius:8px;">
        💡 點選選項即可暫存答案並自動返回文章（可隨時重開改選）；全部填完後請點擊文章下方的 <strong>「📢 公布答案」</strong> 查看批改結果與解題關鍵。
      </div>
    ` : ''}
    <div class="${isRevealed ? '' : 'hidden'}" style="font-size:0.94rem; background:var(--bg-tertiary); padding:0.9rem; border-radius:10px; border-left:4px solid var(--success-text); line-height:1.65;">
      <strong>✅ 解題關鍵：</strong>${q.explanation || ''}
    </div>
  `;
}

function buildSolvedFullScreenHTML(data) {
  if (solverSubView.mode === 'quiz' && solverSubView.qnum !== null) {
    return renderSolvedQuestionDrillSubViewHTML(data, solverSubView.qnum);
  }
  if (solverSubView.mode === 'sent') {
    return renderSolvedSentSubViewHTML(data, solverSubView.qnum);
  }
  if (solverSubView.mode === 'disc') {
    return renderSolvedDiscSubViewHTML(data, solverSubView.qnum);
  }

  if (data.isSingleQ) {
    const toolbarHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem; flex-wrap:wrap; gap:0.5rem;">
        <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:600;">一、詞彙題（共 ${(data.questions || []).length} 題）</span>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <button type="button" class="reset-section-btn" id="btnSolverResetAll">🔄 重新作答</button>
          <button type="button" class="toggle-pill" data-open-sub="sent">🔍 逐句解說</button>
          <button type="button" class="toggle-pill" data-open-sub="disc">🧭 篇章解說</button>
        </div>
      </div>
    `;

    const qCards = (data.questions || []).map(q => {
      const ansKey = solverModalAnswers[`sq_${q.num}`];
      const isAnswered = Boolean(ansKey);
      const fullSent = q.fullSentence || q.stem || '';
      const dispStem = q.displayStem || q.stem || fullSent;
      return `
        <article class="card">
          <div class="q-header">
            <span class="q-badge">第 ${q.num} 題</span>
            <button class="tts-btn" data-speak="${escapeAttr(fullSent)}">🔊 朗讀整句</button>
          </div>
          <div class="q-stem">${isAnswered ? fullSent : dispStem}</div>
          <div class="sentence-zh-box ${isAnswered ? '' : 'hidden'}">
            <strong>🇹🇼 句意：</strong>${q.zhTranslation || ''}
          </div>
          <div class="options-grid">
            ${(q.options || []).map(opt => {
              let extra = '';
              if (isAnswered) {
                if (opt.key === q.answer) extra = 'correct';
                else if (opt.key === ansKey) extra = 'wrong';
              }
              return `
                <button type="button" class="opt-btn ${extra}" data-sq-num="${q.num}" data-opt-key="${opt.key}">
                  <span><strong>(${opt.key})</strong> ${opt.text}</span>
                  <span class="opt-zh ${isAnswered ? '' : 'hidden'}" style="font-size:0.85rem;">${opt.zh || ''}</span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="analysis-toggles">
            <button type="button" class="toggle-pill" data-open-sub="sent" data-sub-q="${q.num}">🔍 逐句解說（單字＋意群句構）</button>
            <button type="button" class="toggle-pill" data-open-sub="disc" data-sub-q="${q.num}">🧭 篇章／語境邏輯解說</button>
          </div>
        </article>
      `;
    }).join('');

    return toolbarHTML + qCards;
  }

  if (data.isTranslation) {
    const toolbarHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem; flex-wrap:wrap; gap:0.5rem;">
        <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:600;">一、中譯英</span>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <button type="button" class="reset-section-btn" id="btnSolverResetAll">🔄 重新作答</button>
          <button type="button" class="toggle-pill" data-open-sub="sent">🔍 逐句解說</button>
          <button type="button" class="toggle-pill" data-open-sub="disc">🧭 篇章解說</button>
        </div>
      </div>
    `;

    const itemsHTML = (data.transItems || []).map(t => {
      const savedDraft = solverModalAnswers[`tr_${t.num}`] || '';
      const isRev = Boolean(solverModalRevealed[`tr_${t.num}`]);
      const samplesHTML = (t.sampleAnswers || []).map(sa => `
        <div class="sample-ans-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.3rem;">
            <span style="font-size:0.8rem; font-weight:800; color:var(--success-text);">${sa.label || '參考譯文'}</span>
            <button class="tts-btn" data-speak="${escapeAttr(sa.en)}">🔊 朗讀譯文</button>
          </div>
          <div style="font-weight:700; font-size:1.02rem; line-height:1.65;">${sa.en}</div>
        </div>
      `).join('');

      return `
        <article class="card">
          <div class="q-header"><span class="q-badge">中譯英 第 ${t.num} 題（${t.points || 4}分）</span></div>
          <div class="q-stem" style="font-weight:700; font-size:1.08rem;">${t.zhPrompt}</div>
          <textarea class="writing-textarea solver-tr-ta" data-tr-num="${t.num}" placeholder="請在此輸入你的英文翻譯練習（完成後點擊下方「公布參考答案」核對）...">${escapeAttr(savedDraft)}</textarea>
          <div class="${isRev ? '' : 'hidden'}" style="margin-bottom:0.85rem;">${samplesHTML}</div>
          <div class="analysis-toggles">
            <button type="button" class="reveal-btn ${isRev ? 'revealed' : ''}" data-reveal-tr="${t.num}">
              ${isRev ? '✅ 已公布參考答案' : '📢 公布參考答案'}
            </button>
            <button type="button" class="toggle-pill" data-open-sub="sent" data-sub-q="${t.num}">🔍 逐句解說（單字＋意群句構）</button>
            <button type="button" class="toggle-pill" data-open-sub="disc" data-sub-q="${t.num}">🧭 中翻英斷句與避錯解析</button>
          </div>
        </article>
      `;
    }).join('');

    return toolbarHTML + itemsHTML;
  }

  // 3. 英文作文（比照 111 學測格式與難度：詞彙短句、句型、段落骨架、雙程度範文、字數統計、公布範文、逐句解說、篇章解說）
  if (data.isEssay) {
    const ed = data.essayData || {};
    const draft = solverModalAnswers['essay_draft'] || '';
    const isRev = Boolean(solverModalRevealed['essay_model']);
    const wc = countEnglishWords(draft);
    const models = Array.isArray(ed.models) ? ed.models : [];

    const vocabGuideHTML = Array.isArray(ed.vocabCategories) ? ed.vocabCategories.map(cat => `
      <div style="margin-top:0.55rem;">
        <div style="color:var(--text-primary);">${cat.category}：</div>
        <ul class="essay-guide-list">
          ${(cat.items || []).map(item => `<li>${item.en}（${item.zh}） <button type="button" class="mini-tts-btn" data-speak="${escapeAttr(item.en)}">🔊</button></li>`).join('')}
        </ul>
      </div>
    `).join('') : '';

    const patternGuideHTML = Array.isArray(ed.patternCategories) ? ed.patternCategories.map(cat => `
      <div style="margin-top:0.55rem;">
        <div style="font-weight:700; color:var(--text-primary);">${cat.category}：</div>
        <ul class="essay-guide-list">
          ${(cat.items || []).map(item => `<li><code>${item.pattern}</code>（${item.zh}）<br><span style="font-size:0.86rem; color:var(--text-secondary);">例：${item.example}</span></li>`).join('')}
        </ul>
      </div>
    `).join('') : '';

    const outlineGuideHTML = ed.outlineGuide ? `
      <div style="font-size:0.86rem; color:var(--text-secondary); margin:0.4rem 0 0.65rem; line-height:1.6;">💡 ${ed.outlineGuide.reminder || ''}</div>
      <div style="margin-top:0.45rem;"><div style="font-weight:800; color:var(--accent-primary);">第一段：</div><ul class="essay-guide-list">${(ed.outlineGuide.para1 || []).map(s => `<li>${s}</li>`).join('')}</ul></div>
      <div style="margin-top:0.45rem;"><div style="font-weight:800; color:var(--accent-primary);">第二段：</div><ul class="essay-guide-list">${(ed.outlineGuide.para2 || []).map(s => `<li>${s}</li>`).join('')}</ul></div>
    ` : '';

    const modelsHTML = models.map((m, idx) => {
      const p1Words = countEnglishWords(m.para1Plain);
      const p2Words = countEnglishWords(m.para2Plain);
      const fullTxt = `${m.para1Plain || ''} ${m.para2Plain || ''}`.trim();
      return `
        <div class="essay-para-card" style="border-left:4px solid var(--success-text); margin-bottom:${idx === models.length - 1 ? '0' : '1rem'}; font-weight:400;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.65rem;">
            <span style="font-weight:800; font-size:1rem; color:var(--success-text);">🌟 ${m.levelTag || `範文 ${idx + 1}`}</span>
            <button class="tts-btn" data-speak="${escapeAttr(fullTxt)}">🔊 朗讀整篇範文</button>
          </div>
          <div style="margin-bottom:0.85rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.3rem;">
              <span class="q-badge">第一段（${p1Words} words）</span>
              <button class="tts-btn" data-speak="${escapeAttr(m.para1Plain || '')}">🔊 朗讀第一段</button>
            </div>
            <div style="margin-bottom:0.45rem; line-height:1.75;">${m.para1Formatted || m.para1Plain || ''}</div>
            <div class="sentence-zh-box" style="margin-bottom:0;">🇹🇼 中譯：${m.para1Zh || ''}</div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.3rem;">
              <span class="q-badge">第二段（${p2Words} words）</span>
              <button class="tts-btn" data-speak="${escapeAttr(m.para2Plain || '')}">🔊 朗讀第二段</button>
            </div>
            <div style="margin-bottom:0.45rem; line-height:1.75;">${m.para2Formatted || m.para2Plain || ''}</div>
            <div class="sentence-zh-box" style="margin-bottom:0;">🇹🇼 中譯：${m.para2Zh || ''}</div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem; flex-wrap:wrap; gap:0.5rem;">
        <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:600;">二、英文作文（占 20 分）</span>
        <button type="button" class="reset-section-btn" id="btnSolverResetAll">🔄 重新作答</button>
      </div>
      <article class="card">
        <div class="q-header"><span class="q-badge">${data.title}</span></div>
        <div class="essay-prompt-box">${ed.prompt || data.fullPassageAudio || ''}</div>
        ${solverUploadedImageDataUrl ? `<div class="solver-img-preview-box"><img src="${solverUploadedImageDataUrl}" class="solver-img-thumb" alt="題目附圖"><div style="font-size:0.84rem; color:var(--text-secondary);">已附帶題目圖片：<strong>${escapeAttr(solverUploadedImageName)}</strong></div></div>` : ''}
        ${vocabGuideHTML ? `<div class="essay-para-card" style="margin-bottom:0.75rem; font-size:0.92rem;"><div style="font-weight:800; font-size:0.98rem; color:var(--accent-primary);">1. 詞彙 &amp; 短句（Vocabulary &amp; Phrases）</div>${vocabGuideHTML}</div>` : ''}
        ${patternGuideHTML ? `<div class="essay-para-card" style="margin-bottom:0.75rem; font-size:0.92rem;"><div style="font-weight:800; font-size:0.98rem; color:var(--accent-primary);">2. 句型（Sentence Patterns）</div>${patternGuideHTML}</div>` : ''}
        ${outlineGuideHTML ? `<div class="essay-para-card" style="margin-bottom:0.95rem; font-size:0.92rem;"><div style="font-weight:800; font-size:0.98rem; color:var(--accent-primary);">3. 建議段落架構</div>${outlineGuideHTML}</div>` : ''}
        <textarea class="essay-textarea" id="solverModalEssayTa" placeholder="請先在心中或紙上列出第一段與第二段大綱，再於此撰寫英文作文草稿（至少 120 words）...">${escapeAttr(draft)}</textarea>
        <div class="essay-meta-bar">
          <span id="solverModalEssayWc">目前英文單字數：<strong>${wc}</strong> words（學測規定：至少 120 words）</span>
          <span>💡 切換解說視窗時，草稿會自動保留</span>
        </div>
        <div class="${isRev ? '' : 'hidden'}" style="margin-bottom:0.9rem;">${modelsHTML}</div>
        <div class="analysis-toggles">
          <button type="button" class="reveal-btn ${isRev ? 'revealed' : ''}" id="btnSolverRevealEssay">
            ${isRev ? '✅ 已公布雙程度範文' : '📢 公布雙程度範文'}
          </button>
          <button type="button" class="toggle-pill" data-open-sub="sent">🔍 逐句解說（單字＋意群句構）</button>
          <button type="button" class="toggle-pill" data-open-sub="disc">🧭 篇章解說（寫作架構邏輯）</button>
        </div>
      </article>
    `;
  }

  const isBanked = Boolean(data.isDelayedReveal);
  const allBankedRevealed = Boolean(solverModalRevealed['all_banked']);

  const renderPlaceholders = (rawTxt) => String(rawTxt || '').replace(/\{\{(\d+)\}\}/g, (_, qnumStr) => {
    const qn = parseInt(qnumStr, 10);
    const chosen = solverModalAnswers[`pq_${qn}`];
    const qObj = (data.questions || []).find(item => item.num === qn);
    let cls = '';
    let label = `${qn} ✍`;
    if (isBanked) {
      if (!allBankedRevealed && chosen) {
        cls = 'pending';
        const optObj = (data.sharedOptions || []).find(o => o.key === chosen) || (qObj?.options || []).find(o => o.key === chosen);
        label = data.isSentenceOptions ? `${qn}. (${chosen}) ✍` : `${qn}. ${optObj?.text || ''} ✍`;
      } else if (allBankedRevealed && qObj) {
        label = `${qn}. ${qObj.answerText || qObj.answer} ✍`;
        cls = chosen === qObj.answer ? 'filled' : 'wrong';
      }
    } else if (chosen && qObj) {
      label = `${qn}. ${qObj.answerText || qObj.answer} ✍`;
      cls = chosen === qObj.answer ? 'filled' : 'wrong';
    }
    return `<button type="button" class="blank-slot-btn ${cls}" data-drill-q="${qn}">${label}</button>`;
  });

  const wordBankHTML = (isBanked && Array.isArray(data.sharedOptions) && data.sharedOptions.length > 0) ? `
    <div class="word-bank-box">
      <div style="width:100%; font-size:0.78rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.2rem;">
        📌 ${data.isSentenceOptions ? '句子選項一覽' : '選項字庫'}（作答後將暫時劃掉已選項目，按「公布答案」後統一批改）：
      </div>
      ${data.isSentenceOptions
        ? `<div class="discourse-bank-list">${data.sharedOptions.map(o => `<div class="wb-sentence-chip ${!allBankedRevealed && Object.values(solverModalAnswers).includes(o.key) ? 'used' : ''}"><strong>(${o.key})</strong> ${o.text}</div>`).join('')}</div>`
        : data.sharedOptions.map(o => `<span class="wb-chip ${!allBankedRevealed && Object.values(solverModalAnswers).includes(o.key) ? 'used' : ''}"><strong>(${o.key})</strong> ${o.text}</span>`).join('')
      }
    </div>
  ` : '';

  const parasHTML = (data.paragraphs || []).map(p => `
    <p class="passage-para">
      <span class="para-label">第 ${p.num} 段</span>
      ${renderPlaceholders(p.text)}
    </p>
  `).join('');

  const readingQuestionsBarHTML = ((data.isReadingComp || data.isHybrid) && Array.isArray(data.questions) && data.questions.length > 0) ? `
    <div class="reading-q-bar">
      <span class="reading-q-bar-label">📝 點選題號作答：</span>
      ${data.questions.map(qItem => {
        let cls = '';
        let label = `${qItem.num} ✍`;
        if (data.isHybrid) {
          if (solverModalRevealed[`hq_${qItem.num}`]) {
            cls = 'filled';
            label = `${qItem.num}. 已看解析 ✍`;
          }
        } else {
          const chosen = solverModalAnswers[`pq_${qItem.num}`];
          if (chosen) {
            label = `${qItem.num}. ${qItem.answerText || qItem.answer} ✍`;
            cls = chosen === qItem.answer ? 'filled' : 'wrong';
          }
        }
        return `<button type="button" class="blank-slot-btn ${cls}" data-drill-q="${qItem.num}">${label}</button>`;
      }).join('')}
    </div>
  ` : '';

  const revealBtnHTML = isBanked ? `
    <button type="button" class="reveal-btn ${allBankedRevealed ? 'revealed' : ''}" id="btnSolverRevealAllBanked">
      ${allBankedRevealed ? '✅ 已公布答案（點擊題號可看解析）' : '📢 公布答案'}
    </button>
  ` : '';

  const guideTipHTML = data.isArticleOnly
    ? `💡 本篇為「一般文章」精讀模式（無考題），請點擊下方 <strong>🔍 逐句解說</strong> 或 <strong>🧭 篇章解說</strong> 進行深度學習。`
    : (data.isReadingComp || data.isHybrid)
      ? `💡 讀完文章後，點擊下方 <strong>題號 ✍</strong> 即可開啟該題答題與解析頁面。`
      : `💡 點擊文章中的 <strong>題號 ✍</strong> 即可開啟該題答題與解析頁面。`;

  return `
    <article class="card">
      <div class="q-header">
        <span class="q-badge">${data.title}</span>
        <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
          ${data.fullPassageAudio ? `<button class="tts-btn" data-speak="${escapeAttr(data.fullPassageAudio)}">🔊 朗讀整篇文章</button>` : ''}
          <button type="button" class="reset-section-btn" id="btnSolverResetAll">🔄 重新作答</button>
        </div>
      </div>

      <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.75rem;">
        ${guideTipHTML}
      </div>

      ${solverUploadedImageDataUrl ? `<div class="solver-img-preview-box"><img src="${solverUploadedImageDataUrl}" class="solver-img-thumb" alt="題目附圖"><div style="font-size:0.84rem; color:var(--text-secondary);">已附帶題目圖片：<strong>${escapeAttr(solverUploadedImageName)}</strong></div></div>` : ''}

      ${wordBankHTML}

      <div>${parasHTML}</div>

      ${readingQuestionsBarHTML}

      <div class="analysis-toggles">
        ${revealBtnHTML}
        <button type="button" class="toggle-pill" data-open-sub="sent">🔍 逐句解說（單字＋意群句構）</button>
        <button type="button" class="toggle-pill" data-open-sub="disc">🧭 篇章解說（段落內部與全文架構）</button>
      </div>
    </article>
  `;
}

function openSolvedFullScreenModal(data) {
  solverModalAnswers = {};
  solverModalRevealed = {};
  solverSubView = { mode: 'main', qnum: null };

  const rerenderModal = (resetScroll = false) => {
    const bodyEl = document.getElementById('globalModalBody');
    if (!bodyEl) return;
    const prevScroll = bodyEl.scrollTop;
    bodyEl.innerHTML = `<div class="modal-body-inner">${buildSolvedFullScreenHTML(data)}</div>`;
    bodyEl.scrollTop = resetScroll ? 0 : prevScroll;
    bindModalInteractions();
  };

  const bindModalInteractions = () => {
    const bodyEl = document.getElementById('globalModalBody');
    if (!bodyEl) return;

    const resetBtn = bodyEl.querySelector('#btnSolverResetAll');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        window.speechSynthesis.cancel();
        resetTtsButtons();
        solverModalAnswers = {};
        solverModalRevealed = {};
        solverSubView = { mode: 'main', qnum: null };
        rerenderModal(true);
      });
    }

    bodyEl.querySelectorAll('[data-essay-sent-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        solverModalAnswers['essay_sent_mid'] = btn.dataset.essaySentTab;
        rerenderModal(false);
      });
    });

    bodyEl.querySelectorAll('[data-open-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.speechSynthesis.cancel();
        resetTtsButtons();
        const subMode = btn.dataset.openSub;
        const subQ = btn.dataset.subQ ? parseInt(btn.dataset.subQ, 10) : null;
        solverSubView = { mode: subMode, qnum: subQ };
        rerenderModal(true);
      });
    });

    bodyEl.querySelectorAll('[data-drill-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.speechSynthesis.cancel();
        resetTtsButtons();
        const qn = parseInt(btn.dataset.drillQ, 10);
        solverSubView = { mode: 'quiz', qnum: qn };
        rerenderModal(true);
      });
    });

    bodyEl.querySelectorAll('[data-subview-back]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.speechSynthesis.cancel();
        resetTtsButtons();
        solverSubView = { mode: 'main', qnum: null };
        rerenderModal(true);
      });
    });

    bodyEl.querySelectorAll('[data-sq-num]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qn = parseInt(btn.dataset.sqNum, 10);
        solverModalAnswers[`sq_${qn}`] = btn.dataset.optKey;
        rerenderModal(false);
      });
    });

    bodyEl.querySelectorAll('[data-pq-num]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qn = parseInt(btn.dataset.pqNum, 10);
        const k = btn.dataset.pqKey;
        if (data.isDelayedReveal && !solverModalRevealed['all_banked']) {
          Object.keys(solverModalAnswers).forEach(key => {
            if (key.startsWith('pq_') && key !== `pq_${qn}` && solverModalAnswers[key] === k) {
              delete solverModalAnswers[key];
            }
          });
          solverModalAnswers[`pq_${qn}`] = k;
          solverSubView = { mode: 'main', qnum: null };
          rerenderModal(true);
          return;
        }
        solverModalAnswers[`pq_${qn}`] = k;
        rerenderModal(false);
      });
    });

    const revAllBtn = bodyEl.querySelector('#btnSolverRevealAllBanked');
    if (revAllBtn) {
      revAllBtn.addEventListener('click', () => {
        solverModalRevealed['all_banked'] = true;
        rerenderModal(false);
      });
    }

    bodyEl.querySelectorAll('.solver-hf-inp').forEach(inp => {
      inp.addEventListener('input', () => {
        const qn = inp.dataset.qnum;
        const cur = solverModalAnswers[`hf_${qn}`] || {};
        cur[inp.dataset.fid] = inp.value;
        solverModalAnswers[`hf_${qn}`] = cur;
      });
    });
    bodyEl.querySelectorAll('[data-hm-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qn = btn.dataset.hmQ;
        if (solverModalRevealed[`hq_${qn}`]) return;
        const set = new Set(solverModalAnswers[`hm_${qn}`] || []);
        const k = btn.dataset.hmKey;
        if (set.has(k)) set.delete(k);
        else set.add(k);
        solverModalAnswers[`hm_${qn}`] = Array.from(set);
        rerenderModal(false);
      });
    });
    bodyEl.querySelectorAll('[data-hq-reveal]').forEach(btn => {
      btn.addEventListener('click', () => {
        solverModalRevealed[`hq_${btn.dataset.hqReveal}`] = true;
        rerenderModal(false);
      });
    });

    bodyEl.querySelectorAll('.solver-tr-ta').forEach(ta => {
      ta.addEventListener('input', () => {
        solverModalAnswers[`tr_${ta.dataset.trNum}`] = ta.value;
      });
    });
    bodyEl.querySelectorAll('[data-reveal-tr]').forEach(btn => {
      btn.addEventListener('click', () => {
        solverModalRevealed[`tr_${btn.dataset.revealTr}`] = true;
        rerenderModal(false);
      });
    });

    const essayTa = bodyEl.querySelector('#solverModalEssayTa');
    if (essayTa) {
      essayTa.addEventListener('input', () => {
        solverModalAnswers['essay_draft'] = essayTa.value;
        const wcEl = bodyEl.querySelector('#solverModalEssayWc');
        if (wcEl) {
          wcEl.innerHTML = `目前英文單字數：<strong>${countEnglishWords(essayTa.value)}</strong> words（學測規定：至少 120 words）`;
        }
      });
    }
    const revEssayBtn = bodyEl.querySelector('#btnSolverRevealEssay');
    if (revEssayBtn) {
      revEssayBtn.addEventListener('click', () => {
        solverModalRevealed['essay_model'] = true;
        rerenderModal(false);
      });
    }
  };

  openModal(data.title, buildSolvedFullScreenHTML(data));
  bindModalInteractions();
}

function renderSolverPage() {
  setExamChromeVisible(false);
  const container = document.getElementById('questionsContainer');
  const qTypes = [
    '詞彙題', '綜合測驗', '文意選填', '篇章結構',
    '閱讀測驗', '混合題', '中譯英', '英文作文', '一般文章'
  ];

  const showNumWarning = needsQuestionNumberRule(solverQuestionType);

  container.innerHTML = `
    <article class="card solver-card">
      <div class="q-header">
        <span class="q-badge">✨ 幫我解題・智慧指令與全螢幕解析</span>
        <span style="font-size:0.8rem; color:var(--text-muted);">詞彙級別：大考中心六級（Lv. 3 ～ Lv. 6）</span>
      </div>

      <!-- Step 1: 選擇題型並匯入題目（上傳圖片與上傳考卷分開，並附題目內容清除鍵） -->
      <div style="margin-bottom:1.25rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <div class="solver-step-badge">Step 1: 選擇題型並輸入題目</div>
          <button type="button" class="solver-clear-btn" id="btnClearQuestionText">🧹 清除題目內容</button>
        </div>

        <div class="solver-controls-row" style="margin-top:0.2rem; margin-bottom:0.6rem;">
          <select id="solverTypeSelect" class="solver-select" aria-label="選擇題型">
            ${qTypes.map(qt => `<option value="${qt}" ${solverQuestionType === qt ? 'selected' : ''}>題型：${qt}</option>`).join('')}
          </select>
          <label class="solver-btn" style="cursor:pointer;">
            🖼️ 上傳圖片
            <input type="file" id="solverPhotoInput" accept="image/*" style="display:none;">
          </label>
          <label class="solver-btn" style="cursor:pointer;">
            📑 上傳考卷（PDF／Word／TXT）
            <input type="file" id="solverDocInput" accept=".pdf,.doc,.docx,.txt,text/plain,application/pdf" style="display:none;">
          </label>
        </div>

        <div id="solverNumLimitNote" class="solver-banner-note ${showNumWarning ? '' : 'hidden'}">
          ⚠️ 依題號辨識題型（綜合測驗、文意選填、篇章結構、閱讀測驗、混合題）提醒：請上傳 <strong>111 年以後</strong>的學測題目（110 年以前題號編排不同）。
        </div>

        <textarea id="solverInputText" class="solver-textarea" style="margin-top:0.65rem;" placeholder="可直接貼上題目文字，或使用上方「上傳圖片」、「上傳考卷（PDF／Word／TXT）」自動帶入...">${escapeAttr(solverQuestionText)}</textarea>

        <div id="solverImgPreviewWrap" class="${solverUploadedImageDataUrl ? '' : 'hidden'}">
          <div class="solver-img-preview-box">
            <img id="solverImgPreviewThumb" src="${escapeAttr(solverUploadedImageDataUrl)}" class="solver-img-thumb" alt="已上傳題目圖片">
            <div style="flex:1; min-width:180px;">
              <div style="font-size:0.86rem; font-weight:700;">已載入圖片：<span id="solverImgNameText">${escapeAttr(solverUploadedImageName)}</span></div>
              <div style="font-size:0.78rem; color:var(--text-secondary); margin-top:0.2rem;">若含情境圖、圖表或表情符號，建議使用下方「Gemini 圖片轉文字備案」取得完整畫面敘述。</div>
            </div>
            <button type="button" class="reset-section-btn" id="btnClearSolverImg">✕ 移除圖片</button>
          </div>
        </div>

        <!-- 圖片辨識備案：一鍵複製「圖片轉文字＋圖片敘述」指令給 Gemini -->
        <div class="solver-backup-box">
          <div class="solver-backup-title">📱 圖片辨識備案：一鍵複製「圖片轉文字＋圖片敘述」指令貼給 Gemini</div>
          <div class="solver-controls-row" style="margin-top:0.35rem; margin-bottom:0.45rem;">
            <button type="button" class="solver-btn" id="btnCopyPhotoBackupPrompt">📋 一鍵複製「圖片轉文字＋圖片敘述」指令</button>
            <button type="button" class="solver-btn gemini" id="btnGoGeminiBackup">🚀 前往 Gemini</button>
          </div>
          <textarea id="solverPhotoBackupPrompt" class="solver-textarea" style="min-height:80px; font-size:0.84rem;" readonly>${escapeAttr(solverPhotoVisionPromptText || buildPhotoToTextPrompt(solverQuestionType))}</textarea>
        </div>
      </div>

      <!-- Step 2: [生成解題內容指令] + [複製指令] + [前往 Gemini] -->
      <div style="margin-bottom:1.25rem;">
        <div class="solver-step-badge">Step 2: 生成解題指令並前往 Gemini</div>
        <div class="solver-controls-row" style="margin-top:0.2rem; margin-bottom:0.65rem;">
          <button type="button" class="solver-btn primary" id="btnGenSolverPrompt">⚙️ 生成解題內容指令</button>
          <button type="button" class="solver-btn" id="btnCopySolverPrompt">📋 複製指令</button>
          <button type="button" class="solver-btn gemini" id="btnGoGemini">🚀 前往 Gemini</button>
        </div>
        <textarea id="solverGeneratedPrompt" class="solver-textarea" style="min-height:125px; font-size:0.86rem;" placeholder="點擊「生成解題內容指令」後，此處會顯示已套用題型與大考中心六級詞彙規範的指令...">${escapeAttr(solverPromptText)}</textarea>
        <div class="solver-status-msg" id="solverStatusMsg"></div>
      </div>

      <!-- Step 3: 解題內容貼上欄位（附清除鍵） + [載入解題內容] -->
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <div class="solver-step-badge">Step 3: 貼上解題內容並載入</div>
          <button type="button" class="solver-clear-btn" id="btnClearSolutionPaste">🧹 清除解題內容</button>
        </div>
        <textarea id="solverPasteSolution" class="solver-textarea" style="margin-top:0.2rem; min-height:135px;" placeholder="請將 Gemini 產生的解題內容貼在此處...">${escapeAttr(solverSolutionPaste)}</textarea>
        <div class="solver-controls-row">
          <button type="button" class="solver-btn primary" id="btnLoadSolvedModal">🖥️ 載入解題內容</button>
        </div>
      </div>
    </article>
  `;

  const inputTa = document.getElementById('solverInputText');
  const photoInp = document.getElementById('solverPhotoInput');
  const docInp = document.getElementById('solverDocInput');
  const typeSel = document.getElementById('solverTypeSelect');
  const numNote = document.getElementById('solverNumLimitNote');
  const backupTa = document.getElementById('solverPhotoBackupPrompt');
  const promptTa = document.getElementById('solverGeneratedPrompt');
  const pasteTa = document.getElementById('solverPasteSolution');
  const statusEl = document.getElementById('solverStatusMsg');
  const imgWrap = document.getElementById('solverImgPreviewWrap');
  const imgThumb = document.getElementById('solverImgPreviewThumb');
  const imgNameEl = document.getElementById('solverImgNameText');

  inputTa.addEventListener('input', () => { solverQuestionText = inputTa.value; });
  typeSel.addEventListener('change', () => {
    solverQuestionType = typeSel.value;
    numNote.classList.toggle('hidden', !needsQuestionNumberRule(solverQuestionType));
    solverPhotoVisionPromptText = buildPhotoToTextPrompt(solverQuestionType);
    backupTa.value = solverPhotoVisionPromptText;
  });
  promptTa.addEventListener('input', () => { solverPromptText = promptTa.value; });
  pasteTa.addEventListener('input', () => { solverSolutionPaste = pasteTa.value; });

  document.getElementById('btnClearQuestionText').addEventListener('click', () => {
    solverQuestionText = '';
    inputTa.value = '';
    statusEl.textContent = '🧹 已清除題目內容。';
  });

  document.getElementById('btnClearSolutionPaste').addEventListener('click', () => {
    solverSolutionPaste = '';
    pasteTa.value = '';
    statusEl.textContent = '🧹 已清除解題內容。';
  });

  photoInp.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    solverUploadedImageName = file.name || 'image.jpg';
    const reader = new FileReader();
    reader.onload = (ev) => {
      solverUploadedImageDataUrl = String(ev.target.result || '');
      imgThumb.src = solverUploadedImageDataUrl;
      imgNameEl.textContent = solverUploadedImageName;
      imgWrap.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
    await runImageOcrToText(file, statusEl, inputTa);
  });

  document.getElementById('btnClearSolverImg').addEventListener('click', () => {
    solverUploadedImageDataUrl = '';
    solverUploadedImageName = '';
    imgThumb.src = '';
    imgWrap.classList.add('hidden');
  });

  docInp.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const fname = (file.name || '').toLowerCase();
    const curType = typeSel.value;
    if (needsQuestionNumberRule(curType)) {
      statusEl.textContent = `⏳ 正在從「${file.name}」抓取「${curType}」題目（請確認為 111 年以後學測題目）...`;
    } else {
      statusEl.textContent = `⏳ 正在從「${file.name}」抓取「${curType}」內容...`;
    }

    try {
      let extracted = '';
      if (fname.endsWith('.pdf') || file.type === 'application/pdf') {
        extracted = await extractPdfTextByType(file, curType);
      } else if (fname.endsWith('.docx') || fname.endsWith('.doc')) {
        extracted = await extractDocxTextByType(file, curType);
      } else {
        const rawTxt = await file.text();
        extracted = extractByQuestionTypeFromFullExam(rawTxt, curType) || rawTxt.trim();
      }

      if (extracted) {
        solverQuestionText = extracted;
        inputTa.value = extracted;
        statusEl.textContent = `✅ 已依「${curType}」從 ${file.name} 抓取內容，可確認後按「生成解題內容指令」。`;
      } else {
        statusEl.textContent = `⚠️ 未在 ${file.name} 中自動抓到「${curType}」段落，請手動貼上題目文字。`;
      }
    } catch (err) {
      statusEl.textContent = `⚠️ ${err.message}`;
    }
  });

  document.getElementById('btnCopyPhotoBackupPrompt').addEventListener('click', async () => {
    const txt = buildPhotoToTextPrompt(typeSel.value);
    solverPhotoVisionPromptText = txt;
    backupTa.value = txt;
    try {
      await navigator.clipboard.writeText(txt);
      statusEl.textContent = '📋 已複製「圖片轉文字＋圖片敘述」備案指令！請按「前往 Gemini」上傳圖片並貼上指令。';
    } catch (err) {
      backupTa.select();
      document.execCommand('copy');
      statusEl.textContent = '📋 已選取並複製備案指令！請按「前往 Gemini」上傳圖片並貼上指令。';
    }
  });

  document.getElementById('btnGoGeminiBackup').addEventListener('click', () => {
    window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
    statusEl.textContent = '🚀 已開啟 Gemini，請上傳圖片並貼上備案指令，取得文字後回到上方輸入框貼上。';
  });

  document.getElementById('btnGenSolverPrompt').addEventListener('click', () => {
    solverQuestionText = inputTa.value.trim();
    solverQuestionType = typeSel.value;
    if (!solverQuestionText) {
      statusEl.textContent = '⚠️ 請先輸入、上傳圖片或上傳考卷取得題目內容，再生成指令。';
      return;
    }
    solverPromptText = buildSolverPrompt(solverQuestionType, solverQuestionText);
    promptTa.value = solverPromptText;
    statusEl.textContent = `✅ 已生成「${solverQuestionType}」解題指令（已比對大考中心六等級詞彙表）。`;
  });

  document.getElementById('btnCopySolverPrompt').addEventListener('click', async () => {
    const textToCopy = promptTa.value.trim() || (inputTa.value.trim() ? buildSolverPrompt(typeSel.value, inputTa.value.trim()) : '');
    if (!textToCopy) {
      statusEl.textContent = '⚠️ 目前沒有可複製的指令，請先生成指令。';
      return;
    }
    promptTa.value = textToCopy;
    solverPromptText = textToCopy;
    try {
      await navigator.clipboard.writeText(textToCopy);
      statusEl.textContent = '📋 已複製指令至剪貼簿！接下來可按「前往 Gemini」貼上送出。';
    } catch (err) {
      promptTa.select();
      document.execCommand('copy');
      statusEl.textContent = '📋 已選取並複製指令！接下來可按「前往 Gemini」貼上送出。';
    }
  });

  document.getElementById('btnGoGemini').addEventListener('click', () => {
    window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
    statusEl.textContent = '🚀 已開啟 Gemini 新分頁，請貼上指令並取得解題內容後回到此頁貼上。';
  });

  document.getElementById('btnLoadSolvedModal').addEventListener('click', () => {
    solverSolutionPaste = pasteTa.value;
    try {
      solvedPackCache = normalizeSolvedData(solverSolutionPaste);
      statusEl.textContent = '✅ 已成功載入解題內容，開啟全螢幕視窗。';
      openSolvedFullScreenModal(solvedPackCache);
    } catch (err) {
      statusEl.textContent = `❌ ${err.message}`;
    }
  });
}

function initFallbackMemory() {
  getAllYearsVocabSeed().forEach(v => {
    if (!vocabStateMap[v.id]) {
      vocabStateMap[v.id] = { id: v.id, checked: true, srsLevel: 0, intervalDays: 0, nextReview: 0 };
    }
  });
}

function initDB() {
  return new Promise((resolve) => {
    if (!('indexedDB' in window)) {
      initFallbackMemory();
      resolve();
      return;
    }
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_VOCAB)) {
          db.createObjectStore(STORE_VOCAB, { keyPath: 'id' });
        }
      };
      req.onsuccess = async (e) => {
        dbInstance = e.target.result;
        await syncSeedWithDB();
        resolve();
      };
      req.onerror = () => {
        initFallbackMemory();
        resolve();
      };
    } catch (err) {
      initFallbackMemory();
      resolve();
    }
  });
}

function syncSeedWithDB() {
  return new Promise((resolve) => {
    const tx = dbInstance.transaction(STORE_VOCAB, 'readwrite');
    const store = tx.objectStore(STORE_VOCAB);
    const getAllReq = store.getAll();
    getAllReq.onsuccess = () => {
      const existing = {};
      getAllReq.result.forEach(item => existing[item.id] = item);

      getAllYearsVocabSeed().forEach(v => {
        if (!existing[v.id]) {
          const initRecord = {
            id: v.id,
            checked: true,
            srsLevel: 0,
            intervalDays: 0,
            nextReview: 0
          };
          store.put(initRecord);
          vocabStateMap[v.id] = initRecord;
        } else {
          vocabStateMap[v.id] = existing[v.id];
        }
      });
      resolve();
    };
  });
}

function updateVocabState(id, patch) {
  return new Promise((resolve) => {
    const updated = { ...vocabStateMap[id], ...patch };
    vocabStateMap[id] = updated;
    if (!dbInstance) {
      updateDueBadge();
      resolve();
      return;
    }
    const tx = dbInstance.transaction(STORE_VOCAB, 'readwrite');
    tx.objectStore(STORE_VOCAB).put(updated);
    tx.oncomplete = () => {
      updateDueBadge();
      resolve();
    };
  });
}

/* =====================================================================
   通用彈出視窗控制 (Modal Controller)
   ===================================================================== */
function openModal(title, bodyHTML) {
  const modal = document.getElementById('globalModal');
  const bodyEl = document.getElementById('globalModalBody');
  document.getElementById('globalModalTitle').textContent = title;
  bodyEl.innerHTML = `<div class="modal-body-inner">${bodyHTML}</div>`;
  bodyEl.scrollTop = 0;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden'; // 鎖定背景捲動
  // 確保視窗在 display:flex 渲染完成後強制回到最頂端，不受前一次關閉視窗前捲動位置影響
  bodyEl.scrollTop = 0;
  requestAnimationFrame(() => {
    bodyEl.scrollTop = 0;
  });
}

function closeModal() {
  const modal = document.getElementById('globalModal');
  const bodyEl = document.getElementById('globalModalBody');
  bodyEl.scrollTop = 0;
  modal.classList.remove('open');
  bodyEl.innerHTML = '';
  document.body.style.overflow = '';
  window.speechSynthesis.cancel();
  resetTtsButtons();
}

function initModalEvents() {
  const modal = document.getElementById('globalModal');
  document.getElementById('globalModalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* =====================================================================
   Text-to-Speech (en-US) 語音引擎與播放狀態控制
   ===================================================================== */
let ttsRate = parseFloat(localStorage.getItem('gsat_tts_rate')) || 0.8;
let currentSpeakingBtn = null;

document.addEventListener('click', (e) => {
  const ttsBtn = e.target.closest('[data-speak]');
  if (ttsBtn) {
    speakText(ttsBtn.getAttribute('data-speak'), ttsBtn);
  }
});

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function speakText(text, btnElement = null) {
  if (!('speechSynthesis' in window)) {
    alert('您的瀏覽器不支援語音朗讀功能。');
    return;
  }

  if (window.speechSynthesis.speaking && currentSpeakingBtn === btnElement) {
    window.speechSynthesis.cancel();
    resetTtsButtons();
    return;
  }

  window.speechSynthesis.cancel();
  resetTtsButtons();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = ttsRate;

  const voices = window.speechSynthesis.getVoices();
  const enVoice = voices.find(v => v.lang === 'en-US' && v.name.includes('Google')) ||
                  voices.find(v => v.lang === 'en-US');
  if (enVoice) utterance.voice = enVoice;

  if (btnElement) {
    currentSpeakingBtn = btnElement;
    btnElement.classList.add('playing');
    btnElement.dataset.origText = btnElement.innerHTML;
    btnElement.innerHTML = '🔇 停止';
  }

  utterance.onend = () => resetTtsButtons();
  utterance.onerror = () => resetTtsButtons();

  window.speechSynthesis.speak(utterance);
}

function resetTtsButtons() {
  if (currentSpeakingBtn && currentSpeakingBtn.dataset.origText) {
    currentSpeakingBtn.innerHTML = currentSpeakingBtn.dataset.origText;
    currentSpeakingBtn.classList.remove('playing');
  }
  currentSpeakingBtn = null;
}

/* =====================================================================
   設定面板互動（字體、主題、語速 0.5x ~ 1.2x，預設 0.8x）
   ===================================================================== */
function initSettings() {
  const savedFont = localStorage.getItem('gsat_font') || 'medium';
  const savedTheme = localStorage.getItem('gsat_theme') || 'paper';

  document.documentElement.setAttribute('data-font', savedFont);
  document.documentElement.setAttribute('data-theme', savedTheme);

  updateSegActive('fontSelector', savedFont);
  updateSegActive('themeSelector', savedTheme);
  updateRateUI();

  const popover = document.getElementById('settingsPopover');
  document.getElementById('btnSettings').addEventListener('click', (e) => {
    e.stopPropagation();
    popover.classList.toggle('open');
  });
  document.getElementById('btnCloseSettings').addEventListener('click', (e) => {
    e.stopPropagation();
    popover.classList.remove('open');
  });
  document.addEventListener('click', (e) => {
    if (!popover.contains(e.target) && e.target.id !== 'btnSettings') {
      popover.classList.remove('open');
    }
  });

  document.getElementById('fontSelector').addEventListener('click', (e) => {
    if (!e.target.dataset.val) return;
    const val = e.target.dataset.val;
    document.documentElement.setAttribute('data-font', val);
    localStorage.setItem('gsat_font', val);
    updateSegActive('fontSelector', val);
  });

  document.getElementById('themeSelector').addEventListener('click', (e) => {
    if (!e.target.dataset.val) return;
    const val = e.target.dataset.val;
    document.documentElement.setAttribute('data-theme', val);
    localStorage.setItem('gsat_theme', val);
    updateSegActive('themeSelector', val);
  });

  document.getElementById('rateDec').addEventListener('click', () => {
    ttsRate = Math.max(0.5, Math.round((ttsRate - 0.1) * 10) / 10);
    localStorage.setItem('gsat_tts_rate', ttsRate);
    updateRateUI();
  });

  document.getElementById('rateInc').addEventListener('click', () => {
    ttsRate = Math.min(1.2, Math.round((ttsRate + 0.1) * 10) / 10);
    localStorage.setItem('gsat_tts_rate', ttsRate);
    updateRateUI();
  });
}

function updateSegActive(containerId, val) {
  document.querySelectorAll(`#${containerId} .seg-btn`).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.val === val);
  });
}

function updateRateUI() {
  document.getElementById('rateDisplay').textContent = `${ttsRate.toFixed(1)}x`;
  document.getElementById('rateDec').disabled = ttsRate <= 0.5;
  document.getElementById('rateInc').disabled = ttsRate >= 1.2;
}

/* =====================================================================
   畫面渲染：11大題導覽、單題渲染、題組文章渲染
   ===================================================================== */
let currentSectionId = 'sec01_vocab';

function renderSectionNav() {
  const nav = document.getElementById('sectionNav');
  nav.innerHTML = SECTIONS_META.map(sec => `
    <button class="sec-pill ${sec.id === currentSectionId ? 'active' : ''} ${!sec.ready ? 'locked' : ''}"
            data-sec="${sec.id}">
      ${sec.title} ${sec.ready ? '' : '🔒'}
    </button>
  `).join('');

  nav.querySelectorAll('.sec-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const sec = SECTIONS_META.find(s => s.id === btn.dataset.sec);
      if (!sec.ready) {
        alert(`「${sec.title}」模組架構已預留完成！11 大題型目前已全數開放。`);
        return;
      }
      window.speechSynthesis.cancel();
      resetTtsButtons();
      currentSectionId = sec.id;
      renderSectionNav();
      renderMainContent();
    });
  });
}

function renderVocabCardsHTML(vocabIds) {
  const activeVocabs = vocabIds
    .map(vid => VOCAB_SEED.find(v => v.id === vid))
    .filter(v => v && vocabStateMap[v.id]?.checked);

  if (activeVocabs.length === 0) {
    return `<div style="font-size:0.86rem; color:var(--text-muted); padding:0.35rem 0;">（本句 Lv. 3 ～ Lv. 6 單字皆已於「單字庫」中取消勾選標記為已學會）</div>`;
  }

  return activeVocabs.map(v => `
    <div class="vocab-item-card">
      <div class="vocab-top">
        <div>
          <span class="word-title">${v.word}</span>
          <span class="syllables">${v.syllables}</span>
          <span style="font-size:0.85rem; color:var(--text-secondary);">(${v.pos})</span>
          <span class="cefr-tag">${v.cefr}</span>
        </div>
        <button class="tts-btn" data-speak="${escapeAttr(v.word)}">🔊 單字</button>
      </div>
      <div style="font-weight:600;">${v.zh}</div>
      <div class="collocation-box">
        <strong>高頻搭配與語塊：</strong>${v.collocations.join(' ／ ')}
      </div>
      <div style="margin-top:0.45rem; font-size:0.9rem; display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
        <span><em>Ex:</em> ${v.context}</span>
        <button class="tts-btn" data-speak="${escapeAttr(v.context)}">🔊 例句</button>
      </div>
    </div>
  `).join('');
}

function renderMainContent() {
  const sec = SECTIONS_META.find(s => s.id === currentSectionId);
  if (sec.type === 'single_q') {
    renderSingleQuestions();
  } else if (sec.type === 'passage_q') {
    renderPassageSection();
  } else if (sec.type === 'writing_q') {
    if (currentSectionId === 'sec11_essay') renderEssaySection();
    else renderTranslationSection();
  }
}


/* =====================================================================
   渲染 (10) 中譯英：
   - 提供練習輸入框，按下 [📢 公布參考答案] 後顯示多組高分參考譯文（附美式發音）
   - [🔍 逐句解說] 與 [🧭 篇章／寫作邏輯解說] 皆開啟全螢幕視窗
   ===================================================================== */
function renderTranslationSection() {
  const container = document.getElementById('questionsContainer');
  const items = TRANSLATION_DATA.filter(t => t.sectionId === currentSectionId);

  const toolbarHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem; flex-wrap:wrap; gap:0.5rem;">
      <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:600;">第貳部分、混合題與非選擇題｜一、中譯英（占 8 分）</span>
      <button class="reset-section-btn" onclick="resetCurrentSectionAnswers()">🔄 重新作答</button>
    </div>
  `;

  container.innerHTML = toolbarHTML + items.map(t => {
    const savedText = getAns(t.id) || '';
    const isRevealed = Boolean(getRev(t.id));

    const samplesHTML = t.sampleAnswers.map(sa => `
      <div class="sample-ans-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.3rem;">
          <span style="font-size:0.8rem; font-weight:800; color:var(--success-text);">${sa.label}</span>
          <button class="tts-btn" data-speak="${escapeAttr(sa.en)}">🔊 朗讀譯文</button>
        </div>
        <div style="font-weight:700; font-size:1.02rem; line-height:1.65;">${sa.en}</div>
      </div>
    `).join('');

    return `
      <article class="card" id="card-${t.id}">
        <div class="q-header">
          <span class="q-badge">中譯英 第 ${t.num} 題（${t.points}分）</span>
        </div>

        <div class="q-stem" style="font-weight:700; font-size:1.08rem;">${t.zhPrompt}</div>

        <textarea class="writing-textarea" data-tid="${t.id}" placeholder="請在此輸入你的英文翻譯練習（完成後點擊下方「公布參考答案」核對）...">${escapeAttr(savedText)}</textarea>

        <div id="trans-samples-${t.id}" class="${isRevealed ? '' : 'hidden'}" style="margin-bottom:0.85rem;">
          ${samplesHTML}
        </div>

        <div class="analysis-toggles">
          <button class="reveal-btn ${isRevealed ? 'revealed' : ''}" id="btnReveal-${t.id}" onclick="revealTranslationAnswer('${t.id}')">
            ${isRevealed ? '✅ 已公布參考答案' : '📢 公布參考答案'}
          </button>
          <button class="toggle-pill" onclick="openTransSentModal('${t.id}')">🔍 逐句解說（單字＋意群句構）</button>
          <button class="toggle-pill" onclick="openTransDiscModal('${t.id}')">🧭 中翻英斷句與避錯解析</button>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('.writing-textarea').forEach(ta => {
    ta.addEventListener('input', () => {
      setAns(ta.dataset.tid, ta.value);
    });
  });
}

function revealTranslationAnswer(tid) {
  setRev(tid, true);
  const box = document.getElementById(`trans-samples-${tid}`);
  if (box) box.classList.remove('hidden');
  const btn = document.getElementById(`btnReveal-${tid}`);
  if (btn) {
    btn.classList.add('revealed');
    btn.textContent = '✅ 已公布參考答案';
  }
}

function openTransSentModal(tid) {
  const t = TRANSLATION_DATA.find(item => item.id === tid);
  if (!t) return;

  const chunksHTML = t.chunks.map(c => `
    <span class="chunk-seg ${c.type}">
      <span class="chunk-tag">${c.role}</span>
      ${c.text}
    </span>
  `).join(' / ');

  const samplesSummaryHTML = t.sampleAnswers.map(sa => `
    <div style="margin-bottom:0.5rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
        <span style="font-size:0.78rem; font-weight:800; color:var(--accent-primary);">${sa.label}</span>
        <button class="tts-btn" data-speak="${escapeAttr(sa.en)}">🔊 朗讀</button>
      </div>
      <div style="font-weight:700;">${sa.en}</div>
    </div>
  `).join('');

  const bodyHTML = `
    <div class="sent-breakdown-card" style="margin-bottom:0.85rem;">
      <div class="sentence-zh-box" style="margin-bottom:0.65rem;"><strong>🇹🇼 原題：</strong>${t.zhPrompt}</div>
      ${samplesSummaryHTML}
    </div>

    <div class="panel-section-title">
      <span>① 意群切分 (Chunking) 與核心句型</span>
    </div>
    <div class="chunk-box">${chunksHTML}</div>
    <div style="font-size:0.93rem; margin-bottom:1.1rem; line-height:1.65;">${t.grammarNote}</div>

    <div class="panel-section-title">
      <span>② 核心單字（Lv. 3 ～ Lv. 6）與搭配詞</span>
    </div>
    ${renderVocabCardsHTML(t.vocabIds)}
  `;

  openModal(`中譯英 第 ${t.num} 題・逐句解說（單字＋意群句構）`, bodyHTML);
}

function openTransDiscModal(tid) {
  const t = TRANSLATION_DATA.find(item => item.id === tid);
  if (!t) return;

  const bodyHTML = `
    <div class="discourse-card" style="border-left: 4px solid var(--accent-primary);">
      <div class="discourse-role-badge">中翻英拆解步驟與常見扣分地雷</div>
      <div style="font-size:0.96rem; line-height:1.7;">${t.discourseNote}</div>
    </div>
    <div class="sent-breakdown-card" style="margin-bottom:0;">
      <div class="sentence-zh-box" style="margin-bottom:0.55rem;"><strong>🇹🇼 中文題目：</strong>${t.zhPrompt}</div>
      <div style="font-weight:700; color:var(--success-text);">✅ 標準譯文：${t.sampleAnswers[0].en}</div>
    </div>
  `;

  openModal(`中譯英 第 ${t.num} 題・斷句與避錯解析`, bodyHTML);
}


/* =====================================================================
   渲染 (11) 英文作文：
   - 提供寫作輸入區與即時英文單字計數
   - 按下 [📢 公布範文] 後顯示兩段式高分範文、中譯與全文朗讀
   - [🔍 逐句解說] 與 [🧭 篇章／寫作邏輯解說] 皆開啟全螢幕視窗
   ===================================================================== */
function countEnglishWords(text) {
  const matches = String(text || '').trim().match(/[A-Za-z]+(?:'[A-Za-z]+)*/g);
  return matches ? matches.length : 0;
}

function renderEssaySection() {
  const container = document.getElementById('questionsContainer');
  const e = ESSAY_DATA;
  const savedText = getAns(e.id) || '';
  const isRevealed = Boolean(getRev(e.id));
  const wordCount = countEnglishWords(savedText);

  // 1. 詞彙 & 短句：不使用粗體，每項附 🔊 啟動 TTS
  const vocabGuideHTML = e.vocabCategories.map(cat => `
    <div style="margin-top:0.55rem;">
      <div style="color:var(--text-primary);">${cat.category}：</div>
      <ul class="essay-guide-list">
        ${cat.items.map(item => `
          <li>
            ${item.en}（${item.zh}）
            <button type="button" class="mini-tts-btn" data-speak="${escapeAttr(item.en)}" title="朗讀片語">🔊</button>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  // 2. 句型：條列呈現，不需要 🔊
  const patternGuideHTML = e.patternCategories.map(cat => `
    <div style="margin-top:0.55rem;">
      <div style="font-weight:700; color:var(--text-primary);">${cat.category}：</div>
      <ul class="essay-guide-list">
        ${cat.items.map(item => `
          <li>
            <code>${item.pattern}</code>（${item.zh}）<br>
            <span style="font-size:0.86rem; color:var(--text-secondary);">例：${item.example}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  // 3. 建議段落架構：精簡骨架指引，不提供過多細節
  const outlineGuideHTML = `
    <div style="font-size:0.86rem; color:var(--text-secondary); margin:0.4rem 0 0.65rem; line-height:1.6;">
      💡 ${e.outlineGuide.reminder}
    </div>
    <div style="margin-top:0.45rem;">
      <div style="font-weight:800; color:var(--accent-primary);">第一段：</div>
      <ul class="essay-guide-list">
        ${e.outlineGuide.para1.map(step => `<li>${step}</li>`).join('')}
      </ul>
    </div>
    <div style="margin-top:0.45rem;">
      <div style="font-weight:800; color:var(--accent-primary);">第二段：</div>
      <ul class="essay-guide-list">
        ${e.outlineGuide.para2.map(step => `<li>${step}</li>`).join('')}
      </ul>
    </div>
  `;

  // 雙程度範文：文章內容與中譯不使用粗體（font-weight:400）；轉承詞用粗體；套用句型用 <mark></mark> 標示
  const modelsHTML = e.models.map((m, idx) => {
    const p1Words = countEnglishWords(m.para1Plain);
    const p2Words = countEnglishWords(m.para2Plain);
    const fullText = `${m.para1Plain} ${m.para2Plain}`;
    return `
      <div class="essay-para-card" style="border-left: 4px solid var(--success-text); margin-bottom:${idx === e.models.length - 1 ? '0' : '1rem'}; font-weight:400;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.65rem;">
          <span style="font-weight:800; font-size:1rem; color:var(--success-text);">🌟 ${m.levelTag}</span>
          <button class="tts-btn" data-speak="${escapeAttr(fullText)}">🔊 朗讀整篇範文</button>
        </div>

        <div style="margin-bottom:0.85rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.3rem;">
            <span class="q-badge">第一段（${p1Words} words）</span>
            <button class="tts-btn" data-speak="${escapeAttr(m.para1Plain)}">🔊 朗讀第一段</button>
          </div>
          <div style="font-weight:400; margin-bottom:0.45rem; line-height:1.75;">${m.para1Formatted}</div>
          <div class="sentence-zh-box" style="margin-bottom:0; font-weight:400;">🇹🇼 中譯：${m.para1Zh}</div>
        </div>

        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.3rem;">
            <span class="q-badge">第二段（${p2Words} words）</span>
            <button class="tts-btn" data-speak="${escapeAttr(m.para2Plain)}">🔊 朗讀第二段</button>
          </div>
          <div style="font-weight:400; margin-bottom:0.45rem; line-height:1.75;">${m.para2Formatted}</div>
          <div class="sentence-zh-box" style="margin-bottom:0; font-weight:400;">🇹🇼 中譯：${m.para2Zh}</div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem; flex-wrap:wrap; gap:0.5rem;">
      <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:600;">第參部分、非選擇題｜二、英文作文（占 20 分）</span>
      <button class="reset-section-btn" onclick="resetCurrentSectionAnswers()">🔄 重新作答</button>
    </div>

    <article class="card">
      <div class="q-header">
        <span class="q-badge">${e.title}</span>
      </div>

      <div class="essay-prompt-box">${e.prompt}</div>

      <!-- 補充說明三項：1.詞彙&短句 2.句型 3.建議段落架構 -->
      <div class="essay-para-card" style="margin-bottom:0.75rem; font-size:0.92rem;">
        <div style="font-weight:800; font-size:0.98rem; color:var(--accent-primary);">1. 詞彙 &amp; 短句（Vocabulary &amp; Phrases）</div>
        ${vocabGuideHTML}
      </div>

      <div class="essay-para-card" style="margin-bottom:0.75rem; font-size:0.92rem;">
        <div style="font-weight:800; font-size:0.98rem; color:var(--accent-primary);">2. 句型（Sentence Patterns）</div>
        ${patternGuideHTML}
      </div>

      <div class="essay-para-card" style="margin-bottom:0.95rem; font-size:0.92rem;">
        <div style="font-weight:800; font-size:0.98rem; color:var(--accent-primary);">3. 建議段落架構</div>
        ${outlineGuideHTML}
      </div>

      <textarea class="essay-textarea" id="essayTextarea" placeholder="請先在心中或紙上列出第一段與第二段大綱，再於此撰寫英文作文草稿（至少 120 words）...">${escapeAttr(savedText)}</textarea>

      <div class="essay-meta-bar">
        <span id="essayWordCount">目前英文單字數：<strong>${wordCount}</strong> words（學測規定：至少 120 words）</span>
        <span>💡 切換分頁或開啟解說視窗時，草稿會自動保留</span>
      </div>

      <div id="essay-model-box" class="${isRevealed ? '' : 'hidden'}" style="margin-bottom:0.9rem;">
        ${modelsHTML}
      </div>

      <div class="analysis-toggles">
        <button class="reveal-btn ${isRevealed ? 'revealed' : ''}" id="btnRevealEssay" onclick="revealEssayModel()">
          ${isRevealed ? '✅ 已公布雙程度範文' : '📢 公布雙程度範文'}
        </button>
        <button class="toggle-pill" onclick="openEssaySentModal()">🔍 逐句解說（單字＋意群句構）</button>
        <button class="toggle-pill" onclick="openEssayDiscModal()">🧭 篇章與寫作架構解說</button>
      </div>
    </article>
  `;

  const ta = document.getElementById('essayTextarea');
  const wcEl = document.getElementById('essayWordCount');
  ta.addEventListener('input', () => {
    setAns(e.id, ta.value);
    const cnt = countEnglishWords(ta.value);
    wcEl.innerHTML = `目前英文單字數：<strong>${cnt}</strong> words（學測規定：至少 120 words）`;
  });
}

function revealEssayModel() {
  setRev(ESSAY_DATA.id, true);
  const box = document.getElementById('essay-model-box');
  if (box) box.classList.remove('hidden');
  const btn = document.getElementById('btnRevealEssay');
  if (btn) {
    btn.classList.add('revealed');
    btn.textContent = '✅ 已公布雙程度範文';
  }
}

function openEssaySentModal(selectedModelId = 'm1') {
  const e = ESSAY_DATA;
  window.speechSynthesis.cancel();
  resetTtsButtons();

  const activeId = selectedModelId === 'm2' ? 'm2' : 'm1';
  const filteredSentences = e.sentences.filter(s => s.modelId === activeId);

  const switcherHTML = `
    <div style="display:flex; gap:0.5rem; margin-bottom:1rem; flex-wrap:wrap;" role="tablist" aria-label="選擇範文逐句解說">
      <button type="button"
              class="srs-pill-btn ${activeId === 'm1' ? 'active' : ''}"
              style="padding:0.45rem 0.9rem; font-size:0.88rem;"
              onclick="openEssaySentModal('m1')">
        📘 範文一（A1–A2 程度）
      </button>
      <button type="button"
              class="srs-pill-btn ${activeId === 'm2' ? 'active' : ''}"
              style="padding:0.45rem 0.9rem; font-size:0.88rem;"
              onclick="openEssaySentModal('m2')">
        📗 範文二（A2–B1 程度）
      </button>
    </div>
  `;

  const sentencesHTML = filteredSentences.map(s => {
    const chunksHTML = s.chunks.map(c => `
      <span class="chunk-seg ${c.type}">
        <span class="chunk-tag">${c.role}</span>
        ${c.text}
      </span>
    `).join(' / ');

    return `
      <div class="sent-breakdown-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem; gap:0.5rem; flex-wrap:wrap;">
          <span class="q-badge">${s.modelTitle}・第 ${s.pNum} 段・第 ${s.sNum} 句</span>
          <button class="tts-btn" data-speak="${escapeAttr(s.en)}">🔊 朗讀本句</button>
        </div>
        <div style="font-weight:700; margin-bottom:0.55rem; color:var(--text-primary);">${s.en}</div>
        <div class="sentence-zh-box"><strong>🇹🇼 中譯：</strong>${s.zh}</div>
        <div class="chunk-box">${chunksHTML}</div>
        <div style="font-size:0.9rem; margin-bottom:${s.vocabIds.length > 0 ? '0.75rem' : '0'}; line-height:1.6;"><strong>文法與句構重點：</strong>${s.grammar}</div>
        ${s.vocabIds.length > 0 ? `<div style="font-size:0.84rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.35rem;">Lv. 3 ～ Lv. 6單字：</div>${renderVocabCardsHTML(s.vocabIds)}` : ''}
      </div>
    `;
  }).join('');

  openModal('英文作文・逐句解說（單字＋意群句構）', switcherHTML + sentencesHTML);
}

function openEssayDiscModal(selectedModelId = 'm1') {
  const e = ESSAY_DATA;
  window.speechSynthesis.cancel();
  resetTtsButtons();

  const activeId = selectedModelId === 'm2' ? 'm2' : 'm1';
  const dm = e.discourseModels[activeId];

  const switcherHTML = `
    <div style="display:flex; gap:0.5rem; margin-bottom:1rem; flex-wrap:wrap;" role="tablist" aria-label="選擇範文篇章與寫作架構解說">
      <button type="button"
              class="srs-pill-btn ${activeId === 'm1' ? 'active' : ''}"
              style="padding:0.45rem 0.9rem; font-size:0.88rem;"
              onclick="openEssayDiscModal('m1')">
        📘 範文一（A1–A2 程度）
      </button>
      <button type="button"
              class="srs-pill-btn ${activeId === 'm2' ? 'active' : ''}"
              style="padding:0.45rem 0.9rem; font-size:0.88rem;"
              onclick="openEssayDiscModal('m2')">
        📗 範文二（A2–B1 程度）
      </button>
    </div>
  `;

  const bodyHTML = `
    <div class="discourse-card" style="border-left: 4px solid var(--accent-primary);">
      <div class="discourse-role-badge">${dm.levelTag}・全篇雙段式寫作邏輯</div>
      <div style="font-size:0.95rem; line-height:1.7;">${dm.overallStructure}</div>
    </div>
    ${dm.paragraphsBreakdown.map(pb => `
      <div class="discourse-card">
        <div style="font-weight:800; color:var(--accent-primary); margin-bottom:0.4rem;">${pb.paraTitle}</div>
        <div style="font-size:0.93rem; line-height:1.75;">${pb.internalLogic}</div>
      </div>
    `).join('')}
  `;

  openModal('英文作文・篇章與寫作架構解說', switcherHTML + bodyHTML);
}

/* =====================================================================
   渲染 (1) 詞彙題：
   - 作答後在英文句子與選項之間顯示句子的中譯
   - 逐句解說 & 篇章/語境邏輯解說皆以 Modal 彈出視窗呈現（右上角附 X 關閉）
   ===================================================================== */
function resetCurrentSectionAnswers() {
  const sec = SECTIONS_META.find(s => s.id === currentSectionId);
  if (!sec) return;
  if (sec.type === 'single_q') {
    QUESTIONS_DATA.filter(q => q.sectionId === currentSectionId).forEach(q => {
      delAns(q.id);
    });
  } else if (sec.type === 'passage_q') {
    PASSAGES_DATA.filter(p => p.sectionId === currentSectionId).forEach(p => {
      delRev(p.id);
      p.questions.forEach(q => {
        delAns(`p_${q.num}`);
        delAns(`hf_${q.num}`);
        delAns(`hm_${q.num}`);
        delRev(`hq_${q.num}`);
      });
    });
  } else if (sec.type === 'writing_q') {
    if (currentSectionId === 'sec11_essay') {
      delAns(ESSAY_DATA.id);
      delRev(ESSAY_DATA.id);
    } else {
      TRANSLATION_DATA.filter(t => t.sectionId === currentSectionId).forEach(t => {
        delAns(t.id);
        delRev(t.id);
      });
    }
  }
  window.speechSynthesis.cancel();
  resetTtsButtons();
  renderMainContent();
}

function renderSingleQuestions() {
  const container = document.getElementById('questionsContainer');
  const qs = QUESTIONS_DATA.filter(q => q.sectionId === currentSectionId);

  const sectionToolbarHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem; flex-wrap:wrap; gap:0.5rem;">
      <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:600;">一、詞彙題（第 1 至 10 題）</span>
      <button class="reset-section-btn" onclick="resetCurrentSectionAnswers()">🔄 重新作答</button>
    </div>
  `;

  container.innerHTML = sectionToolbarHTML + qs.map(q => {
    const answeredKey = getAns(q.id);
    const isAnswered = Boolean(answeredKey);

    return `
      <article class="card" id="card-${q.id}">
        <div class="q-header">
          <span class="q-badge">第 ${q.num} 題</span>
          <button class="tts-btn" data-speak="${escapeAttr(q.fullSentence)}">🔊 朗讀整句</button>
        </div>

        <div class="q-stem" id="stem-${q.id}">${isAnswered ? q.fullSentence : q.displayStem}</div>

        <!-- 句子中譯：作答後出現在英文句子與選項之間 -->
        <div class="sentence-zh-box ${isAnswered ? '' : 'hidden'}" id="zh-${q.id}">
          <strong>🇹🇼 句意：</strong>${q.zhTranslation}
        </div>

        <div class="options-grid">
          ${q.options.map(opt => {
            let extraClass = '';
            if (isAnswered) {
              if (opt.key === q.answer) extraClass = 'correct';
              else if (opt.key === answeredKey) extraClass = 'wrong';
            }
            return `
              <button class="opt-btn ${extraClass}" data-qid="${q.id}" data-key="${opt.key}" data-ans="${q.answer}">
                <span><strong>(${opt.key})</strong> ${opt.text}</span>
                <span class="opt-zh ${isAnswered ? '' : 'hidden'}" style="font-size:0.85rem;">${opt.zh}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="analysis-toggles">
          <button class="toggle-pill" onclick="openSingleSentModal('${q.id}')">🔍 逐句解說（單字＋意群句構）</button>
          <button class="toggle-pill" onclick="openSingleDiscModal('${q.id}')">🧭 篇章／語境邏輯解說</button>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      const chosen = btn.dataset.key;
      const ans = btn.dataset.ans;
      const qObj = QUESTIONS_DATA.find(item => item.id === qid);

      setAns(qid, chosen);

      const siblings = container.querySelectorAll(`.opt-btn[data-qid="${qid}"]`);
      siblings.forEach(s => {
        s.classList.remove('wrong', 'correct');
        s.querySelector('.opt-zh').classList.remove('hidden');
        if (s.dataset.key === ans) s.classList.add('correct');
      });

      if (chosen !== ans) btn.classList.add('wrong');

      document.getElementById(`stem-${qid}`).textContent = qObj.fullSentence;
      document.getElementById(`zh-${qid}`).classList.remove('hidden');
    });
  });
}

function openSingleSentModal(qid) {
  const q = QUESTIONS_DATA.find(item => item.id === qid);
  if (!q) return;

  const chunksHTML = q.chunks.map(c => `
    <span class="chunk-seg ${c.type}">
      <span class="chunk-tag">${c.role}</span>
      ${c.text}
    </span>
  `).join(' / ');

  const bodyHTML = `
    <div class="sent-breakdown-card" style="margin-bottom:0.85rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.45rem;">
        <span class="q-badge">完整原句</span>
        <button class="tts-btn" data-speak="${escapeAttr(q.fullSentence)}">🔊 朗讀整句</button>
      </div>
      <div style="font-weight:700; margin-bottom:0.55rem;">${q.fullSentence}</div>
      <div class="sentence-zh-box" style="margin-bottom:0;"><strong>🇹🇼 中譯：</strong>${q.zhTranslation}</div>
    </div>

    <div class="panel-section-title">
      <span>① 意群切分 (Chunking) 與文法結構</span>
    </div>
    <div class="chunk-box">${chunksHTML}</div>
    <div style="font-size:0.93rem; margin-bottom:1.1rem; line-height:1.65;">${q.grammarNote}</div>

    <div class="panel-section-title">
      <span>② 核心單字（Lv. 3 ～ Lv. 6）與搭配詞</span>
    </div>
    ${renderVocabCardsHTML(q.vocabIds)}
  `;

  openModal(`第 ${q.num} 題・逐句解說（單字＋意群句構）`, bodyHTML);
}

function openSingleDiscModal(qid) {
  const q = QUESTIONS_DATA.find(item => item.id === qid);
  if (!q) return;

  const bodyHTML = `
    <div class="discourse-card" style="border-left: 4px solid var(--accent-primary);">
      <div class="discourse-role-badge">句間邏輯與解題線索</div>
      <div style="font-size:0.96rem; line-height:1.7;">${q.discourseNote}</div>
    </div>
    <div class="sent-breakdown-card" style="margin-bottom:0;">
      <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:0.3rem;">完整原句與中譯對照：</div>
      <div style="font-weight:700; margin-bottom:0.45rem;">${q.fullSentence}</div>
      <div class="sentence-zh-box" style="margin-bottom:0;">${q.zhTranslation}</div>
    </div>
  `;

  openModal(`第 ${q.num} 題・篇章／語境邏輯解說`, bodyHTML);
}

/* =====================================================================
   渲染 (2)(3) 綜合測驗：
   - 題號右側附 ✍（例如 11 ✍），點擊直接彈出作答視窗（含選項與答題後解析）
   - 逐句解說 & 篇章解說皆以 Modal 彈出視窗呈現（右上角附 X 關閉）
   - 逐句解說中，每個英文句子與 Chunking 之間加入句子的中譯
   ===================================================================== */
function syncPassageSlotsAndBank(p) {
  const isRevealed = Boolean(getRev(p.id));

  p.questions.forEach(q => {
    const slot = document.getElementById(`slot-${q.num}`);
    if (!slot) return;
    const chosenKey = getAns(`p_${q.num}`);
    slot.classList.remove('pending', 'filled', 'wrong');

    if (p.isDelayedReveal) {
      if (!isRevealed) {
        // 尚未按 [公布答案]：若已選則灰底顯示所選項目，未選則恢復題號 ✍
        if (chosenKey) {
          const chosenOpt = p.sharedOptions.find(o => o.key === chosenKey);
          slot.textContent = p.isSentenceOptions
            ? `${q.num}. (${chosenKey}) ✍`
            : `${q.num}. ${chosenOpt ? chosenOpt.text : ''} ✍`;
          slot.classList.add('pending');
        } else {
          slot.textContent = `${q.num} ✍`;
        }
      } else {
        // 已按 [公布答案]：答對綠底，答錯紅底並修正為正確答案
        slot.textContent = p.isSentenceOptions
          ? `${q.num}. ${q.answerText} ✍`
          : `${q.num}. ${q.answerText} ✍`;
        if (chosenKey === q.answer) {
          slot.classList.add('filled');
        } else {
          slot.classList.add('wrong');
        }
      }
    } else if (p.isHybrid) {
      if (getRev(`hq_${q.num}`)) {
        slot.textContent = `${q.num}. 已看解析 ✍`;
        slot.classList.add('filled');
      } else {
        slot.textContent = `${q.num} ✍`;
      }
    } else {
      // 一般綜合測驗／閱讀測驗（即時作答）
      if (chosenKey) {
        slot.textContent = `${q.num}. ${q.answerText} ✍`;
        if (chosenKey === q.answer) slot.classList.add('filled');
        else slot.classList.add('wrong');
      } else {
        slot.textContent = `${q.num} ✍`;
      }
    }
  });

  // 同步上方選項字庫列（文意選填／篇章結構專用）
  if (p.isDelayedReveal) {
    const wbContainer = document.getElementById(`wb-${p.id}`);
    if (wbContainer) {
      wbContainer.querySelectorAll('.wb-chip, .wb-sentence-chip').forEach(chip => {
        const k = chip.dataset.wbKey;
        if (isRevealed) {
          // 按 [公布答案] 後，選項字庫恢復成無底色（移除 used 劃線與灰底）
          chip.classList.remove('used');
        } else {
          // 公布前：已被任何一題選走的選項劃掉並呈灰底
          const isUsed = p.questions.some(qItem => getAns(`p_${qItem.num}`) === k);
          chip.classList.toggle('used', isUsed);
        }
      });
    }
  }
}

function renderPassageSection() {
  const container = document.getElementById('questionsContainer');
  const passages = PASSAGES_DATA.filter(p => p.sectionId === currentSectionId);

  // 動態將純文字佔位符 {{題號}} 轉換為可點擊的 [題號 ✍] 按鈕
  const renderPlaceholders = (passageId, rawText) => {
    return rawText.replace(/\{\{(\d+)\}\}/g, (_, qnum) => {
      return `<button class="blank-slot-btn" id="slot-${qnum}" data-pid="${passageId}" data-qnum="${qnum}">${qnum} ✍</button>`;
    });
  };

  container.innerHTML = passages.map(p => {
    const isRevealed = Boolean(getRev(p.id));
    const paragraphsHTML = p.paragraphs.map(para => `
      <p class="passage-para">
        <span class="para-label">第 ${para.num} 段</span>
        ${renderPlaceholders(p.id, para.text)}
      </p>
    `).join('');

    // 若為文意選填或篇章結構 (isDelayedReveal)，在文章上方顯示選項字庫列
    const wordBankHTML = p.isDelayedReveal && p.sharedOptions ? `
      <div class="word-bank-box" id="wb-${p.id}">
        <div style="width:100%; font-size:0.78rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.2rem;">
          📌 ${p.isSentenceOptions ? '句子選項一覽' : '選項字庫'}（作答後將暫時劃掉已選項目，按「公布答案」後統一批改）：
        </div>
        ${p.isSentenceOptions
          ? `<div class="discourse-bank-list">
              ${p.sharedOptions.map(opt => `
                <div class="wb-sentence-chip" data-wb-key="${opt.key}"><strong>(${opt.key})</strong> ${opt.text}</div>
              `).join('')}
            </div>`
          : p.sharedOptions.map(opt => `
              <span class="wb-chip" data-wb-key="${opt.key}"><strong>(${opt.key})</strong> ${opt.text}</span>
            `).join('')
        }
      </div>
    ` : '';

    // 文意選填／篇章結構專屬 [公布答案] 按鈕
    const revealBtnHTML = p.isDelayedReveal ? `
      <button class="reveal-btn ${isRevealed ? 'revealed' : ''}" id="btnReveal-${p.id}" onclick="revealBankedCloze('${p.id}')">
        ${isRevealed ? '✅ 已公布答案（點擊題號可看解析）' : '📢 公布答案'}
      </button>
    ` : '';

    // 閱讀測驗與混合題專屬題號按鈕列 (35 ✍ ~ 49 ✍)，緊貼文章下方，點擊即開全螢幕作答視窗
    const readingQuestionsBarHTML = (p.isReadingComp || p.isHybrid) ? `
      <div class="reading-q-bar">
        <span class="reading-q-bar-label">📝 點選題號作答：</span>
        ${p.questions.map(qItem => `
          <button class="blank-slot-btn" id="slot-${qItem.num}" data-pid="${p.id}" data-qnum="${qItem.num}">${qItem.num} ✍</button>
        `).join('')}
      </div>
    ` : '';

    const guideTipHTML = (p.isReadingComp || p.isHybrid)
      ? `💡 讀完文章後，點擊下方 <strong>題號 ✍</strong> 即可彈出全螢幕題目作答並立即查看解析，無需上下滑動頁面。`
      : `💡 點擊文章中的 <strong>題號 ✍</strong> 即可直接彈出選項作答，無需上下滑動頁面。`;

    return `
      <article class="card">
        <div class="q-header">
          <span class="q-badge">${p.title}</span>
          <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
            <button class="tts-btn" data-speak="${escapeAttr(p.fullPassageAudio)}">🔊 朗讀整篇文章</button>
            <button class="reset-section-btn" onclick="resetCurrentSectionAnswers()">🔄 重新作答</button>
          </div>
        </div>

        <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.75rem;">
          ${guideTipHTML}
        </div>

        ${wordBankHTML}

        <div>
          ${paragraphsHTML}
        </div>

        ${readingQuestionsBarHTML}

        <!-- 文章層級功能按鈕列：[公布答案]、[逐句解說]、[篇章解說] -->
        <div class="analysis-toggles">
          ${revealBtnHTML}
          <button class="toggle-pill" onclick="openPassageSentModal('${p.id}')">🔍 逐句解說（單字＋意群句構）</button>
          <button class="toggle-pill" onclick="openPassageDiscModal('${p.id}')">🧭 篇章解說（段落內部與全文架構）</button>
        </div>
      </article>
    `;
  }).join('');

  // 同步還原所有空格與字庫外觀
  passages.forEach(p => syncPassageSlotsAndBank(p));

  // 綁定點擊文章內的 [ 題號 ✍ ] 彈出作答視窗
  container.querySelectorAll('.blank-slot-btn').forEach(slotBtn => {
    slotBtn.addEventListener('click', () => {
      const pid = slotBtn.dataset.pid;
      const qnum = parseInt(slotBtn.dataset.qnum, 10);
      openPassageQuizModal(pid, qnum);
    });
  });
}

function revealBankedCloze(pid) {
  const passage = PASSAGES_DATA.find(p => p.id === pid);
  if (!passage) return;
  setRev(pid, true);
  syncPassageSlotsAndBank(passage);

  const btn = document.getElementById(`btnReveal-${pid}`);
  if (btn) {
    btn.classList.add('revealed');
    btn.textContent = '✅ 已公布答案（點擊題號可看解析）';
  }
}

function openPassageQuizModal(pid, qnum) {
  const passage = PASSAGES_DATA.find(p => p.id === pid);
  if (!passage) return;
  const q = passage.questions.find(item => item.num === qnum);
  if (!q) return;

  const renderQuizBody = (chosenKey) => {
    // 混合題（填空、簡答、多選題）專屬渲染
    if (passage.isHybrid) {
      const hybridRevealed = Boolean(getRev(`hq_${q.num}`));
      const stemZhHTML = (hybridRevealed && q.stemZh)
        ? `<div class="sentence-zh-box" style="margin-top:0.55rem; margin-bottom:0;"><strong>🇹🇼 題意說明：</strong>${q.stemZh}</div>`
        : '';

      const promptCardHTML = `
        <div class="sent-breakdown-card" style="margin-bottom:0.9rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.35rem;">
            <span class="q-badge">第 ${q.num} 題</span>
            <button class="tts-btn" data-speak="${escapeAttr(q.stem.replace(/<[^>]*>/g, ' '))}">🔊 朗讀題目</button>
          </div>
          <div style="font-weight:700; font-size:1.03rem; line-height:1.7;">${q.stem}</div>
          ${stemZhHTML}
        </div>
      `;

      let interactiveAreaHTML = '';
      if (q.qType === 'fill_blank' || q.qType === 'short_answer') {
        const savedInputs = getAns(`hf_${q.num}`) || {};
        interactiveAreaHTML = `
          <div class="sent-breakdown-card" style="margin-bottom:0.85rem;">
            ${q.fields.map(f => `
              <div class="hybrid-field-row">
                <label style="font-size:0.9rem; font-weight:700; color:var(--accent-primary);">${f.label}</label>
                <input type="text" class="hybrid-input" data-fid="${f.id}" value="${escapeAttr(savedInputs[f.id] || '')}" placeholder="${escapeAttr(f.placeholder)}">
              </div>
            `).join('')}
          </div>
          <button class="hybrid-submit-btn" id="btnHybridReveal">👁️ 核對參考答案與解題關鍵</button>
        `;
      } else if (q.qType === 'multi_choice') {
        const pickedSet = new Set(getAns(`hm_${q.num}`) || []);
        const ansSet = new Set(q.answer || []);
        interactiveAreaHTML = `
          <div class="options-grid single-col" id="modalHybridMultiOptions">
            ${q.options.map(opt => {
              let cls = '';
              if (hybridRevealed) {
                if (ansSet.has(opt.key)) cls = 'correct';
                else if (pickedSet.has(opt.key)) cls = 'wrong';
              } else if (pickedSet.has(opt.key)) {
                cls = 'multi-picked';
              }
              return `
                <button class="opt-btn ${cls}" style="flex-direction:column; align-items:flex-start;" data-key="${opt.key}">
                  <span><strong>(${opt.key})</strong> ${opt.text}</span>
                  <span class="opt-zh ${hybridRevealed ? '' : 'hidden'}" style="font-size:0.85rem; display:block; margin-top:0.35rem; color:var(--text-secondary);">${opt.zh}</span>
                </button>
              `;
            }).join('')}
          </div>
          <button class="hybrid-submit-btn" id="btnHybridReveal">📢 確認送出並揭曉答案</button>
        `;
      }

      const refAnsBoxHTML = hybridRevealed ? `
        <div style="background:var(--success-bg); color:var(--success-text); padding:0.7rem 0.9rem; border-radius:10px; margin-bottom:0.85rem; font-weight:800;">
          🎯 參考答案：${q.answerText}
        </div>
      ` : '';

      return `
        ${promptCardHTML}
        ${interactiveAreaHTML}
        ${refAnsBoxHTML}
        <div id="modalQuizExp" class="${hybridRevealed ? '' : 'hidden'}" style="font-size:0.94rem; background:var(--bg-tertiary); padding:0.9rem; border-radius:10px; border-left:4px solid var(--success-text); line-height:1.65;">
          <strong>✅ 解題關鍵：</strong>${q.explanation}
        </div>
      `;
    }

    const isBanked = Boolean(passage.isDelayedReveal);
    const isRevealed = isBanked ? Boolean(getRev(passage.id)) : Boolean(chosenKey);

    // 題幹／語境顯示：閱讀測驗顯示題幹與附圖；克漏字／文意選填顯示所在語境
    let promptCardHTML = '';
    if (passage.isReadingComp) {
      const stemZhHTML = (isRevealed && q.stemZh)
        ? `<div class="sentence-zh-box" style="margin-top:0.55rem; margin-bottom:0;"><strong>🇹🇼 題幹中譯：</strong>${q.stemZh}</div>`
        : '';
      promptCardHTML = `
        <div class="sent-breakdown-card" style="margin-bottom:0.9rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.35rem;">
            <span style="font-size:0.8rem; color:var(--text-muted); font-weight:700;">閱讀測驗題幹：</span>
            <button class="tts-btn" data-speak="${escapeAttr(q.stem)}">🔊 朗讀題幹</button>
          </div>
          <div style="font-weight:700; font-size:1.04rem; line-height:1.7;">${q.stem}</div>
          ${stemZhHTML}
          ${q.customVisualHTML ? q.customVisualHTML : ''}
        </div>
      `;
    } else {
      let displaySnippet = q.contextSnippet;
      if (isBanked && !isRevealed && chosenKey) {
        const chosenOpt = q.options.find(o => o.key === chosenKey);
        const chosenLabel = passage.isSentenceOptions && chosenOpt ? `(${chosenOpt.key}) ${chosenOpt.text}` : (chosenOpt ? chosenOpt.text : '');
        displaySnippet = q.contextSnippet.replace(/\[\s*\d+\s*\]/, `【 ${chosenLabel} 】`);
      } else if (isRevealed) {
        displaySnippet = q.contextSnippet.replace(/\[\s*\d+\s*\]/, `【 ${q.answerText} 】`);
      }
      promptCardHTML = `
        <div class="sent-breakdown-card" style="margin-bottom:0.9rem;">
          <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.3rem;">題目所在語境：</div>
          <div style="font-weight:600; line-height:1.7;">${displaySnippet}</div>
        </div>
      `;
    }

    return `
      ${promptCardHTML}

      <div class="options-grid ${passage.isSentenceOptions || passage.isReadingComp ? 'single-col' : ''}" id="modalQuizOptions">
        ${q.options.map(opt => {
          let cls = '';
          if (isRevealed) {
            if (opt.key === q.answer) cls = 'correct';
            else if (opt.key === chosenKey) cls = 'wrong';
          } else if (isBanked && opt.key === chosenKey) {
            // 文意選填尚未公布答案前：僅以灰底顯示目前選擇
            cls = 'selected';
          }

          // 若此選項目前被其他題目選走，標註提示（直接點選仍可改選並自動清空原題）
          const usedInOtherQ = isBanked && !isRevealed
            ? passage.questions.find(otherQ => otherQ.num !== q.num && getAns(`p_${otherQ.num}`) === opt.key)
            : null;

          return `
            <button class="opt-btn ${cls}" style="${passage.isSentenceOptions || passage.isReadingComp ? 'flex-direction:column; align-items:flex-start;' : ''}" data-key="${opt.key}">
              <span>
                <strong>(${opt.key})</strong> ${opt.text}
                ${isRevealed && opt.pos ? `<small style="color:var(--text-muted); font-weight:600;">(${opt.pos})</small>` : ''}
                ${usedInOtherQ ? `<span class="opt-used-tag">原用於第${usedInOtherQ.num}題・點選將自動移轉</span>` : ''}
              </span>
              <span class="opt-zh ${isRevealed ? '' : 'hidden'}" style="font-size:0.85rem; ${passage.isSentenceOptions || passage.isReadingComp ? 'display:block; margin-top:0.35rem; color:var(--text-secondary);' : ''}">${opt.zh}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${isBanked && !isRevealed ? `
        <div style="font-size:0.84rem; color:var(--text-secondary); background:var(--bg-tertiary); padding:0.65rem 0.85rem; border-radius:8px;">
          💡 點選選項即可暫存答案並自動關閉視窗（可隨時重開改選）；全部填完後請點擊文章下方的 <strong>「📢 公布答案」</strong> 查看批改結果與解題關鍵。
        </div>
      ` : ''}

      <div id="modalQuizExp" class="${isRevealed ? '' : 'hidden'}" style="font-size:0.94rem; background:var(--bg-tertiary); padding:0.9rem; border-radius:10px; border-left:4px solid var(--success-text); line-height:1.65;">
        <strong>✅ 解題關鍵：</strong>${q.explanation}
      </div>
    `;
  };

  const modalTitle = passage.isDelayedReveal && !getRev(passage.id)
    ? `第 ${q.num} 題 ✍ 選擇答案`
    : `第 ${q.num} 題 ✍ 作答與解析`;

  openModal(modalTitle, renderQuizBody(getAns(`p_${q.num}`)));

  const bindModalOptions = () => {
    const bodyEl = document.getElementById('globalModalBody');

    if (passage.isHybrid) {
      // 儲存文字輸入框內容
      bodyEl.querySelectorAll('.hybrid-input').forEach(inp => {
        inp.addEventListener('input', () => {
          const cur = getAns(`hf_${q.num}`) || {};
          cur[inp.dataset.fid] = inp.value;
          setAns(`hf_${q.num}`, cur);
        });
      });

      // 多選題切換選項
      bodyEl.querySelectorAll('#modalHybridMultiOptions .opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (getRev(`hq_${q.num}`)) return;
          const k = btn.dataset.key;
          const set = new Set(getAns(`hm_${q.num}`) || []);
          if (set.has(k)) set.delete(k);
          else set.add(k);
          setAns(`hm_${q.num}`, Array.from(set));
          bodyEl.innerHTML = `<div class="modal-body-inner">${renderQuizBody(null)}</div>`;
          bindModalOptions();
        });
      });

      // 揭曉混合題答案與解析
      const btnRev = bodyEl.querySelector('#btnHybridReveal');
      if (btnRev) {
        btnRev.addEventListener('click', () => {
          setRev(`hq_${q.num}`, true);
          const slot = document.getElementById(`slot-${q.num}`);
          if (slot) {
            slot.classList.remove('pending', 'wrong');
            slot.classList.add('filled');
            slot.textContent = `${q.num}. 已看解析 ✍`;
          }
          bodyEl.innerHTML = `<div class="modal-body-inner">${renderQuizBody(null)}</div>`;
          bindModalOptions();
        });
      }
      return;
    }

    bodyEl.querySelectorAll('#modalQuizOptions .opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.key;

        // 若為文意選填且尚未公布答案：允許直接改選，若該選項原本被別題選走，自動把原本那題清空
        if (passage.isDelayedReveal && !getRev(passage.id)) {
          passage.questions.forEach(otherQ => {
            if (otherQ.num !== q.num && getAns(`p_${otherQ.num}`) === chosen) {
              delAns(`p_${otherQ.num}`);
            }
          });
          setAns(`p_${q.num}`, chosen);
          syncPassageSlotsAndBank(passage);
          closeModal(); // 選好後自動關閉彈窗，方便繼續閱讀下一句
          return;
        }

        // 一般綜合測驗（或已公布答案狀態）
        if (!passage.isDelayedReveal) {
          setAns(`p_${q.num}`, chosen);
          syncPassageSlotsAndBank(passage);
          bodyEl.innerHTML = `<div class="modal-body-inner">${renderQuizBody(chosen)}</div>`;
          bindModalOptions();
        }
      });
    });
  };

  bindModalOptions();
}

function openPassageSentModal(pid) {
  const p = PASSAGES_DATA.find(item => item.id === pid);
  if (!p) return;

  const sentencesHTML = p.sentences.map(s => {
    const chunksHTML = s.chunks.map(c => `
      <span class="chunk-seg ${c.type}">
        <span class="chunk-tag">${c.role}</span>
        ${c.text}
      </span>
    `).join(' / ');

    return `
      <div class="sent-breakdown-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem; gap:0.5rem;">
          <span class="q-badge">第 ${s.pNum} 段・第 ${s.sNum} 句</span>
          <button class="tts-btn" data-speak="${escapeAttr(s.en)}">🔊 朗讀本句</button>
        </div>
        <div style="font-weight:700; margin-bottom:0.55rem; color:var(--text-primary);">${s.en}</div>
        <!-- 每個句子與 chunking 之間加入句子的中譯 -->
        <div class="sentence-zh-box"><strong>🇹🇼 中譯：</strong>${s.zh}</div>
        <div class="chunk-box">${chunksHTML}</div>
        <div style="font-size:0.9rem; margin-bottom:0.75rem; line-height:1.6;"><strong>文法與句構重點：</strong>${s.grammar}</div>
        ${s.vocabIds.length > 0 ? `<div style="font-size:0.84rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.35rem;">Lv. 3 ～ Lv. 6單字：</div>${renderVocabCardsHTML(s.vocabIds)}` : ''}
      </div>
    `;
  }).join('');

  openModal(`${p.title}・逐句解說`, sentencesHTML);
}

function openPassageDiscModal(pid) {
  const p = PASSAGES_DATA.find(item => item.id === pid);
  if (!p) return;

  const bodyHTML = `
    <div class="discourse-card" style="border-left: 4px solid var(--accent-primary);">
      <div class="discourse-role-badge">全篇宏觀架構</div>
      <div style="font-size:0.95rem; line-height:1.65;">${p.discourseAnalysis.overallStructure}</div>
    </div>
    ${p.discourseAnalysis.paragraphsBreakdown.map(pb => `
      <div class="discourse-card">
        <div style="font-weight:800; color:var(--accent-primary); margin-bottom:0.3rem;">${pb.paraTitle}</div>
        <div style="font-size:0.92rem; line-height:1.65;">${pb.internalLogic}</div>
      </div>
    `).join('')}
  `;

  openModal(`${p.title}・篇章解說`, bodyHTML);
}

/* =====================================================================
   SRS 間隔重複閃卡模式（真正持久化於 IndexedDB + 大題勾選篩選 + 純主動提取）
   題型自動輪替：
   1. 'context_cloze' : 語境挖空＋聽音線索（純主動回想，無選項干擾，按揭曉後核對）
   2. 'audio_recall'  : 盲聽音形義提取（只播美式發音與音節數提示，先提取再翻牌）
   3. 'zh_to_en'      : 中譯與搭配詞提示 → 主動拼寫／提取英文
   ===================================================================== */
let srsQueue = [];
let srsDrillType = 'mixed'; // 'mixed' | 'context_cloze' | 'audio_recall' | 'zh_to_en'
let currentCardMode = 'context_cloze';
let srsDueCheckTimer = null;

// 學習者勾選要納入 SRS 測驗的大題集合（預設全部 unchecked）
let srsSelectedSections = new Set();

function getDueVocabs() {
  const now = Date.now();
  return VOCAB_SEED
    .filter(v => {
      const st = vocabStateMap[v.id];
      return st && st.checked && srsSelectedSections.has(v.sectionId) && (st.nextReview || 0) <= now;
    })
    .sort((a, b) => (vocabStateMap[a.id].nextReview || 0) - (vocabStateMap[b.id].nextReview || 0));
}

function getUpcomingVocabs() {
  const now = Date.now();
  return VOCAB_SEED
    .filter(v => {
      const st = vocabStateMap[v.id];
      return st && st.checked && srsSelectedSections.has(v.sectionId) && (st.nextReview || 0) > now;
    })
    .sort((a, b) => (vocabStateMap[a.id].nextReview || 0) - (vocabStateMap[b.id].nextReview || 0));
}

function formatRemainingTime(targetTs) {
  const diffMs = targetTs - Date.now();
  if (diffMs <= 0) return '已到期（現在）';
  const mins = Math.ceil(diffMs / 60000);
  if (mins < 60) return `約 ${mins} 分鐘後到期`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `約 ${hours} 小時後到期`;
  const days = Math.round(hours / 24);
  return `約 ${days} 天後到期`;
}

function updateDueBadge() {
  const dueCount = getDueVocabs().length;
  const badge = document.getElementById('dueCountBadge');
  if (badge) badge.textContent = dueCount;
}

// 每 15 秒檢查一次是否有「10 分鐘後再測」的單字剛好到期，自動更新徽章與畫面
function startSrsDueWatcher() {
  if (srsDueCheckTimer) clearInterval(srsDueCheckTimer);
  srsDueCheckTimer = setInterval(() => {
    const prevCount = parseInt(document.getElementById('dueCountBadge')?.textContent || '0', 10);
    const nowCount = getDueVocabs().length;
    updateDueBadge();
    const srsSection = document.getElementById('viewSrs');
    if (srsSection && !srsSection.classList.contains('hidden') && prevCount === 0 && nowCount > 0) {
      renderSrsView();
    }
  }, 15000);
}

function buildClozeContext(v) {
  if (v.contextBlank) return v.contextBlank;
  const base = v.word.split(' ')[0];
  const stem = base.length > 4 ? base.slice(0, -1) : base;
  const regex = new RegExp(`\\b${stem}[a-zA-Z]*\\b`, 'i');
  if (regex.test(v.context)) {
    return v.context.replace(regex, '_______');
  }
  return v.context;
}

function pickCardModeForVocab(v) {
  if (srsDrillType !== 'mixed') return srsDrillType;
  const st = vocabStateMap[v.id] || { srsLevel: 0 };
  if (st.srsLevel === 0) return 'context_cloze'; // 新字：語境挖空＋聽力線索純回想
  if (st.srsLevel === 1) return 'audio_recall';  // 生疏／第1階段：盲聽音形義提取
  return Math.random() < 0.5 ? 'zh_to_en' : 'context_cloze';
}

function toggleSrsSection(secId, isChecked) {
  if (isChecked) {
    srsSelectedSections.add(secId);
  } else {
    srsSelectedSections.delete(secId);
  }
  updateDueBadge();
  renderSrsView();
}

function selectAllSrsSections() {
  SECTIONS_META.forEach(sec => {
    const hasWords = VOCAB_SEED.some(v => v.sectionId === sec.id);
    if (hasWords) srsSelectedSections.add(sec.id);
  });
  updateDueBadge();
  renderSrsView();
}

function deselectAllSrsSections() {
  srsSelectedSections.clear();
  updateDueBadge();
  renderSrsView();
}

function renderSrsView() {
  srsQueue = getDueVocabs();
  const upcoming = getUpcomingVocabs();
  const container = document.getElementById('srsContainer');

  // 1. 大題勾選篩選卡片（預設全部 unchecked，附全選／全不選）
  const sectionFilterHTML = `
    <div class="srs-section-filter">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <strong style="font-size:0.92rem; color:var(--accent-primary);">🎯 第一步：勾選要納入測驗的大題範圍</strong>
          <div style="font-size:0.78rem; color:var(--text-secondary);">可依複習進度自由勾選（僅測驗「單字庫」中維持勾選的單字）</div>
        </div>
        <div style="display:flex; gap:0.4rem;">
          <button class="srs-pill-btn" onclick="selectAllSrsSections()">☑️ 全選</button>
          <button class="srs-pill-btn" onclick="deselectAllSrsSections()">⬜ 全不選</button>
        </div>
      </div>
      <div class="srs-sec-grid">
        ${SECTIONS_META.map(sec => {
          const wordsInSec = VOCAB_SEED.filter(v => v.sectionId === sec.id && vocabStateMap[v.id]?.checked);
          const totalInSec = VOCAB_SEED.filter(v => v.sectionId === sec.id).length;
          const isAvailable = totalInSec > 0;
          const isChecked = srsSelectedSections.has(sec.id);
          return `
            <label class="srs-sec-check-label ${isChecked ? 'checked' : ''} ${!isAvailable ? 'disabled' : ''}">
              <input type="checkbox"
                     ${isChecked ? 'checked' : ''}
                     ${!isAvailable ? 'disabled' : ''}
                     onchange="toggleSrsSection('${sec.id}', this.checked)">
              <span>${sec.title}</span>
              <small style="opacity:0.75;">(${isAvailable ? `${wordsInSec.length}字` : '未開放'})</small>
            </label>
          `;
        }).join('')}
      </div>
    </div>
  `;

  // 若尚未勾選任何大題（預設狀態）
  if (srsSelectedSections.size === 0) {
    container.innerHTML = sectionFilterHTML + `
      <div class="card srs-card">
        <div style="font-size:2.3rem; margin-bottom:0.45rem;">☝️</div>
        <h3>請先在上方勾選要測驗的大題</h3>
        <p style="color:var(--text-secondary); margin:0.6rem 0 1.1rem; font-size:0.92rem;">
          勾選一個或多個大題（或直接點選「☑️ 全選」），系統就會載入該範圍內已到期的單字開始主動提取練習。
        </p>
        <button class="icon-btn" style="background:var(--accent-primary); color:#fff;" onclick="selectAllSrsSections()">☑️ 一鍵全選目前已開放大題</button>
      </div>
    `;
    return;
  }

  // 2. 排程與題型切換儀表板
  const dashboardHTML = `
    <div class="srs-dashboard">
      <div style="font-size:0.84rem;">
        <strong>📊 已選大題排程：</strong>
        <span style="color:var(--accent-primary); font-weight:800;">立即到期 ${srsQueue.length} 字</span>
        ／ <span style="color:var(--text-secondary);">排程冷卻中 ${upcoming.length} 字</span>
      </div>
      <div class="srs-mode-switch">
        <button class="srs-pill-btn ${srsDrillType === 'mixed' ? 'active' : ''}" onclick="setSrsDrillType('mixed')">🎲 智能輪替</button>
        <button class="srs-pill-btn ${srsDrillType === 'context_cloze' ? 'active' : ''}" onclick="setSrsDrillType('context_cloze')">🧩 語境填空</button>
        <button class="srs-pill-btn ${srsDrillType === 'audio_recall' ? 'active' : ''}" onclick="setSrsDrillType('audio_recall')">🎧 盲聽提取</button>
        <button class="srs-pill-btn ${srsDrillType === 'zh_to_en' ? 'active' : ''}" onclick="setSrsDrillType('zh_to_en')">✍️ 中翻英拼寫</button>
      </div>
    </div>
  `;

  if (srsQueue.length === 0) {
    const nextUp = upcoming[0];
    const nextHint = nextUp
      ? `下一批單字「<strong>${nextUp.word}</strong>」將於 <strong>${formatRemainingTime(vocabStateMap[nextUp.id].nextReview)}</strong> 跳出提醒。`
      : '所選大題目前沒有排程冷卻中的單字（請確認「單字庫」中是否有勾選要練習的單字）。';

    container.innerHTML = sectionFilterHTML + dashboardHTML + `
      <div class="card srs-card">
        <div style="font-size:2.4rem; margin-bottom:0.4rem;">⏳</div>
        <h3>所選大題「已到期」的單字已全部完成！</h3>
        <p style="color:var(--text-secondary); margin:0.65rem 0 1.1rem; font-size:0.92rem;">
          間隔重複系統已將各單字的下次複習時間寫入本機資料庫（IndexedDB）。<br>${nextHint}
        </p>
        ${upcoming.length > 0 ? `
          <div style="text-align:left; background:var(--bg-tertiary); padding:0.85rem; border-radius:12px; margin-bottom:1.1rem; font-size:0.85rem;">
            <div style="font-weight:800; color:var(--accent-primary); margin-bottom:0.4rem;">📅 已選範圍即將到期排程（前 5 筆）：</div>
            ${upcoming.slice(0, 5).map(u => `
              <div style="display:flex; justify-content:space-between; padding:0.2rem 0; border-bottom:1px dashed var(--border-color);">
                <span><strong>${u.word}</strong> <small style="color:var(--text-muted);">(Lv.${vocabStateMap[u.id].srsLevel})</small></span>
                <span style="color:var(--text-secondary);">${formatRemainingTime(vocabStateMap[u.id].nextReview)}</span>
              </div>
            `).join('')}
          </div>
          <button class="icon-btn" onclick="forceReviewNextBatch()">⏩ 提前把已選範圍冷卻中的單字設為「立即到期」</button>
        ` : ''}
      </div>
    `;
    return;
  }

  const current = srsQueue[0];
  const st = vocabStateMap[current.id] || { srsLevel: 0, intervalDays: 0 };
  const secObj = SECTIONS_META.find(s => s.id === current.sectionId);
  currentCardMode = pickCardModeForVocab(current);

  // 依據不同 Active Recall 模式建構純回想題目區
  let promptAreaHTML = '';
  if (currentCardMode === 'context_cloze') {
    const syllableCount = current.syllables.split(/[-\s]+/).length;
    promptAreaHTML = `
      <div class="srs-recall-prompt">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.5rem;">
          <span style="font-size:0.8rem; font-weight:800; color:var(--accent-primary);">🧩 主動提取模式 1：語境填空＋聽力線索（純回想）</span>
          <button class="tts-btn" data-speak="${escapeAttr(current.context)}">🔊 播放完整例句線索</button>
        </div>
        <div style="font-size:1.08rem; font-weight:600; line-height:1.75; margin-bottom:0.55rem;">${buildClozeContext(current)}</div>
        <div style="font-size:0.82rem; color:var(--text-secondary);">
          💡 提示：詞性 <strong>${current.pos}</strong>（共 <strong>${syllableCount}</strong> 個音節）。可先點擊右上角聽完整例句發音，在腦中主動回想空格的單字拼法與中文意思，再按下方核對答案。
        </div>
      </div>
    `;
  } else if (currentCardMode === 'audio_recall') {
    const syllableCount = current.syllables.split(/[-\s]+/).length;
    promptAreaHTML = `
      <div class="srs-recall-prompt" style="text-align:center;">
        <div style="font-size:0.8rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.5rem;">🎧 主動提取模式 2：盲聽音形義提取</div>
        <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:0.75rem;">
          先點擊播放發音，在腦中主動拼出單字並回想中文意思與搭配詞（共 <strong>${syllableCount}</strong> 個音節，詞性 <strong>${current.pos}</strong>）：
        </p>
        <div style="display:flex; justify-content:center; gap:0.5rem;">
          <button class="tts-btn" id="srsAutoAudioBtn" data-speak="${escapeAttr(current.word)}">🔊 播放單字發音</button>
          <button class="tts-btn" data-speak="${escapeAttr(current.context)}">🔊 聽語境句</button>
        </div>
      </div>
    `;
  } else {
    // zh_to_en: 中文釋義與搭配詞挖空提示 → 主動輸入拼寫
    const maskedColloc = current.collocations[0]
      ? current.collocations[0].replace(new RegExp(current.word.split(' ')[0], 'ig'), '______')
      : '';
    promptAreaHTML = `
      <div class="srs-recall-prompt">
        <div style="font-size:0.8rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.4rem;">✍️ 主動提取模式 3：中譯與語塊拼寫提取</div>
        <div style="font-size:1.12rem; font-weight:800; margin-bottom:0.35rem;">${current.zh} <span style="font-size:0.85rem; font-weight:600; color:var(--text-secondary);">(${current.pos})</span></div>
        ${maskedColloc ? `<div style="font-size:0.88rem; color:var(--text-secondary);">常用語塊提示：<code>${maskedColloc}</code></div>` : ''}
        <input type="text" class="srs-spell-input" id="srsSpellInput" placeholder="請輸入英文單字（或直接按下方揭曉核對）..." autocomplete="off" autocapitalize="none" spellcheck="false">
        <div id="srsSpellFeedback" style="font-size:0.86rem; margin-top:0.4rem; font-weight:700;"></div>
      </div>
    `;
  }

  container.innerHTML = sectionFilterHTML + dashboardHTML + `
    <div class="card srs-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem; flex-wrap:wrap; gap:0.4rem;">
        <span class="q-badge">待複習佇列：第 1 / ${srsQueue.length} 字</span>
        <span style="font-size:0.78rem; color:var(--text-muted);">${secObj ? secObj.title : ''} • 記憶階段 Lv.${st.srsLevel}</span>
        <span class="cefr-tag">${current.cefr}</span>
      </div>

      ${promptAreaHTML}

      <!-- 揭曉完整單字卡片（音節、發音、中譯、搭配詞、完整例句） -->
      <div id="srsAnswerBox" class="hidden" style="text-align:left; background:var(--accent-soft); padding:1rem; border-radius:12px; margin-top:0.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.35rem;">
          <div>
            <span style="font-weight:800; font-size:1.35rem; color:var(--accent-primary);">${current.word}</span>
            <span class="syllables">${current.syllables}</span>
            <span style="font-size:0.88rem; color:var(--text-secondary);">(${current.pos})</span>
          </div>
          <button class="tts-btn" data-speak="${escapeAttr(current.word)}">🔊 朗讀單字</button>
        </div>
        <div style="font-weight:700; font-size:1.05rem; margin-bottom:0.4rem;">${current.zh}</div>
        <div style="font-size:0.9rem; margin-bottom:0.5rem;"><strong>核心搭配詞：</strong>${current.collocations.join(' ／ ')}</div>
        <div style="font-size:0.9rem; background:var(--bg-secondary); padding:0.6rem 0.75rem; border-radius:8px; display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <span><em>Ex:</em> ${current.context}</span>
          <button class="tts-btn" data-speak="${escapeAttr(current.context)}">🔊 例句</button>
        </div>
      </div>

      <div id="srsRevealWrap" style="margin-top:1rem;">
        <button class="icon-btn" style="width:100%; justify-content:center; padding:0.8rem; background:var(--accent-primary); color:#fff;" id="btnRevealSrs">
          👁️ 核對完整單字、搭配詞與發音
        </button>
      </div>

      <!-- 依據記憶提取難度排程，寫入 IndexedDB -->
      <div id="srsRateWrap" class="srs-ratings hidden">
        <button class="srs-rate-btn rate-hard" onclick="handleSrsRate('${current.id}', 'hard')">
          😵 忘了／答錯<br><small>10 分鐘後再測</small>
        </button>
        <button class="srs-rate-btn rate-good" onclick="handleSrsRate('${current.id}', 'good')">
          🤔 想了一下才對<br><small>${st.srsLevel >= 2 ? Math.max(2, st.intervalDays + 1) : 1} 天後複習</small>
        </button>
        <button class="srs-rate-btn rate-easy" onclick="handleSrsRate('${current.id}', 'easy')">
          ⚡ 秒答超熟練<br><small>${Math.max(3, (st.intervalDays || 1) * 2)} 天後複習</small>
        </button>
      </div>

      <div class="srs-schedule-info">
        💾 每次評分後將自動寫入本機 IndexedDB，並依照間隔週期自動排程跳出複習
      </div>
    </div>
  `;

  const revealAnswer = (autoSpeakWord = true) => {
    document.getElementById('srsAnswerBox').classList.remove('hidden');
    document.getElementById('srsRevealWrap').classList.add('hidden');
    document.getElementById('srsRateWrap').classList.remove('hidden');
    if (autoSpeakWord) speakText(current.word);
  };

  // 綁定模式 3：拼寫輸入框按 Enter 核對
  const spellInput = document.getElementById('srsSpellInput');
  if (spellInput) {
    spellInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btnRevealSrs').click();
      }
    });
  }

  document.getElementById('btnRevealSrs').addEventListener('click', () => {
    if (spellInput) {
      const typed = spellInput.value.trim().toLowerCase();
      const target = current.word.trim().toLowerCase();
      const fb = document.getElementById('srsSpellFeedback');
      if (typed) {
        if (typed === target) {
          fb.style.color = 'var(--success-text)';
          fb.textContent = `✅ 拼寫完全正確！(${current.word})`;
        } else {
          fb.style.color = 'var(--danger-text)';
          fb.textContent = `❌ 你的拼寫：「${spellInput.value.trim()}」 → 正確為「${current.word}」`;
        }
      }
    }
    revealAnswer(true);
  });
}

function setSrsDrillType(type) {
  srsDrillType = type;
  renderSrsView();
}

async function handleSrsRate(vocabId, rating) {
  const st = vocabStateMap[vocabId] || { srsLevel: 0, intervalDays: 0 };
  const now = Date.now();
  let nextReview = now;
  let newLevel = st.srsLevel;
  let intervalDays = st.intervalDays;

  if (rating === 'hard') {
    newLevel = 1;
    intervalDays = 0;
    nextReview = now + 10 * 60 * 1000; // 10 分鐘後到期
  } else if (rating === 'good') {
    newLevel = st.srsLevel + 1;
    intervalDays = st.srsLevel >= 2 ? Math.max(2, st.intervalDays + 1) : 1;
    nextReview = now + intervalDays * 24 * 60 * 60 * 1000;
  } else if (rating === 'easy') {
    newLevel = st.srsLevel + 2;
    intervalDays = Math.max(3, (st.intervalDays || 1) * 2);
    nextReview = now + intervalDays * 24 * 60 * 60 * 1000;
  }

  await updateVocabState(vocabId, { srsLevel: newLevel, intervalDays, nextReview });
  renderSrsView();
}

async function forceReviewNextBatch() {
  const now = Date.now();
  const upcoming = getUpcomingVocabs();
  for (const v of upcoming) {
    await updateVocabState(v.id, { nextReview: now - 1000 });
  }
  renderSrsView();
}

/* =====================================================================
   單字庫管理檢視 (依照 11 大題順序分組 + Checkbox 勾選 + SRS 狀態同步)
   ===================================================================== */
function renderVocabBank() {
  const container = document.getElementById('vocabBankContainer');
  let html = '';

  SECTIONS_META.forEach(sec => {
    const wordsInSec = VOCAB_SEED.filter(v => v.sectionId === sec.id);
    if (wordsInSec.length === 0) return;

    html += `<h4 style="margin: 1.2rem 0 0.6rem; color:var(--accent-primary);">${sec.title}（共 ${wordsInSec.length} 字）</h4>`;
    html += wordsInSec.map(v => {
      const st = vocabStateMap[v.id];
      let statusLabel = '尚未複習';
      let statusClass = 'status-new';
      if (st.srsLevel === 1) { statusLabel = `需加強 (${formatRemainingTime(st.nextReview)})`; statusClass = 'status-learning'; }
      else if (st.srsLevel === 2) { statusLabel = `記憶中 (${formatRemainingTime(st.nextReview)})`; statusClass = 'status-learning'; }
      else if (st.srsLevel >= 3) { statusLabel = `已穩固 (${formatRemainingTime(st.nextReview)})`; statusClass = 'status-mastered'; }

      return `
        <div class="bank-row" style="opacity: ${st.checked ? '1' : '0.55'};">
          <input type="checkbox" class="bank-checkbox" data-vid="${v.id}" ${st.checked ? 'checked' : ''}>
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
              <div>
                <strong style="font-size:1.05rem;">${v.word}</strong>
                <span class="syllables">${v.syllables}</span>
                <span style="font-size:0.85rem; color:var(--text-secondary);">(${v.pos}) ${v.zh}</span>
              </div>
              <div style="display:flex; align-items:center; gap:0.4rem;">
                <span class="srs-status-pill ${statusClass}">${statusLabel}</span>
                <button class="tts-btn" data-speak="${escapeAttr(v.word)}">🔊</button>
              </div>
            </div>
            <div style="font-size:0.84rem; color:var(--text-secondary); margin-top:0.25rem;">
              搭配詞：${v.collocations.join(' ／ ')}
            </div>
          </div>
        </div>
      `;
    }).join('');
  });

  container.innerHTML = html;

  container.querySelectorAll('.bank-checkbox').forEach(cb => {
    cb.addEventListener('change', async () => {
      await updateVocabState(cb.dataset.vid, { checked: cb.checked });
      renderVocabBank();
      renderMainContent();
    });
  });
}

/* =====================================================================
   模式分頁切換與初始化
   ===================================================================== */
function initModeTabs() {
  const tabs = document.querySelectorAll('.mode-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      window.speechSynthesis.cancel();
      resetTtsButtons();

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const mode = tab.dataset.mode;
      document.getElementById('viewPractice').classList.toggle('hidden', mode !== 'practice');
      document.getElementById('viewSrs').classList.toggle('hidden', mode !== 'srs');
      document.getElementById('viewBank').classList.toggle('hidden', mode !== 'bank');

      if (mode === 'srs') renderSrsView();
      if (mode === 'bank') renderVocabBank();
      if (mode === 'practice') renderMainContent();
    });
  });

  document.getElementById('btnCheckAll').addEventListener('click', async () => {
    for (const v of VOCAB_SEED) {
      await updateVocabState(v.id, { checked: true });
    }
    renderVocabBank();
    renderMainContent();
  });

  document.getElementById('btnResetSRS').addEventListener('click', async () => {
    if (!confirm('確定要將所有單字的 SRS 記憶進度歸零嗎？（勾選狀態會保留）')) return;
    for (const v of VOCAB_SEED) {
      await updateVocabState(v.id, { srsLevel: 0, intervalDays: 0, nextReview: 0 });
    }
    renderVocabBank();
  });
}

window.addEventListener('DOMContentLoaded', async () => {
  initSettings();
  initModalEvents();
  await initDB();
  renderYearSelector();
  if (activeModePage === 'solver') {
    renderSolverPage();
  } else {
    setExamChromeVisible(true);
    renderSectionNav();
    renderMainContent();
  }
  updateDueBadge();
  startSrsDueWatcher();
  initModeTabs();
});