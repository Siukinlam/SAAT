// ============================================================
// SAAT Global Academic Recommendations
// Pre-University Tracks · University Majors · Career Horizons
// ============================================================

import type {
  SAATCode,
  AcademicTrackRec,
  MajorRecommendation,
  CareerHorizon,
} from './types';

const ACADEMIC_TRACKS: Record<SAATCode, AcademicTrackRec[]> = {
  'S-R-T-I': [
    {
      title: { en: 'Pure Quantitative & Physical Sciences', zh: '基础数理与物理科学方向' },
      courses: {
        en: 'Advanced Mathematics · Calculus · Theoretical Physics · Computer Science Foundations',
        zh: '高等数学 · 微积分 · 理论物理 · 计算机科学基础',
      },
      match: 96,
      reason: {
        en: 'Cumulative, proof-based coursework directly rewards your steady cadence and love of first principles.',
        zh: '层层推导、重视底层公理的课程体系，最能发挥你稳步深耕与独立推演的优势。',
      },
    },
    {
      title: { en: 'Analytical Philosophy & Formal Logic', zh: '分析哲学与形式逻辑方向' },
      courses: {
        en: 'Symbolic Logic · Pure Math Seminars · Physics & Philosophy Electives',
        zh: '符号逻辑 · 数学思维研讨 · 科学哲学选修',
      },
      match: 87,
      reason: {
        en: 'Sharpen conceptual precision while exploring foundational puzzles across science and reasoning.',
        zh: '在严密推演之外拓展对概念边界的深层思辨，适合长期独立思考。',
      },
    },
  ],
  'S-R-T-E': [
    {
      title: { en: 'Honors STEM & Quantitative Economics', zh: '荣誉数理与量化经济方向' },
      courses: {
        en: 'AP/IB Higher Level Math · Chemistry · Economics · Academic Olympiad Prep',
        zh: '高阶数学 (AP/IB HL) · 化学 · 经济学 · 学科竞赛进阶',
      },
      match: 95,
      reason: {
        en: 'Rigorous analytical benchmarks and structured competition tracks channel your discipline into top performance.',
        zh: '体系完整、评价标尺清晰的硬核数理与经济轨道，能充分激活你的目标感。',
      },
    },
    {
      title: { en: 'Pre-Medical & Biochemical Foundations', zh: '医学预科与生物化学方向' },
      courses: {
        en: 'Biology HL · Chemistry HL · Statistics · Research Symposium',
        zh: '高阶生物 · 高阶化学 · 统计学 · 科研研讨训练',
      },
      match: 88,
      reason: {
        en: 'Clear academic milestones and structured mastery suit long-horizon pre-professional tracks.',
        zh: '长周期积累、标准明确且成就反馈清晰的学术路径与你高度契合。',
      },
    },
  ],
  'S-R-P-I': [
    {
      title: { en: 'Applied Engineering & Computing Systems', zh: '应用工程与计算机系统方向' },
      courses: {
        en: 'Physics · Computer Science · Robotics / Makerspace Lab · Technical Design',
        zh: '物理 · 计算机科学 · 机器人与创客实验 · 工程设计',
      },
      match: 94,
      reason: {
        en: 'Hands-on lab builds paired with logical design let you turn concepts into durable working prototypes.',
        zh: '逻辑建模与动手搭建并重的课程设置，让你在独立完成作品中获得最强正反馈。',
      },
    },
    {
      title: { en: 'Architectural & Earth Systems', zh: '建筑营造与地球系统工程方向' },
      courses: {
        en: 'Physics · Applied Math · Geography / Environmental Systems · CAD Drafting',
        zh: '物理 · 应用数学 · 地理与环境系统 · 工程制图',
      },
      match: 86,
      reason: {
        en: 'Combines structured analysis with tangible spatial and real-world problem solving.',
        zh: '兼顾结构逻辑、空间感与现实落地约束，非常符合工程匠人气质。',
      },
    },
  ],
  'S-R-P-E': [
    {
      title: { en: 'Applied Economics, Operations & Tech', zh: '应用经济、管理与工程实务方向' },
      courses: {
        en: 'Applied Statistics · Economics · Computer Applications · Business Case Studies',
        zh: '应用统计 · 经济学 · 计算机应用 · 商业实战案例',
      },
      match: 92,
      reason: {
        en: 'Practical analytical tools combined with team projects deliver concrete, measurable outcomes.',
        zh: '工具属性强、回报链路清晰的量化管理与实务课程，十分契合你的执行特质。',
      },
    },
    {
      title: { en: 'Applied Sciences & Project Management', zh: '应用科学与项目统筹方向' },
      courses: {
        en: 'Physics · Chemistry · Environmental Science · Group Capstone',
        zh: '物理 · 化学 · 环境科学 · 团队综合顶点项目',
      },
      match: 84,
      reason: {
        en: 'Clear deliverables and collaborative lab workflows build strong organizational leadership.',
        zh: '在有明确周期与分工的团队实验和工程课题中表现尤为出色。',
      },
    },
  ],
  'S-C-T-I': [
    {
      title: { en: 'Classical Humanities & Comparative Inquiry', zh: '经典人文与比较思想方向' },
      courses: {
        en: 'World Literature · Modern History · Philosophy · Research Writing Seminar',
        zh: '世界文学 · 近现代史 · 哲学 · 深度学术写作研讨',
      },
      match: 94,
      reason: {
        en: 'Close reading and sustained essay reflection nourish your contemplative, interpretive imagination.',
        zh: '经典的深度阅读、历史脉络梳理与从容写作最能滋养你的思辨深度。',
      },
    },
    {
      title: { en: 'Psychology & Human Culture Studies', zh: '心理学与人类文化研究方向' },
      courses: {
        en: 'Psychology · History · Anthropology · Qualitative Inquiry',
        zh: '心理学 · 历史学 · 人类学 · 质性研究入门',
      },
      match: 85,
      reason: {
        en: 'Explores human meaning and inner worlds while sharpening structured qualitative thinking.',
        zh: '兼具情感共鸣与社会文化洞察，让感性理解沉淀为有骨架的学术表达。',
      },
    },
  ],
  'S-C-T-E': [
    {
      title: { en: 'Rhetoric, Law & Public Discourse', zh: '修辞表达、法政与公共传播方向' },
      courses: {
        en: 'Literature · Politics / Civics · History · Debate & Public Speaking',
        zh: '文学与修辞 · 政治与公民 · 历史 · 辩论与公共演讲',
      },
      match: 93,
      reason: {
        en: 'Combines conceptual synthesis with persuasive writing, speaking, and audience engagement.',
        zh: '把细腻的文史思辨与舞台呈现、公共对话结合起来，能充分放大你的影响力。',
      },
    },
    {
      title: { en: 'Education, Media & Cultural Studies', zh: '教育学、传媒与文化研究方向' },
      courses: {
        en: 'Media Literacy · Psychology · Sociology · Editorial Production',
        zh: '媒介素养 · 心理学 · 社会学 · 校刊与内容制作',
      },
      match: 85,
      reason: {
        en: 'Turns resonant ideas into structured storytelling that informs and inspires groups.',
        zh: '在叙事、教学与社会议题传播中找到极强的自我表达价值。',
      },
    },
  ],
  'S-C-P-I': [
    {
      title: { en: 'Visual Arts, Architecture & Material Craft', zh: '视觉艺术、建筑与材质造型方向' },
      courses: {
        en: 'Studio Art · Visual Design · Art History · Spatial Modeling / Portfolio Lab',
        zh: '工作室艺术 · 视觉设计 · 艺术史 · 空间建模与作品集创作',
      },
      match: 94,
      reason: {
        en: 'Studio-centered learning rewards sensory observation, quiet craft, and original visual output.',
        zh: '以工作坊实作和作品集打磨为核心，最贴合你的审美直觉与独立创造节奏。',
      },
    },
    {
      title: { en: 'Human-Centered Design & Sound/Media', zh: '人本交互设计与视听媒介方向' },
      courses: {
        en: 'Digital Photography · Music Composition · Psychology · Design Thinking',
        zh: '数字摄影 · 音乐创作 · 心理学 · 设计思维',
      },
      match: 84,
      reason: {
        en: 'Pairs independent creative expression with real-world usability and tactile polish.',
        zh: '把生活里的细腻感受转化为有温度、有实用价值的视觉或听觉作品。',
      },
    },
  ],
  'S-C-P-E': [
    {
      title: { en: 'Organizational Leadership & Communications', zh: '组织领导力、商科与公共沟通方向' },
      courses: {
        en: 'Business Foundations · Social Studies · Media Production · Collaborative Leadership',
        zh: '商业基础 · 社会研究 · 传播制作 · 团队领导力实践',
      },
      match: 91,
      reason: {
        en: 'Team-based projects and interactive seminars harness your warmth and collaborative energy.',
        zh: '丰富的小组合作与跨人际实践项目，让你在连接人群中快速成长。',
      },
    },
    {
      title: { en: 'Social Sciences & Community Design', zh: '社会科学与社区服务设计方向' },
      courses: {
        en: 'Psychology · Geography · Service Learning · Event / Civic Organization',
        zh: '心理学 · 人文地理 · 服务型学习 · 社群与活动策划',
      },
      match: 83,
      reason: {
        en: 'Connects creative ideas directly with people and tangible community outcomes.',
        zh: '把创意构想与真实社区协作打通，看到人与人之间被连接起来的成果。',
      },
    },
  ],
  'D-R-T-I': [
    {
      title: { en: 'Interdisciplinary AI, Data & Frontier Science', zh: '人工智能、数据与前沿交叉科学方向' },
      courses: {
        en: 'Higher Math · Computer Science · Physics / Biology Electives · Independent Research',
        zh: '高等数学 · 计算机科学 · 物理/生命科学交叉选修 · 自主科研探索',
      },
      match: 96,
      reason: {
        en: 'Cross-field analytical inquiry feeds your fast curiosity and self-directed problem solving.',
        zh: '高度前沿、鼓励跨学科迁移与自主选题的研究轨道，最能点燃你的探索欲。',
      },
    },
    {
      title: { en: 'Cognitive Science & Computational Inquiry', zh: '认知科学与计算探究方向' },
      courses: {
        en: 'Statistics · Psychology · Programming · Philosophy of Mind',
        zh: '统计学 · 心理学 · 程序设计 · 心智哲学',
      },
      match: 88,
      reason: {
        en: 'Bridges mathematical rigor with open, uncharted questions about intelligence and systems.',
        zh: '结合数理工具与未知的智识前沿，满足你不甘受限的好奇心。',
      },
    },
  ],
  'D-R-T-E': [
    {
      title: { en: 'Quantitative Finance & Competitive STEM', zh: '量化金融与高竞争硬核理工方向' },
      courses: {
        en: 'Calculus BC / HL Math · Economics · Physics · Debate / Quant Challenges',
        zh: '高阶微积分 · 经济学 · 物理 · 量化/商赛与辩论挑战',
      },
      match: 95,
      reason: {
        en: 'Fast-paced quantitative rigor and high-stakes arenas keep your competitive focus at peak sharpness.',
        zh: '高强度、强反馈、对速度与逻辑精度要求极高的赛道，正是你最如鱼得水的舞台。',
      },
    },
    {
      title: { en: 'Accelerated Bio-Med & Policy Strategy', zh: '临床前沿与公共政策战略方向' },
      courses: {
        en: 'Chemistry · Biology · Statistics · Model UN / Case Competitions',
        zh: '化学 · 生物 · 统计学 · 模联/战略案例竞赛',
      },
      match: 86,
      reason: {
        en: 'High standards and dynamic problem solving reward strategic agility under pressure.',
        zh: '兼具高门槛学术积累与临场策略博弈，匹配你的进取心。',
      },
    },
  ],
  'D-R-P-I': [
    {
      title: { en: 'Software Prototyping, Hardware & Ventures', zh: '软件原型开发、硬件创客与科创方向' },
      courses: {
        en: 'Computer Science · Engineering Design · Physics · Entrepreneurship Lab',
        zh: '计算机科学 · 工程与产品设计 · 物理 · 创新创业工坊',
      },
      match: 95,
      reason: {
        en: 'Rapid build-test-iterate workflows match your independent bias toward shipping real solutions.',
        zh: '极短的「构想-编码-验证」反馈闭环，让你的边做边学天赋全面爆发。',
      },
    },
    {
      title: { en: 'Robotics & Applied Product Systems', zh: '机器人与智能产品系统方向' },
      courses: {
        en: 'Electronics · Programming · Applied Math · Hackathon Electives',
        zh: '电子电路 · 编程实战 · 应用数学 · 黑客松挑战选修',
      },
      match: 88,
      reason: {
        en: 'Turns sharp logical instincts directly into tangible inventions and working software.',
        zh: '把敏锐的工程直觉快速落地成看得见、跑得起来的软硬件产品。',
      },
    },
  ],
  'D-R-P-E': [
    {
      title: { en: 'Business Strategy, Economics & Decision Tech', zh: '商业战略、经济学与决策科学方向' },
      courses: {
        en: 'Economics · Applied Statistics · Entrepreneurship · Case Strategy Competitions',
        zh: '经济学 · 应用统计 · 创业实践 · 商业案例竞赛',
      },
      match: 93,
      reason: {
        en: 'Clear commercial outcomes, team leverage, and fast tactical execution fit your drive.',
        zh: '目标清晰、强结果导向并讲究资源调度的实战赛道，非常符合你的节奏。',
      },
    },
    {
      title: { en: 'Product Engineering & Operations', zh: '产品工程与高效运营管理方向' },
      courses: {
        en: 'Computer Science · Data Analytics · Management · Capstone Leadership',
        zh: '计算机科学 · 数据分析 · 管理学 · 团队项目领导',
      },
      match: 85,
      reason: {
        en: 'Blends analytical speed with real-world coordination and measurable delivery.',
        zh: '兼顾技术理解力与团队拿结果的速度，形成稀缺的复合竞争力。',
      },
    },
  ],
  'D-C-T-I': [
    {
      title: { en: 'Liberal Arts & Cross-Disciplinary Inquiry', zh: '博雅跨学科与自由人文探究方向' },
      courses: {
        en: 'History · Literature · Psychology · Interdisciplinary Seminar / Independent Study',
        zh: '历史 · 文学 · 心理学 · 跨学科研讨与独立专题研究',
      },
      match: 94,
      reason: {
        en: 'Flexible thematic study lets you connect humanities, science, and culture into original synthesis.',
        zh: '不受单一学科壁垒束缚的通识探究路径，最能孕育出独特的跨界洞见。',
      },
    },
    {
      title: { en: 'Behavioral Science & Cultural Philosophy', zh: '行为科学与文化哲学方向' },
      courses: {
        en: 'Philosophy · Sociology · Biology / Neuroscience Intro · Creative Essay',
        zh: '哲学 · 社会学 · 脑与行为科学入门 · 深度随笔写作',
      },
      match: 86,
      reason: {
        en: 'Follows big human questions across empirical science and conceptual theory.',
        zh: '串联科学视角与人文追问，满足你自由而深邃的思想漫游。',
      },
    },
  ],
  'D-C-T-E': [
    {
      title: { en: 'Global Affairs, Media & Public Persuasion', zh: '国际事务、传媒与公共说服方向' },
      courses: {
        en: 'World History · Global Politics · Journalism / Media · Rhetoric & Debate',
        zh: '世界史 · 全球政治 · 新闻与传播 · 演说与公共辩论',
      },
      match: 93,
      reason: {
        en: 'Dynamic real-world ideas paired with speaking and media arenas amplify your voice.',
        zh: '在紧扣时代脉搏的公共议题与舞台传播中，最大化你的创意感染力。',
      },
    },
    {
      title: { en: 'Creative Strategy & Cultural Communication', zh: '创意策略与文化传播方向' },
      courses: {
        en: 'Literature · Economics · Digital Storytelling · Film & Podcast Lab',
        zh: '文学 · 经济学 · 数字叙事 · 影像与播客创作工坊',
      },
      match: 86,
      reason: {
        en: 'Turns sharp conceptual insights into compelling stories that mobilize audiences.',
        zh: '把敏锐的趋势与思想洞察转化为广泛传播的优质内容与对话。',
      },
    },
  ],
  'D-C-P-I': [
    {
      title: { en: 'Digital Media, Interactive Art & Game Design', zh: '数字媒体、互动艺术与游戏创作方向' },
      courses: {
        en: 'Digital Art · Game/Interactive Design · Film Production · Creative Coding',
        zh: '数字艺术 · 游戏与交互设计 · 影像制作 · 创意编程',
      },
      match: 95,
      reason: {
        en: 'Open-ended studio experimentation lets you combine creative tools into original works.',
        zh: '工具跨界、完全围绕原创作品生长的自由创作赛道，是你的理想土壤。',
      },
    },
    {
      title: { en: 'Independent Music, Film & Visual Storytelling', zh: '独立影像、声音与视觉叙事方向' },
      courses: {
        en: 'Media Production · Sound Design · Studio Art · Portfolio Development',
        zh: '影视制作 · 声音设计 · 当代艺术实践 · 个人作品集打磨',
      },
      match: 88,
      reason: {
        en: 'Protects creative freedom while building technical fluency across multiple expressive mediums.',
        zh: '充分保留你的个人表达自由，并用多媒介技术把脑海图景化为现实。',
      },
    },
  ],
  'D-C-P-E': [
    {
      title: { en: 'Digital Media, Branding & Creative Ventures', zh: '新媒体传播、品牌创意与文化创业方向' },
      courses: {
        en: 'Media Production · Marketing & Branding · Sociology · Creative Entrepreneurship',
        zh: '新媒体制作 · 品牌与营销 · 社会文化观察 · 创意创业实践',
      },
      match: 93,
      reason: {
        en: 'Live campaigns, audience energy, and cultural trend-spotting turn ideas into high-visibility projects.',
        zh: '对社会风向的高敏锐度加上社交创意组织力，让你在传播与品牌战场大放异彩。',
      },
    },
    {
      title: { en: 'Experiential Design & Community Leadership', zh: '体验设计、时尚策划与社群领导方向' },
      courses: {
        en: 'Visual Communication · Event / Exhibition Design · Business · Public Relations',
        zh: '视觉传达 · 策展与活动设计 · 商业基础 · 公共关系',
      },
      match: 86,
      reason: {
        en: 'Unites fast aesthetic intuition with collaborative execution and live cultural impact.',
        zh: '把快节奏的潮流直觉转化为极具感染力的线下体验或社群品牌。',
      },
    },
  ],
};

