/* =========================================================
   INNORA · 開課玩家（火箭課）Multi-Persona & Credit Package Logic
   ========================================================= */

const BASE_SINGLE_PRICE = 1200; // 1 堂（2 小時）標準單堂價

const CREDIT_PACKAGES = [
  {
    count: 1,
    hours: 2,
    unitPrice: 1200,
    tag: "單堂體驗",
    goal: "先上 1 堂（2 小時）測試手感＋做出第一個小作品"
  },
  {
    count: 5,
    hours: 10,
    unitPrice: 1000,
    tag: "熱門入門 · 83 折",
    goal: "10 小時實戰：剛好做出 1 件完整專題或學習歷程成品"
  },
  {
    count: 15,
    hours: 30,
    unitPrice: 880,
    tag: "進階首選 · 73 折",
    goal: "30 小時深度累積：完成 3+ 件跨領域作品集與認證"
  },
  {
    count: 30,
    hours: 60,
    unitPrice: 750,
    tag: "最划算 · 63 折",
    goal: "60 小時全階護航：從國中小一路升階到高中／大學"
  }
];

const WHY_AI_STATS = [
  {
    stat: "每堂 2 小時",
    title: "單堂就能產出成品，1–30 堂彈性累積",
    desc: "不綁死單一課表！可先買 1 堂試水溫，或選擇 5／15／30 堂優惠包，堂數 2 年內有效並可跨分級使用。"
  },
  {
    stat: "3 年複利",
    title: "從國中小啟蒙到大學，作品集一路疊加",
    desc: "國小國中培養興趣與正確素養，高中產出學習歷程專題，大學直接對接實習專案，越早起步差距越大。"
  },
  {
    stat: "最高省 37%",
    title: "買越多單價越便宜，最低每堂只要 $750",
    desc: "單堂體驗 $1,200／堂（每小時 $600），30 堂成長包降至 $750／堂（每小時 $375），比實體補習班更划算。"
  }
];

const TIER_SYSTEM = [
  {
    id: "kids",
    level: "LV.1 啟蒙探索級｜國小・國中",
    title: "創意造物與 AI 正確素養",
    stage: "建議規劃：1 堂體驗起步 → 5–15 堂累積作品（可選親子共學）",
    desc: "用遊戲、互動漫畫與生活小工具點燃興趣，建立「不抄襲、會驗證、懂安全」的 AI 思考習慣。",
    outcome: "階段成果：個人互動小遊戲＋故事作品頁＋Lv.1 認證證書"
  },
  {
    id: "highschool",
    level: "LV.2 專題實戰級｜高中職",
    title: "跨領域專題與 108 課綱學習歷程",
    stage: "建議規劃：5 堂做出 1 份完整學習歷程 → 15 堂衝刺多元表現",
    desc: "將各學科痛點或社團需求結合 AI 自動化與知識庫，產出真正可展示的軟體原型與完整歷程檔案。",
    outcome: "階段成果：可 Demo 專題原型＋學習歷程完整 PDF＋認證證書"
  },
  {
    id: "college",
    level: "LV.3 系統職涯級｜大學・準新鮮人",
    title: "商業級 AI 工作流與履歷實戰",
    stage: "建議規劃：5 堂做出履歷專案 → 15–30 堂建立完整 AI 作品集",
    desc: "深入 API 串接、RAG 檢索增強與多代理協作，做出能量化省時或創造價值的可部署作品。",
    outcome: "階段成果：GitHub / 作品集專案＋面試 STAR 講解架構"
  }
];

const PORTFOLIO_PREVIEW_DATA = {
  docBadge: "108 課綱｜多元表現／自主學習成果完整範例（5 堂 10 小時紮實產出）",
  title: "《高一物理・化學錯題診斷與個人化類題生成 AI 助手》",
  meta: "作者：高二 林同學（社會組跨領域實作）｜累計時數：5 堂（10 小時）｜認證編號：INN-HS-2026-0842",
  stamp: "✓ INNORA × 大牌講師雙認證\n含完整歷程 PDF 匯出模板",
  motivation:
    "每次段考前訂正理科錯題都要花 3 小時重抄筆記，直接問通用聊天機器人又常給出超出課綱範圍的解法。因此我透過 5 堂火箭課（10 小時）從零設計一個「只根據高中課綱知識庫回答、且會反問我觀念」的專屬複習助手。",
  flowNodes: [
    "1. 輸入錯題與我的錯誤選項",
    "2. AI 讀取高中課綱知識庫",
    "3. 診斷觀念盲點（不直接給答案）",
    "4. 生成 2 題相似變形練習題"
  ],
  stepsSummary: [
    "第 1–2 堂（4 小時）：界定「蘇格拉底式引導」規則，避免 AI 直接吐出答案導致無效學習。",
    "第 3–4 堂（4 小時）：建立系統 Prompt 與單元知識檔案，實測 15 題高一化學錯題並記錄準確率。",
    "第 5 堂（2 小時）：加入錯誤紀錄表格匯出功能，完成 3 分鐘專題操作展示影片與反思定稿。"
  ],
  reflection:
    "【卡關與突破紀錄】初期測試時 AI 出現「化學計量單位換算幻覺」，命中率僅 60%。經大牌講師指導，我把計算步驟拆分成「先列公式 → 檢查單位 → 最後算數字」三段式結構化指令，並加入驗證規則，正確率提升至 93%。這段除錯歷程也成為我自主學習報告中最核心的反思亮點。",
  reviewerTags: [
    "✓ 看得見獨立問題意識",
    "✓ 有具體測試數據與除錯歷程",
    "✓ 展現 AI 素養而非盲目複製",
    "✓ 二階面試極易延伸提問"
  ]
};

