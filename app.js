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

function renderYearSelector() {
  const sel = document.getElementById('yearSelector');
  if (!sel) return;
  const keys = window.GSAT_YEAR_ORDER || Object.keys(window.GSAT_YEARS);
  sel.innerHTML = keys.map(yk => {
    const pack = window.GSAT_YEARS[yk];
    const label = pack?.meta?.label || `${yk} 學測英文`;
    return `<option value="${yk}" ${yk === currentYear ? 'selected' : ''}>📅 ${label}</option>`;
  }).join('');

  sel.onchange = () => {
    const nextYear = sel.value;
    if (!bindYearData(nextYear)) return;
    window.speechSynthesis.cancel();
    resetTtsButtons();
    currentSectionId = SECTIONS_META[0] ? SECTIONS_META[0].id : 'sec01_vocab';
    srsSelectedSections.clear();
    renderYearSelector();
  renderSectionNav();
    renderMainContent();
    updateDueBadge();
    const srsView = document.getElementById('viewSrs');
    const bankView = document.getElementById('viewBank');
    if (srsView && !srsView.classList.contains('hidden')) renderSrsView();
    if (bankView && !bankView.classList.contains('hidden')) renderVocabBank();
  };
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
    return `<div style="font-size:0.86rem; color:var(--text-muted); padding:0.35rem 0;">（本句超過 A2 等級單字皆已於「單字庫」中取消勾選標記為已學會）</div>`;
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
      <span>② 核心單字（超過 A2 等級）與搭配詞</span>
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
    getAns(e.id) = ta.value;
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
        ${s.vocabIds.length > 0 ? `<div style="font-size:0.84rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.35rem;">本句超過 A2 關鍵單字：</div>${renderVocabCardsHTML(s.vocabIds)}` : ''}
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
        delete getAns(t.id);
        delete getRev(t.id);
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
      <span>② 核心單字（超過 A2 等級）與搭配詞</span>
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
          getAns(`hf_${q.num}`) = cur;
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
          getAns(`hm_${q.num}`) = Array.from(set);
          bodyEl.innerHTML = `<div class="modal-body-inner">${renderQuizBody(null)}</div>`;
          bindModalOptions();
        });
      });

      // 揭曉混合題答案與解析
      const btnRev = bodyEl.querySelector('#btnHybridReveal');
      if (btnRev) {
        btnRev.addEventListener('click', () => {
          getRev(`hq_${q.num}`) = true;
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
              delete getAns(`p_${otherQ.num}`);
            }
          });
          getAns(`p_${q.num}`) = chosen;
          syncPassageSlotsAndBank(passage);
          closeModal(); // 選好後自動關閉彈窗，方便繼續閱讀下一句
          return;
        }

        // 一般綜合測驗（或已公布答案狀態）
        if (!passage.isDelayedReveal) {
          getAns(`p_${q.num}`) = chosen;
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
        ${s.vocabIds.length > 0 ? `<div style="font-size:0.84rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.35rem;">本句超過 A2 關鍵單字：</div>${renderVocabCardsHTML(s.vocabIds)}` : ''}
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
  renderSectionNav();
  renderMainContent();
  updateDueBadge();
  startSrsDueWatcher();
  initModeTabs();
});