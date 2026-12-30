/* Original high-realism brand & track library + realistic document generators */
(function () {
  const TRACK_META = {
    offer: {
      label: "职场 Offer",
      tag: "录用通知",
      tagColor: "#1e5ed8",
      roleLabel: "录用岗位 / 方向",
      deptLabel: "部门 / 团队",
      cityLabel: "工作城市",
      rankLabel: "职级 / 序列",
      dateLabel: "预计入职日期",
      compHeading: "薪酬包裹设置",
      defaultRole: "资深产品经理",
      defaultStart: "2027 年 3 月 1 日",
    },
    postgrad: {
      label: "考研拟录取",
      tag: "拟录取",
      tagColor: "#b91c1c",
      roleLabel: "拟录取专业",
      deptLabel: "学院 / 研究院",
      cityLabel: "校区 / 城市",
      rankLabel: "学习方式 / 类别",
      dateLabel: "预计入学时间",
      compHeading: "复试成绩与奖助信息",
      defaultRole: "计算机技术（专硕）",
      defaultStart: "2027 年 9 月",
    },
    study: {
      label: "留学 Admit",
      tag: "Admission",
      tagColor: "#0f766e",
      roleLabel: "Program / 专业项目",
      deptLabel: "School / 学院",
      cityLabel: "Campus / 城市",
      rankLabel: "Degree / 学位",
      dateLabel: "Term / 入学季",
      compHeading: "Tuition & Scholarship",
      defaultRole: "M.S. in Computer Science",
      defaultStart: "Fall 2027",
    },
    civil: {
      label: "考公拟录用",
      tag: "拟录用",
      tagColor: "#991b1b",
      roleLabel: "拟录用职位名称",
      deptLabel: "招录机关",
      cityLabel: "工作地点",
      rankLabel: "职位代码 / 编制",
      dateLabel: "预计报到日期",
      compHeading: "综合成绩与排名",
      defaultRole: "综合管理岗（一级科员）",
      defaultStart: "2027 年 7 月",
    },
  };

  const RARITY_META = {
    R: {
      code: "R",
      label: "R · 稳健",
      color: "#475569",
      bg: "#f1f5f9",
      border: "#cbd5e1",
      tierKey: "solid",
      companyWeight: 44,
      roleWeight: 50,
    },
    SR: {
      code: "SR",
      label: "SR · 进阶",
      color: "#4338ca",
      bg: "#eef2ff",
      border: "#a5b4fc",
      tierKey: "ideal",
      companyWeight: 38,
      roleWeight: 34,
    },
    SSR: {
      code: "SSR",
      label: "SSR · 传奇",
      color: "#b45309",
      bg: "#fef3c7",
      border: "#f59e0b",
      tierKey: "ssp",
      companyWeight: 18,
      roleWeight: 16,
    },
  };

  /* 20 Original High-Realism Presets across 4 Tracks + R/SR/SSR Rarity */
  const BUILTIN_BRANDS = [
    {
      id: "mahafish",
      rarity: "SSR",
      track: "offer",
      name: "马哈鱼游戏",
      en: "MahaFish Interactive",
      short: "M",
      color: "#3d8ef2",
      domain: "mahafish-games.example",
      senderDisplay: "马哈鱼校园招聘（小鱼助手）",
      senderUser: "campus",
      ccList: "engine-hrbp@mahafish-games.example",
      city: "上海（徐汇滨江）",
      dept: "开放世界引擎中心",
      role: "游戏客户端研发工程师（Unity/UE）",
      rank: "G5 / 正式员工",
      style: "game-intent",
      lang: "zh",
      address: "上海市徐汇区马哈鱼创新中心 A 座",
      legal: "用代码与热爱，创造让全球玩家心动的世界！本邮件及附件含薪酬与 NDA 保密条款，仅限收件人本人查阅，请勿外传。",
      tiers: {
        solid: { monthly: 22000, months: 16, bonus: "30,000", equity: "项目绩效激励", signon: "—" },
        ideal: { monthly: 30000, months: 16, bonus: "50,000", equity: "核心项目分红池", signon: "20,000" },
        ssp:   { monthly: 40000, months: 16, bonus: "120,000", equity: "年度特别项目奖", signon: "50,000" },
      },
      roleVariants: {
        R:   { role: "游戏测试开发 / 运营专员", rank: "G4 / 正式员工", dept: "全球发行与质量中心" },
        SR:  { role: "游戏客户端研发工程师（Unity/UE）", rank: "G5 / 正式员工", dept: "开放世界引擎中心" },
        SSR: { role: "SSP · 开放世界核心主程预备", rank: "G6 / 制作人专项", dept: "旗舰项目研发部" },
      },
      perks: "16 薪基准（一年两次调薪回顾）、六险二金（含补充公积金与补充商保）、早十晚七弹性双休、免费三餐与咖啡吧、不限量零食饮料、年度体检（含直系家属关怀）、入职 10 天年假、节日典藏礼盒",
      builtin: true,
    },
    {
      id: "starmap",
      rarity: "R",
      track: "offer",
      name: "星图智联",
      en: "StarMap Technologies",
      short: "星",
      color: "#1e5ed8",
      domain: "starmap-tech.example",
      senderDisplay: "星图智联招聘组",
      senderUser: "campus-hr",
      ccList: "hrbp-product@starmap-tech.example",
      city: "上海",
      dept: "核心增长与 AI 产品部",
      role: "产品经理（正式岗）",
      rank: "P6 / 正式员工",
      style: "internet",
      lang: "zh",
      address: "上海市徐汇区星图科技园 B 座",
      legal: "本邮件及附件包含星图智联保密信息，仅限指定收件人本人查阅。请勿截图外传或向任何第三方披露薪酬细节。",
      tiers: {
        solid: { monthly: 24000, months: 15, bonus: "20,000", equity: "—", signon: "—" },
        ideal: { monthly: 32000, months: 16, bonus: "45,000", equity: "80,000 元/年", signon: "30,000" },
        ssp:   { monthly: 40000, months: 16, bonus: "80,000", equity: "200,000 元/年", signon: "80,000" },
      },
      perks: "六险二金（公积金 12%）、房补 2,000 元/月、三餐免费、年度体检、带薪年假 10 天",
      builtin: true,
    },
    {
      id: "openmind",
      rarity: "SSR",
      track: "offer",
      name: "OpenMind AI",
      en: "OpenMind AI Research Inc.",
      short: "OM",
      color: "#0d0d0d",
      domain: "openmind-ai.example",
      senderDisplay: "OpenMind Recruiting",
      senderUser: "offers",
      ccList: "research-talent@openmind-ai.example",
      city: "San Francisco, CA",
      dept: "Reasoning & Safety Systems",
      role: "Member of Technical Staff",
      rank: "MTS / Full-Time",
      style: "mono-obsidian",
      lang: "en",
      address: "3180 Frontier Street, San Francisco, CA 94110",
      legal: "Building AGI safely and ensuring its benefits are broadly distributed to humanity. Strictly confidential offer terms.",
      tiers: {
        solid: { monthly: 250000, months: 12, bonus: "Target Bonus Included", equity: "USD 400,000 PPUs / yr (4-yr vest)", signon: "USD 50,000" },
        ideal: { monthly: 340000, months: 12, bonus: "Periodic Tender Offers", equity: "USD 800,000 PPUs / yr (4-yr vest)", signon: "USD 100,000" },
        ssp:   { monthly: 450000, months: 12, bonus: "Annual Liquidity Event", equity: "USD 1,500,000 PPUs / yr (4-yr vest)", signon: "USD 200,000" },
      },
      roleVariants: {
        R:   { role: "Applied AI Engineer", rank: "IC3 / Full-Time", dept: "Product Engineering" },
        SR:  { role: "Member of Technical Staff", rank: "MTS / Full-Time", dept: "Reasoning & Safety Systems" },
        SSR: { role: "Staff MTS · Frontier Reasoning Lead", rank: "Principal Track", dept: "Core AGI Research" },
      },
      perks: "Profit Participation Units (PPUs) with regular tender offers, full medical/dental/vision, daily catered meals, unlimited compute credits",
      builtin: true,
    },
    {
      id: "anthrolab",
      rarity: "SSR",
      track: "offer",
      name: "AnthroLab AI",
      en: "AnthroLab Research PBC",
      short: "AL",
      color: "#c96442",
      domain: "anthrolab-ai.example",
      senderDisplay: "AnthroLab Talent Team",
      senderUser: "offers",
      ccList: "safety-hiring@anthrolab-ai.example",
      city: "San Francisco, CA",
      dept: "Alignment & Interpretability Research",
      role: "Member of Technical Staff",
      rank: "MTS / Full-Time",
      style: "editorial-warm",
      lang: "en",
      address: "548 Market Street, San Francisco, CA 94104",
      legal: "Building reliable, interpretable, and steerable AI systems for the long-term benefit of humanity. Strictly confidential offer terms.",
      tiers: {
        solid: { monthly: 240000, months: 12, bonus: "Cash-weighted Base", equity: "USD 300,000 RSUs / yr (4-yr vest)", signon: "USD 30,000" },
        ideal: { monthly: 330000, months: 12, bonus: "Annual Comp Review", equity: "USD 650,000 RSUs / yr (4-yr vest)", signon: "USD 60,000" },
        ssp:   { monthly: 450000, months: 12, bonus: "Top-band MTS Review", equity: "USD 1,200,000 RSUs / yr (4-yr vest)", signon: "USD 120,000" },
      },
      roleVariants: {
        R:   { role: "Research Operations & Eval Engineer", rank: "MTS-I / Full-Time", dept: "Safety Evaluations" },
        SR:  { role: "Member of Technical Staff", rank: "MTS / Full-Time", dept: "Alignment & Interpretability Research" },
        SSR: { role: "Principal MTS · Mechanistic Alignment", rank: "Staff+ Track", dept: "Frontier Interpretability Lab" },
      },
      perks: "22 weeks paid parental leave, USD 500/mo wellness & time-saver stipend, optional 1:1 equity donation matching, full health/dental/vision, flexible PTO",
      builtin: true,
    },
    {
      id: "deepquest",
      rarity: "SSR",
      track: "offer",
      name: "深探求索 DeepQuest",
      en: "DeepQuest Artificial Intelligence",
      short: "DQ",
      color: "#3b5bff",
      domain: "deepquest-ai.example",
      senderDisplay: "深探求索招聘团队",
      senderUser: "hr",
      ccList: "agi-lab@deepquest-ai.example",
      city: "杭州 / 北京",
      dept: "AGI 前沿深度学习实验室",
      role: "深度学习研究员 - AGI",
      rank: "Research Scientist / 核心序列",
      style: "internet",
      lang: "zh",
      address: "杭州市拱墅区创新研发中心 / 北京市海淀区",
      legal: "用最长期的眼光回答最大的问题。本邮件及附件包含薪酬保密信息，请勿向任何第三方披露。",
      tiers: {
        solid: { monthly: 38000, months: 14, bonus: "60,000", equity: "科研项目激励", signon: "—" },
        ideal: { monthly: 55000, months: 14, bonus: "150,000", equity: "核心模型突破奖", signon: "100,000" },
        ssp:   { monthly: 80000, months: 16, bonus: "300,000", equity: "AGI 专项研究激励", signon: "200,000" },
      },
      roleVariants: {
        R:   { role: "推理框架优化工程师", rank: "工程研发序列", dept: "高性能计算系统组" },
        SR:  { role: "深度学习研究员 - AGI", rank: "Research Scientist", dept: "AGI 前沿深度学习实验室" },
        SSR: { role: "SSP · 核心基础模型架构师", rank: "顶尖学者专项", dept: "基础模型研究部" },
      },
      perks: "14~16 薪行业顶配总包、扁平极客科研氛围、足额五险一金、餐补与住房支持、定期体检、带薪年假",
      builtin: true,
    },
    {
      id: "netwing",
      rarity: "SR",
      track: "offer",
      name: "网翼游戏（热爱者互娱）",
      en: "NetWing Interactive Games",
      short: "翼",
      color: "#c8161d",
      domain: "netwing-games.example",
      senderDisplay: "网翼游戏校园招聘组",
      senderUser: "game-hr",
      ccList: "studio-hrbp@netwing-games.example",
      city: "杭州 / 广州",
      dept: "雷炎工作室群 · 核心研发部",
      role: "游戏引擎 / 研发工程师",
      rank: "正式员工 / 核心项目组",
      style: "internet",
      lang: "zh",
      address: "杭州市滨江区网翼园区二期",
      legal: "纯粹热爱，火力全开！本录用通知仅限收件人本人查阅，薪酬及项目激励信息须严格保密。",
      tiers: {
        solid: { monthly: 24000, months: 15, bonus: "40,000", equity: "项目绩效分红", signon: "—" },
        ideal: { monthly: 32000, months: 16, bonus: "80,000", equity: "爆款项目年终池", signon: "30,000" },
        ssp:   { monthly: 42000, months: 16, bonus: "180,000", equity: "重点 IP 专项奖金", signon: "80,000" },
      },
      roleVariants: {
        R:   { role: "游戏数值 / 关卡策划", rank: "正式员工", dept: "互娱发行与策划部" },
        SR:  { role: "游戏引擎 / 研发工程师", rank: "核心项目组", dept: "雷炎工作室群" },
        SSR: { role: "SSP · 旗舰 IP 图形架构师", rank: "金牌制作人预备", dept: "前沿渲染实验室" },
      },
      perks: "早中晚免费三餐及夜宵、泳池与专业健身房、减压按摩室、过渡宿舍与房补、补充商业险及年度高端体检",
      builtin: true,
    },
    {
      id: "tengyue",
      rarity: "SR",
      track: "offer",
      name: "腾跃科技 TengYue",
      en: "TengYue Technology",
      short: "腾",
      color: "#0052d9",
      domain: "tengyue-tech.example",
      senderDisplay: "腾跃科技人才招聘中心",
      senderUser: "campus",
      ccList: "bg-hrbp@tengyue-tech.example",
      city: "深圳（南山）",
      dept: "平台与云技术事业群",
      role: "后台开发工程师",
      rank: "9 级 / 正式员工",
      style: "internet",
      lang: "zh",
      address: "深圳市南山区腾跃滨海大厦",
      legal: "用户为本，科技向善。正式入职以背景调查与体检合格为前提，请妥善保管本邮件及附件。",
      tiers: {
        solid: { monthly: 25000, months: 15, bonus: "30,000", equity: "50,000 元股票/年", signon: "—" },
        ideal: { monthly: 33000, months: 16, bonus: "60,000", equity: "120,000 元股票/年", signon: "30,000" },
        ssp:   { monthly: 44000, months: 16, bonus: "120,000", equity: "260,000 元股票/年", signon: "80,000" },
      },
      roleVariants: {
        R:   { role: "产品运营 / 后台研发（白菜）", rank: "8 级 / 正式员工", dept: "内容平台部" },
        SR:  { role: "后台开发工程师（SP）", rank: "9 级 / 核心序列", dept: "平台与云技术事业群" },
        SSR: { role: "SSP · 企鹅技术大咖计划", rank: "10 级 / 顶尖人才", dept: "基础模型与架构部" },
      },
      perks: "安居免息借款计划、六险二金（公积金 12%）、免费早晚餐及班车、春节开门利是、年度高端体检",
      builtin: true,
    },
    {
      id: "beatleap",
      rarity: "SR",
      track: "offer",
      name: "节拍跳动 BeatLeap",
      en: "BeatLeap Global",
      short: "节",
      color: "#3370ff",
      domain: "beatleap.example",
      senderDisplay: "BeatLeap 招聘中心",
      senderUser: "offer",
      ccList: "product-hr@beatleap.example",
      city: "北京（海淀）",
      dept: "核心内容与智能推荐部",
      role: "产品经理 / 推荐算法工程师",
      rank: "2-1 / 正式员工",
      style: "internet",
      lang: "zh",
      address: "北京市海淀区北三环节拍广场",
      legal: "Always Day 1 —— 和优秀的人，做有挑战的事。薪酬与期权细节请严格保密。",
      tiers: {
        solid: { monthly: 27000, months: 15, bonus: "35,000", equity: "60,000 元 RSU/年", signon: "—" },
        ideal: { monthly: 36000, months: 15, bonus: "70,000", equity: "150,000 元 RSU/年", signon: "50,000" },
        ssp:   { monthly: 46000, months: 16, bonus: "130,000", equity: "320,000 元 RSU/年", signon: "100,000" },
      },
      roleVariants: {
        R:   { role: "产品经理（正式岗）", rank: "1-2 / 正式员工", dept: "商业化增长部" },
        SR:  { role: "推荐算法工程师（SP）", rank: "2-1 / 核心序列", dept: "核心内容与智能推荐部" },
        SSR: { role: "SSP · Top Seed 顶尖人才", rank: "2-2 / 专项计划", dept: "Seed AI Research" },
      },
      perks: "就近租房补贴、免费三餐及不限量下午茶、六险二金、健身房、带薪年假与补充商业医疗险",
      builtin: true,
    },
    {
      id: "cloudharbor",
      rarity: "R",
      track: "offer",
      name: "云栖数科",
      en: "CloudHarbor Tech",
      short: "云",
      color: "#0052d9",
      domain: "cloudharbor.example",
      senderDisplay: "云栖数科人才招聘中心",
      senderUser: "talent",
      ccList: "infra-hrbp@cloudharbor.example",
      city: "深圳",
      dept: "云原生基础架构部",
      role: "后端开发工程师",
      rank: "T9 / 正式员工",
      style: "internet",
      lang: "zh",
      address: "深圳市南山区云栖大厦",
      legal: "CloudHarbor 招聘中心保留本通知在入职背调与体检合格前提下的最终解释权。未经书面许可不得转发。",
      tiers: {
        solid: { monthly: 26000, months: 15, bonus: "30,000", equity: "60,000 元/年", signon: "—" },
        ideal: { monthly: 35000, months: 16, bonus: "60,000", equity: "120,000 元/年", signon: "40,000" },
        ssp:   { monthly: 45000, months: 16, bonus: "100,000", equity: "280,000 元/年", signon: "100,000" },
      },
      perks: "五险一金（12%）、补充商业医疗险、安居免息借款、免费班车及健身房、年假 12 天",
      builtin: true,
    },
    {
      id: "polaris",
      rarity: "SSR",
      track: "offer",
      name: "北极星量化",
      en: "Polaris Quantitative Capital",
      short: "PQ",
      color: "#111827",
      domain: "polaris-quant.example",
      senderDisplay: "Polaris Recruiting",
      senderUser: "recruiting",
      ccList: "research-desk@polaris-quant.example",
      city: "上海",
      dept: "Alpha Research & Systematic Trading",
      role: "Quantitative Researcher",
      rank: "Full-Time Associate",
      style: "quant",
      lang: "en",
      address: "Suite 3801, Lujiazui Financial Center, Shanghai",
      legal: "Strictly Confidential. This letter does not constitute an employment agreement until duly countersigned. Compensation details must not be disclosed.",
      tiers: {
        solid: { monthly: 45000, months: 12, bonus: "300,000", equity: "—", signon: "100,000" },
        ideal: { monthly: 60000, months: 12, bonus: "600,000", equity: "—", signon: "200,000" },
        ssp:   { monthly: 80000, months: 12, bonus: "1,200,000", equity: "绩效分成池", signon: "400,000" },
      },
      perks: "Comprehensive medical & dental, daily catered meals, relocation allowance, 20 days PTO",
      builtin: true,
    },
    {
      id: "aurora",
      rarity: "SR",
      track: "offer",
      name: "Aurora Systems",
      en: "Aurora Systems Inc.",
      short: "A",
      color: "#0f766e",
      domain: "aurora-sys.example",
      senderDisplay: "Aurora Global Recruiting",
      senderUser: "offer-desk",
      ccList: "eng-hiring@aurora-sys.example",
      city: "Singapore / Shanghai",
      dept: "Distributed Storage & AI Platform",
      role: "Software Engineer II",
      rank: "L4 / Full-Time",
      style: "foreign",
      lang: "en",
      address: "18 Marina Boulevard, Tower C, Singapore",
      legal: "This offer is contingent upon satisfactory completion of background verification. Aurora Systems is an equal opportunity employer.",
      tiers: {
        solid: { monthly: 38000, months: 13, bonus: "10% Target", equity: "USD 40,000 RSU (4yr)", signon: "—" },
        ideal: { monthly: 48000, months: 13, bonus: "15% Target", equity: "USD 80,000 RSU (4yr)", signon: "50,000" },
        ssp:   { monthly: 62000, months: 13, bonus: "20% Target", equity: "USD 150,000 RSU (4yr)", signon: "120,000" },
      },
      perks: "Hybrid work (3 days in office), global medical coverage, wellness stipend, 18 days annual leave",
      builtin: true,
    },
    {
      id: "zhonglan",
      rarity: "SR",
      track: "offer",
      name: "中澜金控集团",
      en: "Zhonglan Financial Holdings",
      short: "澜",
      color: "#991b1b",
      domain: "zl-fin.example",
      senderDisplay: "中澜金控人力资源部",
      senderUser: "zhaopin",
      ccList: "fintech-hr@zl-fin.example",
      city: "北京",
      dept: "总行金融科技中心",
      role: "管理培训生（金融科技方向）",
      rank: "总行正式编制 / 试用期 6 个月",
      style: "redhead",
      lang: "zh",
      address: "北京市西城区金融大街 108 号中澜大厦",
      legal: "本通知仅供拟录用人员本人查阅，具体入职及落户流程以人力资源部后续书面通知为准。",
      tiers: {
        solid: { monthly: 18000, months: 16, bonus: "30,000", equity: "企业年金", signon: "—" },
        ideal: { monthly: 24000, months: 16, bonus: "60,000", equity: "企业年金 + 补充公积金", signon: "—" },
        ssp:   { monthly: 30000, months: 18, bonus: "90,000", equity: "总行重点专项津贴", signon: "安家费 60,000" },
      },
      perks: "七险二金（含企业年金）、符合条件协助解决落户指标、员工食堂补贴、工会节日福利",
      builtin: true,
    },
    {
      id: "veladrive",
      rarity: "R",
      track: "offer",
      name: "蔚境智行",
      en: "VelaDrive Mobility",
      short: "V",
      color: "#1e3a5f",
      domain: "veladrive.example",
      senderDisplay: "蔚境智行招聘委员会",
      senderUser: "hr-offer",
      ccList: "ad-team@veladrive.example",
      city: "杭州",
      dept: "智能驾驶算法中心",
      role: "感知与规划算法工程师",
      rank: "E3 / 研发序列",
      style: "internet",
      lang: "zh",
      address: "杭州市余杭区未来科技城蔚境园区",
      legal: "薪资与期权信息属于公司一级商业机密，请妥善保管并注意保密。",
      tiers: {
        solid: { monthly: 28000, months: 15, bonus: "40,000", equity: "50,000 元/年", signon: "—" },
        ideal: { monthly: 38000, months: 16, bonus: "70,000", equity: "140,000 元/年", signon: "50,000" },
        ssp:   { monthly: 48000, months: 16, bonus: "120,000", equity: "300,000 元/年", signon: "100,000" },
      },
      perks: "购车员工专属折扣、安家搬迁补贴、六险二金、园区免费健身及餐补、带薪年假 12 天",
      builtin: true,
    },
    {
      id: "deepark",
      rarity: "SR",
      track: "offer",
      name: "深海方舟实验室",
      en: "DeepArk AI Lab",
      short: "DA",
      color: "#4338ca",
      domain: "deepark-ai.example",
      senderDisplay: "DeepArk Recruiting",
      senderUser: "join",
      ccList: "founders-office@deepark-ai.example",
      city: "北京",
      dept: "Foundation Model Research",
      role: "大模型算法研究员",
      rank: "Research Scientist",
      style: "internet",
      lang: "zh",
      address: "北京市海淀区中关村科学城创新中心",
      legal: "欢迎与我们共同推进通用智能边界。本邮件含期权与薪酬保密内容，请勿外传。",
      tiers: {
        solid: { monthly: 35000, months: 15, bonus: "50,000", equity: "200,000 元期权/年", signon: "—" },
        ideal: { monthly: 50000, months: 16, bonus: "100,000", equity: "450,000 元期权/年", signon: "100,000" },
        ssp:   { monthly: 65000, months: 16, bonus: "180,000", equity: "900,000 元期权/年", signon: "200,000" },
      },
      perks: "充足算力预算、顶会论文全额差旅支持、高额期权激励、弹性工作制、每日现煮咖啡与三餐",
      builtin: true,
    },
    {
      id: "meridian",
      rarity: "SR",
      track: "offer",
      name: "麦思纬咨询",
      en: "Meridian Advisory Partners",
      short: "M",
      color: "#1e293b",
      domain: "meridian-adv.example",
      senderDisplay: "Meridian Campus Recruiting",
      senderUser: "careers",
      ccList: "shanghai-office@meridian-adv.example",
      city: "上海",
      dept: "Strategy & Digital Practice",
      role: "Associate Consultant",
      rank: "Global Graduate Track",
      style: "foreign",
      lang: "en",
      address: "Plaza 66 Tower 2, Jing'an District, Shanghai",
      legal: "This offer letter is strictly confidential and intended solely for the named addressee.",
      tiers: {
        solid: { monthly: 24000, months: 13, bonus: "50,000", equity: "—", signon: "20,000" },
        ideal: { monthly: 32000, months: 14, bonus: "90,000", equity: "—", signon: "40,000" },
        ssp:   { monthly: 42000, months: 14, bonus: "150,000", equity: "Performance Share", signon: "60,000" },
      },
      perks: "Global training program, full travel reimbursement, executive coaching, 18 days annual leave",
      builtin: true,
    },

    /* Track 2: Postgraduate Admission (考研拟录取) */
    {
      id: "yanyuan",
      rarity: "SSR",
      track: "postgrad",
      name: "燕园大学",
      en: "YanYuan University (PKU Style)",
      short: "燕",
      color: "#8b0012",
      domain: "grs.yanyuan.edu.example",
      senderDisplay: "燕园大学研究生招生办公室",
      senderUser: "yzb",
      ccList: "admissions@yanyuan.edu.example",
      city: "北京（燕园校区）",
      dept: "信息科学技术学院",
      role: "人工智能与计算机科学（硕士）",
      rank: "全日制 · 非定向就业",
      style: "redhead",
      lang: "zh",
      address: "北京市海淀区燕园路 5 号",
      legal: "未名湖畔，博雅塔下。拟录取名单经省级主管部门及教育部录检审核通过后正式生效。",
      tiers: {
        solid: { score: "388", retest: "86.5", rank: "专业第 12 名", scholarship: "二等学业奖学金（10,000 元/年）" },
        ideal: { score: "412", retest: "92.8", rank: "专业第 3 名", scholarship: "一等学业奖学金（16,000 元/年）" },
        ssp:   { score: "436", retest: "96.4", rank: "专业第 1 名", scholarship: "未名新生卓越奖学金（30,000 元/年）" },
      },
      perks: "思想自由、兼容并包 · 国家助学金、科研津贴、校内住宿及丰富学术交流基金",
      builtin: true,
    },
    {
      id: "shuimu",
      rarity: "SSR",
      track: "postgrad",
      name: "水木大学",
      en: "ShuiMu University (Tsinghua Style)",
      short: "水",
      color: "#660874",
      domain: "yz.shuimu.edu.example",
      senderDisplay: "水木大学研究生招生办公室",
      senderUser: "yzb",
      ccList: "cs-grad@shuimu.edu.example",
      city: "北京（水木园校区）",
      dept: "计算机科学与技术系",
      role: "计算机科学与技术（工学硕士）",
      rank: "全日制 · 非定向就业",
      style: "redhead",
      lang: "zh",
      address: "北京市海淀区水木园 1 号",
      legal: "自强不息，厚德载物。拟录取名单经教育部录检审核通过后正式生效。",
      tiers: {
        solid: { score: "392", retest: "88.0", rank: "复试排名前 15%", scholarship: "二等综合优秀奖学金" },
        ideal: { score: "418", retest: "93.5", rank: "专业第 2 名", scholarship: "一等学业奖学金 + 实验室专项津贴" },
        ssp:   { score: "440", retest: "97.2", rank: "专业第 1 名", scholarship: "未来学者新生特等奖学金" },
      },
      perks: "水木清华众秀钟 · 国家助学金、顶尖实验室科研平台、海外交换资助及紫荆公寓住宿保障",
      builtin: true,
    },
    {
      id: "ecri",
      rarity: "R",
      track: "postgrad",
      name: "华东人文与理工高等研究院",
      en: "East China Institute of Advanced Studies",
      short: "华",
      color: "#b91c1c",
      domain: "yzb-ecri.edu.example",
      senderDisplay: "研究生招生办公室",
      senderUser: "yzb",
      ccList: "cs-grad@yzb-ecri.edu.example",
      city: "上海",
      dept: "信息科学与工程学院",
      role: "计算机技术（专业学位硕士）",
      rank: "全日制 · 非定向就业",
      style: "redhead",
      lang: "zh",
      address: "上海市杨浦区学苑路 88 号行政楼 204",
      legal: "拟录取名单经教育部录检审核通过后正式生效，最终以纸质《硕士研究生录取通知书》为准。",
      tiers: {
        solid: { score: "378", retest: "84.5", rank: "专业第 18 名", scholarship: "二等学业奖学金（8,000 元/年）" },
        ideal: { score: "406", retest: "91.2", rank: "专业第 5 名", scholarship: "一等学业奖学金（12,000 元/年）" },
        ssp:   { score: "428", retest: "95.6", rank: "专业第 1 名", scholarship: "新生特等奖学金（20,000 元/年）" },
      },
      perks: "国家助学金 6,000 元/年、导师科研津贴、校内双人间宿舍保障",
      builtin: true,
    },

    /* Track 3: Overseas Study Admit (留学 Admit) */
    {
      id: "nbit",
      rarity: "SR",
      track: "study",
      name: "Northbridge Institute of Technology",
      en: "Northbridge Institute of Technology",
      short: "NB",
      color: "#0f766e",
      domain: "admissions.nbit.edu.example",
      senderDisplay: "NBIT Graduate Admissions",
      senderUser: "grad-admissions",
      ccList: "dean-fellowship@nbit.edu.example",
      city: "Boston / Cambridge",
      dept: "School of Computing & Data Science",
      role: "M.S. in Computer Science",
      rank: "Full-Time Graduate Program",
      style: "foreign",
      lang: "en",
      address: "120 Observatory Ave, Northbridge, MA 02138",
      legal: "This admission offer is subject to receipt of your official final transcripts and confirmation of your enrollment deposit prior to the stated deadline.",
      tiers: {
        solid: { score: "GPA 3.65", retest: "TOEFL 105", rank: "Admitted (Regular)", scholarship: "USD 5,000 Entry Grant" },
        ideal: { score: "GPA 3.85", retest: "TOEFL 112", rank: "Admitted with Merit", scholarship: "USD 15,000 Dean's Scholarship" },
        ssp:   { score: "GPA 3.96", retest: "TOEFL 116", rank: "Fellowship Recipient", scholarship: "USD 35,000 Full Merit Award" },
      },
      perks: "Graduate research assistantship eligibility, career center coaching, campus housing priority",
      builtin: true,
    },

    /* Track 4: Civil Service Admission (考公拟录用) */
    {
      id: "prov_civil",
      rarity: "R",
      track: "civil",
      name: "省直机关公务员考录工作办公室",
      en: "Provincial Civil Service Examination Office",
      short: "公",
      color: "#991b1b",
      domain: "kaolu.gov.example",
      senderDisplay: "公务员考录工作办公室",
      senderUser: "notice",
      ccList: "hr-archive@kaolu.gov.example",
      city: "省会城市（中心城区）",
      dept: "省发展与数字经济委员会",
      role: "综合管理岗（一级科员）",
      rank: "行政编制 · 代码 010327",
      style: "redhead",
      lang: "zh",
      address: "省政府综合办公大楼东配楼 3 层",
      legal: "本通知为拟录用阶段电子提醒，正式录用文件与报到介绍信以组织部门书面盖章通知为准。",
      tiers: {
        solid: { score: "139.6", retest: "83.4", rank: "综合第 2 名（进面守擂）", scholarship: "笔试 69.8 + 面试 83.4" },
        ideal: { score: "148.2", retest: "88.2", rank: "综合第 1 名", scholarship: "行测 75.4 / 申论 72.8" },
        ssp:   { score: "156.5", retest: "92.0", rank: "岗位第 1 名（断层领先）", scholarship: "行测 79.5 / 申论 77.0" },
      },
      perks: "规范行政编制、体检与政治考察均已通过、五险二金与规范休假保障",
      builtin: true,
    },
  ];

  function randRef(prefix) {
    const year = new Date().getFullYear();
    const num = String(Math.floor(10000 + Math.random() * 89999));
    return `${prefix}-${year}-${num}`;
  }

  function formatMoney(n) {
    return Number(n).toLocaleString("zh-CN");
  }

  function formatDateCn(date) {
    return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
  }

  function formatTimeShort(date) {
    const now = new Date();
    const diffDays = Math.floor((now - date) / 86400000);
    if (diffDays === 0) {
      return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    }
    if (diffDays === 1) return "昨天";
    if (diffDays < 7) {
      return ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][date.getDay()];
    }
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }

  function getBrandById(brands, id) {
    return brands.find((b) => b.id === id) || brands[0];
  }

  function buildAnnualEstimate(track, comp) {
    if (track !== "offer") return "";
    const monthly = Number(String(comp.monthly || 0).replace(/[^\d.]/g, ""));
    const months = Number(String(comp.months || 12).replace(/[^\d.]/g, ""));
    const baseAnnual = monthly * months;
    const bonusNum = Number(String(comp.bonus || "").replace(/[^\d.]/g, "")) || 0;
    const signonNum = Number(String(comp.signon || "").replace(/[^\d.]/g, "")) || 0;
    const equityMatch = String(comp.equity || "").match(/([\d,]+)\s*元/);
    const equityNum = equityMatch ? Number(equityMatch[1].replace(/,/g, "")) : 0;
    const total = baseAnnual + (bonusNum > 1000 ? bonusNum : 0) + signonNum + equityNum;
    if (!total) return "";
    if (total >= 10000) {
      return `约 ${(total / 10000).toFixed(1)} 万元 / 年（参考综合包）`;
    }
    return `约 ${formatMoney(total)} 元 / 年`;
  }

  /* Build the prior realistic process thread leading up to the Offer / Admission */
  function buildProcessThread(brand, userCfg, now) {
    const daysAgo = (d, h = 10, m = 24) => {
      const dt = new Date(now.getTime() - d * 86400000);
      dt.setHours(h, m, 0, 0);
      return dt;
    };
    const name = userCfg.name;
    const role = userCfg.role;
    const senderAddr = `${brand.senderUser}@${brand.domain}`;

    if (brand.track === "postgrad") {
      return [
        {
          id: "p1",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(28, 9, 15)) + " 09:15",
          preview: "初试成绩查询及复试分数线公告已发布",
          body: `<p>${name} 同学：</p><p>您好！我院 ${role} 专业初试成绩复核工作已完成，复试基本分数线及资格名单已在研招网同步公示。请按要求提前准备好身份证、准考证及成绩单原件。</p>`,
        },
        {
          id: "p2",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(11, 14, 40)) + " 14:40",
          preview: "复试通知单与考场安排确认",
          body: `<p>${name} 同学：</p><p>经学院研究生招生工作小组审核，现邀请你参加 <b>${userCfg.dept}</b> 专业复试考核。复试包含专业综合笔试与导师组面试，请于考前 30 分钟抵达候考室完成抽签。</p>`,
        },
        {
          id: "p3",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(3, 17, 12)) + " 17:12",
          preview: "复试成绩核对完毕，拟录取名单进入审核阶段",
          body: `<p>${name} 同学：</p><p>你的复试考核已顺利结束，学院已完成综合成绩汇总与校级审核。正式拟录取确认邮件将于近期发送至本邮箱，请保持关注。</p>`,
        },
      ];
    }

    if (brand.track === "study") {
      return [
        {
          id: "p1",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(42, 22, 8)) + " 22:08",
          preview: "Application Received — Thank you for applying",
          body: `<p>Dear ${name},</p><p>We confirm receipt of your complete application for the <b>${role}</b> program at ${brand.name}. All supporting transcripts and recommendation letters have been forwarded to the Admissions Committee.</p>`,
        },
        {
          id: "p2",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(16, 20, 35)) + " 20:35",
          preview: "Your application is under final committee review",
          body: `<p>Dear ${name},</p><p>Your file has moved to the final review stage with the ${userCfg.dept} faculty committee. Decisions are released on a rolling basis via email.</p>`,
        },
      ];
    }

    if (brand.track === "civil") {
      return [
        {
          id: "p1",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(35, 10, 0)) + " 10:00",
          preview: "资格复审与面试入围通知",
          body: `<p>${name} 考生：</p><p>你在本次公务员招录考试笔试中达到职位（${userCfg.rank}）面试入围线，请携带本人学历学位证书及报名表前往指定地点参加资格复审。</p>`,
        },
        {
          id: "p2",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(14, 16, 20)) + " 16:20",
          preview: "体检与政治考察环节通知",
          body: `<p>${name} 考生：</p><p>依据综合成绩从高到低顺序，你已进入体检及政治考察环节。请于本周五前配合完成档案核查与体检复核。</p>`,
        },
      ];
    }

    // Standard corporate interview chain
    if (brand.lang === "en") {
      return [
        {
          id: "p1",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(21, 11, 2)) + " 11:02",
          preview: `Application received for ${role}`,
          body: `<p>Hi ${name},</p><p>Thank you for applying for the <b>${role}</b> role at ${brand.name}. Our recruiting team is reviewing your background and will reach out shortly if there is a match.</p>`,
        },
        {
          id: "p2",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(13, 15, 25)) + " 15:25",
          preview: "Technical Interview Invitation — Round 1 & 2",
          body: `<p>Hi ${name},</p><p>We'd love to invite you to virtual technical interviews with the <b>${userCfg.dept}</b> team. Both sessions will focus on system design, problem solving, and past project deep dives.</p>`,
        },
        {
          id: "p3",
          sender: brand.senderDisplay,
          email: senderAddr,
          time: formatDateCn(daysAgo(5, 17, 45)) + " 17:45",
          preview: "Final Hiring Manager Chat & Compensation Alignment",
          body: `<p>Hi ${name},</p><p>Thank you for the thoughtful conversations throughout the interview loop. The hiring committee has shared very positive feedback, and we are finalizing the official offer package for your review.</p>`,
        },
      ];
    }

    return [
      {
        id: "p1",
        sender: brand.senderDisplay,
        email: senderAddr,
        time: formatDateCn(daysAgo(23, 10, 12)) + " 10:12",
        preview: `简历投递确认 - ${role}`,
        body: `<p>${name} 你好：</p><p>感谢你投递 <b>${brand.name} · ${userCfg.dept}</b> 的 <b>${role}</b> 岗位，我们已收到你的简历，将尽快安排初筛。</p>`,
      },
      {
        id: "p2",
        sender: brand.senderDisplay,
        email: senderAddr,
        time: formatDateCn(daysAgo(15, 14, 30)) + " 14:30",
        preview: "第一轮专业面试邀请（视频会议）",
        body: `<p>${name} 你好：</p><p>诚挚邀请你参加 <b>${role}</b> 一面。会议时长约 50 分钟，请提前调试网络与摄像头。期待与你的交流。</p>`,
      },
      {
        id: "p3",
        sender: brand.senderDisplay,
        email: senderAddr,
        time: formatDateCn(daysAgo(9, 16, 18)) + " 16:18",
        preview: "第二轮业务负责人面试邀请",
        body: `<p>${name} 你好：</p><p>恭喜通过初试，现邀请你进入 <b>${userCfg.dept}</b> 业务二面。本次沟通将围绕过往核心项目复盘与业务理解展开。</p>`,
      },
      {
        id: "p4",
        sender: brand.senderDisplay,
        email: senderAddr,
        time: formatDateCn(daysAgo(4, 11, 50)) + " 11:50",
        preview: "HR 综合面完成 · 录用审批推进中",
        body: `<p>${name} 你好：</p><p>感谢配合完成所有面试流程。目前录用审批与薪酬定级已提交至委员会审批，正式书面通知预计将于 2-3 个工作日内发送至本邮箱，请留意查收。</p>`,
      },
    ];
  }

  /* Create a complete, authentic Offer / Admission Email object */
  /* Resolve 3 distinct R / SR / SSR role cards for any built-in or custom brand */
  function getRoleVariants(brand) {
    if (brand.roleVariants && brand.roleVariants.R && brand.roleVariants.SR && brand.roleVariants.SSR) {
      return brand.roleVariants;
    }
    if (brand.track === "postgrad") {
      return {
        R:   { role: `${brand.role}（常规批）`, rank: "全日制 · 普通学业奖学金", dept: brand.dept },
        SR:  { role: `${brand.role}（一等奖）`, rank: "全日制 · 复试前列", dept: brand.dept },
        SSR: { role: `${brand.role}（卓越直博/特等奖）`, rank: "顶尖学者专项", dept: brand.dept },
      };
    }
    if (brand.track === "study") {
      return {
        R:   { role: brand.role, rank: "Admitted (Regular)", dept: brand.dept },
        SR:  { role: `${brand.role} (Merit)`, rank: "Admitted with Scholarship", dept: brand.dept },
        SSR: { role: `${brand.role} (Fellowship)`, rank: "Dean's Full Fellowship", dept: brand.dept },
      };
    }
    if (brand.track === "civil") {
      return {
        R:   { role: brand.role, rank: "行政编制 · 综合前 3", dept: brand.dept },
        SR:  { role: `${brand.role}（岗位第 1）`, rank: "行政编制 · 高分上岸", dept: brand.dept },
        SSR: { role: `${brand.role}（断层第 1）`, rank: "选调 / 重点专项编制", dept: brand.dept },
      };
    }
    if (brand.lang === "en") {
      return {
        R:   { role: `Junior ${brand.role}`, rank: "Regular / Full-Time", dept: brand.dept },
        SR:  { role: brand.role, rank: brand.rank || "Core Track", dept: brand.dept },
        SSR: { role: `Staff / Principal ${brand.role}`, rank: "Top-Band SSP Track", dept: brand.dept },
      };
    }
    return {
      R:   { role: `${brand.role}（白菜）`, rank: "正式员工", dept: brand.dept },
      SR:  { role: `${brand.role}（SP）`, rank: brand.rank || "核心序列", dept: brand.dept },
      SSR: { role: `SSP · 首席 / 专项${brand.role}`, rank: "顶尖人才专项", dept: brand.dept },
    };
  }

  function createHeroEmail(brand, cfg) {
    const companyRarity = brand.rarity || "SR";
    const roleRarity = cfg.roleRarity || "SR";
    const now = new Date();
    const deadlineDate = new Date(now.getTime() + 4 * 86400000);
    const deadlineStr = brand.lang === "en"
      ? `${deadlineDate.getFullYear()}-${String(deadlineDate.getMonth() + 1).padStart(2, "0")}-${String(deadlineDate.getDate()).padStart(2, "0")} 18:00`
      : `${formatDateCn(deadlineDate)} 18:00`;

    const refPrefix = brand.track === "postgrad" ? "YZB" : brand.track === "study" ? "ADM" : brand.track === "civil" ? "KL" : "HR";
    const docRef = randRef(refPrefix);
    const trackMeta = TRACK_META[brand.track] || TRACK_META.offer;
    const annualEst = buildAnnualEstimate(brand.track, cfg.comp);
    const senderAddr = `${brand.senderUser}@${brand.domain}`;

    let subject = "";
    let snippet = "";
    let attachmentName = "";
    let secondaryAttachmentName = "";
    let bodyHtml = "";

    if (brand.track === "postgrad") {
      subject = `【拟录取通知】${cfg.name} - ${cfg.dept}（${cfg.role}）`;
      snippet = `经学院复试与学校招生工作领导小组审核，你已被我校拟录取为 2027 级硕士研究生，请查收附件确认。`;
      attachmentName = `【拟录取通知单】_${cfg.name}_${cfg.role}.pdf`;
      secondaryAttachmentName = `调档函与新生政审须知.pdf`;
      bodyHtml = buildLetterShell(brand, docRef, true, `
        <p><span class="maskable">${cfg.name}</span> 同学：</p>
        <p>经参加我校 2027 年全国硕士研究生招生考试初试及复试综合考核，并经学校研究生招生工作领导小组审核通过，现正式通知你已被我校<strong>拟录取</strong>。相关信息如下：</p>
        <div class="letter-kv-box">
          <div class="kv-k">拟录取学院</div><div class="kv-v">${cfg.dept}</div>
          <div class="kv-k">拟录取专业</div><div class="kv-v">${cfg.role}</div>
          <div class="kv-k">培养类别</div><div class="kv-v">${cfg.rank}</div>
          <div class="kv-k">报到校区</div><div class="kv-v">${cfg.city}</div>
          <div class="kv-k">预计入学</div><div class="kv-v">${cfg.startDate}</div>
          ${cfg.hideCompInBody ? `<div class="kv-k">奖助与排名</div><div class="kv-v">详见加密附件《拟录取通知单》</div>` : `<div class="kv-k">综合排名</div><div class="kv-v">${cfg.comp.rank} · ${cfg.comp.scholarship}</div>`}
        </div>
        <div class="letter-deadline">请在 <strong>${deadlineStr}</strong> 前登录确认或直接回复本邮件确认接受拟录取资格，后续调档与导师双选通知将按流程下发。</div>
        <div class="letter-signoff">${brand.name}<br/>研究生招生办公室<br/>${formatDateCn(now)}</div>
      `);
    } else if (brand.track === "study") {
      subject = `Offer of Admission — ${cfg.role} | ${brand.name}`;
      snippet = `Congratulations! The Admissions Committee is pleased to offer you admission to ${cfg.role} for ${cfg.startDate}.`;
      attachmentName = `Official_Admission_Letter_${cfg.name.replace(/\s+/g, "_")}.pdf`;
      secondaryAttachmentName = `Scholarship_&_Enrollment_Guide.pdf`;
      bodyHtml = buildLetterShell(brand, docRef, false, `
        <p>Dear <span class="maskable">${cfg.name}</span>,</p>
        <p>On behalf of the Admissions Committee at <strong>${brand.name}</strong>, I am delighted to inform you that you have been offered admission to the <strong>${cfg.role}</strong> program beginning in <strong>${cfg.startDate}</strong>.</p>
        <p>Your academic record, technical foundation, and potential for research leadership stood out among a highly competitive global applicant pool.</p>
        <div class="letter-kv-box">
          <div class="kv-k">School</div><div class="kv-v">${cfg.dept}</div>
          <div class="kv-k">Program</div><div class="kv-v">${cfg.role}</div>
          <div class="kv-k">Degree Track</div><div class="kv-v">${cfg.rank}</div>
          <div class="kv-k">Campus</div><div class="kv-v">${cfg.city}</div>
          <div class="kv-k">Entry Term</div><div class="kv-v">${cfg.startDate}</div>
          ${cfg.hideCompInBody ? `<div class="kv-k">Financial Award</div><div class="kv-v">Included in the attached official letter</div>` : `<div class="kv-k">Scholarship</div><div class="kv-v">${cfg.comp.scholarship}</div>`}
        </div>
        <div class="letter-deadline">Please review the attached official letter and respond with your enrollment decision no later than <strong>${deadlineStr}</strong>.</div>
        <div class="letter-signoff">Sincerely,<br/>Office of Graduate Admissions<br/>${brand.name}</div>
      `);
    } else if (brand.track === "civil") {
      subject = `【拟录用通知】${cfg.name} - ${cfg.dept} ${cfg.role}`;
      snippet = `体检及政治考察环节均已合格，现正式通知拟录用及公示确认相关事宜，请于截止时间前回复。`;
      attachmentName = `【拟录用通知书】_${cfg.name}_${cfg.dept}.pdf`;
      secondaryAttachmentName = `新录用公务员报到须知.pdf`;
      bodyHtml = buildLetterShell(brand, docRef, true, `
        <p><span class="maskable">${cfg.name}</span> 考生：</p>
        <p>根据公务员录用工作有关规定，经笔试、面试、体检及政治考察等程序，现拟录用你为 <strong>${cfg.dept}</strong> 工作人员。相关职位信息如下：</p>
        <div class="letter-kv-box">
          <div class="kv-k">招录机关</div><div class="kv-v">${cfg.dept}</div>
          <div class="kv-k">职位名称</div><div class="kv-v">${cfg.role}</div>
          <div class="kv-k">编制与代码</div><div class="kv-v">${cfg.rank}</div>
          <div class="kv-k">工作地点</div><div class="kv-v">${cfg.city}</div>
          <div class="kv-k">预计报到</div><div class="kv-v">${cfg.startDate}</div>
          ${cfg.hideCompInBody ? `<div class="kv-k">成绩核验</div><div class="kv-v">详见附件《拟录用通知书》</div>` : `<div class="kv-k">综合排名</div><div class="kv-v">${cfg.comp.rank}（总分 ${cfg.comp.score}）</div>`}
        </div>
        <div class="letter-deadline">请于 <strong>${deadlineStr}</strong> 前点击回复确认本人知悉拟录用安排，以便统筹办理档案转递及入职培训事宜。</div>
        <div class="letter-signoff">${brand.name}<br/>${formatDateCn(now)}</div>
      `);
    } else if (brand.lang === "en") {
      const enBrandName = brand.en || brand.name;
      subject = `Offer of Employment — ${cfg.role} | ${enBrandName}`;
      snippet = `We are pleased to formally extend an offer for the ${cfg.role} position based in ${cfg.city}. Please review the attached letter.`;
      attachmentName = `Offer_Letter_${cfg.name.replace(/\s+/g, "_")}_${cfg.role.replace(/[^a-zA-Z0-9]+/g, "_")}.pdf`;
      secondaryAttachmentName = `Benefits_&_Onboarding_Summary.pdf`;
      bodyHtml = buildLetterShell(brand, docRef, false, `
        <p>Dear <span class="maskable">${cfg.name}</span>,</p>
        <p>Following our recent conversations, we are pleased to formally extend an offer of employment for the position of <strong>${cfg.role}</strong> with <strong>${enBrandName}</strong>.</p>
        <div class="letter-kv-box">
          <div class="kv-k">Department</div><div class="kv-v">${cfg.dept}</div>
          <div class="kv-k">Position</div><div class="kv-v">${cfg.role}</div>
          <div class="kv-k">Level / Type</div><div class="kv-v">${cfg.rank}</div>
          <div class="kv-k">Location</div><div class="kv-v">${cfg.city}</div>
          <div class="kv-k">Start Date</div><div class="kv-v">${cfg.startDate}</div>
          ${cfg.hideCompInBody ? `<div class="kv-k">Compensation</div><div class="kv-v">Confidential — please open the attached PDF</div>` : `<div class="kv-k">Est. Package</div><div class="kv-v maskable">${formatMoney(cfg.comp.monthly)} × ${cfg.comp.months} / yr + Equity/Bonus</div>`}
        </div>
        <p>Please open the attached PDF offer letter for the full compensation breakdown, equity vesting schedule, and onboarding contingencies.</p>
        <div class="letter-deadline">Kindly reply to confirm your decision before <strong>${deadlineStr}</strong>. If you have any questions regarding the terms, feel free to reach out directly.</div>
        <div class="letter-signoff">Best regards,<br/>${brand.senderDisplay}<br/>${enBrandName}</div>
      `);
    } else if (brand.style === "game-intent") {
      subject = `【录用意向书】${brand.name}校园招聘录用意向书 - ${cfg.name}`;
      snippet = `Hi, ${cfg.name}！请收下这份属于你的${brand.name}录用意向书，期待不久后一起完成创造世界的约定！`;
      attachmentName = `【录用意向书】_${cfg.name}_${cfg.role}.pdf`;
      secondaryAttachmentName = `入职福利与校招常见问题指引.pdf`;
      bodyHtml = buildGameIntentCardHtml(brand, cfg, docRef, deadlineStr);
    } else {
      subject = `【录用通知书】${cfg.name} - ${cfg.role}（${cfg.city}）`;
      snippet = `很高兴正式通知你已通过全部面试评估，现诚挚邀请你加入 ${brand.name}。完整薪酬与入职细则详见附件 PDF。`;
      attachmentName = `【录用通知书】_${cfg.name}_${cfg.role}.pdf`;
      secondaryAttachmentName = `入职指引与薪酬福利说明.pdf`;
      bodyHtml = buildLetterShell(brand, docRef, brand.style === "redhead", `
        <p>亲爱的 <span class="maskable">${cfg.name}</span>：</p>
        <p>您好！感谢您在面试过程中展现出的专业能力与认真态度。经过用人部门及招聘委员会的综合评估，我们非常高兴地正式邀请您加入 <strong>${brand.name}</strong>。</p>
        <div class="letter-kv-box">
          <div class="kv-k">录用部门</div><div class="kv-v">${cfg.dept}</div>
          <div class="kv-k">职位名称</div><div class="kv-v">${cfg.role}</div>
          <div class="kv-k">职级 / 类型</div><div class="kv-v">${cfg.rank}</div>
          <div class="kv-k">工作地点</div><div class="kv-v">${cfg.city}</div>
          <div class="kv-k">预计报到</div><div class="kv-v">${cfg.startDate}</div>
          ${cfg.hideCompInBody ? `<div class="kv-k">薪酬明细</div><div class="kv-v">已加密展示于下方 PDF 附件，请点击查阅</div>` : `<div class="kv-k">年度综合包</div><div class="kv-v maskable">${annualEst || `${formatMoney(cfg.comp.monthly)} × ${cfg.comp.months} 薪`}</div>`}
        </div>
        <p>您的完整薪酬构成、福利补贴、试用期约定及报到前准备清单均已载明于附件《录用通知书》中，请点击下方附件卡片仔细查阅。</p>
        <div class="letter-deadline">请于 <strong>${deadlineStr}</strong> 前直接回复本邮件确认是否接受录用；如有入职时间或方案相关问题，也欢迎随时沟通。</div>
        <div class="letter-signoff">期待您的加入！<br/>${brand.senderDisplay}<br/>${formatDateCn(now)}</div>
      `);
    }

    return {
      id: "hero-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      isHero: true,
      folder: "inbox",
      track: brand.track,
      brandId: brand.id,
      companyRarity,
      roleRarity,
      brandSnapshot: JSON.parse(JSON.stringify(brand)),
      cfgSnapshot: JSON.parse(JSON.stringify(cfg)),
      docRef,
      deadlineStr,
      annualEst,
      sender: brand.senderDisplay,
      senderShort: brand.short,
      senderColor: brand.color,
      email: senderAddr,
      cc: brand.ccList || "",
      to: cfg.email,
      subject,
      snippet,
      timestamp: now.getTime(),
      timeDisplay: formatTimeShort(now),
      fullDate: formatDateCn(now) + ` ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`,
      unread: true,
      starred: false,
      verified: true,
      label: trackMeta.tag,
      labelColor: trackMeta.tagColor,
      decisionStatus: null, // null | 'accepted' | 'declined' | 'negotiating'
      bodyHtml,
      attachments: [
        { name: attachmentName, size: `${380 + Math.floor(Math.random() * 240)} KB`, kind: "primary" },
        { name: secondaryAttachmentName, size: `${620 + Math.floor(Math.random() * 380)} KB`, kind: "secondary" },
      ],
      thread: cfg.includeHistory ? buildProcessThread(brand, cfg, now) : [],
    };
  }

  /* Iconic Game-Studio Intent Letter Poster (100% original SVG mascot + mailbox + ticket layout) */
  function buildGameIntentCardHtml(brand, cfg, docRef, deadlineStr) {
    const senderAddr = `${brand.senderUser}@${brand.domain}`;
    return `
      <div class="game-intent-poster">
        <div class="gip-bg-word w1">TECH</div>
        <div class="gip-bg-word w2">MAKER</div>
        <div class="gip-corner-tl">SOMETHING NEW<br/>SOMETHING EXCITING<br/>BEYOND IMAGINATION</div>
        <div class="gip-corner-tr">◀◀◀</div>
        <div class="gip-plus-grid">+ + +<br/>+ + +<br/>+ + +</div>
        <div class="gip-side-vertical">CREATE WORLDS WITH PASSION</div>

        <!-- Original Peeking Chibi Mascot ("小鱼助手") SVG -->
        <div class="gip-mascot-wrap" aria-hidden="true">
          <svg viewBox="0 0 180 140" width="170" height="132">
            <!-- Soft back hair -->
            <ellipse cx="90" cy="76" rx="50" ry="44" fill="#eef4ff"/>
            <path d="M40 72 C32 96, 36 112, 52 114 C48 96, 52 84, 58 76 Z" fill="#e2ecfb"/>
            <path d="M140 72 C148 96, 144 112, 128 114 C132 96, 128 84, 122 76 Z" fill="#e2ecfb"/>
            <!-- Ahoge hair strand -->
            <path d="M90 32 Q98 10 112 18 Q98 20 96 34 Z" fill="#f5f9ff" stroke="#d9e5f6" stroke-width="1.2"/>
            <!-- Cute neck & shirt -->
            <path d="M62 112 L118 112 L126 140 L54 140 Z" fill="#ffe98a"/>
            <path d="M78 112 L90 126 L102 112 Z" fill="#ffffff"/>
            <path d="M88 122 L92 122 L95 140 L85 140 Z" fill="#475569"/>
            <!-- Face -->
            <ellipse cx="90" cy="80" rx="38" ry="33" fill="#fff2e6"/>
            <!-- Soft blush -->
            <ellipse cx="64" cy="90" rx="7" ry="4" fill="#ffb8cc" opacity="0.55"/>
            <ellipse cx="116" cy="90" rx="7" ry="4" fill="#ffb8cc" opacity="0.55"/>
            <!-- Winking left eye -->
            <path d="M62 82 Q72 76 80 82" fill="none" stroke="#8a5a44" stroke-width="3.2" stroke-linecap="round"/>
            <!-- Bright amber right eye -->
            <ellipse cx="106" cy="83" rx="9" ry="10.5" fill="#7c2d12"/>
            <ellipse cx="106" cy="85" rx="7.5" ry="7.5" fill="#ea580c"/>
            <ellipse cx="106" cy="86" rx="4.5" ry="5" fill="#fbbf24"/>
            <circle cx="102" cy="79" r="3" fill="#ffffff"/>
            <circle cx="109" cy="89" r="1.4" fill="#ffffff"/>
            <!-- Round glasses -->
            <circle cx="71" cy="82" r="15.5" fill="rgba(255,255,255,0.22)" stroke="#e2b99b" stroke-width="2.6"/>
            <circle cx="107" cy="82" r="15.5" fill="rgba(255,255,255,0.22)" stroke="#e2b99b" stroke-width="2.6"/>
            <path d="M86.5 82 Q90 79 91.5 82" fill="none" stroke="#e2b99b" stroke-width="2.4"/>
            <!-- Happy smile -->
            <path d="M86 98 Q90 102 94 98" fill="none" stroke="#b46b5a" stroke-width="2" stroke-linecap="round"/>
            <!-- Bangs -->
            <path d="M44 68 Q62 28 106 32 Q132 38 138 70 Q120 56 106 60 Q92 48 82 62 Q68 50 56 64 Q49 60 44 68 Z" fill="#f7faff" stroke="#dbe6f5" stroke-width="1.2"/>
            <!-- Signature original "M" round hairclip badge -->
            <g transform="translate(60, 42) rotate(-22)">
              <ellipse cx="0" cy="0" rx="18" ry="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
              <text x="0" y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#ec4899" font-family="Arial Rounded MT Bold, sans-serif">M</text>
            </g>
            <!-- Cute peeking hand holding yellow pencil -->
            <g transform="translate(128, 92) rotate(16)">
              <rect x="0" y="-16" width="9" height="28" rx="2" fill="#facc15" stroke="#d97706" stroke-width="0.9"/>
              <polygon points="0,12 9,12 4.5,20" fill="#fde68a"/>
              <polygon points="3,17 6,17 4.5,20" fill="#475569"/>
              <rect x="0" y="-21" width="9" height="5" rx="1.5" fill="#f87171"/>
            </g>
            <circle cx="128" cy="108" r="7.5" fill="#fff2e6" stroke="#efd4be" stroke-width="1"/>
            <circle cx="54" cy="112" r="7.5" fill="#fff2e6" stroke="#efd4be" stroke-width="1"/>
          </svg>
        </div>

        <!-- Ticket Stack -->
        <div class="gip-ticket-stack">
          <div class="gip-ticket-backing"></div>
          <div class="gip-ticket-card">
            <div class="gip-card-main">
              <div class="gip-mini-motto">■ CREATE WORLDS<br/>WITH PASSION</div>
              <div class="gip-title-wrap">
                <div class="gip-title-script">Joyful</div>
                <div class="gip-title">录用意向书</div>
              </div>
              <div class="gip-greeting">Hi, <span class="maskable">${cfg.name}</span></div>
              <div class="gip-copy">
                请收下这份属于你的${brand.name}校园招聘录用意向书<br/>
                期待不久后，我们一起完成创造世界的约定！
              </div>
              <div class="gip-question">请问是否接受此意向书？</div>
              <div class="gip-pill-row">
                <button type="button" class="gip-pill accept" data-card-action="accept">接受</button>
                <button type="button" class="gip-pill decline" data-card-action="decline">放弃</button>
              </div>
            </div>
            <div class="gip-card-perforated">
              <div class="gip-help-text">
                如遇问题请与对接HR联络或将问题反馈至<br/>
                <span class="gip-help-mail">✉ ${senderAddr}</span>
              </div>
            </div>
          </div>

          <!-- Cute original yellow mailbox + tiny flying envelope -->
          <svg class="gip-mailbox-svg" viewBox="0 0 110 92" aria-hidden="true">
            <!-- Little blue & pink stars -->
            <path d="M92 22 L95 28 L102 29 L97 34 L98 41 L92 37 L86 41 L87 34 L82 29 L89 28 Z" fill="#60a5fa"/>
            <path d="M96 48 L98 52 L103 53 L99 56 L100 61 L96 58 L92 61 L93 56 L89 53 L94 52 Z" fill="#f9a8d4"/>
            <!-- Mailbox body -->
            <rect x="26" y="42" width="48" height="32" rx="14" fill="#fbbf24"/>
            <rect x="26" y="54" width="48" height="22" rx="4" fill="#f59e0b"/>
            <path d="M36 42 L36 74 L14 78 L14 54 Z" fill="#fde68a" stroke="#eab308" stroke-width="1"/>
            <!-- Red flag -->
            <rect x="64" y="24" width="3" height="24" rx="1.5" fill="#dc2626"/>
            <rect x="64" y="22" width="12" height="9" rx="1.5" fill="#ef4444"/>
            <!-- Little white letter peeking out -->
            <g transform="translate(22, 46) rotate(-14)">
              <rect x="0" y="0" width="24" height="16" rx="2" fill="#ffffff" stroke="#e2e8f0"/>
              <path d="M0 1 L12 9 L24 1" fill="none" stroke="#94a3b8" stroke-width="1"/>
              <circle cx="12" cy="8" r="2.2" fill="#ef4444"/>
            </g>
            <!-- Flying envelope above -->
            <g transform="translate(4, 14) rotate(-20)">
              <rect x="0" y="0" width="22" height="14" rx="2" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
              <path d="M0 1 L11 8 L22 1" fill="none" stroke="#d97706" stroke-width="1"/>
              <circle cx="11" cy="7" r="1.8" fill="#ef4444"/>
            </g>
          </svg>
        </div>

        <div class="gip-wordmark">
          <span>MahaFish</span>
          <span class="gip-wordmark-sub">${brand.name} · ${docRef}</span>
        </div>
      </div>
      <div class="gip-info-strip">
        <div><strong>部门：</strong>${cfg.dept}</div>
        <div><strong>岗位：</strong>${cfg.role}</div>
        <div><strong>地点：</strong>${cfg.city}</div>
        <div><strong>报到：</strong>${cfg.startDate}</div>
        <div><strong>截止确认：</strong>${deadlineStr}</div>
        <div><strong>薪酬包：</strong>${cfg.hideCompInBody ? "详见下方 PDF 附件" : `<span class="maskable">${buildAnnualEstimate(brand.track, cfg.comp)}</span>`}</div>
      </div>
    `;
  }

  function buildLetterShell(brand, docRef, isRedhead, innerHtml) {
    if (isRedhead) {
      const hc = brand.color || "#b91c1c";
      return `
        <div class="email-letter-card">
          <div class="letter-redhead-top" style="border-bottom-color:${hc};">
            <div class="letter-redhead-org" style="color:${hc};">${brand.name}</div>
            <div class="letter-redhead-docno">文件编号：${docRef}</div>
          </div>
          <div class="letter-content">${innerHtml}</div>
          <div class="letter-footer-legal">${brand.address} · ${brand.legal}<br/>注：本界面为模拟体验演示，不构成具有法律效力的真实通知。</div>
        </div>
      `;
    }
    if (brand.style === "editorial-warm") {
      return `
        <div class="email-letter-card letter-editorial-warm">
          <div class="letter-accent-bar" style="background: ${brand.color}; height: 5px;"></div>
          <div class="letter-header-strip">
            <div class="letter-brand-lockup">
              <div class="letter-brand-icon" style="background:${brand.color};border-radius:50%;">${brand.short}</div>
              <div>
                <div class="letter-brand-name" style="font-family:var(--font-serif);font-size:18px;">${brand.name}</div>
                <div class="letter-brand-sub">${brand.en || brand.domain}</div>
              </div>
            </div>
            <div class="letter-doc-ref">REF: ${docRef}</div>
          </div>
          <div class="letter-content">${innerHtml}</div>
          <div class="letter-footer-legal">${brand.address}<br/>${brand.legal} · 模拟体验演示</div>
        </div>
      `;
    }
    if (brand.style === "mono-obsidian") {
      return `
        <div class="email-letter-card letter-mono-obsidian">
          <div class="letter-obsidian-head">
            <div class="letter-brand-lockup">
              <div class="letter-brand-icon" style="background:#ffffff;color:#0d0d0d;">${brand.short}</div>
              <div>
                <div class="letter-brand-name" style="color:#ffffff;">${brand.name}</div>
                <div class="letter-brand-sub" style="color:#a1a1aa;">${brand.en || brand.domain}</div>
              </div>
            </div>
            <div class="letter-doc-ref" style="color:#a1a1aa;">REF: ${docRef}</div>
          </div>
          <div class="letter-content">${innerHtml}</div>
          <div class="letter-footer-legal">${brand.address}<br/>${brand.legal} · 模拟体验演示</div>
        </div>
      `;
    }
    return `
      <div class="email-letter-card">
        <div class="letter-accent-bar" style="background: ${brand.color};"></div>
        <div class="letter-header-strip">
          <div class="letter-brand-lockup">
            <div class="letter-brand-icon" style="background:${brand.color};">${brand.short}</div>
            <div>
              <div class="letter-brand-name">${brand.name}</div>
              <div class="letter-brand-sub">${brand.en || brand.domain}</div>
            </div>
          </div>
          <div class="letter-doc-ref">REF: ${docRef}</div>
        </div>
        <div class="letter-content">${innerHtml}</div>
        <div class="letter-footer-legal">${brand.address}<br/>${brand.legal} · 模拟体验演示</div>
      </div>
    `;
  }

  /* Build 2 Crisp A4 Sheets HTML for the Built-in PDF Viewer */
  function buildPdfPagesHtml(email, masked) {
    const b = email.brandSnapshot;
    const c = email.cfgSnapshot;
    const isRed = b.style === "redhead" || b.track === "postgrad" || b.track === "civil";
    const name = masked ? `${c.name.slice(0, 1)}**` : c.name;
    const emailText = masked ? "****@***.com" : c.email;
    const watermarkText = `${name} · 模拟体验 · 非真实凭证`;
    const wmSpans = Array.from({ length: 15 }, () => `<span>${watermarkText}</span>`).join("");

    const hc = b.color || "#b91c1c";
    const headerHtml = isRed
      ? `
        <div class="a4-redhead" style="border-bottom-color:${hc};">
          <div class="a4-redhead-title" style="color:${hc};">${b.name}</div>
          <div class="a4-redhead-sub">${email.docRef}　|　内部正式通知件</div>
        </div>
      `
      : `
        <div class="a4-header" style="border-bottom-color:${b.color};">
          <div class="a4-header-left">
            <div class="a4-logo-box" style="background:${b.color};">${b.short}</div>
            <div>
              <div class="a4-company-zh">${b.name}</div>
              <div class="a4-company-en">${b.en || b.domain}</div>
            </div>
          </div>
          <div class="a4-header-right">
            REF: ${email.docRef}<br/>
            DATE: ${formatDateCn(new Date(email.timestamp))}<br/>
            CONFIDENTIAL
          </div>
        </div>
      `;

    let docTitle = "录 用 通 知 书";
    let docSub = "OFFICIAL OFFER OF EMPLOYMENT";
    let salutation = `致：${name} 先生 / 女士`;
    let intro = `经公司多轮面试评估及录用委员会审批，现正式确认录用您为 <strong>${b.name}</strong> 员工，期待您与团队携手创造更大价值。具体录用与薪酬福利安排如下：`;
    let table1Title = "一、录用岗位基本信息";
    let table1Rows = `
      <tr><th>录用部门</th><td>${c.dept}</td><th>职位名称</th><td>${c.role}</td></tr>
      <tr><th>职级 / 序列</th><td>${c.rank}</td><th>工作地点</th><td>${c.city}</td></tr>
      <tr><th>预计报到日期</th><td>${c.startDate}</td><th>联系邮箱</th><td class="a4-num">${emailText}</td></tr>
    `;
    let table2Title = "二、薪酬与福利方案（税前）";
    let table2Rows = `
      <tr><th>月度基本工资</th><td class="a4-num">¥ ${masked ? "**,***" : formatMoney(c.comp.monthly)} / 月</td><th>年度发薪月数</th><td class="a4-num">${c.comp.months} 薪</td></tr>
      <tr><th>目标绩效奖金</th><td class="a4-num">${masked ? "***" : c.comp.bonus}</td><th>签约奖金 (Sign-on)</th><td class="a4-num">${masked ? "***" : c.comp.signon}</td></tr>
      <tr><th>股票 / 期权激励</th><td colspan="3" class="a4-num">${masked ? "保密显示" : c.comp.equity}</td></tr>
      <tr class="total-row"><th>年度综合包参考</th><td colspan="3" class="a4-num">${masked ? "已脱敏隐藏" : (email.annualEst || `¥ ${formatMoney(Number(c.comp.monthly) * Number(c.comp.months))} / 年`)}</td></tr>
      <tr><th>综合福利说明</th><td colspan="3">${b.perks}</td></tr>
    `;
    let page2Title = "三、报到须知与确认事项";
    let page2Notes = `
      <li>请于 <strong>${email.deadlineStr}</strong> 前通过原邮件回复确认是否接受本录用通知；逾期本通知将自动失效。</li>
      <li>入职前需完成标准背景调查与入职体检（三甲医院或指定合作体检机构），具体预约入口将在确认接受后发送。</li>
      <li>报到当日请携带身份证原件、最高学历学位证明原件、前雇主离职证明（如适用）及个人银行卡信息。</li>
      <li>薪酬、奖金及期权方案属于公司保密信息，请勿向任何第三方披露或公开传播。</li>
    `;
    let sealOrg = b.name.slice(0, 10);

    if (b.track === "postgrad") {
      docTitle = "硕士研究生拟录取通知单";
      docSub = "PROVISIONAL ADMISSION NOTICE · 2027";
      salutation = `考生：${name}`;
      intro = `经教育部及我校研究生招生工作领导小组审核批准，你已通过 2027 年全国硕士研究生招生考试初试与复试综合考核，现正式给予<strong>拟录取</strong>资格。`;
      table1Title = "一、拟录取信息";
      table1Rows = `
        <tr><th>录取学院</th><td>${c.dept}</td><th>拟录取专业</th><td>${c.role}</td></tr>
        <tr><th>学习方式</th><td>${c.rank}</td><th>报到校区</th><td>${c.city}</td></tr>
        <tr><th>预计入学时间</th><td>${c.startDate}</td><th>通知邮箱</th><td class="a4-num">${emailText}</td></tr>
      `;
      table2Title = "二、考核成绩与奖助评定";
      table2Rows = `
        <tr><th>初试总成绩</th><td class="a4-num">${c.comp.score} 分</td><th>复试综合成绩</th><td class="a4-num">${c.comp.retest} 分</td></tr>
        <tr class="total-row"><th>综合排名</th><td colspan="3" class="a4-num">${c.comp.rank}</td></tr>
        <tr><th>拟评新生奖学金</th><td colspan="3">${c.comp.scholarship}</td></tr>
        <tr><th>基础资助保障</th><td colspan="3">${b.perks}</td></tr>
      `;
      page2Title = "三、后续办理流程提示";
      page2Notes = `
        <li>请于 <strong>${email.deadlineStr}</strong> 前在系统确认拟录取信息，以免影响正式录检上报。</li>
        <li>调档函及思想政治审查表预计于当年 5 月开放下载，应届毕业生请交所在院系办理。</li>
        <li>拟录取名单公示期结束后，纸质《正式录取通知书》将通过 EMS 邮寄至本人预留地址。</li>
        <li>导师双选及校园卡/宿舍预选通知将于入学前 1 个月发布于研究生院官网。</li>
      `;
      sealOrg = "研招办示例章";
    } else if (b.track === "study") {
      docTitle = "OFFER OF ADMISSION";
      docSub = "GRADUATE ADMISSIONS · OFFICIAL DECISION";
      salutation = `Dear ${name},`;
      intro = `Congratulations! On behalf of the faculty and the Admissions Committee of <strong>${b.name}</strong>, I am honored to offer you admission to our graduate community. Your intellectual curiosity and achievements impressed every reviewer.`;
      table1Title = "1. Program & Enrollment Details";
      table1Rows = `
        <tr><th>School</th><td>${c.dept}</td><th>Program</th><td>${c.role}</td></tr>
        <tr><th>Degree Track</th><td>${c.rank}</td><th>Campus</th><td>${c.city}</td></tr>
        <tr><th>Entry Term</th><td>${c.startDate}</td><th>Email</th><td class="a4-num">${emailText}</td></tr>
      `;
      table2Title = "2. Academic Profile & Fellowship Award";
      table2Rows = `
        <tr><th>Academic Ref.</th><td class="a4-num">${c.comp.score}</td><th>Language Score</th><td class="a4-num">${c.comp.retest}</td></tr>
        <tr class="total-row"><th>Decision Tier</th><td colspan="3">${c.comp.rank}</td></tr>
        <tr><th>Merit Award</th><td colspan="3" class="a4-num">${c.comp.scholarship}</td></tr>
        <tr><th>Support Benefits</th><td colspan="3">${b.perks}</td></tr>
      `;
      page2Title = "3. Next Steps & Enrollment Conditions";
      page2Notes = `
        <li>Please confirm your acceptance decision before <strong>${email.deadlineStr}</strong>.</li>
        <li>Final official degree certificates and transcripts must be submitted prior to registration.</li>
        <li>International students will receive visa document (I-20 / CAS) instructions upon enrollment confirmation.</li>
        <li>Merit scholarships are applied automatically across your first academic year upon full-time matriculation.</li>
      `;
      sealOrg = "ADMISSIONS DEMO";
    } else if (b.track === "civil") {
      docTitle = "拟 录 用 通 知 书";
      docSub = "PROVISIONAL APPOINTMENT NOTICE";
      salutation = `${name} 考生：`;
      intro = `根据公务员招录有关规定，经公共科目笔试、面试、体检及政治考察等法定程序，你已符合录用条件，现通知拟录用至 <strong>${c.dept}</strong> 相关职位。`;
      table1Title = "一、拟录用职位信息";
      table1Rows = `
        <tr><th>招录机关</th><td>${c.dept}</td><th>拟录用职位</th><td>${c.role}</td></tr>
        <tr><th>编制与代码</th><td>${c.rank}</td><th>工作地点</th><td>${c.city}</td></tr>
        <tr><th>预计报到日期</th><td>${c.startDate}</td><th>联系邮箱</th><td class="a4-num">${emailText}</td></tr>
      `;
      table2Title = "二、考试综合成绩核验";
      table2Rows = `
        <tr><th>笔试总分</th><td class="a4-num">${c.comp.score}</td><th>面试成绩</th><td class="a4-num">${c.comp.retest}</td></tr>
        <tr class="total-row"><th>岗位综合排名</th><td colspan="3" class="a4-num">${c.comp.rank}</td></tr>
        <tr><th>分项参考</th><td colspan="3">${c.comp.scholarship}</td></tr>
        <tr><th>保障说明</th><td colspan="3">${b.perks}</td></tr>
      `;
      page2Title = "三、公示与报到须知";
      page2Notes = `
        <li>公示期间接受社会监督，公示无异议后由组织部门正式办理录用审批手续。</li>
        <li>请按规定时间办理人事档案转递、党团组织关系转接等事宜。</li>
        <li>报到当日请携带身份证、毕业证、学位证及近期免冠证件照。</li>
        <li>新录用人员须按规定参加初任培训，试用期为一年。</li>
      `;
      sealOrg = "考录办示例章";
    }

    const sealHtml = `
      <div class="mock-seal">
        <div class="mock-seal-inner">
          <div class="mock-seal-star">★</div>
          <div class="mock-seal-org">${sealOrg}</div>
          <div class="mock-seal-tag">模拟示例章</div>
        </div>
      </div>
    `;

    const page1 = `
      <article class="a4-sheet">
        <div class="a4-watermark">${wmSpans}</div>
        <div class="a4-content">
          ${headerHtml}
          <div class="a4-doc-title">${docTitle}</div>
          <div class="a4-doc-subtitle">${docSub}</div>
          <div class="a4-salutation">${salutation}</div>
          <p class="a4-paragraph">${intro}</p>
          <div class="a4-section-title" style="border-left-color:${b.color};">${table1Title}</div>
          <table class="a4-table">${table1Rows}</table>
          <div class="a4-section-title" style="border-left-color:${b.color};">${table2Title}</div>
          <table class="a4-table">${table2Rows}</table>
          <p class="a4-paragraph" style="margin-top:16px;font-size:12.4px;color:#475569;">
            注：完整报到须知、确认回执及示例签章见第 2 页。本文件仅用于个人求职激励与沉浸式模拟体验。
          </p>
        </div>
        <div class="a4-footer">
          <span>${b.name} · ${email.docRef}</span>
          <span>第 1 页 / 共 2 页 · 模拟演示文件</span>
        </div>
      </article>
    `;

    const page2 = `
      <article class="a4-sheet">
        <div class="a4-watermark">${wmSpans}</div>
        <div class="a4-content">
          ${headerHtml}
          <div class="a4-section-title" style="border-left-color:${b.color};margin-top:8px;">${page2Title}</div>
          <ol class="a4-notes">${page2Notes}</ol>
          <div class="a4-section-title" style="border-left-color:${b.color};margin-top:26px;">保密与合规声明</div>
          <p class="a4-paragraph" style="font-size:12.5px;color:#475569;">
            ${b.legal}<br/>
            【重要提示】当前页面为「Offer 模拟器」生成的模拟体验预览文档，页内印章为明确标注的虚构示例图形，不代表任何真实企业、高校或政府机关立场，不具任何法律效力，严禁用于欺诈或虚构事实。
          </p>
          <div class="a4-sign-row">
            <div class="a4-sign-block">
              <div style="font-weight:600;margin-bottom:6px;">本人确认栏（模拟）</div>
              <div class="a4-sign-line" style="font-family:var(--font-serif);font-size:16px;color:#1e293b;padding-top:4px;">${email.decisionStatus === "accepted" ? name : ""}</div>
              <div>日期：${email.decisionStatus === "accepted" ? formatDateCn(new Date()) : "______ 年 ___ 月 ___ 日"}</div>
            </div>
            <div class="a4-seal-wrap">
              ${sealHtml}
              <div class="a4-sign-block" style="padding-top:28px;">
                <div><strong>${b.name}</strong></div>
                <div>${formatDateCn(new Date(email.timestamp))}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="a4-footer">
          <span>${b.name} · ${email.docRef}</span>
          <span>第 2 页 / 共 2 页 · 模拟演示文件</span>
        </div>
      </article>
    `;

    return page1 + page2;
  }

  /* Delayed realistic HR / Admissions reply for Argue or Defer actions */
  function buildArgueReply(email) {
    const b = email.brandSnapshot;
    const c = email.cfgSnapshot;
    const now = new Date();
    if (b.track === "offer") {
      const bonusBump = b.lang === "en" ? "USD 15,000 sign-on bonus" : "签约奖金增加 ¥ 20,000，且月度 Base 上浮 ¥ 2,000";
      return {
        id: "reply-hr-" + Date.now(),
        sender: b.senderDisplay,
        email: email.email,
        time: formatDateCn(now) + ` ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
        preview: b.lang === "en" ? "Updated offer approval feedback" : "关于薪酬方案复核的反馈",
        body: b.lang === "en"
          ? `<p>Hi ${c.name},</p><p>Thank you for sharing your thoughts candidly. I have discussed your request with the hiring manager and our compensation partner. We are genuinely excited about having you join the team and have secured an updated approval: <strong>${bonusBump}</strong>.</p><p>Please let us know if this revised package works for you!</p>`
          : `<p>${c.name} 您好：</p><p>收到您的沟通邮件。我们已第一时间将您的诉求同步给用人部门负责人及薪酬伙伴复核。团队非常看重您过往的综合背景与潜力，经特别申请，已为您争取到方案升级：<strong>${bonusBump}</strong>。</p><p>如您觉得新方案满意，欢迎直接回复确认接受，我们将同步更新正式录用文件。</p>`,
      };
    }
    return {
      id: "reply-hr-" + Date.now(),
      sender: b.senderDisplay,
      email: email.email,
      time: formatDateCn(now) + ` ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
      preview: "已收到您的反馈，预计确认时间可适当顺延",
      body: `<p>${c.name} 您好：</p><p>您的延期/咨询邮件已收到。我们已为您备注顺延 3 个工作日，请在新的截止日期前完成回复确认。如有其他问题，随时与我们联系。</p>`,
    };
  }

  window.OfferTemplates = {
    TRACK_META,
    RARITY_META,
    BUILTIN_BRANDS,
    getBrandById,
    getRoleVariants,
    createHeroEmail,
    buildPdfPagesHtml,
    buildArgueReply,
    formatMoney,
    formatDateCn,
    formatTimeShort,
  };
})();