const PERSONAS = {
  kids: {
    label: "國小／國中生視角",
    tagShort: "國小／國中生版",
    strategy:
      "對應招生策略：採用「每堂 2 小時・1/5/15/30 堂買越多越便宜」機制，用 1 堂低門檻 ($1,200) 或免費試玩破除初次付費阻力，並搭配「親子共學」與 Lv.1–Lv.3 路線讓家長安心加購多堂包。",
    eyebrow: "給國小・國中生的 AI 冒險課｜每堂 2 小時・1/5/15/30 堂自由選",
    title: "不用背程式語法，第 1 堂 2 小時就做出你的 AI 遊戲與角色！",
    subtitle:
      "把天馬行空的點子變成真的能玩、能分享給同學炫耀的作品。可以先選 1 堂體驗，喜歡再升級 5／15／30 堂一路學到高中；爸媽也能選「親子共學」半價一起上！",
    highlights: [
      "⏱️ 每堂 2 小時，堂數越多單堂最低 $750",
      "👨‍👩‍👧 支援「父母＋孩子」親子共學",
      "🎮 第 1 堂就能帶走實作小作品"
    ],
    primaryCta: "選購堂數 / 請爸媽幫我報名",
    secondaryCta: "先搶免費體驗課（試上再買）",
    trustNote: "已有超過 1,200 位國中小同學與親子家庭完成作品・堂數 2 年內皆有效",
    cardTag: "Lv.1 AI 冒險玩家組",
    cardTitle: "INNORA AI 火箭課（國中小分級）",
    cardOutcome: "每堂 2 小時高互動實作，可依興趣購買 1、5、15 或 30 堂，一路從國小國中銜接到大學。",
    deliverables: [
      "買 1 堂（2h）：完成你的第一個 AI 互動角色與四格漫畫",
      "買 5 堂（10h）：做出完整的網頁小遊戲＋個人作品展示頁",
      "買 15–30 堂（30–60h）：跨階累積多項專題，直通 Lv.2 高中學習歷程"
    ],
    priceLabel: "多堂優惠最低價（單堂 2 小時）",
    cardPriceCurrentHtml: "NT$ 750<small> / 堂起</small>",
    cardPriceOriginal: "單堂標準價 NT$ 1,200",
    priceBadge: "1 / 5 / 15 / 30 堂可選・親子共學",
    routeSubtitle: "先用 1 堂或免費體驗打破「直接買高價課」的猶豫，再用階梯堂數優惠把長期價值放大",
    routeSteps: [
      {
        step: "STEP 01 · 從哪裡看到",
        title: "YouTube Shorts / 校園科普體驗",
        channel: "觸及管道：短影音作品展示 × 國中社團體驗課",
        desc: "不講艱深理論，直接看同年齡學長姐做出來的 AI 遊戲有多帥，點擊進入專屬任務頁。"
      },
      {
        step: "STEP 02 · 為什麼報名",
        title: "可以先買 1 堂試水溫，不怕被綁死",
        channel: "轉換鉤子：1 堂 $1,200 低門檻起步＋看清 30 堂分級藍圖",
        desc: "以前怕花大錢踩雷？現在 1 堂（2 小時）就能親身體驗大牌講師教學，滿意後再一次入手 5/15/30 堂享最低 63 折。"
      },
      {
        step: "STEP 03 · 怎麼付錢",
        title: "一鍵傳 LINE 給爸媽 or 超商代碼繳費",
        channel: "破除卡點：家長代付說服頁＋親子共學半價",
        desc: "選好堂數與「親子共學」後按一鍵傳給爸媽；想自己用零用錢買 1 堂或 5 堂也能直接到 7-11／全家付現。"
      }
    ],
    showcaseTitle: "看看之前的國中小同學，上完課都做出了什麼！",
    showcaseSubtitle: "不用先學寫程式，這些都是真實 10–15 歲學員在課堂累積的成品結果。",
    showcaseItems: [
      {
        student: "小六・林同學",
        hours: "5 堂（10 小時）完成",
        title: "《星際勇者 AI 英文單字闖關遊戲》",
        desc: "把最討厭背的學校英文單字做成 RPG 怪物對戰遊戲，答對單字才能發動大絕招！",
        result: "成果：回家主動把單字庫擴充到 300 字，還帶去學校讓全班同學搶著玩。",
        quote: "「原來做遊戲跟背單字可以一起完成，老師教的方法超容易懂！」"
      },
      {
        student: "國二・陳同學",
        hours: "5 堂（10 小時）完成",
        title: "《台灣夜市文化互動雙語繪本網站》",
        desc: "用 AI 生成插畫角色與雙語導覽故事，設計成手機滑一滑就能點選互動的網頁繪本。",
        result: "成果：直接拿去參加校內資訊創意競賽獲得佳作，成為第一件個人代表作。",
        quote: "「以前只會用 AI 查資料，現在我自己做出一個網站了！」"
      },
      {
        student: "國一・王同學＆王媽媽（親子共學）",
        hours: "親子共學 5 堂",
        title: "《沖繩五天四夜 AI 家庭旅遊＋記帳小幫手》",
        desc: "媽媽和孩子一起分工設計指令與互動頁面，自動依預算和家人喜好排出行程表。",
        result: "成果：王媽媽學會如何引導孩子正確提問與查證資料，親子溝通變得更有共同話題。",
        quote: "「以前怕小孩沉迷電腦，一起上完課才知道怎麼陪他善用 AI！」— 王媽媽"
      }
    ],
    roadmapTitle: "買 15 堂或 30 堂怎麼用？從國中小一路用到大學的分級路線！",
    roadmapSubtitle: "購買的堂數不限單一階段，孩子升上高中或大學可繼續扣堂數上進階課，買越多單堂越划算。",
    currentTierId: "kids",
    showPortfolioPreview: false,
    curriculumKicker: "從第 1 堂到第 30 堂的實戰進度（每堂 2 小時）",
    curriculumTitle: "每堂 2 小時都有具體產出，堂數越多作品越完整",
    curriculumSubtitle: "專為 10–15 歲注意力節奏設計，每堂課結束都帶走看得到的成果。",
    modules: [
      {
        hours: "第 1 堂（2 小時入門）",
        title: "召喚你的 AI 創意夥伴與提問素養",
        desc: "第一堂就能學會用自然語言跟 AI 協作，做出專屬角色設定與四格漫畫，同時學會查證不輕信。",
        output: "產出：專屬 AI 角色卡＋四格漫畫短篇"
      },
      {
        hours: "第 2–5 堂（累計 10 小時）",
        title: "零程式打造互動小遊戲與網頁",
        desc: "把角色變成真的能玩的遊戲關卡、計分系統與音效，完成你的第一個完整個人專題網站。",
        output: "產出：手機與電腦都能玩的網頁遊戲＋發表簡報"
      },
      {
        hours: "第 6–30 堂（進階累積）",
        title: "跨學科 AI 專題與 Lv.2 無縫銜接",
        desc: "結合英語學習、科展探索與生活工具開發多件代表作，升國中／高中直接銜接學習歷程課程。",
        output: "產出：個人 AI 作品集＋Lv.1/Lv.2 雙認證證書"
      }
    ],
    hookBadge: "給同學與家長的零風險試水溫",
    hookTitle: "還不確定要買幾堂？先免費預約「60 分鐘試玩課」",
    hookDesc: "留下聯絡方式即可參加周末免費線上體驗（歡迎爸媽在旁邊一起聽），覺得孩子有興趣再選擇 1 堂或 5/15/30 堂方案。",
    hookBullets: [
      "現場帶孩子做出第一隻會動的遊戲角色",
      "課後加贈「給爸媽看的 Lv.1–Lv.3 學習地圖簡報」",
      "試聽後 48 小時內購課加贈額外學習資源包"
    ],
    hookFormTitle: "搶先卡位免費試玩課",
    hookNameLabel: "同學或家長的稱呼",
    hookContactLabel: "Email 或 LINE ID（寄送試玩教室連結）",
    hookSubmitBtn: "免費領取試玩名額",
    proofTitle: "為什麼大牌 AI 老師的課，國中小也能聽得懂？",
    proofSubtitle: "把業界最頂尖的技術，翻譯成連小五生都能快樂動手的遊戲化語言。",
    proofs: [
      {
        tag: "彈性堂數不浪費",
        title: "1 堂起買，跨年級也能繼續扣堂數",
        desc: "擔心一次買太多沒上完？堂數 2 年內有效，從國小買的堂數升國中、高中進階班都能繼續用。"
      },
      {
        tag: "親子共學超推薦",
        title: "父母半價一起上，回家共同語言聊不完",
        desc: "選擇「親子共學雙人座」，爸媽只要加價 50% 就能一起進教室學，同步學會怎麼陪伴孩子用 AI。"
      },
      {
        tag: "大牌師資＋小班助教",
        title: "業界頂尖講師領銜＋步驟圖卡不卡關",
        desc: "大牌老師帶來最新 AI 工具視野，搭配兒童教學助教即時協助，保證每個孩子都做得出來。"
      }
    ],
    checkoutTitle: "自由挑選 1 / 5 / 15 / 30 堂（買越多單價越便宜）",
    checkoutSubtitle: "每堂 2 小時！可選「單人」、「親子共學」或「同學團報」，沒信用卡也能傳給爸媽或超商付。",
    plans: [
      {
        id: "solo",
        name: "學生個人上課",
        meta: "標準堂數單價（1 堂 $1,200 → 30 堂降至 $750／堂）",
        multiplier: 1,
        badge: null
      },
      {
        id: "parent_child",
        name: "父母＋孩子「親子共學」雙人座",
        meta: "爸媽一起上只要半價（總價 × 1.5，平均每人單堂最低只要 NT$ 563！）",
        multiplier: 1.5,
        badge: "家長最愛 · 爸媽半價陪學"
      },
      {
        id: "duo",
        name: "同學兩人同行揪團",
        meta: "找同學或兄弟姊妹一起報，兩人皆享額外 9 折（總價 × 1.8）",
        multiplier: 1.8,
        badge: "兩人同行再打 9 折"
      }
    ],
    defaultCredit: 5,
    defaultMethod: "parent",
    availableMethods: ["parent", "cvs", "linepay", "card"],
    faqTitle: "國中小同學＆家長最常問的問題",
    faqs: [
      {
        q: "1 堂課 2 小時，買 5 堂、15 堂、30 堂有使用期限嗎？",
        a: "所有堂數自購買日起 2 年內皆有效！建議可以先上 1 堂體驗，或直接買 5 堂做出一個完整作品；若買 15 或 30 堂，還能一路跨足國小國中到高中的進階課程。"
      },
      {
        q: "父母完全不懂科技或程式，選「親子共學」會不會跟不上？",
        a: "完全不會！親子共學就是設計給「零基礎家長＋孩子」的，父母只需加價 50% 即可獲得完整雙人席次與陪學手冊，上完課還能把 AI 用在自己的工作與生活上。"
      },
      {
        q: "我沒有信用卡，怎麼買堂數？",
        a: "您可以選「請爸媽幫忙付款」傳送專屬連結給家長結帳；若購買金額在 NT$ 20,000 以下（1／5／15 堂），也可以選「超商代碼繳費」去 7-11 或全家付現金。"
      }
    ]
  },

  highschool: {
    label: "高中生視角",
    tagShort: "高中生版",
    strategy:
      "對應招生策略：明確對齊「1 堂體驗 ($1,200) → 5 堂產出完整學習歷程 (10h) → 15/30 堂多件備審作品」；頁面直接展示學習歷程成品樣貌並提供家長代付／超商代碼。",
    eyebrow: "給高中生的 Lv.2 AI 實戰課｜每堂 2 小時・5 堂完成學習歷程",
    title: "每堂 2 小時實戰開發：5 堂做出能放進學習歷程的 AI 專題檔案！",
    subtitle:
      "先買 1 堂體驗大牌講師實力，或直接入手 5 堂實戰包（每堂省 $200），10 小時帶走「專題原型＋除錯數據＋108 課綱完整歷程 PDF」，底下直接看做完的樣子！",
    highlights: [
      "⏱️ 每堂 2 小時，買越多單堂最低 $750",
      "📂 5 堂剛好完成 1 份學習歷程成品",
      "🧑‍🤝‍🧑 兩人同行揪團每人再打 9 折"
    ],
    primaryCta: "選購堂數 / 傳給爸媽代付",
    secondaryCta: "先看學習歷程做完的樣子",
    trustNote: "已協助全台 40+ 所高中同學產出自主學習與二階備審亮點專題",
    cardTag: "Lv.2 高中學習歷程組",
    cardTitle: "INNORA AI 火箭課（高中升學實戰）",
    cardOutcome: "每堂 2 小時，依需求買 1／5／15／30 堂。5 堂即可完成一份審查委員看得懂的高分歷程報告。",
    deliverables: [
      "買 1 堂（2h）：完成專題企劃書＋第一個 AI 自動化原型",
      "買 5 堂（10h）：產出完整學習歷程 PDF 成品＋測試數據＋認證證書",
      "買 15–30 堂（30–60h）：累積跨科多件作品，高中堂數可延續至大學 Lv.3"
    ],
    priceLabel: "多堂優惠最低價（單堂 2 小時）",
    cardPriceCurrentHtml: "NT$ 750<small> / 堂起</small>",
    cardPriceOriginal: "單堂標準價 NT$ 1,200",
    priceBadge: "5 堂做完學習歷程・支援代付/超商",
    routeSubtitle: "用「1 堂體驗降門檻、5 堂完成學習歷程、15–30 堂深耕備審」解決一次花大錢的猶豫",
    routeSteps: [
      {
        step: "STEP 01 · 從哪裡看到",
        title: "IG Reels / Threads / 校內免費科普演講",
        channel: "觸及管道：學習歷程成品對比 × 校園演講掃碼",
        desc: "直接展示「普通 AI 心得報告 vs. 5 堂課做出的實戰學習歷程」差別，一眼看出含金量。"
      },
      {
        step: "STEP 02 · 為什麼報名",
        title: "1 堂就能先試上，5 堂把學習歷程搞定",
        channel: "轉換鉤子：學習歷程成品預覽＋彈性堂數制",
        desc: "不確定適不適合就先買 1 堂（2 小時 $1,200）驗貨；想直接衝刺高一高二自主學習，選 5 堂（每堂只要 $1,000）剛剛好。"
      },
      {
        step: "STEP 03 · 怎麼付錢",
        title: "爸媽一鍵代付 / 超商繳費 / 揪同學再 9 折",
        channel: "破除卡點：結帳頁支援超商與分期",
        desc: "點「請爸媽幫忙付款」自動產出家長說服頁；自己用零用錢報 1 堂或 5 堂也能直接去 7-11／全家印代碼付款。"
      }
    ],
    showcaseTitle: "往屆高中學員，累積 5–15 堂後都做出了什麼專題？",
    showcaseSubtitle: "文組、理組都有代表作，重點在於「解決真實生活或學科問題」的完整脈絡。",
    showcaseItems: [
      {
        student: "高二・張同學（自然組）",
        hours: "5 堂（10 小時）完成",
        title: "《高中生物實驗數據異常診斷 AI 助手》",
        desc: "把生物實驗常見誤差數據建立成檢索知識庫，輸入實驗結果就能比對可能變因並提供修正建議。",
        result: "成果：延伸發展為校內探究與實作專題，獲選校內成果展優良作品。",
        quote: "「老師教我怎麼把測試失敗的紀錄也寫進報告，評審老師反而最喜歡這段！」"
      },
      {
        student: "高二・李同學（社會組）",
        hours: "5 堂（10 小時）完成",
        title: "《假新聞與媒體識讀多角度查核工具》",
        desc: "設計結構化 Prompt 流程，自動把同一則時事新聞拆解為不同立場來源與待查核事實點。",
        result: "成果：直接納入個人「多元表現綜整心得」核心案例，展現跨領域數位人文素養。",
        quote: "「原本以為文組跟 AI 沒關係，這堂課讓我做出比資工組更特別的題目！」"
      },
      {
        student: "高一・黃同學",
        hours: "15 堂（30 小時）累積",
        title: "《社團企劃自動化＋雙語單字記憶系統》",
        desc: "從 1 堂體驗開始，後來跟同學團報 15 堂，陸續做出社團公關文案工具與個人化英文複習助手。",
        result: "成果：高一上、下學期兩份自主學習計畫都獲得校內推薦優良範例。",
        quote: "「找同學一起團報兩個人都再打 9 折，分攤下來每堂不到 800 塊超值！」"
      }
    ],
    roadmapTitle: "高中購買的 15／30 堂，升大學也能繼續用！",
    roadmapSubtitle: "高中做完學習歷程後若還有剩餘堂數，上大學可以直接拿來上 Lv.3 實習履歷與 RAG 系統課程。",
    currentTierId: "highschool",
    showPortfolioPreview: true,
    portfolioSectionSubtitle: "不只教你做作品，選購 5 堂實戰包即可在老師帶領下產出這份標準學習歷程成品！",
    curriculumKicker: "依堂數進階的高中實戰路線（每堂 2 小時）",
    curriculumTitle: "1 堂出原型、5 堂完成學習歷程、15–30 堂打造備審軍火庫",
    curriculumSubtitle: "對齊 108 課綱自主學習與多元表現需求，每堂課都留下清楚的實作截圖與數據紀錄。",
    modules: [
      {
        hours: "第 1 堂（2 小時快速起步）",
        title: "業界級 AI 思維與不撞題題目原型",
        desc: "大牌 AI 老師帶你挑出「結合目標科系、不撞題」的專題題目，當堂做出第一版可互動原型。",
        output: "產出：專題企劃書＋初版 AI 原型"
      },
      {
        hours: "第 2–5 堂（累計 10 小時）",
        title: "專題深化、除錯測試與學習歷程定稿",
        desc: "串接知識庫與自動化工具，刻意進行準確率實測與幻覺修正，最後套用模板寫出高質感歷程 PDF。",
        output: "產出：完整學習歷程 PDF 成品＋雙認證證書"
      },
      {
        hours: "第 6–30 堂（跨領域進階）",
        title: "多件代表作累積與二階模擬面試",
        desc: "針對小論文、科展或不同志願科系打造多件專題，並進行一對多教授模擬口試演練。",
        output: "產出：多件備審專案＋二階面試實戰力"
      }
    ],
    hookBadge: "高中生最推入坑方式 · 先試聽或直接買 1 堂體驗",
    hookTitle: "先領取「高分學習歷程模板」＋預約免費體驗課",
    hookDesc: "擔心線上課跟想像不同？先免費領取學習歷程排版模板與免費試聽名額，滿意再從 1 堂或 5 堂開始！",
    hookBullets: [
      "免費帶走「高分 AI 學習歷程檔案排版模板」",
      "現場聽業界 AI 大神拆解 108 課綱最加分的專題題型",
      "兩人同行團報 5 堂以上，每人單堂最低只要 NT$ 675 起"
    ],
    hookFormTitle: "立即領取體驗席次＋學習歷程模板",
    hookNameLabel: "你的名字（或暱稱）",
    hookContactLabel: "Email 或 LINE ID（寄送模板與教室連結）",
    hookSubmitBtn: "免費領取體驗與模板",
    proofTitle: "大牌 AI 老師親授，給高中生的三大實戰價值",
    proofSubtitle: "不只是「教你怎麼問 ChatGPT」，而是用彈性堂數把業界方法論化為你的升學武器。",
    proofs: [
      {
        tag: "堂數彈性無壓力",
        title: "先買 1 堂試水溫，5 堂剛好交出一份歷程",
        desc: "不用擔心一次買一大包沒時間上！段考前暫停，段考後繼續約課，2 年內彈性安排。"
      },
      {
        tag: "看得到做完的樣子",
        title: "專題成品＋反思結構一次到位",
        desc: "從問題意識、架構圖、數據測試截圖到反思段落全部幫你規劃好，交出去直接亮眼。"
      },
      {
        tag: "結帳零障礙",
        title: "超商代碼＋一鍵請爸媽代付＋同學團報再 9 折",
        desc: "1 堂、5 堂都能直接去超商付現；若是 15 或 30 堂長期包，可一鍵傳給爸媽用信用卡 0 利率分期。"
      }
    ],
    checkoutTitle: "選擇購買堂數（1 / 5 / 15 / 30 堂）與付款方式",
    checkoutSubtitle: "每堂 2 小時！最推薦高中生選「5 堂實戰包」剛好完成學習歷程；揪同學同行每人再打 9 折。",
    plans: [
      {
        id: "solo",
        name: "高中生個人上課",
        meta: "依購買堂數計價（1 堂 $1,200 → 5 堂 $1,000／堂 → 30 堂 $750／堂）",
        multiplier: 1,
        badge: null
      },
      {
        id: "duo",
        name: "同學兩人同行揪團",
        meta: "揪 1 位同學一起上，兩人皆享額外 9 折（總價 × 1.8，等於每人再省 10%！）",
        multiplier: 1.8,
        badge: "最受歡迎 · 兩人皆再享 9 折"
      }
    ],
    defaultCredit: 5,
    defaultMethod: "parent",
    availableMethods: ["parent", "cvs", "linepay", "card"],
    faqTitle: "高中生最常問的問題",
    faqs: [
      {
        q: "我是文組／社會組的高中生，建議買幾堂？",
        a: "建議先選「5 堂實戰包（共 10 小時）」，剛好足夠從零決定題目、完成一個跨領域 AI 工具原型、做完測試除錯並產出完整的 108 課綱學習歷程 PDF。如果只想先試試看老師教法，也可以先買 1 堂（2 小時 $1,200）！"
      },
      {
        q: "高一買 15 或 30 堂，遇到段考或社團忙的時候怎麼辦？",
        a: "不用擔心！堂數購買後 2 年內有效，採彈性預約上課，段考週可以自由排開，剩下的堂數高二、高三甚至上大學都能繼續用來學進階內容。"
      },
      {
        q: "買 15 堂或 30 堂金額比較高，沒有信用卡怎麼辦？",
        a: "你可以點選右方「請爸媽幫忙付款」，傳送給家長看的專用頁面（支援信用卡 3/6 期 0 利率分期）；如果是買 1 堂、5 堂或 15 堂單人包，也都能直接用超商代碼付現金。"
      }
    ]
  },

  college: {
    label: "大學生視角",
    tagShort: "大學生版",
    strategy:
      "對應招生策略：強調每堂 2 小時的高密度商業技術實戰；1 堂即可做成微型自動化工具、5 堂做出完整 RAG 履歷專案、15–30 堂建立全套 GitHub 作品集；支援 LINE Pay 與學生 0 利率分期。",
    eyebrow: "給大學生的 Lv.3 AI 實戰課｜每堂 2 小時・1/5/15/30 堂彈性選",
    title: "別讓履歷只寫「熟悉 ChatGPT」：每堂 2 小時累積企業想看的 AI 專案！",
    subtitle:
      "大牌 AI 業界老師親自帶做！可以單買 1 堂學特定工作流，或入手 5／15／30 堂優惠包（最低每堂 $750），做出可部署、可放進 GitHub 與實習面試 Demo 的自動化系統。",
    highlights: [
      "⏱️ 每堂 2 小時，買越多單堂最低 $750",
      "🚀 5 堂產出完整可部署 RAG / Agent 專案",
      "⚡ 支援 LINE Pay / 超商 / 0 利率分期"
    ],
    primaryCta: "選購堂數・搶佔實戰席次",
    secondaryCta: "免費領取：大學生 AI 專案前導課",
    trustNote: "涵蓋商管、資工、設計與人文社科大學生・滿意度 4.9 / 5.0",
    cardTag: "Lv.3 大學職涯衝刺組",
    cardTitle: "INNORA AI 火箭課（大學職涯實戰）",
    cardOutcome: "不講大學通識課聽得到的廢話，每 2 小時就實作一個商業級模組，堂數自由搭配。",
    deliverables: [
      "買 1 堂（2h）：帶走 1 套立即可用的 AI 自動化工作流／Prompt 系統",
      "買 5 堂（10h）：完成 1 個可寫進履歷與 GitHub 的 RAG／Agent 專案",
      "買 15–30 堂（30–60h）：建立 3–6 個跨領域實戰作品＋面試模擬指導"
    ],
    priceLabel: "多堂優惠最低價（單堂 2 小時）",
    cardPriceCurrentHtml: "NT$ 750<small> / 堂起</small>",
    cardPriceOriginal: "單堂標準價 NT$ 1,200",
    priceBadge: "支援 LINE Pay / 超商 / 室友團報 9 折",
    routeSubtitle: "針對大學生「自己決定、重視投資報酬率」的彈性購課路線：1 堂驗貨、5 堂出履歷作品",
    routeSteps: [
      {
        step: "STEP 01 · 從哪裡看到",
        title: "Threads / Dcard / 校內黑客松與職涯社團",
        channel: "觸及管道：實習面試經驗分享 × 大牌講師技術拆解",
        desc: "不賣焦慮，直接給你看企業面試官如何區分「只會聊天的 AI 使用者」與「能做自動化系統的實戰人才」。"
      },
      {
        step: "STEP 02 · 為什麼報名",
        title: "單堂 $1,200 無痛驗貨，5 堂把作品集建起來",
        channel: "轉換鉤子：買越多越便宜＋組員團報再 9 折",
        desc: "先看往屆實習上榜作品，可以只買 1 堂試手感，或跟專題組員一起報 5／15 堂直接省下數千元。"
      },
      {
        step: "STEP 03 · 怎麼付錢",
        title: "LINE Pay 秒結帳 / 超商付現 / 信用卡分期",
        channel: "破除卡點：彈性支付不吃土",
        desc: "打工族可選 1 或 5 堂用 LINE Pay／超商結帳；買 15 或 30 堂可享信用卡 0 利率分期，每月負擔極低。"
      }
    ],
    showcaseTitle: "往屆大學學員累積堂數後做出來的履歷成果",
    showcaseSubtitle: "無論資工或非資工科系，重點是做出「能解決商業痛點且有量化成效」的作品。",
    showcaseItems: [
      {
        student: "資工大三・許同學",
        hours: "5 堂（10 小時）完成",
        title: "《實習職缺與個人履歷自動匹配 RAG Agent》",
        desc: "串接職缺資料與個人專案庫，自動分析技能落差並生成客製化 Cover Letter 與面試模擬題庫。",
        result: "成果：放進 GitHub 置頂後，成功取得兩家軟體新創公司暑期實習面試邀請。",
        quote: "「面試官直接問我這套 Agent 怎麼解決幻覺，我把課堂學的評估指標講出來就過了！」"
      },
      {
        student: "企管大四・吳同學",
        hours: "5 堂（10 小時）完成",
        title: "《電商競品萬筆評論 AI 洞察自動化工作流》",
        desc: "運用無代碼自動化工具結合結構化輸出，將競品評論自動分類為痛點標籤並產出週報圖表。",
        result: "成果：作為行銷實習投遞作品集，面試現場 3 分鐘 Demo 驚豔部門主管。",
        quote: "「不用自己硬啃 Python，商管背景也能做出比別人強十倍的數據分析流程！」"
      },
      {
        student: "視傳大二・林同學",
        hours: "15 堂（30 小時）累積",
        title: "《設計接案需求訪談與報價規格自動生成器》",
        desc: "從 1 堂課試聽後跟室友團報 15 堂，陸續做出客戶需求整理工具、報價單生成器與風格提案助手。",
        result: "成果：接案溝通來回次數減半，成功拿下三個品牌設計外包案，學費直接回本十倍。",
        quote: "「每堂 2 小時完全不拖泥帶水，做完就能直接拿去接案用！」"
      }
    ],
    roadmapTitle: "INNORA 三階全路徑的職涯實戰階梯（Lv.3）",
    roadmapSubtitle: "可依目標彈性購買堂數，從單點自動化技巧一路進化到完整系統架構師思維。",
    currentTierId: "college",
    showPortfolioPreview: false,
    curriculumKicker: "依堂數進階的大學技術實戰藍圖（每堂 2 小時）",
    curriculumTitle: "1 堂學工作流、5 堂出履歷專案、15–30 堂全面武裝作品集",
    curriculumSubtitle: "無論你是資工想加速開發，還是商管／文組想做數位轉型專案，都有對應實作路徑。",
    modules: [
      {
        hours: "第 1 堂（2 小時單點突破）",
        title: "結構化輸出與商業級 AI 工作流",
        desc: "大牌講師揭密企業真正花錢買單的自動化技巧，第 1 堂就能帶走一個提高報告與開發效率的實戰流程。",
        output: "產出：可執行的自動化 AI 工作流"
      },
      {
        hours: "第 2–5 堂（累計 10 小時）",
        title: "從零建置可部署 RAG / Agent 履歷專案",
        desc: "動手串接 API、檢索知識庫與評估指標，克服幻覺與穩定度問題，並完成履歷量化文案與 3 分鐘 Demo。",
        output: "產出：GitHub / 作品集完整專案＋STAR 面試稿"
      },
      {
        hours: "第 6–30 堂（深度系統與面試）",
        title: "多代理協作架構與接案／實習衝刺",
        desc: "涵蓋產品化部署、成本控管與跨領域多專案累積，並由業界講師進行 1對1 作品集健檢。",
        output: "產出：全套職涯作品集＋Lv.3 實戰認證"
      }
    ],
    hookBadge: "先驗貨再付費 · 大學生專屬免費前導課",
    hookTitle: "免費參加 60 分鐘「AI 自動化專案拆解」＋領取工具清單",
    hookDesc: "怕線上課太水、教太淺？先免費領取前導實作課與 2026 AI 開發資源庫，聽完覺得值再從 1 堂或 5 堂入手。",
    hookBullets: [
      "拆解 3 個最容易拿到實習面試的 AI 作品集題目",
      "免費領取 Prompt 結構化測試表與 API 串接速查表",
      "揪室友或組員團報 5 堂以上，每人單堂最低 NT$ 675 起"
    ],
    hookFormTitle: "領取前導實戰課與資源包",
    hookNameLabel: "你的稱呼",
    hookContactLabel: "學校信箱或常用 Email / LINE",
    hookSubmitBtn: "免費領取前導課連結",
    proofTitle: "為什麼不自己看免費 YouTube 就好？",
    proofSubtitle: "免費影片讓你學會零碎操作，大牌 AI 老師每堂 2 小時的實戰幫你省下 20 小時踩坑時間。",
    proofs: [
      {
        tag: "直接對接一線業界標準",
        title: "請到平時約不到的一線 AI 大牌導師",
        desc: "省去過時教學與錯誤示範，直接學業界正在用的工作流、除錯方法與產品化思維。"
      },
      {
        tag: "堂數彈性 CP 值極高",
        title: "1 堂就能上、30 堂最低每小時 $375",
        desc: "比起動輒數萬元綁約的軟體補習班，INNORA 讓你依自己的課表與預算彈性買堂數。"
      },
      {
        tag: "學生友善付款",
        title: "支援 LINE Pay / 超商代碼 / 0 利率分期",
        desc: "用打工或生活費就能投資自己，揪室友或專題組員一起報每人還能再打 9 折。"
      }
    ],
    checkoutTitle: "選擇購買堂數（1 / 5 / 15 / 30 堂）與付款方式",
    checkoutSubtitle: "每堂 2 小時！想先體驗可選 1 堂，想做出履歷代表作推薦 5 堂實戰包。",
    plans: [
      {
        id: "solo",
        name: "大學生個人上課",
        meta: "依購買堂數計價（1 堂 $1,200 → 5 堂 $1,000／堂 → 30 堂 $750／堂）",
        multiplier: 1,
        badge: null
      },
      {
        id: "duo",
        name: "室友／組員兩人同行",
        meta: "兩人同行皆享額外 9 折優惠（總價 × 1.8，每人再省 10%！）",
        multiplier: 1.8,
        badge: "最受歡迎 · 兩人皆再享 9 折"
      }
    ],
    defaultCredit: 5,
    defaultMethod: "linepay",
    availableMethods: ["linepay", "cvs", "card", "parent"],
    faqTitle: "大學生最常問的問題",
    faqs: [
      {
        q: "非資工系（商管、設計、文學院）適合買幾堂？",
        a: "沒問題！課程採用「無代碼／低代碼＋API 雙軌制」。建議先買 5 堂實戰包（10 小時），剛好能完成一個結合你本科專業的 AI 自動化作品集專案。"
      },
      {
        q: "如果一開始只買 1 堂，之後想補差額升級 5 堂或 15 堂可以嗎？",
        a: "可以！第 1 堂上完 7 天內決定加購 5／15／30 堂包，都可以直接享對應的多堂優惠單價，不會讓您多花錢。"
      },
      {
        q: "時間撞到期中期末或打工怎麼辦？",
        a: "堂數 2 年內皆有效且採彈性選課，期中期末週可暫停約課，並附帶高畫質錄影回放與助教提問群。"
      }
    ]
  },

  parents: {
    label: "爸媽安心視角",
    tagShort: "爸媽看的版本",
    strategy:
      "對應招生策略：用「每堂 2 小時・1/5/15/30 堂彈性制度＋2 年有效可跨階使用」消除家長怕買了浪費的焦慮；同時提供「親子共學半價」與 0 利率分期／7 天退費保障。",
    eyebrow: "給家長的安心指南｜每堂 2 小時・可選 1/5/15/30 堂一路學到大學",
    title: "先買 1 堂試試看，還是直接讓孩子從國中小一路進修到大學？由您彈性決定！",
    subtitle:
      "我們不做強迫綁約十萬元的補習班。INNORA 採透明的「堂數制（每堂 2 小時）」：可先買 1 堂體驗或 5 堂完成一份專題，也能選 15／30 堂最低每堂 $750 陪孩子從 Lv.1 一路升階到大學！也歡迎爸媽選擇「親子共學」一起學。",
    highlights: [
      "⏱️ 每堂 2 小時・1/5/15/30 堂彈性購買",
      "📈 堂數 2 年有效・國中小可跨階用到高中大學",
      "👨‍👩‍👧 支援「親子共學」＋7 天無條件退費"
    ],
    primaryCta: "挑選合適堂數（含親子共學）",
    secondaryCta: "先為孩子預約免費體驗說明會",
    trustNote: "累計超過 3,000 組家庭信任・支援信用卡 0 利率分期・開立正式電子發票",
    cardTag: "家長安心首選",
    cardTitle: "INNORA AI 火箭課（彈性堂數 × 分級保障）",
    cardOutcome: "買越多單堂越便宜（$1,200 → $750／堂），未用完堂數隨時可跨階使用，絕不浪費。",
    deliverables: [
      "1 堂體驗（2h）：確認孩子興趣與大牌講師教學品質",
      "5 堂專題（10h）：帶回 1 件完整實作作品＋高中學習歷程範例級報告",
      "15–30 堂（30–60h）：從國小國中到高中大學的完整分級成長護航"
    ],
    priceLabel: "多堂優惠最低價（單堂 2 小時）",
    cardPriceCurrentHtml: "NT$ 750<small> / 堂起</small>",
    cardPriceOriginal: "單堂標準價 NT$ 1,200",
    priceBadge: "親子共學半價・支援 0 利率分期",
    routeSubtitle: "專為家長疑慮設計：不必一次花大錢冒險，可小額試水溫，確認有效再享受多堂大折扣",
    routeSteps: [
      {
        step: "保障 01 · 彈性堂數不綁約",
        title: "1 堂就能試，買 15/30 堂可跨年級使用",
        channel: "2 年有效期＋每堂 2 小時剛剛好",
        desc: "不像傳統電腦補習班一次綁一年。家長可以先買 1 堂讓孩子試水溫，或選 5 堂做出成品，甚至買 30 堂一路從國中用到高中。"
      },
      {
        step: "保障 02 · 看得見真實成果",
        title: "往屆學員完成品＋學習歷程範例公開檢視",
        channel: "下方直接檢視各年級真實成品",
        desc: "每次階段課結束，家長都能收到孩子的線上作品連結、思考反思紀錄與正式雙認證證書。"
      },
      {
        step: "保障 03 · 親子共學與零風險退費",
        title: "爸媽半價陪學＋7 天無條件退費＋0 利率分期",
        channel: "LINE Pay / 信用卡 3-6 期 0 利率",
        desc: "推薦「親子共學」方案讓爸媽一起看懂 AI；15／30 堂提供信用卡分期減輕一次負擔，且全面享有 7 天退費保障。"
      }
    ],
    showcaseTitle: "讓家長最放心的證明：往屆學員完成品真實案例",
    showcaseSubtitle: "不論孩子目前是國小、國中還是高中，透過 5–15 堂實戰都能帶回讓父母驕傲的成果。",
    showcaseItems: [
      {
        student: "小六・林同學",
        hours: "5 堂（10 小時）Lv.1",
        title: "《AI 英文單字闖關遊戲》— 從被動背單字變主動設計關卡",
        desc: "孩子把課本單字結合故事劇情做成遊戲，為了讓同學過關反而自己查了上百個單字與例句。",
        result: "家長回饋：「第一次看到他不用催就主動打開電腦複習英文，成就感差好多！」",
        quote: "產出：可實際遊玩的網頁小遊戲＋單字知識庫"
      },
      {
        student: "國一・王媽媽＆孩子（親子共學）",
        hours: "親子共學 5 堂",
        title: "《家庭旅遊 AI 行程與預算規劃小幫手》",
        desc: "媽媽和孩子一起學怎麼對 AI 下指令、怎麼抓出 AI 給錯的景點營業時間，共同完成一套出遊工具。",
        result: "家長回饋：「終於不是我禁止他用電腦，而是我們母子有共通語言一起研究 AI！」",
        quote: "產出：親子共創小工具＋家庭 AI 安全使用公約"
      },
      {
        student: "高二・林同學",
        hours: "5 堂（10 小時）Lv.2",
        title: "《高一物理化學錯題診斷 AI 助手》— 完整寫進學習歷程",
        desc: "不只做出能幫助自己考前複習的軟體，更完整記錄了「如何修正 AI 計算錯誤」的除錯歷程。",
        result: "家長回饋：「原本煩惱高二自主學習不知道寫什麼，這份成果連學校老師都稱讚！」",
        quote: "產出：完整 108 課綱學習歷程 PDF 檔案＋結業證書"
      }
    ],
    roadmapTitle: "為什麼我們設計了「國中小 → 高中 → 大學」分級制度？",
    roadmapSubtitle: "買 15 堂或 30 堂包可跨階段扣堂數！讓孩子從啟蒙到升學都有穩定且專業的引路人。",
    currentTierId: "parents",
    showPortfolioPreview: true,
    portfolioSectionSubtitle: "只要 5 堂課（10 小時），高中階段的孩子就能產出這份 108 課綱「學習歷程檔案」真實成品：",
    curriculumKicker: "給家長看的透明堂數進階藍圖（每堂 2 小時）",
    curriculumTitle: "孩子上 1 堂、5 堂、15–30 堂，分別會學到什麼？",
    curriculumSubtitle: "課程結合「AI 素養建立」、「動手實作專題」與「成果表達」，遠離無效填鴨。",
    modules: [
      {
        hours: "第 1 堂（2 小時入門）",
        title: "建立正確 AI 思考力並做出初版成品",
        desc: "教孩子如何辨別 AI 錯誤資訊、保護隱私，並把 AI 當成研究助手而非偷懶工具，當堂帶走一個小作品。",
        output: "家長可見成果：第一個 AI 創意作品＋素養觀念"
      },
      {
        hours: "第 2–5 堂（累計 10 小時）",
        title: "完成一個解決真實問題的完整專題",
        desc: "在助教即時協助下，孩子完成小遊戲、學科錯題助手或互動網頁，並學會驗證與修正 AI 錯誤。",
        output: "家長可見成果：可操作作品＋學習歷程等級報告"
      },
      {
        hours: "第 6–30 堂（長線進修）",
        title: "跨年級升級 Lv.2／Lv.3 與成果發表",
        desc: "依孩子年級累積多件代表作，升高中時可直接轉換成備審亮點與二階面試自信表達力。",
        output: "家長可見成果：多件作品集＋雙認證結業證書"
      }
    ],
    hookBadge: "歡迎家長先陪孩子一起免費試聽",
    hookTitle: "想先了解課程品質？預約「家長說明＋孩子免費體驗課」",
    hookDesc: "留下您的聯絡方式，我們將寄送完整分級簡章與各堂數方案說明給您審閱，並附上免費線上體驗連結。",
    hookBullets: [
      "領取《給家長的 AI 素養與 108 課綱應用白皮書》PDF",
      "獲得 60 分鐘免費實作體驗席次（講師親自互動）",
      "專人 LINE 客服解答堂數分配、分級與親子共學疑問"
    ],
    hookFormTitle: "索取完整簡章與免費試聽連結",
    hookNameLabel: "家長稱呼（例如：林媽媽／陳先生）",
    hookContactLabel: "Email 或 LINE ID（寄送簡章用）",
    hookSubmitBtn: "免費索取簡章與試聽",
    proofTitle: "為什麼選擇 INNORA 彈性堂數制，而不是坊間昂貴年約補習班？",
    proofSubtitle: "把每一分教育預算花在刀口上：買多省多、彈性排課、成果看得見。",
    proofs: [
      {
        tag: "大牌師資・高性價比",
        title: "每堂 2 小時最低只要 $750（平均每小時 $375）",
        desc: "不用綁十萬元年約！先選 1 堂或 5 堂確認孩子喜歡，再買 15／30 堂享最低 63 折，還能刷卡 0 利率分期。"
      },
      {
        tag: "親子共學最佳選擇",
        title: "爸媽半價一起學，回家才真正幫得上忙",
        desc: "選擇「親子共學雙人座」，家長不僅能了解孩子的學習狀況，自己也能學會用 AI 處理文書與生活任務。"
      },
      {
        tag: "透明售後保障",
        title: "2 年有效期＋完整回放＋7 天無條件退費",
        desc: "若孩子遇到段考或臨時有事，可免費改期或看錄影回放；所有堂數皆享 7 天無條件退費保障。"
      }
    ],
    checkoutTitle: "為孩子挑選堂數（1 / 5 / 15 / 30 堂）｜透明優惠・安心保障",
    checkoutSubtitle: "強烈推薦「5 堂實戰包」或「15／30 堂跨階成長包」，搭配「親子共學」讓父母半價陪孩子一起懂 AI！",
    plans: [
      {
        id: "parent_child",
        name: "父母＋孩子「親子共學」雙人座",
        meta: "1 位孩子＋1 位家長一起上（家長享半價：總價 × 1.5，平均每人每堂最低 $563！）",
        multiplier: 1.5,
        badge: "家長最推薦 · 陪孩子一起懂 AI"
      },
      {
        id: "solo",
        name: "孩子單人上課",
        meta: "標準堂數單價（1 堂 $1,200 → 5 堂 $1,000／堂 → 30 堂 $750／堂）",
        multiplier: 1,
        badge: null
      },
      {
        id: "duo",
        name: "兩位孩子／同學同行",
        meta: "兄弟姊妹或揪同學兩人同行皆再享 9 折（總價 × 1.8）",
        multiplier: 1.8,
        badge: "兩人同行再打 9 折"
      }
    ],
    defaultCredit: 15,
    defaultMethod: "card",
    availableMethods: ["linepay", "card", "cvs"],
    faqTitle: "家長最關心的問題",
    faqs: [
      {
        q: "如果買了 15 堂或 30 堂，孩子沒時間一次上完怎麼辦？",
        a: "堂數自購買日起 2 年內有效，採彈性排課！建議平日課業忙時每月上 2 堂、寒暑假密集衝刺 4–6 堂，剩餘堂數在升上國中、高中後還能直接用來上更高階的課程。"
      },
      {
        q: "買 15 堂或 30 堂可以分期付款嗎？",
        a: "可以！選擇「信用卡付款」時，5 堂以上即可享 3 期 0 利率，15 堂與 30 堂更支援最高 6 期 0 利率（例如 30 堂單人包每期只要 NT$ 3,750），減輕一次支出的壓力。"
      },
      {
        q: "如果上了第 1 堂發現孩子真的沒興趣，剩下的堂數可以退嗎？",
        a: "購買後 7 天內享無條件退費保障；超過 7 天若因特殊原因無法繼續，未使用的剩餘堂數皆可依規範辦理轉讓（給弟妹或親友）或按比例退費，完全零風險。"
      }
    ]
  }
};

