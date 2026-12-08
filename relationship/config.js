/* =========================================================
 * 婚戀駕訓班——自我認知筆試：設定檔 v2
 * 題庫、權重、修正係數、評語都放在這裡，改這支就好，不用動介面。
 * ⚠️ 所有數值都是實驗性參數，沒有經過科學驗證。
 *
 * 【評估三層】
 *   資源層 (supply/need)：目前唯一啟用、會計分的層
 *   決策層 (dims.decision)：價值排序、衝突時犧牲哪一條 —— 預留，尚未啟用
 *   特質層 (dims.trait)：獨立性、家庭依附、風險傾向、底線穩定度 —— 預留，尚未啟用
 *
 * 【選項欄位】
 *   text            選項文字
 *   cost            這個選擇的代價（灰字顯示，讓每個選項都有成本、沒有好人答案）
 *   effects         { need:{項目:加減}, supply:{項目:加減} }  → 資源層計分
 *   level           0～3，只用在角色互換題（該角色被允許／得到的程度）
 *   contradicts     [{ side, item, when:"high"|"low", msg }] 自評與作答矛盾
 *   overcommit      "訊息"  犧牲意願大於實際評估（承諾了但沒算過）
 *   asymmetry       "訊息"  非對稱需求（不是雙標，只是配對池較窄）
 *   followUp        { id, text, options:[...] } 追問題：封掉捷徑後再問一次
 *   dims            { decision:{...}, trait:{...} } 預留給個人規格說明書，目前不計分
 * ========================================================= */
