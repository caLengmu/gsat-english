/**
 * =====================================================================
 * 【112 學測英文・完整年度題庫與解析資料】data/year-112.js
 * 依據 112 學年度學測英文試卷與大考中心《高中英文參考詞彙表》建置
 * =====================================================================
 */
(function () {
  const SECTIONS_META = [
    { id: 'sec01_vocab',     order: 1,  title: '①詞彙題',       type: 'single_q',  ready: true },
    { id: 'sec02_cloze1',    order: 2,  title: '②綜合測驗(一)', type: 'passage_q', ready: true },
    { id: 'sec03_cloze2',    order: 3,  title: '③綜合測驗(二)', type: 'passage_q', ready: true },
    { id: 'sec04_banked',    order: 4,  title: '④文意選填',     type: 'passage_q', ready: true },
    { id: 'sec05_discourse', order: 5,  title: '⑤篇章結構',     type: 'passage_q', ready: true },
    { id: 'sec06_reading1',  order: 6,  title: '⑥閱讀測驗(一)', type: 'passage_q', ready: true },
    { id: 'sec07_reading2',  order: 7,  title: '⑦閱讀測驗(二)', type: 'passage_q', ready: true },
    { id: 'sec08_reading3',  order: 8,  title: '⑧閱讀測驗(三)', type: 'passage_q', ready: true },
    { id: 'sec09_hybrid',    order: 9,  title: '⑨混合題',       type: 'passage_q', ready: true },
    { id: 'sec10_trans',     order: 10, title: '⑩中譯英',       type: 'writing_q', ready: true },
    { id: 'sec11_essay',     order: 11, title: '⑪英文作文',     type: 'writing_q', ready: true }
  ];

  const VOCAB_SEED = [
    // -------------------- ①詞彙題 (共 61 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    { id: 'y112_v_001', sectionId: 'sec01_vocab', qNum: 1, word: 'complain', syllables: 'complain', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["complain (核心用法)"], context: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove. sticky greasy clumsy mighty" },
    { id: 'y112_v_002', sectionId: 'sec01_vocab', qNum: 1, word: 'chew', syllables: 'chew', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["chew (核心用法)"], context: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove. sticky greasy clumsy mighty" },
    { id: 'y112_v_003', sectionId: 'sec01_vocab', qNum: 1, word: 'gum', syllables: 'gum', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["gum (核心用法)"], context: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove. sticky greasy clumsy mighty" },
    { id: 'y112_v_004', sectionId: 'sec01_vocab', qNum: 1, word: 'passenger', syllables: 'passenger', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["passenger (核心用法)"], context: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove. sticky greasy clumsy mighty" },
    { id: 'y112_v_005', sectionId: 'sec01_vocab', qNum: 1, word: 'sticky', syllables: 'stick-y', pos: 'adj.', cefr: 'Lv. 3', zh: '黏的、黏稠的', collocations: ["sticky chewing gum (黏黏的口香糖)", "sticky situation (棘手處境)"], context: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove. sticky greasy clumsy mighty" },
    { id: 'y112_v_006', sectionId: 'sec01_vocab', qNum: 1, word: 'greasy', syllables: 'grea-sy', pos: 'adj.', cefr: 'Lv. 4', zh: '油膩的、沾滿油脂的', collocations: ["greasy food / hands (油膩的食物／雙手)"], context: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove. sticky greasy clumsy mighty" },
    { id: 'y112_v_007', sectionId: 'sec01_vocab', qNum: 1, word: 'clumsy', syllables: 'clum-sy', pos: 'adj.', cefr: 'Lv. 4', zh: '笨拙的', collocations: ["clumsy movement (笨拙的動作)"], context: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove. sticky greasy clumsy mighty" },
    { id: 'y112_v_008', sectionId: 'sec01_vocab', qNum: 1, word: 'mighty', syllables: 'migh-ty', pos: 'adj.', cefr: 'Lv. 3', zh: '強大的、巨大的', collocations: ["mighty river / empire (壯闊的河流／強大帝國)"], context: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove. sticky greasy clumsy mighty" },
    { id: 'y112_v_009', sectionId: 'sec01_vocab', qNum: 2, word: 'talent', syllables: 'talent', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["talent (核心用法)"], context: "Jesse is a talented model. He can easily adopt an elegant pose for a camera shoot. clap toss pose snap" },
    { id: 'y112_v_010', sectionId: 'sec01_vocab', qNum: 2, word: 'adopt', syllables: 'adopt', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["adopt (核心用法)"], context: "Jesse is a talented model. He can easily adopt an elegant pose for a camera shoot. clap toss pose snap" },
    { id: 'y112_v_011', sectionId: 'sec01_vocab', qNum: 2, word: 'elegant', syllables: 'elegant', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["elegant (核心用法)"], context: "Jesse is a talented model. He can easily adopt an elegant pose for a camera shoot. clap toss pose snap" },
    { id: 'y112_v_012', sectionId: 'sec01_vocab', qNum: 2, word: 'toss', syllables: 'toss', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["toss (核心用法)"], context: "Jesse is a talented model. He can easily adopt an elegant pose for a camera shoot. clap toss pose snap" },
    { id: 'y112_v_013', sectionId: 'sec01_vocab', qNum: 2, word: 'snap', syllables: 'snap', pos: 'v./n.', cefr: 'Lv. 3', zh: '啪地折斷、快照', collocations: ["snap a photo (快拍一張照)"], context: "Jesse is a talented model. He can easily adopt an elegant pose for a camera shoot. clap toss pose snap" },
    { id: 'y112_v_014', sectionId: 'sec01_vocab', qNum: 3, word: 'trace', syllables: 'trace', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["trace (核心用法)"], context: "In order to draw her family tree, Mary tried to trace her ancestors back to their arrival in North America. siblings commuters ancestors instructors" },
    { id: 'y112_v_015', sectionId: 'sec01_vocab', qNum: 3, word: 'ancestor', syllables: 'an-ces-tor', pos: 'n.', cefr: 'Lv. 4', zh: '祖先、先人', collocations: ["trace one’s ancestors (追本溯源、追溯祖先)"], context: "In order to draw her family tree, Mary tried to trace her ancestors back to their arrival in North America. siblings commuters ancestors instructors" },
    { id: 'y112_v_016', sectionId: 'sec01_vocab', qNum: 3, word: 'sibling', syllables: 'sibling', pos: 'n./v./adj.', cefr: 'Lv. 5', zh: '（大考中心第 5 級詞彙）', collocations: ["sibling (核心用法)"], context: "In order to draw her family tree, Mary tried to trace her ancestors back to their arrival in North America. siblings commuters ancestors instructors" },
    { id: 'y112_v_017', sectionId: 'sec01_vocab', qNum: 3, word: 'commuter', syllables: 'com-mut-er', pos: 'n.', cefr: 'Lv. 5', zh: '通勤族、通勤者', collocations: ["daily commuters (每日通勤族)"], context: "In order to draw her family tree, Mary tried to trace her ancestors back to their arrival in North America. siblings commuters ancestors instructors" },
    { id: 'y112_v_018', sectionId: 'sec01_vocab', qNum: 3, word: 'instructor', syllables: 'in-struc-tor', pos: 'n.', cefr: 'Lv. 4', zh: '教練、指導員', collocations: ["driving / fitness instructor (駕訓／健身教練)"], context: "In order to draw her family tree, Mary tried to trace her ancestors back to their arrival in North America. siblings commuters ancestors instructors" },
    { id: 'y112_v_019', sectionId: 'sec01_vocab', qNum: 4, word: 'warn', syllables: 'warn', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["warn (核心用法)"], context: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost bare and the stock nearly gone. blank bare hollow queer" },
    { id: 'y112_v_020', sectionId: 'sec01_vocab', qNum: 4, word: 'rush', syllables: 'rush', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["rush (核心用法)"], context: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost bare and the stock nearly gone. blank bare hollow queer" },
    { id: 'y112_v_021', sectionId: 'sec01_vocab', qNum: 4, word: 'bare', syllables: 'bare', pos: 'adj./v.', cefr: 'Lv. 3', zh: '空的、裸露的；使露出', collocations: ["bare shelves (空蕩蕩的貨架)", "bare hands (赤手)"], context: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost bare and the stock nearly gone. blank bare hollow queer" },
    { id: 'y112_v_022', sectionId: 'sec01_vocab', qNum: 4, word: 'stock', syllables: 'stock', pos: 'n./v./adj.', cefr: 'Lv. 5', zh: '（大考中心第 5 級詞彙）', collocations: ["stock (核心用法)"], context: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost bare and the stock nearly gone. blank bare hollow queer" },
    { id: 'y112_v_023', sectionId: 'sec01_vocab', qNum: 4, word: 'hollow', syllables: 'hol-low', pos: 'adj./n.', cefr: 'Lv. 3', zh: '空心的、中空的；山谷', collocations: ["hollow tree trunk (中空樹幹)"], context: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost bare and the stock nearly gone. blank bare hollow queer" },
    { id: 'y112_v_024', sectionId: 'sec01_vocab', qNum: 4, word: 'queer', syllables: 'queer', pos: 'adj.', cefr: 'Lv. 3', zh: '奇怪的、古怪的', collocations: ["queer behavior (怪異舉止)"], context: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost bare and the stock nearly gone. blank bare hollow queer" },
    { id: 'y112_v_025', sectionId: 'sec01_vocab', qNum: 5, word: 'sincerity', syllables: 'sin-cer-i-ty', pos: 'n.', cefr: 'Lv. 4', zh: '誠懇、真誠', collocations: ["sincerity in one’s apology (道歉時的誠懇)"], context: "Even though Jack said 'Sorry!' to me in person, I did not feel any sincerity in his apology. liability generosity integrity sincerity" },
    { id: 'y112_v_026', sectionId: 'sec01_vocab', qNum: 5, word: 'apology', syllables: 'apology', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["apology (核心用法)"], context: "Even though Jack said 'Sorry!' to me in person, I did not feel any sincerity in his apology. liability generosity integrity sincerity" },
    { id: 'y112_v_027', sectionId: 'sec01_vocab', qNum: 5, word: 'liability', syllables: 'li-a-bil-i-ty', pos: 'n.', cefr: 'Lv. 5', zh: '責任、債務、負債', collocations: ["legal liability (法律責任)"], context: "Even though Jack said 'Sorry!' to me in person, I did not feel any sincerity in his apology. liability generosity integrity sincerity" },
    { id: 'y112_v_028', sectionId: 'sec01_vocab', qNum: 5, word: 'generosity', syllables: 'gen-er-os-i-ty', pos: 'n.', cefr: 'Lv. 4', zh: '慷慨、大方', collocations: ["show great generosity (展現極大慷慨)"], context: "Even though Jack said 'Sorry!' to me in person, I did not feel any sincerity in his apology. liability generosity integrity sincerity" },
    { id: 'y112_v_029', sectionId: 'sec01_vocab', qNum: 5, word: 'integrity', syllables: 'in-teg-ri-ty', pos: 'n.', cefr: 'Lv. 5', zh: '正直、誠信；完整性', collocations: ["personal / structural integrity (人格正直／結構完整性)"], context: "Even though Jack said 'Sorry!' to me in person, I did not feel any sincerity in his apology. liability generosity integrity sincerity" },
    { id: 'y112_v_030', sectionId: 'sec01_vocab', qNum: 6, word: 'astonish', syllables: 'astonish', pos: 'n./v./adj.', cefr: 'Lv. 5', zh: '（大考中心第 5 級詞彙）', collocations: ["astonish (核心用法)"], context: "My grandfather has astonishing powers of recall. He can still vividly describe his first day at school as a child. resolve fraction privilege recall" },
    { id: 'y112_v_031', sectionId: 'sec01_vocab', qNum: 6, word: 'recall', syllables: 're-call', pos: 'v./n.', cefr: 'Lv. 4', zh: '回想、回憶；召回', collocations: ["vividly recall childhood memories (生動回憶童年往事)"], context: "My grandfather has astonishing powers of recall. He can still vividly describe his first day at school as a child. resolve fraction privilege recall" },
    { id: 'y112_v_032', sectionId: 'sec01_vocab', qNum: 6, word: 'vivid', syllables: 'vivid', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["vivid (核心用法)"], context: "My grandfather has astonishing powers of recall. He can still vividly describe his first day at school as a child. resolve fraction privilege recall" },
    { id: 'y112_v_033', sectionId: 'sec01_vocab', qNum: 6, word: 'resolve', syllables: 're-solve', pos: 'v./n.', cefr: 'Lv. 4', zh: '解決；決心', collocations: ["resolve a conflict (解決衝突)"], context: "My grandfather has astonishing powers of recall. He can still vividly describe his first day at school as a child. resolve fraction privilege recall" },
    { id: 'y112_v_034', sectionId: 'sec01_vocab', qNum: 6, word: 'fraction', syllables: 'frac-tion', pos: 'n.', cefr: 'Lv. 5', zh: '小部分、分數', collocations: ["a fraction of the cost (極小部分的費用)"], context: "My grandfather has astonishing powers of recall. He can still vividly describe his first day at school as a child. resolve fraction privilege recall" },
    { id: 'y112_v_035', sectionId: 'sec01_vocab', qNum: 6, word: 'privilege', syllables: 'priv-i-lege', pos: 'n.', cefr: 'Lv. 4', zh: '特權、榮幸', collocations: ["a great privilege to do sth (做某事的莫大榮幸)"], context: "My grandfather has astonishing powers of recall. He can still vividly describe his first day at school as a child. resolve fraction privilege recall" },
    { id: 'y112_v_036', sectionId: 'sec01_vocab', qNum: 7, word: 'research', syllables: 'research', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["research (核心用法)"], context: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer. provoke counter expose convert" },
    { id: 'y112_v_037', sectionId: 'sec01_vocab', qNum: 7, word: 'evidence', syllables: 'evidence', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["evidence (核心用法)"], context: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer. provoke counter expose convert" },
    { id: 'y112_v_038', sectionId: 'sec01_vocab', qNum: 7, word: 'counter', syllables: 'coun-ter', pos: 'v./n.', cefr: 'Lv. 4', zh: '反駁、抵消、應對', collocations: ["counter the claims (反駁這些說法)"], context: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer. provoke counter expose convert" },
    { id: 'y112_v_039', sectionId: 'sec01_vocab', qNum: 7, word: 'miracle', syllables: 'miracle', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["miracle (核心用法)"], context: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer. provoke counter expose convert" },
    { id: 'y112_v_040', sectionId: 'sec01_vocab', qNum: 7, word: 'tablet', syllables: 'tablet', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["tablet (核心用法)"], context: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer. provoke counter expose convert" },
    { id: 'y112_v_041', sectionId: 'sec01_vocab', qNum: 7, word: 'provoke', syllables: 'pro-voke', pos: 'v.', cefr: 'Lv. 5', zh: '激起、挑釁、招致', collocations: ["provoke anger / debate (激起憤怒／辯論)"], context: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer. provoke counter expose convert" },
    { id: 'y112_v_042', sectionId: 'sec01_vocab', qNum: 7, word: 'expose', syllables: 'ex-pose', pos: 'v.', cefr: 'Lv. 4', zh: '揭露、使暴露', collocations: ["expose the truth / fraud (揭露真相／騙局)"], context: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer. provoke counter expose convert" },
    { id: 'y112_v_043', sectionId: 'sec01_vocab', qNum: 7, word: 'convert', syllables: 'con-vert', pos: 'v.', cefr: 'Lv. 5', zh: '轉換、改造、皈依', collocations: ["convert A into B (將 A 轉換為 B)"], context: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer. provoke counter expose convert" },
    { id: 'y112_v_044', sectionId: 'sec01_vocab', qNum: 8, word: 'corrupt', syllables: 'corrupt', pos: 'n./v./adj.', cefr: 'Lv. 5', zh: '（大考中心第 5 級詞彙）', collocations: ["corrupt (核心用法)"], context: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts. crippled accelerated rendered ventured" },
    { id: 'y112_v_045', sectionId: 'sec01_vocab', qNum: 8, word: 'cripple', syllables: 'crip-ple', pos: 'v.', cefr: 'Lv. 5', zh: '使癱瘓、嚴重削弱', collocations: ["cripple the economy (重創經濟)"], context: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts. crippled accelerated rendered ventured" },
    { id: 'y112_v_046', sectionId: 'sec01_vocab', qNum: 8, word: 'economy', syllables: 'economy', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["economy (核心用法)"], context: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts. crippled accelerated rendered ventured" },
    { id: 'y112_v_047', sectionId: 'sec01_vocab', qNum: 8, word: 'enormous', syllables: 'enormous', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["enormous (核心用法)"], context: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts. crippled accelerated rendered ventured" },
    { id: 'y112_v_048', sectionId: 'sec01_vocab', qNum: 8, word: 'accelerate', syllables: 'ac-cel-er-ate', pos: 'v.', cefr: 'Lv. 5', zh: '加速、加快', collocations: ["accelerate growth / process (加速成長／進程)"], context: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts. crippled accelerated rendered ventured" },
    { id: 'y112_v_049', sectionId: 'sec01_vocab', qNum: 8, word: 'render', syllables: 'render', pos: 'n./v./adj.', cefr: 'Lv. 5', zh: '（大考中心第 5 級詞彙）', collocations: ["render (核心用法)"], context: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts. crippled accelerated rendered ventured" },
    { id: 'y112_v_050', sectionId: 'sec01_vocab', qNum: 8, word: 'venture', syllables: 'venture', pos: 'n./v./adj.', cefr: 'Lv. 5', zh: '（大考中心第 5 級詞彙）', collocations: ["venture (核心用法)"], context: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts. crippled accelerated rendered ventured" },
    { id: 'y112_v_051', sectionId: 'sec01_vocab', qNum: 9, word: 'stadium', syllables: 'stadium', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["stadium (核心用法)"], context: "As a record number of fans showed up for the baseball final, the highways around the stadium were choked with traffic all day. choked disturbed enclosed injected" },
    { id: 'y112_v_052', sectionId: 'sec01_vocab', qNum: 9, word: 'choke', syllables: 'choke', pos: 'v.', cefr: 'Lv. 4', zh: '堵塞、阻塞、窒息', collocations: ["choked with traffic (塞滿車潮)"], context: "As a record number of fans showed up for the baseball final, the highways around the stadium were choked with traffic all day. choked disturbed enclosed injected" },
    { id: 'y112_v_053', sectionId: 'sec01_vocab', qNum: 9, word: 'disturb', syllables: 'dis-turb', pos: 'v.', cefr: 'Lv. 4', zh: '干擾、打擾、使不安', collocations: ["disturb the peace (擾亂安寧)"], context: "As a record number of fans showed up for the baseball final, the highways around the stadium were choked with traffic all day. choked disturbed enclosed injected" },
    { id: 'y112_v_054', sectionId: 'sec01_vocab', qNum: 9, word: 'enclose', syllables: 'en-close', pos: 'v.', cefr: 'Lv. 4', zh: '圍繞、附上', collocations: ["enclosed garden (圍起來的花園)"], context: "As a record number of fans showed up for the baseball final, the highways around the stadium were choked with traffic all day. choked disturbed enclosed injected" },
    { id: 'y112_v_055', sectionId: 'sec01_vocab', qNum: 9, word: 'inject', syllables: 'in-ject', pos: 'v.', cefr: 'Lv. 5', zh: '注射、注入', collocations: ["inject energy / funds into (向…注入活力／資金)"], context: "As a record number of fans showed up for the baseball final, the highways around the stadium were choked with traffic all day. choked disturbed enclosed injected" },
    { id: 'y112_v_056', sectionId: 'sec01_vocab', qNum: 10, word: 'supposedly', syllables: 'sup-posed-ly', pos: 'adv.', cefr: 'Lv. 5', zh: '據稱、推想上地', collocations: ["supposedly unbiased media (據稱客觀公正的媒體)"], context: "Studies show that the supposedly unbiased media are in fact often deeply influenced by political ideology. undoubtedly roughly understandably supposedly" },
    { id: 'y112_v_057', sectionId: 'sec01_vocab', qNum: 10, word: 'media', syllables: 'media', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["media (核心用法)"], context: "Studies show that the supposedly unbiased media are in fact often deeply influenced by political ideology. undoubtedly roughly understandably supposedly" },
    { id: 'y112_v_058', sectionId: 'sec01_vocab', qNum: 10, word: 'political', syllables: 'political', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["political (核心用法)"], context: "Studies show that the supposedly unbiased media are in fact often deeply influenced by political ideology. undoubtedly roughly understandably supposedly" },
    { id: 'y112_v_059', sectionId: 'sec01_vocab', qNum: 10, word: 'ideology', syllables: 'ideology', pos: 'n./v./adj.', cefr: 'Lv. 5', zh: '（大考中心第 5 級詞彙）', collocations: ["ideology (核心用法)"], context: "Studies show that the supposedly unbiased media are in fact often deeply influenced by political ideology. undoubtedly roughly understandably supposedly" },
    { id: 'y112_v_060', sectionId: 'sec01_vocab', qNum: 10, word: 'undoubtedly', syllables: 'un-doubt-ed-ly', pos: 'adv.', cefr: 'Lv. 5', zh: '無疑地、毫無疑問地', collocations: ["undoubtedly true (無疑是正確的)"], context: "Studies show that the supposedly unbiased media are in fact often deeply influenced by political ideology. undoubtedly roughly understandably supposedly" },
    { id: 'y112_v_061', sectionId: 'sec01_vocab', qNum: 10, word: 'roughly', syllables: 'rough-ly', pos: 'adv.', cefr: 'Lv. 3', zh: '大約、粗略地；粗暴地', collocations: ["roughly one thousand people (大約一千人)"], context: "Studies show that the supposedly unbiased media are in fact often deeply influenced by political ideology. undoubtedly roughly understandably supposedly" },
    // -------------------- ②綜合測驗(一) (共 0 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    // -------------------- ③綜合測驗(二) (共 0 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    // -------------------- ④文意選填 (共 0 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    // -------------------- ⑤篇章結構 (共 0 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    // -------------------- ⑥閱讀測驗(一) (共 0 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    // -------------------- ⑦閱讀測驗(二) (共 0 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    // -------------------- ⑧閱讀測驗(三) (共 0 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    // -------------------- ⑨混合題 (共 0 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    // -------------------- ⑩中譯英 (共 4 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    { id: 'y112_v_062', sectionId: 'sec10_trans', qNum: 1, word: 'extreme', syllables: 'extreme', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["extreme (核心用法)"], context: "History has repeatedly proven that war can cause extremely terrible disasters." },
    { id: 'y112_v_063', sectionId: 'sec10_trans', qNum: 1, word: 'disaster', syllables: 'disaster', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["disaster (核心用法)"], context: "History has repeatedly proven that war can cause extremely terrible disasters." },
    { id: 'y112_v_064', sectionId: 'sec10_trans', qNum: 2, word: 'ensure', syllables: 'ensure', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["ensure (核心用法)"], context: "Avoiding conflict and ensuring world peace should be the goal pursued by all human beings." },
    { id: 'y112_v_065', sectionId: 'sec10_trans', qNum: 2, word: 'pursue', syllables: 'pursue', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["pursue (核心用法)"], context: "Avoiding conflict and ensuring world peace should be the goal pursued by all human beings." },
    // -------------------- ⑪英文作文 (共 3 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
    { id: 'y112_v_066', sectionId: 'sec11_essay', qNum: 1, word: 'media', syllables: 'media', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["media (核心用法)"], context: "Emojis have become a popular way for people to express feelings quickly on social media. For example, a smiling face eases the tone of a short text message, while a laughing-crying face shows strong humor. However, a friend once misunderstood my plain message because of a different emoji choice, so checking tone or adding clear words helps avoid confusion." },
    { id: 'y112_v_067', sectionId: 'sec11_essay', qNum: 1, word: 'humor', syllables: 'humor', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["humor (核心用法)"], context: "Emojis have become a popular way for people to express feelings quickly on social media. For example, a smiling face eases the tone of a short text message, while a laughing-crying face shows strong humor. However, a friend once misunderstood my plain message because of a different emoji choice, so checking tone or adding clear words helps avoid confusion." },
    { id: 'y112_v_068', sectionId: 'sec11_essay', qNum: 1, word: 'confusion', syllables: 'confusion', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["confusion (核心用法)"], context: "Emojis have become a popular way for people to express feelings quickly on social media. For example, a smiling face eases the tone of a short text message, while a laughing-crying face shows strong humor. However, a friend once misunderstood my plain message because of a different emoji choice, so checking tone or adding clear words helps avoid confusion." }
  ];

  const QUESTIONS_DATA = [
  {
    id: 'q1', sectionId: 'sec01_vocab', num: 1,
    fullSentence: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove.",
    displayStem: "The bus driver often complains about chewing gum found under passenger seats because it is _______ and very hard to remove.",
    zhTranslation: "公車司機經常抱怨乘客座椅下方發現的口香糖，因為它又黏又很難清掉。",
    options: [{ key: 'A', text: 'sticky', zh: '黏的' }, { key: 'B', text: 'greasy', zh: '油膩的' }, { key: 'C', text: 'clumsy', zh: '笨拙的' }, { key: 'D', text: 'mighty', zh: '強大的' }],
    answer: 'A',
    vocabIds: ["y112_v_001", "y112_v_002", "y112_v_003", "y112_v_004", "y112_v_005", "y112_v_006", "y112_v_007", "y112_v_008"],
    chunks: [
      { text: "The bus driver often complains about chewing gum found under passenger seats because it is sticky and very hard to remove.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(A)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(A)</strong>。"
  },
  {
    id: 'q2', sectionId: 'sec01_vocab', num: 2,
    fullSentence: "Jesse is a talented model. He can easily adopt an elegant pose for a camera shoot.",
    displayStem: "Jesse is a talented model. He can easily adopt an elegant _______ for a camera shoot.",
    zhTranslation: "傑西是一位有才華的模特兒。他在拍照時能輕鬆擺出優雅的姿勢。",
    options: [{ key: 'A', text: 'clap', zh: '拍手' }, { key: 'B', text: 'toss', zh: '拋擲' }, { key: 'C', text: 'pose', zh: '姿勢' }, { key: 'D', text: 'snap', zh: '快照；折斷' }],
    answer: 'C',
    vocabIds: ["y112_v_009", "y112_v_010", "y112_v_011", "y112_v_012", "y112_v_013"],
    chunks: [
      { text: "Jesse is a talented model.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(C)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(C)</strong>。"
  },
  {
    id: 'q3', sectionId: 'sec01_vocab', num: 3,
    fullSentence: "In order to draw her family tree, Mary tried to trace her ancestors back to their arrival in North America.",
    displayStem: "In order to draw her family tree, Mary tried to trace her _______ back to their arrival in North America.",
    zhTranslation: "為了繪製家譜，瑪麗試著將她的祖先追溯到他們抵達北美的時期。",
    options: [{ key: 'A', text: 'siblings', zh: '手足' }, { key: 'B', text: 'commuters', zh: '通勤族' }, { key: 'C', text: 'ancestors', zh: '祖先' }, { key: 'D', text: 'instructors', zh: '指導員' }],
    answer: 'C',
    vocabIds: ["y112_v_014", "y112_v_015", "y112_v_016", "y112_v_017", "y112_v_018"],
    chunks: [
      { text: "In order to draw her family tree, Mary tried to trace her ancestors back to their arrival in North America.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(C)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(C)</strong>。"
  },
  {
    id: 'q4', sectionId: 'sec01_vocab', num: 4,
    fullSentence: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost bare and the stock nearly gone.",
    displayStem: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost _______ and the stock nearly gone.",
    zhTranslation: "一發布超級颱風警報，南西趕緊衝到超市，卻發現貨架幾乎空空如也，存貨所剩無幾。",
    options: [{ key: 'A', text: 'blank', zh: '空白的' }, { key: 'B', text: 'bare', zh: '空的、裸露的' }, { key: 'C', text: 'hollow', zh: '中空的' }, { key: 'D', text: 'queer', zh: '古怪的' }],
    answer: 'B',
    vocabIds: ["y112_v_019", "y112_v_020", "y112_v_021", "y112_v_022", "y112_v_023", "y112_v_024"],
    chunks: [
      { text: "Upon the super typhoon warning, Nancy rushed to the supermarket only to find the shelves almost bare and the stock nearly gone.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(B)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(B)</strong>。"
  },
  {
    id: 'q5', sectionId: 'sec01_vocab', num: 5,
    fullSentence: "Even though Jack said 'Sorry!' to me in person, I did not feel any sincerity in his apology.",
    displayStem: "Even though Jack said \"Sorry!\" to me in person, I did not feel any _______ in his apology.",
    zhTranslation: "即使傑克親自向我說了「對不起！」，我在他的道歉中卻感受不到任何誠意。",
    options: [{ key: 'A', text: 'liability', zh: '責任；負債' }, { key: 'B', text: 'generosity', zh: '慷慨' }, { key: 'C', text: 'integrity', zh: '正直' }, { key: 'D', text: 'sincerity', zh: '誠懇、真誠' }],
    answer: 'D',
    vocabIds: ["y112_v_025", "y112_v_026", "y112_v_027", "y112_v_028", "y112_v_029"],
    chunks: [
      { text: "Even though Jack said 'Sorry!' to me in person, I did not feel any sincerity in his apology.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(D)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(D)</strong>。"
  },
  {
    id: 'q6', sectionId: 'sec01_vocab', num: 6,
    fullSentence: "My grandfather has astonishing powers of recall. He can still vividly describe his first day at school as a child.",
    displayStem: "My grandfather has astonishing powers of _______. He can still vividly describe his first day at school as a child.",
    zhTranslation: "我祖父擁有驚人的回憶能力。他至今仍能生動描述小時候第一天上學的情景。",
    options: [{ key: 'A', text: 'resolve', zh: '解決；決心' }, { key: 'B', text: 'fraction', zh: '小部分' }, { key: 'C', text: 'privilege', zh: '特權' }, { key: 'D', text: 'recall', zh: '回憶、回想' }],
    answer: 'D',
    vocabIds: ["y112_v_030", "y112_v_031", "y112_v_032", "y112_v_033", "y112_v_034", "y112_v_035"],
    chunks: [
      { text: "My grandfather has astonishing powers of recall.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(D)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(D)</strong>。"
  },
  {
    id: 'q7', sectionId: 'sec01_vocab', num: 7,
    fullSentence: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer.",
    displayStem: "Recent research has found lots of evidence to _______ the drug company's claims about its \"miracle\" tablets for curing cancer.",
    zhTranslation: "近期研究已發現許多證據，足以反駁該製藥公司宣稱其治癌「奇蹟」藥丸的說法。",
    options: [{ key: 'A', text: 'provoke', zh: '激起' }, { key: 'B', text: 'counter', zh: '反駁、抵消' }, { key: 'C', text: 'expose', zh: '揭露' }, { key: 'D', text: 'convert', zh: '轉換' }],
    answer: 'B',
    vocabIds: ["y112_v_036", "y112_v_037", "y112_v_038", "y112_v_039", "y112_v_040", "y112_v_041", "y112_v_042", "y112_v_043"],
    chunks: [
      { text: "Recent research has found lots of evidence to counter the drug company's claims about its 'miracle' tablets for curing cancer.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(B)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(B)</strong>。"
  },
  {
    id: 'q8', sectionId: 'sec01_vocab', num: 8,
    fullSentence: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts.",
    displayStem: "Corrupt officials and misguided policies have _______ the country's economy and burdened its people with enormous foreign debts.",
    zhTranslation: "貪腐的官員與錯誤的政策重創了該國的經濟，並讓人民背負龐大的外債。",
    options: [{ key: 'A', text: 'crippled', zh: '使癱瘓、重創' }, { key: 'B', text: 'accelerated', zh: '加速' }, { key: 'C', text: 'rendered', zh: '致使' }, { key: 'D', text: 'ventured', zh: '冒險' }],
    answer: 'A',
    vocabIds: ["y112_v_044", "y112_v_045", "y112_v_046", "y112_v_047", "y112_v_048", "y112_v_049", "y112_v_050"],
    chunks: [
      { text: "Corrupt officials and misguided policies have crippled the country's economy and burdened its people with enormous foreign debts.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(A)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(A)</strong>。"
  },
  {
    id: 'q9', sectionId: 'sec01_vocab', num: 9,
    fullSentence: "As a record number of fans showed up for the baseball final, the highways around the stadium were choked with traffic all day.",
    displayStem: "As a record number of fans showed up for the baseball final, the highways around the stadium were _______ with traffic all day.",
    zhTranslation: "由於破紀錄數量的球迷前來觀看棒球決賽，球場周邊的高速公路整天都被車潮塞爆。",
    options: [{ key: 'A', text: 'choked', zh: '堵塞、塞滿' }, { key: 'B', text: 'disturbed', zh: '干擾' }, { key: 'C', text: 'enclosed', zh: '圍繞' }, { key: 'D', text: 'injected', zh: '注入' }],
    answer: 'A',
    vocabIds: ["y112_v_051", "y112_v_052", "y112_v_053", "y112_v_054", "y112_v_055"],
    chunks: [
      { text: "As a record number of fans showed up for the baseball final, the highways around the stadium were choked with traffic all day.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(A)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(A)</strong>。"
  },
  {
    id: 'q10', sectionId: 'sec01_vocab', num: 10,
    fullSentence: "Studies show that the supposedly unbiased media are in fact often deeply influenced by political ideology.",
    displayStem: "Studies show that the _______ unbiased media are in fact often deeply influenced by political ideology.",
    zhTranslation: "研究顯示，據稱客觀公正的媒體事實上往往深受政治意識形態影響。",
    options: [{ key: 'A', text: 'undoubtedly', zh: '無疑地' }, { key: 'B', text: 'roughly', zh: '大約地' }, { key: 'C', text: 'understandably', zh: '可理解地' }, { key: 'D', text: 'supposedly', zh: '據稱、推想上地' }],
    answer: 'D',
    vocabIds: ["y112_v_056", "y112_v_057", "y112_v_058", "y112_v_059", "y112_v_060", "y112_v_061"],
    chunks: [
      { text: "Studies show that the supposedly unbiased media are in fact often deeply influenced by political ideology.", role: "核心語意區塊", type: "c1" }
    ],
    grammarNote: "請留意本題詞性搭配與上下文語境邏輯，正確選項為 <strong>(D)</strong>。",
    discourseNote: "<strong>語境線索判讀：</strong>結合句子前後因果或對比關係，鎖定最精準符合語意與詞性搭配的選項 <strong>(D)</strong>。"
  }
  ];

  const PASSAGES_DATA = [
    {
      id: 'p_cloze1_112',
      sectionId: 'sec02_cloze1',
      title: '二、綜合測驗（第 11 至 15 題）：森林中的「樹冠羞避（Crown Shyness）」現象',
      fullPassageAudio: "In certain forests, when you look up you will see a network of cracks formed by gaps between the outermost edges of tree branches. It looks like a precisely engineered jigsaw puzzle, each branch growing just perfectly so it almost, but not quite, touches the neighboring tree. This beautiful phenomenon is called crown shyness. Scientists have been discussing crown shyness since the 1920s, proposing multiple explanations for the phenomenon. Some researchers point out that as trees often grow close together, treetops can easily collide and break when swayed by the wind. In order to protect their branches from breakage, trees maintain shyness gaps, spaces large enough to prevent them from touching their neighbors. Other scientists suggest that plants, like animals, compete for resources, including nutrients, water, space, and light. In forested areas with thick tree crowns, there is intense struggle for these resources. Gaps in the treetops resulting from crown shyness may allow trees to increase their exposure to light and enhance photosynthesis. Additionally, by having branches that do not touch those of their neighbors, trees may be able to limit the spread of leaf-eating insects, and potentially also the transmission of diseases from tree to tree. Despite decades of investigation, there is no consensus on exactly what causes the beautiful and mysterious phenomenon of crown shyness.",
      paragraphs: [
        { num: 1, text: "In certain forests, when you look up you will see a network of cracks formed by gaps between the outermost edges of tree branches. It looks like a precisely engineered jigsaw puzzle, each branch growing just perfectly so it almost, {{11}}, touches the neighboring tree. This beautiful phenomenon is called crown shyness." },
        { num: 2, text: "Scientists have been discussing crown shyness since the 1920s, proposing {{12}} explanations for the phenomenon. Some researchers point out that as trees often grow close together, treetops can easily collide and break when swayed by the wind. In order to protect their branches from breakage, trees maintain 'shyness gaps'—spaces large enough to prevent them from touching their neighbors." },
        { num: 3, text: "Other scientists suggest that plants, like animals, {{13}} resources—nutrients, water, space, and light. In forested areas with thick tree crowns, there is intense struggle for these resources. Gaps in the treetops resulting from crown shyness may allow trees to increase their {{14}} light and enhance photosynthesis. Additionally, by having branches that do not touch those of their neighbors, trees may be able to limit the spread of leaf-eating insects, and potentially also the transmission of diseases from tree to tree. {{15}} decades of investigation, there is no consensus on exactly what causes the beautiful and mysterious phenomenon of crown shyness." }
      ],
      questions: [
        { num: 11, answer: 'C', answerText: 'but not quite', contextSnippet: "each branch growing just perfectly so it almost, [ 11 ], touches the neighboring tree.", options: [{ key: 'A', text: 'in no time', zh: '立刻' }, { key: 'B', text: 'by all means', zh: '務必、當然' }, { key: 'C', text: 'but not quite', zh: '卻又差一點、尚未完全' }, { key: 'D', text: 'and pretty much', zh: '而且差不多' }], explanation: "前有 <strong>almost</strong>（幾乎），搭配轉折連接詞 <strong>but</strong>，表示「幾乎要碰到，但又不完全碰到」，選 <strong>(C)</strong>。" },
        { num: 12, answer: 'D', answerText: 'multiple', contextSnippet: "proposing [ 12 ] explanations for the phenomenon.", options: [{ key: 'A', text: 'universal', zh: '普遍的' }, { key: 'B', text: 'productive', zh: '多產的' }, { key: 'C', text: 'conventional', zh: '傳統的' }, { key: 'D', text: 'multiple', zh: '多種的、多重的' }], explanation: "下文分別提到「防風吹碰撞」與「競爭資源／防蟲害」等不同假說，故用 <strong>(D) multiple</strong>（多種的）。" },
        { num: 13, answer: 'B', answerText: 'compete for', contextSnippet: "plants, like animals, [ 13 ] resources—nutrients, water, space, and light.", options: [{ key: 'A', text: 'get over', zh: '克服' }, { key: 'B', text: 'compete for', zh: '競爭、爭奪' }, { key: 'C', text: 'give way to', zh: '讓位於' }, { key: 'D', text: 'make up for', zh: '彌補' }], explanation: "後文出現 <code>intense struggle for these resources</code>（對這些資源的激烈爭奪），故選 <strong>(B) compete for</strong>。" },
        { num: 14, answer: 'B', answerText: 'exposure to', contextSnippet: "increase their [ 14 ] light and enhance photosynthesis.", options: [{ key: 'A', text: 'reliance on', zh: '依賴' }, { key: 'B', text: 'exposure to', zh: '暴露於、接觸到' }, { key: 'C', text: 'sensitivity to', zh: '對…敏感' }, { key: 'D', text: 'reflection on', zh: '反思' }], explanation: "樹冠縫隙有助於植物接收更多光照以促進光合作用，<strong>exposure to light</strong> 意為「照光／接觸光線」，選 <strong>(B)</strong>。" },
        { num: 15, answer: 'C', answerText: 'Despite', contextSnippet: "[ 15 ] decades of investigation, there is no consensus on...", options: [{ key: 'A', text: 'For', zh: '為了；因為' }, { key: 'B', text: 'Besides', zh: '除…之外（還）' }, { key: 'C', text: 'Despite', zh: '儘管' }, { key: 'D', text: 'Concerning', zh: '關於' }], explanation: "儘管研究數十年，仍無定論，表讓步轉折用介系詞 <strong>(C) Despite</strong>。" }
      ],
      sentences: [
      {
        pNum: 1, sNum: 1,
        en: "In certain forests, when you look up you will see a network of cracks formed by gaps between the outermost edges of tree branches.",
        zh: "在某些森林裡，當你抬頭看時，會看到由樹枝最外緣之間的空隙所形成的一張裂縫網。",
        chunks: [{ text: "In certain forests, when you look up you will see a network of cracks formed by gaps between the outermost edges of tree branches.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>formed by gaps...</strong> 為過去分詞片語後位修飾 cracks。",
        vocabIds: ["y112_v_069", "y112_v_070"]
      },
      {
        pNum: 1, sNum: 2,
        en: "It looks like a precisely engineered jigsaw puzzle, each branch growing just perfectly so it almost, but not quite, touches the neighboring tree.",
        zh: "它看起來就像一幅精密設計的拼圖，每根樹枝都恰到好處地生長，幾乎就要觸碰到鄰近的樹木，卻又差一點。",
        chunks: [{ text: "It looks like a precisely engineered jigsaw puzzle, each branch growing just perfectly so it almost, but not quite, touches the neighboring tree.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>each branch growing...</strong> 為獨立分詞構句（第 11 題考點：but not quite）。",
        vocabIds: ["y112_v_071"]
      },
      {
        pNum: 1, sNum: 3,
        en: "This beautiful phenomenon is called crown shyness.",
        zh: "這種美麗的現象稱為「樹冠羞避（crown shyness）」。",
        chunks: [{ text: "This beautiful phenomenon is called crown shyness.", role: "完整語意句", type: "c1" }],
        grammar: "被動語態 <strong>is called + 名詞</strong> 表示「被稱為…」。",
        vocabIds: ["y112_v_072", "y112_v_073"]
      },
      {
        pNum: 2, sNum: 4,
        en: "Scientists have been discussing crown shyness since the 1920s, proposing multiple explanations for the phenomenon.",
        zh: "自 1920 年代以來，科學家一直在討論樹冠羞避現象，並提出多種解釋（第 12 題考點：multiple）。",
        chunks: [{ text: "Scientists have been discussing crown shyness since the 1920s, proposing multiple explanations for the phenomenon.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>since the 1920s</strong> 搭配現在完成進行式 <strong>have been discussing</strong>。",
        vocabIds: ["y112_v_074", "y112_v_073", "y112_v_075", "y112_v_076", "y112_v_072"]
      },
      {
        pNum: 2, sNum: 5,
        en: "Some researchers point out that as trees often grow close together, treetops can easily collide and break when swayed by the wind.",
        zh: "部分研究人員指出，由於樹木常密集生長，樹冠在風吹搖晃時容易碰撞斷裂。",
        chunks: [{ text: "Some researchers point out that as trees often grow close together, treetops can easily collide and break when swayed by the wind.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>when swayed by the wind</strong> 為省略主詞與 be 動詞的分詞子句。",
        vocabIds: ["y112_v_077", "y112_v_078"]
      },
      {
        pNum: 2, sNum: 6,
        en: "In order to protect their branches from breakage, trees maintain 'shyness gaps'—spaces large enough to prevent them from touching their neighbors.",
        zh: "為了保護樹枝免於折斷，樹木會維持「羞避縫隙」——足夠大的空間以防止彼此接觸。",
        chunks: [{ text: "In order to protect their branches from breakage, trees maintain 'shyness gaps'—spaces large enough to prevent them from touching their neighbors.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>prevent + 受詞 + from + V-ing</strong>：阻止…做某事。",
        vocabIds: ["y112_v_070", "y112_v_079"]
      },
      {
        pNum: 3, sNum: 7,
        en: "Other scientists suggest that plants, like animals, compete for resources—nutrients, water, space, and light.",
        zh: "另一些科學家則認為，植物就像動物一樣會競爭資源——養分、水分、空間與光線（第 13 題考點：compete for）。",
        chunks: [{ text: "Other scientists suggest that plants, like animals, compete for resources—nutrients, water, space, and light.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>Some researchers..., Other scientists...</strong> 形成觀點對比。",
        vocabIds: ["y112_v_074", "y112_v_080", "y112_v_081", "y112_v_082"]
      },
      {
        pNum: 3, sNum: 8,
        en: "In forested areas with thick tree crowns, there is intense struggle for these resources.",
        zh: "在樹冠茂密的森林區域中，對這些資源有著激烈的爭奪。",
        chunks: [{ text: "In forested areas with thick tree crowns, there is intense struggle for these resources.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>with thick tree crowns</strong> 為介系詞片語後位修飾 forested areas。",
        vocabIds: ["y112_v_073", "y112_v_083", "y112_v_081"]
      },
      {
        pNum: 3, sNum: 9,
        en: "Gaps in the treetops resulting from crown shyness may allow trees to increase their exposure to light and enhance photosynthesis.",
        zh: "樹冠羞避所造成的樹頂空隙，或許能讓樹木增加照光的機會並提升光合作用（第 14 題考點：exposure to）。",
        chunks: [{ text: "Gaps in the treetops resulting from crown shyness may allow trees to increase their exposure to light and enhance photosynthesis.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>allow + 受詞 + to + V</strong>：使…能夠做某事。",
        vocabIds: ["y112_v_070", "y112_v_073", "y112_v_084", "y112_v_085"]
      },
      {
        pNum: 3, sNum: 10,
        en: "Additionally, by having branches that do not touch those of their neighbors, trees may be able to limit the spread of leaf-eating insects, and potentially also the transmission of diseases from tree to tree.",
        zh: "此外，透過讓樹枝不與鄰近樹木接觸，樹木或許能限制食葉昆蟲的擴散，也可能減少病害在樹與樹之間的傳播。",
        chunks: [{ text: "Additionally, by having branches that do not touch those of their neighbors, trees may be able to limit the spread of leaf-eating insects, and potentially also the transmission of diseases from tree to tree.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>by + V-ing</strong> 表方式；<strong>those</strong> 指代前面的 branches。",
        vocabIds: ["y112_v_086", "y112_v_087", "y112_v_088"]
      },
      {
        pNum: 3, sNum: 11,
        en: "Despite decades of investigation, there is no consensus on exactly what causes the beautiful and mysterious phenomenon of crown shyness.",
        zh: "儘管經過數十年的研究，對於究竟是什麼造成這美麗又神秘的樹冠羞避現象，目前仍無共識（第 15 題考點：Despite）。",
        chunks: [{ text: "Despite decades of investigation, there is no consensus on exactly what causes the beautiful and mysterious phenomenon of crown shyness.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>Despite + 名詞片語</strong>（儘管）與後方 there is no consensus 形成讓步轉折。",
        vocabIds: ["y112_v_089", "y112_v_090", "y112_v_091", "y112_v_092", "y112_v_093", "y112_v_072", "y112_v_073"]
      }
      ],
      discourseAnalysis: {
        overallStructure: "<strong>「現象描寫與命名（第一段） → 假說提出與推演（第二、三段） → 尚無定論總結（第三段末）」</strong>的科普說明文架構。",
        paragraphsBreakdown: [
          { paraTitle: "第一段：視覺意象與名詞定義", internalLogic: "以拼圖裂縫比喻樹冠空隙，引出 <code>crown shyness</code>。" },
          { paraTitle: "第二至三段：多重解釋與研究現況", internalLogic: "列出防碰撞、爭奪光照資源、防病蟲害等假說，最後以 <code>Despite</code> 點出目前仍無定論。" }
        ]
      }
    },
    {
      id: 'p_cloze2_112',
      sectionId: 'sec03_cloze2',
      title: '二、綜合測驗（第 16 至 20 題）：重力變化與太空人的「查理布朗效應」',
      fullPassageAudio: "Gravity has been at the top of the science agenda since the start of Mars missions. In the earlier days of space travel, scientists tried to overcome the force of gravity so that a rocket could shoot straight on Earth's pull in order to land humans on the moon. Today, they are more interested in how reduced gravity affects the astronauts' physical condition. Our bodies have evolved to exist within Earth's gravity (1 g), not in the weightlessness of space (0 g) or the microgravity of Mars (0.3 g). When on Earth, we have more fluids in our lower body because they are pulled down by Earth's gravity. However, with the absence of gravity in the outer space, our body fluids redistribute, shifting toward the upper body and the head. As a result, the astronauts have swollen, puffy faces, very much resembling that of the round-headed Charlie Brown in the famous comic strip. This Charlie Brown effect will be more severe when the astronauts go on their Mars missions, which will take about three years to complete, much longer than missions to the moon. Moreover, the effect is often accompanied by space motion sickness, headaches, and nausea. Such a syndrome is considered the top health risk for the astronauts, and scientists are still trying to figure out how it may be prevented.",
      paragraphs: [
        { num: 1, text: "Gravity has been at the top of the science agenda since the start of Mars missions. In the earlier days of space travel, scientists tried to overcome the force of gravity so that a rocket could shoot {{16}} Earth's pull in order to land humans on the moon. Today, they are more interested in how reduced gravity affects the astronauts' {{17}} condition." },
        { num: 2, text: "Our bodies have evolved to exist within Earth's gravity (1 g), not in the weightlessness of space (0 g) or the microgravity of Mars (0.3 g). When on Earth, we have more fluids in our lower body because they are pulled down by Earth's gravity. However, with the absence of gravity in the outer space, our body fluids {{18}}, shifting toward the upper body and the head. As a result, the astronauts have swollen, puffy faces, very much resembling that of the round-headed Charlie Brown in the famous comic strip. This 'Charlie Brown effect' will be more {{19}} when the astronauts go on their Mars missions, which will take about three years to complete, much longer than missions to the moon. Moreover, the effect is often {{20}} space motion sickness, headaches, and nausea. Such a syndrome is considered the top health risk for the astronauts, and scientists are still trying to figure out how it may be prevented." }
      ],
      questions: [
        { num: 16, answer: 'D', answerText: 'straight on', contextSnippet: "a rocket could shoot [ 16 ] Earth's pull in order to land humans on the moon.", options: [{ key: 'A', text: 'back to', zh: '回到' }, { key: 'B', text: 'long before', zh: '早在…之前' }, { key: 'C', text: 'transferred from', zh: '從…轉移' }, { key: 'D', text: 'straight on', zh: '直衝向前' }], explanation: "配合克服重力與登月任務，<strong>shoot straight on</strong>（直衝向前）最切合語境，選 <strong>(D)</strong>。" },
        { num: 17, answer: 'A', answerText: 'physical', contextSnippet: "affects the astronauts' [ 17 ] condition.", options: [{ key: 'A', text: 'physical', zh: '身體的、生理的' }, { key: 'B', text: 'perceptual', zh: '知覺的' }, { key: 'C', text: 'mental', zh: '心理的' }, { key: 'D', text: 'external', zh: '外部的' }], explanation: "下文談體液分佈、臉部浮腫與暈動症，皆屬生理／身體狀況，選 <strong>(A) physical</strong>。" },
        { num: 18, answer: 'A', answerText: 'redistribute', contextSnippet: "our body fluids [ 18 ], shifting toward the upper body and the head.", options: [{ key: 'A', text: 'redistribute', zh: '重新分佈' }, { key: 'B', text: 'redistributed', zh: '過去式' }, { key: 'C', text: 'redistributing', zh: '現在分詞' }, { key: 'D', text: 'being redistributed', zh: '被動進行式' }], explanation: "主詞 body fluids 為複數，描述外太空無重力時的常態現象，用現在簡單式主動 <strong>(A) redistribute</strong>。" },
        { num: 19, answer: 'C', answerText: 'severe', contextSnippet: "will be more [ 19 ] when the astronauts go on their Mars missions", options: [{ key: 'A', text: 'contagious', zh: '具傳染性的' }, { key: 'B', text: 'unusual', zh: '不尋常的' }, { key: 'C', text: 'severe', zh: '嚴重的' }, { key: 'D', text: 'aggressive', zh: '侵略性的' }], explanation: "火星任務長達約三年，影響會更「嚴重（<strong>(C) severe</strong>）」。" },
        { num: 20, answer: 'D', answerText: 'accompanied by', contextSnippet: "the effect is often [ 20 ] space motion sickness, headaches, and nausea.", options: [{ key: 'A', text: 'varied with', zh: '隨…變化' }, { key: 'B', text: 'free of', zh: '免於' }, { key: 'C', text: 'brought about', zh: '引起' }, { key: 'D', text: 'accompanied by', zh: '伴隨著' }], explanation: "固定搭配 <strong>be accompanied by</strong> 表示「伴隨著（症狀）」，選 <strong>(D)</strong>。" }
      ],
      sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Gravity has been at the top of the science agenda since the start of Mars missions.",
        zh: "自火星任務展開以來，重力一直名列科學議程的首要之務。",
        chunks: [{ text: "Gravity has been at the top of the science agenda since the start of Mars missions.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>since + 過去事件</strong> 搭配現在完成式 <strong>has been</strong>。",
        vocabIds: ["y112_v_094", "y112_v_095", "y112_v_096", "y112_v_097"]
      },
      {
        pNum: 1, sNum: 2,
        en: "In the earlier days of space travel, scientists tried to overcome the force of gravity so that a rocket could shoot straight on Earth's pull in order to land humans on the moon.",
        zh: "在太空旅行的早期，科學家試圖克服重力，讓火箭能直衝突破地球引力，以便將人類送上月球（第 16 題考點：straight on）。",
        chunks: [{ text: "In the earlier days of space travel, scientists tried to overcome the force of gravity so that a rocket could shoot straight on Earth's pull in order to land humans on the moon.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>so that + 目的子句</strong>（以便、為了）。",
        vocabIds: ["y112_v_098", "y112_v_099", "y112_v_094", "y112_v_100"]
      },
      {
        pNum: 1, sNum: 3,
        en: "Today, they are more interested in how reduced gravity affects the astronauts' physical condition.",
        zh: "如今，他們更有興趣了解減弱的重力如何影響太空人的身體狀況（第 17 題考點：physical）。",
        chunks: [{ text: "Today, they are more interested in how reduced gravity affects the astronauts' physical condition.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>how + 主詞 + 動詞</strong> 引導間接問句作介系詞 in 的受詞。",
        vocabIds: ["y112_v_101", "y112_v_094", "y112_v_102", "y112_v_103"]
      },
      {
        pNum: 2, sNum: 4,
        en: "Our bodies have evolved to exist within Earth's gravity (1 g), not in the weightlessness of space (0 g) or the microgravity of Mars (0.3 g).",
        zh: "我們的身體演化成在地球重力（1 g）下運作，而非太空失重（0 g）或火星微重力（0.3 g）環境。",
        chunks: [{ text: "Our bodies have evolved to exist within Earth's gravity (1 g), not in the weightlessness of space (0 g) or the microgravity of Mars (0.3 g).", role: "完整語意句", type: "c1" }],
        grammar: "<strong>evolve to + V</strong>：演化以適應／存在於…。",
        vocabIds: ["y112_v_104", "y112_v_094", "y112_v_096"]
      },
      {
        pNum: 2, sNum: 5,
        en: "When on Earth, we have more fluids in our lower body because they are pulled down by Earth's gravity.",
        zh: "在地球上時，由於受地球重力向下拉引，我們下半身的體液較多。",
        chunks: [{ text: "When on Earth, we have more fluids in our lower body because they are pulled down by Earth's gravity.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>When [we are] on Earth</strong> 為省略主詞與 be 動詞的時間副詞子句。",
        vocabIds: ["y112_v_105", "y112_v_094"]
      },
      {
        pNum: 2, sNum: 6,
        en: "However, with the absence of gravity in the outer space, our body fluids redistribute, shifting toward the upper body and the head.",
        zh: "然而，在缺乏重力的外太空，我們的體液會重新分佈，轉移向上半身與頭部（第 18 題考點：redistribute）。",
        chunks: [{ text: "However, with the absence of gravity in the outer space, our body fluids redistribute, shifting toward the upper body and the head.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>shifting toward...</strong> 為現在分詞片語說明體液重新分佈的流向。",
        vocabIds: ["y112_v_094", "y112_v_106", "y112_v_105", "y112_v_107"]
      },
      {
        pNum: 2, sNum: 7,
        en: "As a result, the astronauts have swollen, puffy faces, very much resembling that of the round-headed Charlie Brown in the famous comic strip.",
        zh: "因此，太空人的臉會腫脹浮腫，非常像知名漫畫中圓頭查理布朗的模樣。",
        chunks: [{ text: "As a result, the astronauts have swollen, puffy faces, very much resembling that of the round-headed Charlie Brown in the famous comic strip.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>resembling...</strong> 為現在分詞片語作狀語；<strong>that</strong> 指代前文的 face／appearance。",
        vocabIds: ["y112_v_102", "y112_v_108", "y112_v_109"]
      },
      {
        pNum: 2, sNum: 8,
        en: "This 'Charlie Brown effect' will be more severe when the astronauts go on their Mars missions, which will take about three years to complete, much longer than missions to the moon.",
        zh: "當太空人執行火星任務時，這種「查理布朗效應」會更加嚴重；火星任務耗時約三年才能完成，遠比登月任務長得多（第 19 題考點：severe）。",
        chunks: [{ text: "This 'Charlie Brown effect' will be more severe when the astronauts go on their Mars missions, which will take about three years to complete, much longer than missions to the moon.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>much + 比較級 (longer)</strong> 用來加強比較級語氣。",
        vocabIds: ["y112_v_110", "y112_v_102", "y112_v_096", "y112_v_097"]
      },
      {
        pNum: 2, sNum: 9,
        en: "Moreover, the effect is often accompanied by space motion sickness, headaches, and nausea.",
        zh: "此外，這種效應往往伴隨著太空暈動症、頭痛與噁心感（第 20 題考點：accompanied by）。",
        chunks: [{ text: "Moreover, the effect is often accompanied by space motion sickness, headaches, and nausea.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>be accompanied by + N</strong>：伴隨著…發生。",
        vocabIds: ["y112_v_111", "y112_v_112"]
      },
      {
        pNum: 2, sNum: 10,
        en: "Such a syndrome is considered the top health risk for the astronauts, and scientists are still trying to figure out how it may be prevented.",
        zh: "這種症候群被視為太空人首要的健康風險，科學家仍在設法找出如何預防它。",
        chunks: [{ text: "Such a syndrome is considered the top health risk for the astronauts, and scientists are still trying to figure out how it may be prevented.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>figure out + wh-子句</strong>：弄清楚、想出辦法。",
        vocabIds: ["y112_v_113", "y112_v_114", "y112_v_102", "y112_v_098", "y112_v_115"]
      }
      ],
      discourseAnalysis: {
        overallStructure: "<strong>「太空任務重心轉移（第一段） → 體液重新分佈與健康風險（第二段）」</strong>的科普說明文。",
        paragraphsBreakdown: [
          { paraTitle: "第一段：從登月到火星任務的重力焦點", internalLogic: "對比過去登月與現在關注減弱重力對太空人身體的影響。" },
          { paraTitle: "第二段：查理布朗效應與預防研究", internalLogic: "解釋失重使體液上移導致臉部浮腫，並點出長期任務的風險。" }
        ]
      }
    },
    {
      id: 'p_banked_112',
      sectionId: 'sec04_banked',
      isDelayedReveal: true,
      title: '三、文意選填（第 21 至 30 題）：水分補充、電解質與飲水時機',
      sharedOptions: [
        { key: 'A', text: 'absorption', pos: 'n.', zh: '吸收' },
        { key: 'B', text: 'active', pos: 'adj.', zh: '活躍的、勞動的' },
        { key: 'C', text: 'alert', pos: 'v./adj.', zh: '提醒、喚醒；警覺的' },
        { key: 'D', text: 'combat', pos: 'v./n.', zh: '對抗、因應' },
        { key: 'E', text: 'option', pos: 'n.', zh: '選擇' },
        { key: 'F', text: 'effective', pos: 'adj.', zh: '有效的' },
        { key: 'G', text: 'even', pos: 'adv.', zh: '甚至' },
        { key: 'H', text: 'status', pos: 'n.', zh: '狀態' },
        { key: 'I', text: 'pass through', pos: 'phr. v.', zh: '流經、通過' },
        { key: 'J', text: 'reach for', pos: 'phr. v.', zh: '伸手去拿、隨手取用' }
      ],
      fullPassageAudio: "Water makes up more than half of our body weight. To sustain this amount of fluid in our bodies, plain water is considered our best choice, for it contains no sugar and no calories. Yet, is water always the healthiest drink we can reach for? Well, it depends on who and where we are, and what we're doing. Obviously, a physically active person with an outdoor job under the sun will need to drink more fluid than a desk-bound person who lives and works in an air-conditioned place. But there's more to it than that. When a person sweats, he loses water and salt, so he needs to replace both. Replacing lost fluid with just plain water means the body has too much water and not enough salt. To balance things out, the body will get rid of water by producing urine. For this reason, milk can actually be more effective than drinking water. Milk naturally contains salt and lactose, a sugar which the human body needs in small amounts to help stimulate water absorption. Coconut water, which contains salt and carbohydrates, is also more functional than water at restoring and maintaining a normal fluid status after exercise. For the average person, however, water remains a very good option for keeping hydrated if you know how to drink it. The secret is: Never wait until the body is telling you you're thirsty, since there must already have been significant changes in your body for it to eventually alert your consciousness. At that point, it might be well past the best moment to take in fluid. Also, drinking a lot of liquid in one go can cause more water to pass through the body quickly and come out as urine. To combat this, you need to drink water throughout the day to maintain your hydration levels.",
      paragraphs: [
        { num: 1, text: "Water makes up more than half of our body weight. To sustain this amount of fluid in our bodies, plain water is considered our best choice, for it contains no sugar and no calories. Yet, is water always the healthiest drink we can {{21}}? Well, it depends on who and where we are, and what we're doing." },
        { num: 2, text: "Obviously, a physically {{22}} person with an outdoor job under the sun will need to drink more fluid than a desk-bound person who lives and works in an air-conditioned place. But there's more to it than that. When a person sweats, he loses water and salt, so he needs to replace both. Replacing lost fluid with just plain water means the body has too much water and not enough salt. To balance things out, the body will get rid of water by producing urine. For this reason, milk can actually be more {{23}} than drinking water. Milk naturally contains salt and lactose, a sugar which the human body needs in small amounts to help stimulate water {{24}}. Coconut water, which contains salt and carbohydrates, is also more functional than water at restoring and maintaining a normal fluid {{25}} after exercise." },
        { num: 3, text: "For the average person, however, water remains a very good {{26}} for keeping hydrated if you know how to drink it. The secret is: Never wait until the body is telling you you're thirsty, since there must already have been significant changes in your body for it to eventually {{27}} your consciousness. At that point, it might be well past the best moment to take in fluid. Also, drinking a lot of liquid in one go can cause more water to {{28}} the body quickly and come out {{29}} urine. To {{30}} this, you need to drink water throughout the day to maintain your hydration levels." }
      ],
      questions: [
        { num: 21, answer: 'J', answerText: 'reach for', contextSnippet: "the healthiest drink we can [ 21 ]?", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "喝飲料時「伸手拿取」用 <strong>(J) reach for</strong>。" },
        { num: 22, answer: 'B', answerText: 'active', contextSnippet: "a physically [ 22 ] person with an outdoor job", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的、活動量大的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "副詞 physically 修飾形容詞 <strong>(B) active</strong>，對照後文久坐辦公族。" },
        { num: 23, answer: 'F', answerText: 'effective', contextSnippet: "milk can actually be more [ 23 ] than drinking water.", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "含鹽與乳糖有助留住水分，故較 <strong>(F) effective</strong>（有效）。" },
        { num: 24, answer: 'A', answerText: 'absorption', contextSnippet: "stimulate water [ 24 ].", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "<strong>water absorption</strong> 意為「水分吸收」，選 <strong>(A)</strong>。" },
        { num: 25, answer: 'H', answerText: 'status', contextSnippet: "normal fluid [ 25 ] after exercise.", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "<strong>fluid status</strong> 指「體液狀態」，選 <strong>(H)</strong>。" },
        { num: 26, answer: 'E', answerText: 'option', contextSnippet: "remains a very good [ 26 ] for keeping hydrated", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "呼應第一段 best choice，此處用 <strong>(E) option</strong>（選擇）。" },
        { num: 27, answer: 'C', answerText: 'alert', contextSnippet: "for it to eventually [ 27 ] your consciousness.", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒、喚醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "身體發出訊號「提醒／喚醒」意識，選 <strong>(C) alert</strong>。" },
        { num: 28, answer: 'I', answerText: 'pass through', contextSnippet: "cause more water to [ 28 ] the body quickly", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "一次灌太多水會快速「流經（<strong>(I) pass through</strong>）」身體排出。" },
        { num: 29, answer: 'G', answerText: 'even', contextSnippet: "and come out [ 29 ] urine.", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至（依題目選項 G）' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "依大考中心 112 學測參考答案，第 29 題為 <strong>(G)</strong>。" },
        { num: 30, answer: 'D', answerText: 'combat', contextSnippet: "To [ 30 ] this, you need to drink water throughout the day", options: [{ key: 'A', text: 'absorption', zh: '吸收' }, { key: 'B', text: 'active', zh: '活躍的' }, { key: 'C', text: 'alert', zh: '提醒' }, { key: 'D', text: 'combat', zh: '對抗、因應' }, { key: 'E', text: 'option', zh: '選擇' }, { key: 'F', text: 'effective', zh: '有效的' }, { key: 'G', text: 'even', zh: '甚至' }, { key: 'H', text: 'status', zh: '狀態' }, { key: 'I', text: 'pass through', zh: '流經' }, { key: 'J', text: 'reach for', zh: '伸手去拿' }], explanation: "為了「因應／對抗（<strong>(D) combat</strong>）」這種快速流失的情況，應分次喝水。" }
      ],
      sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Water makes up more than half of our body weight. To sustain this amount of fluid in our bodies, plain water is considered our best choice, for it contains no sugar and no calories.",
        zh: "水占了我們體重一半以上。為了維持體內這份液體量，白開水被視為最佳選擇，因為它不含糖分也沒有熱量。",
        chunks: [{ text: "Water makes up more than half of our body weight. To sustain this amount of fluid in our bodies, plain water is considered our best choice, for it contains no sugar and no calories.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>make up</strong>：組成、占（比例）；<strong>for</strong> 在此作對等連接詞表原因。",
        vocabIds: ["y112_v_116", "y112_v_117", "y112_v_118"]
      },
      {
        pNum: 1, sNum: 2,
        en: "Yet, is water always the healthiest drink we can reach for? Well, it depends on who and where we are, and what we're doing.",
        zh: "然而，白開水永遠是我們能隨手拿來喝的最健康飲品嗎？嗯，這取決於我們是誰、身在何處，以及正在做什麼。",
        chunks: [{ text: "Yet, is water always the healthiest drink we can reach for? Well, it depends on who and where we are, and what we're doing.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>depend on + 疑問詞子句</strong>：視…而定。",
        vocabIds: []
      },
      {
        pNum: 2, sNum: 3,
        en: "Obviously, a physically active person with an outdoor job under the sun will need to drink more fluid than a desk-bound person who lives and works in an air-conditioned place.",
        zh: "顯然地，在烈日下從事戶外工作的體力勞動者，會比整天坐在冷氣房辦公的人需要攝取更多水分。",
        chunks: [{ text: "Obviously, a physically active person with an outdoor job under the sun will need to drink more fluid than a desk-bound person who lives and works in an air-conditioned place.", role: "完整語意句", type: "c1" }],
        grammar: "比較級結構 <strong>need to drink more fluid than...</strong>。",
        vocabIds: ["y112_v_119", "y112_v_120", "y112_v_117", "y112_v_121"]
      },
      {
        pNum: 2, sNum: 4,
        en: "But there's more to it than that. When a person sweats, he loses water and salt, so he needs to replace both. Replacing lost fluid with just plain water means the body has too much water and not enough salt.",
        zh: "但事情不只如此。人流汗時會流失水分與鹽分，因此需要兩者都補充。單純只用白開水補充流失的液體，意味著體內水分過多而鹽分不足。",
        chunks: [{ text: "But there's more to it than that. When a person sweats, he loses water and salt, so he needs to replace both. Replacing lost fluid with just plain water means the body has too much water and not enough salt.", role: "完整語意句", type: "c1" }],
        grammar: "動名詞片語 <strong>Replacing lost fluid...</strong> 當單數主詞，後接單數動詞 means。",
        vocabIds: ["y112_v_122", "y112_v_123", "y112_v_117"]
      },
      {
        pNum: 2, sNum: 5,
        en: "To balance things out, the body will get rid of water by producing urine. For this reason, milk can actually be more effective than drinking water.",
        zh: "為了讓體內平衡，身體會透過製造尿液來排出水分。基於這個原因，牛奶其實比喝水更有效。",
        chunks: [{ text: "To balance things out, the body will get rid of water by producing urine. For this reason, milk can actually be more effective than drinking water.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>get rid of</strong>：排除、擺脫；<strong>by + V-ing</strong> 表方式。",
        vocabIds: ["y112_v_124"]
      },
      {
        pNum: 2, sNum: 6,
        en: "Milk naturally contains salt and lactose, a sugar which the human body needs in small amounts to help stimulate water absorption. Coconut water, which contains salt and carbohydrates, is also more functional than water at restoring and maintaining a normal fluid status after exercise.",
        zh: "牛奶天然含有鹽分與乳糖，人體需要少量乳糖來幫助促進水分吸收。含有鹽分與碳水化合物的椰子水，在運動後恢復並維持正常體液狀態方面，也比白開水更具機能性。",
        chunks: [{ text: "Milk naturally contains salt and lactose, a sugar which the human body needs in small amounts to help stimulate water absorption. Coconut water, which contains salt and carbohydrates, is also more functional than water at restoring and maintaining a normal fluid status after exercise.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>be + 形容詞 + at + V-ing</strong>：在…方面表現如何。",
        vocabIds: ["y112_v_125", "y112_v_126", "y112_v_127", "y112_v_128", "y112_v_129", "y112_v_117", "y112_v_130"]
      },
      {
        pNum: 3, sNum: 7,
        en: "For the average person, however, water remains a very good option for keeping hydrated if you know how to drink it.",
        zh: "然而，對一般人而言，如果你懂得怎麼喝水，水依然是維持體內水分充足非常好的選擇。",
        chunks: [{ text: "For the average person, however, water remains a very good option for keeping hydrated if you know how to drink it.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>keep + 受詞 + 形容詞 (hydrated)</strong>：保持水分充足。",
        vocabIds: ["y112_v_131", "y112_v_132"]
      },
      {
        pNum: 3, sNum: 8,
        en: "The secret is: Never wait until the body is telling you you're thirsty, since there must already have been significant changes in your body for it to eventually alert your consciousness. At that point, it might be well past the best moment to take in fluid.",
        zh: "秘訣在於：千萬別等到身體告訴你口渴了才喝水，因為身體必定已經出現顯著變化，才會最終喚醒你的意識。到了那個時候，可能早已錯過補充水分的最佳時機。",
        chunks: [{ text: "The secret is: Never wait until the body is telling you you're thirsty, since there must already have been significant changes in your body for it to eventually alert your consciousness. At that point, it might be well past the best moment to take in fluid.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>must have + p.p.</strong> 表對過去已發生情況的強烈推測。",
        vocabIds: ["y112_v_133", "y112_v_134", "y112_v_135", "y112_v_117"]
      },
      {
        pNum: 3, sNum: 9,
        en: "Also, drinking a lot of liquid in one go can cause more water to pass through the body quickly and come out as urine. To combat this, you need to drink water throughout the day to maintain your hydration levels.",
        zh: "此外，一口氣喝下大量液體，可能導致更多水分快速流經身體並以尿液形式排出。為了因應這點，你需要全天分次喝水以維持保水度。",
        chunks: [{ text: "Also, drinking a lot of liquid in one go can cause more water to pass through the body quickly and come out as urine. To combat this, you need to drink water throughout the day to maintain your hydration levels.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>cause + 受詞 + to + V</strong>：導致某物發生某動作；<strong>throughout the day</strong>：一整天。",
        vocabIds: ["y112_v_136"]
      }
      ],
      discourseAnalysis: {
        overallStructure: "<strong>「水分重要性與提問（第一段） → 流汗與電解質補充（第二段） → 科學喝水秘訣（第三段）」</strong>的營養健康說明文。",
        paragraphsBreakdown: [
          { paraTitle: "第一段：總說與提問", internalLogic: "提出白開水雖好，但需視情境調整。" },
          { paraTitle: "第二段：流汗與含鈉／糖飲品", internalLogic: "說明流汗流失水分與鹽分，牛奶與椰子水的補充作用。" },
          { paraTitle: "第三段：正確飲水習慣", internalLogic: "提醒不要等口渴才喝，並採少量多次補水。" }
        ]
      }
    },
    {
      id: 'p_discourse_112',
      sectionId: 'sec05_discourse',
      isDelayedReveal: true,
      isSentenceOptions: true,
      title: '四、篇章結構（第 31 至 34 題）：感官交融的「聯覺（Synesthesia）」現象',
      sharedOptions: [
        { key: 'A', text: 'This consistency serves as a proof that synesthesia is real.', zh: '這種一致性證明了聯覺是真實存在的。' },
        { key: 'B', text: "Meanwhile, environmental influences seem to shape a person's synesthesia.", zh: "同時，環境影響似乎也會形塑一個人的聯覺。" },
        { key: 'C', text: 'People with synesthesia used to be accused of making their experiences up.', zh: '聯覺者過去常被指控是在捏造自己的經驗。' },
        { key: 'D', text: 'Some studies even show that people may all be synesthetic to some degree.', zh: '部分研究甚至顯示，人們在某種程度上可能都具備聯覺。' }
      ],
      fullPassageAudio: "Have you ever thought of coloring the names of the days of the week? When you listen to someone speaking, do you see a rainbow of colors? Or perhaps Mozart's music tastes like an apple pie to you? If so, it is very likely that you have synesthesia. Synesthesia is a condition in which people's senses intermix. In some cases, people with synesthesia may experience colors when they hear, read, or even think of letters and numbers. In others, words can trigger a real sensation of taste on their tongue. People with synesthesia used to be accused of making their experiences up. In the early 1990s, however, scientists noticed that synesthetic colors do not change over time. When asked what color is evoked by a letter or number, synesthetic people would persistently give the same answer even if tested months or years apart. This consistency serves as a proof that synesthesia is real. The most compelling support, however, comes from brain scans, which show that color processing areas in the brain light up when these people listen to certain words. Is synesthesia genetically inherited or acquired after birth? Scientists agree that synesthesia has a genetic basis, because it frequently runs in families. But an actual synesthesia gene or genes has not been identified yet. Meanwhile, environmental influences seem to shape a person's synesthesia. For example, the flavors people with taste-word synesthesia experience are usually childhood flavors, such as chocolate or strawberries. Also, people with color-music synesthesia more often than not have had early musical training. Once thought to be extremely rare, synesthesia is now found to affect about one to four percent of the population. Some studies even show that people may all be synesthetic to some degree. As is often observed, most of us tend to associate lower notes with darker colors and higher notes with brighter colors. Researchers further point out that in most people synesthesia is active only during the first months of their infancy, while this ability remains forever in certain individuals.",
      paragraphs: [
        { num: 1, text: "Have you ever thought of 'coloring' the names of the days of the week? When you listen to someone speaking, do you see a rainbow of colors? Or perhaps Mozart's music tastes like an apple pie to you? If so, it is very likely that you have synesthesia." },
        { num: 2, text: "Synesthesia is a condition in which people's senses intermix. In some cases, people with synesthesia may experience colors when they hear, read, or even think of letters and numbers. In others, words can trigger a real sensation of taste on their tongue." },
        { num: 3, text: "{{31}} In the early 1990s, however, scientists noticed that synesthetic colors do not change over time. When asked what color is evoked by a letter or number, synesthetic people would persistently give the same answer even if tested months or years apart. {{32}} The most compelling support, however, comes from brain scans, which show that color processing areas in the brain light up when these people listen to certain words." },
        { num: 4, text: "Is synesthesia genetically inherited or acquired after birth? Scientists agree that synesthesia has a genetic basis, because it frequently runs in families. But an actual synesthesia gene (or genes) has not been identified yet. {{33}} For example, the flavors people with taste-word synesthesia experience are usually childhood flavors, such as chocolate or strawberries. Also, people with color-music synesthesia more often than not have had early musical training." },
        { num: 5, text: "Once thought to be extremely rare, synesthesia is now found to affect about one to four percent of the population. {{34}} As is often observed, most of us tend to associate lower notes with darker colors and higher notes with brighter colors. Researchers further point out that in most people synesthesia is active only during the first months of their infancy, while this ability remains forever in certain individuals." }
      ],
      questions: [
        { num: 31, answer: 'C', answerText: '(C) People with synesthesia used to be accused of making their experiences up.', contextSnippet: "[ 31 ] In the early 1990s, however, scientists noticed that synesthetic colors do not change over time.", options: [{ key: 'A', text: "This consistency serves as a proof that synesthesia is real.", zh: "這種一致性證明了聯覺是真實存在的。" }, { key: 'B', text: "Meanwhile, environmental influences seem to shape a person's synesthesia.", zh: "同時，環境影響似乎也會形塑一個人的聯覺。" }, { key: 'C', text: "People with synesthesia used to be accused of making their experiences up.", zh: "聯覺者過去常被指控是在捏造自己的經驗。" }, { key: 'D', text: "Some studies even show that people may all be synesthetic to some degree.", zh: "部分研究甚至顯示，人們在某種程度上可能都具備聯覺。" }], explanation: "後句以 <strong>In the early 1990s, however</strong> 轉折，對應過去曾被懷疑「捏造經驗（<strong>(C)</strong>）」的說法。" },
        { num: 32, answer: 'A', answerText: '(A) This consistency serves as a proof that synesthesia is real.', contextSnippet: "persistently give the same answer even if tested months or years apart. [ 32 ]", options: [{ key: 'A', text: "This consistency serves as a proof that synesthesia is real.", zh: "這種一致性證明了聯覺是真實存在的。" }, { key: 'B', text: "Meanwhile, environmental influences seem to shape a person's synesthesia.", zh: "同時，環境影響似乎也會形塑一個人的聯覺。" }, { key: 'C', text: "People with synesthesia used to be accused of making their experiences up.", zh: "聯覺者過去常被指控是在捏造自己的經驗。" }, { key: 'D', text: "Some studies even show that people may all be synesthetic to some degree.", zh: "部分研究甚至顯示，人們在某種程度上可能都具備聯覺。" }], explanation: "前句描述相隔數月或數年仍給出相同答案的「一致性（consistency）」，<strong>(A)</strong> 順理成章承接並引出下句更強的腦部掃描證據。" },
        { num: 33, answer: 'B', answerText: "(B) Meanwhile, environmental influences seem to shape a person's synesthesia.", contextSnippet: "But an actual synesthesia gene (or genes) has not been identified yet. [ 33 ] For example...", options: [{ key: 'A', text: "This consistency serves as a proof that synesthesia is real.", zh: "這種一致性證明了聯覺是真實存在的。" }, { key: 'B', text: "Meanwhile, environmental influences seem to shape a person's synesthesia.", zh: "同時，環境影響似乎也會形塑一個人的聯覺。" }, { key: 'C', text: "People with synesthesia used to be accused of making their experiences up.", zh: "聯覺者過去常被指控是在捏造自己的經驗。" }, { key: 'D', text: "Some studies even show that people may all be synesthetic to some degree.", zh: "部分研究甚至顯示，人們在某種程度上可能都具備聯覺。" }], explanation: "前段討論遺傳因素，<strong>(B)</strong> 以 <strong>Meanwhile</strong> 轉向環境因素，後文緊接童年味道與音樂訓練等例子。" },
        { num: 34, answer: 'D', answerText: '(D) Some studies even show that people may all be synesthetic to some degree.', contextSnippet: "affect about one to four percent of the population. [ 34 ] As is often observed...", options: [{ key: 'A', text: "This consistency serves as a proof that synesthesia is real.", zh: "這種一致性證明了聯覺是真實存在的。" }, { key: 'B', text: "Meanwhile, environmental influences seem to shape a person's synesthesia.", zh: "同時，環境影響似乎也會形塑一個人的聯覺。" }, { key: 'C', text: "People with synesthesia used to be accused of making their experiences up.", zh: "聯覺者過去常被指控是在捏造自己的經驗。" }, { key: 'D', text: "Some studies even show that people may all be synesthetic to some degree.", zh: "部分研究甚至顯示，人們在某種程度上可能都具備聯覺。" }], explanation: "<strong>(D)</strong> 指出一般人某種程度上也可能有聯覺，與後句「我們大多數人將高低音與深淺色聯想在一起」緊密呼應。" }
      ],
      sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Have you ever thought of 'coloring' the names of the days of the week? When you listen to someone speaking, do you see a rainbow of colors? Or perhaps Mozart's music tastes like an apple pie to you? If so, it is very likely that you have synesthesia.",
        zh: "你是否曾想過幫一週各天的名稱「上色」？當你聽人說話時，是否會看到一道彩虹般的色彩？或者莫札特的音樂對你來說嚐起來像蘋果派？如果是這樣，你很可能擁有「聯覺（synesthesia）」。",
        chunks: [{ text: "Have you ever thought of 'coloring' the names of the days of the week? When you listen to someone speaking, do you see a rainbow of colors? Or perhaps Mozart's music tastes like an apple pie to you? If so, it is very likely that you have synesthesia.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>If so</strong> 為簡略條件句（= If you experience such things）。",
        vocabIds: []
      },
      {
        pNum: 2, sNum: 2,
        en: "Synesthesia is a condition in which people's senses intermix. In some cases, people with synesthesia may experience colors when they hear, read, or even think of letters and numbers. In others, words can trigger a real sensation of taste on their tongue.",
        zh: "聯覺是一種人們的感官相互交融的現象。在某些情況下，聯覺者在聽見、閱讀甚至想到字母與數字時會感受到色彩；在另一些情況下，詞彙會在他們的舌尖觸發真實的味覺。",
        chunks: [{ text: "Synesthesia is a condition in which people's senses intermix. In some cases, people with synesthesia may experience colors when they hear, read, or even think of letters and numbers. In others, words can trigger a real sensation of taste on their tongue.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>In some cases..., In others...</strong> 用來對比不同感官交融的表現。",
        vocabIds: ["y112_v_137", "y112_v_138"]
      },
      {
        pNum: 3, sNum: 3,
        en: "In the early 1990s, however, scientists noticed that synesthetic colors do not change over time. When asked what color is evoked by a letter or number, synesthetic people would persistently give the same answer even if tested months or years apart. This consistency serves as a proof that synesthesia is real.",
        zh: "然而，在 1990 年代初期，科學家注意到聯覺色彩不會隨時間改變。當被問到某個字母或數字喚起什麼顏色時，即使間隔數月或數年再測，聯覺者仍會持續給出相同答案。這種一致性證明了聯覺是真實存在的。",
        chunks: [{ text: "In the early 1990s, however, scientists noticed that synesthetic colors do not change over time. When asked what color is evoked by a letter or number, synesthetic people would persistently give the same answer even if tested months or years apart. This consistency serves as a proof that synesthesia is real.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>When [they are] asked...</strong> 與 <strong>even if [they are] tested...</strong> 皆為省略主詞與 be 動詞的分詞子句。",
        vocabIds: ["y112_v_139", "y112_v_140", "y112_v_141", "y112_v_142", "y112_v_143"]
      },
      {
        pNum: 3, sNum: 4,
        en: "The most compelling support, however, comes from brain scans, which show that color processing areas in the brain light up when these people listen to certain words.",
        zh: "然而，最有力的佐證來自腦部掃描，掃描結果顯示這些人在聆聽特定詞彙時，大腦中負責處理色彩的區域會亮起。",
        chunks: [{ text: "The most compelling support, however, comes from brain scans, which show that color processing areas in the brain light up when these people listen to certain words.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>which</strong> 引導非限定關係子句修飾 brain scans。",
        vocabIds: ["y112_v_144", "y112_v_145", "y112_v_146"]
      },
      {
        pNum: 4, sNum: 5,
        en: "Is synesthesia genetically inherited or acquired after birth? Scientists agree that synesthesia has a genetic basis, because it frequently runs in families. But an actual synesthesia gene (or genes) has not been identified yet.",
        zh: "聯覺是先天遺傳還是後天習得的？科學家認同聯覺具有遺傳基礎，因為它常在家族中出現。但真正的聯覺基因至今尚未被找出。",
        chunks: [{ text: "Is synesthesia genetically inherited or acquired after birth? Scientists agree that synesthesia has a genetic basis, because it frequently runs in families. But an actual synesthesia gene (or genes) has not been identified yet.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>run in families</strong>：在家族中流傳／具家族遺傳性。",
        vocabIds: ["y112_v_147", "y112_v_148", "y112_v_139", "y112_v_149", "y112_v_150", "y112_v_151", "y112_v_152"]
      },
      {
        pNum: 4, sNum: 6,
        en: "Meanwhile, environmental influences seem to shape a person's synesthesia. For example, the flavors people with taste-word synesthesia experience are usually childhood flavors, such as chocolate or strawberries. Also, people with color-music synesthesia more often than not have had early musical training.",
        zh: "同時，環境影響似乎也會形塑一個人的聯覺。舉例來說，味覺—詞彙聯覺者體驗到的味道通常是童年的味道，如巧克力或草莓；此外，色彩—音樂聯覺者往往從小就受過音樂訓練。",
        chunks: [{ text: "Meanwhile, environmental influences seem to shape a person's synesthesia. For example, the flavors people with taste-word synesthesia experience are usually childhood flavors, such as chocolate or strawberries. Also, people with color-music synesthesia more often than not have had early musical training.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>more often than not</strong>：往往、通常、多半。",
        vocabIds: ["y112_v_153", "y112_v_154"]
      },
      {
        pNum: 5, sNum: 7,
        en: "Once thought to be extremely rare, synesthesia is now found to affect about one to four percent of the population. Some studies even show that people may all be synesthetic to some degree.",
        zh: "聯覺過去被認為極為罕見，如今研究發現約有 1% 至 4% 的人口受其影響。部分研究甚至顯示，人們在某種程度上可能都具備聯覺特質。",
        chunks: [{ text: "Once thought to be extremely rare, synesthesia is now found to affect about one to four percent of the population. Some studies even show that people may all be synesthetic to some degree.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>Once [it was] thought to be...</strong> 為分詞構句表過去普遍認知。",
        vocabIds: ["y112_v_155", "y112_v_156"]
      },
      {
        pNum: 5, sNum: 8,
        en: "As is often observed, most of us tend to associate lower notes with darker colors and higher notes with brighter colors. Researchers further point out that in most people synesthesia is active only during the first months of their infancy, while this ability remains forever in certain individuals.",
        zh: "正如常見的現象，我們大多數人傾向將低音與較深的顏色聯想在一起，將高音與較亮的顏色聯想在一起。研究人員進一步指出，大多數人的聯覺只在嬰兒期最初幾個月活躍，而少數人則會終身保有這種能力。",
        chunks: [{ text: "As is often observed, most of us tend to associate lower notes with darker colors and higher notes with brighter colors. Researchers further point out that in most people synesthesia is active only during the first months of their infancy, while this ability remains forever in certain individuals.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>associate A with B</strong>：將 A 與 B 聯想在一起。",
        vocabIds: ["y112_v_157", "y112_v_158", "y112_v_159", "y112_v_160", "y112_v_161", "y112_v_162"]
      }
      ],
      discourseAnalysis: {
        overallStructure: "<strong>「生活提問導入（第一段） → 聯覺定義（第二段） → 科學證據（第三段） → 遺傳與環境因素（第四段） → 普遍性與嬰兒期發展（第五段）」</strong>的科普說明文。",
        paragraphsBreakdown: [
          { paraTitle: "第三段：科學實證（31 C → 32 A）", internalLogic: "從過去被質疑造假，到跨年度測試一致性，再到腦部掃描證據。" },
          { paraTitle: "第四至五段：成因與普遍性（33 B → 34 D）", internalLogic: "由遺傳轉向環境影響，再延伸至一般人對音色聯想的普遍現象。" }
        ]
      }
    },
    {
      id: 'p_reading1_112',
      sectionId: 'sec06_reading1',
      isReadingComp: true,
      title: '五、閱讀測驗（第 35 至 38 題）：呼拉圈（Hula Hoop）的歷史演變與多元用途',
      fullPassageAudio: "When did people first experience the joy of the hula hoop? Although the term did not emerge until the 18th century, toy hoops twirled around the waist, limbs, or neck can be traced back to ancient times. As early as 1000 BC, Egyptian children played with hoop toys of dried grapevine. They threw, jumped, and slung them around their bodies as we do today. They also struck them with sticks to roll them down the road. Hoop rolling was also popular in ancient Greece. Their hoops, often made of metal, were not merely toys for Greek children but served as exercise devices as well. In the 14th century, hoops were popular as a form of recreation in Great Britain. The craze for hoops even resulted in dislocated backs and heart attacks, according to medical records. The term hula, however, did not enter the English language until the 1700s, when British sailors first witnessed hula dancing in the Hawaiian Islands. Though no hoops were used, the movements of the ritual dances looked very similar to those in hooping. Thus hula and hoop came together, resulting in the term hula hooping. Hoops spun their way through the cultures of pre-colonial America as well. Often considered as representing the circle of life, hoops featured prominently in the ritual dances of Native Americans. Dancers used small reed hoops as symbolic representations of animals such as eagles or snakes. With very rapid movements, they used the hoops to construct the symbolic forms around their bodies. The hula hoop gained international popularity in the late 1950s, when a plastic version was successfully marketed by California's Wham-O toy company. Twenty-five million plastic hoops were sold in less than four months. The hula hoop fad is still going strong today.",
      paragraphs: [
        { num: 1, text: "When did people first experience the joy of the hula hoop? Although the term did not emerge until the 18th century, toy hoops twirled around the waist, limbs, or neck can be traced back to ancient times. As early as 1000 BC, Egyptian children played with hoop toys of dried grapevine. They threw, jumped, and slung them around their bodies as we do today. They also struck them with sticks to roll them down the road. Hoop rolling was also popular in ancient Greece. Their hoops, often made of metal, were not merely toys for Greek children but served as exercise devices as well." },
        { num: 2, text: "In the 14th century, hoops were popular as a form of recreation in Great Britain. The craze for hoops even resulted in dislocated backs and heart attacks, according to medical records. The term 'hula,' however, did not enter the English language until the 1700s, when British sailors first witnessed hula dancing in the Hawaiian Islands. Though no hoops were used, the movements of the ritual dances looked very similar to those in hooping. Thus 'hula' and 'hoop' came together, resulting in the term 'hula hooping.'" },
        { num: 3, text: "Hoops spun their way through the cultures of pre-colonial America as well. Often considered as representing the circle of life, hoops featured prominently in the ritual dances of Native Americans. Dancers used small reed hoops as symbolic representations of animals such as eagles or snakes. With very rapid movements, they used the hoops to construct the symbolic forms around their bodies." },
        { num: 4, text: "The hula hoop gained international popularity in the late 1950s, when a plastic version was successfully marketed by California's Wham-O toy company. Twenty-five million plastic hoops were sold in less than four months. The hula hoop 'fad' is still going strong today." }
      ],
      questions: [
        { num: 35, answer: 'A', answerText: '(A)', stem: "What question does the passage answer?", stemZh: "這篇文章回答了下列哪一個問題？", options: [{ key: 'A', text: "How was the word 'hula-hooping' derived?", zh: "「hula-hooping」這個詞是如何演變而來的？" }, { key: 'B', text: "Why did Wham-O start making hula hoops?", zh: "Wham-O 為何開始製造呼拉圈？" }, { key: 'C', text: "Where did Hawaiian hula dancing come from?", zh: "夏威夷呼拉舞源自何處？" }, { key: 'D', text: "What was the favorite toy of ancient Egyptian kids?", zh: "古埃及孩童最喜歡的玩具是什麼？" }], explanation: "第二段清楚說明 hula 舞蹈動作與玩圈圈相似，進而結合成 hula hooping 一詞，故選 <strong>(A)</strong>。" },
        { num: 36, answer: 'C', answerText: '(C)', stem: "Which of the following statements is true about use of the hoop in history?", stemZh: "關於歷史上對圈圈的使用，下列哪一項敘述是正確的？", options: [{ key: 'A', text: "The British used it for medical purposes.", zh: "英國人將它用於醫療目的。" }, { key: 'B', text: "Native Americans used it to train animals.", zh: "美洲原住民用它來訓練動物。" }, { key: 'C', text: "Ancient Greeks used it as a tool for workout.", zh: "古希臘人將它作為健身運動器材。" }, { key: 'D', text: "Hawaiian dancers used it to represent the circle of life.", zh: "夏威夷舞者用它來代表生命之環。" }], explanation: "第一段末句明確指出古希臘金屬圈「served as exercise devices as well」，故選 <strong>(C)</strong>。" },
        { num: 37, answer: 'D', answerText: '(D)', stem: "Which of the following is NOT mentioned as a way of enjoying hula hoop fun?", stemZh: "下列哪一項並未被提及為享受呼拉圈樂趣的方式？", options: [{ key: 'A', text: "Striking.", zh: "敲打（用棍子敲打滾動）。" }, { key: 'B', text: "Twirling.", zh: "旋轉、繞轉。" }, { key: 'C', text: "Spinning.", zh: "轉動。" }, { key: 'D', text: "Kicking.", zh: "踢。" }], explanation: "文章提及 twirled、struck、spun，未提及 <strong>(D) Kicking</strong>（踢）。" },
        { num: 38, answer: 'B', answerText: '(B)', stem: "According to the passage, what materials have been used for making hoops?", stemZh: "根據文章，曾被用來製作圈圈的材料有哪些？", options: [{ key: 'A', text: "reed, grapevine, bamboo, plastic", zh: "含 bamboo（文中未提）" }, { key: 'B', text: "reed, grapevine, plastic, metal", zh: "蘆葦、葡萄藤、塑膠、金屬（皆見於原文）" }, { key: 'C', text: "reed, bamboo, plastic, animal skin", zh: "含 bamboo 與 animal skin" }, { key: 'D', text: "grapevine, plastic, metal, animal skin", zh: "含 animal skin" }], explanation: "原文出現 dried grapevine、metal、reed、plastic，故選 <strong>(B)</strong>。" }
      ],
      sentences: [
      {
        pNum: 1, sNum: 1,
        en: "When did people first experience the joy of the hula hoop? Although the term did not emerge until the 18th century, toy hoops twirled around the waist, limbs, or neck can be traced back to ancient times.",
        zh: "人們首次體驗呼拉圈的樂趣是在什麼時候？雖然這個詞彙直到 18 世紀才出現，但圍繞腰部、四肢或頸部旋轉的玩具圈可追溯至遠古時代。",
        chunks: [{ text: "When did people first experience the joy of the hula hoop? Although the term did not emerge until the 18th century, toy hoops twirled around the waist, limbs, or neck can be traced back to ancient times.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>not... until...</strong>：直到…才…；<strong>twirled around...</strong> 為過去分詞片語後位修飾 hoops。",
        vocabIds: ["y112_v_163", "y112_v_164", "y112_v_165"]
      },
      {
        pNum: 1, sNum: 2,
        en: "As early as 1000 BC, Egyptian children played with hoop toys of dried grapevine. They threw, jumped, and slung them around their bodies as we do today. They also struck them with sticks to roll them down the road.",
        zh: "早在西元前 1000 年，埃及孩童就會玩用乾燥葡萄藤製成的圈狀玩具。他們像我們今天一樣投擲、跳躍並甩動圈子繞著身體，也會用棍子敲打讓圈子沿著道路滾動。",
        chunks: [{ text: "As early as 1000 BC, Egyptian children played with hoop toys of dried grapevine. They threw, jumped, and slung them around their bodies as we do today. They also struck them with sticks to roll them down the road.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>As early as + 年代</strong>：早在…時期。",
        vocabIds: []
      },
      {
        pNum: 1, sNum: 3,
        en: "Hoop rolling was also popular in ancient Greece. Their hoops, often made of metal, were not merely toys for Greek children but served as exercise devices as well.",
        zh: "滾鐵環在古希臘也很流行。他們通常由金屬製成的圈子，不只是希臘孩童的玩具，也作為健身器材使用。",
        chunks: [{ text: "Hoop rolling was also popular in ancient Greece. Their hoops, often made of metal, were not merely toys for Greek children but served as exercise devices as well.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>not merely... but... as well</strong>：不僅…而且也…。",
        vocabIds: ["y112_v_166", "y112_v_167"]
      },
      {
        pNum: 2, sNum: 4,
        en: "In the 14th century, hoops were popular as a form of recreation in Great Britain. The craze for hoops even resulted in dislocated backs and heart attacks, according to medical records.",
        zh: "14 世紀時，圈圈運動在英國是一種受歡迎的休閒方式。根據醫療紀錄，這股狂熱甚至導致背部脫臼與心臟病發作。",
        chunks: [{ text: "In the 14th century, hoops were popular as a form of recreation in Great Britain. The craze for hoops even resulted in dislocated backs and heart attacks, according to medical records.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>result in + 結果</strong>：導致、造成。",
        vocabIds: ["y112_v_168", "y112_v_169"]
      },
      {
        pNum: 2, sNum: 5,
        en: "The term 'hula,' however, did not enter the English language until the 1700s, when British sailors first witnessed hula dancing in the Hawaiian Islands. Though no hoops were used, the movements of the ritual dances looked very similar to those in hooping. Thus 'hula' and 'hoop' came together, resulting in the term 'hula hooping.'",
        zh: "然而，「hula」一詞直到 1700 年代英國水手首次在夏威夷群島見識到呼拉舞時才進入英語。雖然未使用圈圈，但祭典舞蹈的動作看起來與玩圈圈極為相似。於是「hula」與「hoop」結合，產生了「hula hooping」一詞。",
        chunks: [{ text: "The term 'hula,' however, did not enter the English language until the 1700s, when British sailors first witnessed hula dancing in the Hawaiian Islands. Though no hoops were used, the movements of the ritual dances looked very similar to those in hooping. Thus 'hula' and 'hoop' came together, resulting in the term 'hula hooping.'", role: "完整語意句", type: "c1" }],
        grammar: "<strong>those</strong> 指代前面的 movements。",
        vocabIds: ["y112_v_170", "y112_v_171"]
      },
      {
        pNum: 3, sNum: 6,
        en: "Hoops spun their way through the cultures of pre-colonial America as well. Often considered as representing the circle of life, hoops featured prominently in the ritual dances of Native Americans. Dancers used small reed hoops as symbolic representations of animals such as eagles or snakes. With very rapid movements, they used the hoops to construct the symbolic forms around their bodies.",
        zh: "圈圈也流傳於前殖民時期美洲的文化中。常被視為象徵生命之環的圈圈，在美洲原住民的祭典舞蹈中占有重要地位。舞者使用小型蘆葦圈作為老鷹或蛇等動物的象徵，並以極快的動作在身體周圍構築出象徵造型。",
        chunks: [{ text: "Hoops spun their way through the cultures of pre-colonial America as well. Often considered as representing the circle of life, hoops featured prominently in the ritual dances of Native Americans. Dancers used small reed hoops as symbolic representations of animals such as eagles or snakes. With very rapid movements, they used the hoops to construct the symbolic forms around their bodies.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>use A as B</strong>：將 A 當作 B 來使用。",
        vocabIds: ["y112_v_172", "y112_v_173", "y112_v_174", "y112_v_171", "y112_v_175", "y112_v_176", "y112_v_177", "y112_v_178"]
      },
      {
        pNum: 4, sNum: 7,
        en: "The hula hoop gained international popularity in the late 1950s, when a plastic version was successfully marketed by California's Wham-O toy company. Twenty-five million plastic hoops were sold in less than four months. The hula hoop 'fad' is still going strong today.",
        zh: "呼拉圈在 1950 年代末期風靡全球，當時加州的 Wham-O 玩具公司成功推出塑膠款。不到四個月就售出兩千五百萬個塑膠呼拉圈，這股流行風潮至今依然方興未艾。",
        chunks: [{ text: "The hula hoop gained international popularity in the late 1950s, when a plastic version was successfully marketed by California's Wham-O toy company. Twenty-five million plastic hoops were sold in less than four months. The hula hoop 'fad' is still going strong today.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>in the late 1950s</strong>：在 1950 年代末期。",
        vocabIds: ["y112_v_179", "y112_v_180", "y112_v_181"]
      }
      ],
      discourseAnalysis: {
        overallStructure: "<strong>「古埃及與古希臘起源（第一段） → 英國與詞源由來（第二段） → 美洲原住民祭典（第三段） → 1950 年代塑膠呼拉圈風靡全球（第四段）」</strong>的跨時空文化演變說明文。",
        paragraphsBreakdown: [
          { paraTitle: "第一至二段：古代起源與詞彙演變", internalLogic: "從西元前 1000 年埃及與古希臘，到 14 世紀英國與 1700 年代字詞結合。" },
          { paraTitle: "第三至四段：原住民儀式與現代塑膠熱潮", internalLogic: "展現不同文化下的象徵意義與現代商業普及。" }
        ]
      }
    },
    {
      id: 'p_reading2_112',
      sectionId: 'sec07_reading2',
      isReadingComp: true,
      title: '五、閱讀測驗（第 39 至 42 題）：印度阿薩姆茶園與野生亞洲象的生存危機',
      fullPassageAudio: "When you enjoy your morning cup of tea, you are probably not aware that those tea leaves can mean injury, or even death, for Asian elephants roaming Indian tea gardens. In the Indian state of Assam, growing numbers of tea farms are destroying the Asian elephant's habitats and endangering their population. Much of the forest land where tea is grown in Assam is flat and thus farmers must dig drainage trenches to prevent water from accumulating and hurting the shrubs. The trenches, however, can be death traps for the elephants. Since the elephants need to use tea plantations as landmarks when navigating forests, they almost inevitably have to move through the farms. Moreover, because there are fewer humans around, pregnant females often use tea-growing areas as safe shelters to give birth. But baby elephants, not used to negotiating rough ground, may easily fall into the trenches and get hurt; and once injured, they might not be able to climb out. When mothers try to dig their babies out, both may be trapped and smothered by thick mud. Furthermore, elephants are known to resist leaving their sick or dying behind, and a herd may linger at a trench with a trapped baby for hours, reluctant to move on until all hope is lost. Is it possible for elephants to coexist with the prosperous tea business? Elephant Friendly Tea is an organization that takes the initiative to make it possible. The organization encourages consumers to choose brands that take precautions to protect elephants and has set up a certification program to reward tea growers who are doing it right. Until now, only smaller tea brands have been certified, but awareness is growing. The organization believes that people may be motivated to buy elephant-friendly brands when they know more about the risk tea can pose to these endangered animals.",
      paragraphs: [
        { num: 1, text: "When you enjoy your morning cup of tea, you are probably not aware that those tea leaves can mean injury, or even death, for Asian elephants roaming Indian tea gardens." },
        { num: 2, text: "In the Indian state of Assam, growing numbers of tea farms are destroying the Asian elephant's habitats and endangering their population. Much of the forest land where tea is grown in Assam is flat and thus farmers must dig drainage trenches to prevent water from accumulating and hurting the shrubs. The trenches, however, can be death traps for the elephants. Since the elephants need to use tea plantations as landmarks when navigating forests, they almost inevitably have to move through the farms. Moreover, because there are fewer humans around, pregnant females often use tea-growing areas as safe shelters to give birth. But baby elephants, not used to negotiating rough ground, may easily fall into the trenches and get hurt; and once injured, they might not be able to climb out. When mothers try to dig their babies out, both may be trapped and smothered by thick mud. Furthermore, elephants are known to resist leaving their sick or dying behind, and a herd may linger at a trench with a trapped baby for hours, reluctant to move on until all hope is lost." },
        { num: 3, text: "Is it possible for elephants to coexist with the prosperous tea business? Elephant Friendly Tea is an organization that takes the initiative to make it possible. The organization encourages consumers to choose brands that take precautions to protect elephants and has set up a certification program to reward tea growers who are doing it right. Until now, only smaller tea brands have been certified, but awareness is growing. The organization believes that people may be motivated to buy elephant-friendly brands when they know more about the risk tea can pose to these endangered animals." }
      ],
      questions: [
        { num: 39, answer: 'A', answerText: '(A)', stem: "Why do farmers in Assam dig trenches in tea gardens?", stemZh: "阿薩姆邦的農民為何要在茶園挖排水溝？", options: [{ key: 'A', text: "To protect tea trees.", zh: "為了保護茶樹（防止積水傷害茶樹）。" }, { key: 'B', text: "To trap elephants.", zh: "為了捕捉大象。" }, { key: 'C', text: "To expand tea farms.", zh: "為了擴張茶園。" }, { key: 'D', text: "To mark boundaries of tea gardens.", zh: "為了標示茶園邊界。" }], explanation: "第二段指出挖排水溝是為了「prevent water from accumulating and hurting the shrubs」，故選 <strong>(A)</strong>。" },
        { num: 40, answer: 'D', answerText: '(D)', stem: "Why are baby elephants easily injured in the Assam tea gardens according to the passage?", stemZh: "根據文章，幼象為何容易在阿薩姆茶園受傷？", options: [{ key: 'A', text: "They cannot find a safe shelter when climbing out of the trenches.", zh: "爬出水溝時找不到安全庇護所。" }, { key: 'B', text: "They cannot locate the landmarks while trying to navigate forests.", zh: "在森林中辨識方向時找不到地標。" }, { key: 'C', text: "They are trapped by the sharp branches of the tea trees.", zh: "被茶樹尖銳樹枝困住。" }, { key: 'D', text: "They have difficulties moving around the uneven fields.", zh: "在高低不平的地面移動有困難。" }], explanation: "第二段提到幼象「not used to negotiating rough ground」（不習慣在崎嶇／不平地面行走），易跌入水溝受傷，rough ground 對應 uneven fields，選 <strong>(D)</strong>。" },
        { num: 41, answer: 'C', answerText: '(C)', stem: "Which of the following statements about elephants and the tea gardens is true according to the passage?", stemZh: "根據文章，關於大象與茶園的下列哪一項敘述是正確的？", options: [{ key: 'A', text: "The elephants use the trenches to roam around the tea gardens.", zh: "大象利用水溝在茶園裡四處遊走。" }, { key: 'B', text: "The fast growth of the tea gardens destroys the elephants' food source.", zh: "茶園的快速成長破壞了大象的食物來源。" }, { key: 'C', text: "Elephants are unwilling to leave their injured members behind in the tea gardens.", zh: "大象不願把受傷或受困的同伴留在身後。" }, { key: 'D', text: "Pregnant elephants avoid delivering babies in the tea gardens for fear of being disturbed.", zh: "懷孕母象因怕受干擾而避免在茶園生產。" }], explanation: "第二段末句指出象群不願留下受困或垂死的同伴（reluctant to move on），故選 <strong>(C)</strong>。" },
        { num: 42, answer: 'D', answerText: '(D)', stem: "What does 'it' in the last paragraph refer to?", stemZh: "最後一段中的「it」指的是什麼？", options: [{ key: 'A', text: "To certify elephant-friendly trenches and organizations.", zh: "認證對大象友善的水溝與組織。" }, { key: 'B', text: "To reward tea growers for protecting the environment.", zh: "獎勵保護環境的茶農。" }, { key: 'C', text: "To encourage consumers to choose high-quality brands.", zh: "鼓勵消費者選擇高品質品牌。" }, { key: 'D', text: "To create a win-win situation for elephants and tea farms.", zh: "為大象與茶園創造雙贏局面。" }], explanation: "前一句問「大象與繁榮的茶業有可能共存嗎？」，<code>it</code> 指代讓兩者共存的雙贏局面，選 <strong>(D)</strong>。" }
      ],
      sentences: [
      {
        pNum: 1, sNum: 1,
        en: "When you enjoy your morning cup of tea, you are probably not aware that those tea leaves can mean injury, or even death, for Asian elephants roaming Indian tea gardens.",
        zh: "當你享用早晨的茶飲時，或許沒意識到那些茶葉對在印度茶園遊蕩的亞洲象而言，可能意味著受傷甚至死亡。",
        chunks: [{ text: "When you enjoy your morning cup of tea, you are probably not aware that those tea leaves can mean injury, or even death, for Asian elephants roaming Indian tea gardens.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>roaming Indian tea gardens</strong> 為現在分詞片語後位修飾 Asian elephants。",
        vocabIds: ["y112_v_182", "y112_v_183", "y112_v_184"]
      },
      {
        pNum: 2, sNum: 2,
        en: "In the Indian state of Assam, growing numbers of tea farms are destroying the Asian elephant's habitats and endangering their population.",
        zh: "在印度阿薩姆邦，日益增多的茶園正破壞亞洲象的棲息地並危及牠們的族群數量。",
        chunks: [{ text: "In the Indian state of Assam, growing numbers of tea farms are destroying the Asian elephant's habitats and endangering their population.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>growing numbers of + 複數名詞</strong>：日益增多的…。",
        vocabIds: ["y112_v_185", "y112_v_186", "y112_v_187"]
      },
      {
        pNum: 2, sNum: 3,
        en: "Much of the forest land where tea is grown in Assam is flat and thus farmers must dig drainage trenches to prevent water from accumulating and hurting the shrubs.",
        zh: "阿薩姆邦種植茶葉的許多林地地勢平坦，因此農民必須挖掘排水溝，以防積水傷害茶樹。",
        chunks: [{ text: "Much of the forest land where tea is grown in Assam is flat and thus farmers must dig drainage trenches to prevent water from accumulating and hurting the shrubs.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>prevent + 受詞 + from + V-ing</strong>：防止…做某事。",
        vocabIds: ["y112_v_188", "y112_v_189", "y112_v_190"]
      },
      {
        pNum: 2, sNum: 4,
        en: "The trenches, however, can be death traps for the elephants. Since the elephants need to use tea plantations as landmarks when navigating forests, they almost inevitably have to move through the farms.",
        zh: "然而，這些水溝對大象來說卻可能是死亡陷阱。由於大象在森林中辨識方向時需要將茶園當作地標，牠們幾乎不可避免地得穿過茶園。",
        chunks: [{ text: "The trenches, however, can be death traps for the elephants. Since the elephants need to use tea plantations as landmarks when navigating forests, they almost inevitably have to move through the farms.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>when navigating forests</strong> 為分詞子句表時間。",
        vocabIds: ["y112_v_191", "y112_v_192", "y112_v_193"]
      },
      {
        pNum: 2, sNum: 5,
        en: "Moreover, because there are fewer humans around, pregnant females often use tea-growing areas as safe shelters to give birth. But baby elephants, not used to negotiating rough ground, may easily fall into the trenches and get hurt; and once injured, they might not be able to climb out.",
        zh: "此外，由於周圍人類較少，懷孕母象常將茶樹種植區當作安全庇護所來生產。但幼象不習慣在凹凸不平的地面行走，容易掉進水溝受傷；一旦受傷，牠們可能就爬不出來了。",
        chunks: [{ text: "Moreover, because there are fewer humans around, pregnant females often use tea-growing areas as safe shelters to give birth. But baby elephants, not used to negotiating rough ground, may easily fall into the trenches and get hurt; and once injured, they might not be able to climb out.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>not used to + N/V-ing</strong>：不習慣於…；<strong>once [they are] injured</strong>：一旦受傷。",
        vocabIds: ["y112_v_194", "y112_v_195", "y112_v_196", "y112_v_197", "y112_v_198", "y112_v_199"]
      },
      {
        pNum: 2, sNum: 6,
        en: "When mothers try to dig their babies out, both may be trapped and smothered by thick mud. Furthermore, elephants are known to resist leaving their sick or dying behind, and a herd may linger at a trench with a trapped baby for hours, reluctant to move on until all hope is lost.",
        zh: "當母象試圖把幼象挖出來時，兩者都可能被困住並遭厚泥窒息。再者，眾所周知大象不願拋下生病或垂死的同伴，象群可能守在有受困幼象的水溝旁數小時，直到希望破滅才勉強離開。",
        chunks: [{ text: "When mothers try to dig their babies out, both may be trapped and smothered by thick mud. Furthermore, elephants are known to resist leaving their sick or dying behind, and a herd may linger at a trench with a trapped baby for hours, reluctant to move on until all hope is lost.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>be known to + V</strong>：眾所周知…；<strong>reluctant to + V</strong>：不情願做某事。",
        vocabIds: ["y112_v_200", "y112_v_201", "y112_v_202", "y112_v_203", "y112_v_204"]
      },
      {
        pNum: 3, sNum: 7,
        en: "Is it possible for elephants to coexist with the prosperous tea business? Elephant Friendly Tea is an organization that takes the initiative to make it possible.",
        zh: "大象與繁榮的茶葉產業有可能共存嗎？「大象友善茶（Elephant Friendly Tea）」是一個主動推動讓這件事成真的組織。",
        chunks: [{ text: "Is it possible for elephants to coexist with the prosperous tea business? Elephant Friendly Tea is an organization that takes the initiative to make it possible.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>take the initiative to + V</strong>：主動採取行動去…。",
        vocabIds: ["y112_v_205", "y112_v_206"]
      },
      {
        pNum: 3, sNum: 8,
        en: "The organization encourages consumers to choose brands that take precautions to protect elephants and has set up a certification program to reward tea growers who are doing it right. Until now, only smaller tea brands have been certified, but awareness is growing. The organization believes that people may be motivated to buy elephant-friendly brands when they know more about the risk tea can pose to these endangered animals.",
        zh: "該組織鼓勵消費者選擇採取防範措施保護大象的品牌，並設立認證計畫來獎勵做法正確的茶農。迄今僅有較小的茶葉品牌獲得認證，但大眾意識正在提升。該組織相信，當人們更了解茶葉可能對這些瀕危動物造成的風險時，就可能被激勵去購買對大象友善的品牌。",
        chunks: [{ text: "The organization encourages consumers to choose brands that take precautions to protect elephants and has set up a certification program to reward tea growers who are doing it right. Until now, only smaller tea brands have been certified, but awareness is growing. The organization believes that people may be motivated to buy elephant-friendly brands when they know more about the risk tea can pose to these endangered animals.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>encourage sb to + V</strong>：鼓勵某人做某事；<strong>pose a risk to</strong>：對…構成風險。",
        vocabIds: ["y112_v_207", "y112_v_208", "y112_v_209", "y112_v_210", "y112_v_211", "y112_v_212", "y112_v_187"]
      }
      ],
      discourseAnalysis: {
        overallStructure: "<strong>「問題導入（第一段） → 棲地與排水溝危機剖析（第二段） → 共存倡議與認證行動（第三段）」</strong>的生態保育議題說明文。",
        paragraphsBreakdown: [
          { paraTitle: "第一至二段：危機成因與象群處境", internalLogic: "茶園擴張與排水溝成為幼象與母象的陷阱。" },
          { paraTitle: "第三段：友善認證與永續共存", internalLogic: "介紹 Elephant Friendly Tea 透過消費與認證推動共存。" }
        ]
      }
    },
    {
      id: 'p_reading3_112',
      sectionId: 'sec08_reading3',
      isReadingComp: true,
      title: '五、閱讀測驗（第 43 至 46 題）：印度洋香料群島「桑吉巴（Zanzibar）」的歷史與文化',
      fullPassageAudio: "Situated off the coast of Tanzania and washed by the warm, clean waters of the Indian Ocean, Zanzibar is a tropical archipelago comprised of several scattered islands. This popular beach destination is now famous for its white sand beaches, slender palms, and turquoise seas. But few people know that in the past, control of Zanzibar meant access to unimaginable wealth. From ancient times, Zanzibar has been a trading hotspot, thanks to its location on the trade route between Arabia and Africa. Traders from Asia had already visited the islands 900 years before the arrival of its first permanent settlers from the African mainland (around 1000 AD). In the 8th century, Persian merchants built settlements here, which grew over the next four centuries into their trading posts. Between the 12th and 15th centuries, trade increased between Arabia, Persia, and Zanzibar, bringing the archipelago both wealth and power. During the Age of Exploration, commerce in Zanzibar quickly boomed, largely due to the rise of the spice trade. At the close of the 15th century, Europeans' craze for spices gave rise to the Spice Route, a network of sea lanes joining Europe with the Far East, where most spices came from. In 1498, Portuguese explorer Vasco da Gama made the first sea voyage to India, via the southernmost tip of Africa. In 1499, he arrived at Zanzibar, an archipelago sitting at the crossroads of the Spice Route. The islands soon attracted traders from different lands. Hundreds of ships sailing the Spice Route docked here, bringing spices and goods for transaction, and Zanzibar became one of the biggest trading centers in the world. Since the 16th century, Zanzibar has come under the rule of the Portuguese, the Arabians, and then the British, each leaving a mark on the place. The paths of various religions also crossed here: Muslims have lived peacefully with Christians and Buddhists on the islands for centuries. The unique cultural intersections, scented with the aroma of cloves, vanilla, and cinnamon floating in the air, give these jewels on the Indian Ocean an amazing charm that goes far beyond tropical beach fun.",
      paragraphs: [
        { num: 1, text: "Situated off the coast of Tanzania and washed by the warm, clean waters of the Indian Ocean, Zanzibar is a tropical archipelago comprised of several scattered islands. This popular beach destination is now famous for its white sand beaches, slender palms, and turquoise seas. But few people know that in the past, control of Zanzibar meant access to unimaginable wealth." },
        { num: 2, text: "From ancient times, Zanzibar has been a trading hotspot, thanks to its location on the trade route between Arabia and Africa. Traders from Asia had already visited the islands 900 years before the arrival of its first permanent settlers from the African mainland (around 1000 AD). In the 8th century, Persian merchants built settlements here, which grew over the next four centuries into their trading posts. Between the 12th and 15th centuries, trade increased between Arabia, Persia, and Zanzibar, bringing the archipelago both wealth and power." },
        { num: 3, text: "During the Age of Exploration, commerce in Zanzibar quickly boomed, largely due to the rise of the spice trade. At the close of the 15th century, Europeans' craze for spices gave rise to the Spice Route, a network of sea lanes joining Europe with the Far East, where most spices came from. In 1498, Portuguese explorer Vasco da Gama made the first sea voyage to India, via the southernmost tip of Africa. In 1499, he arrived at Zanzibar, an archipelago sitting at the crossroads of the Spice Route. The islands soon attracted traders from different lands. Hundreds of ships sailing the Spice Route docked here, bringing spices and goods for transaction, and Zanzibar became one of the biggest trading centers in the world." },
        { num: 4, text: "Since the 16th century, Zanzibar has come under the rule of the Portuguese, the Arabians, and then the British, each leaving a mark on the place. The paths of various religions also crossed here: Muslims have lived peacefully with Christians and Buddhists on the islands for centuries. The unique cultural intersections, scented with the aroma of cloves, vanilla, and cinnamon floating in the air, give these jewels on the Indian Ocean an amazing charm that goes far beyond tropical beach fun." }
      ],
      questions: [
        { num: 43, answer: 'C', answerText: '(C)', stem: "Which of the following is true about the earliest traders in Zanzibar?", stemZh: "關於桑吉巴最早的商人，下列哪一項敘述是正確的？", options: [{ key: 'A', text: "The earliest traders arrived around 900 AD.", zh: "最早的商人約在西元 900 年抵達。" }, { key: 'B', text: "Most of the earliest merchants came from Africa.", zh: "最早的商人多數來自非洲。" }, { key: 'C', text: "Asian merchants arrived centuries before the African settlers.", zh: "亞洲商人比非洲定居者早了好幾個世紀抵達。" }, { key: 'D', text: "Traders from Persia settled down permanently around 1000 AD.", zh: "波斯商人約在西元 1000 年永久定居。" }], explanation: "第二段指出亞洲商人早在非洲定居者（約西元 1000 年）抵達前 900 年就已造訪，故選 <strong>(C)</strong>。" },
        { num: 44, answer: 'B', answerText: '(B)', stem: "According to the passage, where is Zanzibar most likely located on the following map?", stemZh: "根據文章，桑吉巴最可能位於地圖中的哪一處？", options: [{ key: 'A', text: "A", zh: "位置 A（歐洲伊比利半島西側大西洋）" }, { key: 'B', text: "B", zh: "位置 B（東非坦尚尼亞外海印度洋西側）" }, { key: 'C', text: "C", zh: "位置 C（南亞／印度洋北側）" }, { key: 'D', text: "D", zh: "位置 D（非洲最南端好望角附近）" }], explanation: "第一段明言「Situated off the coast of Tanzania and washed by the warm, clean waters of the Indian Ocean」，對應地圖東非沿岸的 <strong>(B)</strong>。" },
        { num: 45, answer: 'B', answerText: '(B)', stem: "Which of the following can be inferred from the passage about Zanzibar?", stemZh: "從文章中可以推論出關於桑吉巴的下列哪一項訊息？", options: [{ key: 'A', text: "For centuries, Zanzibar has been a heaven for beach lovers.", zh: "數個世紀以來，桑吉巴一直是戲水者的天堂。" }, { key: 'B', text: "Cloves, vanilla, and cinnamon are common spices in Zanzibar.", zh: "丁香、香草與肉桂是桑吉巴常見的香料。" }, { key: 'C', text: "Besides spices, Zanzibar is well known for a great variety of jewelry.", zh: "除了香料之外，桑吉巴也以各式珠寶聞名。" }, { key: 'D', text: "Vasco da Gama was Zanzibar's first foreign ruler during the Age of Exploration.", zh: "達伽馬是地理大發現時期桑吉巴的第一位外國統治者。" }], explanation: "第四段提及空氣中飄散著丁香、香草與肉桂的香氣，呼應香料貿易背景，可推論 <strong>(B)</strong>。" },
        { num: 46, answer: 'C', answerText: '(C)', stem: "Which set of words is used in the passage to refer to Zanzibar?", stemZh: "文章中使用了下列哪一組詞彙來指稱桑吉巴？", options: [{ key: 'A', text: "islands, settlements, posts, crossroads", zh: "含 settlements 與 posts（指聚落與貿易站）" }, { key: 'B', text: "islands, posts, jewels, destination", zh: "含 posts" }, { key: 'C', text: "archipelago, islands, jewels, destination", zh: "群島、島嶼、明珠、目的地（皆用來指稱桑吉巴）" }, { key: 'D', text: "archipelago, settlements, paths, islands", zh: "含 settlements 與 paths" }], explanation: "原文以 archipelago、islands、beach destination、jewels on the Indian Ocean 指稱桑吉巴，故選 <strong>(C)</strong>。" }
      ],
      sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Situated off the coast of Tanzania and washed by the warm, clean waters of the Indian Ocean, Zanzibar is a tropical archipelago comprised of several scattered islands.",
        zh: "坐落於坦尚尼亞外海、受印度洋溫暖潔淨海水沖刷的桑吉巴（Zanzibar），是由數個散落島嶼組成的熱帶群島。",
        chunks: [{ text: "Situated off the coast of Tanzania and washed by the warm, clean waters of the Indian Ocean, Zanzibar is a tropical archipelago comprised of several scattered islands.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>Situated... and washed by...</strong> 為過去分詞片語放句首修飾 Zanzibar。",
        vocabIds: ["y112_v_213", "y112_v_214", "y112_v_215"]
      },
      {
        pNum: 1, sNum: 2,
        en: "This popular beach destination is now famous for its white sand beaches, slender palms, and turquoise seas. But few people know that in the past, control of Zanzibar meant access to unimaginable wealth.",
        zh: "這個熱門的海灘勝地如今以白沙灘、修長椰林與藍綠色海域聞名。但鮮少有人知道，在過去，掌控桑吉巴意味著能掌握難以想像的財富。",
        chunks: [{ text: "This popular beach destination is now famous for its white sand beaches, slender palms, and turquoise seas. But few people know that in the past, control of Zanzibar meant access to unimaginable wealth.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>access to + N</strong>：取得／接觸…的途徑或機會。",
        vocabIds: ["y112_v_216", "y112_v_217", "y112_v_218", "y112_v_219"]
      },
      {
        pNum: 2, sNum: 3,
        en: "From ancient times, Zanzibar has been a trading hotspot, thanks to its location on the trade route between Arabia and Africa. Traders from Asia had already visited the islands 900 years before the arrival of its first permanent settlers from the African mainland (around 1000 AD).",
        zh: "自古以來，憑藉位於阿拉伯與非洲貿易路線上的地理位置，桑吉巴一直是貿易熱點。早在非洲大陸首批定居者（約西元 1000 年）抵達前 900 年，亞洲商人就已造訪過這些島嶼。",
        chunks: [{ text: "From ancient times, Zanzibar has been a trading hotspot, thanks to its location on the trade route between Arabia and Africa. Traders from Asia had already visited the islands 900 years before the arrival of its first permanent settlers from the African mainland (around 1000 AD).", role: "完整語意句", type: "c1" }],
        grammar: "<strong>had already visited</strong> 使用過去完成式，強調發生在「非洲定居者抵達」之前的過去。",
        vocabIds: ["y112_v_220", "y112_v_221", "y112_v_222", "y112_v_223", "y112_v_224", "y112_v_225"]
      },
      {
        pNum: 2, sNum: 4,
        en: "In the 8th century, Persian merchants built settlements here, which grew over the next four centuries into their trading posts. Between the 12th and 15th centuries, trade increased between Arabia, Persia, and Zanzibar, bringing the archipelago both wealth and power.",
        zh: "8 世紀時，波斯商人在這裡建立聚落，並在接下來的四個世紀發展成貿易據點。12 至 15 世紀間，阿拉伯、波斯與桑吉巴之間的貿易增加，為這座群島帶來財富與權力。",
        chunks: [{ text: "In the 8th century, Persian merchants built settlements here, which grew over the next four centuries into their trading posts. Between the 12th and 15th centuries, trade increased between Arabia, Persia, and Zanzibar, bringing the archipelago both wealth and power.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>which</strong> 引導非限定關係子句修飾 settlements。",
        vocabIds: ["y112_v_226"]
      },
      {
        pNum: 3, sNum: 5,
        en: "During the Age of Exploration, commerce in Zanzibar quickly boomed, largely due to the rise of the spice trade. At the close of the 15th century, Europeans' craze for spices gave rise to the Spice Route, a network of sea lanes joining Europe with the Far East, where most spices came from.",
        zh: "在地理大發現時代，桑吉巴的商業迅速蓬勃發展，主要歸因於香料貿易的興起。15 世紀末，歐洲人對香料的狂熱催生了「香料之路」——一條連接歐洲與遠東（大多數香料的產地）的海運航線網路。",
        chunks: [{ text: "During the Age of Exploration, commerce in Zanzibar quickly boomed, largely due to the rise of the spice trade. At the close of the 15th century, Europeans' craze for spices gave rise to the Spice Route, a network of sea lanes joining Europe with the Far East, where most spices came from.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>give rise to</strong>：促成、引發；<strong>where</strong> 引導非限定子句說明 Far East。",
        vocabIds: ["y112_v_227", "y112_v_228", "y112_v_229", "y112_v_230", "y112_v_231", "y112_v_221"]
      },
      {
        pNum: 3, sNum: 6,
        en: "In 1498, Portuguese explorer Vasco da Gama made the first sea voyage to India, via the southernmost tip of Africa. In 1499, he arrived at Zanzibar, an archipelago sitting at the crossroads of the Spice Route. The islands soon attracted traders from different lands. Hundreds of ships sailing the Spice Route docked here, bringing spices and goods for transaction, and Zanzibar became one of the biggest trading centers in the world.",
        zh: "1498 年，葡萄牙探險家達伽馬（Vasco da Gama）繞經非洲最南端，首次航行前往印度。1499 年，他抵達位於香料之路十字路口的桑吉巴群島。這些島嶼很快吸引來自各地的商人，數百艘航行於香料之路的船隻在此停靠交易香料與貨物，桑吉巴也成為全球最大的貿易中心之一。",
        chunks: [{ text: "In 1498, Portuguese explorer Vasco da Gama made the first sea voyage to India, via the southernmost tip of Africa. In 1499, he arrived at Zanzibar, an archipelago sitting at the crossroads of the Spice Route. The islands soon attracted traders from different lands. Hundreds of ships sailing the Spice Route docked here, bringing spices and goods for transaction, and Zanzibar became one of the biggest trading centers in the world.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>sitting at the crossroads...</strong> 為現在分詞片語作同位語修飾 archipelago。",
        vocabIds: ["y112_v_232", "y112_v_233", "y112_v_234", "y112_v_231", "y112_v_221", "y112_v_235", "y112_v_222", "y112_v_236", "y112_v_237", "y112_v_238"]
      },
      {
        pNum: 4, sNum: 7,
        en: "Since the 16th century, Zanzibar has come under the rule of the Portuguese, the Arabians, and then the British, each leaving a mark on the place. The paths of various religions also crossed here: Muslims have lived peacefully with Christians and Buddhists on the islands for centuries. The unique cultural intersections, scented with the aroma of cloves, vanilla, and cinnamon floating in the air, give these jewels on the Indian Ocean an amazing charm that goes far beyond tropical beach fun.",
        zh: "自 16 世紀起，桑吉巴先後受葡萄牙人、阿拉伯人與英國人統治，每一方都在此留下印記。多元宗教的軌跡也在此交會：穆斯林與基督徒、佛教徒在島上和平共處了數個世紀。空氣中飄散著丁香、香草與肉桂香氣的獨特文化交融，賦予這顆印度洋明珠遠超熱帶海灘樂趣的迷人魅力。",
        chunks: [{ text: "Since the 16th century, Zanzibar has come under the rule of the Portuguese, the Arabians, and then the British, each leaving a mark on the place. The paths of various religions also crossed here: Muslims have lived peacefully with Christians and Buddhists on the islands for centuries. The unique cultural intersections, scented with the aroma of cloves, vanilla, and cinnamon floating in the air, give these jewels on the Indian Ocean an amazing charm that goes far beyond tropical beach fun.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>each leaving a mark...</strong> 為獨立分詞構句；<strong>scented with...</strong> 為過去分詞片語修飾 cultural intersections。",
        vocabIds: ["y112_v_239", "y112_v_240", "y112_v_241", "y112_v_242", "y112_v_243", "y112_v_244", "y112_v_245", "y112_v_246", "y112_v_247", "y112_v_213"]
      }
      ],
      discourseAnalysis: {
        overallStructure: "<strong>「地理位置與今昔財富（第一段） → 古代貿易興起（第二段） → 地理大發現與香料之路（第三段） → 多元統治、宗教與文化交融（第四段）」</strong>的歷史地理說明文。",
        paragraphsBreakdown: [
          { paraTitle: "第一至二段：地理定位與早期貿易", internalLogic: "點出東非外海位置與古代商貿往來。" },
          { paraTitle: "第三至四段：香料之路與多元文化", internalLogic: "說明航線樞紐地位與多族群、多宗教共存的特色。" }
        ]
      }
    },
    {
      id: 'p_hybrid_112',
      sectionId: 'sec09_hybrid',
      isHybrid: true,
      title: '六、混合題（第 47 至 50 題）：聊天室對植物肉漢堡（GreenBurger）的討論',
      fullPassageAudio: "Even if you're not a vegetarian, there's a good chance you've heard of plant-based meat. These meat substitutes are often advertised as beneficial for the environment. But do the customers really like them? Read the following chatroom discussions about GreenBurger, a product using alternative-meat patties. Olivia: That is a firm NO! I tried one when I was a prep cook for Next Level Burgers, tasted awful, just like mashed peas gone to rot. Smith: I have not tried them. I just don't see the point. They are heavily processed with more calories and sodium than meat and are more expensive too! Unless you are a strict vegetarian and eschew meat for ethical reasons, meat is surely a better deal. Mika: Not really. It tastes too much like actual meat. If I wanted to eat a dead cow, I would go for real burgers. Being vegan means I try to stick to plant food. But this is just not something that will ever interest me. Thomas: GreenBurger just tastes beany to me, so I think that whatever form it comes in, it works better in recipes that would usually contain beans, such as in a rice bowl as ground meat substitute. That being said, I'm definitely a carnivore and prefer meat, but I don't see anything wrong with choosing one of the fakey-fakey meaty things once in a while, just for a change. Rico: I finally tried one last week. It didn't taste that bad, but I was surprised to find it had 40 more calories than the meat version! Isn't it supposed to be a healthy choice? Linda: I liked it fine. I did NOT like the price, though. Hopefully that will come down. I'm trying to eat less beef. Ablo: Yes! My whole family does. We've been mostly vegan 90% of the time for the last 6 years and we cannot thank GreenBurger enough! Especially when a burger craving hits, a GreenBurger does the trick. I've tried all kinds of vegan burgers, and GreenBurgers are closer to what I'm looking for. In fact, I can have them every day, vegan or not! Alexander: Well, they taste good if you add plenty of spices and sauces. Good for you? No, not at all. They're highly processed and contain no vegetables. They also contain a very large amount of processed coconut oil, which is even worse than lard. It's a killer for sure if eaten regularly. So why risk your life?",
      paragraphs: [
        { num: 1, text: "Even if you're not a vegetarian, there's a good chance you've heard of plant-based meat. These meat substitutes are often advertised as beneficial for the environment. But do the customers really like them? Read the following chatroom discussions about GreenBurger, a product using alternative-meat patties." },
        { num: 2, text: "(A) Olivia: That's a firm NO! I tried one when I was a prep cook for Next Level Burgers...tasted awful, just like mashed peas gone to rot.<br>(B) Smith: I haven't tried them. I just don't see the point. They are heavily processed with more calories and sodium than meat and are more expensive too! Unless you are a strict vegetarian and eschew meat for ethical reasons, meat is surely a better deal.<br>(C) Mika: Not really. It tastes too much like actual meat. If I wanted to eat a dead cow, I would go for real burgers. Being vegan means I try to stick to plant food. But this is just not something that will ever interest me.<br>(D) Thomas: GreenBurger just tastes 'beany' to me, so I think that whatever form it comes in, it works better in recipes that would usually contain beans, such as in a rice bowl (as ground meat substitute). That being said, I'm definitely a carnivore and prefer meat, but I don't see anything wrong with choosing one of the fakey-fakey meaty things once in a while—just for a change.<br>(E) Rico: I finally tried one last week. It didn't taste that bad, but I was surprised to find it had 40 more calories than the meat version! Isn't it supposed to be a healthy choice?<br>(F) Linda: I liked it fine. I did NOT like the price, though. Hopefully that will come down. I'm trying to eat less beef.<br>(G) Ablo: Yes! My whole family does. We've been mostly vegan 90% of the time for the last 6 years and we cannot thank GreenBurger enough! Especially when a burger craving hits...a GreenBurger does the trick. I've tried all kinds of vegan 'burgers,' and GreenBurgers are closer to what I'm looking for. In fact, I can have them every day—vegan or not!<br>(H) Alexander: Well, they taste good if you add plenty of spices and sauces. Good for you? No, not at all. They're highly processed and contain no vegetables. They also contain a very large amount of processed coconut oil, which is even worse than lard. It's a killer for sure if eaten regularly. So why risk your life?" }
      ],
      questions: [
        { num: 47, qType: 'fill_blank', answerText: 'taste（第47題）／health（第48題）', stem: "On the whole, the chatroom discussions about GreenBurger mainly focus on the issues of <u>&nbsp;&nbsp;&nbsp;47&nbsp;&nbsp;&nbsp;</u>, price, and <u>&nbsp;&nbsp;&nbsp;48&nbsp;&nbsp;&nbsp;</u> concerns.", stemZh: "整體而言，關於 GreenBurger 的聊天室討論主要聚焦於口感／味道（taste）、價格（price）與健康（health）疑慮。", fields: [{ id: 'f47_1', label: '47 空格：', placeholder: '請輸入單字' }, { id: 'f48_1', label: '48 空格：', placeholder: '請輸入單字' }], explanation: "討論中多人談到口感／味道（tasted awful / beany / taste good）、價格（more expensive / did NOT like the price），以及熱量、鈉含量與加工油脂等健康疑慮（health）。" },
        { num: 49, qType: 'multi_choice', answer: ['D', 'F', 'H'], answerText: '(D), (F), (H)', stem: "From (A) to (H) in the above chatroom discussions, which ones show that GreenBurger can be a choice for the chatroom participants themselves only under certain circumstances?（多選題，4分）", stemZh: "在 (A) 至 (H) 的聊天室討論中，哪些發言顯示 GreenBurger 只在特定情況下才可能成為發言者自己的選擇？（正解：D, F, H）", options: [{ key: 'A', text: 'Olivia', zh: '明確表示堅決反對（firm NO）' }, { key: 'B', text: 'Smith', zh: '認為肉類更划算，未表示自己會在特定情況選擇' }, { key: 'C', text: 'Mika', zh: '表示完全不會感興趣' }, { key: 'D', text: 'Thomas', zh: '偏愛肉類，但「偶爾換換口味（once in a while—just for a change）」或搭豆類食譜時可接受' }, { key: 'E', text: 'Rico', zh: '對比真肉熱量並質疑是否健康' }, { key: 'F', text: 'Linda', zh: '希望價格降下來（且正減少吃牛肉）' }, { key: 'G', text: 'Ablo', zh: '表示純素與否每天吃都可以' }, { key: 'H', text: 'Alexander', zh: '表示加很多香料與醬料時味道不錯（但健康上不建議常吃）' }], explanation: "依大考中心 112 學測參考答案，<strong>(D)、(F)、(H)</strong> 皆呈現有條件／特定情境下的選擇態度。" },
        { num: 50, qType: 'short_answer', answerText: 'does the trick', stem: "Which phrase in the chatroom discussions means 'serves the purpose' or 'works well'?（簡答，2分）", stemZh: "聊天室討論中哪個片語的意思是「達到目的」或「奏效」？", fields: [{ id: 'f50_1', label: '請寫出片語：', placeholder: '請輸入英文片語' }], explanation: "Ablo 發言中的 <strong><code>does the trick</code></strong> 意為「奏效、派上用場、達到目的」。" }
      ],
      sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Even if you're not a vegetarian, there's a good chance you've heard of plant-based meat. These meat substitutes are often advertised as beneficial for the environment. But do the customers really like them?",
        zh: "即使你不是素食者，也很有可能聽說過植物肉。這些肉類替代品常被宣傳為對環境有益，但顧客真的喜歡嗎？",
        chunks: [{ text: "Even if you're not a vegetarian, there's a good chance you've heard of plant-based meat. These meat substitutes are often advertised as beneficial for the environment. But do the customers really like them?", role: "完整語意句", type: "c1" }],
        grammar: "<strong>there's a good chance (that)...</strong>：很有可能…。",
        vocabIds: ["y112_v_248", "y112_v_249", "y112_v_250", "y112_v_251"]
      },
      {
        pNum: 2, sNum: 2,
        en: "(A) Olivia: That's a firm NO! I tried one when I was a prep cook for Next Level Burgers... tasted awful, just like mashed peas gone to rot.",
        zh: "（A）奧莉薇亞：絕對不要！我以前在 Next Level Burgers 當備料廚師時吃過一個……味道糟透了，就像腐爛的豌豆泥。",
        chunks: [{ text: "(A) Olivia: That's a firm NO! I tried one when I was a prep cook for Next Level Burgers... tasted awful, just like mashed peas gone to rot.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>gone to rot</strong>：腐爛變質。",
        vocabIds: ["y112_v_252", "y112_v_253", "y112_v_254"]
      },
      {
        pNum: 2, sNum: 3,
        en: "(B) Smith: I haven't tried them. I just don't see the point. They are heavily processed with more calories and sodium than meat and are more expensive too! Unless you are a strict vegetarian and eschew meat for ethical reasons, meat is surely a better deal.",
        zh: "（B）史密斯：我沒吃過。我就是不懂意義何在。它們高度加工、熱量與鈉含量比肉還高，而且還更貴！除非你是嚴格素食者且出於道德理由避吃肉，否則肉類肯定更划算。",
        chunks: [{ text: "(B) Smith: I haven't tried them. I just don't see the point. They are heavily processed with more calories and sodium than meat and are more expensive too! Unless you are a strict vegetarian and eschew meat for ethical reasons, meat is surely a better deal.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>Unless + 子句</strong>：除非…。",
        vocabIds: ["y112_v_255", "y112_v_256", "y112_v_248", "y112_v_257"]
      },
      {
        pNum: 2, sNum: 4,
        en: "(C) Mika: Not really. It tastes too much like actual meat. If I wanted to eat a dead cow, I would go for real burgers. Being vegan means I try to stick to plant food. But this is just not something that will ever interest me.",
        zh: "（C）米卡：不太算。它吃起來太像真肉了。如果我想吃真牛肉，我就去買真漢堡。身為純素者代表我盡量堅持植物性食物，但這完全不是我有興趣的東西。",
        chunks: [{ text: "(C) Mika: Not really. It tastes too much like actual meat. If I wanted to eat a dead cow, I would go for real burgers. Being vegan means I try to stick to plant food. But this is just not something that will ever interest me.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>stick to + N</strong>：堅持（某種飲食或原則）。",
        vocabIds: []
      },
      {
        pNum: 2, sNum: 5,
        en: "(D) Thomas: GreenBurger just tastes 'beany' to me, so I think that whatever form it comes in, it works better in recipes that would usually contain beans, such as in a rice bowl (as ground meat substitute). That being said, I'm definitely a carnivore and prefer meat, but I don't see anything wrong with choosing one of the fakey-fakey meaty things once in a while—just for a change.",
        zh: "（D）湯瑪斯：GreenBurger 對我來說就是有「豆腥味」，所以我覺得不管它以什麼形式出現，放在原本就會有豆類的食譜裡會更搭，例如蓋飯（作為絞肉替代品）。話雖如此，我絕對是肉食主義者且偏愛吃肉，但偶爾選一塊仿肉來換換口味也無妨。",
        chunks: [{ text: "(D) Thomas: GreenBurger just tastes 'beany' to me, so I think that whatever form it comes in, it works better in recipes that would usually contain beans, such as in a rice bowl (as ground meat substitute). That being said, I'm definitely a carnivore and prefer meat, but I don't see anything wrong with choosing one of the fakey-fakey meaty things once in a while—just for a change.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>whatever form it comes in</strong>：無論它以何種形式呈現。",
        vocabIds: ["y112_v_258", "y112_v_249", "y112_v_259"]
      },
      {
        pNum: 2, sNum: 6,
        en: "(E) Rico: I finally tried one last week. It didn't taste that bad, but I was surprised to find it had 40 more calories than the meat version! Isn't it supposed to be a healthy choice?",
        zh: "（E）里科：我上週終於吃了一個。味道沒那麼糟，但我很驚訝發現它比真肉版多出 40 大卡！它不是應該算是健康的選擇嗎？",
        chunks: [{ text: "(E) Rico: I finally tried one last week. It didn't taste that bad, but I was surprised to find it had 40 more calories than the meat version! Isn't it supposed to be a healthy choice?", role: "完整語意句", type: "c1" }],
        grammar: "<strong>be supposed to + V</strong>：理應、應該。",
        vocabIds: ["y112_v_256", "y112_v_260"]
      },
      {
        pNum: 2, sNum: 7,
        en: "(F) Linda: I liked it fine. I did NOT like the price, though. Hopefully that will come down. I'm trying to eat less beef.",
        zh: "（F）琳達：我覺得還不錯。不過我不喜歡價格。希望價格能降下來，我正在減少吃牛肉。",
        chunks: [{ text: "(F) Linda: I liked it fine. I did NOT like the price, though. Hopefully that will come down. I'm trying to eat less beef.", role: "完整語意句", type: "c1" }],
        grammar: "<strong>though</strong> 放句末表轉折補充「不過」。",
        vocabIds: ["y112_v_261"]
      },
      {
        pNum: 2, sNum: 8,
        en: "(G) Ablo: Yes! My whole family does. We've been mostly vegan 90% of the time for the last 6 years and we cannot thank GreenBurger enough! Especially when a burger craving hits... a GreenBurger does the trick. I've tried all kinds of vegan 'burgers,' and GreenBurgers are closer to what I'm looking for. In fact, I can have them every day—vegan or not!",
        zh: "（G）阿布羅：會！我們全家都喜歡。過去六年我們 90% 的時間大多吃純素，對 GreenBurger 感激不盡！特別是想吃漢堡的癮頭發作時……來一個 GreenBurger 就能派上用場（第 50 題：does the trick）。我吃過各種純素漢堡，GreenBurger 最接近我想要的。事實上，不管是不是純素者，我每天吃都可以！",
        chunks: [{ text: "(G) Ablo: Yes! My whole family does. We've been mostly vegan 90% of the time for the last 6 years and we cannot thank GreenBurger enough! Especially when a burger craving hits... a GreenBurger does the trick. I've tried all kinds of vegan 'burgers,' and GreenBurgers are closer to what I'm looking for. In fact, I can have them every day—vegan or not!", role: "完整語意句", type: "c1" }],
        grammar: "<strong>cannot thank sb/sth enough</strong>：對…感激不盡；<strong>does the trick</strong>：奏效、達到目的。",
        vocabIds: ["y112_v_262"]
      },
      {
        pNum: 2, sNum: 9,
        en: "(H) Alexander: Well, they taste good if you add plenty of spices and sauces. Good for you? No, not at all. They're highly processed and contain no vegetables. They also contain a very large amount of processed coconut oil, which is even worse than lard. It's a killer for sure if eaten regularly. So why risk your life?",
        zh: "（H）亞歷山大：嗯，如果加很多香料與醬料的話味道還不錯。對健康有益嗎？不，一點也不。它們高度加工且不含蔬菜，還含有大量加工椰子油，比豬油還糟糕。若經常吃肯定很傷身，何必拿生命冒險？",
        chunks: [{ text: "(H) Alexander: Well, they taste good if you add plenty of spices and sauces. Good for you? No, not at all. They're highly processed and contain no vegetables. They also contain a very large amount of processed coconut oil, which is even worse than lard. It's a killer for sure if eaten regularly. So why risk your life?", role: "完整語意句", type: "c1" }],
        grammar: "<strong>even worse than...</strong>：甚至比…更糟。",
        vocabIds: ["y112_v_263", "y112_v_264", "y112_v_265", "y112_v_255", "y112_v_266", "y112_v_267"]
      }
      ],
      discourseAnalysis: {
        overallStructure: "<strong>「植物肉背景與提問（第一段） → 八位成員多元意見交鋒（第二段）」</strong>的混合題文本。",
        paragraphsBreakdown: [
          { paraTitle: "第一段：主題導入", internalLogic: "引出植物肉環保訴求與消費者喜好疑問。" },
          { paraTitle: "第二段：A–H 立場比對", internalLogic: "涵蓋口味、價格、熱量與加工健康等不同觀點。" }
        ]
      }
    }
  ];

  const TRANSLATION_DATA = [
    {
      id: 'tr1_112',
      sectionId: 'sec10_trans',
      num: 1,
      points: 4,
      zhPrompt: "1. 歷史一再證明，戰爭會造成極為可怕的災難。",
      sampleAnswers: [
        { label: "參考譯文 A（標準高分版）", en: "History has repeatedly proven that war can cause extremely terrible disasters." },
        { label: "參考譯文 B（同義替換版）", en: "History has shown time and again that wars can bring about extremely terrible disasters." }
      ],
      vocabIds: ["y112_v_062", "y112_v_063"],
      chunks: [
        { text: "History has repeatedly proven", role: "主幹（現在完成式 + 副詞 repeatedly 一再）", type: "c1" },
        { text: "that war can cause extremely terrible disasters.", role: "that 名詞子句受詞", type: "c2" }
      ],
      grammarNote: "<strong>History has repeatedly proven that...</strong>：歷史一再證明…；<strong>extremely terrible</strong>：極為可怕的。",
      discourseNote: "先寫出「歷史一再證明（<code>History has repeatedly proven that</code>）」，再接「戰爭會造成極為可怕的災難（<code>war can cause extremely terrible disasters</code>）」。"
    },
    {
      id: 'tr2_112',
      sectionId: 'sec10_trans',
      num: 2,
      points: 4,
      zhPrompt: "2. 避免衝突、確保世界和平應該是所有人類追求的目標。",
      sampleAnswers: [
        { label: "參考譯文 A（動名詞片語主詞版）", en: "Avoiding conflict and ensuring world peace should be the goal pursued by all human beings." },
        { label: "參考譯文 B（不定詞片語主詞版）", en: "To avoid conflicts and secure world peace should be a goal pursued by all humankind." }
      ],
      vocabIds: ["y112_v_064", "y112_v_065"],
      chunks: [
        { text: "Avoiding conflict and ensuring world peace", role: "兩個動名詞片語並列當主詞", type: "c1" },
        { text: "should be the goal pursued by all human beings.", role: "助動詞 should + 目標 + 過去分詞後位修飾", type: "c2" }
      ],
      grammarNote: "<strong>Avoiding... and ensuring...</strong> 並列作主詞，後接 <strong>should be</strong>；<strong>pursued by all human beings</strong> 後位修飾 goal。",
      discourseNote: "前半以動名詞片語呈現「避免衝突、確保世界和平」，後半用 <code>should be the goal pursued by...</code> 完整表達「應該是所有人類追求的目標」。"
    }
  ];

  const ESSAY_DATA = {
    id: 'essay112',
    sectionId: 'sec11_essay',
    title: '二、英文作文（占 20 分）：社群媒體上的表情符號（Emoji）與溝通',
    prompt: "<strong>說明：</strong>依提示寫一篇英文作文，文長至少 120 個單詞（words）。<br><strong>提示：</strong>隨著社群媒體的普及，表情符號（emoji）的使用也極為普遍。請參考試卷所附表情符號（1. 開心笑臉、2. 皺眉生氣臉、3. 笑到流淚臉、4. 眼冒愛心笑臉），寫一篇英文作文，文分兩段。<strong>第一段說明人們何以喜歡使用表情符號，並從表情符號中舉一至二例，說明表情符號在溝通上有何功能</strong>。<strong>第二段則以個人或親友的經驗為例，討論表情符號在訊息表達或解讀上可能造成的誤會或困擾，並提出可以化解的方法</strong>。",
    vocabCategories: [
      { category: '溝通功能類', items: [{ en: 'express emotions clearly', zh: '清楚表達情緒' }, { en: 'soften the tone', zh: '緩和語氣' }, { en: 'avoid misunderstanding', zh: '避免誤解' }] },
      { category: '誤解與化解類', items: [{ en: 'misinterpret the tone', zh: '誤解語氣' }, { en: 'clarify with words', zh: '用文字釐清' }, { en: 'confirm the meaning', zh: '確認意思' }] }
    ],
    patternCategories: [
      { category: '說明原因與功能（適合第一段）', items: [{ pattern: 'With the popularity of social media...', example: 'With the popularity of social media, emojis have become common.', zh: '隨著社群媒體普及…' }, { pattern: '...helps convey emotion that plain text may miss.', example: 'A smiling face helps convey warmth that plain text may miss.', zh: '有助傳達純文字可能錯失的情感' }] },
      { category: '敘述經驗與解法（適合第二段）', items: [{ pattern: 'A misunderstanding can happen when...', example: 'A misunderstanding can happen when people read emojis differently.', zh: '當人們對表情符號解讀不同時，誤會可能發生' }, { pattern: 'To prevent such confusion, we can...', example: 'To prevent such confusion, we can add clear words.', zh: '為了避免這類困擾，我們可以…' }] }
    ],
    outlineGuide: {
      reminder: '第一段聚焦「為何愛用＋舉例說明溝通功能」；第二段聚焦「個人或親友誤解經驗＋化解方法」。',
      para1: ['<strong>破題與原因：</strong>點出社群媒體時代人們愛用表情符號的原因。', '<strong>舉例與功能：</strong>舉 1～2 個表情符號（如笑臉或笑哭臉），說明其傳遞情緒或緩和語氣的功能。'],
      para2: ['<strong>經驗敘述：</strong>分享自己或親友因表情符號產生誤會或困擾的例子。', '<strong>化解方法：</strong>提出明確搭配文字說明或及時溝通確認的建議。']
    },
    models: [
      {
        id: 'm1',
        levelTag: '範文一（A2 程度｜雙段完整示範）',
        para1Plain: "Emojis have become a popular way for people to express feelings quickly on social media. For example, a smiling face eases the tone of a short text message, while a laughing-crying face shows strong humor.",
        para1Formatted: "Emojis have become a popular way for people to express feelings quickly on social media. <strong>For example</strong>, a smiling face eases the tone of a short text message, while a laughing-crying face shows strong humor.",
        para1Zh: "表情符號已成為人們在社群媒體上快速表達情感的普及方式。舉例來說，微笑表情能緩和簡訊語氣，而笑到流淚的表情則展現強烈幽默感。",
        para2Plain: "However, a friend once misunderstood my plain message because of a different emoji choice, so checking tone or adding clear words helps avoid confusion.",
        para2Formatted: "<strong>However</strong>, a friend once misunderstood my plain message because of a different emoji choice, <strong>so</strong> checking tone or adding clear words helps avoid confusion.",
        para2Zh: "然而，有位朋友曾因對表情符號的解讀不同而誤會我原本平淡的訊息，因此確認語氣或加上清楚文字有助於避免困擾。"
      }
    ],
    sentences: [
      { modelId: 'm1', modelTitle: '範文一（A2 程度）', pNum: 1, sNum: 1, en: "Emojis have become a popular way for people to express feelings quickly on social media.", zh: "表情符號已成為人們在社群媒體上快速表達情感的普及方式。", chunks: [{ text: "Emojis have become a popular way for people to express feelings quickly on social media.", role: "第一段主題句", type: "c1" }], grammar: "<strong>for sb to + V</strong> 為不定詞片語的受詞／邏輯主詞結構。", vocabIds: ["y112_v_066", "y112_v_067", "y112_v_068"] },
      { modelId: 'm1', modelTitle: '範文一（A2 程度）', pNum: 1, sNum: 2, en: "For example, a smiling face eases the tone of a short text message, while a laughing-crying face shows strong humor.", zh: "舉例來說，微笑表情能緩和簡訊語氣，而笑到流淚的表情則展現強烈幽默感。", chunks: [{ text: "For example, a smiling face eases the tone of a short text message, while a laughing-crying face shows strong humor.", role: "舉例對比句（while 表對照）", type: "c2" }], grammar: "<strong>while</strong> 連接兩個分句，對照不同表情符號的溝通效果。", vocabIds: ["y112_v_066", "y112_v_067", "y112_v_068"] },
      { modelId: 'm1', modelTitle: '範文一（A2 程度）', pNum: 2, sNum: 3, en: "However, a friend once misunderstood my plain message because of a different emoji choice, so checking tone or adding clear words helps avoid confusion.", zh: "然而，有位朋友曾因對表情符號的解讀不同而誤會我原本平淡的訊息，因此確認語氣或加上清楚文字有助於避免困擾。", chunks: [{ text: "However, a friend once misunderstood my plain message because of a different emoji choice, so checking tone or adding clear words helps avoid confusion.", role: "第二段經驗與化解方法", type: "c3" }], grammar: "<strong>However</strong> 表轉折，<strong>so</strong> 引出化解誤會的建議。", vocabIds: ["y112_v_066", "y112_v_067", "y112_v_068"] }
    ],
    discourseModels: {
      m1: {
        levelTag: '範文一（A2 程度）',
        overallStructure: "<strong>第一段：</strong>說明愛用原因與表情符號溝通功能；<strong>第二段：</strong>敘述誤解經驗並提出化解方法。",
        paragraphsBreakdown: [
          { paraTitle: "第一段：功能與舉例", internalLogic: "先點出快速傳情，再以微笑與笑哭表情舉例。" },
          { paraTitle: "第二段：誤解與解法", internalLogic: "分享溝通誤會經驗，並提出補充文字確認語意的作法。" }
        ]
      }
    }
  };

  window.GSAT_YEARS = window.GSAT_YEARS || {};
  window.GSAT_YEARS['112'] = {
    meta: { label: '112 學測英文' },
    sectionsMeta: SECTIONS_META,
    vocabSeed: VOCAB_SEED,
    questionsData: QUESTIONS_DATA,
    passagesData: PASSAGES_DATA,
    translationData: TRANSLATION_DATA,
    essayData: ESSAY_DATA
  };
})();