const METHOD_META = {
  parent: {
    label: "請爸媽幫忙付款",
    icon: "👨‍👩‍👧",
    title: "請爸媽幫忙付款",
    sub: "一鍵生成給爸媽看的說服頁與付款連結"
  },
  cvs: {
    label: "超商代碼繳費",
    icon: "🏪",
    title: "超商代碼繳費",
    sub: "7-11 / 全家現金繳費（上限 $20,000）"
  },
  linepay: {
    label: "LINE Pay / 街口支付",
    icon: "💚",
    title: "LINE Pay / 街口支付",
    sub: "綁定金融卡或帳戶 10 秒付款"
  },
  card: {
    label: "信用卡付款（0 利率分期）",
    icon: "💳",
    title: "信用卡（支援 3 / 6 期 0 利率）",
    sub: "Visa / Master / JCB，大堂數輕鬆分期"
  }
};

const FLASH_DISCOUNT_RATE = 0.1; // 限時 3 天額外再 9 折（再省 10%）
const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;
const FLASH_STORAGE_KEY = "innora_rocket_flash_deadline_v1";

// App State
const state = {
  persona: "highschool",
  creditCount: 5,
  plan: "solo",
  method: "parent",
  cvsCode: null,
  flashActive: true
};

function formatTWD(amount) {
  return `NT$ ${Math.round(amount).toLocaleString("zh-TW")}`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

function getPersonaUrl(personaKey) {
  const url = new URL(window.location.href);
  url.searchParams.set("role", personaKey);
  return url.toString();
}

function calculatePricing(creditObj, planObj) {
  const tierSubtotal = Math.round(creditObj.count * creditObj.unitPrice * planObj.multiplier);
  const baseOriginalTotal = Math.round(creditObj.count * BASE_SINGLE_PRICE * planObj.multiplier);
  const tierSaved = Math.max(0, baseOriginalTotal - tierSubtotal);
  const flashDiscount = state.flashActive ? Math.round(tierSubtotal * FLASH_DISCOUNT_RATE) : 0;
  const total = tierSubtotal - flashDiscount;
  const saved = tierSaved + flashDiscount;
  const divisor = planObj.id === "duo" ? 2 : planObj.id === "parent_child" ? 2 : 1;
  const perPersonPerClass = Math.round(total / creditObj.count / divisor);
  const perClassTotal = Math.round(total / creditObj.count);
  return { total, tierSubtotal, tierSaved, flashDiscount, saved, perPersonPerClass, perClassTotal, divisor };
}

function buildParentShareText(data, creditObj, planObj, pricing) {
  const parentUrl = getPersonaUrl("parents");
  const isCoLearn = planObj.id === "parent_child";
  const extraLine = isCoLearn
    ? "而且這方案還可以「父母＋孩子一起親子共學」，爸媽只要半價就能一起學會怎麼用 AI！"
    : "他們堂數 2 年內有效（1/5/15/30 堂買越多單堂越便宜），還能從國中小一路跨階用到高中大學，也支援 0 利率分期！";
  const flashLine = state.flashActive
    ? "🔥 而且現在有「3 天限時早鳥加碼再 9 折」，過了三天優惠就沒了！"
    : "";
  return `爸媽～我想報名 INNORA 的 AI 實戰課程（每堂 2 小時，這次選「${creditObj.count} 堂・${planObj.name}」，總計 ${formatTWD(
    pricing.total
  )}，平均每堂 ${formatTWD(
    pricing.perPersonPerClass
  )}／人）！老師是業界大牌 AI 專家，上完會做出自己的專案作品跟拿認證證書。\n${flashLine}\n${extraLine}\n他們有專門寫給家長看的詳細課綱、學員作品跟 7 天退費保證頁面，你們可以先點這個連結看看：\n${parentUrl}`;
}

function renderPortfolioPreview(show) {
  const section = document.getElementById("portfolio-preview");
  section.hidden = !show;
  if (!show) return;

  const data = PERSONAS[state.persona];
  document.getElementById("portfolioSectionSubtitle").textContent =
    data.portfolioSectionSubtitle || "";

  const p = PORTFOLIO_PREVIEW_DATA;
  const sheet = document.getElementById("portfolioSheet");
  sheet.innerHTML = `
    <div class="portfolio-header">
      <div>
        <span class="portfolio-doc-badge">${p.docBadge}</span>
        <h3>${p.title}</h3>
        <div class="portfolio-meta">${p.meta}</div>
      </div>
      <div class="portfolio-stamp">${p.stamp.replace("\n", "<br />")}</div>
    </div>

    <div class="portfolio-body-grid">
      <div>
        <div class="portfolio-block">
          <h4>一、自主學習動機與問題意識</h4>
          <p>${p.motivation}</p>
        </div>

        <div class="portfolio-block">
          <h4>二、5 堂（10 小時）AI 實作架構與系統流程</h4>
          <div class="portfolio-flow">
            ${p.flowNodes
              .map((node, idx) =>
                idx < p.flowNodes.length - 1
                  ? `<span class="flow-node">${node}</span><span class="flow-arrow">→</span>`
                  : `<span class="flow-node">${node}</span>`
              )
              .join("")}
          </div>
          <ul style="margin-top: 12px;">
            ${p.stepsSummary.map((s) => `<li>${s}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div>
        <div class="portfolio-block">
          <h4>三、卡關紀錄與深度反思（審查最看重）</h4>
          <p>${p.reflection}</p>
        </div>

        <div class="portfolio-block">
          <h4>四、大學二階審查委員亮點檢核</h4>
          <p>經 INNORA 課程模板引導整理後，此份檔案具備以下高分要素：</p>
          <div class="reviewer-tags">
            ${p.reviewerTags.map((t) => `<span class="reviewer-tag">${t}</span>`).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderRoadmap(data) {
  document.getElementById("roadmapTitle").textContent = data.roadmapTitle;
  document.getElementById("roadmapSubtitle").textContent = data.roadmapSubtitle;

  document.getElementById("whyAiCards").innerHTML = WHY_AI_STATS.map(
    (item) => `
    <article class="why-ai-card">
      <div class="why-ai-stat">${item.stat}</div>
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
    </article>
  `
  ).join("");

  document.getElementById("tierCards").innerHTML = TIER_SYSTEM.map((tier) => {
    const isCurrent =
      data.currentTierId === tier.id ||
      (data.currentTierId === "parents" && tier.id === "kids");
    return `
      <article class="tier-card ${isCurrent ? "is-current-tier" : ""}">
        <span class="tier-level">${tier.level}${isCurrent ? " · 推薦起點" : ""}</span>
        <h3>${tier.title}</h3>
        <div class="tier-stage">${tier.stage}</div>
        <p>${tier.desc}</p>
        <div class="tier-outcome">${tier.outcome}</div>
      </article>
    `;
  }).join("");
}

function renderCreditOptions() {
  const container = document.getElementById("creditOptions");
  container.innerHTML = CREDIT_PACKAGES.map((pkg) => {
    const checked = state.creditCount === pkg.count ? "checked" : "";
    const effectiveUnit = state.flashActive
      ? Math.round(pkg.unitPrice * (1 - FLASH_DISCOUNT_RATE))
      : pkg.unitPrice;
    const savedPerPkg = (BASE_SINGLE_PRICE - effectiveUnit) * pkg.count;
    const priceHtml = state.flashActive
      ? `<span class="credit-strike">${formatTWD(pkg.unitPrice)}</span>${formatTWD(effectiveUnit)} <small>/ 堂 (限時再9折)</small>`
      : `${formatTWD(pkg.unitPrice)} <small>/ 堂</small>`;
    const saveText =
      savedPerPkg > 0
        ? `單人方案共現省 ${formatTWD(savedPerPkg)}`
        : "彈性體驗・無長期壓力";
    return `
      <label class="credit-option">
        <input type="radio" name="credit" value="${pkg.count}" ${checked} />
        <div class="credit-card-box">
          <div class="credit-top">
            <span class="credit-count">${pkg.count} 堂課</span>
            <span class="credit-tag">${pkg.tag}</span>
          </div>
          <div class="credit-hours">合計 ${pkg.hours} 小時（每堂 2 小時）</div>
          <div class="credit-per-unit">${priceHtml}</div>
          <div class="credit-save">${saveText}</div>
          <div class="credit-goal">${pkg.goal}</div>
        </div>
      </label>
    `;
  }).join("");

  container.querySelectorAll('input[name="credit"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.creditCount = Number(e.target.value);
      state.cvsCode = null;
      renderPlanOptions(PERSONAS[state.persona].plans);
      renderCheckoutSummary();
    });
  });
}