const MAJOR_RECS: Record<SAATCode, MajorRecommendation[]> = {
  'S-R-T-I': [
    {
      name: { en: 'Mathematics & Applied Mathematics', zh: '数学与应用数学' },
      category: { en: 'Pure Science', zh: '理学' },
      match: 96,
      reason: {
        en: 'Pure axiomatic rigor and deep independent problem solving align seamlessly with your temperament.',
        zh: '纯正的公理推演与深度独立思考训练，完全契合你的心智节奏。',
      },
    },
    {
      name: { en: 'Physics', zh: '物理学' },
      category: { en: 'Pure Science', zh: '理学' },
      match: 93,
      reason: {
        en: 'Uncovers fundamental laws of nature through systematic mathematical modeling.',
        zh: '以严谨数学体系追问万物运行规律，满足你追根究底的智识渴望。',
      },
    },
    {
      name: { en: 'Theoretical Computer Science', zh: '计算机科学（理论与算法方向）' },
      category: { en: 'Computing', zh: '工学 / 计算科学' },
      match: 89,
      reason: {
        en: 'Algorithms, formal verification, and computation theory reward patient analytical depth.',
        zh: '算法设计、计算理论与形式化证明是逻辑深耕者的绝佳沃土。',
      },
    },
  ],
  'S-R-T-E': [
    {
      name: { en: 'Economics & Finance', zh: '金融学 / 经济学' },
      category: { en: 'Economics', zh: '经济学' },
      match: 94,
      reason: {
        en: 'Combines quantitative modeling with clear performance benchmarks and ambitious career trajectories.',
        zh: '兼具数理模型严谨性与清晰的竞争回报，高度匹配外驱理性学格。',
      },
    },
    {
      name: { en: 'Medicine / Pre-Med Sciences', zh: '临床医学 / 生物医学' },
      category: { en: 'Medicine', zh: '医学' },
      match: 90,
      reason: {
        en: 'Structured multi-year mastery paired with prestigious social responsibility and clear milestones.',
        zh: '体系严密、路径明确且拥有高度职业成就感的长期赛道。',
      },
    },
    {
      name: { en: 'Electrical & Information Engineering', zh: '电子信息工程' },
      category: { en: 'Engineering', zh: '工学' },
      match: 87,
      reason: {
        en: 'High technical barriers and rigorous system standards reward disciplined preparation.',
        zh: '技术壁垒高、工程标准严谨的硬核工科，回报稳定明确。',
      },
    },
  ],
  'S-R-P-I': [
    {
      name: { en: 'Software Engineering', zh: '软件工程' },
      category: { en: 'Computing', zh: '工学' },
      match: 94,
      reason: {
        en: 'Architecting, coding, and refining real software systems independently fits you like a glove.',
        zh: '动手写代码、独立打磨软件架构并看着系统稳定运行，最能给你成就感。',
      },
    },
    {
      name: { en: 'Mechanical & Robotics Engineering', zh: '机械与机器人工程' },
      category: { en: 'Engineering', zh: '工学' },
      match: 89,
      reason: {
        en: 'Bridges physics and CAD/hardware fabrication into durable physical machines.',
        zh: '将力学逻辑与精密制造结合，亲手做出可靠运转的实体系统。',
      },
    },
    {
      name: { en: 'Architecture', zh: '建筑学' },
      category: { en: 'Design & Engineering', zh: '工学 / 设计' },
      match: 85,
      reason: {
        en: 'Balances structural logic, craftsmanship, and patient studio execution.',
        zh: '融合结构理性、工艺美学与长周期独立方案打磨。',
      },
    },
  ],
  'S-R-P-E': [
    {
      name: { en: 'Accounting & Financial Management', zh: '会计学 / 财务管理' },
      category: { en: 'Business', zh: '管理学' },
      match: 92,
      reason: {
        en: 'Clear standards, pragmatic utility, and dependable professional credentials align with your strengths.',
        zh: '规则明确、注重实用落地且职业认证路径清晰，非常契合务实执行特质。',
      },
    },
    {
      name: { en: 'Civil & Infrastructure Engineering', zh: '土木与基础设施工程' },
      category: { en: 'Engineering', zh: '工学' },
      match: 87,
      reason: {
        en: 'Delivers large-scale real-world structures through disciplined scheduling and team coordination.',
        zh: '依靠严密节点管理与工程落地能力建造真实大型基础设施。',
      },
    },
    {
      name: { en: 'Operations & Supply Chain Management', zh: '运营与供应链管理' },
      category: { en: 'Management', zh: '管理学' },
      match: 85,
      reason: {
        en: 'Turns complex logistics and group workflows into reliable, measurable performance.',
        zh: '梳理复杂协同链条、提升组织交付效率的核心实务专业。',
      },
    },
  ],
  'S-C-T-I': [
    {
      name: { en: 'Philosophy', zh: '哲学' },
      category: { en: 'Humanities', zh: '哲学' },
      match: 95,
      reason: {
        en: 'Dedicated space to probe ethics, consciousness, and meaning at deliberate intellectual depth.',
        zh: '给予你充分的安静空间，去追问存在、价值与人类精神的根本命题。',
      },
    },
    {
      name: { en: 'Literature & Comparative Literature', zh: '文学 / 比较文学' },
      category: { en: 'Humanities', zh: '文学' },
      match: 92,
      reason: {
        en: 'Slow close reading and nuanced textual interpretation honor your emotional and intellectual depth.',
        zh: '经典精读与细腻的文本诠释，高度契合你的感受力与审美沉思。',
      },
    },
    {
      name: { en: 'History', zh: '历史学' },
      category: { en: 'Humanities', zh: '历史学' },
      match: 89,
      reason: {
        en: 'Synthesizes archival detail and long-term human narratives with patience and imagination.',
        zh: '从庞杂史料中体察时代人心脉络，兼顾扎实考据与人文温度。',
      },
    },
  ],
  'S-C-T-E': [
    {
      name: { en: 'Journalism & Strategic Communication', zh: '新闻传播学' },
      category: { en: 'Communication', zh: '文学 / 传播' },
      match: 93,
      reason: {
        en: 'Transforms nuanced human insight into compelling public narratives that shape dialogue.',
        zh: '把对社会与人性的深度观察，转化为具有公共影响力的优质叙事。',
      },
    },
    {
      name: { en: 'Law & Jurisprudence', zh: '法学' },
      category: { en: 'Law', zh: '法学' },
      match: 89,
      reason: {
        en: 'Combines structured persuasion, articulate advocacy, and respected public impact.',
        zh: '融合严谨条文思辨、语言说服力与鲜明社会价值的专业赛道。',
      },
    },
    {
      name: { en: 'Education & Curriculum Studies', zh: '教育学' },
      category: { en: 'Education', zh: '教育学' },
      match: 86,
      reason: {
        en: 'Channels empathy and clear communication into inspiring and mentoring learners.',
        zh: '以共情力、表达力与耐心引导他人成长，带来深远的职业回响。',
      },
    },
  ],
  'S-C-P-I': [
    {
      name: { en: 'Industrial, Visual & UX Design', zh: '设计学（视觉 / 交互 / 工业设计）' },
      category: { en: 'Design', zh: '艺术学 / 设计' },
      match: 95,
      reason: {
        en: 'Turns refined sensory intuition into functional, deeply crafted artifacts and interfaces.',
        zh: '将日常审美洞察通过双手与软件转化为兼具美感与体验的实用作品。',
      },
    },
    {
      name: { en: 'Fine Arts / Studio Practice & Music', zh: '美术创作 / 音乐制作' },
      category: { en: 'Arts', zh: '艺术学' },
      match: 88,
      reason: {
        en: 'Supports patient, self-directed mastery of your personal artistic voice and medium.',
        zh: '让你在安静专注的创作节奏中，反复锤炼出独特而耐看的艺术语言。',
      },
    },
    {
      name: { en: 'Architecture & Spatial Design', zh: '建筑与空间设计' },
      category: { en: 'Design & Engineering', zh: '工学 / 空间' },
      match: 84,
      reason: {
        en: 'Marries tactile aesthetics, human atmosphere, and disciplined studio craft.',
        zh: '把光影质感、空间氛围与工程构造融为一体。',
      },
    },
  ],
  'S-C-P-E': [
    {
      name: { en: 'Marketing & Brand Management', zh: '市场营销与品牌管理' },
      category: { en: 'Business', zh: '管理学' },
      match: 92,
      reason: {
        en: 'Blends human empathy, creative campaigns, and collaborative commercial outcomes.',
        zh: '把对人性的敏锐感知转化为有温度、有商业成果的品牌创意与团队协作。',
      },
    },
    {
      name: { en: 'Advertising & Creative Direction', zh: '广告学与创意传播' },
      category: { en: 'Communication', zh: '文学 / 传播' },
      match: 88,
      reason: {
        en: 'Thrives on team ideation, persuasive storytelling, and real-world audience feedback.',
        zh: '高互动团队共创与面向受众的真实传播反馈，最能激发你的活力。',
      },
    },
    {
      name: { en: 'Hospitality, Events & Organizational Studies', zh: '会展、组织与体验管理' },
      category: { en: 'Management', zh: '管理学' },
      match: 84,
      reason: {
        en: 'Turns warmth and practical coordination into memorable shared human experiences.',
        zh: '充分发挥你的沟通亲和力与现场组织力，营造令人难忘的公共体验。',
      },
    },
  ],
  'D-R-T-I': [
    {
      name: { en: 'Artificial Intelligence & Machine Learning', zh: '人工智能与机器学习' },
      category: { en: 'Computing', zh: '工学' },
      match: 96,
      reason: {
        en: 'Rapidly evolving frontiers, algorithmic depth, and open research problems feed your curiosity.',
        zh: '技术迭代飞快、充满未知难题与自主探索空间，简直为你量身定制。',
      },
    },
    {
      name: { en: 'Data Science & Quantitative Analysis', zh: '数据科学' },
      category: { en: 'Interdisciplinary', zh: '理学 / 交叉' },
      match: 92,
      reason: {
        en: 'Applies analytical rigor across diverse domains—from climate to economics to health.',
        zh: '用通用数理工具穿梭于各行各业的数据深海，持续解锁新领域。',
      },
    },
    {
      name: { en: 'Bioinformatics & Computational Biology', zh: '生物信息学 / 计算生物学' },
      category: { en: 'Life Sciences', zh: '理学' },
      match: 88,
      reason: {
        en: 'An interdisciplinary frontier linking computation with deep biological mysteries.',
        zh: '结合算法思维与生命科学未解之谜，跨界研究含金量极高。',
      },
    },
  ],
  'D-R-T-E': [
    {
      name: { en: 'Financial Engineering & Quantitative Economics', zh: '金融工程 / 量化经济' },
      category: { en: 'Economics', zh: '经济学' },
      match: 95,
      reason: {
        en: 'Fast-moving markets, mathematical models, and high-stakes feedback play directly to your strengths.',
        zh: '高速博弈、硬核建模与即时结果检验，精准匹配你的精英竞争气质。',
      },
    },
    {
      name: { en: 'Computer Science & Cybersecurity', zh: '计算机科学与网络安全' },
      category: { en: 'Computing', zh: '工学' },
      match: 90,
      reason: {
        en: 'Fast-changing technical arenas reward sharp logic and composure under live pressure.',
        zh: '攻防节奏快、技术竞争激烈且回报丰厚的高张力领域。',
      },
    },
    {
      name: { en: 'Accelerated Pre-Med / Surgical Sciences', zh: '临床医学（高阶长学制方向）' },
      category: { en: 'Medicine', zh: '医学' },
      match: 87,
      reason: {
        en: 'Demands rapid diagnostic synthesis and calm execution when stakes are highest.',
        zh: '在严苛选拔与关键临床决策中展现冷静、果断与顶尖学习速度。',
      },
    },
  ],
  'D-R-P-I': [
    {
      name: { en: 'Computer Science / Venture Software', zh: '计算机与创新创业方向' },
      category: { en: 'Computing', zh: '工学' },
      match: 94,
      reason: {
        en: 'Empowers you to ideate, build, launch, and iterate real software products independently.',
        zh: '从零到一独立设计、编码并推向真实用户的最佳技术底座。',
      },
    },
    {
      name: { en: 'Product & Industrial Systems Design', zh: '产品与工业系统设计' },
      category: { en: 'Engineering & Design', zh: '工学 / 设计' },
      match: 88,
      reason: {
        en: 'Rapid physical and digital prototyping bridges logic directly with user utility.',
        zh: '高速原型迭代与动手落地，把巧思快速变成好用的现实产品。',
      },
    },
    {
      name: { en: 'Mechatronics & Robotics', zh: '机电一体化与智能硬件' },
      category: { en: 'Engineering', zh: '工学' },
      match: 85,
      reason: {
        en: 'Hands-on hardware-software integration rewards resourceful trial-and-error builders.',
        zh: '软硬件结合的动手战场，适合喜欢不断试错调优的行动派。',
      },
    },
  ],
  'D-R-P-E': [
    {
      name: { en: 'Business Administration & Strategy', zh: '工商管理与企业战略' },
      category: { en: 'Management', zh: '管理学' },
      match: 92,
      reason: {
        en: 'Sharpening decision velocity, resource allocation, and competitive organizational execution.',
        zh: '系统训练商业决策、资源统筹与高效率拿结果的核心领导力。',
      },
    },
    {
      name: { en: 'Economics & Management Science', zh: '经济学与管理科学' },
      category: { en: 'Economics', zh: '经济学' },
      match: 88,
      reason: {
        en: 'Applies structured incentives and analytical models to real market outcomes.',
        zh: '把理性激励分析直接应用到真实商业与市场竞争之中。',
      },
    },
    {
      name: { en: 'Information Systems & Product Management', zh: '信息系统与数字产品管理' },
      category: { en: 'Tech Management', zh: '管理学 / 工学' },
      match: 86,
      reason: {
        en: 'Sits at the intersection of engineering feasibility, user metrics, and fast delivery.',
        zh: '横跨技术逻辑、业务指标与团队推进的黄金交叉专业。',
      },
    },
  ],
  'D-C-T-I': [
    {
      name: { en: 'Psychology & Cognitive Science', zh: '心理学 / 认知科学' },
      category: { en: 'Social & Mind Sciences', zh: '理学 / 社会科学' },
      match: 93,
      reason: {
        en: 'Bridges scientific inquiry and human subjectivity across mind, behavior, and culture.',
        zh: '跨越自然科学与人文关怀，满足你对人类心智与行为深层机制的好奇。',
      },
    },
    {
      name: { en: 'Anthropology & Sociology', zh: '人类学 / 社会学' },
      category: { en: 'Social Sciences', zh: '社会科学' },
      match: 88,
      reason: {
        en: 'Follows unexpected cultural patterns and big-picture theories across societies.',
        zh: '以敏锐的跨文化视角与田野想象，理解复杂社会背后的运作逻辑。',
      },
    },
    {
      name: { en: 'Interdisciplinary Liberal Studies', zh: '跨学科通识 / 自由设计专业' },
      category: { en: 'Interdisciplinary', zh: '交叉学科' },
      match: 86,
      reason: {
        en: 'Allows you to weave philosophy, technology, and culture into an original thesis.',
        zh: '自由拼接哲学、科技与艺术脉络，构建属于自己的原创知识版图。',
      },
    },
  ],
  'D-C-T-E': [
    {
      name: { en: 'Digital Media & Public Communication', zh: '数字传媒与公共传播' },
      category: { en: 'Communication', zh: '文学 / 传播' },
      match: 94,
      reason: {
        en: 'Channeling big conceptual sparks into viral storytelling, debates, and public discourse.',
        zh: '把前沿观点快速转化为有传播张力的内容与公共议题讨论。',
      },
    },
    {
      name: { en: 'International Relations & Global Policy', zh: '国际关系与全球政策' },
      category: { en: 'Political Science', zh: '法学 / 政管' },
      match: 88,
      reason: {
        en: 'Dynamic geopolitical ideas paired with persuasive diplomacy and public leadership.',
        zh: '兼具宏观视野、敏锐时代洞察与极强的舞台/外事说服力。',
      },
    },
    {
      name: { en: 'Creative & Cultural Industries Management', zh: '文化产业管理' },
      category: { en: 'Management & Culture', zh: '管理学' },
      match: 85,
      reason: {
        en: 'Connects cultural trends, creative ideation, and expressive leadership.',
        zh: '融合创意内容洞察、文化趋势把握与团队项目带动。',
      },
    },
  ],
  'D-C-P-I': [
    {
      name: { en: 'Digital Media Arts & Creative Technology', zh: '数字媒体艺术与创意科技' },
      category: { en: 'Arts & Tech', zh: '艺术学' },
      match: 95,
      reason: {
        en: 'Blends personal artistic freedom with modern digital tools and interactive media.',
        zh: '以数字技术为画笔，支持你不受约束地做出惊艳的互动或视觉作品。',
      },
    },
    {
      name: { en: 'Game Design & Interactive Storytelling', zh: '游戏设计与交互叙事' },
      category: { en: 'Design', zh: '艺术学 / 设计' },
      match: 91,
      reason: {
        en: 'Unites world-building imagination, independent prototyping, and playable output.',
        zh: '将世界观想象、系统试错与独立作品打磨融为一体的理想专业。',
      },
    },
    {
      name: { en: 'Film, Photography & Sound Production', zh: '影视摄影与声音制作' },
      category: { en: 'Arts', zh: '艺术学' },
      match: 87,
      reason: {
        en: 'Portfolio-driven training built around direct artistic experimentation.',
        zh: '用镜头、剪辑与声画语言独立完成个人作者风格强烈的作品。',
      },
    },
  ],
  'D-C-P-E': [
    {
      name: { en: 'New Media, Content & Digital Marketing', zh: '新媒体与数字营销' },
      category: { en: 'Communication & Business', zh: '文学 / 管理' },
      match: 93,
      reason: {
        en: 'Combines rapid trend intuition, creative content production, and live community growth.',
        zh: '融合潮流触觉、内容爆发力与社群运营，天然适合互联网传播前线。',
      },
    },
    {
      name: { en: 'Fashion, Luxury & Cultural Brand Management', zh: '时尚与文化品牌管理' },
      category: { en: 'Design & Management', zh: '管理学 / 设计' },
      match: 88,
      reason: {
        en: 'Turns sharp aesthetic timing into culturally resonant brands and launches.',
        zh: '把对当代审美的敏感洞察转化为备受追捧的品牌企划与风潮。',
      },
    },
    {
      name: { en: 'Experiential Events & Creative Direction', zh: '创意策划与体验导演' },
      category: { en: 'Arts & Management', zh: '艺术学 / 管理' },
      match: 85,
      reason: {
        en: 'Leads cross-disciplinary teams to bring bold, crowd-energizing concepts to life.',
        zh: '统筹多元创意人才，打造令人眼前一亮的大型活动与文化事件。',
      },
    },
  ],
};