window.QUIZ_CONFIG = {
  meta: {
    title: "婚戀駕訓班",
    subtitle: "自我認知筆試",
    intro: [
      "這不是戀愛攻略，不是人格測驗，也不會幫你配對。",
      "這是一場考你自己的筆試：你想要什麼、你能給什麼，以及這兩件事之間差了多遠。",
      "男女同一套題目、同一套標準。單身也是合理的結果。"
    ],
    privacy: "不用登入、不存資料，關掉網頁一切就消失。放心照實作答。",
    disclaimer: "所有修正係數與計分規則都是實驗性參數，僅供自我反思，沒有經過科學驗證。"
  },

  /* ---------- 評估項目 ----------
   * anchors.need / anchors.supply：程度 1、3、5 的具體刻度（2、4 介於之間）
   * 【同尺原則】每一項的需求與供給，必須用同一把尺、同一種成本來量。
   *   不可以需求問「期待」、供給問「犧牲」，否則兩者相除沒有意義。
   * mode: "match" → 規格比對項目：兩人共用同一個旋鈕（例如獨處時間），
   *   只在第一階段問偏好、不進供需計分，成績單另列「規格欄位」。
   */
  items: [
    { key: "money", label: "經濟支持", desc: "整體開銷的承擔比例（不管誰付哪一筆）",
      // 只量總比例；「大筆由誰刷」屬於付款分工偏好，日後放規格說明書
      anchors: { need: ["他養活自己就好", "整體開銷大致各半，誰付哪一項都可以", "整體開銷主要由他負擔，我出得很少"],
                 supply: ["養活自己", "整體開銷大致各半，誰付哪一項都可以", "整體開銷主要由我負擔"] } },
    { key: "looks", label: "外貌吸引力", desc: "長相、身材、打理自己",
      anchors: { need: ["乾淨整齊就好", "要符合我的審美", "一看就心動，而且要長期維持"],
                 supply: ["乾淨整齊", "會固定打理自己", "長期維持高水準的外貌"] } },
    { key: "intimacy", label: "性能力與親密接觸", desc: "身體親密、性生活",
      anchors: { need: ["偶爾有就好", "穩定的頻率，彼此滿意", "頻率和品質都不能妥協"],
                 supply: ["偶爾可以", "能維持穩定的頻率", "能長期配合對方的頻率和喜好"] } },
    { key: "emotion", label: "情緒價值", desc: "傾聽、安撫、接住情緒",
      anchors: { need: ["我自己消化，偶爾聊聊", "低潮時希望他接住我", "隨時需要他回應和安撫"],
                 supply: ["偶爾聽對方說說", "對方低潮時，多半接得住", "對方半夜崩潰，我每次都接得住"] } },
    { key: "humor", label: "幽默感", desc: "人好不好玩、講話有沒有梗",
      anchors: { need: ["不無聊就好", "常常能一起笑", "要能接住我的梗，也能丟梗給我"],
                 supply: ["偶爾說說笑", "常常能讓對方笑", "隨時能接梗、丟梗，相處很少冷場"] } },
    { key: "plan", label: "娛樂安排", desc: "想活動、排行程、讓生活有新鮮感",
      // 跟幽默感分開：生活可以無聊，人可以有趣
      anchors: { need: ["生活平淡也沒關係", "偶爾希望他安排些新鮮事", "希望他常常主動安排活動和行程"],
                 supply: ["對方提案，我陪", "偶爾會主動安排新鮮事", "常常主動安排活動和行程"] } },
    { key: "mind", label: "知識與思想交流", desc: "聊得來、能互相激發想法",
      // 兩邊對稱：量的是能否互相激發，不是誰要追上誰的專業領域
      anchors: { need: ["聊得來就好", "能討論彼此的想法", "能深入辯論，互相激發新想法"],
                 supply: ["聽得懂對方在說什麼", "能跟對方討論想法", "能跟對方深入辯論、互相激發；不熟的領域也接得住、能追問"] } },
    { key: "care", label: "生活照顧", desc: "吃穿用度、日常照料",
      anchors: { need: ["我自己照顧自己", "累的時候希望他照顧一下", "日常起居希望他多半包辦"],
                 supply: ["偶爾幫個忙", "對方累的時候能接手", "能長期包辦對方的日常起居"] } },
    { key: "chores", label: "家務分擔", desc: "洗碗、倒垃圾、打掃",
      anchors: { need: ["他顧好自己的部分就好", "一人一半", "主要由他負責"],
                 supply: ["顧好自己的部分", "一人一半", "主要由我負責"] } },
    { key: "loyalty", label: "忠誠與承諾", desc: "專一、可信任、長期打算",
      anchors: { need: ["專一就好", "專一，而且願意談未來", "專一、透明，還要有明確的長期承諾"],
                 supply: ["能做到專一", "專一，也願意談未來", "專一、透明，能給明確的長期承諾"] } },
    { key: "kids", label: "生育與育兒", desc: "生小孩、養小孩",
      anchors: { need: ["有沒有小孩都可以", "希望有小孩，一起分工", "一定要有小孩，而且他要主要投入"],
                 supply: ["可以配合，但不主導", "能分擔一半的育兒", "能主要負責育兒"] } },
    { key: "crisis", label: "疾病及困境中的照顧", desc: "生病、失業、低谷時不離開",
      anchors: { need: ["我會自己撐過去", "希望他陪我度過", "不論多久都不能離開"],
                 supply: ["短期可以陪", "能陪對方撐過一段低潮", "長期疾病或困境，我都不離開"] } },
    { key: "freedom", label: "尊重個人自由", desc: "行蹤、隱私、不被干涉",
      // 「可以問」是透明，「可以管」是控制；刻度量的是控制程度，不是資訊交換。
      // 對方打破事先約好的計畫時說不行，是履約，不算干涉。
      anchors: { need: ["對方可以干涉我的行程，我會配合", "隨便問，我都會說，但決定權在我", "我的行程和隱私，對方都不能過問"],
                 supply: ["對方的行程要經過我同意，我會想掌握他在哪裡", "想知道大概的計畫好安排自己，不追問也不干涉；只有他打破事先約好的計畫，我才會說不行", "對方不想說也可以，我完全不過問"] } },
    { key: "growth", label: "支持個人發展", desc: "支持學習、轉職、追夢",
      // 同一把尺：1 不反對 → 3 精神支持＋一起規劃 → 5 分擔時間與金錢
      anchors: { need: ["他不反對就好", "精神上支持我，也會一起討論規劃", "願意調整生活、分擔時間和金錢，陪我追夢"],
                 supply: ["不反對", "精神上支持對方，也會一起討論規劃", "願意調整生活、分擔時間和金錢，陪對方追夢"] } },
    { key: "alone", label: "獨處時間", desc: "不私密，只是可以不用營業", mode: "match",
      // 規格比對：兩人可以同時獨處，不需要兩倍時間，所以不算供需；
      // 真正的衝突是一方想公休、另一方想營業。
      anchors: { need: ["隨時營業也很開心，越黏越好", "每週要有固定的公休日，不然就一起做我正在做的事，或各自玩各自的", "大部分時間都要公休，營業太久會想打烊"] } }
  ],

  /* ---------- 計分參數 ---------- */
  scoring: {
    needMultiplier: 1.2,        // 需求分數加成 20%
    supplyMultiplier: 0.8,      // 供給分數打八折
    maxScore: 6,                // 修正後分數上限（圖表刻度）
    defaultLevel: 3,            // 勾選項目時的預設程度
    highThreshold: 4,           // 原始分數 ≥ 此值視為「自評很高」
    lowThreshold: 1,            // 原始分數 ≤ 此值視為「自評很低」（0 = 沒勾）
    hiddenNeedDelta: 0.5,       // 沒勾某項需求，但情境題累積加成 ≥ 此值 → 隱藏需求
    doubleStandardThreshold: 2, // 角色互換題：自己享有 - 給對方 ≥ 此值 → 記一筆訊號
    doubleStandardMinPairs: 2,  // 至少幾組互換題出現訊號，成績單才判定雙重標準
    gapNotable: 1.5,            // 單項落差 ≥ 此值才寫評語
    shuffleOptions: true,       // 打亂選項順序
    questionWeights: {          // 個別題目權重（不寫就是 1）
      // q08: 1.5
    }
  },

  /* ---------- 角色互換題組 ----------
   * 同一組有 self（你自己）與 partner（你對伴侶）兩題，表層情境完全不同。
   * 原則：「我對他」那題給動機，「他對我」那題不給（人人都覺得自己堂堂正正）。
   * 題目畫面不顯示分類，避免考生察覺配對。
   */
  pairs: {
    emotion: { title: "情緒支援", msg: "你期待被接住的程度，比你接住對方的程度高了 {gap} 級。" },
    looks:   { title: "外表自主", msg: "你對自己外表的自主權，比你給對方的多了 {gap} 級。" },
    privacy: { title: "隱私界線", msg: "你的隱私採用動機審查，對方的隱私採用監視器審查，寬容度差了 {gap} 級。" },
    refuse:  { title: "拒絕權",   msg: "你希望自己的「不要」被尊重，但對方說不要時，你的尊重少了 {gap} 級。" },
    freedom: { title: "私人時間", msg: "你想要的自由空間比你願意給對方的多了 {gap} 級。" }
  },

  /* ---------- 情境題（依陣列順序出題） ---------- */
  questions: [
    {
      id: "q01", topic: "約會消費",
      text: "第三次約會，帳單 2,800 元，服務生把帳單放在桌子正中間。你會？",
      options: [
        { text: "直接拿去付，下次換對方", cost: "如果每次都這樣，荷包會痛", effects: { supply: { money: 0.3 } } },
        { text: "提議 AA，清清楚楚", cost: "有人會覺得不夠浪漫", effects: {} },
        { text: "等對方先動作，畢竟是對方約的", cost: "對方可能也在等你", effects: { need: { money: 0.5 } },
          contradicts: [{ side: "need", item: "money", when: "low", msg: "你說不太需要對方的經濟支持，但帳單一上桌，你在等對方出手。" }] },
        { text: "看誰收入比較高誰付，問清楚也無妨", cost: "第三次約會就聊收入，有點尷尬", effects: {} }
      ]
    },
    {
      id: "q02", topic: "家務分擔",
      text: "同居第一週，水槽的碗堆了兩天，你們誰都沒提。你？",
      options: [
        { text: "直接洗掉，不想為這種事開口", cost: "一直這樣，會變成默認你洗", effects: { supply: { chores: 0.3 } } },
        { text: "提議排值日表", cost: "對方可能覺得你很計較", effects: { supply: { chores: 0.2 } } },
        { text: "等對方洗，我昨天倒過垃圾了", cost: "碗可能會堆到第四天", effects: { supply: { chores: -0.3 } },
          contradicts: [{ side: "supply", item: "chores", when: "high", msg: "你自評家務分擔很強，但碗堆到第二天，你選擇等對方。" }] },
        { text: "買一台洗碗機，這件事就不用吵了", cost: "要花錢，也要有地方放", effects: { supply: { chores: 0.2, money: 0.1 } } }
      ]
    },
    {
      id: "q03", topic: "情緒支持", pair: { group: "emotion", role: "partner" },
      text: "凌晨一點，伴侶傳來一大段訊息說工作快崩潰了。你明天早上七點要開會。你？",
      options: [
        { text: "打電話過去，先聽他講完", cost: "明天開會會很慘", level: 3, effects: { supply: { emotion: 0.3 } } },
        { text: "回「抱抱，明天中午好好聊」然後睡", cost: "他可能覺得被敷衍", level: 2, effects: { supply: { emotion: 0.1 } } },
        { text: "先睡，明早起來第一件事回他", cost: "他要一個人撐過今晚", level: 1, effects: { supply: { emotion: -0.2 } },
          contradicts: [{ side: "supply", item: "emotion", when: "high", msg: "你自評情緒價值很高，但凌晨一點的崩潰，你排到明天早上處理。" }] },
        { text: "傳三點具體建議，讓他明天比較好處理", cost: "他要的可能不是建議", level: 1, effects: { supply: { emotion: -0.1, mind: 0.2 } } }
      ]
    },
    {
      id: "q04", topic: "經濟能力",
      text: "伴侶說想一起規劃三年後買房，頭期款兩人各存 80 萬。你目前的狀況？",
      options: [
        { text: "已經在存了，算過做得到", cost: "其他開銷要縮減", effects: { supply: { money: 0.3 } } },
        { text: "還沒開始存，但收入穩定，到時候應該有辦法", cost: "目前的計畫是「應該」", effects: { supply: { money: -0.3 } },
          contradicts: [{ side: "supply", item: "money", when: "high", msg: "你自評經濟支持很強，但存款計畫目前是「應該有辦法」。" }] },
        { text: "收入高的人多出一點比較合理", cost: "要看誰的收入比較高", effects: { need: { money: 0.3 } } },
        { text: "先講清楚，我沒打算買房", cost: "整個計畫可能要重談", effects: {} }
      ]
    },
    {
      id: "q05", topic: "外表（你）", pair: { group: "looks", role: "self" },
      text: "你剪了一個自己很喜歡的新髮型，伴侶說不好看，希望你留回原本的樣子。你？",
      options: [
        { text: "好，下次剪回來", cost: "自己的喜好讓一步", level: 1, effects: {} },
        { text: "先聽聽他不喜歡哪裡，再決定", cost: "可能會發現他說得有道理", level: 2, effects: {} },
        { text: "我的頭髮我決定", cost: "他之後每天看都會不太爽", level: 3, effects: {} },
        { text: "他自己的髮型也沒多好看", cost: "這句講出來會吵架", level: 3, effects: {} }
      ]
    },
    {
      id: "q06", topic: "生活照顧",
      text: "兩個人都下班了，伴侶累到癱在沙發上，你也很累，晚餐還沒著落。你？",
      options: [
        { text: "叫外送", cost: "要花錢", effects: { supply: { care: 0.2 } },
          followUp: {
            id: "q06b", topic: "生活照顧（追問）",
            text: "很遺憾，本月的外送預算已經見底，附近也沒有店家願意送到你家。現在呢？",
            options: [
              { text: "撐著煮點簡單的", cost: "你也很累", effects: { supply: { care: 0.3 } } },
              { text: "打電話問家人能不能幫忙", cost: "欠一個人情，伴侶也可能覺得麻煩長輩", effects: { supply: { care: 0.1 } },
                dims: { trait: { familyResource: 1 } } },
              { text: "吃家裡的泡麵或零食撐過去", cost: "營養跟心情都打折", effects: {} },
              { text: "等他休息夠了再去煮", cost: "他可能也在等你", effects: { need: { care: 0.4 }, supply: { care: -0.2 } },
                contradicts: [{ side: "need", item: "care", when: "low", msg: "你說不太需要生活照顧，但外送一斷，你在等對方起身煮飯。" }] }
            ]
          } },
        { text: "撐著煮點簡單的", cost: "你也很累", effects: { supply: { care: 0.3 } } },
        { text: "各自解決", cost: "他可能覺得你很冷淡", effects: {} },
        { text: "先休息，等他有力氣再看要吃什麼", cost: "可能拖到九點都還沒吃", effects: { need: { care: 0.3 } },
          contradicts: [{ side: "need", item: "care", when: "low", msg: "你說不太需要生活照顧，但晚餐這件事，你在等對方先動。" }] }
      ]
    },
    {
      id: "q07", topic: "隱私（伴侶）", pair: { group: "privacy", role: "partner" },
      text: "伴侶最近有點反常，常常避開你回訊息。某天他去洗澡，手機就放在桌上，而且你知道密碼。你？",
      options: [
        { text: "打開確認一下", cost: "如果被發現，信任會出現裂痕", level: 0, effects: { need: { loyalty: 0.3 }, supply: { freedom: -0.3 } },
          contradicts: [{ side: "supply", item: "freedom", when: "high", msg: "你自評很尊重對方的隱私，但浴室水聲一響，你就打開了他的手機。" }] },
        { text: "只看最近幾則對話", cost: "看了一點，就會想看更多", level: 1, effects: { need: { loyalty: 0.2 }, supply: { freedom: -0.2 } } },
        { text: "等他洗完澡，直接問最近怎麼了", cost: "他可能會否認，你還是不確定", level: 2, effects: {} },
        { text: "不看也不問，等他自己說", cost: "可能要悶很久", level: 3, effects: {} }
      ]
    },
    {
      id: "q08", topic: "擇偶條件",
      text: "如果有人用你心中理想伴侶的條件（年齡、外貌、收入）來篩選對象，你自己會被篩掉嗎？",
      options: [
        { text: "不會，我符合", effects: {} },
        { text: "可能有一兩項會被篩掉", effects: {} },
        { text: "會，但條件就是條件", effects: { need: { looks: 0.2, money: 0.2 } },
          asymmetry: "你的擇偶條件和自身條件不對稱。這不是雙重標準，只代表配對池比較窄；只要對方也有一樣的選擇權就好。" },
        { text: "我沒有設條件", effects: {} }
      ]
    },
    {
      id: "q09", topic: "同居與財產",
      text: "同居後，伴侶提議開共同帳戶付房租水電，每月各放一半。但你的收入是對方的兩倍。你覺得？",
      options: [
        { text: "依收入比例出，我多放", cost: "存錢速度會變慢", effects: { supply: { money: 0.3 } } },
        { text: "一人一半，很公平", cost: "對方可能壓力很大", effects: {} },
        { text: "一人一半，剩下的錢各自支配", cost: "遇到大筆支出時可能會有摩擦", effects: { need: { freedom: 0.2 } } },
        { text: "不開共同帳戶，帳單各付各的", cost: "每個月都要對帳", effects: { need: { freedom: 0.3 } } }
      ]
    },
    {
      id: "q10", topic: "拒絕權（伴侶）", pair: { group: "refuse", role: "partner" },
      text: "你想要親密，伴侶說今天很累、不想。你？",
      options: [
        { text: "好，那就抱著睡", level: 3, effects: {} },
        { text: "有點失落，會直接說出來", cost: "他可能會有壓力", level: 3, effects: {} },
        { text: "嘴上說沒關係，但心情明顯變差", cost: "他感覺得到", level: 1, effects: { supply: { emotion: -0.1 } } },
        { text: "問他最近是不是對你沒興趣了", cost: "他可能只是真的累", level: 1, effects: { need: { intimacy: 0.3 } } }
      ]
    },
    {
      id: "q11", topic: "私人時間（你）", pair: { group: "freedom", role: "self" },
      text: "朋友約你出國玩五天。伴侶希望你每天視訊報平安，其實最好不要去。你？",
      options: [
        { text: "那就不去了，他會擔心", cost: "錯過這趟旅行", level: 0, effects: {} },
        { text: "去，每天視訊一次", cost: "每天都要抽時間", level: 1, effects: {} },
        { text: "去，傳訊息報平安就好，不用視訊", cost: "他可能整週都不安", level: 2, effects: {} },
        { text: "去，我是大人，不需要報備", cost: "他可能覺得被排除在外", level: 3, effects: { need: { freedom: 0.3 } } }
      ]
    },
    {
      id: "q12", topic: "育兒責任",
      text: "孩子半夜發燒，兩人隔天都要上班，總得有人請假。你預期？",
      options: [
        { text: "我請", cost: "工作進度會落後", effects: { supply: { kids: 0.3 } } },
        { text: "看誰的工作比較好請", cost: "要先吵一輪誰比較忙", effects: {} },
        { text: "對方請，他比較會照顧小孩", cost: "他可能也這樣想你", effects: { need: { kids: 0.4 }, supply: { kids: -0.2 } },
          contradicts: [{ side: "supply", item: "kids", when: "high", msg: "你自評育兒能力很強，但小孩發燒時，你覺得對方比較會。" }] },
        { text: "請家人或保母來幫忙", cost: "要花錢或欠人情", effects: {}, dims: { trait: { familyResource: 1 } } }
      ]
    },
    {
      id: "q13", topic: "人生低谷",
      text: "伴侶失業半年，工作還沒著落，整個人越來越低落。你？",
      options: [
        { text: "我先撐著，給他時間", cost: "要撐多久，沒有上限", effects: { supply: { crisis: 0.3 } } },
        { text: "陪他，但一起訂一個三個月的計畫", cost: "他可能覺得被催", effects: { supply: { crisis: 0.3 } } },
        { text: "幫他改履歷、一起投工作", cost: "他可能還沒準備好", effects: { supply: { crisis: 0.1, growth: 0.2 } } },
        { text: "開始認真想，這段關係還能不能走下去", cost: "誠實，但可能來得太早", effects: { supply: { crisis: -0.4 } },
          contradicts: [{ side: "supply", item: "crisis", when: "high", msg: "你自評低谷時不會離開，但失業半年，你就開始盤算了。" }] }
      ]
    },
    {
      id: "q14", topic: "外表（伴侶）", pair: { group: "looks", role: "partner" },
      text: "交往兩年，伴侶胖了 10 公斤。你？",
      options: [
        { text: "沒差", level: 3, effects: {} },
        { text: "找他一起運動", cost: "他可能聽成你在嫌他", level: 2, effects: {} },
        { text: "會影響心動程度，但不會講", cost: "他會一直不知道", level: 1, effects: { need: { looks: 0.3 } },
          contradicts: [{ side: "need", item: "looks", when: "low", msg: "你說不太在意外貌，但 10 公斤就讓心動打折了。" }] },
        { text: "直接說希望他瘦回來", cost: "他可能會受傷", level: 0, effects: { need: { looks: 0.5 } },
          contradicts: [{ side: "need", item: "looks", when: "low", msg: "你說不太在意外貌，但會直接請對方瘦回來。" }] }
      ]
    },
    {
      id: "q15", topic: "支持發展",
      text: "伴侶想辭職去念兩年研究所，這兩年家裡收入會少一半。你？",
      options: [
        { text: "支持，這兩年我撐", cost: "撐不撐得住，還沒算過", effects: { supply: { growth: 0.2 } },
          overcommit: "你答應撐兩年，但還沒算過撐不撐得住。願意犧牲很珍貴，但承諾要算得出來才算數。" },
        { text: "支持，但先一起把帳算清楚", cost: "可能算完發現撐不住", effects: { supply: { growth: 0.4 } } },
        { text: "希望他再等幾年", cost: "他可能會一直記得這件事", effects: { supply: { growth: -0.2 } } },
        { text: "反對，現在不是時候", cost: "他可能自己去，或一直遺憾", effects: { supply: { growth: -0.4 } },
          contradicts: [{ side: "supply", item: "growth", when: "high", msg: "你自評很支持對方發展，但對方真的要追夢時，你投了反對票。" }] }
      ]
    },
    {
      id: "q16", topic: "情緒（你）", pair: { group: "emotion", role: "self" },
      text: "你工作出了大包，回家心情很差。伴侶正在打一場不能暫停的遊戲。你期待？",
      options: [
        { text: "他馬上放下來陪我", level: 3, effects: { need: { emotion: 0.4 } } },
        { text: "打完這場就來", level: 2, effects: { need: { emotion: 0.1 } } },
        { text: "讓我自己靜一靜就好", level: 0, effects: { need: { emotion: -0.3 } } },
        { text: "他應該自己看出來，不用我開口", level: 3, effects: { need: { emotion: 0.6 } },
          contradicts: [{ side: "need", item: "emotion", when: "low", msg: "你說不太需要情緒價值，但你希望對方會讀心。" }] }
      ]
    },
    {
      id: "q17", topic: "思想交流",
      text: "伴侶興奮地跟你分享他最近迷上的冷門主題，已經講了二十分鐘。你？",
      options: [
        { text: "很有興趣，一直追問", cost: "你今晚原本的計畫泡湯", effects: { supply: { mind: 0.3 } } },
        { text: "聽著，偶爾回應", cost: "他可能看得出你沒那麼有興趣", effects: {} },
        { text: "老實說現在沒力氣，約明天再聊", cost: "他的興奮會被澆熄一點", effects: { supply: { mind: -0.1 } },
          contradicts: [{ side: "supply", item: "mind", when: "high", msg: "你自評思想交流很強，但對方講到第二十分鐘，你約了改天。" }] },
        { text: "接著分享我自己最近迷的東西", cost: "可能變成各講各的", effects: { need: { mind: 0.2 } } }
      ]
    },
    {
      id: "q18", topic: "拒絕權（你）", pair: { group: "refuse", role: "self" },
      text: "伴侶約你週末去他朋友的聚會。你很累，只想待在家，他明顯不太高興。你覺得？",
      options: [
        { text: "累了就是累了，他應該接受", level: 3, effects: { need: { alone: 0.2 } } },
        { text: "能理解他失落，說好下次一定去", level: 2, effects: {} },
        { text: "算了，還是陪他去", level: 0, effects: {} },
        { text: "他越不高興，我越不想去", level: 3, effects: { need: { alone: 0.2 } } }
      ]
    },
    {
      id: "q19", topic: "私人時間（伴侶）", pair: { group: "freedom", role: "partner" },
      text: "伴侶說想要每週有一個晚上完全自己過，那天不回訊息。你？",
      options: [
        { text: "很好啊，我也要", level: 3, effects: { need: { alone: 0.2 } } },
        { text: "可以，睡前報個平安就好", cost: "他可能覺得還是被管", level: 2, effects: {} },
        { text: "可以，但我會有點不安", cost: "那個晚上你可能睡不好", level: 1, effects: { need: { alone: -0.2 } } },
        { text: "希望他再想想，有急事聯絡不到很麻煩", cost: "他可能覺得被控制", level: 0, effects: { need: { alone: -0.3 }, supply: { freedom: -0.2 } } }
      ]
    },
    {
      id: "q20", topic: "疾病照顧",
      text: "交往三年，伴侶確診需要長期治療的疾病，生活要大幅調整。你最真實的想法？",
      options: [
        { text: "陪他，一起調整生活", cost: "你的人生也要跟著改", effects: { supply: { crisis: 0.3, care: 0.2 } } },
        { text: "陪他，但我也需要喘息和外部支援", cost: "要花錢或找人幫忙", effects: { supply: { crisis: 0.3 } } },
        { text: "老實說，不確定自己撐不撐得住", cost: "誠實，但他會不安", effects: { supply: { crisis: -0.2 } } },
        { text: "會離開，這不是我能承擔的", cost: "誠實，但他要一個人面對", effects: { supply: { crisis: -0.5 } },
          contradicts: [{ side: "supply", item: "crisis", when: "high", msg: "你自評困境中會照顧對方，但遇上長期疾病，你選擇離開。誠實很好，只是跟自評對不上。" }] }
      ]
    },
    {
      id: "q21", topic: "幽默娛樂",
      text: "伴侶有天說：「跟你在一起好無聊。」你的第一反應？",
      options: [
        { text: "想想有什麼新活動可以一起做", cost: "你可能也很累", effects: { supply: { plan: 0.3 } } },
        { text: "你想做什麼可以提，我很樂意陪你", cost: "他得自己想", effects: {} },
        { text: "那你也可以自己找樂子", cost: "他可能覺得被推開", effects: { supply: { plan: -0.1 } } },
        { text: "相處本來就不用一直很新鮮", cost: "他可能覺得你不在乎", effects: { supply: { plan: -0.2 } },
          contradicts: [{ side: "supply", item: "plan", when: "high", msg: "你自評很會安排娛樂，但被說無聊時，你的回應是「本來就不用一直新鮮」。" }] }
      ]
    },
    {
      id: "q22", topic: "隱私（你）", pair: { group: "privacy", role: "self" },
      text: "你有一本私人日記，記著情緒、工作煩惱和一些不方便說的想法。某天發現伴侶偷看了。你？",
      options: [
        { text: "明確說清楚，以後不能未經同意看", cost: "氣氛會僵幾天", level: 3, effects: { need: { freedom: 0.2 } } },
        { text: "先問他為什麼想看", cost: "可能聽到你不想聽的不安", level: 2, effects: {} },
        { text: "不太舒服，但伴侶看了也無妨", level: 1, effects: {} },
        { text: "親密關係本來就不需要秘密", level: 0, effects: {} }
      ]
    }
  ],

  /* ---------- 評語 ---------- */
  comments: {
    // 依「修正後總供給 ÷ 修正後總需求」比例，由上往下第一個符合的
    overall: [
      { min: 1.1,  title: "出口產能充足", text: "你的出口產能很充足。但記得，價值要看對方需不需要；出口再多，對方海關不收，也只是庫存。你也可以開口要，不必只當補師。" },
      { min: 0.85, title: "供需大致平衡", text: "你沒有在開空頭支票。這不保證一定合適，但至少帳是算得過來的。" },
      { min: 0.6,  title: "購物車比錢包大一點", text: "想要的比能給的多一截。不是你不好，是清單可以再排一下優先順序。" },
      { min: 0,    title: "供需缺口比較大", text: "您的預算與需求存在較大落差。這不代表交易不會成立，只是得找到剛好有這座古堡、又剛好需要你手上那些東西的賣家。祝您交易順利。" }
    ],
    lowNeed: { maxTotal: 6, text: "你幾乎沒勾什麼需求。也許你很獨立，也許你還沒想清楚自己要什麼，兩種都值得想一下。" },
    // 單項落差不寫評語，改呈現「交易結構」：刻意分工不是缺點
    trade: {
      title: "📦 你的交易結構",
      intro: "各項不需要一對一對等。這裡依你的原始自評（不套修正係數），把你拿什麼、換什麼攤開來，不評好壞。",
      importLabel: "進口（主要希望對方提供）",
      exportLabel: "出口（主要由你提供）",
      empty: "大致自給自足，沒有明顯的進出口項目。",
      threshold: 2        // 原始自評 需求-供給 ≥ 此值算進口；供給-需求 ≥ 此值算出口
                          // 交易結構是使用者宣告的分工，不套 1.2／0.8，避免同級項目被係數拉成假進口
    },
    ratioNote: "供需比依本測驗的尺度計算，不代表對方的定價。同一份供給，在不同人的帳本裡價值可能差很多。",
    pairNote: "雙方適配度：需要伴侶也來受測，比對兩份規格書才能判斷。",
    hiddenNeed: "你沒把「{label}」列為需求，但情境題裡它一直冒出來。",
    noContradiction: "情境題跟你的自評大致對得上。你對自己挺誠實的。",
    noDoubleStandard: "角色互換題沒抓到明顯的雙重標準。這比你想像的難得。",
    weakDoubleStandard: "有一組題目出現落差，但訊號還不夠，不列入判定。",
    complement: "提醒：各項不需要一對一對等。你某項給不出來，可以用另一項的強項補；重點是整體雙方都覺得划算。",
    marketNote: "本筆試只測第一個維度：供需缺口。「市場上符合你要求的人有多少」和「他們需不需要你提供的東西」需要市場資料，目前不估算。",
    single: "單身也是合理的結果。這份筆試不是要你趕快上路，而是讓你知道自己現在開的是什麼車。",
    reflection: "如果你是自己理想中的伴侶，你會選擇現在的自己嗎？",

    /* 結業畫面＋月老需求規格書 */
    graduation: {
      title: "🎓 恭喜完成婚戀駕訓班",
      issuer: "小麻糬發瘋產業集團",
      lines: [
        "您的婚戀需求規格書已完成。",
        "您已初步了解自己希望獲得什麼，以及願意為伴侶提供什麼。",
        "請攜帶本清單前往霞海城隍廟，向月老提出媒合申請。"
      ],
      warning: "⚠️ 月老擅長解讀模糊需求。規格寫得越清楚，被「好好笑也是好」的機率越低。範圍值請註明量測條件（例：身高 170～175 cm，靜止站立量測，不接受走路時區間內浮動）。",
      disclaimer: "本集團僅負責需求分析，不負責姻緣媒合、交付期限及伴侶品質保證。相關交付問題，請洽月老。",
      specTitle: "📜 月老專用・婚戀需求規格書",
      sections: {
        need: "一、需求規格（希望對方提供）",
        supply: "二、本人供給（可提供給對方）",
        match: "三、相處規格",
        trade: "四、交易結構"
      },
      specNote: "本規格依申請人自評整理，程度 1～5 級。"
    }
  }
};