function renderPlanOptions(plans) {
  const container = document.getElementById("planOptions");
  if (!plans.some((p) => p.id === state.plan)) {
    state.plan = plans[0].id;
  }

  const creditObj =
    CREDIT_PACKAGES.find((c) => c.count === state.creditCount) || CREDIT_PACKAGES[1];

  container.innerHTML = plans
    .map((plan) => {
      const checked = state.plan === plan.id ? "checked" : "";
      const badgeHtml = plan.badge ? `<div class="plan-badge">${plan.badge}</div>` : "";
      const pricing = calculatePricing(creditObj, plan);
      const priceNote =
        plan.id === "solo"
          ? `<small>(${formatTWD(pricing.perClassTotal)}／堂)</small>`
          : `<small>(平均每人每堂只要 ${formatTWD(pricing.perPersonPerClass)})</small>`;
      return `
        <label class="plan-option">
          <input type="radio" name="plan" value="${plan.id}" ${checked} />
          <div class="plan-box">
            ${badgeHtml}
            <div class="plan-name">${plan.name}</div>
            <div class="plan-meta">${plan.meta}</div>
            <div class="plan-price">${formatTWD(pricing.total)} ${priceNote}</div>
          </div>
        </label>
      `;
    })
    .join("");

  container.querySelectorAll('input[name="plan"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.plan = e.target.value;
      state.cvsCode = null;
      renderCheckoutSummary();
    });
  });
}