const CAREER_HORIZONS: Record<SAATCode, CareerHorizon[]> = {
  'S-R-T-I': [
    {
      title: { en: 'Academic & Foundational Research', zh: '基础科研与理论探索' },
      sector: { en: 'Science · Academia', zh: '科学 · 高等教育' },
      roles: [
        { en: 'Research Scientist', zh: '科研人员' },
        { en: 'University Professor', zh: '大学教授' },
        { en: 'Theoretical Physicist', zh: '理论物理学家' },
      ],
      reason: {
        en: 'Rewards sustained solo depth and long-term breakthroughs over quick wins.',
        zh: '重视长期专注与底层突破，与你耐得住寂寞的深耕气质完美匹配。',
      },
    },
    {
      title: { en: 'Formal Algorithms & Quantitative Modeling', zh: '核心算法与量化建模' },
      sector: { en: 'Tech · Quantitative', zh: '前沿科技 · 量化' },
      roles: [
        { en: 'Algorithm Scientist', zh: '核心算法工程师' },
        { en: 'Data Scientist', zh: '数据科学家' },
        { en: 'Actuary', zh: '精算师' },
      ],
      reason: {
        en: 'Applies clean mathematical reasoning to complex real-world models.',
        zh: '用严密数学推理和模型建构解决高难度复杂问题。',
      },
    },
  ],
  'S-R-T-E': [
    {
      title: { en: 'Structured Finance & Strategy Advisory', zh: '专业金融与战略咨询' },
      sector: { en: 'Finance · Consulting', zh: '金融 · 战略咨询' },
      roles: [
        { en: 'Financial Analyst', zh: '金融分析师' },
        { en: 'Management Consultant', zh: '管理咨询顾问' },
        { en: 'Auditor', zh: '高级审计师' },
      ],
      reason: {
        en: 'Clear career ladders, analytical rigor, and meritocratic benchmarks fuel your drive.',
        zh: '晋升标准清晰、重视逻辑功底与专业资质的精英赛道。',
      },
    },
    {
      title: { en: 'Licensed Clinical & Legal Professions', zh: '高门槛执照专业领域' },
      sector: { en: 'Healthcare · Law', zh: '医疗 · 法律' },
      roles: [
        { en: 'Physician', zh: '临床医师' },
        { en: 'Corporate Attorney', zh: '执业律师' },
        { en: 'Principal Engineer', zh: '高级主任工程师' },
      ],
      reason: {
        en: 'Rewards long-term structured mastery with high societal trust and standing.',
        zh: '以体系化专业积累换取高度社会认可与稳健的职业护城河。',
      },
    },
  ],
  'S-R-P-I': [
    {
      title: { en: 'Systems & Software Architecture', zh: '核心软件与系统架构' },
      sector: { en: 'Software · Infrastructure', zh: '软件 · 基础设施' },
      roles: [
        { en: 'Systems Engineer', zh: '系统工程师' },
        { en: 'Indie Developer', zh: '独立开发者' },
        { en: 'Backend Architect', zh: '后端架构师' },
      ],
      reason: {
        en: 'Independent technical ownership and craftsmanship produce durable, elegant tools.',
        zh: '独立掌控工程品质与系统稳定性的技术创造岗位。',
      },
    },
    {
      title: { en: 'Physical Engineering & Industrial Craft', zh: '实体工程与工业设计' },
      sector: { en: 'Hardware · Design', zh: '硬件制造 · 建筑' },
      roles: [
        { en: 'Mechanical Designer', zh: '机械设计师' },
        { en: 'Industrial Designer', zh: '工业设计师' },
        { en: 'Architect', zh: '建筑师' },
      ],
      reason: {
        en: 'Bridges analytical precision directly into physical, built environments.',
        zh: '把严密逻辑转化为真正坚固、好用且耐看的实体作品。',
      },
    },
  ],
  'S-R-P-E': [
    {
      title: { en: 'Program & Operations Leadership', zh: '项目统筹与运营管理' },
      sector: { en: 'Operations · Enterprise', zh: '企业运营 · 交付' },
      roles: [
        { en: 'Technical Project Manager', zh: '项目经理' },
        { en: 'Operations Director', zh: '运营总监' },
        { en: 'Quality Assurance Lead', zh: '质量管理负责人' },
      ],
      reason: {
        en: 'Turns complex schedules and multi-team commitments into reliable execution.',
        zh: '确保复杂项目按时按质交付、让团队高效运转的关键中枢角色。',
      },
    },
    {
      title: { en: 'Financial & Engineering Practice', zh: '财务实务与工程落地' },
      sector: { en: 'Finance · Engineering', zh: '财务 · 基础设施' },
      roles: [
        { en: 'Chartered Accountant', zh: '注册会计师' },
        { en: 'Civil Engineer', zh: '土木工程师' },
        { en: 'Public Sector Administrator', zh: '公共事务管理者' },
      ],
      reason: {
        en: 'Structured standards and clear deliverables suit your steady, pragmatic rigor.',
        zh: '规则稳健、交付边界清晰的务实型核心岗位。',
      },
    },
  ],
  'S-C-T-I': [
    {
      title: { en: 'Independent Scholarship & Writing', zh: '深度写作与人文研究' },
      sector: { en: 'Publishing · Research', zh: '出版 · 人文研究' },
      roles: [
        { en: 'Author / Essayist', zh: '作家 / 专栏作者' },
        { en: 'Philosopher / Scholar', zh: '独立研究者 / 学者' },
        { en: 'Senior Book Editor', zh: '资深图书编辑' },
      ],
      reason: {
        en: 'Protects quiet contemplation while translating deep human insight into lasting work.',
        zh: '给予充裕思考时间，将深邃洞察沉淀为经得起时间检验的文字。',
      },
    },
    {
      title: { en: 'Psychological Insight & Curation', zh: '心理探索与文化策展' },
      sector: { en: 'Mental Health · Culture', zh: '心理 · 文化艺术' },
      roles: [
        { en: 'Psychotherapist / Counselor', zh: '心理咨询师' },
        { en: 'Museum Curator', zh: '美术馆/文化策展人' },
        { en: 'Archivist', zh: '档案学者' },
      ],
      reason: {
        en: 'Honors nuance, deep listening, and thematic meaning-making.',
        zh: '借助细腻共情与历史纵深感，梳理并照亮他人或文化记忆。',
      },
    },
  ],
  'S-C-T-E': [
    {
      title: { en: 'Public Storytelling & Advocacy', zh: '公共叙事与专业倡议' },
      sector: { en: 'Media · Law', zh: '传媒 · 法律' },
      roles: [
        { en: 'Feature Journalist', zh: '深度记者' },
        { en: 'Screenwriter', zh: '编剧' },
        { en: 'Trial / Public Interest Lawyer', zh: '出庭/公益律师' },
      ],
      reason: {
        en: 'Connects deeply felt ideas with compelling narrative advocacy for real audiences.',
        zh: '将深厚的思想底蕴化作有温度、有说服力的公共表达。',
      },
    },
    {
      title: { en: 'Teaching & Cultural Brand Strategy', zh: '教育传播与品牌叙事' },
      sector: { en: 'Education · Brand', zh: '教育 · 品牌传播' },
      roles: [
        { en: 'Educator / Lecturer', zh: '教师 / 讲师' },
        { en: 'Brand Strategist', zh: '品牌策划' },
        { en: 'Communications Lead', zh: '公关传播负责人' },
      ],
      reason: {
        en: 'Energizes through thoughtful dialogue, mentorship, and resonant messaging.',
        zh: '通过启发式讲授与有共鸣的故事讲述，持续连接并影响人群。',
      },
    },
  ],
  'S-C-P-I': [
    {
      title: { en: 'Visual & Digital Product Craft', zh: '视觉设计、影像与交互工艺' },
      sector: { en: 'Design · Creative Studio', zh: '设计 · 创意工作室' },
      roles: [
        { en: 'UI/UX Designer', zh: 'UI/UX 设计师' },
        { en: 'Illustrator', zh: '插画师' },
        { en: 'Editorial Photographer', zh: '摄影师' },
      ],
      reason: {
        en: 'Independent creative ownership focused on refined aesthetics and tactile detail.',
        zh: '独立打磨质感与审美细节，用作品集建立高度个人口碑。',
      },
    },
    {
      title: { en: 'Artisan & Spatial Making', zh: '空间美学与当代手作' },
      sector: { en: 'Craft · Spatial Design', zh: '工艺 · 空间设计' },
      roles: [
        { en: 'Ceramicist / Studio Artisan', zh: '独立手工艺人' },
        { en: 'Interior / Spatial Stylist', zh: '空间设计师' },
        { en: 'Botanical / Floral Artist', zh: '花艺与装置艺术家' },
      ],
      reason: {
        en: 'Slow, observant craft turns everyday sensory beauty into physical form.',
        zh: '把对生活细微之美的直觉感知，沉静地造物成型。',
      },
    },
  ],
  'S-C-P-E': [
    {
      title: { en: 'Brand Marketing & Client Partnerships', zh: '品牌营销与客户关系' },
      sector: { en: 'Marketing · Growth', zh: '市场 · 品牌增长' },
      roles: [
        { en: 'Marketing Lead', zh: '市场营销负责人' },
        { en: 'Client Partner', zh: '资深客户总监' },
        { en: 'Creative Producer', zh: '创意制片人' },
      ],
      reason: {
        en: 'Pairs warm interpersonal fluency with practical creative campaign execution.',
        zh: '用极佳的沟通亲和力与团队协同力，把创意顺利推向市场反馈。',
      },
    },
    {
      title: { en: 'Community & Experiential Production', zh: '社群运营与体验策划' },
      sector: { en: 'Community · Events', zh: '社群 · 体验活动' },
      roles: [
        { en: 'Community Director', zh: '社群运营总监' },
        { en: 'Experiential Event Producer', zh: '活动策划总监' },
        { en: 'Creative Team Lead', zh: '广告创意团队负责人' },
      ],
      reason: {
        en: 'Builds vibrant shared spaces where people collaborate and thrive.',
        zh: '把散落的人聚集在一起，创造热烈、可靠又有凝聚力的共创氛围。',
      },
    },
  ],
  'D-R-T-I': [
    {
      title: { en: 'Frontier AI & Cross-Disciplinary R&D', zh: '前沿 AI 与跨学科研发' },
      sector: { en: 'AI · Deep Tech', zh: '人工智能 · 硬科技' },
      roles: [
        { en: 'AI Research Engineer', zh: 'AI 研究员' },
        { en: 'Bioinformatician', zh: '生物信息学家' },
        { en: 'R&D Scientist', zh: '前沿研发科学家' },
      ],
      reason: {
        en: 'Constantly evolving frontiers keep your rapid curiosity engaged every week.',
        zh: '不断刷新的技术边界与跨界难题，最能维持你的持久兴奋感。',
      },
    },
    {
      title: { en: 'Quantitative Strategy & Systems Product', zh: '量化研究与复杂系统产品' },
      sector: { en: 'Quant · Product', zh: '量化 · 技术战略' },
      roles: [
        { en: 'Quantitative Researcher', zh: '量化研究员' },
        { en: 'Technical Product Strategist', zh: '技术型产品战略' },
        { en: 'Strategy Analyst', zh: '前沿战略顾问' },
      ],
      reason: {
        en: 'Fast assimilation across technical and strategic layers sets you apart.',
        zh: '跨界吃透复杂信息并提炼出第一性洞察的稀缺能力。',
      },
    },
  ],
  'D-R-T-E': [
    {
      title: { en: 'High-Velocity Capital & Markets', zh: '高强度金融与资本市场' },
      sector: { en: 'Investment · Finance', zh: '投行 · 基金与交易' },
      roles: [
        { en: 'Investment Banking Analyst', zh: '投行分析师' },
        { en: 'Portfolio / Fund Manager', zh: '基金经理' },
        { en: 'Quant Trader', zh: '量化交易员' },
      ],
      reason: {
        en: 'High-stakes decisions, competitive pace, and immediate scorecards bring out your best.',
        zh: '高压竞速、胜负即时反馈且对逻辑敏锐度要求极高的顶级竞技场。',
      },
    },
    {
      title: { en: 'Critical Engineering & Acute Medicine', zh: '关键系统工程与高精尖医疗' },
      sector: { en: 'Aerospace · Security · Surgery', zh: '航空航天 · 网安 · 外科' },
      roles: [
        { en: 'Surgeon', zh: '外科医生' },
        { en: 'Cybersecurity Specialist', zh: '网络安全专家' },
        { en: 'Aerospace Systems Engineer', zh: '航天系统工程师' },
      ],
      reason: {
        en: 'Complex environments demanding decisive judgment when every second counts.',
        zh: '分秒必争、容错极低却极富成就感的高张力专业岗位。',
      },
    },
  ],
  'D-R-P-I': [
    {
      title: { en: 'Zero-to-One Founding & Full-Stack Building', zh: '从零到一创业与全栈产品构建' },
      sector: { en: 'Startups · Indie Tech', zh: '初创科技 · 独立产品' },
      roles: [
        { en: 'Technical Founder', zh: '科技创业者' },
        { en: 'Full-Stack Product Engineer', zh: '全栈产品工程师' },
        { en: 'Design Engineer', zh: '设计工程师' },
      ],
      reason: {
        en: 'Rapid prototyping, autonomous ownership, and direct user validation fuel endless momentum.',
        zh: '自己写、自己改、自己上线验证，快速把脑中原型推向真实世界。',
      },
    },
    {
      title: { en: 'Technical Advisory & Independent Consulting', zh: '独立技术顾问与产品孵化' },
      sector: { en: 'Tech · Venture', zh: '科技咨询 · 早期投资' },
      roles: [
        { en: 'Fractional Product Architect', zh: '独立产品架构师' },
        { en: 'Tech Angel / Scout', zh: '技术背景早期投资人' },
        { en: 'Technical Educator / Creator', zh: '硬核科技博主' },
      ],
      reason: {
        en: 'Values freedom, rapid experimentation across projects, and tangible shipping output.',
        zh: '保有高度自主权，同时持续穿梭于最鲜活的技术产品一线。',
      },
    },
  ],
  'D-R-P-E': [
    {
      title: { en: 'Executive & Venture Leadership', zh: '企业掌舵与风险投资' },
      sector: { en: 'Leadership · Venture Capital', zh: '高管 · 创投' },
      roles: [
        { en: 'Startup CEO / General Manager', zh: '企业高管 / 总经理' },
        { en: 'Venture Capital Investor', zh: '风险投资人' },
        { en: 'Revenue / Sales Director', zh: '商业化与销售总监' },
      ],
      reason: {
        en: 'Synthesizing people, capital, and decisive targets for high-velocity growth.',
        zh: '调动资源、锁定胜局、在高目标牵引下带队攻城略地的统帅型位置。',
      },
    },
    {
      title: { en: 'Strategic Operations & Public Leadership', zh: '战略执行与大型项目指挥' },
      sector: { en: 'Enterprise · Public Policy', zh: '大型组织 · 公共治理' },
      roles: [
        { en: 'Chief of Staff', zh: 'CEO 幕僚长' },
        { en: 'Growth Operations Lead', zh: '增长运营负责人' },
        { en: 'Policy Executive', zh: '公共治理与政策执行官' },
      ],
      reason: {
        en: 'High accountability and dynamic execution under ambitious organizational stakes.',
        zh: '在关键全局任务中负责拍板协调并把目标变成确凿战果。',
      },
    },
  ],
  'D-C-T-I': [
    {
      title: { en: 'Cross-Cultural Inquiry & Documentary Craft', zh: '跨文化研究与深度非虚构创作' },
      sector: { en: 'Research · Documentary', zh: '交叉研究 · 纪实创作' },
      roles: [
        { en: 'Cultural Anthropologist', zh: '人类学家' },
        { en: 'Documentary Filmmaker', zh: '纪录片导演' },
        { en: 'Interdisciplinary Researcher', zh: '跨学科独立研究员' },
      ],
      reason: {
        en: 'Follows big human patterns across borders, disciplines, and lived stories.',
        zh: '不受学科或地域束缚，用独特视角记录和提炼人类文化的深层图景。',
      },
    },
    {
      title: { en: 'Futures Thinking & Social Innovation', zh: '未来学、策展与社会创新' },
      sector: { en: 'Think Tanks · Impact', zh: '智库 · 社会创新' },
      roles: [
        { en: 'Foresight Strategist / Futurist', zh: '未来学家 / 趋势研究员' },
        { en: 'Social Entrepreneur', zh: '社会企业家' },
        { en: 'Ideas Curator', zh: '思想策展人' },
      ],
      reason: {
        en: 'Connects disparate concepts into fresh paradigms for tomorrow.',
        zh: '把看似遥远的想法连接起来，勾勒出全新的社会或观念图景。',
      },
    },
  ],
  'D-C-T-E': [
    {
      title: { en: 'Independent Media & Thought Leadership', zh: '新媒体创始与公共知识传播' },
      sector: { en: 'Media · Publishing', zh: '独立媒体 · 内容传播' },
      roles: [
        { en: 'Podcast Host / Media Founder', zh: '播客主理人 / 自媒体创始人' },
        { en: 'Keynote Speaker', zh: '演说家' },
        { en: 'Cultural Essayist', zh: '文化评论家' },
      ],
      reason: {
        en: 'Turns electric intellectual sparks into resonant public conversation.',
        zh: '把前沿而复杂的洞见化作人人都听得懂、受鼓舞的公共对话。',
      },
    },
    {
      title: { en: 'Learning Facilitation & Advocacy', zh: '创新教育与理念布道' },
      sector: { en: 'Education · Policy', zh: '教育创新 · 倡议' },
      roles: [
        { en: 'Executive Educator / Trainer', zh: '创意培训与教育讲师' },
        { en: 'Public Affairs Spokesperson', zh: '公共事务发言人' },
        { en: 'Editorial Producer', zh: '内容总策划' },
      ],
      reason: {
        en: 'Inspires groups through expressive presence and contagious conceptual energy.',
        zh: '用极强的感染力点燃课堂、社群或听众对新观念的热情。',
      },
    },
  ],
  'D-C-P-I': [
    {
      title: { en: 'Independent Digital & Interactive Creation', zh: '独立艺术、游戏与交互创作' },
      sector: { en: 'Indie Media · Interactive Arts', zh: '独立游戏 · 数字艺术' },
      roles: [
        { en: 'Indie Game Creator', zh: '独立游戏制作人' },
        { en: 'Multimedia Artist', zh: '跨媒介艺术家' },
        { en: 'Music Producer', zh: '独立音乐制作人' },
      ],
      reason: {
        en: 'Total creative autonomy centered on original, unmistakable personal works.',
        zh: '高度保留个人主权与自由实验空间，靠鲜明的原创作品行走江湖。',
      },
    },
    {
      title: { en: 'Auteur Storytelling & Visual Direction', zh: '作者型影像与自由撰稿' },
      sector: { en: 'Film · Independent Writing', zh: '独立影视 · 自由创作' },
      roles: [
        { en: 'Independent Film Director', zh: '独立导演' },
        { en: 'Motion / 3D Visual Artist', zh: '动态视觉艺术家' },
        { en: 'Independent Writer', zh: '自由撰稿人' },
      ],
      reason: {
        en: 'Directs ideas smoothly from personal vision to finished creative release.',
        zh: '亲自把关创意从草图到成片的每一步，展现完整而自由的作者表达。',
      },
    },
  ],
  'D-C-P-E': [
    {
      title: { en: 'Creative Direction & Cultural Brands', zh: '创意总监与潮流品牌主理' },
      sector: { en: 'Brands · Fashion · Culture', zh: '品牌 · 时尚 · 潮流文化' },
      roles: [
        { en: 'Creative Director', zh: '创意总监' },
        { en: 'Brand / Label Founder', zh: '品牌主理人 / 创始人' },
        { en: 'Fashion & Lifestyle Designer', zh: '时尚与生活方式设计师' },
      ],
      reason: {
        en: 'Turns acute trend radar and visual leadership into magnetic cultural brands.',
        zh: '将文化潮流敏感度与跨界组织力融为一体，引领大众审美风向。',
      },
    },
    {
      title: { en: 'Creator Economy & Cultural Production', zh: '内容生态与大型创意制作' },
      sector: { en: 'Creator Media · Agencies', zh: '内容生态 · 创意厂牌' },
      roles: [
        { en: 'Media Studio Founder', zh: '创意厂牌创始人' },
        { en: 'Culture & Social Lead', zh: '社交媒体影响力核心' },
        { en: 'Festival / Show Producer', zh: '文化节展总制作人' },
      ],
      reason: {
        en: 'Thrives where bold creative experimentation meets live audience energy.',
        zh: '站在大众注意力与审美流变的最前线，带动团队不断制造破圈体验。',
      },
    },
  ],
};

export function getAcademicTracks(code: SAATCode): AcademicTrackRec[] {
  return ACADEMIC_TRACKS[code] || [];
}

export function getMajorRecommendations(code: SAATCode): MajorRecommendation[] {
  return MAJOR_RECS[code] || [];
}

export function getCareerHorizons(code: SAATCode): CareerHorizon[] {
  return CAREER_HORIZONS[code] || [];
}
