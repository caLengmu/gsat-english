/**
 * =====================================================================
 * 【111 學測英文・完整年度題庫與解析資料】data/year-111.js
 * 可直接作為標準範本，依相同結構擴充 112、113 等其他年份。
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

  /* =====================================================================
   【老師自訂區 2：單字庫（依 11 大題順序排列，預設收錄Lv. 3 ～ Lv. 6 單字）】
   ===================================================================== */
const VOCAB_SEED = [
  // -------------------- ①詞彙題 (共 48 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_v02_1', sectionId: 'sec01_vocab', qNum: 2, word: 'assistant', syllables: 'as-sis-tant', pos: 'n.', cefr: 'Lv. 3', zh: '助理、助手', collocations: ['personal assistant (私人助理)', 'shop assistant (店員)'], context: "Jane is the best assistant I have ever had in my office." },
  { id: 'y111_v02_3', sectionId: 'sec01_vocab', qNum: 2, word: 'contribution', syllables: 'con-tri-bu-tion', pos: 'n.', cefr: 'Lv. 4', zh: '貢獻；捐獻', collocations: ['make a contribution to + N/V-ing (對…做出貢獻)'], context: "She made a significant contribution to medical research." },
  { id: 'y111_v02_4', sectionId: 'sec01_vocab', qNum: 2, word: 'politician', syllables: 'pol-i-ti-cian', pos: 'n.', cefr: 'Lv. 3', zh: '政治人物、政客', collocations: ['local politician (地方政要)'], context: "The politician promised to improve public transportation." },
  { id: 'y111_v03_1', sectionId: 'sec01_vocab', qNum: 3, word: 'puppet', syllables: 'pup-pet', pos: 'n.', cefr: 'Lv. 3', zh: '木偶、布袋戲偶', collocations: ['hand puppet show (布袋戲)', 'puppet theater (木偶劇團)'], context: "The temple hosted traditional Taiwanese operas and hand puppet shows." },
  { id: 'y111_v04_1', sectionId: 'sec01_vocab', qNum: 4, word: 'potentially', syllables: 'po-ten-tial-ly', pos: 'adv.', cefr: 'Lv. 4', zh: '潛在地、可能地', collocations: ['potentially fatal / dangerous (可能致命的／危險的)'], context: "The new vaccine was banned due to its potentially fatal side effects." },
  { id: 'y111_v04_2', sectionId: 'sec01_vocab', qNum: 4, word: 'fatal', syllables: 'fa-tal', pos: 'adj.', cefr: 'Lv. 4', zh: '致命的、毀滅性的', collocations: ['fatal side effects (致命副作用)', 'a fatal mistake (致命錯誤)'], context: "Ignoring safety rules on a construction site can be fatal." },
  { id: 'y111_v04_3', sectionId: 'sec01_vocab', qNum: 4, word: 'delicately', syllables: 'del-i-cate-ly', pos: 'adv.', cefr: 'Lv. 4', zh: '精緻地、微妙謹慎地', collocations: ['handle the issue delicately (謹慎處理問題)'], context: "The glass ornament was delicately carved by hand." },
  { id: 'y111_v04_4', sectionId: 'sec01_vocab', qNum: 4, word: 'ambiguously', syllables: 'am-big-u-ous-ly', pos: 'adv.', cefr: 'Lv. 4', zh: '模稜兩可地、含糊不清地', collocations: ['worded ambiguously (措辭含糊)'], context: "The contract was written so ambiguously that nobody understood it." },
  { id: 'y111_v04_5', sectionId: 'sec01_vocab', qNum: 4, word: 'optionally', syllables: 'op-tion-al-ly', pos: 'adv.', cefr: 'Lv. 5', zh: '可自由選擇地、非強制地', collocations: ['available optionally (可選配的)'], context: "Students may optionally submit an extra report for bonus points." },
  { id: 'y111_v05_1', sectionId: 'sec01_vocab', qNum: 5, word: 'tag', syllables: 'tag', pos: 'v./n.', cefr: 'Lv. 3', zh: '加標籤於、標記', collocations: ['tag photos with dates (為照片標註日期)', 'price tag (價格標籤)'], context: "Tagging the photos with dates and keywords helps you sort them easily." },
  { id: 'y111_v05_2', sectionId: 'sec01_vocab', qNum: 5, word: 'flock', syllables: 'flock', pos: 'v./n.', cefr: 'Lv. 3', zh: '群集、蜂擁而至；一群（鳥／羊）', collocations: ['flock to + 地點 (蜂擁前往…)', 'a flock of birds (一群鳥)'], context: "Tourists flock to the valley every spring to see cherry blossoms." },
  { id: 'y111_v05_3', sectionId: 'sec01_vocab', qNum: 5, word: 'snap', syllables: 'snap', pos: 'v.', cefr: 'Lv. 3', zh: '快速拍攝；啪地折斷', collocations: ['snap a photo (快拍一張照)', 'snap at sb (對某人厲聲說話)'], context: "She took out her phone and snapped a quick photo of the sunset." },
  { id: 'y111_v06_1', sectionId: 'sec01_vocab', qNum: 6, word: 'agreeable', syllables: 'a-gree-a-ble', pos: 'adj.', cefr: 'Lv. 4', zh: '隨和的、令人愉快的；同意的', collocations: ['an agreeable person (隨和好相處的人)', 'be agreeable to a plan (同意某計畫)'], context: "An agreeable person is usually pleasant and easy to get along with." },
  { id: 'y111_v06_2', sectionId: 'sec01_vocab', qNum: 6, word: 'enormous', syllables: 'e-nor-mous', pos: 'adj.', cefr: 'Lv. 4', zh: '巨大的、龐大的', collocations: ['enormous amount of time (大量的時間)'], context: "The project required an enormous amount of effort and patience." },
  { id: 'y111_v06_3', sectionId: 'sec01_vocab', qNum: 6, word: 'intimate', syllables: 'in-ti-mate', pos: 'adj.', cefr: 'Lv. 4', zh: '親密的、私人的；詳盡的', collocations: ['intimate friends (摯友)', 'intimate atmosphere (溫馨私密的氛圍)'], context: "They shared an intimate dinner with just a few close friends." },
  { id: 'y111_v06_4', sectionId: 'sec01_vocab', qNum: 6, word: 'ultimate', syllables: 'ul-ti-mate', pos: 'adj.', cefr: 'Lv. 5', zh: '最終的、極致的', collocations: ['ultimate goal (最終目標)'], context: "Our ultimate goal is to help students become independent learners." },
  { id: 'y111_v07_1', sectionId: 'sec01_vocab', qNum: 7, word: 'visible', syllables: 'vis-i-ble', pos: 'adj.', cefr: 'Lv. 3', zh: '看得見的、明顯的', collocations: ['barely visible to + 對象 (對…而言幾乎看不見)', 'visible to the naked eye (肉眼可見)'], context: "The entrance of the restaurant is barely visible to passersby." },
  { id: 'y111_v07_2', sectionId: 'sec01_vocab', qNum: 7, word: 'identical', syllables: 'i-den-ti-cal', pos: 'adj.', cefr: 'Lv. 4', zh: '完全相同的、一模一樣的', collocations: ['be identical to + N (與…完全相同)', 'identical twins (同卵雙胞胎)'], context: "The two dresses look almost identical in color and style." },
  { id: 'y111_v07_3', sectionId: 'sec01_vocab', qNum: 7, word: 'remarkable', syllables: 're-mark-a-ble', pos: 'adj.', cefr: 'Lv. 4', zh: '非凡的、引人注目的', collocations: ['a remarkable achievement (非凡的成就)'], context: "She has made remarkable progress in English over the past month." },
  { id: 'y111_v08_1', sectionId: 'sec01_vocab', qNum: 8, word: 'eventual', syllables: 'e-ven-tu-al', pos: 'adj.', cefr: 'Lv. 4', zh: '最終的、結果的', collocations: ['the eventual cost / outcome (最終花費／結果)'], context: "The original budget was NT$5,000, but the eventual cost was higher." },
  { id: 'y111_v08_2', sectionId: 'sec01_vocab', qNum: 8, word: 'moderate', syllables: 'mod-er-ate', pos: 'adj.', cefr: 'Lv. 4', zh: '適度的、溫和的、中等的', collocations: ['moderate exercise (適度運動)', 'at a moderate price (以公道的價格)'], context: "Doctors recommend thirty minutes of moderate exercise every day." },
  { id: 'y111_v08_3', sectionId: 'sec01_vocab', qNum: 8, word: 'absolute', syllables: 'ab-so-lute', pos: 'adj.', cefr: 'Lv. 4', zh: '絕對的、完全的', collocations: ['absolute silence (鴉雀無聲)', 'have absolute confidence in (對…有絕對信心)'], context: "The teacher demanded absolute silence during the mock exam." },
  { id: 'y111_v08_4', sectionId: 'sec01_vocab', qNum: 8, word: 'promising', syllables: 'prom-is-ing', pos: 'adj.', cefr: 'Lv. 4', zh: '有希望的、有前途的', collocations: ['a promising young scientist (前途看好的年輕科學家)'], context: "The initial results of the medical trial look very promising." },
  { id: 'y111_v09_1', sectionId: 'sec01_vocab', qNum: 9, word: 'quest', syllables: 'quest', pos: 'n.', cefr: 'Lv. 5', zh: '探索、追求、尋覓', collocations: ['go on a quest for + N (踏上尋找…的旅程)', 'in quest of (尋求…)'], context: "Adam decided to go on a quest for dinosaur fossils in South Dakota." },
  { id: 'y111_v09_2', sectionId: 'sec01_vocab', qNum: 9, word: 'fossil', syllables: 'fos-sil', pos: 'n.', cefr: 'Lv. 4', zh: '化石', collocations: ['dinosaur fossils (恐龍化石)', 'fossil fuels (化石燃料)'], context: "Scientists discovered well-preserved dinosaur fossils in the desert." },
  { id: 'y111_v10_1', sectionId: 'sec01_vocab', qNum: 10, word: 'blush', syllables: 'blush', pos: 'v./n.', cefr: 'Lv. 5', zh: '臉紅、泛紅', collocations: ['blush with embarrassment (羞紅了臉)', 'blush like a young bride (像年輕新娘般泛紅)'], context: "With pink cherry blossoms blooming, the valley blushes like a young bride." },
  { id: 'y111_v10_2', sectionId: 'sec01_vocab', qNum: 10, word: 'bounce', syllables: 'bounce', pos: 'v.', cefr: 'Lv. 4', zh: '彈跳、反彈', collocations: ['bounce back (迅速恢復、反彈)'], context: "The rubber ball bounced off the wall and rolled under the desk." },
  { id: 'y111_v10_3', sectionId: 'sec01_vocab', qNum: 10, word: 'polish', syllables: 'pol-ish', pos: 'v./n.', cefr: 'Lv. 4', zh: '擦亮、潤飾（文章）', collocations: ['polish one’s writing skills (潤飾寫作技巧)'], context: "Make sure to polish your English essay before handing it in." },
  { id: 'y111_v10_4', sectionId: 'sec01_vocab', qNum: 10, word: 'transfer', syllables: 'trans-fer', pos: 'v./n.', cefr: 'Lv. 4', zh: '轉移、轉學、轉乘', collocations: ['transfer data from A to B (將資料從A傳輸到B)'], context: "You can transfer the photos from your camera to your laptop." },
  { id: 'y111_ext_001', sectionId: 'sec01_vocab', qNum: 1, word: 'advanced', syllables: 'ad-vanced', pos: 'adj.', cefr: 'Lv. 3', zh: '先進的、進步的', collocations: ["have advanced considerably (已大幅進步演進)"], context: "When Jeffery doesn't feel like cooking, he often orders pizza online and has it delivered to his house. advanced delivered offered stretched" },
  { id: 'y111_ext_002', sectionId: 'sec01_vocab', qNum: 3, word: 'opera', syllables: 'op-er-a', pos: 'n.', cefr: 'Lv. 4', zh: '歌劇、戲劇', collocations: ["Taiwanese opera (歌仔戲)", "opera house (歌劇院)"], context: "The temple celebrated the Mazu Festival by hosting ten days of lion dances, Taiwanese operas, and traditional hand puppet shows. chat quiz puppet variety" },
  { id: 'y111_ext_003', sectionId: 'sec01_vocab', qNum: 3, word: 'chat', syllables: 'chat', pos: 'v./n.', cefr: 'Lv. 3', zh: '聊天、閒談', collocations: ["chat with neighbors comfortably (自在地與鄰居聊天)"], context: "The temple celebrated the Mazu Festival by hosting ten days of lion dances, Taiwanese operas, and traditional hand puppet shows. chat quiz puppet variety" },
  { id: 'y111_ext_004', sectionId: 'sec01_vocab', qNum: 3, word: 'variety', syllables: 'variety', pos: 'n./v./adj.', cefr: 'Lv. 3', zh: '（大考中心第 3 級詞彙）', collocations: ["variety (核心用法)"], context: "The temple celebrated the Mazu Festival by hosting ten days of lion dances, Taiwanese operas, and traditional hand puppet shows. chat quiz puppet variety" },
  { id: 'y111_ext_005', sectionId: 'sec01_vocab', qNum: 4, word: 'vaccine', syllables: 'vac-cine', pos: 'n.', cefr: 'Lv. 6', zh: '疫苗', collocations: ["develop a vaccine (研發疫苗)", "vaccine side effects (疫苗副作用)"], context: "The new vaccine was banned by the Food and Drug Administration due to its potentially fatal side effects. potentially delicately ambiguously optionally" },
  { id: 'y111_ext_006', sectionId: 'sec01_vocab', qNum: 4, word: 'ban', syllables: 'ban', pos: 'v./n.', cefr: 'Lv. 5', zh: '禁止、查禁；禁令', collocations: ["ban sth due to... (因…而禁止某物)", "a ban on smoking (禁菸令)"], context: "The new vaccine was banned by the Food and Drug Administration due to its potentially fatal side effects. potentially delicately ambiguously optionally" },
  { id: 'y111_ext_007', sectionId: 'sec01_vocab', qNum: 4, word: 'administration', syllables: 'ad-min-is-tra-tion', pos: 'n.', cefr: 'Lv. 5', zh: '行政管理、政府機構', collocations: ["Food and Drug Administration (食品藥物管理局)", "business administration (企業管理)"], context: "The new vaccine was banned by the Food and Drug Administration due to its potentially fatal side effects. potentially delicately ambiguously optionally" },
  { id: 'y111_ext_008', sectionId: 'sec01_vocab', qNum: 7, word: 'alley', syllables: 'al-ley', pos: 'n.', cefr: 'Lv. 3', zh: '小巷、弄堂', collocations: ["hidden in a small alley (深藏在小巷裡)", "blind alley (死胡同)"], context: "Hidden deep in a small alley among various tiny shops, the entrance of the Michelin star restaurant is barely visible to passersby. identical visible available remarkable" },
  { id: 'y111_ext_009', sectionId: 'sec01_vocab', qNum: 7, word: 'various', syllables: 'var-i-ous', pos: 'adj.', cefr: 'Lv. 3', zh: '各式各樣的、不同的', collocations: ["for various reasons (出於各種原因)", "various types of (各種類型的)"], context: "Hidden deep in a small alley among various tiny shops, the entrance of the Michelin star restaurant is barely visible to passersby. identical visible available remarkable" },
  { id: 'y111_ext_010', sectionId: 'sec01_vocab', qNum: 7, word: 'barely', syllables: 'bare-ly', pos: 'adv.', cefr: 'Lv. 3', zh: '幾乎不、僅僅', collocations: ["barely visible (幾乎看不見)", "barely enough (勉強足夠)"], context: "Hidden deep in a small alley among various tiny shops, the entrance of the Michelin star restaurant is barely visible to passersby. identical visible available remarkable" },
  { id: 'y111_ext_011', sectionId: 'sec01_vocab', qNum: 8, word: 'original', syllables: 'o-rig-i-nal', pos: 'adj./n.', cefr: 'Lv. 3', zh: '原本的、最初的；原作', collocations: ["original budget / plan (原本的預算／計畫)"], context: "The original budget for my round-island trip was NT$5,000, but the eventual cost is likely to be 50 percent higher. moderate absolute promising eventual" },
  { id: 'y111_ext_012', sectionId: 'sec01_vocab', qNum: 8, word: 'budget', syllables: 'budg-et', pos: 'n./v.', cefr: 'Lv. 3', zh: '預算', collocations: ["within / over budget (在預算內／超出預算)", "round-island trip budget (環島旅行預算)"], context: "The original budget for my round-island trip was NT$5,000, but the eventual cost is likely to be 50 percent higher. moderate absolute promising eventual" },
  { id: 'y111_ext_013', sectionId: 'sec01_vocab', qNum: 8, word: 'percent', syllables: 'per-cent', pos: 'n./adv.', cefr: 'Lv. 4', zh: '百分之…', collocations: ["50 percent higher (高出百分之五十)", "70 percent of the genes (百分之七十的基因)"], context: "The original budget for my round-island trip was NT$5,000, but the eventual cost is likely to be 50 percent higher. moderate absolute promising eventual" },
  { id: 'y111_ext_014', sectionId: 'sec01_vocab', qNum: 9, word: 'dinosaur', syllables: 'di-no-saur', pos: 'n.', cefr: 'Lv. 3', zh: '恐龍', collocations: ["dinosaur fossils (恐龍化石)", "extinct dinosaurs (滅絕的恐龍)"], context: "After watching a TV program on natural history, Adam decided to go on a quest for dinosaur fossils in South Dakota. trial route strike quest" },
  { id: 'y111_ext_015', sectionId: 'sec01_vocab', qNum: 9, word: 'route', syllables: 'route', pos: 'n./v./adj.', cefr: 'Lv. 4', zh: '（大考中心第 4 級詞彙）', collocations: ["route (核心用法)"], context: "After watching a TV program on natural history, Adam decided to go on a quest for dinosaur fossils in South Dakota. trial route strike quest" },
  { id: 'y111_ext_016', sectionId: 'sec01_vocab', qNum: 10, word: 'cherry', syllables: 'cher-ry', pos: 'n.', cefr: 'Lv. 3', zh: '櫻桃；櫻花樹', collocations: ["cherry blossoms (櫻花)"], context: "With pink cherry blossoms blooming everywhere, the valley blushes like a young bride under the bright spring sunshine. bounces blushes polishes transfers" },
  { id: 'y111_ext_017', sectionId: 'sec01_vocab', qNum: 10, word: 'blossom', syllables: 'blos-som', pos: 'n./v.', cefr: 'Lv. 4', zh: '花朵、花簇；開花', collocations: ["cherry blossoms (櫻花)", "in full blossom (盛開)"], context: "With pink cherry blossoms blooming everywhere, the valley blushes like a young bride under the bright spring sunshine. bounces blushes polishes transfers" },
  { id: 'y111_ext_018', sectionId: 'sec01_vocab', qNum: 10, word: 'bloom', syllables: 'bloom', pos: 'v./n.', cefr: 'Lv. 4', zh: '開花、綻放；花期', collocations: ["blossoms blooming everywhere (花朵處處盛開)", "in bloom (正在開花)"], context: "With pink cherry blossoms blooming everywhere, the valley blushes like a young bride under the bright spring sunshine. bounces blushes polishes transfers" },
  { id: 'y111_ext_019', sectionId: 'sec01_vocab', qNum: 10, word: 'bride', syllables: 'bride', pos: 'n.', cefr: 'Lv. 3', zh: '新娘', collocations: ["a young bride (年輕新娘)", "bride and groom (新娘與新郎)"], context: "With pink cherry blossoms blooming everywhere, the valley blushes like a young bride under the bright spring sunshine. bounces blushes polishes transfers" },

  // -------------------- ②綜合測驗(一) (共 25 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vc1_02', sectionId: 'sec02_cloze1', qNum: 11, word: 'concentrate', syllables: 'con-cen-trate', pos: 'v.', cefr: 'Lv. 4', zh: '集中、聚集；專注於', collocations: ['be concentrated in + 地點 (集中在某地)', 'concentrate on + N/V-ing (專心於…)'], context: "Most of the city's tech companies are concentrated in this science park." },
  { id: 'y111_vc1_03', sectionId: 'sec02_cloze1', qNum: 11, word: 'initiate', syllables: 'i-ni-ti-ate', pos: 'v.', cefr: 'Lv. 5', zh: '發起、創始、啟動', collocations: ['initiate a concept / project (發起一個概念／計畫)'], context: "The concept of book towns was initiated by Richard Booth in 1961." },
  { id: 'y111_vc1_04', sectionId: 'sec02_cloze1', qNum: 11, word: 'acknowledge', syllables: 'ac-knowl-edge', pos: 'v.', cefr: 'Lv. 5', zh: '承認、認可；致謝', collocations: ['acknowledge the importance of (認可…的重要性)'], context: "The author acknowledged the support of her family in the preface." },
  { id: 'y111_vc1_05', sectionId: 'sec02_cloze1', qNum: 11, word: 'manipulate', syllables: 'ma-nip-u-late', pos: 'v.', cefr: 'Lv. 5', zh: '操縱、控制；熟練操作', collocations: ['manipulate public opinion (操縱輿論)'], context: "The media should report facts fairly rather than manipulate readers." },
  { id: 'y111_vc1_06', sectionId: 'sec02_cloze1', qNum: 11, word: 'sustainable', syllables: 'sus-tain-a-ble', pos: 'adj.', cefr: 'Lv. 5', zh: '永續的、可持續發展的', collocations: ['sustainable rural development (永續鄉村發展)', 'sustainable energy (永續能源)'], context: "The small town soon became a model of sustainable rural development." },
  { id: 'y111_vc1_08', sectionId: 'sec02_cloze1', qNum: 13, word: 'steer', syllables: 'steer', pos: 'v.', cefr: 'Lv. 5', zh: '引導、掌舵、管理', collocations: ['organizations steered by volunteers (由志工帶領營運的組織)'], context: "Others have non-profit organizations steered by dedicated local volunteers." },
  { id: 'y111_vc1_09', sectionId: 'sec02_cloze1', qNum: 14, word: 'release', syllables: 're-lease', pos: 'n./v.', cefr: 'Lv. 3', zh: '新發行作品（新書／專輯）；釋放', collocations: ['discuss their latest releases (討論他們最新出版的作品)', 'press release (新聞稿)'], context: "Clunes holds a monthly book talk that hosts authors to discuss their latest releases." },
  { id: 'y111_vc1_10', sectionId: 'sec02_cloze1', qNum: 14, word: 'agenda', syllables: 'a-gen-da', pos: 'n.', cefr: 'Lv. 5', zh: '議程、待辦事項', collocations: ['on the agenda (在議程上、計畫中)'], context: "Environmental protection is high on the government's agenda this year." },
  { id: 'y111_vc1_11', sectionId: 'sec02_cloze1', qNum: 15, word: 'conform', syllables: 'con-form', pos: 'v.', cefr: 'Lv. 5', zh: '遵從、順應、符合', collocations: ['conform to rules / standards (遵守規範／符合標準)'], context: "All buildings in the historic district must conform to strict design rules." },
  { id: 'y111_vc1_12', sectionId: 'sec02_cloze1', qNum: 15, word: 'preserve', syllables: 'pre-serve', pos: 'v.', cefr: 'Lv. 4', zh: '保存、保護、維護', collocations: ['preserve the physical book (保存實體書)', 'preserve cultural heritage (保存文化遺產)'], context: "These towns highlight the importance of preserving the physical book." },
  { id: 'y111_vc1_13', sectionId: 'sec02_cloze1', qNum: 15, word: 'complement', syllables: 'com-ple-ment', pos: 'n./v.', cefr: 'Lv. 6', zh: '補充物、相輔相成之物（注意勿與 compliment 讚美混淆）', collocations: ['as a complement to + N (作為…的互補／補充)'], context: "Physical books serve as a wonderful complement to digital technology." },
  { id: 'y111_ext_020', sectionId: 'sec02_cloze1', qNum: 11, word: 'rural', syllables: 'ru-ral', pos: 'adj.', cefr: 'Lv. 4', zh: '鄉村的、農村的', collocations: ["a rural town (鄉村小鎮)", "rural development (鄉村發展)"], context: "A book town is a rural town in which second-hand and antiquarian bookshops are concentrated." },
  { id: 'y111_ext_021', sectionId: 'sec02_cloze1', qNum: 11, word: 'concept', syllables: 'con-cept', pos: 'n.', cefr: 'Lv. 4', zh: '概念、觀念', collocations: ["initiate a concept (發起一個概念)", "basic concept (基本概念)"], context: "The concept was initiated by Richard Booth, who opened the first second-hand bookshop in Hay-on-Wye, UK in 1961." },
  { id: 'y111_ext_022', sectionId: 'sec02_cloze1', qNum: 11, word: 'booth', syllables: 'booth', pos: 'n.', cefr: 'Lv. 5', zh: '攤位、亭子；（人名）布斯', collocations: ["information booth (服務台)", "phone booth (電話亭)"], context: "The concept was initiated by Richard Booth, who opened the first second-hand bookshop in Hay-on-Wye, UK in 1961." },
  { id: 'y111_ext_023', sectionId: 'sec02_cloze1', qNum: 11, word: 'hay', syllables: 'hay', pos: 'n.', cefr: 'Lv. 3', zh: '乾草', collocations: ["make hay (曬乾草)", "Hay-on-Wye (英國海伊書鎮)"], context: "The concept was initiated by Richard Booth, who opened the first second-hand bookshop in Hay-on-Wye, UK in 1961." },
  { id: 'y111_ext_024', sectionId: 'sec02_cloze1', qNum: 11, word: 'tourism', syllables: 'tour-ism', pos: 'n.', cefr: 'Lv. 3', zh: '觀光業、旅遊業', collocations: ["rural development and tourism (鄉村發展與觀光)", "ecotourism (生態旅遊)"], context: "Following him, many local people opened their own bookshops, and the small town soon became a model of sustainable rural development and tourism." },
  { id: 'y111_ext_025', sectionId: 'sec02_cloze1', qNum: 11, word: 'similarity', syllables: 'sim-i-lar-i-ty', pos: 'n.', cefr: 'Lv. 3', zh: '相似之處、類似性', collocations: ["where the similarities end (相似之處到此為止)"], context: "Although all book towns have a great number of bookshops, that's where the similarities end." },
  { id: 'y111_ext_026', sectionId: 'sec02_cloze1', qNum: 11, word: 'unique', syllables: 'u-nique', pos: 'adj.', cefr: 'Lv. 3', zh: '獨特的、獨一無二的', collocations: ["unique features / charms (獨特風貌／魅力)"], context: "Each of these towns shows unique features of its own." },
  { id: 'y111_ext_027', sectionId: 'sec02_cloze1', qNum: 11, word: 'volunteer', syllables: 'vol-un-teer', pos: 'n./v.', cefr: 'Lv. 4', zh: '志工、義工；自願做', collocations: ["steered by volunteers (由志工帶領營運)", "volunteer to help (自願幫忙)"], context: "Some have many small private shops, while others have organizations steered by volunteers." },
  { id: 'y111_ext_028', sectionId: 'sec02_cloze1', qNum: 11, word: 'attract', syllables: 'at-tract', pos: 'v.', cefr: 'Lv. 3', zh: '吸引、引起…的注意', collocations: ["attract visitors / tourists (吸引遊客)"], context: "Some even run regular activities to attract visitors. For example, an annual book festival is held in Hay-on-Wye. Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest releases." },
  { id: 'y111_ext_029', sectionId: 'sec02_cloze1', qNum: 11, word: 'annual', syllables: 'an-nu-al', pos: 'adj.', cefr: 'Lv. 4', zh: '每年的、年度的', collocations: ["an annual book festival (年度書展)", "annual event (年度盛事)"], context: "Some even run regular activities to attract visitors. For example, an annual book festival is held in Hay-on-Wye. Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest releases." },
  { id: 'y111_ext_030', sectionId: 'sec02_cloze1', qNum: 11, word: 'monthly', syllables: 'month-ly', pos: 'adj./adv.', cefr: 'Lv. 3', zh: '每月的、按月地', collocations: ["a monthly book talk (每月讀書座談會)"], context: "Some even run regular activities to attract visitors. For example, an annual book festival is held in Hay-on-Wye. Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest releases." },
  { id: 'y111_ext_031', sectionId: 'sec02_cloze1', qNum: 11, word: 'digital', syllables: 'dig-i-tal', pos: 'adj.', cefr: 'Lv. 4', zh: '數位的、數字的', collocations: ["digital reading (數位閱讀)", "digital technology (數位科技)"], context: "As digital reading is changing our traditional way of reading, book towns like Hay-on-Wye are particularly important to keep the printed word alive." },
  { id: 'y111_ext_032', sectionId: 'sec02_cloze1', qNum: 11, word: 'highlight', syllables: 'high-light', pos: 'v./n.', cefr: 'Lv. 5', zh: '凸顯、強調；最精彩部分', collocations: ["highlight the importance of (凸顯…的重要性)"], context: "The feel of a book, the smell, the weight, and the knowledge that a particular book might be more than a hundred years old — all these highlight the importance of preserving the physical book as a complement to technology." },
  { id: 'y111_ext_033', sectionId: 'sec02_cloze1', qNum: 11, word: 'physical', syllables: 'phys-i-cal', pos: 'adj.', cefr: 'Lv. 4', zh: '實體的、物質的；身體的', collocations: ["the physical book (實體書)", "physical health / skills (身體健康／體能技巧)"], context: "The feel of a book, the smell, the weight, and the knowledge that a particular book might be more than a hundred years old — all these highlight the importance of preserving the physical book as a complement to technology." },

  // -------------------- ③綜合測驗(二) (共 24 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vc2_01', sectionId: 'sec03_cloze2', qNum: 16, word: 'aesthetics', syllables: 'aes-thet-ics', pos: 'n.', cefr: 'Lv. 6', zh: '美學、審美觀', collocations: ['for reasons other than aesthetics (出於美學以外的原因)', 'modern aesthetics (現代美學)'], context: "Round windows are pleasant to the eye, but they were designed for reasons other than aesthetics." },
  { id: 'y111_vc2_03', sectionId: 'sec03_cloze2', qNum: 17, word: 'aviation', syllables: 'a-vi-a-tion', pos: 'n.', cefr: 'Lv. 6', zh: '航空、飛行', collocations: ['commercial aviation (民航／商業航空)', 'aviation safety (飛航安全)'], context: "In the early days of aviation, plane windows used to be square in shape." },
  { id: 'y111_vc2_05', sectionId: 'sec03_cloze2', qNum: 18, word: 'concentrate', syllables: 'con-cen-trate', pos: 'v.', cefr: 'Lv. 4', zh: '集中、聚集', collocations: ['where stress concentrates (應力集中的地方)'], context: "Scientists found that sharp corners are weak spots where stress concentrates." },
  { id: 'y111_vc2_06', sectionId: 'sec03_cloze2', qNum: 18, word: 'altitude', syllables: 'al-ti-tude', pos: 'n.', cefr: 'Lv. 6', zh: '高度、海拔', collocations: ['at high altitudes (在高海拔／高空處)', 'fly at higher altitudes (飛得更高)'], context: "The problem intensifies when airplanes fly at higher altitudes." },
  { id: 'y111_vc2_07', sectionId: 'sec03_cloze2', qNum: 18, word: 'intensify', syllables: 'in-ten-si-fy', pos: 'v.', cefr: 'Lv. 5', zh: '加劇、增強、強化', collocations: ['intensify the problem / pressure (加劇問題／壓力)'], context: "When the storm hit, the wind and rain quickly intensified." },
  { id: 'y111_vc2_10', sectionId: 'sec03_cloze2', qNum: 20, word: 'distribute', syllables: 'dis-trib-ute', pos: 'v.', cefr: 'Lv. 4', zh: '分配、分佈', collocations: ['distribute stress evenly (均勻分散應力)', 'distribute resources (分配資源)'], context: "Curved windows distribute stress around more evenly than sharp corners." },
  { id: 'y111_vc2_12', sectionId: 'sec03_cloze2', qNum: 20, word: 'tolerate', syllables: 'tol-er-ate', pos: 'v.', cefr: 'Lv. 4', zh: '承受、忍受、容忍', collocations: ['tolerate extreme pressure / differences (承受極端壓力／差異)'], context: "Materials used in aircraft must tolerate extreme pressure changes." },
  { id: 'y111_ext_034', sectionId: 'sec03_cloze2', qNum: 16, word: 'airline', syllables: 'air-line', pos: 'n.', cefr: 'Lv. 3', zh: '航空公司', collocations: ["airline passengers (搭機乘客)"], context: "Airline passengers may have noticed that all plane windows have rounded edges, instead of the hard corners commonly found in our house." },
  { id: 'y111_ext_035', sectionId: 'sec03_cloze2', qNum: 16, word: 'passenger', syllables: 'pas-sen-ger', pos: 'n.', cefr: 'Lv. 3', zh: '乘客、旅客', collocations: ["airline passengers (搭機乘客)"], context: "Airline passengers may have noticed that all plane windows have rounded edges, instead of the hard corners commonly found in our house." },
  { id: 'y111_ext_036', sectionId: 'sec03_cloze2', qNum: 16, word: 'mysterious', syllables: 'mys-te-ri-ous', pos: 'adj.', cefr: 'Lv. 4', zh: '神秘的、難以解釋的', collocations: ["mysteriously broke apart (神秘地解體)"], context: "Then as commercial air travel became popular in the 1950s and airplanes began flying higher and faster, three planes mysteriously broke apart in midair." },
  { id: 'y111_ext_037', sectionId: 'sec03_cloze2', qNum: 16, word: 'apart', syllables: 'a-part', pos: 'adv./adj.', cefr: 'Lv. 3', zh: '分開、成碎片', collocations: ["break apart in midair (在半空中解體)", "tell A and B apart (區分 A 與 B)"], context: "Then as commercial air travel became popular in the 1950s and airplanes began flying higher and faster, three planes mysteriously broke apart in midair." },
  { id: 'y111_ext_038', sectionId: 'sec03_cloze2', qNum: 16, word: 'scientist', syllables: 'sci-en-tist', pos: 'n.', cefr: 'Lv. 3', zh: '科學家', collocations: ["scientists found that... (科學家發現…)"], context: "The cause? Square windows. Scientists found that sharp corners are natural weak spots where stress concentrates." },
  { id: 'y111_ext_039', sectionId: 'sec03_cloze2', qNum: 16, word: 'disaster', syllables: 'dis-as-ter', pos: 'n.', cefr: 'Lv. 4', zh: '災難、禍患', collocations: ["spell disaster (招致災難)", "natural disaster (天災)"], context: "When subjected to repeated pressurization high in the sky, the four corners on a square window may spell disaster." },
  { id: 'y111_ext_040', sectionId: 'sec03_cloze2', qNum: 16, word: 'curve', syllables: 'curve', pos: 'v./n.', cefr: 'Lv. 4', zh: '彎曲；曲線、弧形', collocations: ["curved windows (弧形窗戶)"], context: "Curved windows, on the other hand, distribute stress around more evenly, reducing the likelihood of cracks or breaks." },
  { id: 'y111_ext_041', sectionId: 'sec03_cloze2', qNum: 16, word: 'reduce', syllables: 're-duce', pos: 'v.', cefr: 'Lv. 3', zh: '減少、降低', collocations: ["reduce the likelihood of (降低…的可能性)", "reduce impact / activity (降低衝擊／活性)"], context: "Curved windows, on the other hand, distribute stress around more evenly, reducing the likelihood of cracks or breaks." },
  { id: 'y111_ext_042', sectionId: 'sec03_cloze2', qNum: 16, word: 'likelihood', syllables: 'like-li-hood', pos: 'n.', cefr: 'Lv. 5', zh: '可能性、機率', collocations: ["reduce the likelihood of cracks (降低產生裂縫的機率)"], context: "Curved windows, on the other hand, distribute stress around more evenly, reducing the likelihood of cracks or breaks." },
  { id: 'y111_ext_043', sectionId: 'sec03_cloze2', qNum: 16, word: 'crack', syllables: 'crack', pos: 'n./v.', cefr: 'Lv. 4', zh: '裂縫、裂痕；破裂', collocations: ["cracks or breaks (裂縫或斷裂)"], context: "Curved windows, on the other hand, distribute stress around more evenly, reducing the likelihood of cracks or breaks." },
  { id: 'y111_ext_044', sectionId: 'sec03_cloze2', qNum: 16, word: 'circular', syllables: 'cir-cu-lar', pos: 'adj.', cefr: 'Lv. 4', zh: '圓形的、環形的', collocations: ["circular shapes (圓形結構)"], context: "Circular shapes are also stronger and resist deformation, and therefore can tolerate extreme differences in pressure inside and outside of an aircraft." },
  { id: 'y111_ext_045', sectionId: 'sec03_cloze2', qNum: 16, word: 'resist', syllables: 're-sist', pos: 'v.', cefr: 'Lv. 3', zh: '抵抗、抗拒、耐得住', collocations: ["resist deformation (抗變形)", "resist the urging of (抗拒…的敦促)"], context: "Circular shapes are also stronger and resist deformation, and therefore can tolerate extreme differences in pressure inside and outside of an aircraft." },
  { id: 'y111_ext_046', sectionId: 'sec03_cloze2', qNum: 16, word: 'extreme', syllables: 'ex-treme', pos: 'adj./n.', cefr: 'Lv. 3', zh: '極端的、極度的', collocations: ["extreme differences in pressure (極端氣壓差)"], context: "Circular shapes are also stronger and resist deformation, and therefore can tolerate extreme differences in pressure inside and outside of an aircraft." },
  { id: 'y111_ext_047', sectionId: 'sec03_cloze2', qNum: 16, word: 'innovation', syllables: 'in-no-va-tion', pos: 'n.', cefr: 'Lv. 5', zh: '創新、革新', collocations: ["a major safety innovation (重大的安全創新)"], context: "Thus, round windows are a major safety innovation that keeps planes from disintegrating mid-flight. They are also used on ships and spacecraft for their greater structural integrity." },
  { id: 'y111_ext_048', sectionId: 'sec03_cloze2', qNum: 16, word: 'spacecraft', syllables: 'space-craft', pos: 'n.', cefr: 'Lv. 6', zh: '太空船、宇宙飛船', collocations: ["ships and spacecraft (船艦與太空船)"], context: "Thus, round windows are a major safety innovation that keeps planes from disintegrating mid-flight. They are also used on ships and spacecraft for their greater structural integrity." },
  { id: 'y111_ext_049', sectionId: 'sec03_cloze2', qNum: 16, word: 'structural', syllables: 'struc-tur-al', pos: 'adj.', cefr: 'Lv. 5', zh: '結構上的、建築的', collocations: ["structural integrity (結構完整性)"], context: "Thus, round windows are a major safety innovation that keeps planes from disintegrating mid-flight. They are also used on ships and spacecraft for their greater structural integrity." },
  { id: 'y111_ext_050', sectionId: 'sec03_cloze2', qNum: 16, word: 'integrity', syllables: 'in-teg-ri-ty', pos: 'n.', cefr: 'Lv. 5', zh: '完整性、健全性；正直', collocations: ["structural integrity (結構完整性)"], context: "Thus, round windows are a major safety innovation that keeps planes from disintegrating mid-flight. They are also used on ships and spacecraft for their greater structural integrity." },

  // -------------------- ④文意選填 (共 31 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vb1_02', sectionId: 'sec04_banked', qNum: 21, word: 'daring', syllables: 'dar-ing', pos: 'adj.', cefr: 'Lv. 3', zh: '大膽的、勇敢無畏的', collocations: ['daring actions / rescue (大膽的行動／救援)'], context: "The stunt performer is paid to do daring actions too risky for regular actors." },
  { id: 'y111_vb1_03', sectionId: 'sec04_banked', qNum: 21, word: 'deem', syllables: 'deem', pos: 'v.', cefr: 'Lv. 6', zh: '認為、視為（常用被動 be deemed + adj.）', collocations: ['be deemed too risky (被認為太過冒險)', 'deem it necessary to + V (認為有必要做…)'], context: "Those scenes were deemed too risky for the lead actor to perform." },
  { id: 'y111_vb1_04', sectionId: 'sec04_banked', qNum: 21, word: 'risky', syllables: 'risk-y', pos: 'adj.', cefr: 'Lv. 5', zh: '冒險的、有風險的', collocations: ['too risky to perform (太危險而不適合親自演出)'], context: "Jumping from tall buildings is far too risky without proper safety gear." },
  { id: 'y111_vb1_05', sectionId: 'sec04_banked', qNum: 22, word: 'emerge', syllables: 'e-merge', pos: 'v.', cefr: 'Lv. 4', zh: '出現、浮現、興起', collocations: ['emerge out of necessity (出於必要而誕生)', 'emerge from the shadows (從暗處現身)'], context: "Stunt work emerged out of necessity over time as films became more action-packed." },
  { id: 'y111_vb1_06', sectionId: 'sec04_banked', qNum: 22, word: 'necessity', syllables: 'ne-ces-si-ty', pos: 'n.', cefr: 'Lv. 3', zh: '必要性、必需品', collocations: ['out of necessity (出於必要、迫於無奈)', 'basic necessities (基本生活必需品)'], context: "Many great inventions were created out of necessity." },
  { id: 'y111_vb1_08', sectionId: 'sec04_banked', qNum: 23, word: 'desperate', syllables: 'des-per-ate', pos: 'adj.', cefr: 'Lv. 4', zh: '不顧一切的、走投無路的；極度渴望的', collocations: ['desperate enough to do sth (走投無路而甘願做某事)', 'be desperate for + N (極度渴望…)'], context: "Producers would hire anyone crazy or desperate enough to take the dangerous job." },
  { id: 'y111_vb1_10', sectionId: 'sec04_banked', qNum: 25, word: 'severe', syllables: 'se-vere', pos: 'adj.', cefr: 'Lv. 4', zh: '嚴重的、劇烈的；嚴厲的', collocations: ['suffer light or severe injuries (受到輕傷或重傷)', 'severe weather (惡劣天氣)'], context: "Almost all early stunt performers suffered light or severe injuries." },
  { id: 'y111_vb1_12', sectionId: 'sec04_banked', qNum: 26, word: 'dedicated', syllables: 'ded-i-cat-ed', pos: 'adj.', cefr: 'Lv. 5', zh: '專職的、專用的；全心投入的', collocations: ['dedicated stunt people (專職特技演員)', 'be dedicated to + N/V-ing (致力於…)'], context: "Action films required dedicated professionals trained specifically for dangerous scenes." },
  { id: 'y111_vb1_14', sectionId: 'sec04_banked', qNum: 28, word: 'witness', syllables: 'wit-ness', pos: 'v./n.', cefr: 'Lv. 4', zh: '見證、目擊；目擊者', collocations: ['witness the development of (見證…的發展)'], context: "The 1960s and '70s witnessed the development of most modern stunt technology." },
  { id: 'y111_vb1_15', sectionId: 'sec04_banked', qNum: 28, word: 'evolve', syllables: 'e-volve', pos: 'v.', cefr: 'Lv. 5', zh: '演變、進化、逐步發展', collocations: ['evolve into + N (演變成…)', 'continue to evolve (持續演進)'], context: "Stunt technology has continued to evolve into the present day." },
  { id: 'y111_vb1_17', sectionId: 'sec04_banked', qNum: 30, word: 'realism', syllables: 're-al-ism', pos: 'n.', cefr: 'Lv. 5', zh: '真實感、寫實主義', collocations: ['demand for realism (對真實感的需求)'], context: "Audiences still appreciate the realism of an actual stunt over computer graphics." },
  { id: 'y111_vb1_18', sectionId: 'sec04_banked', qNum: 30, word: 'sensation', syllables: 'sen-sa-tion', pos: 'n.', cefr: 'Lv. 5', zh: '感覺、刺激感；轟動', collocations: ['thrilling sensation (令人腎上腺素飆升的刺激感)', 'cause a sensation (引起轟動)'], context: "Nothing beats the thrilling sensation of watching a real stunt performed live." },
  { id: 'y111_ext_051', sectionId: 'sec04_banked', qNum: 21, word: 'perform', syllables: 'per-form', pos: 'v.', cefr: 'Lv. 3', zh: '執行、表演、演出', collocations: ["perform dangerous acts / stunts (執行危險動作／表演特技)"], context: "A stunt person is a man or a woman who performs dangerous acts, usually in the television or movie industry." },
  { id: 'y111_ext_052', sectionId: 'sec04_banked', qNum: 21, word: 'including', syllables: 'in-clud-ing', pos: 'prep.', cefr: 'Lv. 4', zh: '包括、包含', collocations: ["including jumping from heights (包括從高處跳下)"], context: "In this line of work, the person is paid to do daring actions that are deemed too risky for the regular actor to perform, including jumping from heights, crashing cars, or fighting with weapons." },
  { id: 'y111_ext_053', sectionId: 'sec04_banked', qNum: 21, word: 'crash', syllables: 'crash', pos: 'v./n.', cefr: 'Lv. 3', zh: '撞擊、墜毀；車禍', collocations: ["crashing cars (撞車)"], context: "In this line of work, the person is paid to do daring actions that are deemed too risky for the regular actor to perform, including jumping from heights, crashing cars, or fighting with weapons." },
  { id: 'y111_ext_054', sectionId: 'sec04_banked', qNum: 21, word: 'weapon', syllables: 'weap-on', pos: 'n.', cefr: 'Lv. 3', zh: '武器、兵器', collocations: ["fighting with weapons (持武器打鬥)", "weapons and finery (武器與華服)"], context: "In this line of work, the person is paid to do daring actions that are deemed too risky for the regular actor to perform, including jumping from heights, crashing cars, or fighting with weapons." },
  { id: 'y111_ext_055', sectionId: 'sec04_banked', qNum: 21, word: 'injure', syllables: 'in-jure', pos: 'v.', cefr: 'Lv. 4', zh: '使受傷、損害', collocations: ["begin to get injured (開始受傷)"], context: "Stunt work emerged out of necessity over time. In the early days of the film industry, actors themselves shot acrobatic acts and dangerous scenes, until they began to get injured." },
  { id: 'y111_ext_056', sectionId: 'sec04_banked', qNum: 21, word: 'professional', syllables: 'pro-fes-sion-al', pos: 'adj./n.', cefr: 'Lv. 4', zh: '專業的、職業的；專業人士', collocations: ["professional crew members / judoka (專業工作人員／職業柔道選手)"], context: "There were, however, no professional crew members to perform impressive stunts at that time. If something dangerous needed to be done for a scene, the producers would hire anyone crazy or desperate enough to do it." },
  { id: 'y111_ext_057', sectionId: 'sec04_banked', qNum: 21, word: 'crew', syllables: 'crew', pos: 'n.', cefr: 'Lv. 3', zh: '全體工作人員、機組人員', collocations: ["crew members (工作人員)"], context: "There were, however, no professional crew members to perform impressive stunts at that time. If something dangerous needed to be done for a scene, the producers would hire anyone crazy or desperate enough to do it." },
  { id: 'y111_ext_058', sectionId: 'sec04_banked', qNum: 21, word: 'producer', syllables: 'pro-duc-er', pos: 'n.', cefr: 'Lv. 3', zh: '製片人、生產者', collocations: ["movie producers (電影製片人)"], context: "There were, however, no professional crew members to perform impressive stunts at that time. If something dangerous needed to be done for a scene, the producers would hire anyone crazy or desperate enough to do it." },
  { id: 'y111_ext_059', sectionId: 'sec04_banked', qNum: 21, word: 'hire', syllables: 'hire', pos: 'v./n.', cefr: 'Lv. 3', zh: '雇用、聘請；租用', collocations: ["hire anyone crazy enough to do it (雇用任何夠瘋狂的人來做)"], context: "There were, however, no professional crew members to perform impressive stunts at that time. If something dangerous needed to be done for a scene, the producers would hire anyone crazy or desperate enough to do it." },
  { id: 'y111_ext_060', sectionId: 'sec04_banked', qNum: 21, word: 'suffer', syllables: 'suf-fer', pos: 'v.', cefr: 'Lv. 3', zh: '遭受、蒙受、受苦', collocations: ["suffer light or severe injuries (受到輕傷或重傷)"], context: "These people were not trained to perform stunts, so they often tried out things for the first time during the actual shooting. They had to learn from their own mistakes, which cost some their lives, and almost all suffered light or severe injuries." },
  { id: 'y111_ext_061', sectionId: 'sec04_banked', qNum: 21, word: 'injury', syllables: 'in-ju-ry', pos: 'n.', cefr: 'Lv. 3', zh: '傷害、受傷', collocations: ["light or severe injuries (輕傷或重傷)", "injuries due to falling objects (掉落物造成的傷害)"], context: "These people were not trained to perform stunts, so they often tried out things for the first time during the actual shooting. They had to learn from their own mistakes, which cost some their lives, and almost all suffered light or severe injuries." },
  { id: 'y111_ext_062', sectionId: 'sec04_banked', qNum: 21, word: 'audience', syllables: 'au-di-ence', pos: 'n.', cefr: 'Lv. 3', zh: '觀眾、聽眾', collocations: ["audiences developed a taste for... (觀眾培養出對…的喜愛)"], context: "Beginning around 1910, audiences developed a taste for serial action movies, which called for the use of dedicated stunt people to perform in dangerous scenes." },
  { id: 'y111_ext_063', sectionId: 'sec04_banked', qNum: 21, word: 'serial', syllables: 'se-ri-al', pos: 'adj./n.', cefr: 'Lv. 6', zh: '系列的、連續的；連續劇', collocations: ["serial action movies (系列動作電影)"], context: "Beginning around 1910, audiences developed a taste for serial action movies, which called for the use of dedicated stunt people to perform in dangerous scenes." },
  { id: 'y111_ext_064', sectionId: 'sec04_banked', qNum: 21, word: 'demand', syllables: 'de-mand', pos: 'n./v.', cefr: 'Lv. 4', zh: '需求、要求', collocations: ["a demand for realism (對真實感的需求)", "such demand increased (這樣的需求增加)"], context: "Such demand increased with the rise of western movies, and many cowboys with masterful skills on horseback found a new career as a stunt person. Tom Mix and Yakima Canutt were among the most famous." },
  { id: 'y111_ext_065', sectionId: 'sec04_banked', qNum: 21, word: 'career', syllables: 'ca-reer', pos: 'n.', cefr: 'Lv. 3', zh: '職業生涯、事業', collocations: ["find a new career as... (找到作為…的新職業生涯)"], context: "Such demand increased with the rise of western movies, and many cowboys with masterful skills on horseback found a new career as a stunt person. Tom Mix and Yakima Canutt were among the most famous." },
  { id: 'y111_ext_066', sectionId: 'sec04_banked', qNum: 21, word: 'bullet', syllables: 'bul-let', pos: 'n.', cefr: 'Lv. 3', zh: '子彈', collocations: ["bullet squibs (子彈爆破裝置)"], context: "The 1960s and '70s witnessed the development of most modern stunt technology, like air rams and bullet squibs. That technology has continued to evolve into the present." },
  { id: 'y111_ext_067', sectionId: 'sec04_banked', qNum: 21, word: 'generate', syllables: 'gen-er-ate', pos: 'v.', cefr: 'Lv. 5', zh: '產生、生成', collocations: ["computer generated imagery (電腦合成影像)"], context: "Today, CGI (computer generated imagery) is widely used in filmmaking, and it is now possible to create very lifelike scenes without using real stunt people." },
  { id: 'y111_ext_068', sectionId: 'sec04_banked', qNum: 21, word: 'thrill', syllables: 'thrill', pos: 'v./n.', cefr: 'Lv. 5', zh: '使激動、使興奮；刺激感', collocations: ["thrilling sensation (驚險刺激感)"], context: "However, CGI has difficulties of its own, and there will always be a demand for the realism and thrilling sensation of an actual stunt. So the stunt industry is probably in no immediate danger of dying off." },
  { id: 'y111_ext_069', sectionId: 'sec04_banked', qNum: 21, word: 'immediate', syllables: 'im-me-di-ate', pos: 'adj.', cefr: 'Lv. 3', zh: '立即的、眼前的', collocations: ["in no immediate danger of (短期內沒有…的危險)"], context: "However, CGI has difficulties of its own, and there will always be a demand for the realism and thrilling sensation of an actual stunt. So the stunt industry is probably in no immediate danger of dying off." },

  // -------------------- ⑤篇章結構 (共 24 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vd1_02', sectionId: 'sec05_discourse', qNum: 31, word: 'originate', syllables: 'o-rig-i-nate', pos: 'v.', cefr: 'Lv. 6', zh: '起源於、發源於', collocations: ['originate from + N (起源於…)', 'originate in + 地點/時間 (發源於…)'], context: "Originating from the Chinese Ghost Festival, Obon has become a time of family reunion." },
  { id: 'y111_vd1_03', sectionId: 'sec05_discourse', qNum: 31, word: 'reunion', syllables: 're-un-ion', pos: 'n.', cefr: 'Lv. 4', zh: '團聚、重逢', collocations: ['family reunion (家庭團聚)', 'class reunion (同學會)'], context: "During Obon, many people travel back to their hometowns for a family reunion." },
  { id: 'y111_vd1_05', sectionId: 'sec05_discourse', qNum: 32, word: 'cemetery', syllables: 'cem-e-ter-y', pos: 'n.', cefr: 'Lv. 5', zh: '墓地、公墓', collocations: ['visit the cemetery (掃墓、前往墓園)'], context: "Some people also visit the cemetery to clean up the family graves." },
  { id: 'y111_vd1_06', sectionId: 'sec05_discourse', qNum: 32, word: 'ancestor', syllables: 'an-ces-tor', pos: 'n.', cefr: 'Lv. 4', zh: '祖先、先人', collocations: ['pray for their ancestors (為祖先祈福)'], context: "Families gather to clean the graves and pray for their ancestors." },
  { id: 'y111_vd1_08', sectionId: 'sec05_discourse', qNum: 32, word: 'offering', syllables: 'of-fer-ing', pos: 'n.', cefr: 'Lv. 5', zh: '祭品、供品；提供物', collocations: ['food offerings (食物供品)', 'make an offering (獻上供品)'], context: "Paper lanterns and offerings are sent floating down rivers." },
  { id: 'y111_vd1_10', sectionId: 'sec05_discourse', qNum: 33, word: 'rhythm', syllables: 'rhyth-m', pos: 'n.', cefr: 'Lv. 4', zh: '節奏、韻律', collocations: ['based on the rhythms of taiko drums (以太鼓的節奏為基礎)'], context: "The style of the dances is normally based on the rhythms of taiko drums." },
  { id: 'y111_vd1_11', sectionId: 'sec05_discourse', qNum: 33, word: 'banner', syllables: 'ban-ner', pos: 'n.', cefr: 'Lv. 5', zh: '橫幅、旗幟、布條', collocations: ['lanterns and banners strung all around (四周掛滿燈籠與旗幟)'], context: "Performers usually play on a tall stage with lanterns and banners strung all around." },
  { id: 'y111_vd1_12', sectionId: 'sec05_discourse', qNum: 33, word: 'participant', syllables: 'par-tic-i-pant', pos: 'n.', cefr: 'Lv. 5', zh: '參與者、參加人員', collocations: ['participants dressed in kimonos (身穿和服的參與者)'], context: "Participants are encouraged to dance to the music around the stage." },
  { id: 'y111_ext_070', sectionId: 'sec05_discourse', qNum: 31, word: 'honor', syllables: 'hon-or', pos: 'v./n.', cefr: 'Lv. 3', zh: '緬懷、向…致敬；榮譽', collocations: ["honor the spirits of the dead (緬懷亡靈)"], context: "Obon, or the Bon Festival, is a Japanese holiday that honors the spirits of the dead. Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion." },
  { id: 'y111_ext_071', sectionId: 'sec05_discourse', qNum: 31, word: 'annual', syllables: 'an-nu-al', pos: 'adj.', cefr: 'Lv. 4', zh: '每年的、年度的', collocations: ["an annual book festival (年度書展)", "annual event (年度盛事)"], context: "Obon, or the Bon Festival, is a Japanese holiday that honors the spirits of the dead. Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion." },
  { id: 'y111_ext_072', sectionId: 'sec05_discourse', qNum: 31, word: 'evolve', syllables: 'e-volve', pos: 'v.', cefr: 'Lv. 5', zh: '演變、進化、發展', collocations: ["evolve into + N (演變成…)", "evolve from A to B (從 A 演變到 B)"], context: "Obon, or the Bon Festival, is a Japanese holiday that honors the spirits of the dead. Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion." },
  { id: 'y111_ext_073', sectionId: 'sec05_discourse', qNum: 31, word: 'hometown', syllables: 'home-town', pos: 'n.', cefr: 'Lv. 3', zh: '家鄉、故鄉', collocations: ["travel back to their hometowns (返回家鄉)"], context: "The festival usually lasts for four to five days in August. During this period, many people travel back to their hometowns and spend time with loved ones, both past and present." },
  { id: 'y111_ext_074', sectionId: 'sec05_discourse', qNum: 31, word: 'celebration', syllables: 'cel-e-bra-tion', pos: 'n.', cefr: 'Lv. 4', zh: '慶祝活動、慶典', collocations: ["celebration begins with... (慶祝活動以…揭開序幕)"], context: "Though not a national holiday, Obon is surely one of the most traditional events of the year. Celebration often begins with mukaebi (welcoming fire), during which people make a small bonfire in front of their house to guide spirits upon their return back home." },
  { id: 'y111_ext_075', sectionId: 'sec05_discourse', qNum: 31, word: 'grave', syllables: 'grave', pos: 'n./adj.', cefr: 'Lv. 4', zh: '墳墓；嚴肅的', collocations: ["clean up the family graves (打掃家族墳墓)"], context: "Some people also visit the cemetery to clean up the family graves and pray for their ancestors. Food offerings are presented at house altars and temples." },
  { id: 'y111_ext_076', sectionId: 'sec05_discourse', qNum: 31, word: 'cucumber', syllables: 'cu-cum-ber', pos: 'n.', cefr: 'Lv. 6', zh: '小黃瓜、黃瓜', collocations: ["horses made of cucumbers (小黃瓜做成的馬)"], context: "Some regions prepare horses made of cucumbers and cows made of eggplants, hoping that the spirits will come back to Earth quickly, on a horse, and leave slowly, riding the cow." },
  { id: 'y111_ext_077', sectionId: 'sec05_discourse', qNum: 31, word: 'float', syllables: 'float', pos: 'v./n.', cefr: 'Lv. 3', zh: '漂浮、飄動', collocations: ["send lanterns floating down rivers (放水燈順河漂流)"], context: "Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off. Paper lanterns and offerings are sent floating down rivers to accompany the ancestors back to their resting place." },
  { id: 'y111_ext_078', sectionId: 'sec05_discourse', qNum: 31, word: 'accompany', syllables: 'ac-com-pa-ny', pos: 'v.', cefr: 'Lv. 4', zh: '陪伴、伴隨', collocations: ["accompany the ancestors back (陪伴祖先回去)"], context: "Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off. Paper lanterns and offerings are sent floating down rivers to accompany the ancestors back to their resting place." },
  { id: 'y111_ext_079', sectionId: 'sec05_discourse', qNum: 31, word: 'organize', syllables: 'or-ga-nize', pos: 'v.', cefr: 'Lv. 3', zh: '舉辦、組織、籌備', collocations: ["organize bon-odori dances (舉辦盆踊舞活動)"], context: "Many areas will also organize bon-odori dances. The style of the dances varies from region to region but is normally based on the rhythms of taiko drums." },
  { id: 'y111_ext_080', sectionId: 'sec05_discourse', qNum: 31, word: 'vary', syllables: 'var-y', pos: 'v.', cefr: 'Lv. 3', zh: '變化、有所不同', collocations: ["vary from region to region (因地區而異)", "vary with age and gender (隨年齡與性別變化)"], context: "Many areas will also organize bon-odori dances. The style of the dances varies from region to region but is normally based on the rhythms of taiko drums." },
  { id: 'y111_ext_081', sectionId: 'sec05_discourse', qNum: 31, word: 'normal', syllables: 'nor-mal', pos: 'adj./n.', cefr: 'Lv. 3', zh: '正常的、通常的', collocations: ["normally based on... (通常是以…為基礎)"], context: "Many areas will also organize bon-odori dances. The style of the dances varies from region to region but is normally based on the rhythms of taiko drums." },
  { id: 'y111_ext_082', sectionId: 'sec05_discourse', qNum: 31, word: 'performer', syllables: 'per-form-er', pos: 'n.', cefr: 'Lv. 5', zh: '表演者、演出人員', collocations: ["performers play on a tall stage (表演者在高台上演奏)"], context: "Performers usually play on a tall stage with lanterns and banners strung all around. Participants, often dressed in light cotton kimonos, are encouraged to dance to the music around the stage." },
  { id: 'y111_ext_083', sectionId: 'sec05_discourse', qNum: 31, word: 'cotton', syllables: 'cot-ton', pos: 'n./adj.', cefr: 'Lv. 3', zh: '棉花、棉布；棉質的', collocations: ["light cotton kimonos (輕便棉質和服)"], context: "Performers usually play on a tall stage with lanterns and banners strung all around. Participants, often dressed in light cotton kimonos, are encouraged to dance to the music around the stage." },
  { id: 'y111_ext_084', sectionId: 'sec05_discourse', qNum: 31, word: 'original', syllables: 'o-rig-i-nal', pos: 'adj./n.', cefr: 'Lv. 3', zh: '原本的、最初的；原作', collocations: ["original budget / plan (原本的預算／計畫)"], context: "Such festive activities are usually held in parks, temples, and other public places around Japan. Originally dedicated to the deceased, the dances have now become a symbol of the summer festival themselves." },
  { id: 'y111_ext_085', sectionId: 'sec05_discourse', qNum: 31, word: 'dedicate', syllables: 'ded-i-cate', pos: 'v.', cefr: 'Lv. 5', zh: '奉獻、獻給、致力於', collocations: ["dedicated to the deceased (獻給亡者的)"], context: "Such festive activities are usually held in parks, temples, and other public places around Japan. Originally dedicated to the deceased, the dances have now become a symbol of the summer festival themselves." },

  // -------------------- ⑥閱讀測驗(一) (共 35 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vr1_02', sectionId: 'sec06_reading1', qNum: 35, word: 'shield', syllables: 'shield', pos: 'n./v.', cefr: 'Lv. 5', zh: '盾牌；保護、遮蔽', collocations: ['spear and shield (長矛與盾牌)', 'painted shields (彩繪盾牌)'], context: "A Maasai warrior is rarely seen without his spear and shield." },
  { id: 'y111_vr1_03', sectionId: 'sec06_reading1', qNum: 35, word: 'remark', syllables: 're-mark', pos: 'v./n.', cefr: 'Lv. 4', zh: '評論、說道；言論', collocations: ['as remarked by + 人名 (正如…所評論的)'], context: "Their unique style, as remarked by Karen Blixen, has grown from the inside." },
  { id: 'y111_vr1_05', sectionId: 'sec06_reading1', qNum: 36, word: 'herd', syllables: 'herd', pos: 'n./v.', cefr: 'Lv. 4', zh: '獸群、牧群；放牧', collocations: ['the meat, blood, and milk of their herds (牲畜群的肉、血與奶)'], context: "They wander in bands and live almost entirely on the meat, blood, and milk of their herds." },
  { id: 'y111_vr1_06', sectionId: 'sec06_reading1', qNum: 36, word: 'slavery', syllables: 'slav-er-y', pos: 'n.', cefr: 'Lv. 5', zh: '奴隸制度、奴役', collocations: ['stand strong against slavery (堅定抵禦奴隸制度)'], context: "Over the years, the fearless tribesmen have stood strong against slavery." },
  { id: 'y111_vr1_07', sectionId: 'sec06_reading1', qNum: 36, word: 'urge', syllables: 'urge', pos: 'v./n.', cefr: 'Lv. 4', zh: '敦促、力勸；強烈衝動', collocations: ['resist the urging of (抗拒…的敦促／勸說)', 'urge sb to + V (敦促某人做…)'], context: "They resisted the urging of the Kenyan and Tanzanian governments to adopt a modern lifestyle." },
  { id: 'y111_vr1_08', sectionId: 'sec06_reading1', qNum: 36, word: 'retain', syllables: 're-tain', pos: 'v.', cefr: 'Lv. 4', zh: '保留、保持、留存', collocations: ['retain most of their traditions (保留了大部分傳統)'], context: "In fact, they are one of the few tribes that have retained most of their traditions." },
  { id: 'y111_vr1_10', sectionId: 'sec06_reading1', qNum: 35, word: 'spear', syllables: 'spear', pos: 'n.', cefr: 'Lv. 4', zh: '長矛、標槍', collocations: ['kill a lion with his spear (用長矛獵殺獅子)'], context: "A Maasai warrior is rarely seen without his spear and shield." },
  { id: 'y111_vr1_11', sectionId: 'sec06_reading1', qNum: 37, word: 'recognizable', syllables: 'rec-og-niz-a-ble', pos: 'adj.', cefr: 'Lv. 3', zh: '容易辨認的、可識別的', collocations: ['the most recognizable piece of clothing (最具辨識度的服飾)'], context: "The most recognizable piece of clothing is the shúkà, a sheet of fabric worn wrapped around the body." },
  { id: 'y111_vr1_12', sectionId: 'sec06_reading1', qNum: 37, word: 'fabric', syllables: 'fab-ric', pos: 'n.', cefr: 'Lv. 5', zh: '布料、織物', collocations: ['a sheet of fabric (一塊布料)'], context: "The shúkà is a colorful sheet of fabric worn wrapped around the body." },
  { id: 'y111_vr1_13', sectionId: 'sec06_reading1', qNum: 37, word: 'striped', syllables: 'striped', pos: 'adj.', cefr: 'Lv. 4', zh: '有條紋的', collocations: ['checked, striped, or patterned cloth (格紋、條紋或圖案布料)'], context: "Women generally opt for checked, striped, or patterned pieces of cloth." },
  { id: 'y111_vr1_14', sectionId: 'sec06_reading1', qNum: 37, word: 'ritual', syllables: 'rit-u-al', pos: 'n./adj.', cefr: 'Lv. 5', zh: '儀式、典禮；例行公事', collocations: ['a ritual signifying their coming of age (象徵成年的儀式)'], context: "Young men wear black for several months after a ritual signifying their coming of age." },
  { id: 'y111_vr1_15', sectionId: 'sec06_reading1', qNum: 37, word: 'signify', syllables: 'sig-ni-fy', pos: 'v.', cefr: 'Lv. 3', zh: '象徵、表示、意味著', collocations: ['signify one’s coming of age (象徵某人成年)'], context: "This traditional ritual signifies a young man's coming of age in the tribe." },
  { id: 'y111_vr1_19', sectionId: 'sec06_reading1', qNum: 37, word: 'complexity', syllables: 'com-plex-i-ty', pos: 'n.', cefr: 'Lv. 5', zh: '複雜性、精巧繁複', collocations: ['famous for its complexity (以其精巧繁複聞名)'], context: "Beaded jewelry is made by women and is famous for its complexity." },
  { id: 'y111_vr1_20', sectionId: 'sec06_reading1', qNum: 37, word: 'ivory', syllables: 'i-vo-ry', pos: 'n.', cefr: 'Lv. 3', zh: '象牙；象牙色', collocations: ['clay, shells, and ivory (黏土、貝殼與象牙)'], context: "Natural materials such as clay, shells, and ivory were used before the 19th century." },
  { id: 'y111_vr1_21', sectionId: 'sec06_reading1', qNum: 37, word: 'unity', syllables: 'u-ni-ty', pos: 'n.', cefr: 'Lv. 3', zh: '團結、統一', collocations: ['the symbol of unity and bravery (團結與勇敢的象徵)'], context: "Red, the most favored color among the Maasai, is the symbol of unity and bravery." },
  { id: 'y111_ext_086', sectionId: 'sec06_reading1', qNum: 35, word: 'unique', syllables: 'u-nique', pos: 'adj.', cefr: 'Lv. 3', zh: '獨特的、獨一無二的', collocations: ["unique features / charms (獨特風貌／魅力)"], context: "Their unique style, as remarked by Karen Blixen, author of Out of Africa, 'has grown from the inside, and is an expression of the race and its history.'" },
  { id: 'y111_ext_087', sectionId: 'sec06_reading1', qNum: 35, word: 'wander', syllables: 'wan-der', pos: 'v./n.', cefr: 'Lv. 3', zh: '漫遊、遷徙、流浪', collocations: ["wandering in bands (成群結隊遷徙)", "wander alone in a rainforest (獨自在雨林中流浪)"], context: "The Maasai are a semi-nomadic group in Kenya and northern Tanzania, wandering in bands and living almost entirely on the meat, blood, and milk of their herds." },
  { id: 'y111_ext_088', sectionId: 'sec06_reading1', qNum: 35, word: 'resist', syllables: 're-sist', pos: 'v.', cefr: 'Lv. 3', zh: '抵抗、抗拒、耐得住', collocations: ["resist deformation (抗變形)", "resist the urging of (抗拒…的敦促)"], context: "Over the years, the fearless tribesmen have stood strong against slavery, and resisted the urging of the Kenyan and Tanzanian governments to adopt a more modern lifestyle." },
  { id: 'y111_ext_089', sectionId: 'sec06_reading1', qNum: 35, word: 'adopt', syllables: 'a-dopt', pos: 'v.', cefr: 'Lv. 4', zh: '採行、採用；領養', collocations: ["adopt a more modern lifestyle (採行更現代的生活方式)"], context: "Over the years, the fearless tribesmen have stood strong against slavery, and resisted the urging of the Kenyan and Tanzanian governments to adopt a more modern lifestyle." },
  { id: 'y111_ext_090', sectionId: 'sec06_reading1', qNum: 35, word: 'tribe', syllables: 'tribe', pos: 'n.', cefr: 'Lv. 3', zh: '部落、部族', collocations: ["one of the few tribes (少數部落之一)", "tribesmen (部落族人)"], context: "In fact, they are one of the few tribes that have retained most of their traditions. Up until recently, the only way for a Maasai boy to achieve warrior status was to single-handedly kill a lion with his spear." },
  { id: 'y111_ext_091', sectionId: 'sec06_reading1', qNum: 35, word: 'achieve', syllables: 'a-chieve', pos: 'v.', cefr: 'Lv. 3', zh: '達成、取得、實現', collocations: ["achieve warrior status (取得戰士地位)"], context: "In fact, they are one of the few tribes that have retained most of their traditions. Up until recently, the only way for a Maasai boy to achieve warrior status was to single-handedly kill a lion with his spear." },
  { id: 'y111_ext_092', sectionId: 'sec06_reading1', qNum: 35, word: 'warrior', syllables: 'war-ri-or', pos: 'n.', cefr: 'Lv. 5', zh: '戰士、勇士', collocations: ["a Maasai warrior (馬賽戰士)", "warrior status (戰士地位)"], context: "In fact, they are one of the few tribes that have retained most of their traditions. Up until recently, the only way for a Maasai boy to achieve warrior status was to single-handedly kill a lion with his spear." },
  { id: 'y111_ext_093', sectionId: 'sec06_reading1', qNum: 35, word: 'status', syllables: 'sta-tus', pos: 'n.', cefr: 'Lv. 4', zh: '地位、身分、狀態', collocations: ["achieve warrior status (取得戰士地位)"], context: "In fact, they are one of the few tribes that have retained most of their traditions. Up until recently, the only way for a Maasai boy to achieve warrior status was to single-handedly kill a lion with his spear." },
  { id: 'y111_ext_094', sectionId: 'sec06_reading1', qNum: 35, word: 'vary', syllables: 'var-y', pos: 'v.', cefr: 'Lv. 3', zh: '變化、有所不同', collocations: ["vary from region to region (因地區而異)", "vary with age and gender (隨年齡與性別變化)"], context: "Maasai clothing varies with age, gender, and place. The most recognizable piece of clothing is the shúkà, a sheet of fabric worn wrapped around the body." },
  { id: 'y111_ext_095', sectionId: 'sec06_reading1', qNum: 35, word: 'gender', syllables: 'gen-der', pos: 'n.', cefr: 'Lv. 4', zh: '性別', collocations: ["varies with age, gender, and place (隨年齡、性別與地區而異)"], context: "Maasai clothing varies with age, gender, and place. The most recognizable piece of clothing is the shúkà, a sheet of fabric worn wrapped around the body." },
  { id: 'y111_ext_096', sectionId: 'sec06_reading1', qNum: 35, word: 'wrap', syllables: 'wrap', pos: 'v./n.', cefr: 'Lv. 3', zh: '包裹、纏繞', collocations: ["worn wrapped around the body (包裹在身上穿著)"], context: "Maasai clothing varies with age, gender, and place. The most recognizable piece of clothing is the shúkà, a sheet of fabric worn wrapped around the body." },
  { id: 'y111_ext_097', sectionId: 'sec06_reading1', qNum: 35, word: 'opt', syllables: 'opt', pos: 'v.', cefr: 'Lv. 5', zh: '選擇、挑選', collocations: ["opt for checked or striped cloth (選擇格紋或條紋布料)"], context: "Red is a popular color, and women generally opt for checked, striped, or patterned pieces of cloth. Young men wear black for several months after their circumcision, a ritual signifying their coming of age." },
  { id: 'y111_ext_098', sectionId: 'sec06_reading1', qNum: 35, word: 'weapon', syllables: 'weap-on', pos: 'n.', cefr: 'Lv. 3', zh: '武器、兵器', collocations: ["fighting with weapons (持武器打鬥)", "weapons and finery (武器與華服)"], context: "A Maasai warrior is rarely seen without his spear and shield. In Blixen's words, 'their weapons and finery are as much a part of their being as are a stag's antlers' (a male deer's horns)." },
  { id: 'y111_ext_099', sectionId: 'sec06_reading1', qNum: 35, word: 'horn', syllables: 'horn', pos: 'n.', cefr: 'Lv. 3', zh: '（動物的）角；號角', collocations: ["a male deer's horns (雄鹿的角)"], context: "A Maasai warrior is rarely seen without his spear and shield. In Blixen's words, 'their weapons and finery are as much a part of their being as are a stag's antlers' (a male deer's horns)." },
  { id: 'y111_ext_100', sectionId: 'sec06_reading1', qNum: 35, word: 'bead', syllables: 'bead', pos: 'n.', cefr: 'Lv. 3', zh: '珠子、串珠', collocations: ["colorful glass beads (彩色玻璃珠)", "beaded jewelry (串珠首飾)"], context: "Beadwork is an important part of Maasai culture. Beaded jewelry is made by women, and is famous for its complexity. Natural materials such as clay, shells, and ivory were used before trading with the Europeans in the 19th century." },
  { id: 'y111_ext_101', sectionId: 'sec06_reading1', qNum: 35, word: 'jewelry', syllables: 'jew-el-ry', pos: 'n.', cefr: 'Lv. 3', zh: '珠寶、首飾（不可數）', collocations: ["beaded jewelry (串珠首飾)"], context: "Beadwork is an important part of Maasai culture. Beaded jewelry is made by women, and is famous for its complexity. Natural materials such as clay, shells, and ivory were used before trading with the Europeans in the 19th century." },
  { id: 'y111_ext_102', sectionId: 'sec06_reading1', qNum: 35, word: 'clay', syllables: 'clay', pos: 'n.', cefr: 'Lv. 3', zh: '黏土、陶土', collocations: ["clay, shells, and ivory (黏土、貝殼與象牙)"], context: "Beadwork is an important part of Maasai culture. Beaded jewelry is made by women, and is famous for its complexity. Natural materials such as clay, shells, and ivory were used before trading with the Europeans in the 19th century." },
  { id: 'y111_ext_103', sectionId: 'sec06_reading1', qNum: 35, word: 'replace', syllables: 're-place', pos: 'v.', cefr: 'Lv. 3', zh: '取代、替換', collocations: ["be replaced by colorful glass beads (被彩色玻璃珠取代)"], context: "They were then replaced by colorful glass beads, allowing for more detailed beadwork and color patterns. Multicolored beadwork is popular among both men and women." },
  { id: 'y111_ext_104', sectionId: 'sec06_reading1', qNum: 35, word: 'colorful', syllables: 'col-or-ful', pos: 'adj.', cefr: 'Lv. 3', zh: '色彩繽紛的、豐富多彩的', collocations: ["colorful glass beads / playground structures (彩色玻璃珠／色彩豐富的遊樂設施)"], context: "They were then replaced by colorful glass beads, allowing for more detailed beadwork and color patterns. Multicolored beadwork is popular among both men and women." },
  { id: 'y111_ext_105', sectionId: 'sec06_reading1', qNum: 35, word: 'bravery', syllables: 'brav-er-y', pos: 'n.', cefr: 'Lv. 3', zh: '勇敢、英勇', collocations: ["symbol of unity and bravery (團結與勇敢的象徵)"], context: "Each color holds a special meaning: White stands for peace, green for land and production, while red — the most favored color among the Maasai — is the symbol of unity and bravery." },

  // -------------------- ⑦閱讀測驗(二) (共 38 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vr2_01', sectionId: 'sec07_reading2', qNum: 39, word: 'helmet', syllables: 'hel-met', pos: 'n.', cefr: 'Lv. 3', zh: '頭盔、安全帽', collocations: ['wear a helmet at worksites (在工地戴安全帽)', 'metal helmet (金屬頭盔)'], context: "A hard hat is a helmet used mostly at worksites to protect the head from falling objects." },
  { id: 'y111_vr2_05', sectionId: 'sec07_reading2', qNum: 41, word: 'affordable', syllables: 'af-ford-a-ble', pos: 'adj.', cefr: 'Lv. 3', zh: '負擔得起的、價格實惠的', collocations: ['affordable for every worker (每位工人都負擔得起)'], context: "Bullard decided to produce a head protection device that was affordable for every worker." },
  { id: 'y111_vr2_06', sectionId: 'sec07_reading2', qNum: 40, word: 'canvas', syllables: 'can-vas', pos: 'n.', cefr: 'Lv. 5', zh: '帆布；畫布', collocations: ['steamed canvas and leather (蒸氣處理過的帆布與皮革)'], context: "The Hard Boiled Hat was born, using steamed canvas and leather covered with black paint." },
  { id: 'y111_vr2_07', sectionId: 'sec07_reading2', qNum: 39, word: 'suspension', syllables: 'sus-pen-sion', pos: 'n.', cefr: 'Lv. 6', zh: '懸吊系統、減震內襯；暫停', collocations: ['suspension system (懸吊減震系統)'], context: "The helmet featured an internal suspension system to reduce impact." },
  { id: 'y111_vr2_09', sectionId: 'sec07_reading2', qNum: 40, word: 'considerably', syllables: 'con-sid-er-a-bly', pos: 'adv.', cefr: 'Lv. 3', zh: '相當大地、顯著地', collocations: ['advance considerably (大幅進步)'], context: "Over the past century, hard hats have advanced considerably in design and materials." },
  { id: 'y111_vr2_11', sectionId: 'sec07_reading2', qNum: 42, word: 'accessory', syllables: 'ac-ces-so-ry', pos: 'n.', cefr: 'Lv. 6', zh: '配件、附件', collocations: ['accessories added to hard hats (加裝在安全帽上的配件)'], context: "New models have been introduced and accessories added to meet workers' needs." },
  { id: 'y111_vr2_13', sectionId: 'sec07_reading2', qNum: 40, word: 'hazard', syllables: 'haz-ard', pos: 'n.', cefr: 'Lv. 5', zh: '危險、危害、隱患', collocations: ['hazards lurking above (潛伏在頭頂上方的危險)'], context: "See-through face shields were attached to better see the hazards lurking above." },
  { id: 'y111_vr2_15', sectionId: 'sec07_reading2', qNum: 41, word: 'contractor', syllables: 'con-trac-tor', pos: 'n.', cefr: 'Lv. 5', zh: '承包商、包商', collocations: ['general laborers and contractors (一般勞工與承包商)'], context: "Yellow hard hats are used for general laborers and contractors on site." },
  { id: 'y111_vr2_16', sectionId: 'sec07_reading2', qNum: 41, word: 'supervisor', syllables: 'su-per-vi-sor', pos: 'n.', cefr: 'Lv. 5', zh: '主管、監督者、工地主任', collocations: ['supervisors and managers (主管與經理)'], context: "White hard hats are typically worn by supervisors and managers." },
  { id: 'y111_vr2_17', sectionId: 'sec07_reading2', qNum: 41, word: 'inspector', syllables: 'in-spec-tor', pos: 'n.', cefr: 'Lv. 3', zh: '檢查員、稽查員', collocations: ['safety inspectors (安全檢查員)'], context: "Green is used for safety inspectors and newly hired workers." },
  { id: 'y111_ext_106', sectionId: 'sec07_reading2', qNum: 39, word: 'mostly', syllables: 'most-ly', pos: 'adv.', cefr: 'Lv. 3', zh: '主要地、多半', collocations: ["used mostly at worksites (主要在工地使用)"], context: "A hard hat is a helmet used mostly at worksites to protect the head from injuries due to falling objects." },
  { id: 'y111_ext_107', sectionId: 'sec07_reading2', qNum: 39, word: 'injury', syllables: 'in-ju-ry', pos: 'n.', cefr: 'Lv. 3', zh: '傷害、受傷', collocations: ["light or severe injuries (輕傷或重傷)", "injuries due to falling objects (掉落物造成的傷害)"], context: "A hard hat is a helmet used mostly at worksites to protect the head from injuries due to falling objects." },
  { id: 'y111_ext_108', sectionId: 'sec07_reading2', qNum: 39, word: 'construction', syllables: 'con-struc-tion', pos: 'n.', cefr: 'Lv. 4', zh: '建築、建造、工程', collocations: ["construction workers / sites (建築工人／工地)"], context: "Since its introduction in the early 20th century, the headgear has saved countless lives and is considered the number one safety tool for construction workers." },
  { id: 'y111_ext_109', sectionId: 'sec07_reading2', qNum: 39, word: 'invent', syllables: 'in-vent', pos: 'v.', cefr: 'Lv. 3', zh: '發明、創造', collocations: ["be invented in 1919 by... (於 1919 年由…發明)"], context: "The hard hat was invented in 1919 by Edward W. Bullard, who had just returned from World War I. Before the war, workers used to smear their hats with coal tar for protection of their head." },
  { id: 'y111_ext_110', sectionId: 'sec07_reading2', qNum: 39, word: 'protection', syllables: 'pro-tec-tion', pos: 'n.', cefr: 'Lv. 3', zh: '保護、防護、庇護', collocations: ["for protection of their head (為了保護頭部)", "seek protection (尋求庇護)"], context: "The hard hat was invented in 1919 by Edward W. Bullard, who had just returned from World War I. Before the war, workers used to smear their hats with coal tar for protection of their head." },
  { id: 'y111_ext_111', sectionId: 'sec07_reading2', qNum: 39, word: 'witness', syllables: 'wit-ness', pos: 'v./n.', cefr: 'Lv. 4', zh: '見證、目擊；目擊者', collocations: ["having witnessed the life-saving power (親眼見證了救命威力)"], context: "Bullard, having witnessed the life-saving power of the metal helmet in the War, decided to produce a head protection device that was affordable for every worker and lightweight enough to be worn all day long." },
  { id: 'y111_ext_112', sectionId: 'sec07_reading2', qNum: 39, word: 'saving', syllables: 'sav-ing', pos: 'adj./n.', cefr: 'Lv. 3', zh: '救命的、節省的；存款', collocations: ["life-saving power (救命威力)"], context: "Bullard, having witnessed the life-saving power of the metal helmet in the War, decided to produce a head protection device that was affordable for every worker and lightweight enough to be worn all day long." },
  { id: 'y111_ext_113', sectionId: 'sec07_reading2', qNum: 39, word: 'device', syllables: 'de-vice', pos: 'n.', cefr: 'Lv. 4', zh: '裝置、設備、儀器', collocations: ["a head protection device (頭部防護裝置)"], context: "Bullard, having witnessed the life-saving power of the metal helmet in the War, decided to produce a head protection device that was affordable for every worker and lightweight enough to be worn all day long." },
  { id: 'y111_ext_114', sectionId: 'sec07_reading2', qNum: 39, word: 'steam', syllables: 'steam', pos: 'v./n.', cefr: 'Lv. 3', zh: '用蒸氣處理、蒸；蒸氣', collocations: ["steamed canvas and leather (蒸氣處理過的帆布與皮革)"], context: "The Hard Boiled Hat was thus born, using steamed canvas and leather, covered with black paint, and featuring a suspension system to reduce impact." },
  { id: 'y111_ext_115', sectionId: 'sec07_reading2', qNum: 39, word: 'leather', syllables: 'leath-er', pos: 'n.', cefr: 'Lv. 3', zh: '皮革、皮製品', collocations: ["canvas and leather (帆布與皮革)"], context: "The Hard Boiled Hat was thus born, using steamed canvas and leather, covered with black paint, and featuring a suspension system to reduce impact." },
  { id: 'y111_ext_116', sectionId: 'sec07_reading2', qNum: 39, word: 'reduce', syllables: 're-duce', pos: 'v.', cefr: 'Lv. 3', zh: '減少、降低', collocations: ["reduce the likelihood of (降低…的可能性)", "reduce impact / activity (降低衝擊／活性)"], context: "The Hard Boiled Hat was thus born, using steamed canvas and leather, covered with black paint, and featuring a suspension system to reduce impact." },
  { id: 'y111_ext_117', sectionId: 'sec07_reading2', qNum: 39, word: 'impact', syllables: 'im-pact', pos: 'n./v.', cefr: 'Lv. 4', zh: '衝擊力、撞擊；影響', collocations: ["reduce impact (降低衝擊力)"], context: "The Hard Boiled Hat was thus born, using steamed canvas and leather, covered with black paint, and featuring a suspension system to reduce impact." },
  { id: 'y111_ext_118', sectionId: 'sec07_reading2', qNum: 39, word: 'dam', syllables: 'dam', pos: 'n./v.', cefr: 'Lv. 3', zh: '水壩、堤防', collocations: ["the Hoover Dam (胡佛水壩)"], context: "Soon, hard hats became widely used. The headgear was later made mandatory at construction sites in major construction projects, such as the Hoover Dam in 1931 and the Golden Gate Bridge in 1933." },
  { id: 'y111_ext_119', sectionId: 'sec07_reading2', qNum: 39, word: 'advanced', syllables: 'ad-vanced', pos: 'adj.', cefr: 'Lv. 3', zh: '先進的、進步的', collocations: ["have advanced considerably (已大幅進步演進)"], context: "Over the past century, hard hats have advanced considerably, evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic." },
  { id: 'y111_ext_120', sectionId: 'sec07_reading2', qNum: 39, word: 'evolve', syllables: 'e-volve', pos: 'v.', cefr: 'Lv. 5', zh: '演變、進化、發展', collocations: ["evolve into + N (演變成…)", "evolve from A to B (從 A 演變到 B)"], context: "Over the past century, hard hats have advanced considerably, evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic." },
  { id: 'y111_ext_121', sectionId: 'sec07_reading2', qNum: 39, word: 'aluminum', syllables: 'a-lu-mi-num', pos: 'n.', cefr: 'Lv. 6', zh: '鋁', collocations: ["evolve from canvas to aluminum (從帆布演進到鋁)"], context: "Over the past century, hard hats have advanced considerably, evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic." },
  { id: 'y111_ext_122', sectionId: 'sec07_reading2', qNum: 39, word: 'eventual', syllables: 'e-ven-tu-al', pos: 'adj.', cefr: 'Lv. 4', zh: '最終的、最後的', collocations: ["eventually to thermoplastic (最終發展為熱塑性塑膠)"], context: "Over the past century, hard hats have advanced considerably, evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic." },
  { id: 'y111_ext_123', sectionId: 'sec07_reading2', qNum: 39, word: 'various', syllables: 'var-i-ous', pos: 'adj.', cefr: 'Lv. 3', zh: '各式各樣的、不同的', collocations: ["for various reasons (出於各種原因)", "various types of (各種類型的)"], context: "Recently, new models have been introduced and accessories added to meet the needs of laborers working on various job sites." },
  { id: 'y111_ext_124', sectionId: 'sec07_reading2', qNum: 39, word: 'shield', syllables: 'shield', pos: 'n./v.', cefr: 'Lv. 5', zh: '面罩、盾牌；防護', collocations: ["see-through face shields (透明面罩)", "painted shields (彩繪盾牌)"], context: "For instance, a ventilated hard hat was developed to keep wearers cooler, and see-through face shields were attached to better see the hazards lurking above. Today, attachments include radios, sensors, cameras, and a lot more." },
  { id: 'y111_ext_125', sectionId: 'sec07_reading2', qNum: 39, word: 'attach', syllables: 'at-tach', pos: 'v.', cefr: 'Lv. 4', zh: '加裝、附上、連接', collocations: ["face shields were attached (加裝了面罩)"], context: "For instance, a ventilated hard hat was developed to keep wearers cooler, and see-through face shields were attached to better see the hazards lurking above. Today, attachments include radios, sensors, cameras, and a lot more." },
  { id: 'y111_ext_126', sectionId: 'sec07_reading2', qNum: 39, word: 'attachment', syllables: 'at-tach-ment', pos: 'n.', cefr: 'Lv. 4', zh: '外加配件、附件', collocations: ["attachments include radios and sensors (配件包括無線電與感測器)"], context: "For instance, a ventilated hard hat was developed to keep wearers cooler, and see-through face shields were attached to better see the hazards lurking above. Today, attachments include radios, sensors, cameras, and a lot more." },
  { id: 'y111_ext_127', sectionId: 'sec07_reading2', qNum: 39, word: 'sensor', syllables: 'sen-sor', pos: 'n.', cefr: 'Lv. 5', zh: '感測器、感應器', collocations: ["radios, sensors, and cameras (無線電、感測器與攝影機)"], context: "For instance, a ventilated hard hat was developed to keep wearers cooler, and see-through face shields were attached to better see the hazards lurking above. Today, attachments include radios, sensors, cameras, and a lot more." },
  { id: 'y111_ext_128', sectionId: 'sec07_reading2', qNum: 39, word: 'code', syllables: 'code', pos: 'n./v.', cefr: 'Lv. 4', zh: '編碼、規範、密碼', collocations: ["a common color code (通用的顏色編碼)"], context: "A common color code has also been developed for recognizing people and their roles on site. Yellow is used for general laborers and contractors, white (or sometimes black) for supervisors and managers, and green for inspectors and new workers." },
  { id: 'y111_ext_129', sectionId: 'sec07_reading2', qNum: 39, word: 'recognize', syllables: 'rec-og-nize', pos: 'v.', cefr: 'Lv. 3', zh: '辨識、認出、認可', collocations: ["for recognizing people and their roles (用來辨識人員及其職務角色)"], context: "A common color code has also been developed for recognizing people and their roles on site. Yellow is used for general laborers and contractors, white (or sometimes black) for supervisors and managers, and green for inspectors and new workers." },
  { id: 'y111_ext_130', sectionId: 'sec07_reading2', qNum: 39, word: 'site', syllables: 'site', pos: 'n./v.', cefr: 'Lv. 4', zh: '工地、場所、地點', collocations: ["on site / job sites (在現場／工地)"], context: "A common color code has also been developed for recognizing people and their roles on site. Yellow is used for general laborers and contractors, white (or sometimes black) for supervisors and managers, and green for inspectors and new workers." },
  { id: 'y111_ext_131', sectionId: 'sec07_reading2', qNum: 39, word: 'product', syllables: 'prod-uct', pos: 'n.', cefr: 'Lv. 3', zh: '產品、產物', collocations: ["new products expand the market (新產品擴大市場)"], context: "New products continue to expand the market. Global sales of hard hats totaled USD 2.1 billion in 2016, and are expected to reach USD 3.19 billion in 2025." },
  { id: 'y111_ext_132', sectionId: 'sec07_reading2', qNum: 39, word: 'expand', syllables: 'ex-pand', pos: 'v.', cefr: 'Lv. 4', zh: '擴大、擴張、擴展', collocations: ["expand the market (擴大市場規模)"], context: "New products continue to expand the market. Global sales of hard hats totaled USD 2.1 billion in 2016, and are expected to reach USD 3.19 billion in 2025." },
  { id: 'y111_ext_133', sectionId: 'sec07_reading2', qNum: 39, word: 'global', syllables: 'glob-al', pos: 'adj.', cefr: 'Lv. 3', zh: '全球的、全世界的', collocations: ["global sales (全球銷售額)"], context: "New products continue to expand the market. Global sales of hard hats totaled USD 2.1 billion in 2016, and are expected to reach USD 3.19 billion in 2025." },

  // -------------------- ⑧閱讀測驗(三) (共 32 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vr3_01', sectionId: 'sec08_reading3', qNum: 43, word: 'characteristic', syllables: 'char-ac-ter-is-tic', pos: 'adj./n.', cefr: 'Lv. 4', zh: '特有的、典型的；特徵', collocations: ['characteristic stripes (特有的條紋)'], context: "Zebrafish, named for their characteristic stripes, have been a popular test subject." },
  { id: 'y111_vr3_02', sectionId: 'sec08_reading3', qNum: 43, word: 'captivity', syllables: 'cap-tiv-i-ty', pos: 'n.', cefr: 'Lv. 6', zh: '圈養、囚禁', collocations: ['breed easily in captivity (在人工飼養／圈養環境下容易繁殖)'], context: "Only a few centimeters in length, the fish breed easily in captivity." },
  { id: 'y111_vr3_03', sectionId: 'sec08_reading3', qNum: 43, word: 'transparent', syllables: 'trans-par-ent', pos: 'adj.', cefr: 'Lv. 5', zh: '透明的；顯而易見的', collocations: ['transparent body (透明的身體)'], context: "Their transparent body makes it easy to study their internal organs." },
  { id: 'y111_vr3_04', sectionId: 'sec08_reading3', qNum: 43, word: 'possess', syllables: 'pos-sess', pos: 'v.', cefr: 'Lv. 4', zh: '擁有、具備', collocations: ['possess amazing self-healing power (擁有驚人的自癒能力)'], context: "Above all, zebrafish possess some amazing self-healing power." },
  { id: 'y111_vr3_06', sectionId: 'sec08_reading3', qNum: 46, word: 'counterpart', syllables: 'coun-ter-part', pos: 'n.', cefr: 'Lv. 6', zh: '對應物、相對應的人或事物', collocations: ['find a counterpart in + N (在…之中找到對應的基因／對象)'], context: "84 percent of human genes associated with disease find a counterpart in zebrafish." },
  { id: 'y111_vr3_09', sectionId: 'sec08_reading3', qNum: 46, word: 'restore', syllables: 're-store', pos: 'v.', cefr: 'Lv. 4', zh: '恢復、修復、歸還', collocations: ['vision is restored (視力獲得恢復)'], context: "It only takes about three to four weeks before vision is restored." },
  { id: 'y111_vr3_13', sectionId: 'sec08_reading3', qNum: 44, word: 'trigger', syllables: 'trig-ger', pos: 'v./n.', cefr: 'Lv. 5', zh: '觸發、引發；扳機', collocations: ['trigger retina regeneration (觸發視網膜再生)'], context: "Lowering GABA levels in zebrafish can trigger retina regeneration." },
  { id: 'y111_vr3_14', sectionId: 'sec08_reading3', qNum: 44, word: 'concentration', syllables: 'con-cen-tra-tion', pos: 'n.', cefr: 'Lv. 4', zh: '濃度；專注、集中', collocations: ['a high level of GABA concentration (高濃度的 GABA)'], context: "A high level of GABA concentration will suppress the regeneration process." },
  { id: 'y111_vr3_15', sectionId: 'sec08_reading3', qNum: 44, word: 'suppress', syllables: 'sup-press', pos: 'v.', cefr: 'Lv. 6', zh: '抑制、壓制、遏止', collocations: ['suppress the regeneration process (抑制再生過程)'], context: "High GABA concentration will suppress the regeneration process in the eye." },
  { id: 'y111_ext_134', sectionId: 'sec08_reading3', qNum: 43, word: 'stripe', syllables: 'stripe', pos: 'n.', cefr: 'Lv. 4', zh: '條紋、斑紋', collocations: ["characteristic stripes (特有的條紋)", "a tiny, striped fish (小小的條紋魚)"], context: "Zebrafish, named for their characteristic stripes, have been a popular test subject for researchers." },
  { id: 'y111_ext_135', sectionId: 'sec08_reading3', qNum: 43, word: 'researcher', syllables: 're-search-er', pos: 'n.', cefr: 'Lv. 4', zh: '研究人員、研究員', collocations: ["a popular test subject for researchers (研究人員喜愛的實驗對象)"], context: "Zebrafish, named for their characteristic stripes, have been a popular test subject for researchers." },
  { id: 'y111_ext_136', sectionId: 'sec08_reading3', qNum: 43, word: 'breed', syllables: 'breed', pos: 'v./n.', cefr: 'Lv. 4', zh: '繁殖、飼養；品種', collocations: ["breed easily in captivity (在圈養環境下容易繁殖)"], context: "Only a few centimeters in length, the fish breed easily in captivity, grow quickly, and their transparent body makes it easy to study their organs." },
  { id: 'y111_ext_137', sectionId: 'sec08_reading3', qNum: 43, word: 'amaze', syllables: 'a-maze', pos: 'v.', cefr: 'Lv. 3', zh: '使驚奇、使驚嘆', collocations: ["amazing self-healing power (驚人的自癒能力)"], context: "Above all, they possess some amazing 'self-healing' power. When part of their heart is removed, they can grow it back in a matter of weeks. When blinded, they can quickly regain the ability to see." },
  { id: 'y111_ext_138', sectionId: 'sec08_reading3', qNum: 43, word: 'heal', syllables: 'heal', pos: 'v.', cefr: 'Lv. 3', zh: '癒合、治癒', collocations: ["self-healing power (自癒能力)"], context: "Above all, they possess some amazing 'self-healing' power. When part of their heart is removed, they can grow it back in a matter of weeks. When blinded, they can quickly regain the ability to see." },
  { id: 'y111_ext_139', sectionId: 'sec08_reading3', qNum: 43, word: 'percent', syllables: 'per-cent', pos: 'n./adv.', cefr: 'Lv. 4', zh: '百分之…', collocations: ["50 percent higher (高出百分之五十)", "70 percent of the genes (百分之七十的基因)"], context: "Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes. Moreover, 84 percent of human genes associated with disease find a counterpart in zebrafish." },
  { id: 'y111_ext_140', sectionId: 'sec08_reading3', qNum: 43, word: 'gene', syllables: 'gene', pos: 'n.', cefr: 'Lv. 4', zh: '基因', collocations: ["share 70 percent of the genes (共享 70% 的基因)"], context: "Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes. Moreover, 84 percent of human genes associated with disease find a counterpart in zebrafish." },
  { id: 'y111_ext_141', sectionId: 'sec08_reading3', qNum: 43, word: 'moreover', syllables: 'more-o-ver', pos: 'adv.', cefr: 'Lv. 4', zh: '此外、而且', collocations: ["Moreover, 84 percent of human genes... (此外，84% 的人類基因…)"], context: "Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes. Moreover, 84 percent of human genes associated with disease find a counterpart in zebrafish." },
  { id: 'y111_ext_142', sectionId: 'sec08_reading3', qNum: 43, word: 'associate', syllables: 'as-so-ci-ate', pos: 'v./adj.', cefr: 'Lv. 4', zh: '關聯、聯繫', collocations: ["genes associated with disease (與疾病相關的基因)"], context: "Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes. Moreover, 84 percent of human genes associated with disease find a counterpart in zebrafish." },
  { id: 'y111_ext_143', sectionId: 'sec08_reading3', qNum: 43, word: 'scientist', syllables: 'sci-en-tist', pos: 'n.', cefr: 'Lv. 3', zh: '科學家', collocations: ["scientists found that... (科學家發現…)"], context: "Scientists thus hope that understanding the self-healing mystery of the fish may one day allow humans to regenerate such organs as eyes, hearts, and spines." },
  { id: 'y111_ext_144', sectionId: 'sec08_reading3', qNum: 43, word: 'mystery', syllables: 'mys-ter-y', pos: 'n.', cefr: 'Lv. 3', zh: '奧秘、神秘事物', collocations: ["the self-healing mystery (自癒奧秘)"], context: "Scientists thus hope that understanding the self-healing mystery of the fish may one day allow humans to regenerate such organs as eyes, hearts, and spines." },
  { id: 'y111_ext_145', sectionId: 'sec08_reading3', qNum: 43, word: 'spine', syllables: 'spine', pos: 'n.', cefr: 'Lv. 5', zh: '脊椎、脊柱', collocations: ["eyes, hearts, and spines (眼睛、心臟與脊椎)"], context: "Scientists thus hope that understanding the self-healing mystery of the fish may one day allow humans to regenerate such organs as eyes, hearts, and spines." },
  { id: 'y111_ext_146', sectionId: 'sec08_reading3', qNum: 43, word: 'learned', syllables: 'learn-ed', pos: 'adj./v.', cefr: 'Lv. 4', zh: '得知的、博學的', collocations: ["have learned that... (已經發現／得知…)"], context: "Researchers at Vanderbilt University are particularly interested in zebrafish retina regeneration. They have learned that damage of retina can cause blindness in zebrafish, yet it only takes about three to four weeks before vision is restored." },
  { id: 'y111_ext_147', sectionId: 'sec08_reading3', qNum: 43, word: 'vision', syllables: 'vi-sion', pos: 'n.', cefr: 'Lv. 3', zh: '視力、視覺；願景', collocations: ["vision is restored (視力獲得恢復)"], context: "Researchers at Vanderbilt University are particularly interested in zebrafish retina regeneration. They have learned that damage of retina can cause blindness in zebrafish, yet it only takes about three to four weeks before vision is restored." },
  { id: 'y111_ext_148', sectionId: 'sec08_reading3', qNum: 43, word: 'structure', syllables: 'struc-ture', pos: 'n./v.', cefr: 'Lv. 3', zh: '結構、構造、建築物', collocations: ["structure and cell types (結構與細胞類型)", "playground structures (遊樂設施)"], context: "The structure and cell types of zebrafish retinas are almost identical to those of humans. If the process can be replicated in humans, it may give rise to new treatments for blindness caused by retinal damage." },
  { id: 'y111_ext_149', sectionId: 'sec08_reading3', qNum: 43, word: 'identical', syllables: 'i-den-ti-cal', pos: 'adj.', cefr: 'Lv. 4', zh: '完全相同的', collocations: ["almost identical to those of humans (幾乎與人類完全相同)"], context: "The structure and cell types of zebrafish retinas are almost identical to those of humans. If the process can be replicated in humans, it may give rise to new treatments for blindness caused by retinal damage." },
  { id: 'y111_ext_150', sectionId: 'sec08_reading3', qNum: 43, word: 'process', syllables: 'proc-ess', pos: 'n./v.', cefr: 'Lv. 3', zh: '過程、程序；處理', collocations: ["replicate the process in humans (在人體中重現此過程)"], context: "The structure and cell types of zebrafish retinas are almost identical to those of humans. If the process can be replicated in humans, it may give rise to new treatments for blindness caused by retinal damage." },
  { id: 'y111_ext_151', sectionId: 'sec08_reading3', qNum: 43, word: 'acid', syllables: 'ac-id', pos: 'n./adj.', cefr: 'Lv. 4', zh: '酸；酸性的', collocations: ["gamma-aminobutyric acid (γ-胺基丁酸)"], context: "In order to know exactly how zebrafish retina is regenerated, the team looked at the neurotransmitter gamma-aminobutyric acid (GABA), a chemical messenger in the brain that reduces the activity of neurons." },
  { id: 'y111_ext_152', sectionId: 'sec08_reading3', qNum: 43, word: 'messenger', syllables: 'mes-sen-ger', pos: 'n.', cefr: 'Lv. 4', zh: '信使、傳訊者', collocations: ["a chemical messenger in the brain (大腦中的化學信使)"], context: "In order to know exactly how zebrafish retina is regenerated, the team looked at the neurotransmitter gamma-aminobutyric acid (GABA), a chemical messenger in the brain that reduces the activity of neurons." },
  { id: 'y111_ext_153', sectionId: 'sec08_reading3', qNum: 43, word: 'reduce', syllables: 're-duce', pos: 'v.', cefr: 'Lv. 3', zh: '減少、降低', collocations: ["reduce the likelihood of (降低…的可能性)", "reduce impact / activity (降低衝擊／活性)"], context: "In order to know exactly how zebrafish retina is regenerated, the team looked at the neurotransmitter gamma-aminobutyric acid (GABA), a chemical messenger in the brain that reduces the activity of neurons." },
  { id: 'y111_ext_154', sectionId: 'sec08_reading3', qNum: 43, word: 'theory', syllables: 'the-o-ry', pos: 'n.', cefr: 'Lv. 3', zh: '理論、學說', collocations: ["test the GABA theory on mice (在老鼠身上測試 GABA 理論)"], context: "The team is beginning to test the GABA theory on mice. If that works, human trials will be next on the agenda. If the research proves successful in humans, some of the nearly 40 million blind people worldwide may one day have a tiny, striped fish to thank." },
  { id: 'y111_ext_155', sectionId: 'sec08_reading3', qNum: 43, word: 'agenda', syllables: 'a-gen-da', pos: 'n.', cefr: 'Lv. 5', zh: '議程、待辦事項、計畫', collocations: ["next on the agenda (接下來排入議程)"], context: "The team is beginning to test the GABA theory on mice. If that works, human trials will be next on the agenda. If the research proves successful in humans, some of the nearly 40 million blind people worldwide may one day have a tiny, striped fish to thank." },
  { id: 'y111_ext_156', sectionId: 'sec08_reading3', qNum: 43, word: 'research', syllables: 're-search', pos: 'n./v.', cefr: 'Lv. 4', zh: '研究、調查', collocations: ["if the research proves successful (倘若這項研究證實成功)"], context: "The team is beginning to test the GABA theory on mice. If that works, human trials will be next on the agenda. If the research proves successful in humans, some of the nearly 40 million blind people worldwide may one day have a tiny, striped fish to thank." },

  // -------------------- ⑨混合題 (共 40 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vh1_01', sectionId: 'sec09_hybrid', qNum: 47, word: 'refugee', syllables: 'ref-u-gee', pos: 'n.', cefr: 'Lv. 4', zh: '難民、流亡者', collocations: ['refugee athletes (難民運動員)', 'the Refugee Olympic Team (難民奧運代表隊)'], context: "To support refugees and people facing crises around the world, the International Olympic Committee created the Refugee Olympic Team." },
  { id: 'y111_vh1_04', sectionId: 'sec09_hybrid', qNum: 47, word: 'flee', syllables: 'flee', pos: 'v.', cefr: 'Lv. 4', zh: '逃離、逃避', collocations: ['flee one’s home country (逃離祖國)'], context: "Her house was destroyed in the civil war, so she decided to flee her home country." },
  { id: 'y111_vh1_05', sectionId: 'sec09_hybrid', qNum: 47, word: 'superior', syllables: 'su-pe-ri-or', pos: 'adj.', cefr: 'Lv. 3', zh: '優越的、卓越的、高超的', collocations: ['superior swimming skills (高超的泳技)', 'be superior to + N (優於…)'], context: "Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games." },
  { id: 'y111_vh1_08', sectionId: 'sec09_hybrid', qNum: 47, word: 'discipline', syllables: 'dis-ci-pline', pos: 'n.', cefr: 'Lv. 4', zh: '紀律、自律；學科', collocations: ['self-discipline / discipline (自律／紀律)'], context: "Judo gave him serenity, discipline, and commitment in body and mind." },
  { id: 'y111_vh1_09', sectionId: 'sec09_hybrid', qNum: 47, word: 'commitment', syllables: 'com-mit-ment', pos: 'n.', cefr: 'Lv. 5', zh: '投入、奉獻、承諾', collocations: ['commitment to training (對訓練的投入與承諾)'], context: "He gained strength, serenity, discipline, and commitment through judo." },
  { id: 'y111_vh1_10', sectionId: 'sec09_hybrid', qNum: 47, word: 'cruelly', syllables: 'cru-el-ly', pos: 'adv.', cefr: 'Lv. 3', zh: '殘酷地、殘忍地', collocations: ['be cruelly abused (遭到殘酷虐待)'], context: "He was cruelly abused for not winning medals at the 2013 World Championships." },
  { id: 'y111_vh1_12', sectionId: 'sec09_hybrid', qNum: 49, word: 'debut', syllables: 'de-but', pos: 'n.', cefr: 'Lv. 5', zh: '初次登場、首秀', collocations: ['make one’s Olympic debut (完成奧運首秀／初次登上奧運)'], context: "He made his Olympic debut at Rio 2016." },
  { id: 'y111_ext_157', sectionId: 'sec09_hybrid', qNum: 47, word: 'committee', syllables: 'com-mit-tee', pos: 'n.', cefr: 'Lv. 3', zh: '委員會', collocations: ["International Olympic Committee (國際奧林匹克委員會)"], context: "To support refugees and people facing crises around the world, the International Olympic Committee created the Refugee Olympic Team. Refugee athletes have been invited to compete in the Olympic Games since 2016." },
  { id: 'y111_ext_158', sectionId: 'sec09_hybrid', qNum: 47, word: 'athlete', syllables: 'ath-lete', pos: 'n.', cefr: 'Lv. 3', zh: '運動員、選手', collocations: ["refugee athletes (難民運動員)"], context: "To support refugees and people facing crises around the world, the International Olympic Committee created the Refugee Olympic Team. Refugee athletes have been invited to compete in the Olympic Games since 2016." },
  { id: 'y111_ext_159', sectionId: 'sec09_hybrid', qNum: 47, word: 'compete', syllables: 'com-pete', pos: 'v.', cefr: 'Lv. 3', zh: '比賽、競爭', collocations: ["compete in the Olympic Games (參加奧運會競賽)"], context: "To support refugees and people facing crises around the world, the International Olympic Committee created the Refugee Olympic Team. Refugee athletes have been invited to compete in the Olympic Games since 2016." },
  { id: 'y111_ext_160', sectionId: 'sec09_hybrid', qNum: 47, word: 'political', syllables: 'po-lit-i-cal', pos: 'adj.', cefr: 'Lv. 3', zh: '政治的、政局的', collocations: ["unstable political situation (不穩定的政治局勢)"], context: "Yusra Mardini is a swimmer who grew up in the war-torn country of Syria. Due to the unstable political situation there, Yusra sometimes had to train in pools under roofs that had been blown open by bombings." },
  { id: 'y111_ext_161', sectionId: 'sec09_hybrid', qNum: 47, word: 'situation', syllables: 'sit-u-a-tion', pos: 'n.', cefr: 'Lv. 3', zh: '局勢、情況、處境', collocations: ["unstable political situation (不穩定的政治局勢)"], context: "Yusra Mardini is a swimmer who grew up in the war-torn country of Syria. Due to the unstable political situation there, Yusra sometimes had to train in pools under roofs that had been blown open by bombings." },
  { id: 'y111_ext_162', sectionId: 'sec09_hybrid', qNum: 47, word: 'destroy', syllables: 'de-stroy', pos: 'v.', cefr: 'Lv. 3', zh: '摧毀、破壞', collocations: ["her house was destroyed in the civil war (她的住家在內戰中被摧毀)"], context: "In 2015 when she was just a 17-year-old, her house was destroyed in the civil war, so she decided to flee her home country. She managed to reach Turkey through Lebanon." },
  { id: 'y111_ext_163', sectionId: 'sec09_hybrid', qNum: 47, word: 'civil', syllables: 'civ-il', pos: 'adj.', cefr: 'Lv. 3', zh: '內戰的、公民的、民事的', collocations: ["civil war (內戰)"], context: "In 2015 when she was just a 17-year-old, her house was destroyed in the civil war, so she decided to flee her home country. She managed to reach Turkey through Lebanon." },
  { id: 'y111_ext_164', sectionId: 'sec09_hybrid', qNum: 47, word: 'sink', syllables: 'sink', pos: 'v./n.', cefr: 'Lv. 3', zh: '下沉、沉沒', collocations: ["the boat began to sink (船開始下沉)"], context: "From Turkey, she boarded a small boat that held 20 people and set sail into the deep waters of the Aegean Sea. But 30 minutes later, the engine stopped and the boat began to sink." },
  { id: 'y111_ext_165', sectionId: 'sec09_hybrid', qNum: 47, word: 'dive', syllables: 'dive', pos: 'v./n.', cefr: 'Lv. 3', zh: '跳水、潛水、俯衝', collocations: ["dove into the cold water (跳入冰冷的海水中)"], context: "Yusra dove into the cold water, and—with the help of her sister and two men—swam and pushed the boat for over three hours to reach the Greek island of Lesbos. They saved everyone aboard." },
  { id: 'y111_ext_166', sectionId: 'sec09_hybrid', qNum: 47, word: 'aboard', syllables: 'a-board', pos: 'adv./prep.', cefr: 'Lv. 3', zh: '在船上、在飛機上', collocations: ["saved everyone aboard (救了船上的每一個人)"], context: "Yusra dove into the cold water, and—with the help of her sister and two men—swam and pushed the boat for over three hours to reach the Greek island of Lesbos. They saved everyone aboard." },
  { id: 'y111_ext_167', sectionId: 'sec09_hybrid', qNum: 47, word: 'eventual', syllables: 'e-ven-tu-al', pos: 'adj.', cefr: 'Lv. 4', zh: '最終的、最後的', collocations: ["eventually to thermoplastic (最終發展為熱塑性塑膠)"], context: "Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games." },
  { id: 'y111_ext_168', sectionId: 'sec09_hybrid', qNum: 47, word: 'inspire', syllables: 'in-spire', pos: 'v.', cefr: 'Lv. 4', zh: '激勵、鼓舞、啟發', collocations: ["inspire others to pursue their dreams (激勵他人追逐夢想)"], context: "Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games." },
  { id: 'y111_ext_169', sectionId: 'sec09_hybrid', qNum: 47, word: 'pursue', syllables: 'pur-sue', pos: 'v.', cefr: 'Lv. 4', zh: '追求、追逐、從事', collocations: ["pursue their dreams (追逐他們的夢想)"], context: "Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games." },
  { id: 'y111_ext_170', sectionId: 'sec09_hybrid', qNum: 47, word: 'incredible', syllables: 'in-cred-i-ble', pos: 'adj.', cefr: 'Lv. 4', zh: '難以置信的、驚人的', collocations: ["her incredible story (她令人難以置信的故事)"], context: "Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games." },
  { id: 'y111_ext_171', sectionId: 'sec09_hybrid', qNum: 47, word: 'opportunity', syllables: 'op-por-tu-ni-ty', pos: 'n.', cefr: 'Lv. 3', zh: '機會、時機', collocations: ["won her the opportunity to participate (為她贏得參加的機會)"], context: "Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games." },
  { id: 'y111_ext_172', sectionId: 'sec09_hybrid', qNum: 47, word: 'democratic', syllables: 'dem-o-crat-ic', pos: 'adj.', cefr: 'Lv. 3', zh: '民主的', collocations: ["Democratic Republic of the Congo (剛果民主共和國)"], context: "Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa." },
  { id: 'y111_ext_173', sectionId: 'sec09_hybrid', qNum: 47, word: 'republic', syllables: 're-pub-lic', pos: 'n.', cefr: 'Lv. 3', zh: '共和國', collocations: ["Democratic Republic of the Congo (剛果民主共和國)"], context: "Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa." },
  { id: 'y111_ext_174', sectionId: 'sec09_hybrid', qNum: 47, word: 'zone', syllables: 'zone', pos: 'n./v.', cefr: 'Lv. 3', zh: '區域、地帶', collocations: ["escaping from the war zone (逃離戰區)", "an active zone (活力活動區)"], context: "Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa." },
  { id: 'y111_ext_175', sectionId: 'sec09_hybrid', qNum: 47, word: 'wander', syllables: 'wan-der', pos: 'v./n.', cefr: 'Lv. 3', zh: '漫遊、遷徙、流浪', collocations: ["wandering in bands (成群結隊遷徙)", "wander alone in a rainforest (獨自在雨林中流浪)"], context: "Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa." },
  { id: 'y111_ext_176', sectionId: 'sec09_hybrid', qNum: 47, word: 'rescue', syllables: 'res-cue', pos: 'v./n.', cefr: 'Lv. 4', zh: '救援、營救', collocations: ["before being rescued and taken to... (在獲救並被送到…之前)"], context: "Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa." },
  { id: 'y111_ext_177', sectionId: 'sec09_hybrid', qNum: 47, word: 'capital', syllables: 'cap-i-tal', pos: 'n./adj.', cefr: 'Lv. 4', zh: '首都；資本；大寫字母', collocations: ["in the capital, Kinshasa (在首都金夏沙)"], context: "Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa." },
  { id: 'y111_ext_178', sectionId: 'sec09_hybrid', qNum: 47, word: 'strength', syllables: 'strength', pos: 'n.', cefr: 'Lv. 3', zh: '力量、實力、優勢', collocations: ["gained strength in body and mind (獲得了身心的力量)"], context: "There, Popole discovered judo, from which he gained strength in body and mind. 'Judo helped me by giving me serenity, discipline, commitment—everything,' he said. He trained hard and became a professional judoka." },
  { id: 'y111_ext_179', sectionId: 'sec09_hybrid', qNum: 47, word: 'professional', syllables: 'pro-fes-sion-al', pos: 'adj./n.', cefr: 'Lv. 4', zh: '專業的、職業的；專業人士', collocations: ["professional crew members / judoka (專業工作人員／職業柔道選手)"], context: "There, Popole discovered judo, from which he gained strength in body and mind. 'Judo helped me by giving me serenity, discipline, commitment—everything,' he said. He trained hard and became a professional judoka." },
  { id: 'y111_ext_180', sectionId: 'sec09_hybrid', qNum: 47, word: 'competition', syllables: 'com-pe-ti-tion', pos: 'n.', cefr: 'Lv. 4', zh: '比賽、競賽', collocations: ["each time he lost a competition (每當他輸掉比賽)"], context: "However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection." },
  { id: 'y111_ext_181', sectionId: 'sec09_hybrid', qNum: 47, word: 'coach', syllables: 'coach', pos: 'n./v.', cefr: 'Lv. 3', zh: '教練；指導', collocations: ["his coaches would lock him in a cage (他的教練會把他關在籠子裡)"], context: "However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection." },
  { id: 'y111_ext_182', sectionId: 'sec09_hybrid', qNum: 47, word: 'lock', syllables: 'lock', pos: 'v./n.', cefr: 'Lv. 3', zh: '鎖上、關進；鎖', collocations: ["lock him in a cage (把他關在籠子裡)"], context: "However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection." },
  { id: 'y111_ext_183', sectionId: 'sec09_hybrid', qNum: 47, word: 'abuse', syllables: 'a-buse', pos: 'v./n.', cefr: 'Lv. 5', zh: '虐待、濫用', collocations: ["was cruelly abused (遭到殘酷虐待)"], context: "However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection." },
  { id: 'y111_ext_184', sectionId: 'sec09_hybrid', qNum: 47, word: 'medal', syllables: 'med-al', pos: 'n.', cefr: 'Lv. 3', zh: '獎牌、勳章', collocations: ["winning medals (贏得獎牌)"], context: "However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection." },
  { id: 'y111_ext_185', sectionId: 'sec09_hybrid', qNum: 47, word: 'championship', syllables: 'cham-pi-on-ship', pos: 'n.', cefr: 'Lv. 4', zh: '錦標賽、冠軍賽', collocations: ["World Championships (世界錦標賽)"], context: "However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection." },
  { id: 'y111_ext_186', sectionId: 'sec09_hybrid', qNum: 47, word: 'protection', syllables: 'pro-tec-tion', pos: 'n.', cefr: 'Lv. 3', zh: '保護、防護、庇護', collocations: ["for protection of their head (為了保護頭部)", "seek protection (尋求庇護)"], context: "However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection." },
  { id: 'y111_ext_187', sectionId: 'sec09_hybrid', qNum: 47, word: 'grant', syllables: 'grant', pos: 'v./n.', cefr: 'Lv. 5', zh: '授予、給予；補助金', collocations: ["was granted asylum (獲得給予政治庇護)"], context: "Popole was granted asylum in 2014 by Brazilian government and later continued judo training at a youth facility. He made his Olympic debut at Rio 2016. He also represented the Refugee Olympic Team in 2021 Tokyo Games." },
  { id: 'y111_ext_188', sectionId: 'sec09_hybrid', qNum: 47, word: 'facility', syllables: 'fa-cil-i-ty', pos: 'n.', cefr: 'Lv. 4', zh: '設施、場所、機構', collocations: ["at a youth facility (在青年訓練設施／中心)"], context: "Popole was granted asylum in 2014 by Brazilian government and later continued judo training at a youth facility. He made his Olympic debut at Rio 2016. He also represented the Refugee Olympic Team in 2021 Tokyo Games." },
  { id: 'y111_ext_189', sectionId: 'sec09_hybrid', qNum: 47, word: 'represent', syllables: 'rep-re-sent', pos: 'v.', cefr: 'Lv. 3', zh: '代表、象徵', collocations: ["represented the Refugee Olympic Team (代表難民奧運代表隊)"], context: "Popole was granted asylum in 2014 by Brazilian government and later continued judo training at a youth facility. He made his Olympic debut at Rio 2016. He also represented the Refugee Olympic Team in 2021 Tokyo Games." },

  // -------------------- ⑩中譯英 (共 7 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_vt1_01', sectionId: 'sec10_trans', qNum: 1, word: 'temporary', syllables: 'tem-po-rar-y', pos: 'adj.', cefr: 'Lv. 3', zh: '短暫的、暫時的、臨時的', collocations: ['a temporary life experience (短暫的人生體驗)', 'temporary shelter (臨時庇護所)'], context: "Keeping a pet is not a temporary life experience, but a lifelong commitment to the animal." },
  { id: 'y111_vt1_02', sectionId: 'sec10_trans', qNum: 1, word: 'lifelong', syllables: 'life-long', pos: 'adj.', cefr: 'Lv. 6', zh: '終生的、畢生的', collocations: ['a lifelong commitment to + N (對…的終生承諾)', 'lifelong learning (終身學習)'], context: "Adopting a dog is a lifelong commitment that requires patience and love." },
  { id: 'y111_vt1_03', sectionId: 'sec10_trans', qNum: 1, word: 'commitment', syllables: 'com-mit-ment', pos: 'n.', cefr: 'Lv. 5', zh: '承諾、奉獻、責任', collocations: ['a lifelong commitment to + N/V-ing (對…的終生承諾)'], context: "Keeping a pet is a lifelong commitment to the animal." },
  { id: 'y111_vt1_04', sectionId: 'sec10_trans', qNum: 2, word: 'neglect', syllables: 'ne-glect', pos: 'v./n.', cefr: 'Lv. 4', zh: '忽略、疏忽、疏於照顧', collocations: ['neglect the responsibility to + V (忽略…的責任)', 'neglect one’s duties (玩忽職守)'], context: "While enjoying the joy that pets bring us, we should not neglect the responsibility to take good care of them." },
  { id: 'y111_vt1_05', sectionId: 'sec10_trans', qNum: 2, word: 'overlook', syllables: 'o-ver-look', pos: 'v.', cefr: 'Lv. 4', zh: '忽略、漏看；俯瞰', collocations: ['overlook our responsibility (忽略我們的責任)'], context: "We should never overlook our responsibility to care for our pets properly." },
  { id: 'y111_vt1_06', sectionId: 'sec10_trans', qNum: 2, word: 'fulfill', syllables: 'ful-fill', pos: 'v.', cefr: 'Lv. 4', zh: '履行、善盡、實現', collocations: ['fulfill the responsibility of + V-ing / to + V (善盡…的責任)', 'fulfill one’s dream (實現夢想)'], context: "We must fulfill our responsibility to take good care of our pets." },
  { id: 'y111_vt1_07', sectionId: 'sec10_trans', qNum: 2, word: 'responsibility', syllables: 're-spon-si-bil-i-ty', pos: 'n.', cefr: 'Lv. 3', zh: '責任、職責', collocations: ['take / fulfill the responsibility of + V-ing (負起／善盡…的責任)'], context: "Pet owners have the responsibility to provide food, shelter, and medical care." },

  // -------------------- ⑪英文作文 (共 38 字，大考中心 Lv. 3 ～ Lv. 6) --------------------
  { id: 'y111_ve1_01', sectionId: 'sec11_essay', qNum: 1, word: 'recreational', syllables: 'rec-re-a-tion-al', pos: 'adj.', cefr: 'Lv. 6', zh: '消遣的、娛樂的、休閒的', collocations: ['recreational facilities / space (休閒設施／休閒空間)'], context: "Modern parks should offer diverse recreational facilities for people of all ages." },
  { id: 'y111_ve1_02', sectionId: 'sec11_essay', qNum: 1, word: 'accessible', syllables: 'ac-ces-si-ble', pos: 'adj.', cefr: 'Lv. 5', zh: '可到達的、易接近的、無障礙的', collocations: ['easily accessible to + 對象 (對…而言易於前往／無障礙)', 'wheelchair-accessible (輪椅可通行的)'], context: "An ideal park should be easily accessible to the elderly, children, and wheelchair users." },
  { id: 'y111_ve1_04', sectionId: 'sec11_essay', qNum: 1, word: 'shade', syllables: 'shade', pos: 'n./v.', cefr: 'Lv. 4', zh: '樹蔭、陰涼處；遮蔭', collocations: ['under the shade of trees (在樹蔭下)', 'provide shade from the sun (提供遮陽樹蔭)'], context: "Wide-crowned trees provide essential shade during hot summer afternoons." },
  { id: 'y111_ve1_08', sectionId: 'sec11_essay', qNum: 1, word: 'sustainable', syllables: 'sus-tain-a-ble', pos: 'adj.', cefr: 'Lv. 5', zh: '永續的、環保可持續的', collocations: ['eco-friendly and sustainable design (環保且永續的設計)'], context: "Permeable pavements and rainwater harvesting support sustainable park management." },
  { id: 'y111_ext_190', sectionId: 'sec11_essay', qNum: 1, word: 'locate', syllables: 'lo-cate', pos: 'v.', cefr: 'Lv. 3', zh: '位於、坐落於；找出位置', collocations: ["is located in a sunny open space (位於陽光充足的開闊空間)"], context: "First, Park A is located in a sunny open space under a bright sky. It features fun playground equipment, slides, climbing bars, and soft ground mats." },
  { id: 'y111_ext_191', sectionId: 'sec11_essay', qNum: 1, word: 'equipment', syllables: 'e-quip-ment', pos: 'n.', cefr: 'Lv. 4', zh: '設備、器材（不可數）', collocations: ["fun playground equipment (好玩的遊樂器材)"], context: "First, Park A is located in a sunny open space under a bright sky. It features fun playground equipment, slides, climbing bars, and soft ground mats." },
  { id: 'y111_ext_192', sectionId: 'sec11_essay', qNum: 1, word: 'characterize', syllables: 'char-ac-ter-ize', pos: 'v.', cefr: 'Lv. 5', zh: '以…為特色、刻畫', collocations: ["is characterized by many tall trees (以許多高大樹木為特色)"], context: "On the other hand, Park B is characterized by many tall trees, green plants, and a big grass area. In this quiet place, people can take a walk, fly a kite, or walk the dog in the fresh air. In short, both parks are great places to visit for different kinds of fun." },
  { id: 'y111_ext_193', sectionId: 'sec11_essay', qNum: 1, word: 'meanwhile', syllables: 'mean-while', pos: 'adv.', cefr: 'Lv. 3', zh: '同時、在此期間', collocations: ["Meanwhile, parents and older people can rest... (同時，父母與長輩可以休息…)"], context: "For example, kids can play frisbee, run around, or play on the slide in the sunny area. Meanwhile, parents and older people can sit on benches, rest under the tall trees, and enjoy the cool air. In addition, families can have a nice picnic on the soft grass together on weekends. All in all, a park with both exciting games and green nature is truly the best place for families to spend happy time together." },
  { id: 'y111_ext_194', sectionId: 'sec11_essay', qNum: 1, word: 'unique', syllables: 'u-nique', pos: 'adj.', cefr: 'Lv. 3', zh: '獨特的、獨一無二的', collocations: ["unique features / charms (獨特風貌／魅力)"], context: "Stepping into different parks is like entering different worlds with unique charms." },
  { id: 'y111_ext_195', sectionId: 'sec11_essay', qNum: 1, word: 'charm', syllables: 'charm', pos: 'n./v.', cefr: 'Lv. 3', zh: '魅力、吸引力', collocations: ["with unique charms (擁有獨特魅力)"], context: "Stepping into different parks is like entering different worlds with unique charms." },
  { id: 'y111_ext_196', sectionId: 'sec11_essay', qNum: 1, word: 'colorful', syllables: 'col-or-ful', pos: 'adj.', cefr: 'Lv. 3', zh: '色彩繽紛的、豐富多彩的', collocations: ["colorful glass beads / playground structures (彩色玻璃珠／色彩豐富的遊樂設施)"], context: "To begin with, Park A is located in a bright, wide area with very few trees. It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats. Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely." },
  { id: 'y111_ext_197', sectionId: 'sec11_essay', qNum: 1, word: 'structure', syllables: 'struc-ture', pos: 'n./v.', cefr: 'Lv. 3', zh: '結構、構造、建築物', collocations: ["structure and cell types (結構與細胞類型)", "playground structures (遊樂設施)"], context: "To begin with, Park A is located in a bright, wide area with very few trees. It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats. Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely." },
  { id: 'y111_ext_198', sectionId: 'sec11_essay', qNum: 1, word: 'twin', syllables: 'twin', pos: 'adj./n.', cefr: 'Lv. 3', zh: '雙的、成對的；雙胞胎', collocations: ["twin slides (雙滑梯)"], context: "To begin with, Park A is located in a bright, wide area with very few trees. It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats. Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely." },
  { id: 'y111_ext_199', sectionId: 'sec11_essay', qNum: 1, word: 'frame', syllables: 'frame', pos: 'n./v.', cefr: 'Lv. 4', zh: '框架、攀爬架', collocations: ["metal climbing frames (金屬攀爬架)"], context: "To begin with, Park A is located in a bright, wide area with very few trees. It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats. Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely." },
  { id: 'y111_ext_200', sectionId: 'sec11_essay', qNum: 1, word: 'facility', syllables: 'fa-cil-i-ty', pos: 'n.', cefr: 'Lv. 4', zh: '設施、場所、機構', collocations: ["at a youth facility (在青年訓練設施／中心)"], context: "To begin with, Park A is located in a bright, wide area with very few trees. It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats. Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely." },
  { id: 'y111_ext_201', sectionId: 'sec11_essay', qNum: 1, word: 'physical', syllables: 'phys-i-cal', pos: 'adj.', cefr: 'Lv. 4', zh: '實體的、物質的；身體的', collocations: ["the physical book (實體書)", "physical health / skills (身體健康／體能技巧)"], context: "To begin with, Park A is located in a bright, wide area with very few trees. It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats. Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely." },
  { id: 'y111_ext_202', sectionId: 'sec11_essay', qNum: 1, word: 'contrast', syllables: 'con-trast', pos: 'n./v.', cefr: 'Lv. 4', zh: '對比、對照', collocations: ["In contrast, Park B... (相對地，公園 B…)"], context: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors." },
  { id: 'y111_ext_203', sectionId: 'sec11_essay', qNum: 1, word: 'lush', syllables: 'lush', pos: 'adj.', cefr: 'Lv. 6', zh: '茂密的、蔥鬱的', collocations: ["lush trees (茂密的樹木)"], context: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors." },
  { id: 'y111_ext_204', sectionId: 'sec11_essay', qNum: 1, word: 'neat', syllables: 'neat', pos: 'adj.', cefr: 'Lv. 3', zh: '整齊的、俐落的', collocations: ["neat leafy bushes (整齊的枝葉灌木)"], context: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors." },
  { id: 'y111_ext_205', sectionId: 'sec11_essay', qNum: 1, word: 'bush', syllables: 'bush', pos: 'n.', cefr: 'Lv. 3', zh: '灌木、矮樹叢', collocations: ["neat leafy bushes (整齊的枝葉灌木)"], context: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors." },
  { id: 'y111_ext_206', sectionId: 'sec11_essay', qNum: 1, word: 'lawn', syllables: 'lawn', pos: 'n.', cefr: 'Lv. 3', zh: '草坪、草地', collocations: ["across an open lawn (橫跨開闊草坪)"], context: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors." },
  { id: 'y111_ext_207', sectionId: 'sec11_essay', qNum: 1, word: 'boast', syllables: 'boast', pos: 'v./n.', cefr: 'Lv. 4', zh: '擁有（自豪的特色）；誇耀', collocations: ["boasts rich greenery and fresh air (擁有豐富的綠意與新鮮空氣)"], context: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors." },
  { id: 'y111_ext_208', sectionId: 'sec11_essay', qNum: 1, word: 'resident', syllables: 'res-i-dent', pos: 'n./adj.', cefr: 'Lv. 5', zh: '居民、住戶', collocations: ["for local residents to walk the dog (讓當地居民遛狗)"], context: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors." },
  { id: 'y111_ext_209', sectionId: 'sec11_essay', qNum: 1, word: 'perspective', syllables: 'per-spec-tive', pos: 'n.', cefr: 'Lv. 5', zh: '觀點、角度、視野', collocations: ["From my perspective (從我的觀點來看)"], context: "From my perspective, an ideal park should combine lively play areas with spacious, shaded green space. The main reason is that a well-balanced park supports both physical health and emotional well-being for the whole community." },
  { id: 'y111_ext_210', sectionId: 'sec11_essay', qNum: 1, word: 'lively', syllables: 'live-ly', pos: 'adj.', cefr: 'Lv. 3', zh: '充滿活力的、生氣勃勃的', collocations: ["lively play areas (充滿活力的遊樂區)"], context: "From my perspective, an ideal park should combine lively play areas with spacious, shaded green space. The main reason is that a well-balanced park supports both physical health and emotional well-being for the whole community." },
  { id: 'y111_ext_211', sectionId: 'sec11_essay', qNum: 1, word: 'spacious', syllables: 'spa-cious', pos: 'adj.', cefr: 'Lv. 5', zh: '寬敞的、開闊的', collocations: ["spacious, shaded green space (寬敞遮蔭的綠地)"], context: "From my perspective, an ideal park should combine lively play areas with spacious, shaded green space. The main reason is that a well-balanced park supports both physical health and emotional well-being for the whole community." },
  { id: 'y111_ext_212', sectionId: 'sec11_essay', qNum: 1, word: 'emotional', syllables: 'e-mo-tion-al', pos: 'adj.', cefr: 'Lv. 3', zh: '情緒的、情感的、心理的', collocations: ["emotional well-being (心理／情緒福祉)"], context: "From my perspective, an ideal park should combine lively play areas with spacious, shaded green space. The main reason is that a well-balanced park supports both physical health and emotional well-being for the whole community." },
  { id: 'y111_ext_213', sectionId: 'sec11_essay', qNum: 1, word: 'community', syllables: 'com-mu-ni-ty', pos: 'n.', cefr: 'Lv. 4', zh: '社區、社群、社會', collocations: ["for the whole community (為整個社區)"], context: "From my perspective, an ideal park should combine lively play areas with spacious, shaded green space. The main reason is that a well-balanced park supports both physical health and emotional well-being for the whole community." },
  { id: 'y111_ext_214', sectionId: 'sec11_essay', qNum: 1, word: 'zone', syllables: 'zone', pos: 'n./v.', cefr: 'Lv. 3', zh: '區域、地帶', collocations: ["escaping from the war zone (逃離戰區)", "an active zone (活力活動區)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_215', sectionId: 'sec11_essay', qNum: 1, word: 'relax', syllables: 're-lax', pos: 'v.', cefr: 'Lv. 3', zh: '放鬆、休息', collocations: ["relax on benches in the cool shade (在涼爽樹蔭下的長椅放鬆)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_216', sectionId: 'sec11_essay', qNum: 1, word: 'moreover', syllables: 'more-o-ver', pos: 'adv.', cefr: 'Lv. 4', zh: '此外、而且', collocations: ["Moreover, 84 percent of human genes... (此外，84% 的人類基因…)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_217', sectionId: 'sec11_essay', qNum: 1, word: 'chat', syllables: 'chat', pos: 'v./n.', cefr: 'Lv. 3', zh: '聊天、閒談', collocations: ["chat with neighbors comfortably (自在地與鄰居聊天)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_218', sectionId: 'sec11_essay', qNum: 1, word: 'furthermore', syllables: 'fur-ther-more', pos: 'adv.', cefr: 'Lv. 4', zh: '再者、此外', collocations: ["Furthermore, an open grassy field... (再者，開闊的草地…)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_219', sectionId: 'sec11_essay', qNum: 1, word: 'grassy', syllables: 'grass-y', pos: 'adj.', cefr: 'Lv. 3', zh: '長滿草的、草地的', collocations: ["an open grassy field (開闊的草地)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_220', sectionId: 'sec11_essay', qNum: 1, word: 'ultimate', syllables: 'ul-ti-mate', pos: 'adj.', cefr: 'Lv. 5', zh: '最終的、極致的', collocations: ["Ultimately, such a thoughtful park... (最終，這樣用心規劃的公園…)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_221', sectionId: 'sec11_essay', qNum: 1, word: 'thoughtful', syllables: 'thought-ful', pos: 'adj.', cefr: 'Lv. 4', zh: '體貼的、用心周到的', collocations: ["such a thoughtful park (這樣用心規劃的公園)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_222', sectionId: 'sec11_essay', qNum: 1, word: 'gathering', syllables: 'gath-er-ing', pos: 'n.', cefr: 'Lv. 5', zh: '聚會、聚集', collocations: ["a favorite gathering spot (最愛的聚會場所)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." },
  { id: 'y111_ext_223', sectionId: 'sec11_essay', qNum: 1, word: 'refresh', syllables: 're-fresh', pos: 'v.', cefr: 'Lv. 6', zh: '使精神振作、使神清氣爽', collocations: ["feels welcome and refreshed (感到受歡迎且神清氣爽)"], context: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed." }

];

  const QUESTIONS_DATA = [
  {
    id: 'q1', sectionId: 'sec01_vocab', num: 1,
    fullSentence: "When Jeffery doesn't feel like cooking, he often orders pizza online and has it delivered to his house.",
    displayStem: "When Jeffery doesn't feel like cooking, he often orders pizza online and has it _______ to his house.",
    zhTranslation: "當傑佛瑞不想煮飯時，他經常在網路上訂購披薩，並請人把披薩外送到他家。",
    options: [
      { key: 'A', text: 'advanced', zh: '推進；預付' },
      { key: 'B', text: 'delivered', zh: '遞送、外送' },
      { key: 'C', text: 'offered', zh: '提供' },
      { key: 'D', text: 'stretched', zh: '伸展、拉長' }
    ],
    answer: 'B',
    vocabIds: ['y111_ext_001'],
    chunks: [
      { text: "When Jeffery doesn't feel like cooking,", role: "時間副詞子句（條件背景）", type: "c2" },
      { text: "he often orders pizza online", role: "主要子句動作 1 (S + V1 + O)", type: "c1" },
      { text: "and has it delivered to his house.", role: "主要子句動作 2 (使役動詞 have + O + p.p.)", type: "c3" }
    ],
    grammarNote: "1. <strong>feel like + V-ing</strong>：想要做某事。<br>2. <strong>have + 受詞 (it = pizza) + 過去分詞 (p.p.)</strong>：表示「請人把某事做好／讓某物被…」，因為披薩是被外送的，故用被動語態 delivered。",
    discourseNote: "<strong>因果／問題解決邏輯：</strong>前半句提出情境「不想煮飯（原因）」，後半句用兩個並列動作「線上訂購 → 送到家（解決方案）」收尾。抓到 pizza 與 to his house 的空間移動關係，即可鎖定 delivered。"
  },
  {
    id: 'q2', sectionId: 'sec01_vocab', num: 2,
    fullSentence: "Jane is the best assistant I have ever had. I cannot imagine running my office without her help.",
    displayStem: "Jane is the best _______ I have ever had. I cannot imagine running my office without her help.",
    zhTranslation: "珍是我遇過最棒的助理。我無法想像沒有她的幫忙要怎麼經營我的辦公室。",
    options: [
      { key: 'A', text: 'assistant', zh: '助理' },
      { key: 'B', text: 'influence', zh: '影響' },
      { key: 'C', text: 'contribution', zh: '貢獻' },
      { key: 'D', text: 'politician', zh: '政治人物' }
    ],
    answer: 'A',
    vocabIds: ['y111_v02_1', 'y111_v02_3', 'y111_v02_4'],
    chunks: [
      { text: "Jane is the best assistant", role: "主幹 (S + V + SC)", type: "c1" },
      { text: "[that] I have ever had.", role: "關係子句修飾 assistant（省略關代）", type: "c2" },
      { text: "I cannot imagine running my office", role: "補充說明 (S + V + V-ing)", type: "c1" },
      { text: "without her help.", role: "介系詞片語（關鍵線索）", type: "c3" }
    ],
    grammarNote: "1. <strong>the + 最高級 + N + (that) S + have ever + p.p.</strong>：「某人所遇過最…的…」。<br>2. <strong>imagine + V-ing</strong>：想像做某事（後接動名詞 running）。",
    discourseNote: "<strong>論點＋佐證句型：</strong>第一句先下評價（Jane 是最棒的…），第二句立刻解釋原因（沒有她的幫忙就無法經營辦公室）。由 office 與 help 可精準推論其職業身分為 assistant。"
  },
  {
    id: 'q3', sectionId: 'sec01_vocab', num: 3,
    fullSentence: "The temple celebrated the Mazu Festival by hosting ten days of lion dances, Taiwanese operas, and traditional hand puppet shows.",
    displayStem: "The temple celebrated the Mazu Festival by hosting ten days of lion dances, Taiwanese operas, and traditional hand _______ shows.",
    zhTranslation: "這座廟宇藉由舉辦為期十天的舞獅、歌仔戲與傳統布袋戲表演來慶祝媽祖文化節。",
    options: [
      { key: 'A', text: 'chat', zh: '聊天' },
      { key: 'B', text: 'quiz', zh: '小考、測驗' },
      { key: 'C', text: 'puppet', zh: '木偶、布袋戲偶' },
      { key: 'D', text: 'variety', zh: '多樣性；綜藝' }
    ],
    answer: 'C',
    vocabIds: ['y111_v03_1', 'y111_ext_002', 'y111_ext_003', 'y111_ext_004'],
    chunks: [
      { text: "The temple celebrated the Mazu Festival", role: "核心主幹 (S + V + O)", type: "c1" },
      { text: "by hosting ten days of", role: "方式介系詞片語 (by + V-ing)", type: "c2" },
      { text: "lion dances, Taiwanese operas, and traditional hand puppet shows.", role: "三個並列同性質文化表演名詞", type: "c3" }
    ],
    grammarNote: "<strong>by + V-ing</strong> 表示「藉由…方式」。注意後方三個名詞片語呈現 <strong>A, B, and C</strong> 的平行結構（舞獅、歌仔戲、傳統布袋戲）。",
    discourseNote: "<strong>平行列舉線索：</strong>看到 A, B, and C 結構時，C 的屬性必定與 A（舞獅）、B（歌仔戲）同屬「台灣傳統廟會表演」，故 hand puppet shows（掌中戲／布袋戲）為唯一合理搭配。"
  },
  {
    id: 'q4', sectionId: 'sec01_vocab', num: 4,
    fullSentence: "The new vaccine was banned by the Food and Drug Administration due to its potentially fatal side effects.",
    displayStem: "The new vaccine was banned by the Food and Drug Administration due to its _______ fatal side effects.",
    zhTranslation: "這款新疫苗因為具有可能致命的副作用，而遭到食品藥物管理局禁止使用。",
    options: [
      { key: 'A', text: 'potentially', zh: '潛在地、可能地' },
      { key: 'B', text: 'delicately', zh: '精緻地、微妙地' },
      { key: 'C', text: 'ambiguously', zh: '模稜兩可地' },
      { key: 'D', text: 'optionally', zh: '非強制地' }
    ],
    answer: 'A',
    vocabIds: ['y111_v04_1', 'y111_v04_2', 'y111_v04_3', 'y111_v04_4', 'y111_v04_5', 'y111_ext_005', 'y111_ext_006', 'y111_ext_007'],
    chunks: [
      { text: "The new vaccine was banned", role: "被動主幹 (S + be + p.p.)", type: "c1" },
      { text: "by the Food and Drug Administration", role: "執行單位（食藥署）", type: "c2" },
      { text: "due to its potentially fatal side effects.", role: "原因片語 (due to + N)", type: "c3" }
    ],
    grammarNote: "1. <strong>due to + 名詞片語</strong>（= because of）：因為…。<br>2. 詞性修飾鏈：副詞 <strong>potentially</strong> 修飾形容詞 <strong>fatal</strong>，再一起修飾名詞 <strong>side effects</strong>。",
    discourseNote: "<strong>因果語氣一致性：</strong>主句「疫苗被禁用（負面結果）」搭配原因「致命副作用（嚴重風險）」，修飾 fatal 的副詞必須合理表達風險程度，potentially fatal（可能致命的）為醫療新聞高頻搭配。"
  },
  {
    id: 'q5', sectionId: 'sec01_vocab', num: 5,
    fullSentence: "Tagging the photos with dates and keywords helps you sort them easily in your file.",
    displayStem: "_______ the photos with dates and keywords helps you sort them easily in your file.",
    zhTranslation: "用日期和關鍵字為照片加上標籤，能幫助你在檔案夾裡輕鬆地將它們分類。",
    options: [
      { key: 'A', text: 'Tagging', zh: '加標籤、標記' },
      { key: 'B', text: 'Flocking', zh: '群集、蜂擁' },
      { key: 'C', text: 'Rolling', zh: '滾動' },
      { key: 'D', text: 'Snapping', zh: '快拍；折斷' }
    ],
    answer: 'A',
    vocabIds: ['y111_v05_1', 'y111_v05_2', 'y111_v05_3'],
    chunks: [
      { text: "Tagging the photos with dates and keywords", role: "動名詞片語當單數主詞", type: "c1" },
      { text: "helps you [to] sort them easily", role: "單數動詞 + O + 原形動詞補語", type: "c2" },
      { text: "in your file.", role: "地點副詞片語", type: "c3" }
    ],
    grammarNote: "1. <strong>動名詞片語 (V-ing...) 當主詞</strong>視為單數，因此後接單數動詞 <strong>helps</strong>。<br>2. <strong>tag A with B</strong>：用 B 為 A 加上標籤。",
    discourseNote: "<strong>手段與目的關係：</strong>後半句點出目的「幫你輕鬆分類檔案（sort them easily）」，前半句必須是能達成「分類」的手段，即「用日期與關鍵字標記（Tagging）」。"
  },
  {
    id: 'q6', sectionId: 'sec01_vocab', num: 6,
    fullSentence: "An agreeable person is usually pleasant and easy to get along with, but don't expect that he or she will always say 'yes' to everything.",
    displayStem: "An _______ person is usually pleasant and easy to get along with, but don't expect that he or she will always say \"yes\" to everything.",
    zhTranslation: "隨和的人通常令人愉快且容易相處，但別期待他或她凡事都會說「好」。",
    options: [
      { key: 'A', text: 'enormous', zh: '巨大的' },
      { key: 'B', text: 'intimate', zh: '親密的' },
      { key: 'C', text: 'agreeable', zh: '隨和的、好相處的' },
      { key: 'D', text: 'ultimate', zh: '最終的' }
    ],
    answer: 'C',
    vocabIds: ['y111_v06_1', 'y111_v06_2', 'y111_v06_3', 'y111_v06_4'],
    chunks: [
      { text: "An agreeable person", role: "主詞", type: "c1" },
      { text: "is usually pleasant and easy to get along with,", role: "定義說明（同義線索）", type: "c2" },
      { text: "but don't expect that he or she will always say 'yes' to everything.", role: "轉折讓步子句 (but...)", type: "c3" }
    ],
    grammarNote: "1. 不定冠詞 <strong>An</strong> 提示空格必須是母音開頭的單字（四個選項皆是，需靠語意判斷）。<br>2. <strong>get along with sb</strong>：與某人相處融洽。",
    discourseNote: "<strong>「定義＋轉折」雙重線索：</strong>前半句直接給出定義「令人愉快且好相處」；後半句用 <strong>but</strong> 轉折「別期待他凡事都說 yes」，巧妙呼應字根 agree → agreeable（隨和但非盲從）。"
  },
  {
    id: 'q7', sectionId: 'sec01_vocab', num: 7,
    fullSentence: "Hidden deep in a small alley among various tiny shops, the entrance of the Michelin star restaurant is barely visible to passersby.",
    displayStem: "Hidden deep in a small alley among various tiny shops, the entrance of the Michelin star restaurant is barely _______ to passersby.",
    zhTranslation: "深藏在眾多小店之間的一條小巷裡，這家米其林星級餐廳的入口對路人而言幾乎看不見。",
    options: [
      { key: 'A', text: 'identical', zh: '完全相同的' },
      { key: 'B', text: 'visible', zh: '看得見的' },
      { key: 'C', text: 'available', zh: '可取得的、有空的' },
      { key: 'D', text: 'remarkable', zh: '非凡的' }
    ],
    answer: 'B',
    vocabIds: ['y111_v07_1', 'y111_v07_2', 'y111_v07_3', 'y111_ext_008', 'y111_ext_009', 'y111_ext_010'],
    chunks: [
      { text: "Hidden deep in a small alley among various tiny shops,", role: "分詞構句（表狀態／原因，省略 Being）", type: "c2" },
      { text: "the entrance of the Michelin star restaurant", role: "真正主詞", type: "c1" },
      { text: "is barely visible to passersby.", role: "主幹動詞與補語（幾乎看不見）", type: "c3" }
    ],
    grammarNote: "1. <strong>分詞構句還原</strong>：Because the entrance is hidden deep..., → 省略連接詞與主詞，保留過去分詞 <strong>Hidden</strong> 放句首。<br>2. <strong>barely</strong> 為否定副詞，意為「幾乎不」。",
    discourseNote: "<strong>前後因果呼應：</strong>句首分詞片語說明「深藏在小巷與眾多小店之中」，導致的必然結果就是對路人而言「幾乎看不見（barely visible）」。"
  },
  {
    id: 'q8', sectionId: 'sec01_vocab', num: 8,
    fullSentence: "The original budget for my round-island trip was NT$5,000, but the eventual cost is likely to be 50 percent higher.",
    displayStem: "The original budget for my round-island trip was NT$5,000, but the _______ cost is likely to be 50 percent higher.",
    zhTranslation: "我原本的環島旅行預算是新台幣 5,000 元，但最終的花費很可能會高出百分之五十。",
    options: [
      { key: 'A', text: 'moderate', zh: '適度的、中等的' },
      { key: 'B', text: 'absolute', zh: '絕對的' },
      { key: 'C', text: 'promising', zh: '有希望的' },
      { key: 'D', text: 'eventual', zh: '最終的' }
    ],
    answer: 'D',
    vocabIds: ['y111_v08_1', 'y111_v08_2', 'y111_v08_3', 'y111_v08_4', 'y111_ext_011', 'y111_ext_012', 'y111_ext_013'],
    chunks: [
      { text: "The original budget for my round-island trip", role: "對比項 A（原本預算）", type: "c1" },
      { text: "was NT$5,000,", role: "動詞與金額", type: "c2" },
      { text: "but the eventual cost is likely to be 50 percent higher.", role: "轉折對比項 B（最終花費）", type: "c3" }
    ],
    grammarNote: "1. <strong>be likely to + V</strong>：很可能…。<br>2. <strong>倍數／百分比 + 比較級</strong>：50 percent higher（高出百分之五十）。",
    discourseNote: "<strong>時間軸與轉折對比：</strong>看到前半句的 <strong>original</strong>（原本的）加上轉折詞 <strong>but</strong>，立刻就能預判後半句需要時間軸另一端的反義概念「最終的（eventual）」。"
  },
  {
    id: 'q9', sectionId: 'sec01_vocab', num: 9,
    fullSentence: "After watching a TV program on natural history, Adam decided to go on a quest for dinosaur fossils in South Dakota.",
    displayStem: "After watching a TV program on natural history, Adam decided to go on a _______ for dinosaur fossils in South Dakota.",
    zhTranslation: "在看完一個關於自然歷史的電視節目後，亞當決定踏上前往南達科他州尋找恐龍化石的探索之旅。",
    options: [
      { key: 'A', text: 'trial', zh: '試驗；審判' },
      { key: 'B', text: 'route', zh: '路線' },
      { key: 'C', text: 'strike', zh: '罷工；打擊' },
      { key: 'D', text: 'quest', zh: '探索、尋覓' }
    ],
    answer: 'D',
    vocabIds: ['y111_v09_1', 'y111_v09_2', 'y111_ext_014', 'y111_ext_015'],
    chunks: [
      { text: "After watching a TV program on natural history,", role: "時間副詞片語（動機觸發）", type: "c2" },
      { text: "Adam decided to go on a quest", role: "核心主幹 (S + V + to V)", type: "c1" },
      { text: "for dinosaur fossils in South Dakota.", role: "探索目標與地點", type: "c3" }
    ],
    grammarNote: "1. <strong>After + V-ing</strong>（分詞片語，主詞皆為 Adam）。<br>2. 固定搭配詞：<strong>go on a quest for + N</strong>（踏上尋找／探索…的旅程）。",
    discourseNote: "<strong>語塊搭配（Collocation）題：</strong>介系詞 <strong>on</strong> 與後方目的介系詞 <strong>for</strong> 形成夾擊框架 <code>go on a _____ for</code>，唯有 quest 能完整銜接「前往某地尋找化石」的語意。"
  },
  {
    id: 'q10', sectionId: 'sec01_vocab', num: 10,
    fullSentence: "With pink cherry blossoms blooming everywhere, the valley blushes like a young bride under the bright spring sunshine.",
    displayStem: "With pink cherry blossoms blooming everywhere, the valley _______ like a young bride under the bright spring sunshine.",
    zhTranslation: "隨著粉紅色的櫻花在各處盛開，整座山谷在明媚的春日陽光下宛如年輕新娘般羞紅了臉。",
    options: [
      { key: 'A', text: 'bounces', zh: '彈跳' },
      { key: 'B', text: 'blushes', zh: '臉紅、泛紅' },
      { key: 'C', text: 'polishes', zh: '擦亮、潤飾' },
      { key: 'D', text: 'transfers', zh: '轉移、轉乘' }
    ],
    answer: 'B',
    vocabIds: ['y111_v10_1', 'y111_v10_2', 'y111_v10_3', 'y111_v10_4', 'y111_ext_016', 'y111_ext_017', 'y111_ext_018', 'y111_ext_019'],
    chunks: [
      { text: "With pink cherry blossoms blooming everywhere,", role: "附帶狀況結構 (With + O + V-ing)", type: "c2" },
      { text: "the valley blushes", role: "核心主幹（擬人法動詞）", type: "c1" },
      { text: "like a young bride under the bright spring sunshine.", role: "明喻修辭片語 (like + N)", type: "c3" }
    ],
    grammarNote: "1. <strong>With + 受詞 + 現在分詞 (V-ing)</strong>：表示伴隨狀態，櫻花是主動盛開，故用 blooming。<br>2. <strong>like + 名詞</strong>：介系詞「像…一樣」。",
    discourseNote: "<strong>意象與修辭連結：</strong>句首提供視覺色彩線索 <strong>pink cherry blossoms</strong>（粉紅櫻花），句尾提供人物意象 <strong>a young bride</strong>（年輕新娘），兩者交集出的動作正是「泛起紅暈／臉紅（blushes）」。"
  }
];

  /* =====================================================================
   【資料區 4：題組文章庫 ((2) 綜合測驗一 & (3) 綜合測驗二)】
   注意：文章空格使用 <button class="blank-slot-btn" data-pid="..." data-qnum="11">11 ✍</button>
   點擊即可直接彈出作答視窗，無需上下滑動！
   ===================================================================== */
const PASSAGES_DATA = [
  {
    id: 'p_cloze1',
    sectionId: 'sec02_cloze1',
    title: '二、綜合測驗（第 11 至 15 題）：英國書鎮 Hay-on-Wye 與實體書的價值',
    fullPassageAudio: "A book town is a rural town in which second-hand and antiquarian bookshops are concentrated. The concept was initiated by Richard Booth, who opened the first second-hand bookshop in Hay-on-Wye, UK in 1961. Following him, many local people opened their own bookshops, and the small town soon became a model of sustainable rural development and tourism. Since the 1970s, book towns like Hay-on-Wye have been springing up all over the world. Although all book towns have a great number of bookshops, that's where the similarities end. Each of these towns shows unique features of its own. Some have many small private shops, while others have organizations steered by volunteers. Some even run regular activities to attract visitors. For example, an annual book festival is held in Hay-on-Wye. Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest releases. As digital reading is changing our traditional way of reading, book towns like Hay-on-Wye are particularly important to keep the printed word alive. The feel of a book, the smell, the weight, and the knowledge that a particular book might be more than a hundred years old — all these highlight the importance of preserving the physical book as a complement to technology.",
    paragraphs: [
      {
        num: 1,
        text: `A book town is a rural town in which second-hand and antiquarian bookshops are concentrated. The concept was {{11}} by Richard Booth, who opened the first second-hand bookshop in Hay-on-Wye, UK in 1961. Following him, many local people opened their own bookshops, and the small town soon became a model of sustainable rural development and tourism. Since the 1970s, book towns like Hay-on-Wye {{12}} up all over the world.`
      },
      {
        num: 2,
        text: `Although all book towns have a great number of bookshops, that's where the similarities {{13}}. Each of these towns shows unique features of its own. Some have many small private shops, while others have organizations steered by volunteers. Some even run regular activities to attract visitors. For example, an annual book festival is held in Hay-on-Wye. Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest {{14}}.`
      },
      {
        num: 3,
        text: `As digital reading is changing our traditional way of reading, book towns like Hay-on-Wye are particularly important to {{15}}. The feel of a book, the smell, the weight, and the knowledge that a particular book might be more than a hundred years old — all these highlight the importance of preserving the physical book as a complement to technology.`
      }
    ],
    questions: [
      {
        num: 11, answer: 'A', answerText: 'initiated',
        contextSnippet: "The concept was [ 11 ] by Richard Booth, who opened the first second-hand bookshop in Hay-on-Wye, UK in 1961.",
        options: [
          { key: 'A', text: 'initiated', zh: '發起、創始' },
          { key: 'B', text: 'represented', zh: '代表' },
          { key: 'C', text: 'acknowledged', zh: '承認、認可' },
          { key: 'D', text: 'manipulated', zh: '操縱' }
        ],
        explanation: "後文提到 Richard Booth 在 1961 年開了「第一家（the first）」二手書店，接著當地人紛紛跟進，可見書鎮這個概念是由他所「創始／發起（initiated）」的。"
      },
      {
        num: 12, answer: 'D', answerText: 'have been springing',
        contextSnippet: "Since the 1970s, book towns like Hay-on-Wye [ 12 ] up all over the world.",
        options: [
          { key: 'A', text: 'spring', zh: '現在簡單式' },
          { key: 'B', text: 'sprang', zh: '過去簡單式' },
          { key: 'C', text: 'had sprung', zh: '過去完成式' },
          { key: 'D', text: 'have been springing', zh: '現在完成進行式' }
        ],
        explanation: "句首時間副詞 <strong>Since the 1970s</strong>（自 1970 年代以來至今）必須搭配「現在完成式」或「現在完成進行式」，強調書鎮自過去開始一直持續在世界各地湧現。"
      },
      {
        num: 13, answer: 'C', answerText: 'end',
        contextSnippet: "Although all book towns have a great number of bookshops, that's where the similarities [ 13 ].",
        options: [
          { key: 'A', text: 'form', zh: '形成' },
          { key: 'B', text: 'count', zh: '重要、計算' },
          { key: 'C', text: 'end', zh: '結束、到此為止' },
          { key: 'D', text: 'matter', zh: '有關係、重要' }
        ],
        explanation: "慣用語 <strong>that's where the similarities end</strong> 意為「相似之處就到此為止」，配合前文 Although（雖然都有很多書店）與後文 unique features（各有獨特面貌），形成精準轉折。"
      },
      {
        num: 14, answer: 'B', answerText: 'releases',
        contextSnippet: "Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest [ 14 ].",
        options: [
          { key: 'A', text: 'trends', zh: '趨勢' },
          { key: 'B', text: 'releases', zh: '新發行作品（新書）' },
          { key: 'C', text: 'agendas', zh: '議程' },
          { key: 'D', text: 'announcements', zh: '公告' }
        ],
        explanation: "前文為 monthly book talk that hosts authors（邀請作家的每月讀書座談會），作家與讀者討論的對象自然是他們最新的「新出版書籍／作品（latest releases）」。"
      },
      {
        num: 15, answer: 'D', answerText: 'keep the printed word alive',
        contextSnippet: "As digital reading is changing our traditional way of reading, book towns like Hay-on-Wye are particularly important to [ 15 ].",
        options: [
          { key: 'A', text: 'get their worldwide fame', zh: '獲得世界名聲' },
          { key: 'B', text: 'conform to the new mode', zh: '順應新模式' },
          { key: 'C', text: 'make their visitors satisfied', zh: '讓訪客滿意' },
          { key: 'D', text: 'keep the printed word alive', zh: '讓紙本文字延續生命力' }
        ],
        explanation: "前半句點出「數位閱讀正在改變傳統閱讀方式」，緊接著下句列舉實體書的觸感、書香與重量，並總結「保存實體書（preserving the physical book）的重要性」，故選 (D) 讓紙本文字保持生命力。"
      }
    ],
    sentences: [
      {
        pNum: 1, sNum: 1,
        en: "A book town is a rural town in which second-hand and antiquarian bookshops are concentrated.",
        zh: "書鎮是指二手書店與古董書店高度集中的鄉村小鎮。",
        chunks: [
          { text: "A book town is a rural town", role: "主幹定義句 (S + be + SC)", type: "c1" },
          { text: "in which second-hand and antiquarian bookshops are concentrated.", role: "介系詞＋關代子句 (= where)，修飾 rural town", type: "c2" }
        ],
        grammar: "<strong>in which + 完整子句</strong>（= where）：修飾先行詞 a rural town；<strong>be concentrated in...</strong> 表示「集中在某處」。",
        vocabIds: ['y111_vc1_02', 'y111_ext_020']
      },
      {
        pNum: 1, sNum: 2,
        en: "The concept was initiated by Richard Booth, who opened the first second-hand bookshop in Hay-on-Wye, UK in 1961.",
        zh: "這個概念是由理查・布斯（Richard Booth）所發起的，他於 1961 年在英國海伊鎮（Hay-on-Wye）開設了第一家二手書店。",
        chunks: [
          { text: "The concept was initiated by Richard Booth,", role: "被動主幹（第11題考點）", type: "c1" },
          { text: "who opened the first second-hand bookshop", role: "非限定關係子句（補充說明人名）", type: "c2" },
          { text: "in Hay-on-Wye, UK in 1961.", role: "地點與時間副詞片語", type: "c3" }
        ],
        grammar: "專有名詞 <strong>Richard Booth</strong> 後方加逗點接 <strong>who</strong>，為非限定用法，用來補充說明該人物的事蹟。",
        vocabIds: ['y111_vc1_03', 'y111_ext_021', 'y111_ext_022', 'y111_ext_023']
      },
      {
        pNum: 1, sNum: 3,
        en: "Following him, many local people opened their own bookshops, and the small town soon became a model of sustainable rural development and tourism.",
        zh: "跟隨他的腳步，許多當地居民也開設了自己的書店，這座小鎮很快便成為永續鄉村發展與觀光旅遊的典範。",
        chunks: [
          { text: "Following him,", role: "分詞片語（跟隨他的腳步）", type: "c2" },
          { text: "many local people opened their own bookshops,", role: "對等子句 1", type: "c1" },
          { text: "and the small town soon became a model of sustainable rural development and tourism.", role: "對等子句 2（成果與定位）", type: "c3" }
        ],
        grammar: "<strong>Following him</strong> 為現在分詞片語放句首，邏輯主詞即為後方主句的 many local people。",
        vocabIds: ['y111_vc1_06', 'y111_ext_020', 'y111_ext_024']
      },
      {
        pNum: 1, sNum: 4,
        en: "Since the 1970s, book towns like Hay-on-Wye have been springing up all over the world.",
        zh: "自 1970 年代以來，像海伊鎮這樣的書鎮便如雨後春筍般在世界各地湧現。",
        chunks: [
          { text: "Since the 1970s,", role: "完成式時間標記", type: "c2" },
          { text: "book towns like Hay-on-Wye", role: "主詞（like 為介系詞「像」）", type: "c1" },
          { text: "have been springing up all over the world.", role: "現在完成進行式動詞（第12題考點）", type: "c3" }
        ],
        grammar: "<strong>Since + 過去時間點</strong> 與<strong>現在完成進行式 (have been + V-ing)</strong> 連用，強調動作從過去持續至今且仍在進行。",
        vocabIds: ['y111_ext_023']
      },
      {
        pNum: 2, sNum: 5,
        en: "Although all book towns have a great number of bookshops, that's where the similarities end.",
        zh: "雖然所有的書鎮都擁有大量的書店，但它們的相似之處也就到此為止。",
        chunks: [
          { text: "Although all book towns have a great number of bookshops,", role: "讓步副詞子句（承認共同點）", type: "c2" },
          { text: "that's where the similarities end.", role: "主要子句（轉折核心，第13題考點）", type: "c1" }
        ],
        grammar: "<strong>a great number of + 可數複數名詞</strong>（大量的…）；<strong>where</strong> 引導名詞子句當主詞補語。",
        vocabIds: ['y111_ext_025']
      },
      {
        pNum: 2, sNum: 6,
        en: "Each of these towns shows unique features of its own.",
        zh: "這些書鎮中的每一座都展現出屬於自己的獨特風貌。",
        chunks: [
          { text: "Each of these towns", role: "單數主詞（Each of + 複數名詞）", type: "c1" },
          { text: "shows unique features of its own.", role: "單數動詞 + 受詞（第二段主題句）", type: "c3" }
        ],
        grammar: "<strong>Each of + 複數名詞</strong> 當主詞時，動詞必須用<strong>單數 (shows)</strong>；<strong>of one's own</strong> 意為「屬於自己的」。",
        vocabIds: ['y111_ext_026']
      },
      {
        pNum: 2, sNum: 7,
        en: "Some have many small private shops, while others have organizations steered by volunteers.",
        zh: "有些書鎮擁有許多小型私人書店，而另一些則是由志工帶領營運的組織。",
        chunks: [
          { text: "Some have many small private shops,", role: "分項例證 A", type: "c1" },
          { text: "while others have organizations", role: "對比連接詞 while + 分項例證 B", type: "c2" },
          { text: "steered by volunteers.", role: "過去分詞片語後位修飾 organizations", type: "c3" }
        ],
        grammar: "1. <strong>Some..., while others...</strong>：有些…，而另一些…（表對比）。<br>2. <strong>steered by volunteers</strong>（= which are steered by volunteers）：被志工帶領營運的組織。",
        vocabIds: ['y111_vc1_08', 'y111_ext_027']
      },
      {
        pNum: 2, sNum: 8,
        en: "Some even run regular activities to attract visitors. For example, an annual book festival is held in Hay-on-Wye. Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest releases.",
        zh: "有些甚至會定期舉辦活動來吸引遊客。例如，海伊鎮每年都會舉辦一場年度書展；而澳洲的克倫斯（Clunes）則每個月舉辦讀書座談會，邀請作家前來討論他們的最新著作。",
        chunks: [
          { text: "Some even run regular activities to attract visitors.", role: "總說（定期舉辦活動）", type: "c1" },
          { text: "For example, an annual book festival is held in Hay-on-Wye.", role: "具體實例 1（英國海伊鎮年度書展）", type: "c2" },
          { text: "Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest releases.", role: "具體實例 2（澳洲克倫斯每月作家座談，第14題）", type: "c3" }
        ],
        grammar: "<strong>that hosts authors...</strong> 為關係子句修飾單數先行詞 a monthly book talk，故動詞 hosts 加 -s。",
        vocabIds: ['y111_vc1_09', 'y111_vc1_10', 'y111_ext_028', 'y111_ext_029', 'y111_ext_023', 'y111_ext_030']
      },
      {
        pNum: 3, sNum: 9,
        en: "As digital reading is changing our traditional way of reading, book towns like Hay-on-Wye are particularly important to keep the printed word alive.",
        zh: "隨著數位閱讀正在改變我們傳統的閱讀方式，像海伊鎮這樣的書鎮對於延續紙本文字的生命力顯得格外重要。",
        chunks: [
          { text: "As digital reading is changing our traditional way of reading,", role: "時代背景子句 (As = 隨著／因為)", type: "c2" },
          { text: "book towns like Hay-on-Wye are particularly important", role: "核心論點 (S + be + adj.)", type: "c1" },
          { text: "to keep the printed word alive.", role: "目的不定詞片語（第15題考點）", type: "c3" }
        ],
        grammar: "<strong>keep + 受詞 (the printed word) + 形容詞補語 (alive)</strong>：使紙本文字保持活力／延續生命。",
        vocabIds: ['y111_vc1_11', 'y111_ext_031', 'y111_ext_023']
      },
      {
        pNum: 3, sNum: 10,
        en: "The feel of a book, the smell, the weight, and the knowledge that a particular book might be more than a hundred years old — all these highlight the importance of preserving the physical book as a complement to technology.",
        zh: "一本書的觸感、氣味、重量，以及知道某本書可能已有超過百年歷史的感受——這一切都凸顯了將實體書保存下來、作為科技互補品的重要性。",
        chunks: [
          { text: "The feel of a book, the smell, the weight, and the knowledge [that a particular book might be more than a hundred years old]", role: "四項並列具象感官與歷史感（含 that 同位語子句）", type: "c2" },
          { text: "— all these highlight the importance", role: "總括代名詞 all these + 核心動詞", type: "c1" },
          { text: "of preserving the physical book as a complement to technology.", role: "全篇主旨結語（實體書與科技互補）", type: "c3" }
        ],
        grammar: "1. <strong>the knowledge that + 完整子句</strong>：that 引導同位語子句，說明 knowledge 的具體內容。<br>2. 破折號後方用 <strong>all these</strong> 統整前面四個長主詞，讓句子結構清晰有力。",
        vocabIds: ['y111_vc1_12', 'y111_vc1_13', 'y111_ext_032', 'y111_ext_033']
      }
    ],
    discourseAnalysis: {
      overallStructure: "<strong>「現象定義與起源（第一段） → 各地特色比較（第二段） → 時代意義昇華（第三段）」</strong>的經典三段式說明文架構。由具體的歷史個案（1961年英國小鎮）出發，橫向展開全球多樣性，最後拉高到「數位時代如何保存實體閱讀文化」的宏觀價值。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段：下定義 ＋ 歷史源流（What & How it started）",
          internalLogic: "<strong>【定義句】</strong>第1句先用 <code>A book town is...</code> 精準定義何謂書鎮 → <strong>【時間軸推演】</strong>第2至4句依時間順序推進：<code>in 1961</code>（創始人開店）→ <code>soon</code>（當地人跟進成為永續旅遊典範）→ <code>Since the 1970s</code>（擴散至全世界）。"
        },
        {
          paraTitle: "第二段：轉折承接 ＋ 分類舉例（Contrast & Exemplification）",
          internalLogic: "<strong>【轉折橋樑句】</strong>第1句用 <code>Although..., that's where the similarities end.</code> 巧妙從第一段的「共同起源」切換到第二段的「各自特色」→ <strong>【主題句】</strong>第2句點出 <code>unique features</code> → <strong>【並列展開】</strong>用 <code>Some..., while others...</code> 比較經營模式，再用 <code>Some even... For example,...</code> 舉英國與澳洲兩個實例佐證。"
        },
        {
          paraTitle: "第三段：對比時代趨勢 ＋ 感官細節收尾（Significance & Conclusion）",
          internalLogic: "<strong>【對比張力】</strong>第1句用 <code>digital reading</code>（數位閱讀）對比 <code>the printed word</code>（紙本文字），點出書鎮存在的必要性 → <strong>【具象列舉＋總結】</strong>最後一句先羅列實體書的四種無可取代體驗（觸感、氣味、重量、百年歷史感），再用破折號與 <code>all these highlight...</code> 強而有力地收束全文主旨。"
        }
      ]
    }
  },
  {
    id: 'p_cloze2',
    sectionId: 'sec03_cloze2',
    title: '二、綜合測驗（第 16 至 20 題）：飛機窗戶為何採用圓角設計？',
    fullPassageAudio: "Airline passengers may have noticed that all plane windows have rounded edges, instead of the hard corners commonly found in our house. The round windows are indeed pleasant to the eye, but they actually were designed for reasons other than aesthetics. In the early days of aviation, plane windows used to be square in shape. Then as commercial air travel became popular in the 1950s and airplanes began flying higher and faster, three planes mysteriously broke apart in midair. The cause? Square windows. Scientists found that sharp corners are natural weak spots where stress concentrates. The problem is intensified when airplanes fly at higher altitudes, where the difference between the inside and outside pressure increases, causing added stress. When subjected to repeated pressurization high in the sky, the four corners on a square window may spell disaster. Curved windows, on the other hand, distribute stress around more evenly, reducing the likelihood of cracks or breaks. Circular shapes are also stronger and resist deformation, and therefore can tolerate extreme differences in pressure inside and outside of an aircraft. Thus, round windows are a major safety innovation that keeps planes from disintegrating mid-flight. They are also used on ships and spacecraft for their greater structural integrity.",
    paragraphs: [
      {
        num: 1,
        text: `Airline passengers may have noticed that all plane windows have rounded edges, instead of the hard corners commonly found in our house. The round windows are indeed pleasant to the eye, but they actually were designed for reasons {{16}} aesthetics.`
      },
      {
        num: 2,
        text: `In the early days of aviation, plane windows {{17}} square in shape. Then as commercial air travel became popular in the 1950s and airplanes began flying higher and faster, three planes mysteriously broke apart in midair. The cause? Square windows. Scientists found that sharp corners are natural weak spots where stress concentrates. The problem is {{18}} when airplanes fly at higher altitudes, where the difference between the inside and outside pressure increases, causing added stress. When subjected to repeated pressurization high in the sky, the four corners on a square window may {{19}}`
      },
      {
        num: 3,
        text: `Curved windows, on the other hand, distribute stress around more evenly, reducing the likelihood of cracks or breaks. Circular shapes are also stronger and resist deformation, and therefore can {{20}} extreme differences in pressure inside and outside of an aircraft. Thus, round windows are a major safety innovation that keeps planes from disintegrating mid-flight. They are also used on ships and spacecraft for their greater structural integrity.`
      }
    ],
    questions: [
      {
        num: 16, answer: 'D', answerText: 'other than',
        contextSnippet: "The round windows are indeed pleasant to the eye, but they actually were designed for reasons [ 16 ] aesthetics.",
        options: [
          { key: 'A', text: 'contrary to', zh: '與…相反' },
          { key: 'B', text: 'except for', zh: '除了…之外' },
          { key: 'C', text: 'more of', zh: '更多的' },
          { key: 'D', text: 'other than', zh: '除了…之外（非僅出於…）' }
        ],
        explanation: "前句說圓窗「賞心悅目（pleasant to the eye）」，接著用 <strong>but</strong> 轉折並否定單純為了美觀，<strong>reasons other than aesthetics</strong> 意為「美學以外的原因」。"
      },
      {
        num: 17, answer: 'A', answerText: 'used to be',
        contextSnippet: "In the early days of aviation, plane windows [ 17 ] square in shape.",
        options: [
          { key: 'A', text: 'used to be', zh: '過去曾經是' },
          { key: 'B', text: 'were to be', zh: '原本將要成為' },
          { key: 'C', text: 'would have been', zh: '過去本會是（與事實相反）' },
          { key: 'D', text: 'must have been', zh: '過去必定是（推測）' }
        ],
        explanation: "句首 <strong>In the early days of aviation</strong>（在航空早期）描述過去的事實狀態，搭配 <strong>used to be</strong>（「過去曾經是方形」）最自然精準。"
      },
      {
        num: 18, answer: 'D', answerText: 'intensified',
        contextSnippet: "The problem is [ 18 ] when airplanes fly at higher altitudes, where the difference between the inside and outside pressure increases, causing added stress.",
        options: [
          { key: 'A', text: 'disguised', zh: '偽裝、掩飾' },
          { key: 'B', text: 'understood', zh: '理解' },
          { key: 'C', text: 'confronted', zh: '面對' },
          { key: 'D', text: 'intensified', zh: '加劇、增強' }
        ],
        explanation: "當飛機飛得更高、內外氣壓差變大、造成額外應力時，這個問題會變得更嚴重，故用被動語態 <strong>is intensified</strong>（被加劇）。"
      },
      {
        num: 19, answer: 'C', answerText: 'spell disaster',
        contextSnippet: "When subjected to repeated pressurization high in the sky, the four corners on a square window may [ 19 ]",
        options: [
          { key: 'A', text: 'cause conflict', zh: '引起衝突' },
          { key: 'B', text: 'rebuild strength', zh: '重建力量' },
          { key: 'C', text: 'spell disaster', zh: '招致災難' },
          { key: 'D', text: 'endure shock', zh: '承受衝擊' }
        ],
        explanation: "前文剛提到有三架飛機在空中解體，窗角反覆承受高空增壓會導致破裂，進而引發飛安危機，<strong>spell disaster</strong>（「招致災難」）最符合語境。"
      },
      {
        num: 20, answer: 'A', answerText: 'tolerate',
        contextSnippet: "Circular shapes are also stronger and resist deformation, and therefore can [ 20 ] extreme differences in pressure inside and outside of an aircraft.",
        options: [
          { key: 'A', text: 'tolerate', zh: '承受、忍受' },
          { key: 'B', text: 'improve', zh: '改善' },
          { key: 'C', text: 'justify', zh: '證明…正當' },
          { key: 'D', text: 'obtain', zh: '獲得' }
        ],
        explanation: "圓形結構較強韌且抗變形，因此能「承受（tolerate）」機艙內外的極端氣壓差，呼應前句的 <strong>resist deformation</strong>。"
      }
    ],
    sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Airline passengers may have noticed that all plane windows have rounded edges, instead of the hard corners commonly found in our house.",
        zh: "搭機乘客或許已經注意到，所有飛機窗戶都有圓弧邊緣，而不是我們家中常見的尖硬直角。",
        chunks: [
          { text: "Airline passengers may have noticed", role: "主幹（may have + p.p. 表過去可能發生的推測）", type: "c1" },
          { text: "that all plane windows have rounded edges,", role: "that 名詞子句當 noticed 的受詞", type: "c2" },
          { text: "instead of the hard corners commonly found in our house.", role: "對比片語（過去分詞片語修飾 corners）", type: "c3" }
        ],
        grammar: "1. <strong>may have + p.p.</strong>：表示對過去事實的推測（乘客或許已經注意到）。<br>2. <strong>commonly found in our house</strong>（= which are commonly found...）：過去分詞片語後位修飾 hard corners。",
        vocabIds: ['y111_ext_034', 'y111_ext_035']
      },
      {
        pNum: 1, sNum: 2,
        en: "The round windows are indeed pleasant to the eye, but they actually were designed for reasons other than aesthetics.",
        zh: "圓形窗戶確實賞心悅目，但它們實際上是出於美學以外的原因而設計的。",
        chunks: [
          { text: "The round windows are indeed pleasant to the eye,", role: "肯定外觀優點（pleasant to the eye 賞心悅目）", type: "c1" },
          { text: "but they actually were designed", role: "轉折連接詞 but + 被動動詞", type: "c2" },
          { text: "for reasons other than aesthetics.", role: "目的片語（第16題考點）", type: "c3" }
        ],
        grammar: "<strong>pleasant to the eye</strong> 為形容詞片語，表示「看起來悅目的／賞心悅目的」。",
        vocabIds: ['y111_vc2_01']
      },
      {
        pNum: 2, sNum: 1,
        en: "In the early days of aviation, plane windows used to be square in shape.",
        zh: "在航空業發展的早期，飛機窗戶過去曾經是方形的。",
        chunks: [
          { text: "In the early days of aviation,", role: "過去時間背景片語", type: "c2" },
          { text: "plane windows used to be square in shape.", role: "過去習慣／狀態（第17題考點）", type: "c1" }
        ],
        grammar: "<strong>used to + 原形動詞</strong>：表示「過去曾經…（但現在已非如此）」，與後方 1950 年代後的演變形成對比。",
        vocabIds: ['y111_vc2_03']
      },
      {
        pNum: 2, sNum: 2,
        en: "Then as commercial air travel became popular in the 1950s and airplanes began flying higher and faster, three planes mysteriously broke apart in midair.",
        zh: "後來，隨著商業航空旅行在 1950 年代變得普及、飛機開始飛得更高更快時，有三架飛機在半空中神秘地解體了。",
        chunks: [
          { text: "Then as commercial air travel became popular in the 1950s and airplanes began flying higher and faster,", role: "時間／背景副詞子句（as = 隨著）", type: "c2" },
          { text: "three planes mysteriously broke apart in midair.", role: "主要子句（意外事件發生）", type: "c1" }
        ],
        grammar: "1. <strong>begin + V-ing</strong>（亦可用 to V），比較級連用 <strong>higher and faster</strong> 表示「越來越高、越來越快」。<br>2. <strong>break apart</strong>：分裂、解體。",
        vocabIds: ['y111_ext_036', 'y111_ext_037']
      },
      {
        pNum: 2, sNum: 3,
        en: "The cause? Square windows. Scientists found that sharp corners are natural weak spots where stress concentrates.",
        zh: "原因為何？正是方形窗戶。科學家發現，尖銳的邊角是應力集中的天然脆弱點。",
        chunks: [
          { text: "The cause? Square windows.", role: "自問自答式短句，聚焦原因", type: "c2" },
          { text: "Scientists found that sharp corners are natural weak spots", role: "科學發現主幹（that 引導受詞子句）", type: "c1" },
          { text: "where stress concentrates.", role: "關係副詞子句修飾 weak spots", type: "c3" }
        ],
        grammar: "<strong>where</strong> 引導關係副詞子句修飾先行詞 weak spots（在這些脆弱點上，應力會集中）。",
        vocabIds: ['y111_vc2_05', 'y111_ext_038']
      },
      {
        pNum: 2, sNum: 4,
        en: "The problem is intensified when airplanes fly at higher altitudes, where the difference between the inside and outside pressure increases, causing added stress.",
        zh: "當飛機飛在更高的海拔高度時，這個問題會更加惡化，因為高空機艙內外的氣壓差增大，從而產生額外的應力。",
        chunks: [
          { text: "The problem is intensified", role: "核心主幹（第18題考點）", type: "c1" },
          { text: "when airplanes fly at higher altitudes,", role: "條件／時間子句", type: "c2" },
          { text: "where the difference between the inside and outside pressure increases, causing added stress.", role: "非限定 where 子句 + 分詞片語表結果", type: "c3" }
        ],
        grammar: "逗號後的 <strong>causing added stress</strong> 為現在分詞片語，表示前述氣壓差升高所帶來的附帶結果。",
        vocabIds: ['y111_vc2_06', 'y111_vc2_07']
      },
      {
        pNum: 2, sNum: 5,
        en: "When subjected to repeated pressurization high in the sky, the four corners on a square window may spell disaster.",
        zh: "當在高空中反覆承受增壓時，方形窗戶的四個角落就可能招致災難。",
        chunks: [
          { text: "When [they are] subjected to repeated pressurization high in the sky,", role: "省略主詞與 be 動詞的分詞子句（遭受反覆加壓）", type: "c2" },
          { text: "the four corners on a square window may spell disaster.", role: "主要子句（第19題考點）", type: "c1" }
        ],
        grammar: "<strong>be subjected to + N</strong>：遭受、承受（某種外力或處境）；此處省略了 <code>the four corners are</code>。",
        vocabIds: ['y111_ext_039']
      },
      {
        pNum: 3, sNum: 1,
        en: "Curved windows, on the other hand, distribute stress around more evenly, reducing the likelihood of cracks or breaks.",
        zh: "另一方面，弧形窗戶能更均勻地將應力分散到四周，從而降低產生裂縫或斷裂的可能性。",
        chunks: [
          { text: "Curved windows, on the other hand,", role: "對比主詞 + 插入語（另一方面）", type: "c2" },
          { text: "distribute stress around more evenly,", role: "核心動作（均勻分散應力）", type: "c1" },
          { text: "reducing the likelihood of cracks or breaks.", role: "分詞片語表正面結果（降低裂縫或斷裂機率）", type: "c3" }
        ],
        grammar: "<strong>on the other hand</strong> 引出與前段方形窗戶的強烈對比；<strong>reducing...</strong> 為分詞構句表結果。",
        vocabIds: ['y111_vc2_10', 'y111_ext_040', 'y111_ext_041', 'y111_ext_042', 'y111_ext_043']
      },
      {
        pNum: 3, sNum: 2,
        en: "Circular shapes are also stronger and resist deformation, and therefore can tolerate extreme differences in pressure inside and outside of an aircraft.",
        zh: "圓形結構也更堅固且能抵抗變形，因此能夠承受飛機內外的極端氣壓差。",
        chunks: [
          { text: "Circular shapes are also stronger and resist deformation,", role: "幾何形狀的結構優勢", type: "c1" },
          { text: "and therefore can tolerate extreme differences in pressure", role: "therefore 推論結果 + 動詞（第20題考點）", type: "c2" },
          { text: "inside and outside of an aircraft.", role: "機身內外空間範圍", type: "c3" }
        ],
        grammar: "<strong>resist + N/V-ing</strong>：抵抗、抗拒（此處 resist deformation 指抗變形）。",
        vocabIds: ['y111_vc2_12', 'y111_ext_044', 'y111_ext_045', 'y111_ext_046']
      },
      {
        pNum: 3, sNum: 3,
        en: "Thus, round windows are a major safety innovation that keeps planes from disintegrating mid-flight. They are also used on ships and spacecraft for their greater structural integrity.",
        zh: "因此，圓角窗戶是一項重大的安全創新，能防止飛機在飛行途中解體。它們也因其更佳的結構完整性而被應用於船艦與太空船上。",
        chunks: [
          { text: "Thus, round windows are a major safety innovation", role: "總結句主幹（Thus = 因此）", type: "c1" },
          { text: "that keeps planes from disintegrating mid-flight.", role: "關係子句修飾 innovation（keep... from V-ing 阻止…發生）", type: "c2" },
          { text: "They are also used on ships and spacecraft for their greater structural integrity.", role: "延伸應用句（船艦與太空船亦採用）", type: "c3" }
        ],
        grammar: "<strong>keep + 受詞 + from + V-ing</strong>：阻止某物發生某事（此處指防止飛機在飛行途中解體）。",
        vocabIds: ['y111_vc2_14', 'y111_ext_047', 'y111_ext_048', 'y111_ext_049', 'y111_ext_050']
      }
    ],
    discourseAnalysis: {
      overallStructure: "<strong>「日常現象與設計目的反轉（第一段） → 歷史空難與力學缺陷剖析（第二段） → 圓弧設計優勢與跨領域延伸（第三段）」</strong>的典型科普說明文脈絡。從生活觀察切入，用歷史事件與物理機制解釋「為什麼過去會出事」，最後用圓弧窗戶的力學特性收束並推廣至其他載具。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段：生活觀察 → 目的反轉（Why it matters）",
          internalLogic: "<strong>【觀察起手】</strong>先點出乘客常見的機窗圓角特徵 → <strong>【but 轉折定調】</strong>指出設計目的不只是美觀（<code>other than aesthetics</code>），為後文的安全與力學解釋鋪路。"
        },
        {
          paraTitle: "第二段：歷史事件 → 物理原因與惡化機制（Cause & Escalation）",
          internalLogic: "<strong>【時序推進】</strong>從早期方形窗戶（<code>used to be</code>）到 1950 年代高空飛行普及後發生解體意外 → <strong>【歸因與加劇】</strong>點出尖角是應力集中弱點，且高空壓差會讓問題惡化（<code>is intensified</code>、<code>spell disaster</code>）。"
        },
        {
          paraTitle: "第三段：對比解法 → 結構優勢與跨界應用（Solution & Extension）",
          internalLogic: "<strong>【on the other hand 對比】</strong>以圓弧窗戶對照方形窗戶的缺陷，說明分散應力並降低破裂風險 → <strong>【Thus 總結與延伸】</strong>定調為重大安全創新（<code>keeps planes from disintegrating</code>），並延伸至船舶與太空船的結構完整性。"
        }
      ]
    }
  },
  {
    id: 'p_banked',
    sectionId: 'sec04_banked',
    isDelayedReveal: true,
    title: '三、文意選填（第 21 至 30 題）：好萊塢特技替身演員的演進史',
    sharedOptions: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
    fullPassageAudio: "A stunt person is a man or a woman who performs dangerous acts, usually in the television or movie industry. In this line of work, the person is paid to do daring actions that are deemed too risky for the regular actor to perform, including jumping from heights, crashing cars, or fighting with weapons. Stunt work emerged out of necessity over time. In the early days of the film industry, actors themselves shot acrobatic acts and dangerous scenes, until they began to get injured. There were, however, no professional crew members to perform impressive stunts at that time. If something dangerous needed to be done for a scene, the producers would hire anyone crazy or desperate enough to do it. These people were not trained to perform stunts, so they often tried out things for the first time during the actual shooting. They had to learn from their own mistakes, which cost some their lives, and almost all suffered light or severe injuries. Beginning around 1910, audiences developed a taste for serial action movies, which called for the use of dedicated stunt people to perform in dangerous scenes. Such demand increased with the rise of western movies, and many cowboys with masterful skills on horseback found a new career as a stunt person. Tom Mix and Yakima Canutt were among the most famous. The 1960s and '70s witnessed the development of most modern stunt technology, like air rams and bullet squibs. That technology has continued to evolve into the present. Today, CGI (computer generated imagery) is widely used in filmmaking, and it is now possible to create very lifelike scenes without using real stunt people. However, CGI has difficulties of its own, and there will always be a demand for the realism and thrilling sensation of an actual stunt. So the stunt industry is probably in no immediate danger of dying off.",
    paragraphs: [
      {
        num: 1,
        text: `A stunt person is a man or a woman who performs dangerous acts, usually in the television or movie industry. In this line of work, the person is paid to do daring actions that are deemed too {{21}} for the regular actor to perform, including jumping from heights, crashing cars, or fighting with weapons.`
      },
      {
        num: 2,
        text: `Stunt work emerged out of {{22}} over time. In the early days of the film industry, actors themselves shot acrobatic acts and dangerous scenes, until they began to get injured. There were, however, no {{23}} crew members to perform impressive stunts at that time. If something dangerous needed to be done for a scene, the producers would hire anyone crazy or desperate enough to do it. These people were not trained to perform stunts, so they often {{24}} things for the first time during the actual shooting. They had to learn from their own mistakes, which {{25}} some their lives, and almost all suffered light or severe injuries.`
      },
      {
        num: 3,
        text: `Beginning around 1910, audiences developed a taste for serial action movies, which {{26}} the use of dedicated stunt people to perform in dangerous scenes. Such demand increased with the rise of western movies, and many cowboys with masterful skills on horseback found a new {{27}} as a stunt person. Tom Mix and Yakima Canutt were among the most famous. The 1960s and '70s {{28}} the development of most modern stunt technology, like air rams and bullet squibs. That technology has continued to evolve into the present.`
      },
      {
        num: 4,
        text: `Today, CGI (computer generated imagery) is widely used in filmmaking, and it is now {{29}} to create very lifelike scenes without using real stunt people. However, CGI has difficulties of its own, and there will always be a demand for the realism and thrilling {{30}} of an actual stunt. So the stunt industry is probably in no immediate danger of dying off.`
      }
    ],
    questions: [
      {
        num: 21, answer: 'C', answerText: 'risky',
        contextSnippet: "In this line of work, the person is paid to do daring actions that are deemed too [ 21 ] for the regular actor to perform...",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：形容詞】</strong>結構為 <code>too + adj. + for sb to V</code>（對一般演員來說太過…而不適合親自演出），搭配前文 daring actions（大膽動作），選 <strong>(C) risky</strong>（冒險的）。"
      },
      {
        num: 22, answer: 'I', answerText: 'necessity',
        contextSnippet: "Stunt work emerged out of [ 22 ] over time.",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：名詞】</strong>介系詞片語 <code>out of + 抽象名詞</code> 表示「出於…」，後文接著說明早期演員親自上陣卻頻頻受傷，因此特技工作是「出於實際需要（<strong>(I) necessity</strong>）」而誕生的。"
      },
      {
        num: 23, answer: 'F', answerText: 'professional',
        contextSnippet: "There were, however, no [ 23 ] crew members to perform impressive stunts at that time.",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：形容詞】</strong>修飾後方名詞片語 crew members，且與後文 <code>These people were not trained</code>（這些人未受過訓練）互相呼應，當時沒有「專業的（<strong>(F) professional</strong>）」特技團隊。"
      },
      {
        num: 24, answer: 'H', answerText: 'tried out',
        contextSnippet: "These people were not trained to perform stunts, so they often [ 24 ] things for the first time during the actual shooting.",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：過去式及物動詞片語】</strong>主詞為 they，受詞為 things，且時態為過去式。因為沒有受過訓練，只能直到正式開拍時才第一次「試驗、嘗試（<strong>(H) tried out</strong>）」這些危險動作。"
      },
      {
        num: 25, answer: 'D', answerText: 'cost',
        contextSnippet: "They had to learn from their own mistakes, which [ 25 ] some their lives, and almost all suffered light or severe injuries.",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：過去式動詞】</strong>固定句型 <code>cost sb their life/lives</code>（使某人付出生命的代價），cost 的三態同形，與後半句 suffered 並列過去式，故選 <strong>(D) cost</strong>。"
      },
      {
        num: 26, answer: 'G', answerText: 'called for',
        contextSnippet: "Beginning around 1910, audiences developed a taste for serial action movies, which [ 26 ] the use of dedicated stunt people...",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：過去式及物動詞片語】</strong>先行詞為 serial action movies（系列動作片），動作片興起進而「需要（<strong>(G) called for</strong>）」聘用專職特技人員。"
      },
      {
        num: 27, answer: 'J', answerText: 'career',
        contextSnippet: "...many cowboys with masterful skills on horseback found a new [ 27 ] as a stunt person.",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：單數可數名詞】</strong>冠詞 a 加上形容詞 new，後面需要單數可數名詞，搭配後方 <code>as a stunt person</code>（作為特技演員），表示牛仔們找到了新的「職業生涯（<strong>(J) career</strong>）」。"
      },
      {
        num: 28, answer: 'E', answerText: 'witnessed',
        contextSnippet: "The 1960s and '70s [ 28 ] the development of most modern stunt technology, like air rams and bullet squibs.",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：過去式及物動詞】</strong>英文常用「年代／地點 + <strong>witnessed</strong> + 重大事件」表示「某時代見證了…的發展」，主詞為 1960s and '70s，受詞為 the development，故選 <strong>(E) witnessed</strong>。"
      },
      {
        num: 29, answer: 'A', answerText: 'possible',
        contextSnippet: "Today, CGI (computer generated imagery) is widely used in filmmaking, and it is now [ 29 ] to create very lifelike scenes without using real stunt people.",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：形容詞】</strong>虛主詞句型 <code>it is + adj. + to V</code>（做某事是…的），透過電腦合成影像（CGI）如今已經「有可能（<strong>(A) possible</strong>）」不靠真人替身就拍出逼真畫面。"
      },
      {
        num: 30, answer: 'B', answerText: 'sensation',
        contextSnippet: "However, CGI has difficulties of its own, and there will always be a demand for the realism and thrilling [ 30 ] of an actual stunt.",
        options: [
          { key: 'A', text: 'possible', pos: 'adj.', zh: '可能的' },
          { key: 'B', text: 'sensation', pos: 'n.', zh: '感覺、刺激感' },
          { key: 'C', text: 'risky', pos: 'adj.', zh: '冒險的、有風險的' },
          { key: 'D', text: 'cost', pos: 'v./n.', zh: '使喪失（生命）；花費' },
          { key: 'E', text: 'witnessed', pos: 'v.', zh: '見證（過去式）' },
          { key: 'F', text: 'professional', pos: 'adj.', zh: '專業的' },
          { key: 'G', text: 'called for', pos: 'phr. v.', zh: '需要、要求' },
          { key: 'H', text: 'tried out', pos: 'phr. v.', zh: '試驗、嘗試' },
          { key: 'I', text: 'necessity', pos: 'n.', zh: '必要性' },
          { key: 'J', text: 'career', pos: 'n.', zh: '職業生涯' }
        ],
        explanation: "<strong>【詞性判斷：名詞】</strong>對等連接詞 <code>and</code> 連接兩個名詞片語：the realism（真實感）與 thrilling [ 30 ]（令人刺激的…），選名詞 <strong>(B) sensation</strong>（感覺、刺激感）。"
      }
    ],
    sentences: [
      {
        pNum: 1, sNum: 1,
        en: "A stunt person is a man or a woman who performs dangerous acts, usually in the television or movie industry.",
        zh: "特技替身演員是指通常在電視或電影產業中表演危險動作的男性或女性。",
        chunks: [
          { text: "A stunt person is a man or a woman", role: "主幹定義句 (S + be + SC)", type: "c1" },
          { text: "who performs dangerous acts,", role: "關係子句修飾人", type: "c2" },
          { text: "usually in the television or movie industry.", role: "領域範圍副詞片語", type: "c3" }
        ],
        grammar: "<strong>who</strong> 引導關係子句修飾先行詞 a man or a woman（視為單數概念，動詞 performs 加 -s）。",
        vocabIds: ['y111_ext_051']
      },
      {
        pNum: 1, sNum: 2,
        en: "In this line of work, the person is paid to do daring actions that are deemed too risky for the regular actor to perform, including jumping from heights, crashing cars, or fighting with weapons.",
        zh: "在這一行中，特技演員領取酬勞去執行那些被認為對一般演員而言太過冒險的大膽動作，包括從高處跳下、撞車或持武器打鬥。",
        chunks: [
          { text: "In this line of work, the person is paid to do daring actions", role: "被動主幹（in this line of work 在這一行）", type: "c1" },
          { text: "that are deemed too risky for the regular actor to perform,", role: "關係子句（be deemed + too adj. + for sb to V，第21題）", type: "c2" },
          { text: "including jumping from heights, crashing cars, or fighting with weapons.", role: "介系詞 including + 三個並列動名詞舉例", type: "c3" }
        ],
        grammar: "1. <strong>be deemed + 形容詞</strong>（被認為是…，主動為 deem O + adj.）。<br>2. <strong>too + adj. + for sb to V</strong>：對某人而言太…以致於無法做某事。",
        vocabIds: ['y111_vb1_02', 'y111_vb1_03', 'y111_vb1_04', 'y111_ext_051', 'y111_ext_052', 'y111_ext_053', 'y111_ext_054']
      },
      {
        pNum: 2, sNum: 3,
        en: "Stunt work emerged out of necessity over time. In the early days of the film industry, actors themselves shot acrobatic acts and dangerous scenes, until they began to get injured.",
        zh: "特技工作是隨著時間推移、出於實際需要而誕生的。在電影工業的早期，演員們都是親自拍攝雜技動作和危險場景，直到他們開始頻頻受傷。",
        chunks: [
          { text: "Stunt work emerged out of necessity over time.", role: "第二段主題句（第22題考點）", type: "c1" },
          { text: "In the early days of the film industry, actors themselves shot acrobatic acts and dangerous scenes,", role: "早期背景事實（反身代名詞 themselves 表強調）", type: "c2" },
          { text: "until they began to get injured.", role: "時間轉折點（until 直到…才改變）", type: "c3" }
        ],
        grammar: "<strong>get injured</strong>（= be injured）：受傷，get 搭配過去分詞常用來強調動作或狀態的發生。",
        vocabIds: ['y111_vb1_05', 'y111_vb1_06', 'y111_ext_055']
      },
      {
        pNum: 2, sNum: 4,
        en: "There were, however, no professional crew members to perform impressive stunts at that time. If something dangerous needed to be done for a scene, the producers would hire anyone crazy or desperate enough to do it.",
        zh: "然而，當時並沒有專業的工作人員來執行令人驚嘆的特技。如果某場戲需要完成危險動作，製片人就會雇用任何夠瘋狂或夠走投無路的人來做。",
        chunks: [
          { text: "There were, however, no professional crew members to perform impressive stunts at that time.", role: "however 轉折點出專業人才缺乏（第23題）", type: "c1" },
          { text: "If something dangerous needed to be done for a scene,", role: "條件子句（形容詞 dangerous 後位修飾複合代名詞 something）", type: "c2" },
          { text: "the producers would hire anyone crazy or desperate enough to do it.", role: "主要子句（adj. + enough to V 夠…而願意做某事）", type: "c3" }
        ],
        grammar: "1. 形容詞修飾 <strong>something / anyone</strong> 等不定代名詞時，必須放在<strong>後方</strong>（something dangerous / anyone crazy）。<br>2. <strong>enough</strong> 修飾形容詞時放形容詞<strong>後方</strong>（desperate enough to do it）。",
        vocabIds: ['y111_vb1_08', 'y111_ext_056', 'y111_ext_057', 'y111_ext_051', 'y111_ext_058', 'y111_ext_059']
      },
      {
        pNum: 2, sNum: 5,
        en: "These people were not trained to perform stunts, so they often tried out things for the first time during the actual shooting. They had to learn from their own mistakes, which cost some their lives, and almost all suffered light or severe injuries.",
        zh: "這些人並未受過表演特技的訓練，因此他們經常在實際開拍時才第一次嘗試這些動作。他們必須從自己的錯誤中學習，這讓部分人付出了生命的代價，而且幾乎所有人都曾受過輕傷或重傷。",
        chunks: [
          { text: "These people were not trained to perform stunts,", role: "原因子句", type: "c2" },
          { text: "so they often tried out things for the first time during the actual shooting.", role: "結果子句（第24題考點）", type: "c1" },
          { text: "They had to learn from their own mistakes, which cost some their lives, and almost all suffered light or severe injuries.", role: "非限定關代 which 指代前整件事 + 慘痛代價（第25題）", type: "c3" }
        ],
        grammar: "逗號後的 <strong>which</strong> 為非限定關係代名詞，代替前面「未受訓就直接在現場試做特技」這整件事，視為單數。",
        vocabIds: ['y111_vb1_10', 'y111_ext_051', 'y111_ext_060', 'y111_ext_061']
      },
      {
        pNum: 3, sNum: 6,
        en: "Beginning around 1910, audiences developed a taste for serial action movies, which called for the use of dedicated stunt people to perform in dangerous scenes.",
        zh: "大約從 1910 年開始，觀眾培養出對系列動作電影的喜愛，這使得電影需要任用專職的特技演員來演出危險場景。",
        chunks: [
          { text: "Beginning around 1910,", role: "時間分詞片語（時代轉折點）", type: "c2" },
          { text: "audiences developed a taste for serial action movies,", role: "主要子句（develop a taste for 培養出對…的喜愛）", type: "c1" },
          { text: "which called for the use of dedicated stunt people to perform in dangerous scenes.", role: "非限定關係子句（第26題考點）", type: "c3" }
        ],
        grammar: "<strong>develop a taste for + N</strong>：培養出對…的興趣／品味。",
        vocabIds: ['y111_vb1_12', 'y111_ext_062', 'y111_ext_063', 'y111_ext_051']
      },
      {
        pNum: 3, sNum: 7,
        en: "Such demand increased with the rise of western movies, and many cowboys with masterful skills on horseback found a new career as a stunt person. Tom Mix and Yakima Canutt were among the most famous.",
        zh: "隨著西部片的興起，這樣的需求隨之增加，許多擁有精湛騎術的牛仔也因此找到了作為特技演員的新職業生涯。湯姆・米克斯和亞基馬・卡努特便是其中最著名的代表。",
        chunks: [
          { text: "Such demand increased with the rise of western movies,", role: "背景原因（西部片興起帶動需求）", type: "c2" },
          { text: "and many cowboys with masterful skills on horseback found a new career as a stunt person.", role: "主要結果（第27題考點）", type: "c1" },
          { text: "Tom Mix and Yakima Canutt were among the most famous.", role: "具體人名舉例", type: "c3" }
        ],
        grammar: "<strong>with + 名詞片語</strong>（with masterful skills on horseback）作形容詞片語，後位修飾 many cowboys。",
        vocabIds: ['y111_ext_064', 'y111_ext_065']
      },
      {
        pNum: 3, sNum: 8,
        en: "The 1960s and '70s witnessed the development of most modern stunt technology, like air rams and bullet squibs. That technology has continued to evolve into the present.",
        zh: "1960 與 1970 年代見證了大多數現代特技技術的發展，例如氣動彈射板與子彈爆破裝置。這項技術一直持續演進至今。",
        chunks: [
          { text: "The 1960s and '70s witnessed the development of most modern stunt technology,", role: "無生物主詞 + witnessed（第28題考點）", type: "c1" },
          { text: "like air rams and bullet squibs.", role: "具體科技器材舉例", type: "c2" },
          { text: "That technology has continued to evolve into the present.", role: "現在完成式銜接至現代", type: "c3" }
        ],
        grammar: "<strong>has continued to evolve</strong> 使用現在完成式，表示從 1960-70 年代開始發展並一路延續到現在。",
        vocabIds: ['y111_vb1_14', 'y111_vb1_15', 'y111_ext_066']
      },
      {
        pNum: 4, sNum: 9,
        en: "Today, CGI (computer generated imagery) is widely used in filmmaking, and it is now possible to create very lifelike scenes without using real stunt people.",
        zh: "如今，電腦合成影像（CGI）被廣泛運用於電影製作中，現在不用真人特技演員也有可能創造出非常逼真的場景。",
        chunks: [
          { text: "Today, CGI (computer generated imagery) is widely used in filmmaking,", role: "現代科技現況", type: "c2" },
          { text: "and it is now possible to create very lifelike scenes", role: "虛主詞 it + be + adj. + 真正主詞 to V（第29題）", type: "c1" },
          { text: "without using real stunt people.", role: "方式條件片語", type: "c3" }
        ],
        grammar: "<strong>it is possible to + V</strong>：it 為形式主詞，代替後方的不定詞片語 to create very lifelike scenes。",
        vocabIds: ['y111_ext_067']
      },
      {
        pNum: 4, sNum: 10,
        en: "However, CGI has difficulties of its own, and there will always be a demand for the realism and thrilling sensation of an actual stunt. So the stunt industry is probably in no immediate danger of dying off.",
        zh: "然而，電腦合成影像也有其自身的難題，而且觀眾對於真人特技的真實感與驚險刺激感永遠會有需求。因此，特技產業短期內大概不會有消失的危險。",
        chunks: [
          { text: "However, CGI has difficulties of its own,", role: "轉折讓步（指出特效侷限）", type: "c2" },
          { text: "and there will always be a demand for the realism and thrilling sensation of an actual stunt.", role: "核心論點（真人特技無可取代之處，第30題）", type: "c1" },
          { text: "So the stunt industry is probably in no immediate danger of dying off.", role: "全篇結論（in no danger of V-ing 沒有…的危險）", type: "c3" }
        ],
        grammar: "<strong>in no danger of + V-ing</strong>：沒有發生某事的危險；<strong>die off</strong>：相繼死去、逐漸消失。",
        vocabIds: ['y111_vb1_17', 'y111_vb1_18', 'y111_ext_064', 'y111_ext_068', 'y111_ext_069']
      }
    ],
    discourseAnalysis: {
      overallStructure: "<strong>「職業定義（第一段） → 早期草創與代價（第二段） → 專業化與技術演進（第三段） → 數位特效衝擊與未來展望（第四段）」</strong>的標準四段式「時間軸演進（Chronological Development）」說明文。掌握各段開頭的時間標記，就能精準掌握文章脈絡。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段：核心定義（Definition）",
          internalLogic: "開門見山定義何謂 <code>stunt person</code>（特技替身演員），並以從高處跳下、撞車、武器打鬥三個具體畫面說明工作內容。"
        },
        {
          paraTitle: "第二段：早期草創期（In the early days — 混亂與傷亡）",
          internalLogic: "點出特技工作「出於必要而誕生（<code>emerged out of necessity</code>）」。先寫演員親自上陣受傷，再用 <code>however</code> 轉折點出當時缺乏專業人員，導致未受訓者直接在現場試做、付出生命與重傷代價。"
        },
        {
          paraTitle: "第三段：專業化與技術發展期（Around 1910 → 1960s-'70s）",
          internalLogic: "依時間軸推進：<code>1910 年代</code>動作片與西部片興起，讓精通騎術的牛仔轉型為專職特技演員 → <code>1960-70 年代</code>現代特技器材誕生並演進至今。"
        },
        {
          paraTitle: "第四段：當代挑戰與結論（Today — CGI 特效 vs. 真人價值）",
          internalLogic: "先肯定現代 <code>CGI</code> 技術能取代部分危險拍攝（讓步），再用 <code>However</code> 轉折指出 CGI 有其侷限，而真人特技的「真實感（<code>realism</code>）與刺激感（<code>thrilling sensation</code>）」無可取代，最後用 <code>So</code> 總結該產業不會消失。"
        }
      ]
    }
  },
  {
    id: 'p_discourse',
    sectionId: 'sec05_discourse',
    isDelayedReveal: true,
    isSentenceOptions: true,
    title: '四、篇章結構（第 31 至 34 題）：日本傳統節日「盂蘭盆節（Obon）」',
    sharedOptions: [
          { key: 'A', text: 'Some people also visit the cemetery to clean up the family graves and pray for their ancestors.', zh: '有些人也會前往墓園打掃家族墳墓並為祖先祈福。' },
          { key: 'B', text: 'Such festive activities are usually held in parks, temples, and other public places around Japan.', zh: '這類節慶活動通常在日本各地的公園、寺廟及其他公共場所舉行。' },
          { key: 'C', text: "Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off.", zh: '盂蘭盆節以另一場名為「送火（okuribi）」的篝火劃下句點，照亮夜空以送別祖先的靈魂。' },
          { key: 'D', text: 'Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion.', zh: '這項一年一度的盛會起源於中國的中元節，如今已演變成家人團聚的時刻。' }
        ],
    fullPassageAudio: "Obon, or the Bon Festival, is a Japanese holiday that honors the spirits of the dead. Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion. The festival usually lasts for four to five days in August. During this period, many people travel back to their hometowns and spend time with loved ones, both past and present. Though not a national holiday, Obon is surely one of the most traditional events of the year. Celebration often begins with mukaebi (welcoming fire), during which people make a small bonfire in front of their house to guide spirits upon their return back home. Some people also visit the cemetery to clean up the family graves and pray for their ancestors. Food offerings are presented at house altars and temples. Some regions prepare horses made of cucumbers and cows made of eggplants, hoping that the spirits will come back to Earth quickly, on a horse, and leave slowly, riding the cow. Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off. Paper lanterns and offerings are sent floating down rivers to accompany the ancestors back to their resting place. Many areas will also organize bon-odori dances. The style of the dances varies from region to region but is normally based on the rhythms of taiko drums. Performers usually play on a tall stage with lanterns and banners strung all around. Participants, often dressed in light cotton kimonos, are encouraged to dance to the music around the stage. Such festive activities are usually held in parks, temples, and other public places around Japan. Originally dedicated to the deceased, the dances have now become a symbol of the summer festival themselves.",
    paragraphs: [
      {
        num: 1,
        text: `Obon, or the Bon Festival, is a Japanese holiday that honors the spirits of the dead. {{31}} The festival usually lasts for four to five days in August. During this period, many people travel back to their hometowns and spend time with loved ones, both past and present.`
      },
      {
        num: 2,
        text: `Though not a national holiday, Obon is surely one of the most traditional events of the year. Celebration often begins with mukaebi (welcoming fire), during which people make a small bonfire in front of their house to guide spirits upon their return back home. {{32}} Food offerings are presented at house altars and temples. Some regions prepare horses made of cucumbers and cows made of eggplants, hoping that the spirits will come back to Earth quickly, on a horse, and leave slowly, riding the cow.`
      },
      {
        num: 3,
        text: `{{33}} Paper lanterns and offerings are sent floating down rivers to accompany the ancestors back to their resting place. Many areas will also organize bon-odori dances. The style of the dances varies from region to region but is normally based on the rhythms of taiko drums. Performers usually play on a tall stage with lanterns and banners strung all around. Participants, often dressed in light cotton kimonos, are encouraged to dance to the music around the stage. {{34}} Originally dedicated to the deceased, the dances have now become a symbol of the summer festival themselves.`
      }
    ],
    questions: [
      {
        num: 31, answer: 'D', answerText: '(D) Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion.',
        contextSnippet: "Obon, or the Bon Festival, is a Japanese holiday that honors the spirits of the dead. [ 31 ] The festival usually lasts for four to five days in August. During this period, many people travel back to their hometowns and spend time with loved ones, both past and present.",
        options: [
          { key: 'A', text: 'Some people also visit the cemetery to clean up the family graves and pray for their ancestors.', zh: '有些人也會前往墓園打掃家族墳墓並為祖先祈福。' },
          { key: 'B', text: 'Such festive activities are usually held in parks, temples, and other public places around Japan.', zh: '這類節慶活動通常在日本各地的公園、寺廟及其他公共場所舉行。' },
          { key: 'C', text: "Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off.", zh: '盂蘭盆節以另一場名為「送火（okuribi）」的篝火劃下句點，照亮夜空以送別祖先的靈魂。' },
          { key: 'D', text: 'Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion.', zh: '這項一年一度的盛會起源於中國的中元節，如今已演變成家人團聚的時刻。' }
        ],
        explanation: "<strong>【線索 1：名詞指代與語意銜接】</strong>前句剛定義 <code>Obon, or the Bon Festival, is a Japanese holiday</code>，選項 (D) 的 <code>this annual event</code>（這項年度盛會）正好承接前句的節日名稱，且句尾點出的 <code>family reunion</code>（家人團聚）直接引出後文「人們返鄉與親友共度時光（travel back to their hometowns and spend time with loved ones）」。"
      },
      {
        num: 32, answer: 'A', answerText: '(A) Some people also visit the cemetery to clean up the family graves and pray for their ancestors.',
        contextSnippet: "Celebration often begins with mukaebi (welcoming fire), during which people make a small bonfire in front of their house to guide spirits upon their return back home. [ 32 ] Food offerings are presented at house altars and temples.",
        options: [
          { key: 'A', text: 'Some people also visit the cemetery to clean up the family graves and pray for their ancestors.', zh: '有些人也會前往墓園打掃家族墳墓並為祖先祈福。' },
          { key: 'B', text: 'Such festive activities are usually held in parks, temples, and other public places around Japan.', zh: '這類節慶活動通常在日本各地的公園、寺廟及其他公共場所舉行。' },
          { key: 'C', text: "Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off.", zh: '盂蘭盆節以另一場名為「送火（okuribi）」的篝火劃下句點，照亮夜空以送別祖先的靈魂。' },
          { key: 'D', text: 'Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion.', zh: '這項一年一度的盛會起源於中國的中元節，如今已演變成家人團聚的時刻。' }
        ],
        explanation: "<strong>【線索 2：並列習俗列舉 (also)】</strong>第二段開頭說節慶以「迎火」引導亡靈回家揭開序幕，接著列舉一連串祭祖儀式：先在家門前生火 → <strong>(A) 有些人也會前往墓園掃墓並為祖先祈福（also visit the cemetery...）</strong> → 接著在家中神桌與寺廟擺放食物供品，三者構成完整的迎靈與祭祖序列。"
      },
      {
        num: 33, answer: 'C', answerText: "(C) Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off.",
        contextSnippet: "[ 33 ] Paper lanterns and offerings are sent floating down rivers to accompany the ancestors back to their resting place.",
        options: [
          { key: 'A', text: 'Some people also visit the cemetery to clean up the family graves and pray for their ancestors.', zh: '有些人也會前往墓園打掃家族墳墓並為祖先祈福。' },
          { key: 'B', text: 'Such festive activities are usually held in parks, temples, and other public places around Japan.', zh: '這類節慶活動通常在日本各地的公園、寺廟及其他公共場所舉行。' },
          { key: 'C', text: "Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off.", zh: '盂蘭盆節以另一場名為「送火（okuribi）」的篝火劃下句點，照亮夜空以送別祖先的靈魂。' },
          { key: 'D', text: 'Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion.', zh: '這項一年一度的盛會起源於中國的中元節，如今已演變成家人團聚的時刻。' }
        ],
        explanation: "<strong>【線索 3：時間順序與關鍵字對照（begins with ↔ concludes with）】</strong>第二段開頭是 <code>begins with mukaebi (welcoming fire)... a small bonfire</code>（以迎火篝火開始），第三段段首正好由 <strong>(C) <code>concludes with another bonfire, okuribi... to see the ancestors' spirits off</code>（以另一場送火篝火結束，送別祖先靈魂）</strong>承接，並與下句「放水燈送祖先回到安息之地（back to their resting place）」完美呼應。"
      },
      {
        num: 34, answer: 'B', answerText: '(B) Such festive activities are usually held in parks, temples, and other public places around Japan.',
        contextSnippet: "Participants, often dressed in light cotton kimonos, are encouraged to dance to the music around the stage. [ 34 ] Originally dedicated to the deceased, the dances have now become a symbol of the summer festival themselves.",
        options: [
          { key: 'A', text: 'Some people also visit the cemetery to clean up the family graves and pray for their ancestors.', zh: '有些人也會前往墓園打掃家族墳墓並為祖先祈福。' },
          { key: 'B', text: 'Such festive activities are usually held in parks, temples, and other public places around Japan.', zh: '這類節慶活動通常在日本各地的公園、寺廟及其他公共場所舉行。' },
          { key: 'C', text: "Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off.", zh: '盂蘭盆節以另一場名為「送火（okuribi）」的篝火劃下句點，照亮夜空以送別祖先的靈魂。' },
          { key: 'D', text: 'Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion.', zh: '這項一年一度的盛會起源於中國的中元節，如今已演變成家人團聚的時刻。' }
        ],
        explanation: "<strong>【線索 4：指示形容詞代名詞回指（Such festive activities）】</strong>前幾句詳細描寫 <code>bon-odori dances</code>（盆踊舞）的太鼓節奏、高台燈籠與民眾圍舞台共舞的熱鬧場面，選項 (B) 開頭的 <strong><code>Such festive activities</code>（這類節慶活動）</strong>精準回指前述舞蹈活動並補充舉辦地點（公園、寺廟等公共場所）。"
      }
    ],
    sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Obon, or the Bon Festival, is a Japanese holiday that honors the spirits of the dead. Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion.",
        zh: "盂蘭盆節（Obon，又稱 Bon Festival）是日本一個緬懷亡靈的節日。這項一年一度的盛會起源於中國的中元節，如今已演變成家人團聚的時刻。",
        chunks: [
          { text: "Obon, or the Bon Festival, is a Japanese holiday", role: "主幹定義句（or 表同位語「即、又稱」）", type: "c1" },
          { text: "that honors the spirits of the dead.", role: "關係子句修飾 holiday", type: "c2" },
          { text: "Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion.", role: "第31題正解 (D)：現在分詞片語表起源 + 主幹", type: "c3" }
        ],
        grammar: "1. <strong>Originating from...</strong> 為現在分詞片語放句首，主動表「起源於…」（邏輯主詞為 this annual event）。<br>2. <strong>evolve into + N</strong>：逐步演變成…。",
        vocabIds: ['y111_vd1_02', 'y111_vd1_03', 'y111_ext_070', 'y111_ext_071', 'y111_ext_072']
      },
      {
        pNum: 1, sNum: 2,
        en: "The festival usually lasts for four to five days in August. During this period, many people travel back to their hometowns and spend time with loved ones, both past and present.",
        zh: "這個節日通常在八月持續四到五天。在這段期間，許多人會返回家鄉，與過去（已故）及現在（在世）的摯愛親人共度時光。",
        chunks: [
          { text: "The festival usually lasts for four to five days in August.", role: "時間長度說明（last 持續）", type: "c1" },
          { text: "During this period, many people travel back to their hometowns", role: "時間副詞 + 動作 1（返鄉）", type: "c2" },
          { text: "and spend time with loved ones, both past and present.", role: "動作 2（both past and present 修飾 loved ones，指先人與在世親友）", type: "c3" }
        ],
        grammar: "<strong>loved ones, both past and present</strong>：形容詞片語後位修飾 loved ones，巧妙點出盂蘭盆節「既祭祖又團圓」的雙重意涵。",
        vocabIds: ['y111_ext_073']
      },
      {
        pNum: 2, sNum: 3,
        en: "Though not a national holiday, Obon is surely one of the most traditional events of the year. Celebration often begins with mukaebi (welcoming fire), during which people make a small bonfire in front of their house to guide spirits upon their return back home.",
        zh: "雖然並非國定假日，盂蘭盆節無疑是一年中最具傳統色彩的盛事之一。慶祝活動通常以「迎火（mukaebi）」揭開序幕，在此期間人們會在家門前生起一小堆篝火，以引導亡靈返家。",
        chunks: [
          { text: "Though [it is] not a national holiday,", role: "讓步子句省略主詞與 be 動詞", type: "c2" },
          { text: "Obon is surely one of the most traditional events of the year.", role: "第二段主題句", type: "c1" },
          { text: "Celebration often begins with mukaebi (welcoming fire), during which people make a small bonfire in front of their house to guide spirits upon their return back home.", role: "介系詞＋關代 during which（= during mukaebi）+ 目的不定詞", type: "c3" }
        ],
        grammar: "1. <strong>during which</strong> 為「介系詞 + 關係代名詞」，先行詞為 mukaebi。<br>2. <strong>upon + N/V-ing</strong>（= as soon as...）：一…就…（此處指靈魂一返回家鄉時）。",
        vocabIds: ['y111_ext_074']
      },
      {
        pNum: 2, sNum: 4,
        en: "Some people also visit the cemetery to clean up the family graves and pray for their ancestors. Food offerings are presented at house altars and temples.",
        zh: "有些人也會前往墓園打掃家族墳墓並為祖先祈福。食物供品則會擺放在家中的神桌與寺廟裡。",
        chunks: [
          { text: "Some people also visit the cemetery", role: "第32題正解 (A) 主幹", type: "c1" },
          { text: "to clean up the family graves and pray for their ancestors.", role: "目的不定詞片語（兩個並列動作）", type: "c2" },
          { text: "Food offerings are presented at house altars and temples.", role: "被動句（供品被擺放於神桌與寺廟）", type: "c3" }
        ],
        grammar: "<strong>to clean up... and [to] pray for...</strong>：不定詞表目的，第二個不定詞省略 to 形成平行結構。",
        vocabIds: ['y111_vd1_05', 'y111_vd1_06', 'y111_vd1_08', 'y111_ext_075']
      },
      {
        pNum: 2, sNum: 5,
        en: "Some regions prepare horses made of cucumbers and cows made of eggplants, hoping that the spirits will come back to Earth quickly, on a horse, and leave slowly, riding the cow.",
        zh: "有些地區會準備用小黃瓜做成的馬和用茄子做成的牛，希望祖先的靈魂能騎著馬快速回到人間，並在離開時騎著牛慢慢離去。",
        chunks: [
          { text: "Some regions prepare horses made of cucumbers and cows made of eggplants,", role: "主要子句（made of... 過去分詞片語後位修飾）", type: "c1" },
          { text: "hoping that the spirits will come back to Earth quickly, on a horse,", role: "現在分詞構句表伴隨心願 + 動作 1", type: "c2" },
          { text: "and leave slowly, riding the cow.", role: "動作 2 + 現在分詞片語 riding the cow 表方式", type: "c3" }
        ],
        grammar: "1. <strong>made of + 材料</strong>（看得出原材料，如小黃瓜馬、茄子牛）。<br>2. <strong>hoping that...</strong> 為分詞構句，說明當地人準備蔬果牛馬背後的文化寓意。",
        vocabIds: ['y111_ext_076']
      },
      {
        pNum: 3, sNum: 6,
        en: "Obon concludes with another bonfire, okuribi, lighting up the sky to see the ancestors' spirits off. Paper lanterns and offerings are sent floating down rivers to accompany the ancestors back to their resting place.",
        zh: "盂蘭盆節以另一場名為「送火（okuribi）」的篝火劃下句點，照亮夜空以送別祖先的靈魂。紙燈籠與供品則會被放入河中順流漂下，陪伴祖先回到他們的安息之地。",
        chunks: [
          { text: "Obon concludes with another bonfire, okuribi,", role: "第33題正解 (C) 主幹（conclude with 以…結束）", type: "c1" },
          { text: "lighting up the sky to see the ancestors' spirits off.", role: "分詞片語表伴隨動作（see sb off 送別某人）", type: "c2" },
          { text: "Paper lanterns and offerings are sent floating down rivers to accompany the ancestors back to their resting place.", role: "送靈儀式補充（send O + V-ing 讓某物漂流）", type: "c3" }
        ],
        grammar: "1. <strong>see sb off</strong>：為某人送行、送別。<br>2. <strong>be sent floating down rivers</strong>：主詞補語 floating 為現在分詞，描述燈籠與供品順河漂流的狀態。",
        vocabIds: ['y111_vd1_06', 'y111_vd1_08', 'y111_ext_077', 'y111_ext_078']
      },
      {
        pNum: 3, sNum: 7,
        en: "Many areas will also organize bon-odori dances. The style of the dances varies from region to region but is normally based on the rhythms of taiko drums.",
        zh: "許多地區也會舉辦「盆踊舞（bon-odori）」活動。舞蹈的風格因地區而異，但通常是以太鼓的節奏為基礎。",
        chunks: [
          { text: "Many areas will also organize bon-odori dances.", role: "引出節慶另一大重頭戲（盆踊舞）", type: "c1" },
          { text: "The style of the dances varies from region to region", role: "動詞 1（vary from A to B 因…而異）", type: "c2" },
          { text: "but is normally based on the rhythms of taiko drums.", role: "轉折動詞 2（be based on 以…為基礎）", type: "c3" }
        ],
        grammar: "<strong>vary from region to region</strong>（= vary from place to place）：因地區而有所不同。",
        vocabIds: ['y111_vd1_10', 'y111_ext_079', 'y111_ext_080', 'y111_ext_081']
      },
      {
        pNum: 3, sNum: 8,
        en: "Performers usually play on a tall stage with lanterns and banners strung all around. Participants, often dressed in light cotton kimonos, are encouraged to dance to the music around the stage.",
        zh: "表演者通常在四周掛滿燈籠與旗幟的高台上演奏。身穿輕便棉質和服的參與者則被鼓勵隨著音樂圍繞著舞台起舞。",
        chunks: [
          { text: "Performers usually play on a tall stage", role: "主要子句 1（演奏者位置）", type: "c1" },
          { text: "with lanterns and banners strung all around.", role: "with + O + p.p.（燈籠與旗幟被懸掛在四周，string-strung-strung）", type: "c2" },
          { text: "Participants, often dressed in light cotton kimonos, are encouraged to dance to the music around the stage.", role: "插入過去分詞片語修飾主詞 + 被動動詞（dance to the music 隨音樂起舞）", type: "c3" }
        ],
        grammar: "1. <strong>with + 受詞 + 過去分詞 (strung)</strong>：燈籠與旗幟是被掛起來的，故用 string 的過去分詞 <strong>strung</strong>。<br>2. <strong>dance to the music</strong>：隨著音樂起舞（介系詞用 to）。",
        vocabIds: ['y111_vd1_11', 'y111_vd1_12', 'y111_ext_082', 'y111_ext_083']
      },
      {
        pNum: 3, sNum: 9,
        en: "Such festive activities are usually held in parks, temples, and other public places around Japan. Originally dedicated to the deceased, the dances have now become a symbol of the summer festival themselves.",
        zh: "這類節慶活動通常在日本各地的公園、寺廟及其他公共場所舉行。這些舞蹈最初是獻給亡者的，如今本身已成為夏日祭典的象徵。",
        chunks: [
          { text: "Such festive activities are usually held in parks, temples, and other public places around Japan.", role: "第34題正解 (B)（回指前文舞蹈活動並說明地點）", type: "c1" },
          { text: "Originally dedicated to the deceased,", role: "過去分詞片語（be dedicated to 獻給…，省略 Being）", type: "c2" },
          { text: "the dances have now become a symbol of the summer festival themselves.", role: "全篇總結句（反身代名詞 themselves 強調舞蹈本身）", type: "c3" }
        ],
        grammar: "<strong>[Being] Originally dedicated to the deceased</strong>：分詞構句放句首，修飾後句主詞 the dances，說明舞蹈最初的宗教用途。",
        vocabIds: ['y111_ext_084', 'y111_ext_085']
      }
    ],
    discourseAnalysis: {
      overallStructure: "<strong>「節日定義與時間（第一段） → 迎靈與祭祖儀式（第二段） → 送靈儀式與盆踊舞慶典（第三段）」</strong>的典型文化節慶說明文架構。全文依循<strong>「時間軸順序（迎火 → 祭祀 → 送火）」</strong>與<strong>「空間／指示詞銜接（this annual event / also / another bonfire / Such festive activities）」</strong>緊密扣合，正是學測篇章結構最核心的解題密碼。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段：總說定義 ＋ 起源與時間（Overview & Origin）",
          internalLogic: "第1句定義 Obon 是緬懷亡靈的節日 → <strong>【31 (D)】</strong>用 <code>this annual event</code> 承接並點出起源與團聚意涵 → 第3至4句說明八月舉辦為期四至五天，人們返鄉團圓。"
        },
        {
          paraTitle: "第二段：節慶開端「迎火」與各項祭祖習俗（Beginning: Welcoming Spirits）",
          internalLogic: "以 <code>begins with mukaebi (welcoming fire)</code> 開場，點燃篝火引導亡靈回家 → <strong>【32 (A)】</strong>用 <code>also</code> 並列「掃墓祈福」→ 接著寫神桌寺廟供品，以及小黃瓜馬、茄子牛的趣味文化細節。"
        },
        {
          paraTitle: "第三段：節慶尾聲「送火」與「盆踊舞」文化昇華（Conclusion: Sending Off & Dance）",
          internalLogic: "<strong>【33 (C)】</strong>以 <code>concludes with another bonfire, okuribi</code> 與第二段的 <code>begins with</code> 形成首尾呼應，搭配放水燈送靈 → 接著轉入全民同樂的 <code>bon-odori dances</code>（太鼓、高台、和服）→ <strong>【34 (B)】</strong>用 <code>Such festive activities</code> 收束舉辦地點，最後點出舞蹈已成為夏日祭典象徵。"
        }
      ]
    }
  },
  {
    id: 'p_reading1',
    sectionId: 'sec06_reading1',
    isReadingComp: true,
    title: '五、閱讀測驗（第 35 至 38 題）：東非馬賽人（Maasai）的傳統文化與服飾',
    fullPassageAudio: "Standing proud in the savannah with their red blankets and painted shields, the Maasai people are one of the widely known symbols of East Africa. Their unique style, as remarked by Karen Blixen, author of Out of Africa, 'has grown from the inside, and is an expression of the race and its history.' The Maasai are a semi-nomadic group in Kenya and northern Tanzania, wandering in bands and living almost entirely on the meat, blood, and milk of their herds. Over the years, the fearless tribesmen have stood strong against slavery, and resisted the urging of the Kenyan and Tanzanian governments to adopt a more modern lifestyle. In fact, they are one of the few tribes that have retained most of their traditions. Up until recently, the only way for a Maasai boy to achieve warrior status was to single-handedly kill a lion with his spear. Maasai clothing varies with age, gender, and place. The most recognizable piece of clothing is the shúkà, a sheet of fabric worn wrapped around the body. Red is a popular color, and women generally opt for checked, striped, or patterned pieces of cloth. Young men wear black for several months after their circumcision, a ritual signifying their coming of age. A Maasai warrior is rarely seen without his spear and shield. In Blixen's words, 'their weapons and finery are as much a part of their being as are a stag's antlers' (a male deer's horns). Beadwork is an important part of Maasai culture. Beaded jewelry is made by women, and is famous for its complexity. Natural materials such as clay, shells, and ivory were used before trading with the Europeans in the 19th century. They were then replaced by colorful glass beads, allowing for more detailed beadwork and color patterns. Multicolored beadwork is popular among both men and women. Each color holds a special meaning: White stands for peace, green for land and production, while red — the most favored color among the Maasai — is the symbol of unity and bravery.",
    paragraphs: [
      {
        num: 1,
        text: `Standing proud in the savannah with their red blankets and painted shields, the Maasai people are one of the widely known symbols of East Africa. Their unique style, as remarked by Karen Blixen, author of <em>Out of Africa</em>, "has grown from the inside, and is an expression of the race and its history."`
      },
      {
        num: 2,
        text: `The Maasai are a semi-nomadic group in Kenya and northern Tanzania, wandering in bands and living almost entirely on the meat, blood, and milk of their herds. Over the years, the fearless tribesmen have stood strong against slavery, and resisted the urging of the Kenyan and Tanzanian governments to adopt a more modern lifestyle. In fact, they are one of the few tribes that have retained most of their traditions. Up until recently, the only way for a Maasai boy to achieve warrior status was to single-handedly kill a lion with his spear.`
      },
      {
        num: 3,
        text: `Maasai clothing varies with age, gender, and place. The most recognizable piece of clothing is the <em>shúkà</em>, a sheet of fabric worn wrapped around the body. Red is a popular color, and women generally opt for checked, striped, or patterned pieces of cloth. Young men wear black for several months after their circumcision, a ritual signifying their coming of age. A Maasai warrior is rarely seen without his spear and shield. In Blixen's words, "their weapons and finery are as much a part of their being as are a stag's antlers" (a male deer's horns).`
      },
      {
        num: 4,
        text: `Beadwork is an important part of Maasai culture. Beaded jewelry is made by women, and is famous for its complexity. Natural materials such as clay, shells, and ivory were used before trading with the Europeans in the 19th century. They were then replaced by colorful glass beads, allowing for more detailed beadwork and color patterns. Multicolored beadwork is popular among both men and women. Each color holds a special meaning: White stands for peace, green for land and production, while red — the most favored color among the Maasai — is the symbol of unity and bravery.`
      }
    ],
    questions: [
      {
        num: 35, answer: 'B', answerText: '(B)',
        stem: "Which of the following pictures best represents the image of a typical Maasai warrior?",
        stemZh: "下列哪一張圖片最能代表典型的馬賽戰士形象？",
        customVisualHTML: `<div class="q35-visual-grid">
  <div class="q35-fig-card">
    <svg viewBox="0 0 120 120" aria-label="圖(A)">
      <!-- Kneeling archer with bow and arrow -->
      <circle cx="48" cy="24" r="8" fill="#555"/>
      <path d="M48 32 L45 62 L28 84 L48 84 M45 62 L75 84 L95 84" stroke="#555" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M46 40 L74 44 M46 42 L62 46" stroke="#555" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M74 18 Q92 44 74 70" stroke="#222" stroke-width="2.5" fill="none"/>
      <line x1="74" y1="18" x2="74" y2="70" stroke="#666" stroke-width="1"/>
      <line x1="56" y1="44" x2="94" y2="44" stroke="#222" stroke-width="2"/>
    </svg>
    <div class="q35-fig-caption">(A) 跪姿持弓箭者</div>
  </div>
  <div class="q35-fig-card">
    <svg viewBox="0 0 120 120" aria-label="圖(B)">
      <!-- Standing Maasai warrior wrapped in shúkà fabric, holding long spear + oval patterned shield -->
      <line x1="26" y1="8" x2="26" y2="112" stroke="#222" stroke-width="2.5"/>
      <polygon points="26,4 22,16 30,16" fill="#222"/>
      <circle cx="54" cy="22" r="8" fill="#444"/>
      <!-- Shuka wrapped robe -->
      <path d="M40 32 L68 32 L72 82 L38 82 Z" fill="#8B261D" stroke="#222" stroke-width="1.5"/>
      <path d="M40 32 L68 55 M42 48 L70 35" stroke="#D97706" stroke-width="1.5"/>
      <line x1="47" y1="82" x2="47" y2="108" stroke="#444" stroke-width="4"/>
      <line x1="61" y1="82" x2="61" y2="108" stroke="#444" stroke-width="4"/>
      <line x1="40" y1="42" x2="26" y2="48" stroke="#444" stroke-width="3.5"/>
      <!-- Oval painted shield -->
      <ellipse cx="82" cy="60" rx="18" ry="28" fill="#E5E7EB" stroke="#222" stroke-width="2"/>
      <path d="M82 32 L82 88 M64 60 L100 60" stroke="#8B261D" stroke-width="2"/>
    </svg>
    <div class="q35-fig-caption">(B) 身披布袍(shúkà)＋長矛＋彩繪圓盾</div>
  </div>
  <div class="q35-fig-card">
    <svg viewBox="0 0 120 120" aria-label="圖(C)">
      <!-- Man with tall narrow shield, bare chest, no spear -->
      <circle cx="45" cy="22" r="8" fill="#555"/>
      <line x1="45" y1="30" x2="45" y2="68" stroke="#555" stroke-width="6"/>
      <rect x="38" y="64" width="14" height="12" fill="#333"/>
      <line x1="41" y1="76" x2="41" y2="108" stroke="#555" stroke-width="4"/>
      <line x1="49" y1="76" x2="49" y2="108" stroke="#555" stroke-width="4"/>
      <!-- Tall narrow shield, no spear -->
      <ellipse cx="72" cy="66" rx="13" ry="36" fill="#6B7280" stroke="#222" stroke-width="2"/>
    </svg>
    <div class="q35-fig-caption">(C) 僅持長形盾牌、無長矛與布袍</div>
  </div>
  <div class="q35-fig-card">
    <svg viewBox="0 0 120 120" aria-label="圖(D)">
      <!-- Man with spear and short club, bare chest, no shield -->
      <line x1="28" y1="12" x2="36" y2="110" stroke="#222" stroke-width="2.5"/>
      <circle cx="62" cy="22" r="8" fill="#555"/>
      <line x1="62" y1="30" x2="62" y2="68" stroke="#555" stroke-width="6"/>
      <rect x="52" y="64" width="20" height="14" fill="#4B5563"/>
      <line x1="56" y1="78" x2="54" y2="108" stroke="#555" stroke-width="4"/>
      <line x1="68" y1="78" x2="70" y2="108" stroke="#555" stroke-width="4"/>
      <!-- Short club instead of shield -->
      <line x1="74" y1="54" x2="88" y2="74" stroke="#222" stroke-width="4" stroke-linecap="round"/>
    </svg>
    <div class="q35-fig-caption">(D) 持矛與短木棒、無盾牌與布袍</div>
  </div>
</div>`,
        options: [
          { key: 'A', text: 'Picture (A)', zh: '圖 (A)：跪姿持弓箭者（非馬賽戰士典型裝備）' },
          { key: 'B', text: 'Picture (B)', zh: '圖 (B)：身披包裹式布袍 (shúkà)、手持長矛與彩繪盾牌的馬賽戰士' },
          { key: 'C', text: 'Picture (C)', zh: '圖 (C)：僅持長盾牌、未身披布袍且無長矛' },
          { key: 'D', text: 'Picture (D)', zh: '圖 (D)：手持長矛與短木棒、未披布袍且無盾牌' }
        ],
        explanation: "<strong>【細節定位：第一段與第三段】</strong>第一段開頭提到 <code>with their red blankets and painted shields</code>（披著紅色毯袍、手持彩繪盾牌）；第三段進一步描述 <code>the shúkà, a sheet of fabric worn wrapped around the body</code>（包裹在身上的布袍）以及 <code>A Maasai warrior is rarely seen without his spear and shield</code>（馬賽戰士幾乎不離身的長矛與盾牌）。綜合「包裹式布袍＋長矛＋彩繪盾牌」三項特徵，唯有 <strong>(B)</strong> 完全符合。"
      },
      {
        num: 36, answer: 'A', answerText: '(A)',
        stem: "What can we learn from the passage about the Maasai people?",
        stemZh: "從文章中我們可以得知關於馬賽人的哪一項訊息？",
        options: [
          { key: 'A', text: 'They have been urged by governments to leave behind their traditions.', zh: '他們曾受到政府敦促拋棄傳統（改採現代生活方式）。' },
          { key: 'B', text: 'They resist foreign influence because they were enslaved in the past.', zh: '他們抗拒外來影響是因為過去曾被奴役。' },
          { key: 'C', text: 'A boy has to kill a lion by himself before becoming an adult.', zh: '男孩在成年之前必須獨自獵殺一頭獅子。' },
          { key: 'D', text: 'A Maasai woman is usually good at beadwork and farming.', zh: '馬賽女性通常擅長串珠工藝與農耕。' }
        ],
        explanation: "<strong>【細節推論：第二段】</strong><br>• <strong>(A) 正確</strong>：第二段第二句指出 <code>resisted the urging of the Kenyan and Tanzanian governments to adopt a more modern lifestyle</code>（抗拒肯亞與坦尚尼亞政府敦促他們採行更現代的生活方式，即放棄傳統）。<br>• (B) 錯誤：原文僅說他們堅定抵禦奴隸制度（stood strong against slavery），並未說曾被奴役。<br>• (C) 錯誤：獵殺獅子是取得「戰士地位（warrior status）」的條件，成年禮（coming of age）則是第三段提到的割禮儀式（circumcision）。<br>• (D) 錯誤：馬賽人是半游牧民族（semi-nomadic），文章未提及農耕（farming）。"
      },
      {
        num: 37, answer: 'C', answerText: '(C)',
        stem: "Which of the following is true about Maasai clothing and beadwork?",
        stemZh: "關於馬賽人的服飾與珠飾工藝，下列哪一項敘述是正確的？",
        options: [
          { key: 'A', text: 'Striped and patterned cloth is preferred by young adults.', zh: '條紋與圖案布料受到年輕成人的偏愛。' },
          { key: 'B', text: 'Young men cannot wear black until they become warriors.', zh: '年輕男子直到成為戰士後才能穿黑色衣物。' },
          { key: 'C', text: 'Colorful glass jewelry became popular after the 19th century.', zh: '色彩繽紛的玻璃珠飾在 19 世紀之後開始流行。' },
          { key: 'D', text: "The color of the shúkà represented one's importance in the tribe.", zh: 'shúkà 布袍的顏色代表一個人在部落中的重要地位。' }
        ],
        explanation: "<strong>【細節比對：第三段與第四段】</strong><br>• <strong>(C) 正確</strong>：第四段提到 19 世紀與歐洲人貿易前使用天然材料，之後被彩色玻璃珠取代（<code>replaced by colorful glass beads</code>），且多彩珠飾在男女之間都很流行（<code>popular among both men and women</code>）。<br>• (A) 錯誤：第三段指出格紋、條紋或圖案布料是「女性（women）」偏好的，非年輕成人。<br>• (B) 錯誤：年輕男子是在「成年割禮（circumcision）之後」穿黑衣數個月，而非成為戰士後。<br>• (D) 錯誤：顏色象徵和平、土地、團結與勇敢等文化意義，並非代表個人在部落中的地位高低。"
      },
      {
        num: 38, answer: 'C', answerText: '(C)',
        stem: "Why does the author quote Blixen's comment at the end of the third paragraph?",
        stemZh: "作者為何在第三段結尾引用白烈森（Blixen）的評論？",
        options: [
          { key: 'A', text: 'To explain how Maasai warriors hunt for deer in the wild.', zh: '解釋馬賽戰士如何在野外獵鹿。' },
          { key: 'B', text: 'To exemplify the types of weapons used by Maasai warriors.', zh: '舉例說明馬賽戰士所使用的武器種類。' },
          { key: 'C', text: "To emphasize that weapons are an inseparable part of a Maasai warrior's outfit.", zh: '強調武器是馬賽戰士裝扮中密不可分的一部分。' },
          { key: 'D', text: 'To show the similarities between the behavior of a Maasai warrior and that of a male deer.', zh: '呈現馬賽戰士與雄鹿在行為上的相似之處。' }
        ],
        explanation: "<strong>【修辭與引用目的：第三段結尾】</strong>引文前一句先說 <code>A Maasai warrior is rarely seen without his spear and shield.</code>（馬賽戰士幾乎不會不帶長矛與盾牌出現），緊接著引用凱倫・白烈森的名言「他們的武器與華服就像雄鹿的鹿角一樣，是他們生命存在的一部分（<code>as much a part of their being as are a stag's antlers</code>）」，正是為了強調<strong>武器與服飾是馬賽戰士裝扮中不可或缺、密不可分的一體</strong>，故選 <strong>(C)</strong>。"
      }
    ],
    sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Standing proud in the savannah with their red blankets and painted shields, the Maasai people are one of the widely known symbols of East Africa.",
        zh: "馬賽人披著紅色毯袍、手持彩繪盾牌，傲然挺立在稀樹草原上，是東非廣為人知的象徵之一。",
        chunks: [
          { text: "Standing proud in the savannah with their red blankets and painted shields,", role: "現在分詞構句（表伴隨姿態與裝扮特徵）", type: "c2" },
          { text: "the Maasai people are one of the widely known symbols of East Africa.", role: "主幹句（one of the + 最高級／形容詞 + 複數名詞）", type: "c1" }
        ],
        grammar: "<strong>Standing proud...</strong> 為現在分詞構句放句首，修飾後句主詞 the Maasai people；proud 在此作主詞補語，描繪挺立時的自豪神態。",
        vocabIds: ['y111_vr1_02']
      },
      {
        pNum: 1, sNum: 2,
        en: "Their unique style, as remarked by Karen Blixen, author of Out of Africa, 'has grown from the inside, and is an expression of the race and its history.'",
        zh: "正如《遠離非洲》（Out of Africa）作者凱倫・白烈森（Karen Blixen）所評論的，他們獨特的風格「是由內在自然孕育而生的，也是這個民族與其歷史的一種展現。」",
        chunks: [
          { text: "Their unique style,", role: "主詞", type: "c1" },
          { text: "as remarked by Karen Blixen, author of Out of Africa,", role: "插入語（as 引導非限定子句「正如…所說」+ 同位語）", type: "c2" },
          { text: "'has grown from the inside, and is an expression of the race and its history.'", role: "兩個並列述部動詞（現在完成式 + 現在簡單式）", type: "c3" }
        ],
        grammar: "<strong>as remarked by...</strong>（= as it was remarked by...）：關係代名詞 as 代表後方引述的整句話。",
        vocabIds: ['y111_vr1_03', 'y111_ext_086']
      },
      {
        pNum: 2, sNum: 3,
        en: "The Maasai are a semi-nomadic group in Kenya and northern Tanzania, wandering in bands and living almost entirely on the meat, blood, and milk of their herds.",
        zh: "馬賽人是分布在肯亞與坦尚尼亞北部的半游牧族群，他們成群結隊遷徙，幾乎完全仰賴牲畜群的肉、血和奶維生。",
        chunks: [
          { text: "The Maasai are a semi-nomadic group in Kenya and northern Tanzania,", role: "主幹定義句（地理分布與生活型態）", type: "c1" },
          { text: "wandering in bands and living almost entirely on", role: "兩個並列現在分詞片語補充說明生活方式（live on 靠…維生）", type: "c2" },
          { text: "the meat, blood, and milk of their herds.", role: "主要食物來源", type: "c3" }
        ],
        grammar: "1. <strong>live on + 食物／金錢</strong>：靠…維生。<br>2. 逗號後的 <strong>wandering... and living...</strong> 為分詞構句，補充說明馬賽人的游牧日常。",
        vocabIds: ['y111_vr1_05', 'y111_ext_087']
      },
      {
        pNum: 2, sNum: 4,
        en: "Over the years, the fearless tribesmen have stood strong against slavery, and resisted the urging of the Kenyan and Tanzanian governments to adopt a more modern lifestyle.",
        zh: "多年來，這些無畏的部落族人堅定抵禦奴隸制度，並抗拒肯亞與坦尚尼亞政府敦促他們採行更現代生活方式的要求。",
        chunks: [
          { text: "Over the years, the fearless tribesmen have stood strong against slavery,", role: "現在完成式動詞 1（抵禦奴隸制）", type: "c1" },
          { text: "and [have] resisted the urging of the Kenyan and Tanzanian governments", role: "並列動詞 2（第36題考點）", type: "c2" },
          { text: "to adopt a more modern lifestyle.", role: "不定詞片語修飾 urging（採行現代生活方式）", type: "c3" }
        ],
        grammar: "<strong>Over the years</strong>（多年來至今）搭配現在完成式 <strong>have stood... and [have] resisted...</strong>。",
        vocabIds: ['y111_vr1_06', 'y111_vr1_07', 'y111_ext_088', 'y111_ext_089']
      },
      {
        pNum: 2, sNum: 5,
        en: "In fact, they are one of the few tribes that have retained most of their traditions. Up until recently, the only way for a Maasai boy to achieve warrior status was to single-handedly kill a lion with his spear.",
        zh: "事實上，他們是少數仍保留了大部分傳統的部落之一。直到最近以前，馬賽男孩取得戰士地位的唯一方式，就是用長矛單槍匹馬獵殺一頭獅子。",
        chunks: [
          { text: "In fact, they are one of the few tribes that have retained most of their traditions.", role: "事實強調（one of the + 複數名詞 + 複數動詞 have retained）", type: "c1" },
          { text: "Up until recently, the only way for a Maasai boy to achieve warrior status", role: "主詞（the way for sb to V 某人做某事的方式）", type: "c2" },
          { text: "was to single-handedly kill a lion with his spear.", role: "be 動詞 + 不定詞片語當主詞補語", type: "c3" }
        ],
        grammar: "<strong>one of the few tribes that have retained...</strong>：關係代名詞 that 的先行詞是複數名詞 tribes，因此關係子句動詞用複數 <strong>have retained</strong>。",
        vocabIds: ['y111_vr1_08', 'y111_vr1_10', 'y111_ext_090', 'y111_ext_091', 'y111_ext_092', 'y111_ext_093']
      },
      {
        pNum: 3, sNum: 6,
        en: "Maasai clothing varies with age, gender, and place. The most recognizable piece of clothing is the shúkà, a sheet of fabric worn wrapped around the body.",
        zh: "馬賽人的服飾會隨著年齡、性別和地區而有所不同。最具辨識度的服裝是「shúkà」，那是一塊包裹在身上的布料。",
        chunks: [
          { text: "Maasai clothing varies with age, gender, and place.", role: "第三段主題句（vary with 隨…而變化）", type: "c1" },
          { text: "The most recognizable piece of clothing is the shúkà,", role: "核心服飾名稱（第35題關鍵線索）", type: "c2" },
          { text: "a sheet of fabric worn wrapped around the body.", role: "同位語（過去分詞 worn + 補語 wrapped 說明穿戴方式）", type: "c3" }
        ],
        grammar: "<strong>worn wrapped around the body</strong>（= which is worn wrapped around the body）：過去分詞片語後位修飾 fabric，描述布料「被包裹在身上穿著」的狀態。",
        vocabIds: ['y111_vr1_11', 'y111_vr1_12', 'y111_ext_094', 'y111_ext_095', 'y111_ext_096']
      },
      {
        pNum: 3, sNum: 7,
        en: "Red is a popular color, and women generally opt for checked, striped, or patterned pieces of cloth. Young men wear black for several months after their circumcision, a ritual signifying their coming of age.",
        zh: "紅色是很受歡迎的顏色，而女性通常會選擇格紋、條紋或帶有圖案的布料。年輕男子在成年割禮儀式之後，則會穿上黑色衣物長達數個月。",
        chunks: [
          { text: "Red is a popular color, and women generally opt for checked, striped, or patterned pieces of cloth.", role: "女性服飾偏好（opt for 選擇，第37題線索）", type: "c1" },
          { text: "Young men wear black for several months after their circumcision,", role: "年輕男子成年禮後服飾（第37題干擾選項來源）", type: "c2" },
          { text: "a ritual signifying their coming of age.", role: "同位語（現在分詞片語 signifying... 修飾 ritual）", type: "c3" }
        ],
        grammar: "<strong>opt for + N</strong>：選擇、挑選；<strong>coming of age</strong>：成年、達到法定成年年齡。",
        vocabIds: ['y111_vr1_13', 'y111_vr1_14', 'y111_vr1_15', 'y111_ext_097']
      },
      {
        pNum: 3, sNum: 8,
        en: "A Maasai warrior is rarely seen without his spear and shield. In Blixen's words, 'their weapons and finery are as much a part of their being as are a stag's antlers' (a male deer's horns).",
        zh: "馬賽戰士幾乎不會在沒有攜帶長矛與盾牌的情況下露面。用白烈森的話來說：「他們的武器與華服就像雄鹿的鹿角一樣，是他們生命存在的一部分。」",
        chunks: [
          { text: "A Maasai warrior is rarely seen without his spear and shield.", role: "核心論點（雙重否定 rarely... without 表「幾乎總是帶著」）", type: "c1" },
          { text: "In Blixen's words, 'their weapons and finery are as much a part of their being", role: "引用佐證（as much + N + as 同級比較，第38題考點）", type: "c2" },
          { text: "as are a stag's antlers' (a male deer's horns).", role: "比較子句倒裝（as are a stag's antlers = as a stag's antlers are）", type: "c3" }
        ],
        grammar: "1. <strong>rarely... without...</strong>：幾乎沒有不…的時候（強調形影不離）。<br>2. <strong>as are a stag's antlers</strong>：在 as 引導的比較子句中，主詞較長時常將 be 動詞倒裝至主詞前方。",
        vocabIds: ['y111_ext_092', 'y111_vr1_10', 'y111_vr1_02', 'y111_ext_098', 'y111_ext_099']
      },
      {
        pNum: 4, sNum: 9,
        en: "Beadwork is an important part of Maasai culture. Beaded jewelry is made by women, and is famous for its complexity. Natural materials such as clay, shells, and ivory were used before trading with the Europeans in the 19th century.",
        zh: "珠飾工藝是馬賽文化的重要一環。串珠首飾由女性製作，並以其精巧繁複聞名。在 19 世紀與歐洲人進行貿易之前，他們使用的是黏土、貝殼和象牙等天然材料。",
        chunks: [
          { text: "Beadwork is an important part of Maasai culture.", role: "第四段主題句", type: "c1" },
          { text: "Beaded jewelry is made by women, and is famous for its complexity.", role: "製作者與工藝特色", type: "c2" },
          { text: "Natural materials such as clay, shells, and ivory were used before trading with the Europeans in the 19th century.", role: "歷史材料演變（19世紀前）", type: "c3" }
        ],
        grammar: "<strong>be famous for + N</strong>：以…而聞名；<strong>before + V-ing</strong>：在…之前。",
        vocabIds: ['y111_vr1_19', 'y111_vr1_20', 'y111_ext_100', 'y111_ext_101', 'y111_ext_102']
      },
      {
        pNum: 4, sNum: 10,
        en: "They were then replaced by colorful glass beads, allowing for more detailed beadwork and color patterns. Multicolored beadwork is popular among both men and women.",
        zh: "這些天然材料隨後被色彩繽紛的玻璃珠取代，使得珠飾工藝與色彩圖案能夠更加精細。多彩的珠飾在男性與女性之間都十分受歡迎。",
        chunks: [
          { text: "They were then replaced by colorful glass beads,", role: "材料轉變（第37題正解依據）", type: "c1" },
          { text: "allowing for more detailed beadwork and color patterns.", role: "現在分詞片語表結果（allow for 使得…成為可能）", type: "c2" },
          { text: "Multicolored beadwork is popular among both men and women.", role: "普及對象（男女皆喜愛）", type: "c3" }
        ],
        grammar: "<strong>allow for + N</strong>：考慮到、使…成為可能；逗號後的 <strong>allowing for...</strong> 為分詞構句表自然產生的結果。",
        vocabIds: ['y111_ext_103', 'y111_ext_104', 'y111_ext_100']
      },
      {
        pNum: 4, sNum: 11,
        en: "Each color holds a special meaning: White stands for peace, green for land and production, while red — the most favored color among the Maasai — is the symbol of unity and bravery.",
        zh: "每種顏色都蘊含著特殊意義：白色代表和平，綠色代表土地與物產，而馬賽人最鍾愛的紅色，則是團結與勇敢的象徵。",
        chunks: [
          { text: "Each color holds a special meaning:", role: "總說（冒號引出具體色彩象徵）", type: "c1" },
          { text: "White stands for peace, green [stands] for land and production,", role: "並列象徵 1 & 2（第二句省略動詞 stands）", type: "c2" },
          { text: "while red — the most favored color among the Maasai — is the symbol of unity and bravery.", role: "對比強調 while + 插入語同位語 + 核心象徵", type: "c3" }
        ],
        grammar: "<strong>stand for + N</strong>：代表、象徵；第二子句 <code>green [stands] for...</code> 省略了與前句相同的動詞 stands，使句型更精煉。",
        vocabIds: ['y111_vr1_21', 'y111_ext_105']
      }
    ],
    discourseAnalysis: {
      overallStructure: "<strong>「族群印象導入（第一段） → 地理分布與傳統堅守（第二段） → 服飾與武器文化（第三段） → 珠飾工藝與色彩象徵（第四段）」</strong>的典型文化介紹類（Cultural Profile）四段式說明文。由整體視覺印象切入，依序聚焦「生活方式 → 穿著裝備 → 工藝細節」，層次分明。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段：視覺意象導入 ＋ 名家引言定調（Hook & Thesis）",
          internalLogic: "先以草原上「紅毯袍、彩繪盾牌」的鮮明畫面勾勒馬賽人形象 → 引用《遠離非洲》作者凱倫・白烈森的評論，點出其外在風格源自民族內在與歷史的核心主旨。"
        },
        {
          paraTitle: "第二段：地理與半游牧生活 ＋ 傳統的堅守（Lifestyle & Traditions）",
          internalLogic: "說明肯亞與坦尚尼亞北部的半游牧飲食 → 用 <code>Over the years</code> 與 <code>In fact</code> 強調他們抗拒現代化同化、完整保留傳統（如獵殺獅子取得戰士資格）。"
        },
        {
          paraTitle: "第三段：服飾分類（年齡、性別）＋ 戰士武器一體性（Clothing & Weapons）",
          internalLogic: "<strong>【主題句】</strong><code>Maasai clothing varies with age, gender, and place.</code> → 依序介紹通用布袍 <code>shúkà</code>、女性花布、年輕男子成年禮黑衣 → 最後聚焦戰士不離身的長矛與盾牌，並再次引用白烈森「武器如雄鹿鹿角」的比喻強化論點。"
        },
        {
          paraTitle: "第四段：珠飾工藝的歷史演變 ＋ 色彩文化密碼（Beadwork & Symbolism）",
          internalLogic: "<strong>【主題句】</strong><code>Beadwork is an important part of Maasai culture.</code> → 先依時間軸說明材料演進（19世紀前天然材料 → 貿易後改用彩色玻璃珠）→ 最後用冒號列舉白、綠、紅三色的文化象徵意義收束全文。"
        }
      ]
    }
  },
  {
    id: 'p_reading2',
    sectionId: 'sec07_reading2',
    isReadingComp: true,
    title: '五、閱讀測驗（第 39 至 42 題）：工地安全帽（Hard Hat）的發明與演進',
    fullPassageAudio: "A hard hat is a helmet used mostly at worksites to protect the head from injuries due to falling objects. Since its introduction in the early 20th century, the headgear has saved countless lives and is considered the number one safety tool for construction workers. The hard hat was invented in 1919 by Edward W. Bullard, who had just returned from World War I. Before the war, workers used to smear their hats with coal tar for protection of their head. Bullard, having witnessed the life-saving power of the metal helmet in the War, decided to produce a head protection device that was affordable for every worker and lightweight enough to be worn all day long. The Hard Boiled Hat was thus born, using steamed canvas and leather, covered with black paint, and featuring a suspension system to reduce impact. Soon, hard hats became widely used. The headgear was later made mandatory at construction sites in major construction projects, such as the Hoover Dam in 1931 and the Golden Gate Bridge in 1933. Over the past century, hard hats have advanced considerably, evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic. Recently, new models have been introduced and accessories added to meet the needs of laborers working on various job sites. For instance, a ventilated hard hat was developed to keep wearers cooler, and see-through face shields were attached to better see the hazards lurking above. Today, attachments include radios, sensors, cameras, and a lot more. A common color code has also been developed for recognizing people and their roles on site. Yellow is used for general laborers and contractors, white (or sometimes black) for supervisors and managers, and green for inspectors and new workers. New products continue to expand the market. Global sales of hard hats totaled USD 2.1 billion in 2016, and are expected to reach USD 3.19 billion in 2025.",
    paragraphs: [
      {
        num: 1,
        text: `A hard hat is a helmet used mostly at worksites to protect the head from injuries due to falling objects. Since its introduction in the early 20th century, the headgear has saved countless lives and is considered the number one safety tool for construction workers.`
      },
      {
        num: 2,
        text: `The hard hat was invented in 1919 by Edward W. Bullard, who had just returned from World War I. Before the war, workers used to smear their hats with coal tar for protection of their head. Bullard, having witnessed the life-saving power of the metal helmet in the War, decided to produce a head protection device that was affordable for every worker and lightweight enough to be worn all day long. The Hard Boiled Hat was thus born, using steamed canvas and leather, covered with black paint, and featuring a suspension system to reduce impact. Soon, hard hats became widely used. The headgear was later made mandatory at construction sites in major construction projects, such as the Hoover Dam in 1931 and the Golden Gate Bridge in 1933.`
      },
      {
        num: 3,
        text: `Over the past century, hard hats have advanced considerably, evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic. Recently, new models have been introduced and accessories added to meet the needs of laborers working on various job sites. For instance, a ventilated hard hat was developed to keep wearers cooler, and see-through face shields were attached to better see the hazards lurking above. Today, attachments include radios, sensors, cameras, and a lot more. A common color code has also been developed for recognizing people and their roles on site. Yellow is used for general laborers and contractors, white (or sometimes black) for supervisors and managers, and green for inspectors and new workers.`
      },
      {
        num: 4,
        text: `New products continue to expand the market. Global sales of hard hats totaled USD 2.1 billion in 2016, and are expected to reach USD 3.19 billion in 2025.`
      }
    ],
    questions: [
      {
        num: 39, answer: 'D', answerText: '(D)',
        stem: "Which of the following aspects about hard hats is NOT discussed in the passage?",
        stemZh: "關於安全帽的下列哪一面向，文章中並未討論？",
        options: [
          { key: 'A', text: 'Their functions.', zh: '安全帽的功能（第一段：保護頭部免受掉落物傷害；第三段：通風降溫、區分人員職責）。' },
          { key: 'B', text: 'Their appearances.', zh: '安全帽的外觀（第二段：塗黑漆；第三段：透明面罩、黃／白／黑／綠等顏色編碼）。' },
          { key: 'C', text: 'Their materials.', zh: '安全帽的材質（第二、三段：帆布與皮革、鋁、玻璃纖維、熱塑性塑膠）。' },
          { key: 'D', text: 'Their limitations.', zh: '安全帽的侷限性／缺點（全文並未討論安全帽的限制或缺陷）。' }
        ],
        explanation: "<strong>【全文主旨與細節排除】</strong><br>• (A) 功能：保護頭部免遭落物砸傷、區分工地人員角色等。<br>• (B) 外觀：黑漆塗層、透明面罩、黃／白／綠等顏色規範。<br>• (C) 材質：蒸氣帆布與皮革、鋁、玻璃纖維、熱塑性塑膠。<br>• <strong>(D) 侷限性（limitations）</strong>：文章全程介紹安全帽的起源、材質演進、配件與市場成長，並未提及其缺點或使用限制，故選 <strong>(D)</strong>。"
      },
      {
        num: 40, answer: 'A', answerText: '(A)',
        stem: "In what order did the following protective hats appear?<br><span style='font-weight:500; font-size:0.95rem;'>a. fiberglass hats &nbsp;&nbsp; b. hats with see-through shields &nbsp;&nbsp; c. hats with canvas and leather &nbsp;&nbsp; d. hats with tar over them</span>",
        stemZh: "下列防護帽出現的先後順序為何？（a. 玻璃纖維帽、b. 附透明面罩帽、c. 帆布與皮革帽、d. 塗有焦油的帽子）",
        options: [
          { key: 'A', text: 'd → c → a → b', zh: '塗焦油帽（一戰前）→ 帆布皮革帽（1919年）→ 玻璃纖維帽（近百年演進）→ 透明面罩帽（近期新款）' },
          { key: 'B', text: 'c → d → b → a', zh: '順序錯誤' },
          { key: 'C', text: 'c → b → a → d', zh: '順序錯誤' },
          { key: 'D', text: 'd → c → b → a', zh: '順序錯誤（玻璃纖維早於近期透明面罩款式）' }
        ],
        explanation: "<strong>【時間軸排序定位：第二段與第三段】</strong><br>1. <strong>d. 塗煤焦油的帽子</strong>：第二段提到 <code>Before the war [WWI], workers used to smear their hats with coal tar</code>（一戰前）。<br>2. <strong>c. 帆布與皮革安全帽</strong>：第二段提到 <code>invented in 1919... using steamed canvas and leather</code>（1919年）。<br>3. <strong>a. 玻璃纖維安全帽</strong>：第三段首句提到 <code>Over the past century... evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic</code>（過去一世紀的材質演進）。<br>4. <strong>b. 附有透明面罩的安全帽</strong>：第三段第二句提到 <code>Recently, new models have been introduced... see-through face shields were attached</code>（近期新款）。<br>正確順序為 <strong>d → c → a → b</strong>，故選 <strong>(A)</strong>。"
      },
      {
        num: 41, answer: 'B', answerText: '(B)',
        stem: "According to the passage, which of the following statements is true about the hard hat?",
        stemZh: "根據文章，關於安全帽的下列哪一項敘述是正確的？",
        options: [
          { key: 'A', text: 'Global sales have doubled every ten years.', zh: '全球銷售額每十年翻倍一次。' },
          { key: 'B', text: "The inspiration came from the inventor's wartime experience.", zh: '其發明靈感來自發明者的戰時經歷。' },
          { key: 'C', text: 'It was standard equipment for construction workers in the 1920s.', zh: '它在 1920 年代就已是建築工人的標準配備。' },
          { key: 'D', text: 'Different colors are used in different industries to signal the roles of people on site.', zh: '不同產業使用不同顏色來標示現場人員的角色。' }
        ],
        explanation: "<strong>【細節判斷：第二段至第四段】</strong><br>• <strong>(B) 正確</strong>：第二段指出發明人 Edward W. Bullard 剛從一次世界大戰歸來，親眼見證金屬頭盔的救命威力（<code>having witnessed the life-saving power of the metal helmet in the War</code>），進而研發出工地安全帽。<br>• (A) 錯誤：2016 年為 21 億美元，預估 2025 年達 31.9 億美元，並未翻倍（doubled）。<br>• (C) 錯誤：直到 1931 年胡佛水壩、1933 年金門大橋等大型工程才列為強制規定（mandatory），非 1920 年代。<br>• (D) 錯誤：顏色編碼是用在「同一工地（on site）」區分勞工、主管、檢查員等不同職務，而非不同產業。"
      },
      {
        num: 42, answer: 'B', answerText: '(B)',
        stem: "Which of the following words are used in the passage to refer to the hard hat?<br><span style='font-weight:500; font-size:0.95rem;'>a. tool &nbsp;&nbsp; b. code &nbsp;&nbsp; c. device &nbsp;&nbsp; d. helmet &nbsp;&nbsp; e. accessory &nbsp;&nbsp; f. headgear</span>",
        stemZh: "文章中使用了下列哪些詞彙來指稱安全帽？（a. 工具、b. 編碼、c. 裝置、d. 頭盔、e. 配件、f. 頭部護具）",
        options: [
          { key: 'A', text: 'a, b, d, e', zh: '包含誤選項 b (顏色編碼) 與 e (外加配件)' },
          { key: 'B', text: 'a, c, d, f', zh: '正確：tool（工具）、device（裝置）、helmet（頭盔）、headgear（頭部護具）' },
          { key: 'C', text: 'c, d, e, f', zh: '包含誤選項 e (外加配件)' },
          { key: 'D', text: 'a, d, e, f', zh: '包含誤選項 e (外加配件)' }
        ],
        explanation: "<strong>【同義代換詞（Lexical Cohesion）追蹤】</strong><br>• <strong>d. helmet</strong>：第一段第1句 <code>A hard hat is a helmet...</code><br>• <strong>f. headgear</strong>：第一段第2句 <code>the headgear has saved countless lives</code><br>• <strong>a. tool</strong>：第一段第2句 <code>the number one safety tool</code><br>• <strong>c. device</strong>：第二段第3句 <code>a head protection device</code><br>• 至於 <strong>b. code</strong> 指顏色編碼（color code），<strong>e. accessory</strong> 指無線電、感測器、相機等外加配件，皆非指稱安全帽本身，故選 <strong>(B)</strong>。"
      }
    ],
    sentences: [
      {
        pNum: 1, sNum: 1,
        en: "A hard hat is a helmet used mostly at worksites to protect the head from injuries due to falling objects.",
        zh: "安全帽是一種主要在工地使用的頭盔，用來保護頭部免於受到掉落物造成的傷害。",
        chunks: [
          { text: "A hard hat is a helmet", role: "主幹定義句（第42題 d. helmet 線索）", type: "c1" },
          { text: "used mostly at worksites", role: "過去分詞片語後位修飾 helmet", type: "c2" },
          { text: "to protect the head from injuries due to falling objects.", role: "目的不定詞片語（protect A from B 保護 A 免於 B；due to 因為）", type: "c3" }
        ],
        grammar: "1. <strong>used mostly at worksites</strong>（= which is used...）：過去分詞片語修飾先行詞 a helmet。<br>2. <strong>protect + 受詞 + from + N/V-ing</strong>：保護…免受…傷害。",
        vocabIds: ['y111_vr2_01', 'y111_ext_106', 'y111_ext_107']
      },
      {
        pNum: 1, sNum: 2,
        en: "Since its introduction in the early 20th century, the headgear has saved countless lives and is considered the number one safety tool for construction workers.",
        zh: "自 20 世紀初問世以來，這款頭部護具已拯救了無數性命，並被視為建築工人的頭號安全工具。",
        chunks: [
          { text: "Since its introduction in the early 20th century,", role: "完成式時間副詞片語", type: "c2" },
          { text: "the headgear has saved countless lives", role: "現在完成式動詞 1（第42題 f. headgear）", type: "c1" },
          { text: "and is considered the number one safety tool for construction workers.", role: "被動動詞 2（第42題 a. tool）", type: "c3" }
        ],
        grammar: "<strong>be considered + (to be) + N/adj.</strong>：被視為…（主動為 consider O + N/adj.）。",
        vocabIds: ['y111_ext_108']
      },
      {
        pNum: 2, sNum: 3,
        en: "The hard hat was invented in 1919 by Edward W. Bullard, who had just returned from World War I. Before the war, workers used to smear their hats with coal tar for protection of their head.",
        zh: "安全帽是由愛德華・W・布拉德（Edward W. Bullard）於 1919 年發明的，當時他剛從第一次世界大戰歸來。在戰前，工人們過去常在帽子上塗抹煤焦油來保護頭部。",
        chunks: [
          { text: "The hard hat was invented in 1919 by Edward W. Bullard,", role: "被動主幹（發明時間與人物）", type: "c1" },
          { text: "who had just returned from World War I.", role: "非限定關係子句（過去完成式 had returned 表「在發明之前剛歸來」）", type: "c2" },
          { text: "Before the war, workers used to smear their hats with coal tar for protection of their head.", role: "戰前背景（used to 過去習慣；第40題 d 項來源）", type: "c3" }
        ],
        grammar: "1. <strong>had just returned</strong> 使用過去完成式，強調「從戰場返國」發生在「1919年發明安全帽」之前。<br>2. <strong>smear A with B</strong>：在 A 上塗抹 B。",
        vocabIds: ['y111_ext_109', 'y111_ext_110']
      },
      {
        pNum: 2, sNum: 4,
        en: "Bullard, having witnessed the life-saving power of the metal helmet in the War, decided to produce a head protection device that was affordable for every worker and lightweight enough to be worn all day long.",
        zh: "布拉德在戰爭中親眼見證了金屬頭盔的救命威力後，決定製造出一種每位工人都負擔得起、且輕便到足以整天配戴的頭部防護裝置。",
        chunks: [
          { text: "Bullard, having witnessed the life-saving power of the metal helmet in the War,", role: "完成式分詞片語作插入語（強調先親眼見證，第41題考點）", type: "c2" },
          { text: "decided to produce a head protection device", role: "核心主幹（第42題 c. device）", type: "c1" },
          { text: "that was affordable for every worker and lightweight enough to be worn all day long.", role: "關係子句（adj. + enough to be p.p. 夠輕盈而能被整天配戴）", type: "c3" }
        ],
        grammar: "1. <strong>having witnessed...</strong> 為完成式分詞片語（= after he had witnessed...），強調動作發生在主要動詞 decided 之前。<br>2. <strong>lightweight enough to be worn</strong>：被動不定詞 to be worn 配合主詞 device（裝置是被戴著的）。",
        vocabIds: ['y111_vr2_05', 'y111_ext_111', 'y111_ext_112', 'y111_vr2_01', 'y111_ext_110', 'y111_ext_113']
      },
      {
        pNum: 2, sNum: 5,
        en: "The Hard Boiled Hat was thus born, using steamed canvas and leather, covered with black paint, and featuring a suspension system to reduce impact.",
        zh: "「硬煮帽（Hard Boiled Hat）」便由此誕生，它採用蒸氣處理過的帆布與皮革製成，外層塗上黑漆，並配有減震懸吊系統以降低衝擊力。",
        chunks: [
          { text: "The Hard Boiled Hat was thus born,", role: "主幹（第40題 c 項來源）", type: "c1" },
          { text: "using steamed canvas and leather, covered with black paint,", role: "分詞片語 1（主動使用材質）＋ 分詞片語 2（被動塗上黑漆）", type: "c2" },
          { text: "and featuring a suspension system to reduce impact.", role: "分詞片語 3（主動具備減震系統，feature 以…為特色）", type: "c3" }
        ],
        grammar: "句尾三個平行結構巧妙依主動／被動切換分詞：<strong>using</strong>（主動使用）、<strong>covered</strong>（被動覆蓋）、<strong>featuring</strong>（主動具有）。",
        vocabIds: ['y111_vr2_06', 'y111_vr2_07', 'y111_ext_114', 'y111_ext_115', 'y111_ext_116', 'y111_ext_117']
      },
      {
        pNum: 2, sNum: 6,
        en: "Soon, hard hats became widely used. The headgear was later made mandatory at construction sites in major construction projects, such as the Hoover Dam in 1931 and the Golden Gate Bridge in 1933.",
        zh: "很快地，安全帽便獲得廣泛使用。這款護具後來在重大建築工程的工地被列為強制配備，例如 1931 年的胡佛水壩與 1933 年的金門大橋。",
        chunks: [
          { text: "Soon, hard hats became widely used.", role: "普及過渡句", type: "c1" },
          { text: "The headgear was later made mandatory at construction sites", role: "被動句（make O + adj. 的被動式：be made mandatory）", type: "c2" },
          { text: "in major construction projects, such as the Hoover Dam in 1931 and the Golden Gate Bridge in 1933.", role: "重大工程實例舉證（第41題 C 選項辨析）", type: "c3" }
        ],
        grammar: "<strong>make + 受詞 + 形容詞（受詞補語）</strong> 改為被動語態時，受詞補語 mandatory 緊接在 made 之後：<code>was made mandatory</code>。",
        vocabIds: ['y111_ext_108', 'y111_ext_118']
      },
      {
        pNum: 3, sNum: 7,
        en: "Over the past century, hard hats have advanced considerably, evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic.",
        zh: "在過去一世紀以來，安全帽已大幅演進，從最初的帆布與皮革，一路進化到鋁、玻璃纖維，最終發展為熱塑性塑膠。",
        chunks: [
          { text: "Over the past century, hard hats have advanced considerably,", role: "第三段主題句（現在完成式表一世紀以來的演變）", type: "c1" },
          { text: "evolving from canvas and leather to aluminum, fiberglass,", role: "分詞片語說明材質演進軌跡（第40題 a 項來源）", type: "c2" },
          { text: "and, eventually, to thermoplastic.", role: "最終材質階段", type: "c3" }
        ],
        grammar: "<strong>evolve from A to B</strong>：從 A 逐步演變成 B。",
        vocabIds: ['y111_vr2_09', 'y111_ext_119', 'y111_ext_120', 'y111_vr2_06', 'y111_ext_115', 'y111_ext_121', 'y111_ext_122']
      },
      {
        pNum: 3, sNum: 8,
        en: "Recently, new models have been introduced and accessories added to meet the needs of laborers working on various job sites.",
        zh: "近年來，新型號不斷推出並加裝了各種配件，以滿足在不同工地作業的勞工需求。",
        chunks: [
          { text: "Recently, new models have been introduced and accessories [have been] added", role: "現在完成被動式並列（第二子句省略 have been）", type: "c1" },
          { text: "to meet the needs of laborers", role: "目的不定詞片語（meet the needs of 滿足…的需求）", type: "c2" },
          { text: "working on various job sites.", role: "現在分詞片語後位修飾 laborers", type: "c3" }
        ],
        grammar: "<strong>accessories [have been] added</strong>：並列被動結構中，為避免重複而省略相同的助動詞 have been。",
        vocabIds: ['y111_vr2_11', 'y111_ext_123']
      },
      {
        pNum: 3, sNum: 9,
        en: "For instance, a ventilated hard hat was developed to keep wearers cooler, and see-through face shields were attached to better see the hazards lurking above. Today, attachments include radios, sensors, cameras, and a lot more.",
        zh: "例如，人們研發了通風安全帽讓配戴者更涼爽，並加裝了透明面罩以便更清楚看見潛伏在頭頂上方的危險。如今，外加配件更包括無線電、感測器、攝影機等眾多設備。",
        chunks: [
          { text: "For instance, a ventilated hard hat was developed to keep wearers cooler,", role: "實例 1（通風安全帽；keep + O + 比較級 adj.）", type: "c1" },
          { text: "and see-through face shields were attached to better see the hazards lurking above.", role: "實例 2（透明面罩，第40題 b 項；lurking above 後位修飾 hazards）", type: "c2" },
          { text: "Today, attachments include radios, sensors, cameras, and a lot more.", role: "現代科技配件列舉", type: "c3" }
        ],
        grammar: "<strong>the hazards lurking above</strong>（= the hazards that are lurking above）：現在分詞片語後位修飾 hazards。",
        vocabIds: ['y111_vr2_13', 'y111_ext_124', 'y111_ext_125', 'y111_ext_126', 'y111_ext_127']
      },
      {
        pNum: 3, sNum: 10,
        en: "A common color code has also been developed for recognizing people and their roles on site. Yellow is used for general laborers and contractors, white (or sometimes black) for supervisors and managers, and green for inspectors and new workers.",
        zh: "工地也發展出一套通用的顏色編碼，用來辨識現場人員及其職務角色。黃色用於一般勞工與承包商，白色（有時為黑色）用於主管與經理，而綠色則用於檢查員與新進人員。",
        chunks: [
          { text: "A common color code has also been developed for recognizing people and their roles on site.", role: "顏色編碼制度總說（第41題 D 選項辨析）", type: "c1" },
          { text: "Yellow is used for general laborers and contractors,", role: "分類 1（黃色）", type: "c2" },
          { text: "white (or sometimes black) [is used] for supervisors and managers, and green [is used] for inspectors and new workers.", role: "分類 2 & 3（後方兩子句皆省略 is used）", type: "c3" }
        ],
        grammar: "<strong>Yellow is used for A, white [is used] for B, and green [is used] for C.</strong>：英文列舉分類時，後方相同動詞片語常省略以保持句子簡潔。",
        vocabIds: ['y111_vr2_15', 'y111_vr2_16', 'y111_vr2_17', 'y111_ext_128', 'y111_ext_129', 'y111_ext_130']
      },
      {
        pNum: 4, sNum: 11,
        en: "New products continue to expand the market. Global sales of hard hats totaled USD 2.1 billion in 2016, and are expected to reach USD 3.19 billion in 2025.",
        zh: "新產品持續擴大市場規模。2016 年全球安全帽銷售額總計達 21 億美元，並預計在 2025 年達到 31.9 億美元。",
        chunks: [
          { text: "New products continue to expand the market.", role: "第四段主題句（市場持續擴張）", type: "c1" },
          { text: "Global sales of hard hats totaled USD 2.1 billion in 2016,", role: "過去數據（total 總計達）", type: "c2" },
          { text: "and are expected to reach USD 3.19 billion in 2025.", role: "未來預估數據（be expected to V 預計將達到）", type: "c3" }
        ],
        grammar: "<strong>be expected to + V</strong>：預計將…；主詞 Global sales 為複數，故用 are expected。",
        vocabIds: ['y111_ext_131', 'y111_ext_132', 'y111_ext_133']
      }
    ],
    discourseAnalysis: {
      overallStructure: "<strong>「定義與核心功能（第一段） → 起源與早期推廣（第二段） → 材質、配件與顏色制度演進（第三段） → 全球市場規模展望（第四段）」</strong>的典型「事物發展史（Product Evolution）」說明文。第 40 題的時間軸排序與第 42 題的同義詞替換，正是閱讀這類文章的兩大核心能力。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段：定義與核心功能（Definition & Primary Function）",
          internalLogic: "開門見山定義 <code>hard hat</code>（安全帽），並運用多個同義指稱詞（<code>helmet</code>、<code>headgear</code>、<code>safety tool</code>）點出其拯救無數性命的核心價值。"
        },
        {
          paraTitle: "第二段：歷史起源與強制化進程（1919 Origin & Mandatory Adoption）",
          internalLogic: "<strong>【對比演進】</strong>先寫一戰前工人塗煤焦油（<code>coal tar</code>）的土法 → 1919 年退伍軍人 Bullard 受金屬軍盔啟發，打造出帆布皮革製的 <code>Hard Boiled Hat</code> → 1931、1933 年重大工程正式列為強制配備（<code>mandatory</code>）。"
        },
        {
          paraTitle: "第三段：近百年三大維度升級（Materials, Accessories & Color Code）",
          internalLogic: "<strong>【主題句】</strong><code>Over the past century, hard hats have advanced considerably...</code> → 依序從<strong>材質升級</strong>（帆布皮革 → 鋁 → 玻璃纖維 → 熱塑性塑膠）、<strong>功能配件</strong>（通風孔、透明面罩、無線電與感測器），一路介紹到<strong>工地顏色管理制度</strong>（黃、白／黑、綠）。"
        },
        {
          paraTitle: "第四段：商業市場數據收尾（Market Growth）",
          internalLogic: "以 2016 年（21億美元）與 2025 年預估（31.9億美元）的具體銷售數字，印證安全帽產業隨著新產品研發而持續成長。"
        }
      ]
    }
  },
  {
    id: 'p_reading3',
    sectionId: 'sec08_reading3',
    isReadingComp: true,
    title: '五、閱讀測驗（第 43 至 46 題）：斑馬魚（Zebrafish）的器官與視網膜再生奧秘',
    fullPassageAudio: "Zebrafish, named for their characteristic stripes, have been a popular test subject for researchers. Only a few centimeters in length, the fish breed easily in captivity, grow quickly, and their transparent body makes it easy to study their organs. Above all, they possess some amazing self-healing power. When part of their heart is removed, they can grow it back in a matter of weeks. When blinded, they can quickly regain the ability to see. Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes. Moreover, 84 percent of human genes associated with disease find a counterpart in zebrafish. Scientists thus hope that understanding the self-healing mystery of the fish may one day allow humans to regenerate such organs as eyes, hearts, and spines. Researchers at Vanderbilt University are particularly interested in zebrafish retina regeneration. They have learned that damage of retina can cause blindness in zebrafish, yet it only takes about three to four weeks before vision is restored. The structure and cell types of zebrafish retinas are almost identical to those of humans. If the process can be replicated in humans, it may give rise to new treatments for blindness caused by retinal damage. In order to know exactly how zebrafish retina is regenerated, the team looked at the neurotransmitter gamma-aminobutyric acid (GABA), a chemical messenger in the brain that reduces the activity of neurons. They found that lowering GABA levels in zebrafish can trigger retina regeneration, while a high level of GABA concentration will suppress the regeneration process. This suggested that GABA plays an important role in the fish's ability to regain their sight. The team is beginning to test the GABA theory on mice. If that works, human trials will be next on the agenda. If the research proves successful in humans, some of the nearly 40 million blind people worldwide may one day have a tiny, striped fish to thank.",
    paragraphs: [
      {
        num: 1,
        text: `Zebrafish, named for their characteristic stripes, have been a popular test subject for researchers. Only a few centimeters in length, the fish breed easily in captivity, grow quickly, and their transparent body makes it easy to study their organs. Above all, they possess some amazing "self-healing" power. When part of their heart is removed, they can grow it back in a matter of weeks. When blinded, they can quickly regain the ability to see.`
      },
      {
        num: 2,
        text: `Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes. Moreover, 84 percent of human genes associated with disease find a counterpart in zebrafish. Scientists thus hope that understanding the self-healing mystery of the fish may one day allow humans to regenerate such organs as eyes, hearts, and spines.`
      },
      {
        num: 3,
        text: `Researchers at Vanderbilt University are particularly interested in zebrafish retina regeneration. They have learned that damage of retina can cause blindness in zebrafish, yet it only takes about three to four weeks before vision is restored. The structure and cell types of zebrafish retinas are almost identical to those of humans. If the process can be replicated in humans, it may give rise to new treatments for blindness caused by retinal damage.`
      },
      {
        num: 4,
        text: `In order to know exactly how zebrafish retina is regenerated, the team looked at the neurotransmitter gamma-aminobutyric acid (GABA), a chemical messenger in the brain that reduces the activity of neurons. They found that lowering GABA levels in zebrafish can trigger retina regeneration, while a high level of GABA concentration will suppress the regeneration process. This suggested that GABA plays an important role in the fish's ability to regain their sight.`
      },
      {
        num: 5,
        text: `The team is beginning to test the GABA theory on mice. If that works, human trials will be next on the agenda. If the research proves successful in humans, some of the nearly 40 million blind people worldwide may one day have a tiny, striped fish to thank.`
      }
    ],
    questions: [
      {
        num: 43, answer: 'D', answerText: '(D)',
        stem: "What can we learn about zebrafish from the passage?",
        stemZh: "從文章中我們可以得知關於斑馬魚的哪一項訊息？",
        options: [
          { key: 'A', text: 'How they should be studied in labs.', zh: '牠們應該如何在實驗室中被飼養與研究（文章僅提及體型小、透明易觀察，未說明實驗操作步驟）。' },
          { key: 'B', text: 'Where they derive their regenerative ability.', zh: '牠們的再生能力是從哪裡演化而來的（文章說明「如何觸發」再生，未說明演化起源）。' },
          { key: 'C', text: "Why they share humans' genetic code.", zh: '為何牠們與人類共享基因密碼（文章僅陳述共享 70% 基因的事實，未解釋原因）。' },
          { key: 'D', text: 'What they may offer in medical advancements.', zh: '牠們在醫療進展上可能帶來的貢獻（有機會幫助人類再生器官與治療視網膜損傷導致的失明）。' }
        ],
        explanation: "<strong>【主旨歸納：第二段、第三段與第五段】</strong>文章核心聚焦於科學家如何藉由研究斑馬魚的自癒與視網膜再生機制，未來有望研發出治療人類器官損傷與失明的新療法（<code>allow humans to regenerate such organs...</code>、<code>give rise to new treatments for blindness</code>），故選 <strong>(D)</strong>。"
      },
      {
        num: 44, answer: 'C', answerText: '(C)',
        stem: "Which of the following statements is true regarding GABA in zebrafish?",
        stemZh: "關於斑馬魚體內的 GABA（γ-胺基丁酸），下列哪一項敘述是正確的？",
        options: [
          { key: 'A', text: 'Increasing GABA level facilitates neuron activities.', zh: '提高 GABA 濃度會促進神經元活性（與原文 reduces the activity of neurons 相反）。' },
          { key: 'B', text: 'There is a high level of GABA in the brain of zebrafish.', zh: '斑馬魚大腦中含有高濃度的 GABA（原文未提及其先天濃度高低，而是比較高低濃度的不同作用）。' },
          { key: 'C', text: 'Lowering GABA levels in the brain can stimulate retina regrowth.', zh: '降低大腦中的 GABA 濃度能刺激視網膜重新生長。' },
          { key: 'D', text: 'GABA contains chemical elements that trigger the growth of neurons.', zh: 'GABA 含有能觸發神經元生長的化學元素（原文無此敘述）。' }
        ],
        explanation: "<strong>【細節定位：第四段】</strong>第四段第二句明確指出 <code>lowering GABA levels in zebrafish can trigger retina regeneration</code>（降低斑馬魚體內的 GABA 濃度可以觸發視網膜再生），<code>stimulate retina regrowth</code> 正是 <code>trigger retina regeneration</code> 的同義替換，故選 <strong>(C)</strong>。"
      },
      {
        num: 45, answer: 'A', answerText: '(A)',
        stem: 'Which of the following is closest in meaning to "replicated" in the third paragraph?',
        stemZh: "第三段中的「replicated」一詞與下列哪個選項的意思最接近？",
        options: [
          { key: 'A', text: 'Reproduced.', zh: '複製、重現（正確同義字）。' },
          { key: 'B', text: 'Reassembled.', zh: '重新組裝。' },
          { key: 'C', text: 'Recycled.', zh: '回收再利用。' },
          { key: 'D', text: 'Restored.', zh: '恢復、修復。' }
        ],
        explanation: "<strong>【字義推論：第三段末句】</strong>上下文為：斑馬魚視網膜受損後只需三到四週就能再生，且其結構與細胞類型幾乎與人類相同，「如果這個再生過程能在人類身上<strong>重現／複製（replicated）</strong>，就可能帶來治療失明的新療法」。<code>replicate</code> 意為「複製、重現」，與 <strong>(A) Reproduced</strong> 意義最接近。"
      },
      {
        num: 46, answer: 'D', answerText: '(D)',
        stem: "According to the passage, which of the following is an opinion, but NOT a fact?",
        stemZh: "根據文章，下列哪一項屬於「觀點／推測（opinion）」，而非「客觀事實（fact）」？",
        options: [
          { key: 'A', text: 'Humans and zebrafish have 70 percent of genes in common.', zh: '人類與斑馬魚有 70% 的相同基因（第二段明確的研究統計事實）。' },
          { key: 'B', text: 'Zebrafish can quickly recover vision after damage to the retina.', zh: '斑馬魚在視網膜受損後能快速恢復視力（第三段已證實的觀察事實）。' },
          { key: 'C', text: 'Scientists are testing if the GABA theory works on mice as it does on zebrafish.', zh: '科學家正開始在老鼠身上測試 GABA 理論是否有效（第五段首句陳述的進行中事實）。' },
          { key: 'D', text: 'Understanding regeneration in zebrafish may allow humans to regrow their organs.', zh: '了解斑馬魚的再生機制「或許有朝一日能讓」人類重新長出器官（科學家的期許與推測，尚未成真）。' }
        ],
        explanation: "<strong>【事實與觀點辨析（Fact vs. Opinion）】</strong>第二段末句寫道 <code>Scientists thus hope that understanding the self-healing mystery of the fish may one day allow humans to regenerate such organs...</code>，句中使用了 <strong>hope（希望）</strong> 與 <strong>may one day（有朝一日或許會）</strong>，顯示這是科學家對未來的期許與推測（opinion），而非已經發生的客觀事實（fact），故選 <strong>(D)</strong>。"
      }
    ],
    sentences: [
      {
        pNum: 1, sNum: 1,
        en: "Zebrafish, named for their characteristic stripes, have been a popular test subject for researchers.",
        zh: "斑馬魚因其特有的條紋而得名，一直以來都是研究人員喜愛的實驗對象。",
        chunks: [
          { text: "Zebrafish,", role: "主詞", type: "c1" },
          { text: "named for their characteristic stripes,", role: "過去分詞片語作插入語（be named for 以…命名）", type: "c2" },
          { text: "have been a popular test subject for researchers.", role: "現在完成式主幹（have been + N）", type: "c3" }
        ],
        grammar: "<strong>be named for / after + N</strong>：以…命名（此處省略 which are，以過去分詞 named 作非限定修飾）。",
        vocabIds: ['y111_vr3_01', 'y111_ext_134', 'y111_ext_135']
      },
      {
        pNum: 1, sNum: 2,
        en: "Only a few centimeters in length, the fish breed easily in captivity, grow quickly, and their transparent body makes it easy to study their organs.",
        zh: "這種魚身長僅有幾公分，在人工圈養環境下容易繁殖、生長迅速，且牠們透明的身體讓研究人員很容易觀察其器官。",
        chunks: [
          { text: "Only a few centimeters in length,", role: "同位語形容詞片語放句首（說明體型特徵）", type: "c2" },
          { text: "the fish breed easily in captivity, grow quickly,", role: "主要動作 1 & 2（breed 繁殖）", type: "c1" },
          { text: "and their transparent body makes it easy to study their organs.", role: "對等子句（make + 虛受詞 it + adj. + 真正受詞 to V）", type: "c3" }
        ],
        grammar: "<strong>make it + 形容詞 + to + V</strong>：it 為形式受詞，代替後方的不定詞片語 to study their organs。",
        vocabIds: ['y111_vr3_02', 'y111_vr3_03', 'y111_ext_136']
      },
      {
        pNum: 1, sNum: 3,
        en: "Above all, they possess some amazing 'self-healing' power. When part of their heart is removed, they can grow it back in a matter of weeks. When blinded, they can quickly regain the ability to see.",
        zh: "最重要的是，牠們擁有驚人的「自癒」能力。當牠們心臟的一部分被切除時，能在幾週內重新長回來；當眼睛失明時，也能迅速恢復視力。",
        chunks: [
          { text: "Above all, they possess some amazing 'self-healing' power.", role: "第一段核心重點（Above all 最重要的是）", type: "c1" },
          { text: "When part of their heart is removed, they can grow it back in a matter of weeks.", role: "實例 1：心臟再生（in a matter of weeks 僅需幾週時間）", type: "c2" },
          { text: "When [they are] blinded, they can quickly regain the ability to see.", role: "實例 2：視力恢復（When blinded 省略主詞與 be 動詞）", type: "c3" }
        ],
        grammar: "1. <strong>in a matter of + 時間名詞</strong>：在短短…之內。<br>2. <strong>When [they are] blinded</strong>：時間副詞子句省略相同主詞與 be 動詞。",
        vocabIds: ['y111_vr3_04', 'y111_ext_137', 'y111_ext_138']
      },
      {
        pNum: 2, sNum: 4,
        en: "Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes. Moreover, 84 percent of human genes associated with disease find a counterpart in zebrafish.",
        zh: "近期研究顯示，人類與斑馬魚擁有相同的主要器官，並共享 70% 的基因。此外，84% 與疾病相關的人類基因都能在斑馬魚體內找到對應的基因。",
        chunks: [
          { text: "Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes.", role: "科學研究數據 1（共享 70% 基因）", type: "c1" },
          { text: "Moreover, 84 percent of human genes associated with disease", role: "遞進連接詞 Moreover + 主詞（associated with... 過去分詞片語修飾 genes）", type: "c2" },
          { text: "find a counterpart in zebrafish.", role: "謂語動詞與受詞（找到對應基因）", type: "c3" }
        ],
        grammar: "1. <strong>分數／百分比 + of + 名詞</strong> 當主詞時，動詞單複數由 of 後方的名詞決定（human genes 為複數，故動詞用 find）。<br>2. <strong>associated with disease</strong>（= which are associated with disease）：與疾病相關的。",
        vocabIds: ['y111_vr3_06', 'y111_ext_139', 'y111_ext_140', 'y111_ext_141', 'y111_ext_142']
      },
      {
        pNum: 2, sNum: 5,
        en: "Scientists thus hope that understanding the self-healing mystery of the fish may one day allow humans to regenerate such organs as eyes, hearts, and spines.",
        zh: "科學家因此期盼，解開這種魚類的自癒奧秘，有朝一日或許能讓人類再生眼睛、心臟和脊椎等器官。",
        chunks: [
          { text: "Scientists thus hope that", role: "推論主幹（第46題 Opinion 判斷關鍵）", type: "c1" },
          { text: "understanding the self-healing mystery of the fish", role: "動名詞片語當 that 子句主詞", type: "c2" },
          { text: "may one day allow humans to regenerate such organs as eyes, hearts, and spines.", role: "allow sb to V 允許／使某人能夠做某事；such A as B 像 B 這類的 A", type: "c3" }
        ],
        grammar: "<strong>allow + 受詞 + to + V</strong>：使…能夠做某事；<strong>such organs as eyes, hearts, and spines</strong>：諸如眼睛、心臟與脊椎等器官。",
        vocabIds: ['y111_ext_143', 'y111_ext_138', 'y111_ext_144', 'y111_ext_145']
      },
      {
        pNum: 3, sNum: 6,
        en: "Researchers at Vanderbilt University are particularly interested in zebrafish retina regeneration. They have learned that damage of retina can cause blindness in zebrafish, yet it only takes about three to four weeks before vision is restored.",
        zh: "范德堡大學的研究人員對斑馬魚的視網膜再生特別感興趣。他們發現視網膜受損會導致斑馬魚失明，但只需約三到四週，視力就能恢復。",
        chunks: [
          { text: "Researchers at Vanderbilt University are particularly interested in zebrafish retina regeneration.", role: "第三段主題句（聚焦視網膜再生）", type: "c1" },
          { text: "They have learned that damage of retina can cause blindness in zebrafish,", role: "研究發現 1", type: "c2" },
          { text: "yet it only takes about three to four weeks before vision is restored.", role: "對等轉折 yet + 時間花費句型（it takes + 時間 + before...）", type: "c3" }
        ],
        grammar: "<strong>yet</strong> 在此作對等連接詞，意為「然而、可是」（= but）。",
        vocabIds: ['y111_vr3_09', 'y111_ext_135', 'y111_ext_146', 'y111_ext_147']
      },
      {
        pNum: 3, sNum: 7,
        en: "The structure and cell types of zebrafish retinas are almost identical to those of humans. If the process can be replicated in humans, it may give rise to new treatments for blindness caused by retinal damage.",
        zh: "斑馬魚視網膜的結構與細胞類型幾乎與人類完全相同。如果這個再生過程能在人類身上重現，就可能為視網膜損傷所導致的失明帶來新的治療方法。",
        chunks: [
          { text: "The structure and cell types of zebrafish retinas are almost identical to those of humans.", role: "比較結構（those 代指前面的 the structure and cell types，第43題線索）", type: "c1" },
          { text: "If the process can be replicated in humans,", role: "條件子句（被動式 can be replicated，第45題考點）", type: "c2" },
          { text: "it may give rise to new treatments for blindness caused by retinal damage.", role: "結果主句（give rise to 引起、帶來；caused by... 修飾 blindness）", type: "c3" }
        ],
        grammar: "1. <strong>be identical to + N</strong>：與…完全相同；比較句中用 <strong>those</strong> 代替前面出現過的複數名詞以避免重複。<br>2. <strong>give rise to + N</strong>：導致、催生、帶來。",
        vocabIds: ['y111_ext_148', 'y111_ext_149', 'y111_ext_150']
      },
      {
        pNum: 4, sNum: 8,
        en: "In order to know exactly how zebrafish retina is regenerated, the team looked at the neurotransmitter gamma-aminobutyric acid (GABA), a chemical messenger in the brain that reduces the activity of neurons.",
        zh: "為了確切了解斑馬魚視網膜是如何再生的，研究團隊觀察了神經傳導物質 γ-胺基丁酸（GABA），這是大腦中一種會降低神經元活性的化學信使。",
        chunks: [
          { text: "In order to know exactly how zebrafish retina is regenerated,", role: "目的片語 + 間接問句（how + S + V）", type: "c2" },
          { text: "the team looked at the neurotransmitter gamma-aminobutyric acid (GABA),", role: "核心主幹（切入關鍵分子 GABA）", type: "c1" },
          { text: "a chemical messenger in the brain that reduces the activity of neurons.", role: "同位語 + 關係子句解釋 GABA 功能（第44題 A 選項辨析）", type: "c3" }
        ],
        grammar: "<strong>a chemical messenger...</strong> 為專有名詞 GABA 的同位語，用來向讀者解釋專業術語的定義。",
        vocabIds: ['y111_ext_151', 'y111_ext_152', 'y111_ext_153']
      },
      {
        pNum: 4, sNum: 9,
        en: "They found that lowering GABA levels in zebrafish can trigger retina regeneration, while a high level of GABA concentration will suppress the regeneration process. This suggested that GABA plays an important role in the fish's ability to regain their sight.",
        zh: "他們發現，降低斑馬魚體內的 GABA 濃度可以觸發視網膜再生，而高濃度的 GABA 則會抑制再生過程。這顯示 GABA 在斑馬魚恢復視力的能力中扮演著重要角色。",
        chunks: [
          { text: "They found that lowering GABA levels in zebrafish can trigger retina regeneration,", role: "核心機制 1（低 GABA → 觸發再生，第44題正解）", type: "c1" },
          { text: "while a high level of GABA concentration will suppress the regeneration process.", role: "對比機制 2（高 GABA → 抑制再生）", type: "c2" },
          { text: "This suggested that GABA plays an important role in the fish's ability to regain their sight.", role: "實驗結論（play an important role in 在…中扮演重要角色）", type: "c3" }
        ],
        grammar: "<strong>while</strong> 在此表對比（「而、相反地」），對照「降低 GABA（觸發再生）」與「高濃度 GABA（抑制再生）」。",
        vocabIds: ['y111_vr3_13', 'y111_vr3_14', 'y111_vr3_15', 'y111_ext_150']
      },
      {
        pNum: 5, sNum: 10,
        en: "The team is beginning to test the GABA theory on mice. If that works, human trials will be next on the agenda. If the research proves successful in humans, some of the nearly 40 million blind people worldwide may one day have a tiny, striped fish to thank.",
        zh: "該團隊正開始在老鼠身上測試這項 GABA 理論。如果實驗成功，接下來就將進行人體試驗。倘若這項研究在人類身上證實成功，全球近四千萬名失明人士中，有朝一日或許都得感謝這條小小的條紋魚。",
        chunks: [
          { text: "The team is beginning to test the GABA theory on mice. If that works, human trials will be next on the agenda.", role: "研究進度：動物實驗 → 人體試驗（next on the agenda 接下來排入議程）", type: "c2" },
          { text: "If the research proves successful in humans,", role: "條件子句（prove + adj. 證實是…）", type: "c1" },
          { text: "some of the nearly 40 million blind people worldwide may one day have a tiny, striped fish to thank.", role: "全篇溫馨結尾（have sb/sth to thank 有…值得感謝）", type: "c3" }
        ],
        grammar: "1. <strong>prove + 形容詞</strong>（= turn out to be + adj.）：證實為…。<br>2. <strong>have sb/sth to thank (for...)</strong>：有某人／某物值得感謝。",
        vocabIds: ['y111_ext_154', 'y111_ext_155', 'y111_ext_156', 'y111_ext_134']
      }
    ],
    discourseAnalysis: {
      overallStructure: "<strong>「實驗動物特性與自癒能力（第一段） → 人類基因高度相似與醫療潛力（第二段） → 視網膜再生研究（第三段） → 關鍵分子 GABA 機制揭秘（第四段） → 臨床實驗進程與展望（第五段）」</strong>的經典「生醫科普研究（Biomedical Research）」五段式結構。由宏觀現象逐步聚焦到微觀分子機制，最後再拉回人類醫療應用。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段：研究主角特性與驚人自癒力（Subject & Phenomenon）",
          internalLogic: "先介紹斑馬魚作為實驗對象的三大優勢（易繁殖、生長快、身體透明）→ 用 <code>Above all</code> 引出核心亮點：心臟與視力的驚人再生能力。"
        },
        {
          paraTitle: "第二段：基因相似性連結人類醫療願景（Connection to Humans）",
          internalLogic: "用具體數據建立關聯（70% 基因相同、84% 疾病基因有對應）→ <code>Scientists thus hope...</code> 提出「人類器官再生」的研究願景（第 46 題 Opinion 來源）。"
        },
        {
          paraTitle: "第三段：聚焦「視網膜再生」與人體治療潛力（Focus: Retina Regeneration）",
          internalLogic: "將範圍從全身器官縮小至「視網膜」：指出斑馬魚只需 3～4 週即可恢復視力，且視網膜結構與人類幾乎相同，若能複製此過程將帶來失明新療法。"
        },
        {
          paraTitle: "第四段：微觀分子機制揭秘——GABA 的開關作用（Mechanism: GABA）",
          internalLogic: "以 <code>In order to know exactly how...</code> 帶出實驗核心：透過 <code>while</code> 對比「低濃度 GABA 觸發再生」與「高濃度 GABA 抑制再生」，證實 GABA 是控制視力再生的關鍵開關。"
        },
        {
          paraTitle: "第五段：實驗階段進程與人文收尾（Future Trials & Conclusion）",
          internalLogic: "依時間與階段推進：<strong>老鼠實驗（目前） → 人體試驗（下一步） → 造福全球近四千萬盲人（未來願景）</strong>，呼應開頭的小小條紋魚意象。"
        }
      ]
    }
  },
  {
    id: 'p_hybrid',
    sectionId: 'sec09_hybrid',
    isHybrid: true,
    title: '六、混合題（第 47 至 49 題）：難民奧運代表隊與兩位難民運動員的故事',
    fullPassageAudio: "To support refugees and people facing crises around the world, the International Olympic Committee created the Refugee Olympic Team. Refugee athletes have been invited to compete in the Olympic Games since 2016. Here are two refugee athletes and their stories. Yusra Mardini is a swimmer who grew up in the war-torn country of Syria. Due to the unstable political situation there, Yusra sometimes had to train in pools under roofs that had been blown open by bombings. In 2015 when she was just a 17-year-old, her house was destroyed in the civil war, so she decided to flee her home country. She managed to reach Turkey through Lebanon. From Turkey, she boarded a small boat that held 20 people and set sail into the deep waters of the Aegean Sea. But 30 minutes later, the engine stopped and the boat began to sink. Yusra dove into the cold water, and—with the help of her sister and two men—swam and pushed the boat for over three hours to reach the Greek island of Lesbos. They saved everyone aboard. Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games. Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa. There, Popole discovered judo, from which he gained strength in body and mind. Judo helped me by giving me serenity, discipline, commitment—everything, he said. He trained hard and became a professional judoka. However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection. Popole was granted asylum in 2014 by Brazilian government and later continued judo training at a youth facility. He made his Olympic debut at Rio 2016. He also represented the Refugee Olympic Team in 2021 Tokyo Games.",
    paragraphs: [
      {
        num: 1,
        text: `To support refugees and people facing crises around the world, the International Olympic Committee created the Refugee Olympic Team. Refugee athletes have been invited to compete in the Olympic Games since 2016. Here are two refugee athletes and their stories.`
      },
      {
        num: 2,
        text: `Yusra Mardini is a swimmer who grew up in the war-torn country of Syria. Due to the unstable political situation there, Yusra sometimes had to train in pools under roofs that had been blown open by bombings.`
      },
      {
        num: 3,
        text: `In 2015 when she was just a 17-year-old, her house was destroyed in the civil war, so she decided to flee her home country. She managed to reach Turkey through Lebanon. From Turkey, she boarded a small boat that held 20 people and set sail into the deep waters of the Aegean Sea. But 30 minutes later, the engine stopped and the boat began to sink. Yusra dove into the cold water, and—with the help of her sister and two men—swam and pushed the boat for over three hours to reach the Greek island of Lesbos. They saved everyone aboard.`
      },
      {
        num: 4,
        text: `Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games.`
      },
      {
        num: 5,
        text: `Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa.`
      },
      {
        num: 6,
        text: `There, Popole discovered judo, from which he gained strength in body and mind. "Judo helped me by giving me serenity, discipline, commitment—everything," he said. He trained hard and became a professional judoka. However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection.`
      },
      {
        num: 7,
        text: `Popole was granted asylum in 2014 by Brazilian government and later continued judo training at a youth facility. He made his Olympic debut at Rio 2016. He also represented the Refugee Olympic Team in 2021 Tokyo Games.`
      }
    ],
    questions: [
      {
        num: 47,
        qType: 'fill_blank',
        answerText: '(A) participating（或 competing） ／ (B) abuse',
        stem: `請根據選文內容，從兩則故事中各選出一個單詞（word），分別填入下列兩句的空格，並視語法需要作適當的字形變化，使句子語意完整、語法正確，且符合全文文意。（填空，4分）<br><div style="margin-top:0.55rem; padding:0.65rem 0.8rem; background:var(--bg-secondary); border-radius:8px; font-weight:500;">• With her amazing courage and swimming skills, Yusra Mardini was not only able to save lives but also fulfill her dream of <u>&nbsp;&nbsp;&nbsp;(A)&nbsp;&nbsp;&nbsp;</u> in the Olympic Games.<br>• Judo helped Popole Misenga to be strong both physically and mentally, and gave him the courage to escape from the <u>&nbsp;&nbsp;&nbsp;(B)&nbsp;&nbsp;&nbsp;</u> of his coaches.</div>`,
        stemZh: `請依文意從兩則故事各挑出一個單字並作適當詞性／字形變化：（A）填入「參加／競賽」動名詞（participating 或 competing）；（B）填入「虐待」名詞（abuse）。`,
        fields: [
          { id: 'f47_a', label: '(A) 空格：', placeholder: '請輸入單字' },
          { id: 'f47_b', label: '(B) 空格：', placeholder: '請輸入單字' }
        ],
        explanation: `<strong>【第 47 題解析】</strong><br>• <strong>(A) <code>participating</code>（亦可用 <code>competing</code>）</strong>：第四段提到 <code>won her the opportunity to participate in the Olympic Games</code>（第一段亦有用到 <code>compete in the Olympic Games</code>）。此處位於介系詞 <code>of</code> 之後，須改為動名詞 <code>participating</code>（或 <code>competing</code>）。<br>• <strong>(B) <code>abuse</code></strong>：第六段提到 <code>when he was cruelly abused for not winning medals</code>。此處位於定冠詞 <code>the</code> 與介系詞 <code>of</code> 之間，須將動詞 <code>abuse</code> 轉為名詞 <code>abuse</code>（虐待）。`
      },
      {
        num: 48,
        qType: 'short_answer',
        answerText: 'asylum',
        stem: `Which word in Popole Misenga’s story means “protection given by a country or embassy to refugees from another country”?（簡答，2分）`,
        stemZh: `在 Popole Misenga 的故事中，哪一個單字的意思是「一個國家或大使館給予來自其他國家難民的庇護」？`,
        fields: [
          { id: 'f48_a', label: '請寫出文中的單字：', placeholder: '請輸入單字' }
        ],
        explanation: `<strong>【第 48 題解析】</strong>第七段第一句寫道 <code>Popole was granted asylum in 2014 by Brazilian government</code>（Popole 於 2014 年獲得巴西政府給予的政治庇護），因此符合題意定義的單字為 <strong><code>asylum</code></strong>。`
      },
      {
        num: 49,
        qType: 'multi_choice',
        answer: ['C', 'D'],
        answerText: '(C), (D)',
        stem: `請從下列(A)到(F)中，選出對Yusra Mardini 和 Popole Misenga都正確的選項。（多選題，4分）`,
        stemZh: `請從 (A) 到 (F) 中，選出對 Yusra Mardini 與 Popole Misenga「兩人皆正確」的選項（正解：C、D）。`,
        options: [
          { key: 'A', text: 'Being an Olympic medalist.', zh: '成為奧運獎牌得主（兩人皆參賽，但文中未提及獲得獎牌）。' },
          { key: 'B', text: 'Growing up in an orphanage.', zh: '在孤兒院長大（Popole 9 歲喪母後被安置於流離失所兒童中心，非在孤兒院長大；Yusra 則在敘利亞家中長大）。' },
          { key: 'C', text: 'Joining the Olympic Games more than once.', zh: '不只一次參加奧運會（兩人皆參加了 2016 里約奧運與 2021 東京奧運）。' },
          { key: 'D', text: 'Leaving his/her hometown because of war.', zh: '因為戰爭而離開家鄉（Yusra 逃離敘利亞內戰；Popole 逃離剛果民主共和國內戰）。' },
          { key: 'E', text: 'Showing talent in sports after going to a foreign country.', zh: '出國後才展現運動天賦（Yusra 在敘利亞已是泳將；Popole 在首都金夏沙接觸柔道並成為職業選手，後才赴巴西）。' },
          { key: 'F', text: 'Traveling through several countries before securing protection.', zh: '在獲得庇護前輾轉經過多個國家（Yusra 經黎巴嫩、土耳其至希臘與德國；Popole 由剛果至巴西，並非兩人都輾轉多國才獲庇護）。' }
        ],
        explanation: `<strong>【第 49 題多選解析（正解：C、D）】</strong><br>• <strong>(C) 正確</strong>：第四段末句指出 Yusra 參加 2016 里約與 2021 東京奧運；第七段末兩句指出 Popole 亦在 2016 里約奧運首秀並參加 2021 東京奧運，兩人皆參加兩屆奧運。<br>• <strong>(D) 正確</strong>：Yusra 因敘利亞內戰（civil war）逃離家鄉；Popole 9 歲時因剛果內戰（civil war）失去母親與家園而逃離戰區。<br>• (A)(B)(E)(F) 皆不符合「對兩人皆正確」的條件，故選 <strong>(C), (D)</strong>。`
      }
    ],
    sentences: [
      {
        pNum: 1, sNum: 1,
        en: "To support refugees and people facing crises around the world, the International Olympic Committee created the Refugee Olympic Team. Refugee athletes have been invited to compete in the Olympic Games since 2016.",
        zh: "為了支持世界各地的難民與面臨危機的人們，國際奧林匹克委員會成立了「難民奧林匹克代表隊」。自 2016 年起，難民運動員便獲邀參加奧運會。",
        chunks: [
          { text: "To support refugees and people facing crises around the world,", role: "目的不定詞片語（facing crises 現在分詞片語後位修飾 people）", type: "c2" },
          { text: "the International Olympic Committee created the Refugee Olympic Team.", role: "主幹句（成立難民奧運代表隊的緣由）", type: "c1" },
          { text: "Refugee athletes have been invited to compete in the Olympic Games since 2016.", role: "現在完成被動式 + since 2016（自2016年起至今）", type: "c3" }
        ],
        grammar: "1. <strong>people facing crises</strong>（= people who face crises）：現在分詞片語後位修飾 people；crisis 的複數為 <strong>crises</strong>。<br>2. <strong>since + 過去時間點</strong> 與現在完成被動式 <strong>have been invited</strong> 連用。",
        vocabIds: ['y111_vh1_01', 'y111_ext_157', 'y111_ext_158', 'y111_ext_159']
      },
      {
        pNum: 2, sNum: 2,
        en: "Yusra Mardini is a swimmer who grew up in the war-torn country of Syria. Due to the unstable political situation there, Yusra sometimes had to train in pools under roofs that had been blown open by bombings.",
        zh: "尤斯拉・馬汀尼（Yusra Mardini）是一名在飽受戰火蹂躪的敘利亞長大的泳將。由於當地政局不穩，尤斯拉有時不得不在屋頂被轟炸掀開的泳池中訓練。",
        chunks: [
          { text: "Yusra Mardini is a swimmer who grew up in the war-torn country of Syria.", role: "人物介紹與關係子句（who 修飾 swimmer）", type: "c1" },
          { text: "Due to the unstable political situation there,", role: "原因介系詞片語（Due to + N）", type: "c2" },
          { text: "Yusra sometimes had to train in pools under roofs that had been blown open by bombings.", role: "訓練困境（had been blown open 過去完成被動式，表轟炸發生在訓練之前）", type: "c3" }
        ],
        grammar: "<strong>roofs that had been blown open</strong>：過去完成被動式（had been + p.p.），表示屋頂「先前已被炸開」，再由形容詞 open 補充說明炸開後的狀態。",
        vocabIds: ['y111_ext_160', 'y111_ext_161']
      },
      {
        pNum: 3, sNum: 3,
        en: "In 2015 when she was just a 17-year-old, her house was destroyed in the civil war, so she decided to flee her home country. She managed to reach Turkey through Lebanon.",
        zh: "2015 年，當時她才 17 歲，住家在內戰中被摧毀，因此她決定逃離祖國。她設法經由黎巴嫩抵達土耳其。",
        chunks: [
          { text: "In 2015 when she was just a 17-year-old,", role: "時間背景（a 17-year-old 17歲的青少年）", type: "c2" },
          { text: "her house was destroyed in the civil war, so she decided to flee her home country.", role: "因果連接詞 so + 逃離祖國決定（第49題 D 選項線索）", type: "c1" },
          { text: "She managed to reach Turkey through Lebanon.", role: "manage to + V 設法成功做到（第49題 F 選項線索）", type: "c3" }
        ],
        grammar: "<strong>manage to + 原形動詞</strong>：強調克服困難後「設法成功做到某事」。",
        vocabIds: ['y111_vh1_04', 'y111_ext_162', 'y111_ext_163']
      },
      {
        pNum: 3, sNum: 4,
        en: "From Turkey, she boarded a small boat that held 20 people and set sail into the deep waters of the Aegean Sea. But 30 minutes later, the engine stopped and the boat began to sink.",
        zh: "從土耳其出發，她搭上一艘可容納 20 人的小船，啟航駛入愛琴海的深處。但 30 分鐘後，引擎熄火，船開始下沉。",
        chunks: [
          { text: "From Turkey, she boarded a small boat that held 20 people", role: "登船（board 登上船／飛機；hold 在此表「容納」）", type: "c1" },
          { text: "and set sail into the deep waters of the Aegean Sea.", role: "啟航（set sail 啟航）", type: "c2" },
          { text: "But 30 minutes later, the engine stopped and the boat began to sink.", role: "突發危機轉折（But...）", type: "c3" }
        ],
        grammar: "<strong>board + 交通工具</strong> 為及物動詞用法，不需加介系詞（例：board a boat / plane）。",
        vocabIds: ['y111_ext_164']
      },
      {
        pNum: 3, sNum: 5,
        en: "Yusra dove into the cold water, and—with the help of her sister and two men—swam and pushed the boat for over three hours to reach the Greek island of Lesbos. They saved everyone aboard.",
        zh: "尤斯拉跳入冰冷的海水中，並在姊姊與兩名男子的協助下，游了超過三個小時並推著船前進，最終抵達希臘的萊斯沃斯島（Lesbos）。他們救了船上的每一個人。",
        chunks: [
          { text: "Yusra dove into the cold water,", role: "跳入水中（dive 的過去式可用 dove 或 dived）", type: "c1" },
          { text: "and—with the help of her sister and two men—swam and pushed the boat for over three hours", role: "破折號插入協助者 + 兩個並列過去式動詞（swam and pushed）", type: "c2" },
          { text: "to reach the Greek island of Lesbos. They saved everyone aboard.", role: "目的不定詞 + 救援結果（everyone aboard 船上所有人）", type: "c3" }
        ],
        grammar: "<strong>everyone aboard</strong>：形容詞／副詞 <strong>aboard</strong>（在船上／機上）後位修飾不定代名詞 everyone。",
        vocabIds: ['y111_ext_165', 'y111_ext_166']
      },
      {
        pNum: 4, sNum: 6,
        en: "Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games.",
        zh: "尤斯拉最終在德國定居，從那時起便致力於激勵他人追逐夢想。她令人難以置信的故事與高超的泳技，為她贏得了參加奧運的機會。她曾是 2016 里約奧運與 2021 東京奧運難民奧林匹克代表隊的成員。",
        chunks: [
          { text: "Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams.", role: "定居與影響力（settle in 定居；inspire sb to V 激勵某人做…）", type: "c2" },
          { text: "Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games.", role: "第47題 (A) participating 線索（win sb sth 為某人贏得某物）", type: "c1" },
          { text: "She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games.", role: "第49題 (C) 參賽經歷線索（both A and B）", type: "c3" }
        ],
        grammar: "1. <strong>has since worked</strong>：since 在此作副詞，意為「自此以後」，搭配現在完成式。<br>2. <strong>both... and...</strong>：兩者皆是。",
        vocabIds: ['y111_vh1_05', 'y111_ext_167', 'y111_ext_168', 'y111_ext_169', 'y111_ext_170', 'y111_ext_171', 'y111_vh1_01']
      },
      {
        pNum: 5, sNum: 7,
        en: "Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa.",
        zh: "波波勒・米森加（Popole Misenga）出生於剛果民主共和國。九歲時，該國內戰奪走了母親的生命，並使他無家可歸。在逃離戰區的過程中，他在熱帶雨林中獨自流浪了一週，隨後才獲救並被送到首都金夏沙（Kinshasa）的流離失所兒童中心。",
        chunks: [
          { text: "Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country's civil war claimed the life of his mother and left him homeless.", role: "童年戰亂遭遇（claim one's life 奪走某人性命；leave + O + adj. 使…處於某狀態）", type: "c1" },
          { text: "Escaping from the war zone,", role: "現在分詞片語放句首（表時間／伴隨）", type: "c2" },
          { text: "he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa.", role: "before + 動名詞被動式（being rescued and taken）", type: "c3" }
        ],
        grammar: "<strong>before being rescued and taken...</strong>：介系詞 before 後接動名詞被動式，說明獲救與被安置的歷程。",
        vocabIds: ['y111_ext_172', 'y111_ext_173', 'y111_ext_163', 'y111_ext_174', 'y111_ext_175', 'y111_ext_176', 'y111_ext_177']
      },
      {
        pNum: 6, sNum: 8,
        en: "There, Popole discovered judo, from which he gained strength in body and mind. 'Judo helped me by giving me serenity, discipline, commitment—everything,' he said. He trained hard and became a professional judoka.",
        zh: "在那裡，波波勒接觸到了柔道，並從中獲得了身心力量。「柔道給了我平靜、紀律、投入——一切的一切，幫助了我，」他說。他刻苦訓練並成為一名職業柔道選手。",
        chunks: [
          { text: "There, Popole discovered judo, from which he gained strength in body and mind.", role: "介系詞＋關代 from which（= from judo）", type: "c1" },
          { text: "'Judo helped me by giving me serenity, discipline, commitment—everything,' he said.", role: "引述柔道帶來的內在力量（by + V-ing 表方式）", type: "c2" },
          { text: "He trained hard and became a professional judoka.", role: "成為職業柔道選手（第49題 E 選項辨析線索）", type: "c3" }
        ],
        grammar: "<strong>from which he gained strength...</strong>：關係代名詞 which 指代先行詞 judo，因搭配動詞片語 gain strength from... 而將介系詞 from 提前。",
        vocabIds: ['y111_vh1_08', 'y111_vh1_09', 'y111_ext_178', 'y111_ext_179']
      },
      {
        pNum: 6, sNum: 9,
        en: "However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection.",
        zh: "然而，每當他輸掉比賽，教練就會把他關在籠子裡好幾天，只給他咖啡和麵包。最後，當他在 2013 年巴西世界錦標賽未能奪牌而遭到殘酷虐待時，他決定尋求庇護。",
        chunks: [
          { text: "However, each time he lost a competition,", role: "轉折 + 時間副詞片語（each time 每當…）", type: "c2" },
          { text: "his coaches would lock him in a cage for days, feeding him only coffee and bread.", role: "過去反覆發生的行為（would 表過去習慣；feeding... 分詞片語表伴隨）", type: "c1" },
          { text: "Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection.", role: "第47題 (B) abuse 與第49題 (D) 線索", type: "c3" }
        ],
        grammar: "1. <strong>each time + 子句</strong>：每次／每當…（可直接作時間連接詞）。<br>2. <strong>for not winning medals</strong>：介系詞 for 後接否定動名詞 not + V-ing。",
        vocabIds: ['y111_vh1_10', 'y111_ext_180', 'y111_ext_181', 'y111_ext_182', 'y111_ext_183', 'y111_ext_184', 'y111_ext_185', 'y111_ext_186']
      },
      {
        pNum: 7, sNum: 10,
        en: "Popole was granted asylum in 2014 by Brazilian government and later continued judo training at a youth facility. He made his Olympic debut at Rio 2016. He also represented the Refugee Olympic Team in 2021 Tokyo Games.",
        zh: "波波勒於 2014 年獲得巴西政府給予政治庇護，之後在青年訓練中心繼續接受柔道訓練。他在 2016 里約奧運完成了奧運首秀，也代表難民奧林匹克代表隊參加了 2021 東京奧運。",
        chunks: [
          { text: "Popole was granted asylum in 2014 by Brazilian government", role: "第48題 asylum 與第49題 (F) 線索（grant sb asylum 給予某人庇護）", type: "c1" },
          { text: "and later continued judo training at a youth facility.", role: "後續訓練（continue + N）", type: "c2" },
          { text: "He made his Olympic debut at Rio 2016. He also represented the Refugee Olympic Team in 2021 Tokyo Games.", role: "第49題 (C) 兩屆奧運參賽線索", type: "c3" }
        ],
        grammar: "<strong>make one's debut</strong>：初次登台／亮相。",
        vocabIds: ['y111_vh1_12', 'y111_ext_187', 'y111_ext_188', 'y111_ext_189', 'y111_vh1_01']
      }
    ],
    discourseAnalysis: {
      overallStructure: "<strong>「難民奧運代表隊緣起（第一段） → 泳將 Yusra Mardini 故事（第二至四段） → 柔道選手 Popole Misenga 故事（第五至七段）」</strong>的平行雙人物敘事（Parallel Biographical Narrative）架構。混合題常考「跨段落資訊整合與比對」（如第 49 題要求同時檢核兩位主角的共同經歷與差異）。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段：政策背景與代表隊成立（Background & Purpose）",
          internalLogic: "先點出國際奧會成立難民代表隊的目的（支持難民與危機族群）與起始年份（2016），再以 <code>Here are two refugee athletes and their stories.</code> 領出下文兩位主角。"
        },
        {
          paraTitle: "第二至四段：Yusra Mardini（敘利亞泳將 → 渡海救人 → 兩屆奧運）",
          internalLogic: "依時間與事件發展推進：戰亂下苦練（第2段）→ 2015 年逃難遇險並游泳推船救人（第3段）→ 定居德國並代表難民隊出戰 2016、2021 奧運（第4段）。"
        },
        {
          paraTitle: "第五至七段：Popole Misenga（剛果內戰孤兒 → 柔道重拾力量 → 獲庇護與兩屆奧運）",
          internalLogic: "同樣依生命歷程推進：9 歲逢內戰失親並於雨林獲救（第5段）→ 練柔道卻遭教練關籠虐待，2013 世錦賽後尋求庇護（第6段）→ 2014 年獲巴西庇護並出戰 2016、2021 奧運（第7段）。"
        }
      ]
    }
  }
];

  /* =====================================================================
   【資料區 5：非選擇題庫 ((10) 中譯英)】
   ===================================================================== */
const TRANSLATION_DATA = [
  {
    id: 'tr1',
    sectionId: 'sec10_trans',
    num: 1,
    points: 4,
    zhPrompt: "1. 飼養寵物並非一項短暫的人生體驗，而是一個對動物的終生承諾。",
    sampleAnswers: [
      {
        label: "參考譯文 A（標準高分版）",
        en: "Keeping a pet is not a temporary life experience, but a lifelong commitment to the animal."
      },
      {
        label: "參考譯文 B（動名詞片語／複數名詞替換版）",
        en: "Raising pets is not a brief experience in life, but rather a lifelong promise to animals."
      }
    ],
    vocabIds: ['y111_vt1_01', 'y111_vt1_02', 'y111_vt1_03'],
    chunks: [
      { text: "Keeping a pet (Raising pets)", role: "動名詞片語當單數主詞（飼養寵物）", type: "c1" },
      { text: "is not a temporary life experience,", role: "對等連接詞架構 1 (not A：並非短暫的人生體驗)", type: "c2" },
      { text: "but a lifelong commitment to the animal.", role: "對等連接詞架構 2 (but B：而是對動物的終生承諾)", type: "c3" }
    ],
    grammarNote: "1. <strong>動名詞片語當主詞</strong>：中文「飼養寵物」作主詞時，英文須將動詞轉為動名詞 <strong>Keeping a pet / Raising pets</strong>，且視為<strong>單數</strong>，後接單數動詞 <strong>is</strong>。<br>2. <strong>not A, but B</strong>（不是 A，而是 B）：A 與 B 詞性結構須對稱（皆為「冠詞 + 形容詞 + 名詞片語」：<code>a temporary life experience</code> 對稱 <code>a lifelong commitment...</code>）。<br>3. <strong>commitment to + N</strong>：「對…的承諾」，介系詞必須用 <strong>to</strong>。",
    discourseNote: "<strong>【中翻英斷句與對應策略】</strong><br>① <strong>抓主詞</strong>：「飼養寵物」→ 動作轉名詞概念，用 <code>Keeping / Raising + a pet / pets</code>。<br>② <strong>抓句型骨架</strong>：「並非…，而是…」→ 直接套用對等連接詞 <code>not ..., but ...</code>。<br>③ <strong>避免中式英文地雷</strong>：「飼養」動物常用 <code>keep</code> 或 <code>raise</code>（勿用 <code>feed</code>，feed 僅指「餵食」）；「人生體驗」可用 <code>life experience</code> 或 <code>experience in life</code>。"
  },
  {
    id: 'tr2',
    sectionId: 'sec10_trans',
    num: 2,
    points: 4,
    zhPrompt: "2. 在享受寵物所帶來的歡樂時，我們不該忽略要善盡照顧他們的責任。",
    sampleAnswers: [
      {
        label: "參考譯文 A（分詞構句精簡版）",
        en: "While enjoying the joy that pets bring us, we should not neglect our responsibility to take good care of them."
      },
      {
        label: "參考譯文 B（完整副詞子句＋fulfill 版）",
        en: "When we enjoy the happiness brought by pets, we should not overlook the responsibility of fulfilling our duty to care for them."
      }
    ],
    vocabIds: ['y111_vt1_04', 'y111_vt1_05', 'y111_vt1_06', 'y111_vt1_07'],
    chunks: [
      { text: "While [we are] enjoying the joy [that] pets bring us,", role: "時間副詞子句／分詞構句（含關係子句修飾 joy）", type: "c2" },
      { text: "we should not neglect (overlook)", role: "主要子句主詞與否定助動詞（我們不該忽略）", type: "c1" },
      { text: "our responsibility to take good care of them.", role: "受詞與不定詞片語（善盡照顧他們的責任）", type: "c3" }
    ],
    grammarNote: "1. <strong>While + V-ing</strong>（分詞構句）：當前後子句主詞皆為 <code>we</code> 時，<code>While we enjoy...</code> 可精簡為 <code>While enjoying...</code>。<br>2. <strong>the joy (that) pets bring us</strong>：關係子句後位修飾「歡樂」，中文「…的＋名詞」超過兩個字時，英文通常放名詞後方修飾。<br>3. <strong>responsibility + to V / of V-ing</strong>：「做…的責任」；「善盡照顧」可用 <code>take good care of</code> 或 <code>fulfill the responsibility to care for</code>。",
    discourseNote: "<strong>【中翻英斷句與對應策略】</strong><br>① <strong>處理時間背景子句</strong>：「在享受…時」→ 用 <code>While / When</code> 引導，並注意「寵物所帶來的歡樂」是「名詞＋形容詞子句」結構（<code>the joy that pets bring us</code> 或過去分詞 <code>the joy brought by pets</code>）。<br>② <strong>精準選詞</strong>：「忽略」選用 <code>neglect</code> 或 <code>overlook</code>（較 <code>ignore</code> 更貼近「疏於盡責」的語意）；「善盡照顧」務必加上程度副詞 <code>good / well / properly</code>（<code>take good care of them</code> 或 <code>care for them well</code>），才不會漏譯「善盡」二字。"
  }
];

  /* =====================================================================
   【資料區 6：非選擇題庫 ((11) 英文作文)】
   ===================================================================== */
const ESSAY_DATA = {
  id: 'essay111',
  sectionId: 'sec11_essay',
  title: '二、英文作文（占 20 分）：不同的公園樣貌與特色',
  prompt: `<strong>說明：</strong>依提示寫一篇英文作文，文長至少 120 個單詞（words）。<br>
<strong>提示：</strong>不同的公園，可能樣貌不同，特色也不同。請以此為主題，並依據下列兩張圖片的內容（圖A：鋪設地墊的兒童遊樂設施與溜滑梯；圖B：綠意盎然、林木成蔭與步道環繞的自然公園），寫一篇英文作文，文分兩段。<strong>第一段描述圖A和圖B中的公園各有何特色</strong>，<strong>第二段則說明你心目中理想公園的樣貌與特色，並解釋你的理由</strong>。`,
  vocabCategories: [
    {
      category: '活動類',
      items: [
        { en: 'walk the dog', zh: '遛狗' },
        { en: 'fly a kite', zh: '放風箏' },
        { en: 'play frisbee', zh: '玩飛盤' },
        { en: 'play on the slide', zh: '玩溜滑梯' },
        { en: 'play on the swing', zh: '盪鞦韆' },
        { en: 'play on the seesaw', zh: '玩翹翹板' },
        { en: 'have fun on the playground', zh: '在遊樂場玩得開心' },
        { en: 'take a walk along the path', zh: '沿著步道散步' },
        { en: 'relax in the shade', zh: '在樹蔭下放鬆' }
      ]
    },
    {
      category: '環境與設施類',
      items: [
        { en: 'colorful playground equipment', zh: '色彩豐富的遊樂設施' },
        { en: 'safety mats / rubber tiles', zh: '安全地墊' },
        { en: 'tall shady trees', zh: '高大遮蔭的樹木' },
        { en: 'winding paths', zh: '蜿蜒的步道' },
        { en: 'fresh air and greenery', zh: '新鮮空氣與綠意' }
      ]
    }
  ],
  patternCategories: [
    {
      category: '描述位置與特色（適合第一段）',
      items: [
        { pattern: '... is located somewhere', example: 'Park A is located in a sunny open area.', zh: '…位於某處' },
        { pattern: 'Park A features...', example: 'Park A features colorful slides and climbing frames.', zh: '公園 A 以…為特色／具備…' },
        { pattern: 'Park A is characterized by...（進階版）', example: 'Park B is characterized by tall trees and peaceful paths.', zh: '公園 B 的特色在於…' },
        { pattern: '(Place) boasts...', example: 'The park boasts rich greenery and fresh air.', zh: '某地擁有…令人自豪的景觀／設施' }
      ]
    },
    {
      category: '說明功能與理由（適合第一、二段）',
      items: [
        { pattern: '... is a great / perfect / ideal place for someone to do something', example: 'It is an ideal place for families to spend time together.', zh: '對某人而言，…是做某事的絕佳／理想場所' },
        { pattern: 'In my opinion / I believe an ideal park should...', example: 'I believe an ideal park should combine play areas with green space.', zh: '表達個人立場與主張' },
        { pattern: 'My main reason is that... / The reason is that...', example: 'The reason is that people of different ages need different activities.', zh: '清楚引出支持理由' }
      ]
    }
  ],
  outlineGuide: {
    reminder: '寫作前請先花 2～3 分鐘規劃各段落的「骨架大綱」，確認每一句的功能定位後再下筆，避免想到什麼就寫什麼導致離題或結構鬆散。',
    para1: [
      '<strong>Hook / Background（破題／背景鋪陳）：</strong>用 1 句話點出公園在生活中的重要性，或不同公園各有獨特風貌。',
      '<strong>Topic Sentence（主題句）：</strong>點明圖 A 與圖 B 呈現截然不同的公園類型與特色。',
      '<strong>Supporting Details（細節支撐）：</strong>依序客觀描寫圖 A 的設施與活動，再描寫圖 B 的自然環境與活動（善用對比轉折詞如 <code>On the other hand</code> / <code>In contrast</code>）。',
      '<strong>Conclusion（段落小結）：</strong>用 1 句話總結兩座公園各有千秋、滿足不同需求。'
    ],
    para2: [
      '<strong>O — Opinion（提出主張）：</strong>明確說明你心目中理想公園的核心樣貌與特色。',
      '<strong>R — Reason（解釋理由）：</strong>說明為什麼這樣的規劃最理想（例如：兼顧不同年齡層需求、身心健康或安全性等）。',
      '<strong>E — Example / Explanation（舉例或情境說明）：</strong>具體描繪不同族群在理想公園中可以進行哪些活動。',
      '<strong>O — Opinion（結論呼應）：</strong>再次總結這座理想公園帶來的價值與意義。'
    ]
  },
  models: [
    {
      id: 'm1',
      levelTag: '範文一（A1–A2 程度｜每段 100–120 字）',
      para1Plain: "Parks are important places in our daily lives, and different parks have different styles. First, Park A is located in a sunny open space under a bright sky. It features fun playground equipment, slides, climbing bars, and soft ground mats. Therefore, children can have fun on the playground, climb high, and play on the slide safely. On the other hand, Park B is characterized by many tall trees, green plants, and a big grass area. In this quiet place, people can take a walk, fly a kite, or walk the dog in the fresh air. In short, both parks are great places to visit for different kinds of fun.",
      para1Formatted: "Parks are important places in our daily lives, and different parks have different styles. <strong>First</strong>, Park A <mark>is located in a sunny open space</mark> under a bright sky. It <mark>features</mark> fun playground equipment, slides, climbing bars, and soft ground mats. <strong>Therefore</strong>, children can have fun on the playground, climb high, and play on the slide safely. <strong>On the other hand</strong>, Park B <mark>is characterized by</mark> many tall trees, green plants, and a big grass area. In this quiet place, people can take a walk, fly a kite, or walk the dog in the fresh air. <strong>In short</strong>, both parks are great places to visit for different kinds of fun.",
      para1Zh: "公園在我們的日常生活中是重要的地方，而不同的公園有不同的樣貌。首先，公園 A 位於明亮天空下的陽光開闊空間。它具備好玩的遊樂器材、溜滑梯、攀爬架與柔軟地墊。因此，孩子們可以在遊樂場玩得開心、爬得很高，並安全地玩溜滑梯。另一方面，公園 B 的特色是有許多高大的樹木、綠色植物與一片大草地。在這個安靜的地方，人們可以在新鮮空氣中散步、放風箏或遛狗。總而言之，兩座公園都是值得造訪的好去處，能帶來不同種類的樂趣。",
      para2Plain: "In my opinion, an ideal park should have both a fun playground and many big trees. My main reason is that people of different ages need different activities. For example, kids can play frisbee, run around, or play on the slide in the sunny area. Meanwhile, parents and older people can sit on benches, rest under the tall trees, and enjoy the cool air. In addition, families can have a nice picnic on the soft grass together on weekends. All in all, a park with both exciting games and green nature is truly the best place for families to spend happy time together.",
      para2Formatted: "<mark>In my opinion, an ideal park should</mark> have both a fun playground and many big trees. <mark>My main reason is that</mark> people of different ages need different activities. <strong>For example</strong>, kids can play frisbee, run around, or play on the slide in the sunny area. <strong>Meanwhile</strong>, parents and older people can sit on benches, rest under the tall trees, and enjoy the cool air. <strong>In addition</strong>, families can have a nice picnic on the soft grass together on weekends. <strong>All in all</strong>, a park with both exciting games and green nature <mark>is truly the best place for families to spend happy time together</mark>.",
      para2Zh: "依我之見，一座理想的公園應該同時擁有好玩的遊樂場與許多大樹。我的主要原因是不同年齡層的人需要不同的活動。舉例來說，小孩可以在陽光區玩飛盤、到處跑跳或玩溜滑梯。同時，父母與長輩可以坐在長椅上、在高大樹木下休息並享受涼爽空氣。此外，全家人週末還能一起在柔軟的草地上愉快野餐。總結來說，一座兼具刺激遊戲與綠色自然的公園，真的是家人一起度過快樂時光的最佳場所。"
    },
    {
      id: 'm2',
      levelTag: '範文二（A2–B1 程度｜每段 120–150 字）',
      para1Plain: "Stepping into different parks is like entering different worlds with unique charms. To begin with, Park A is located in a bright, wide area with very few trees. It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats. Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely. In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors.",
      para1Formatted: "Stepping into different parks is like entering different worlds with unique charms. <strong>To begin with</strong>, Park A <mark>is located in a bright, wide area</mark> with very few trees. It <mark>features</mark> colorful playground structures, twin slides, and metal climbing frames over dark safety mats. <strong>Because of</strong> these facilities, <mark>it is a wonderful place for children to have fun on the playground and build physical skills safely</mark>. <strong>In contrast</strong>, Park B <mark>is characterized by</mark> lush trees, neat leafy bushes, and winding paths across an open lawn. The park <mark>boasts</mark> rich greenery and fresh air, which <mark>makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully</mark>. <strong>Clearly</strong>, Park A and Park B offer very different experiences for visitors.",
      para1Zh: "走進不同的公園，就像進入擁有獨特魅力的不同世界。首先，公園 A 位於明亮寬廣的區域，樹木很少。它以色彩豐富的遊樂設施、雙滑梯與深色安全地墊上方的金屬攀爬架為特色。因為這些設施，對孩子們而言，這是個能在遊樂場盡情玩樂並安全培養體能的好地方。相對地，公園 B 的特色是擁有茂密的樹木、整齊的枝葉灌木以及橫跨開闊草坪的蜿蜒步道。這座公園擁有豐富的綠意與新鮮空氣，讓當地居民能平靜地遛狗、放風箏或玩飛盤。顯然，公園 A 與公園 B 為遊客提供了截然不同的體驗。",
      para2Plain: "From my perspective, an ideal park should combine lively play areas with spacious, shaded green space. The main reason is that a well-balanced park supports both physical health and emotional well-being for the whole community. Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed.",
      para2Formatted: "<mark>From my perspective, an ideal park should</mark> combine lively play areas with spacious, shaded green space. <mark>The main reason is that</mark> a well-balanced park supports both physical health and emotional well-being for the whole community. <strong>Specifically</strong>, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. <strong>Moreover</strong>, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. <strong>Furthermore</strong>, an open grassy field would be great for weekend picnics. <strong>Ultimately</strong>, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed.",
      para2Zh: "從我的觀點來看，一座理想的公園應該將充滿活力的遊樂區與寬敞遮蔭的綠地結合在一起。主要原因在於，規劃均衡的公園能同時支持整個社區的身體健康與心理福祉。具體來說，當全家人一起造訪時，孩子們可以在活潑的區域玩溜滑梯、攀爬架或玩飛盤，而祖父母與父母則能在高大樹木的涼爽樹蔭下於長椅放鬆。此外，寬敞安全的步道讓人們能自在地遛狗、慢跑或與鄰居聊天。再者，開闊的草地很適合作為週末野餐的場地。最終，這樣用心規劃的公園將成為每個人都感到受歡迎且神清氣爽的最愛聚會場所。"
    }
  ],
  sentences: [
    // ---------- 範文一（A1-A2）逐句拆解 ----------
    {
      modelId: 'm1', modelTitle: '範文一（A1–A2 程度）', pNum: 1, sNum: 1,
      en: "Parks are important places in our daily lives, and different parks have different styles.",
      zh: "公園在我們的日常生活中是重要的地方，而不同的公園有不同的樣貌。",
      chunks: [
        { text: "Parks are important places in our daily lives,", role: "背景鋪陳（點出公園的重要性）", type: "c2" },
        { text: "and different parks have different styles.", role: "第一段主題句（點出公園樣貌各異）", type: "c1" }
      ],
      grammar: "使用對等連接詞 <strong>and</strong> 連接兩個簡單句，由「日常重要性（Background）」自然過渡到「不同公園有不同風格（Topic Sentence）」。",
      vocabIds: []
    },
    {
      modelId: 'm1', modelTitle: '範文一（A1–A2 程度）', pNum: 1, sNum: 2,
      en: "First, Park A is located in a sunny open space under a bright sky. It features fun playground equipment, slides, climbing bars, and soft ground mats.",
      zh: "首先，公園 A 位於明亮天空下的陽光開闊空間。它具備好玩的遊樂器材、溜滑梯、攀爬架與柔軟地墊。",
      chunks: [
        { text: "First, Park A is located in a sunny open space under a bright sky.", role: "順序轉折 + 場景位置句型（is located in）", type: "c1" },
        { text: "It features fun playground equipment, slides, climbing bars, and soft ground mats.", role: "特色句型（features + 多項設施並列）", type: "c3" }
      ],
      grammar: "1. <strong>First</strong> 引導第一座公園的描寫；<strong>be located in...</strong> 表示「位於…」。<br>2. <strong>equipment</strong> 為不可數名詞，後方用 <code>A, B, C, and D</code> 平行列舉圖 A 設施。",
      vocabIds: ['y111_ext_190', 'y111_ext_191']
    },
    {
      modelId: 'm1', modelTitle: '範文一（A1–A2 程度）', pNum: 1, sNum: 3,
      en: "Therefore, children can have fun on the playground, climb high, and play on the slide safely.",
      zh: "因此，孩子們可以在遊樂場玩得開心、爬得很高，並安全地玩溜滑梯。",
      chunks: [
        { text: "Therefore,", role: "因果轉折副詞（因此）", type: "c2" },
        { text: "children can have fun on the playground, climb high, and play on the slide safely.", role: "情態助動詞 can + 三個並列動詞片語 + 副詞 safely", type: "c1" }
      ],
      grammar: "<strong>Therefore</strong> 承接前句的遊樂設施與安全地墊，推論出孩子們能安心遊玩的結果；句尾副詞 <strong>safely</strong> 修飾動作。",
      vocabIds: []
    },
    {
      modelId: 'm1', modelTitle: '範文一（A1–A2 程度）', pNum: 1, sNum: 4,
      en: "On the other hand, Park B is characterized by many tall trees, green plants, and a big grass area. In this quiet place, people can take a walk, fly a kite, or walk the dog in the fresh air. In short, both parks are great places to visit for different kinds of fun.",
      zh: "另一方面，公園 B 的特色是有許多高大的樹木、綠色植物與一片大草地。在這個安靜的地方，人們可以在新鮮空氣中散步、放風箏或遛狗。總而言之，兩座公園都是值得造訪的好去處，能帶來不同種類的樂趣。",
      chunks: [
        { text: "On the other hand, Park B is characterized by many tall trees, green plants, and a big grass area.", role: "對比轉折 + 特色句型（is characterized by）", type: "c2" },
        { text: "In this quiet place, people can take a walk, fly a kite, or walk the dog in the fresh air.", role: "環境指代 + 三項戶外活動（take a walk, fly a kite, walk the dog）", type: "c1" },
        { text: "In short, both parks are great places to visit for different kinds of fun.", role: "總結轉折 In short + 第一段結論句", type: "c3" }
      ],
      grammar: "1. <strong>On the other hand</strong> 引出與 Park A 不同的自然公園特色；<strong>is characterized by</strong> 意為「以…為特色」。<br>2. <strong>In short</strong> 作段末總結，呼應不同公園各有樂趣。",
      vocabIds: ['y111_ext_192']
    },
    {
      modelId: 'm1', modelTitle: '範文一（A1–A2 程度）', pNum: 2, sNum: 5,
      en: "In my opinion, an ideal park should have both a fun playground and many big trees. My main reason is that people of different ages need different activities.",
      zh: "依我之見，一座理想的公園應該同時擁有好玩的遊樂場與許多大樹。我的主要原因是不同年齡層的人需要不同的活動。",
      chunks: [
        { text: "In my opinion, an ideal park should have both a fun playground and many big trees.", role: "OREO — O（提出核心主張：both A and B）", type: "c1" },
        { text: "My main reason is that people of different ages need different activities.", role: "OREO — R（說明理由：that 引導名詞子句當主詞補語）", type: "c2" }
      ],
      grammar: "1. <strong>both A and B</strong>：同時兼顧 A 與 B。<br>2. <strong>My main reason is that + 完整子句</strong>：清楚帶出支持主張的核心原因。",
      vocabIds: []
    },
    {
      modelId: 'm1', modelTitle: '範文一（A1–A2 程度）', pNum: 2, sNum: 6,
      en: "For example, kids can play frisbee, run around, or play on the slide in the sunny area. Meanwhile, parents and older people can sit on benches, rest under the tall trees, and enjoy the cool air. In addition, families can have a nice picnic on the soft grass together on weekends. All in all, a park with both exciting games and green nature is truly the best place for families to spend happy time together.",
      zh: "舉例來說，小孩可以在陽光區玩飛盤、到處跑跳或玩溜滑梯。同時，父母與長輩可以坐在長椅上、在高大樹木下休息並享受涼爽空氣。此外，全家人週末還能一起在柔軟的草地上愉快野餐。總結來說，一座兼具刺激遊戲與綠色自然的公園，真的是家人一起度過快樂時光的最佳場所。",
      chunks: [
        { text: "For example, kids can play frisbee, run around, or play on the slide in the sunny area.", role: "OREO — E（舉例說明 1：孩童在陽光區的活動）", type: "c2" },
        { text: "Meanwhile, parents and older people can sit on benches, rest under the tall trees, and enjoy the cool air.", role: "OREO — E（轉折 Meanwhile + 長輩與父母的樹蔭休憩）", type: "c3" },
        { text: "In addition, families can have a nice picnic on the soft grass together on weekends. All in all, a park with both exciting games and green nature is truly the best place for families to spend happy time together.", role: "OREO — E 補充（In addition）＋ OREO — O 總結（All in all）", type: "c1" }
      ],
      grammar: "運用 <strong>For example</strong>、<strong>Meanwhile</strong>、<strong>In addition</strong>、<strong>All in all</strong> 等轉承詞串聯舉例與總結，讓段落層次清楚流暢。",
      vocabIds: ['y111_ext_193']
    },

    // ---------- 範文二（A2-B1）逐句拆解 ----------
    {
      modelId: 'm2', modelTitle: '範文二（A2–B1 程度）', pNum: 1, sNum: 1,
      en: "Stepping into different parks is like entering different worlds with unique charms.",
      zh: "走進不同的公園，就像進入擁有獨特魅力的不同世界。",
      chunks: [
        { text: "Stepping into different parks", role: "動名詞片語當單數主詞（Hook 開頭）", type: "c1" },
        { text: "is like entering different worlds with unique charms.", role: "單數動詞 + 介系詞 like + 動名詞片語（明喻修辭）", type: "c2" }
      ],
      grammar: "<strong>Stepping into...</strong> 為動名詞片語當主詞，視為單數，後接單數動詞 <strong>is</strong>；<strong>like</strong> 在此為介系詞「像…一樣」，後接動名詞 <strong>entering</strong>。",
      vocabIds: ['y111_ext_194', 'y111_ext_195']
    },
    {
      modelId: 'm2', modelTitle: '範文二（A2–B1 程度）', pNum: 1, sNum: 2,
      en: "To begin with, Park A is located in a bright, wide area with very few trees. It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats. Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely.",
      zh: "首先，公園 A 位於明亮寬廣的區域，樹木很少。它以色彩豐富的遊樂設施、雙滑梯與深色安全地墊上方的金屬攀爬架為特色。因為這些設施，對孩子們而言，這是個能在遊樂場盡情玩樂並安全培養體能的好地方。",
      chunks: [
        { text: "To begin with, Park A is located in a bright, wide area with very few trees.", role: "起手轉折 + 場景位置句型（is located in）", type: "c1" },
        { text: "It features colorful playground structures, twin slides, and metal climbing frames over dark safety mats.", role: "特色句型（features）＋ 遊樂設施與安全地墊細節", type: "c2" },
        { text: "Because of these facilities, it is a wonderful place for children to have fun on the playground and build physical skills safely.", role: "因果連接詞片語 Because of + 功能定位句型（a wonderful place for sb to V）", type: "c3" }
      ],
      grammar: "1. <strong>Because of + 名詞片語</strong>（= because + 子句）：因為這些設施。<br>2. 套用 <code>...is a great/wonderful place for [someone] to [do something]</code> 說明功能與效益。",
      vocabIds: ['y111_ext_190', 'y111_ext_196', 'y111_ext_197', 'y111_ext_198', 'y111_ext_199', 'y111_ext_200', 'y111_ext_201']
    },
    {
      modelId: 'm2', modelTitle: '範文二（A2–B1 程度）', pNum: 1, sNum: 3,
      en: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn. The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully. Clearly, Park A and Park B offer very different experiences for visitors.",
      zh: "相對地，公園 B 的特色是擁有茂密的樹木、整齊的枝葉灌木以及橫跨開闊草坪的蜿蜒步道。這座公園擁有豐富的綠意與新鮮空氣，讓當地居民能平靜地遛狗、放風箏或玩飛盤。顯然，公園 A 與公園 B 為遊客提供了截然不同的體驗。",
      chunks: [
        { text: "In contrast, Park B is characterized by lush trees, neat leafy bushes, and winding paths across an open lawn.", role: "對比轉折 In contrast + 進階特色句型（is characterized by）", type: "c2" },
        { text: "The park boasts rich greenery and fresh air, which makes it ideal for local residents to walk the dog, fly a kite, or play frisbee peacefully.", role: "boasts 亮點句型 + 非限定關代 which 引導結果子句（make it ideal for sb to V）", type: "c1" },
        { text: "Clearly, Park A and Park B offer very different experiences for visitors.", role: "總結轉折 Clearly + 第一段結論句", type: "c3" }
      ],
      grammar: "1. <strong>is characterized by</strong> 與 <strong>boasts</strong> 皆可用來描寫公園特色，後者語氣更凸顯亮點。<br>2. 非限定關係代名詞 <strong>which</strong> 指代前面整件事，接 <code>makes it ideal for local residents to V...</code>。",
      vocabIds: ['y111_ext_202', 'y111_ext_192', 'y111_ext_203', 'y111_ext_204', 'y111_ext_205', 'y111_ext_206', 'y111_ext_207', 'y111_ext_208']
    },
    {
      modelId: 'm2', modelTitle: '範文二（A2–B1 程度）', pNum: 2, sNum: 4,
      en: "From my perspective, an ideal park should combine lively play areas with spacious, shaded green space. The main reason is that a well-balanced park supports both physical health and emotional well-being for the whole community.",
      zh: "從我的觀點來看，一座理想的公園應該將充滿活力的遊樂區與寬敞遮蔭的綠地結合在一起。主要原因在於，規劃均衡的公園能同時支持整個社區的身體健康與心理福祉。",
      chunks: [
        { text: "From my perspective, an ideal park should combine lively play areas with spacious, shaded green space.", role: "OREO — O（表達觀點：From my perspective + combine A with B）", type: "c1" },
        { text: "The main reason is that a well-balanced park supports both physical health and emotional well-being for the whole community.", role: "OREO — R（解釋理由：兼顧身心健康與社區福祉）", type: "c2" }
      ],
      grammar: "1. <strong>From my perspective</strong> 為表達觀點的高分片語（= In my opinion）。<br>2. <strong>combine A with B</strong>：將 A 與 B 結合；<strong>both... and...</strong> 連接 physical health 與 emotional well-being。",
      vocabIds: ['y111_ve1_04', 'y111_ext_209', 'y111_ext_210', 'y111_ext_211', 'y111_ext_201', 'y111_ext_212', 'y111_ext_213']
    },
    {
      modelId: 'm2', modelTitle: '範文二（A2–B1 程度）', pNum: 2, sNum: 5,
      en: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees. Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics. Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed.",
      zh: "具體來說，當全家人一起造訪時，孩子們可以在活潑的區域玩溜滑梯、攀爬架或玩飛盤，而祖父母與父母則能在高大樹木的涼爽樹蔭下於長椅放鬆。此外，寬敞安全的步道讓人們能自在地遛狗、慢跑或與鄰居聊天。再者，開闊的草地很適合作為週末野餐的場地。最終，這樣用心規劃的公園將成為每個人都感到受歡迎且神清氣爽的最愛聚會場所。",
      chunks: [
        { text: "Specifically, when families visit together, children can play on the slide, climb frames, or play frisbee in an active zone, while grandparents and parents relax on benches in the cool shade of tall trees.", role: "OREO — E（Specifically 具體展開：孩童活動 while 長輩與父母樹蔭休憩）", type: "c2" },
        { text: "Moreover, wide and safe paths allow people to walk the dog, jog, or chat with neighbors comfortably. Furthermore, an open grassy field would be great for weekend picnics.", role: "OREO — E（遞進轉折 Moreover / Furthermore 補充步道與草地用途）", type: "c3" },
        { text: "Ultimately, such a thoughtful park would become a favorite gathering spot where everyone feels welcome and refreshed.", role: "OREO — O（最終結論 Ultimately + where 引導關係副詞子句）", type: "c1" }
      ],
      grammar: "1. <strong>Specifically</strong>、<strong>Moreover</strong>、<strong>Furthermore</strong>、<strong>Ultimately</strong> 依序推進「舉例 → 補充 → 結論」的論證層次。<br>2. <strong>where everyone feels welcome and refreshed</strong>：關係副詞 <code>where</code> 修飾地點名詞 <code>a favorite gathering spot</code>。",
      vocabIds: ['y111_ve1_01', 'y111_ve1_02', 'y111_ve1_08', 'y111_ext_199', 'y111_ext_214', 'y111_ext_215', 'y111_ve1_04', 'y111_ext_216', 'y111_ext_217', 'y111_ext_218', 'y111_ext_219', 'y111_ext_220', 'y111_ext_221', 'y111_ext_222', 'y111_ext_223']
    }
  ],
  discourseModels: {
    m1: {
      levelTag: '範文一（A1–A2 程度）',
      overallStructure: "<strong>第一段（說明文結構：Background ＋ Topic Sentence ＋ Supporting Details ＋ Conclusion）</strong>客觀對比圖 A 與圖 B 特色；<strong>第二段（OREO 結構：Opinion → Reason → Example → Opinion）</strong>說明理想公園與理由。句型以簡單句與常見轉承詞為主，清楚好掌握。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段架構：說明文（描述圖 A 與圖 B 特色）",
          internalLogic: "• <strong>Background &amp; Topic Sentence：</strong>先點出公園在日常生活的重要性與不同公園的風格差異。<br>• <strong>Supporting Details：</strong>用 <strong>First</strong> 與 <strong>Therefore</strong> 描寫圖 A 的設施與安全遊玩；用 <strong>On the other hand</strong> 轉折描寫圖 B 的高大樹木、草地與 <code>fly a kite</code>、<code>walk the dog</code> 等活動。<br>• <strong>Conclusion：</strong>用 <strong>In short</strong> 總結兩座公園各有不同樂趣。"
        },
        {
          paraTitle: "第二段架構：OREO 結構（理想公園與理由）",
          internalLogic: "• <strong>O（Opinion）：</strong>以 <code>In my opinion, an ideal park should...</code> 提出兼具遊樂場與大樹的理想公園。<br>• <strong>R（Reason）：</strong>以 <code>My main reason is that...</code> 說明不同年齡層需要不同活動。<br>• <strong>E（Example）：</strong>用 <strong>For example</strong> 寫孩童活動、<strong>Meanwhile</strong> 寫長輩與父母樹蔭休息、<strong>In addition</strong> 補充週末草地野餐。<br>• <strong>O（Opinion 結論）：</strong>用 <strong>All in all</strong> 總結理想公園對家庭相處的價值。"
        }
      ]
    },
    m2: {
      levelTag: '範文二（A2–B1 程度）',
      overallStructure: "<strong>第一段（說明文結構：Hook ＋ Topic Sentence ＋ Supporting Details ＋ Conclusion）</strong>以 Hook 破題並對比圖 A 與圖 B；<strong>第二段（OREO 結構：Opinion → Reason → Example → Opinion）</strong>深入說明理想公園規劃與社區效益。轉承詞與句型變化更豐富。",
      paragraphsBreakdown: [
        {
          paraTitle: "第一段架構：說明文（描述圖 A 與圖 B 特色）",
          internalLogic: "• <strong>Hook &amp; Topic Sentence：</strong>以「走進不同公園像進入不同世界」吸睛破題並帶出差異。<br>• <strong>Supporting Details：</strong>用 <strong>To begin with</strong> 搭配 <code>is located in</code>、<code>features</code> 與 <strong>Because of</strong> 描寫圖 A 設施與安全效益；用 <strong>In contrast</strong> 搭配 <code>is characterized by</code>、<code>boasts</code> 與 <code>which</code> 子句描寫圖 B 景觀與居民活動。<br>• <strong>Conclusion：</strong>用 <strong>Clearly</strong> 收束兩者帶來的不同體驗。"
        },
        {
          paraTitle: "第二段架構：OREO 結構（理想公園與理由）",
          internalLogic: "• <strong>O（Opinion）：</strong>以 <code>From my perspective, an ideal park should...</code> 提出結合活力遊樂區與寬敞遮蔭綠地的主張。<br>• <strong>R（Reason）：</strong>以 <code>The main reason is that...</code> 說明均衡規劃能支持身心健康與社區福祉。<br>• <strong>E（Example）：</strong>用 <strong>Specifically</strong> 展開孩童與長輩父母的活動對比，再用 <strong>Moreover</strong> 與 <strong>Furthermore</strong> 補充步道與草地用途。<br>• <strong>O（Opinion 結論）：</strong>用 <strong>Ultimately</strong> 收束理想公園成為受歡迎聚會場所的願景。"
        }
      ]
    }
  }
};

  window.GSAT_YEARS = window.GSAT_YEARS || {};
  window.GSAT_YEARS['111'] = {
    meta: {
      year: '111',
      label: '111 學測英文',
      examName: '111學年度學科能力測驗・英文考科'
    },
    sectionsMeta: SECTIONS_META,
    vocabSeed: VOCAB_SEED,
    questionsData: QUESTIONS_DATA,
    passagesData: PASSAGES_DATA,
    translationData: TRANSLATION_DATA,
    essayData: ESSAY_DATA
  };
})();