function renderPersona(personaKey) {
  if (!PERSONAS[personaKey]) return;
  state.persona = personaKey;
  const data = PERSONAS[personaKey];

  document.body.setAttribute("data-persona", personaKey);

  document.querySelectorAll(".persona-tab").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.target === personaKey);
  });

  try {
    const url = new URL(window.location.href);
    url.searchParams.set("role", personaKey);
    window.history.replaceState({}, "", url);
  } catch (_) {
    // Ignore history errors
  }

  // Context bar
  document.getElementById("contextBadge").textContent = `目前檢視：${data.label}`;
  document.getElementById("contextStrategy").textContent = data.strategy;

  // Hero
  document.getElementById("heroEyebrow").textContent = data.eyebrow;
  document.getElementById("heroTitle").textContent = data.title;
  document.getElementById("heroSubtitle").textContent = data.subtitle;
  document.getElementById("heroHighlights").innerHTML = data.highlights
    .map((item) => `<span class="highlight-chip">${item}</span>`)
    .join("");
  document.getElementById("heroPrimaryCta").textContent = data.primaryCta;
  document.getElementById("heroSecondaryCta").textContent = data.secondaryCta;
  document.getElementById("heroTrustNote").textContent = data.trustNote;
  document.getElementById("headerCta").textContent =
    personaKey === "parents" ? "為孩子報名" : "立即報名";

  // Hero Value Card
  document.getElementById("cardTag").textContent = data.cardTag;
  document.getElementById("cardTitle").textContent = data.cardTitle;
  document.getElementById("cardOutcome").textContent = data.cardOutcome;
  document.getElementById("cardDeliverables").innerHTML = data.deliverables
    .map((item) => `<li>${item}</li>`)
    .join("");
  document.getElementById("cardPriceLabel").textContent = state.flashActive
    ? "限時 3 天加碼再 9 折（單堂 2 小時）"
    : data.priceLabel;
  document.getElementById("cardPriceCurrent").innerHTML = state.flashActive
    ? "NT$ 675<small> / 堂起</small>"
    : data.cardPriceCurrentHtml;
  document.getElementById("cardPriceOriginal").textContent = data.cardPriceOriginal;
  document.getElementById("cardPriceBadge").textContent = data.priceBadge;

  // Route Steps
  document.getElementById("routeSubtitle").textContent = data.routeSubtitle;
  document.getElementById("routeSteps").innerHTML = data.routeSteps
    .map(
      (step) => `
      <article class="route-card">
        <span class="route-step-num">${step.step}</span>
        <h3>${step.title}</h3>
        <div class="route-channel">${step.channel}</div>
        <p>${step.desc}</p>
      </article>
    `
    )
    .join("");

  // Showcase
  document.getElementById("showcaseTitle").textContent = data.showcaseTitle;
  document.getElementById("showcaseSubtitle").textContent = data.showcaseSubtitle;
  document.getElementById("showcaseCards").innerHTML = data.showcaseItems
    .map(
      (item) => `
      <article class="showcase-card">
        <div class="showcase-top">
          <span class="showcase-student">${item.student}</span>
          <span class="showcase-hours">${item.hours}</span>
        </div>
        <h3>${item.title}</h3>
        <p class="showcase-desc">${item.desc}</p>
        <div class="showcase-result">${item.result}</div>
        <blockquote class="showcase-quote">${item.quote}</blockquote>
      </article>
    `
    )
    .join("");

  // Portfolio Finished Preview
  renderPortfolioPreview(data.showPortfolioPreview);

  // Progression Roadmap & Why AI Matters
  renderRoadmap(data);

  // Curriculum
  document.getElementById("curriculumKicker").textContent = data.curriculumKicker;
  document.getElementById("curriculumTitle").textContent = data.curriculumTitle;
  document.getElementById("curriculumSubtitle").textContent = data.curriculumSubtitle;
  document.getElementById("curriculumModules").innerHTML = data.modules
    .map(
      (mod) => `
      <article class="module-card">
        <div class="module-hours">${mod.hours}</div>
        <h3>${mod.title}</h3>
        <p>${mod.desc}</p>
        <div class="module-output">${mod.output}</div>
      </article>
    `
    )
    .join("");

  // Free Trial Hook
  document.getElementById("hookBadge").textContent = data.hookBadge;
  document.getElementById("hookTitle").textContent = data.hookTitle;
  document.getElementById("hookDesc").textContent = data.hookDesc;
  document.getElementById("hookBullets").innerHTML = data.hookBullets
    .map((b) => `<li>${b}</li>`)
    .join("");
  document.getElementById("hookFormTitle").textContent = data.hookFormTitle;
  document.getElementById("hookNameLabel").textContent = data.hookNameLabel;
  document.getElementById("hookContactLabel").textContent = data.hookContactLabel;
  document.getElementById("hookSubmitBtn").textContent = data.hookSubmitBtn;
  document.getElementById("hookSuccess").hidden = true;

  // Proof
  document.getElementById("proofTitle").textContent = data.proofTitle;
  document.getElementById("proofSubtitle").textContent = data.proofSubtitle;
  document.getElementById("proofCards").innerHTML = data.proofs
    .map(
      (p) => `
      <article class="proof-card">
        <div class="proof-tag">${p.tag}</div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </article>
    `
    )
    .join("");

  // Checkout Header, Credits, Plans, Payment Methods
  document.getElementById("checkoutTitle").textContent = data.checkoutTitle;
  document.getElementById("checkoutSubtitle").textContent = data.checkoutSubtitle;
  document.getElementById("summaryPersonaTag").textContent = data.tagShort;

  state.creditCount = data.defaultCredit || 5;
  state.plan = data.plans[0].id;
  state.method = data.defaultMethod;
  state.cvsCode = null;

  renderCreditOptions();
  renderPlanOptions(data.plans);
  renderPaymentMethods(data.availableMethods);
  renderCheckoutSummary();

  // FAQ
  document.getElementById("faqTitle").textContent = data.faqTitle;
  document.getElementById("faqList").innerHTML = data.faqs
    .map(
      (item, idx) => `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>${item.q}</summary>
        <p>${item.a}</p>
      </details>
    `
    )
    .join("");
}

function renderPaymentMethods(availableKeys) {
  const container = document.getElementById("paymentMethods");
  container.innerHTML = availableKeys
    .map((key) => {
      const m = METHOD_META[key];
      const selectedClass = state.method === key ? "is-selected" : "";
      return `
        <button type="button" class="pay-method ${selectedClass}" data-method="${key}">
          <span class="pay-icon">${m.icon}</span>
          <span class="pay-text">
            <strong>${m.title}</strong>
            <small>${m.sub}</small>
          </span>
        </button>
      `;
    })
    .join("");

  container.querySelectorAll(".pay-method").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.method = btn.dataset.method;
      state.cvsCode = null;
      container.querySelectorAll(".pay-method").forEach((b) => {
        b.classList.toggle("is-selected", b === btn);
      });
      renderCheckoutSummary();
    });
  });
}

function renderCheckoutSummary() {
  const data = PERSONAS[state.persona];
  const creditObj =
    CREDIT_PACKAGES.find((c) => c.count === state.creditCount) || CREDIT_PACKAGES[1];
  const currentPlan = data.plans.find((p) => p.id === state.plan) || data.plans[0];
  const pricing = calculatePricing(creditObj, currentPlan);
  const priceText = formatTWD(pricing.total);

  document.getElementById("summaryCreditLabel").textContent = `${creditObj.count} 堂（共 ${creditObj.hours} 小時）`;
  document.getElementById("summaryPlanLabel").textContent = currentPlan.name;

  const perHour = Math.round(pricing.perPersonPerClass / 2);
  document.getElementById("summaryUnitPrice").textContent =
    pricing.divisor > 1
      ? `${formatTWD(pricing.perPersonPerClass)} / 堂・人（每小時 $${perHour}）`
      : `${formatTWD(pricing.perClassTotal)} / 堂（每小時 $${perHour}）`;

  document.getElementById("summaryMethodLabel").textContent = METHOD_META[state.method].label;
  document.getElementById("summaryTotal").textContent = priceText;

  const tierSaveEl = document.getElementById("summaryTierSave");
  tierSaveEl.textContent =
    pricing.tierSaved > 0 ? `- ${formatTWD(pricing.tierSaved)}` : "單堂體驗價";

  const flashRow = document.getElementById("summaryFlashRow");
  const flashSaveEl = document.getElementById("summaryFlashSave");
  if (state.flashActive && pricing.flashDiscount > 0) {
    flashRow.hidden = false;
    flashSaveEl.textContent = `- ${formatTWD(pricing.flashDiscount)}`;
  } else {
    flashRow.hidden = true;
  }

  const savingsPill = document.getElementById("summarySavingsPill");
  if (pricing.saved > 0) {
    savingsPill.textContent = state.flashActive
      ? `折上折共省 ${formatTWD(pricing.saved)}`
      : `共現省 ${formatTWD(pricing.saved)}`;
  } else {
    savingsPill.textContent = "1 堂輕量體驗・7 天退費保障";
  }

  const installmentEl = document.getElementById("summaryInstallment");
  if (creditObj.count >= 15) {
    const perMonth6 = Math.round(pricing.total / 6);
    installmentEl.textContent = `💳 支援信用卡 6 期 0 利率：每期只要 ${formatTWD(perMonth6)}`;
    installmentEl.hidden = false;
  } else if (creditObj.count === 5) {
    const perMonth3 = Math.round(pricing.total / 3);
    installmentEl.textContent = `💳 支援信用卡 3 期 0 利率：每期只要 ${formatTWD(perMonth3)}`;
    installmentEl.hidden = false;
  } else {
    installmentEl.hidden = true;
  }

  const dynamicArea = document.getElementById("dynamicPayArea");

  if (state.method === "parent") {
    const shareText = buildParentShareText(data, creditObj, currentPlan, pricing);
    dynamicArea.innerHTML = `
      <h4>一鍵請爸媽幫忙付款</h4>
      <p>點下方按鈕複製這段訊息傳到 LINE，爸媽點開連結就能看到「1/5/15/30 堂進修好處＋分期選項＋7 天退費保障」並直接結帳！</p>
      <div class="share-preview-box">${shareText}</div>
      <div class="action-stack">
        <button type="button" class="btn btn-convert btn-block" id="copyParentMsgBtn">複製給爸媽的 LINE 訊息＋連結</button>
        <button type="button" class="btn btn-secondary btn-block" id="previewParentViewBtn">預覽爸媽點開後看到的頁面 →</button>
      </div>
    `;

    document.getElementById("copyParentMsgBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(shareText);
        showToast("已複製給爸媽的專屬訊息！貼到 LINE 即可傳送");
      } catch (_) {
        showToast("已準備好家長說明內容，請直接選取文字複製");
      }
    });

    document.getElementById("previewParentViewBtn").addEventListener("click", () => {
      renderPersona("parents");
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("已切換至爸媽會看到的專屬說服與結帳頁");
    });
  } else if (state.method === "cvs") {
    if (pricing.total > 20000) {
      dynamicArea.innerHTML = `
        <h4>⚠️ 超過超商單筆現金上限（NT$ 20,000）</h4>
        <p>目前金額為 <strong>${priceText}</strong>，超過 7-11／全家單筆代收上限。建議改用「信用卡 6 期 0 利率分期（每期 ${formatTWD(
        pricing.total / 6
      )}）」或「LINE Pay」即可立即完成！</p>
        <button type="button" class="btn btn-convert btn-block" id="switchCardBtn">一鍵切換為信用卡 0 利率分期</button>
      `;
      document.getElementById("switchCardBtn").addEventListener("click", () => {
        state.method = "card";
        document.querySelectorAll(".pay-method").forEach((b) => {
          b.classList.toggle("is-selected", b.dataset.method === "card");
        });
        renderCheckoutSummary();
      });
      return;
    }

    const codeHtml = state.cvsCode
      ? `<div class="cvs-code-box">${state.cvsCode}</div>
         <p>請於 48 小時內至 7-11 ibon / 全家 FamiPort 輸入以上代碼印單繳費（金額：${priceText}），繳費完成立即發放 ${creditObj.count} 堂課權限！</p>`
      : `<p>免信用卡、免綁帳戶！產生繳費代碼後，帶著現金去 7-11 或全家機台印出小白單到櫃台結帳即可完成報名。</p>`;

    dynamicArea.innerHTML = `
      <h4>超商代碼現金繳費</h4>
      ${codeHtml}
      <button type="button" class="btn btn-convert btn-block" id="generateCvsBtn">
        ${state.cvsCode ? "重新產生測試繳費代碼" : "產生超商繳費代碼"}
      </button>
    `;

    document.getElementById("generateCvsBtn").addEventListener("click", () => {
      const rand = Math.floor(100000 + Math.random() * 900000);
      state.cvsCode = `INN-${creditObj.count}C-${rand}`;
      renderCheckoutSummary();
      showToast(`已產生超商繳費代碼：${state.cvsCode}`);
    });
  } else if (state.method === "linepay") {
    dynamicArea.innerHTML = `
      <h4>LINE Pay / 街口支付快速結帳</h4>
      <p>支援綁定郵局／銀行金融卡或帳戶餘額，10 秒內完成 ${creditObj.count} 堂（${creditObj.hours} 小時）購課並立即預約上課時段。</p>
      <button type="button" class="btn btn-convert btn-block" id="instantPayBtn">
        前往 LINE Pay 付款（${priceText}）
      </button>
    `;
    document.getElementById("instantPayBtn").addEventListener("click", () => {
      showToast(`模擬導向 LINE Pay 結帳（${creditObj.count} 堂・${priceText}）成功！`);
    });
  } else {
    const installmentText =
      creditObj.count >= 15
        ? `（支援 6 期 0 利率，每期 ${formatTWD(pricing.total / 6)}）`
        : creditObj.count === 5
        ? `（支援 3 期 0 利率，每期 ${formatTWD(pricing.total / 3)}）`
        : "";
    dynamicArea.innerHTML = `
      <h4>信用卡安全結帳 ${installmentText}</h4>
      <p>採用 SSL 加密金流，報名完成立即存入 ${creditObj.count} 堂課程額度（2 年有效）與開立電子發票。</p>
      <button type="button" class="btn btn-convert btn-block" id="cardPayBtn">
        立即刷卡完成報名（${priceText}）
      </button>
    `;
    document.getElementById("cardPayBtn").addEventListener("click", () => {
      showToast(`模擬刷卡結帳完成（${creditObj.count} 堂・${priceText}）！`);
    });
  }
}

function startCountdown() {
  let deadline = Date.now() + THREE_DAYS_MS;
  try {
    const saved = localStorage.getItem(FLASH_STORAGE_KEY);
    if (saved && !Number.isNaN(Number(saved))) {
      deadline = Number(saved);
    } else {
      localStorage.setItem(FLASH_STORAGE_KEY, String(deadline));
    }
  } catch (_) {
    // Fallback to in-memory 3-day deadline if storage is unavailable
  }

  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minsEl = document.getElementById("cdMinutes");
  const secsEl = document.getElementById("cdSeconds");
  const barEl = document.getElementById("promoCountdownBar");
  const msgEl = document.getElementById("promoMessage");
  const ctaLink = document.getElementById("promoCtaLink");

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  function tick() {
    const diff = deadline - Date.now();
    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      if (state.flashActive) {
        state.flashActive = false;
        barEl.classList.add("is-expired");
        msgEl.innerHTML =
          '<span class="promo-fire">⏰ 優惠已結束</span><span>3 天限時加碼已截止，目前已恢復「買越多單堂越便宜」常態多堂價格。</span>';
        ctaLink.textContent = "查看常態方案 →";
        renderPersona(state.persona);
      }
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;

    daysEl.textContent = pad(d);
    hoursEl.textContent = pad(h);
    minsEl.textContent = pad(m);
    secsEl.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
}

function init() {
  startCountdown();
  const params = new URLSearchParams(window.location.search);
  const initialRole = params.get("role");
  const startPersona = PERSONAS[initialRole] ? initialRole : "highschool";

  document.querySelectorAll("[data-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderPersona(btn.dataset.target);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.getElementById("heroSecondaryCta").addEventListener("click", () => {
    const targetId =
      state.persona === "highschool" ? "portfolio-preview" : "free-trial";
    document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("copyPersonaLinkBtn").addEventListener("click", async () => {
    const shareUrl = getPersonaUrl(state.persona);
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(`已複製「${PERSONAS[state.persona].tagShort}」專屬連結！`);
    } catch (_) {
      showToast(`專屬連結參數：?role=${state.persona}`);
    }
  });

  document.getElementById("hookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("hookName").value.trim();
    const contact = document.getElementById("hookContact").value.trim();
    const successEl = document.getElementById("hookSuccess");
    const personaName = PERSONAS[state.persona].tagShort;

    successEl.replaceChildren();
    const strongName = document.createElement("strong");
    strongName.textContent = name;
    const strongContact = document.createElement("strong");
    strongContact.textContent = contact;
    successEl.append(
      "✅ 已收到 ",
      strongName,
      ` 的預約！體驗課連結與「${personaName}」專屬資源包已模擬寄送至 `,
      strongContact,
      "。"
    );
    successEl.hidden = false;
    e.target.reset();
    showToast("預約成功！體驗資源包已寄出");
  });

  renderPersona(startPersona);
}

document.addEventListener("DOMContentLoaded", init);
