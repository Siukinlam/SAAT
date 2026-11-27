import type { LocalizedText } from './i18n/types';

// ============================================================
// SAAT — Student Academic Aptitude Type
// 4-Axis Psychometric Framework & 16 Academic Archetypes
// ============================================================

export type Dim1 = 'S' | 'D';
export type Dim2 = 'R' | 'C';
export type Dim3 = 'T' | 'P';
export type Dim4 = 'I' | 'E';

/** 4-letter archetype code */
export type SAATCode = `${Dim1}-${Dim2}-${Dim3}-${Dim4}`;

/** Dimension scores: 0.0~1.0, higher values lean toward the right pole */
export interface DimensionScores {
  d1: number;
  d2: number;
  d3: number;
  d4: number;
}

export type LearnerStage = 'pre-uni' | 'university' | 'lifelong';

export function normalizeStage(raw?: string | null): LearnerStage {
  if (raw === 'pre-uni' || raw === 'middle') return 'pre-uni';
  if (raw === 'lifelong') return 'lifelong';
  return 'university';
}

export type ArchetypeFamily = 'analysts' | 'builders' | 'thinkers' | 'creators';

export interface FamilyInfo {
  id: ArchetypeFamily;
  codePair: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  accentHex: string;
  softBgHex: string;
  borderHex: string;
  textHex: string;
}

export const FAMILIES: Record<ArchetypeFamily, FamilyInfo> = {
  analysts: {
    id: 'analysts',
    codePair: 'R · T',
    name: { en: 'Analysts', zh: '思辨研究族' },
    tagline: { en: 'Rational & Theoretical', zh: '理性 × 理论' },
    description: {
      en: 'Driven by first principles, formal reasoning, and deep conceptual architecture.',
      zh: '以第一性原理、严密推理与深层概念架构为驱动力的学习者。',
    },
    accentHex: '#26547C',
    softBgHex: '#EEF3F8',
    borderHex: '#C8D7E6',
    textHex: '#1B3D5C',
  },
  builders: {
    id: 'builders',
    codePair: 'R · P',
    name: { en: 'Builders', zh: '工程实践族' },
    tagline: { en: 'Rational & Practical', zh: '理性 × 实践' },
    description: {
      en: 'Grounded in structured execution, tangible systems, and measurable real-world outcomes.',
      zh: '擅长结构化执行、将逻辑转化为可落地系统与真实成果的实干者。',
    },
    accentHex: '#2D6A4F',
    softBgHex: '#EDF5F0',
    borderHex: '#C2DEC9',
    textHex: '#1E4B37',
  },
  thinkers: {
    id: 'thinkers',
    codePair: 'C · T',
    name: { en: 'Thinkers', zh: '人文探索族' },
    tagline: { en: 'Creative & Theoretical', zh: '创造 × 理论' },
    description: {
      en: 'Drawn to synthesis, narrative meaning, cross-disciplinary ideas, and conceptual depth.',
      zh: '善于跨界联想、意义诠释与人文思辨，在宏大命题中寻找灵感的探索者。',
    },
    accentHex: '#B85636',
    softBgHex: '#FAF0EC',
    borderHex: '#E8C9BE',
    textHex: '#8B3D24',
  },
  creators: {
    id: 'creators',
    codePair: 'C · P',
    name: { en: 'Creators', zh: '创造表达族' },
    tagline: { en: 'Creative & Practical', zh: '创造 × 实践' },
    description: {
      en: 'Energized by expressive making, aesthetic craft, rapid experimentation, and resonance.',
      zh: '通过作品制作、审美表达与敏捷共创来认识并改变世界的创造者。',
    },
    accentHex: '#A66E1E',
    softBgHex: '#FBF4E8',
    borderHex: '#E9D5B0',
    textHex: '#7C5012',
  },
};

export function getFamilyFromCode(code: SAATCode): ArchetypeFamily {
  const [, d2, d3] = code.split('-') as [Dim1, Dim2, Dim3, Dim4];
  if (d2 === 'R' && d3 === 'T') return 'analysts';
  if (d2 === 'R' && d3 === 'P') return 'builders';
  if (d2 === 'C' && d3 === 'T') return 'thinkers';
  return 'creators';
}

export interface PoleInfo {
  letter: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  desc: LocalizedText;
  extendedDesc: LocalizedText;
}

export interface DimensionInfo {
  key: 'd1' | 'd2' | 'd3' | 'd4';
  index: 1 | 2 | 3 | 4;
  colorHex: string;
  softBgHex: string;
  borderHex: string;
  name: LocalizedText;
  shortName: LocalizedText;
  axisDescription: LocalizedText;
  left: PoleInfo;
  right: PoleInfo;
}

export const DIMENSIONS: DimensionInfo[] = [
  {
    key: 'd1',
    index: 1,
    colorHex: '#26547C',
    softBgHex: '#EEF3F8',
    borderHex: '#C8D7E6',
    name: { en: 'Learning Pace', zh: '学习节奏' },
    shortName: { en: 'Pace', zh: '节奏' },
    axisDescription: {
      en: 'How you organize time, attention, and transitions across long-term study.',
      zh: '你在长期学习中如何安排时间、分配注意力与切换任务。',
    },
    left: {
      letter: 'S',
      label: { en: 'Steady', zh: '稳步型' },
      shortLabel: { en: 'Steady', zh: '稳步' },
      desc: {
        en: 'Thrives on deliberate structure, predictable routines, and step-by-step mastery.',
        zh: '偏好清晰规划与稳定节奏，习惯按部就班地稳扎稳打。',
      },
      extendedDesc: {
        en: 'You build deep momentum through consistency, clear milestones, and finishing one thread before starting the next.',
        zh: '你擅长通过规律作息、明确里程碑与单线程专注积累持久的学习势能。',
      },
    },
    right: {
      letter: 'D',
      label: { en: 'Dynamic', zh: '灵动型' },
      shortLabel: { en: 'Dynamic', zh: '灵动' },
      desc: {
        en: 'Adapts swiftly, follows high-energy curiosity, and thrives across fluid parallel threads.',
        zh: '灵活应变、精力随兴趣波动，善于在多任务与新灵感间快速切换。',
      },
      extendedDesc: {
        en: 'You perform best with autonomy to pivot when insight strikes, using sprints and deadlines as natural focus anchors.',
        zh: '你在保有调整空间时表现最佳，善于借由灵感冲刺与关键节点激发出最高专注度。',
      },
    },
  },
  {
    key: 'd2',
    index: 2,
    colorHex: '#B85636',
    softBgHex: '#FAF0EC',
    borderHex: '#E8C9BE',
    name: { en: 'Cognitive Channel', zh: '思维通道' },
    shortName: { en: 'Thinking', zh: '思维' },
    axisDescription: {
      en: 'How your mind encodes arguments, filters evidence, and solves unfamiliar problems.',
      zh: '你在理解复杂信息、评估证据与拆解陌生问题时的主导心智路径。',
    },
    left: {
      letter: 'R',
      label: { en: 'Rational', zh: '理性型' },
      shortLabel: { en: 'Rational', zh: '理性' },
      desc: {
        en: 'Grounds decisions in explicit logic chains, quantitative evidence, and clear taxonomies.',
        zh: '习惯用严密逻辑、数据证据与清晰分类体系来分析并判断事物。',
      },
      extendedDesc: {
        en: 'You naturally spot structural flaws, organize ideas into clean frameworks, and trust verifiable reasoning over impressions.',
        zh: '你能敏锐识别论证漏洞，擅于建立条理清晰的思维框架并依据客观标准作判断。',
      },
    },
    right: {
      letter: 'C',
      label: { en: 'Creative', zh: '创造型' },
      shortLabel: { en: 'Creative', zh: '创造' },
      desc: {
        en: 'Thinks in metaphors, spatial imagery, pattern leaps, and empathetic narrative synthesis.',
        zh: '善于借助隐喻、画面联想、直觉跳跃与叙事共情来把握问题全貌。',
      },
      extendedDesc: {
        en: 'You connect seemingly distant domains effortlessly, remembering meaning through stories, mental imagery, and intuitive resonance.',
        zh: '你容易在不同领域间产生奇妙联想，故事、意象与情感共鸣能帮你深刻理解并记住知识。',
      },
    },
  },
  {
    key: 'd3',
    index: 3,
    colorHex: '#2D6A4F',
    softBgHex: '#EDF5F0',
    borderHex: '#C2DEC9',
    name: { en: 'Knowledge Orientation', zh: '知识偏好' },
    shortName: { en: 'Knowledge', zh: '偏好' },
    axisDescription: {
      en: 'What makes learning click: understanding why systems hold true, or building what works.',
      zh: '什么最能点燃你的求知欲：探究底层原理的「为什么」，还是动手解决问题的「怎么做」。',
    },
    left: {
      letter: 'T',
      label: { en: 'Theoretical', zh: '理论型' },
      shortLabel: { en: 'Theory', zh: '理论' },
      desc: {
        en: 'Compelled to uncover underlying mechanisms, formal definitions, and first principles.',
        zh: '执着于追问本质原理、概念边界与底层逻辑，享受抽象思辨的乐趣。',
      },
      extendedDesc: {
        en: 'Knowing how to apply a rule is rarely enough—you feel fulfilled only once you understand why the rule works at its core.',
        zh: '仅仅知道「怎么用」难以让你满足，只有真正弄清规律为何成立时，知识才算被你掌握。',
      },
    },
    right: {
      letter: 'P',
      label: { en: 'Practical', zh: '实践型' },
      shortLabel: { en: 'Practice', zh: '实践' },
      desc: {
        en: 'Learns through hands-on experimentation, tangible prototypes, and immediate real-world utility.',
        zh: '习惯在动手制作、真实应用与反复试错中学习，看重知识的实际效用。',
      },
      extendedDesc: {
        en: 'Ideas come alive for you when tested in the real world—building, iterating, and shipping concrete solutions deepens your grasp.',
        zh: '知识对你而言要在行动中才真正鲜活——通过做项目、做实验与快速迭代，你能学得最快最牢。',
      },
    },
  },
  {
    key: 'd4',
    index: 4,
    colorHex: '#A66E1E',
    softBgHex: '#FBF4E8',
    borderHex: '#E9D5B0',
    name: { en: 'Motivation Source', zh: '动力来源' },
    shortName: { en: 'Drive', zh: '动力' },
    axisDescription: {
      en: 'Where your sustained effort comes from when coursework or projects become demanding.',
      zh: '面对长期或高难度挑战时，持续支撑你投入精力的核心能量来源。',
    },
    left: {
      letter: 'I',
      label: { en: 'Internal', zh: '内驱型' },
      shortLabel: { en: 'Internal', zh: '内驱' },
      desc: {
        en: 'Fueled by personal curiosity, self-set standards, and quiet mastery independent of applause.',
        zh: '源于纯粹好奇心、内在高标准与自我突破的成就感，较少受外界评价左右。',
      },
      extendedDesc: {
        en: 'You sustain high effort even when nobody is watching, choosing directions that genuinely intrigue you and measuring success against your own bar.',
        zh: '即便没有外部监督或排名刺激，你也会为自己认定的事全力以赴，并按内心标尺衡量成长。',
      },
    },
    right: {
      letter: 'E',
      label: { en: 'External', zh: '外驱型' },
      shortLabel: { en: 'External', zh: '外驱' },
      desc: {
        en: 'Energized by clear benchmarks, peer momentum, tangible rewards, and visible recognition.',
        zh: '受明确目标、良性竞争、他人认可与阶段性成果反馈的强力激发。',
      },
      extendedDesc: {
        en: 'Shared expectations, rankings, scholarships, and collaborative milestones unlock an extra gear in your focus and execution.',
        zh: '公开约定、竞争氛围、奖学金回报或团队伙伴的期待，往往能点燃你更强的行动力与冲劲。',
      },
    },
  },
];

// ---- 16 Academic Archetypes ----

export interface SAATType {
  code: SAATCode;
  family: ArchetypeFamily;
  name: LocalizedText;
  tagline: LocalizedText;
  portrait: LocalizedText;
  strengths: LocalizedText[];
  watchOut: LocalizedText;
  learningStyle: LocalizedText;
  idealEnvironment: LocalizedText;
}

export const SAAT_TYPES: Record<SAATCode, SAATType> = {
  'S-R-T-I': {
    code: 'S-R-T-I',
    family: 'analysts',
    name: { en: 'Deep Theorist', zh: '数理深耕者' },
    tagline: {
      en: 'Methodical, self-directed thinker who finds clarity in rigorous first principles.',
      zh: '稳扎稳打的理性自驱者，在严谨的底层推导中获得纯粹乐趣。',
    },
    portrait: {
      en: 'You approach complex subjects like an architect studying load-bearing laws. Rather than skimming for shortcuts, you prefer building airtight mental models step by step in quiet autonomy, finding deep satisfaction when an entire system clicks into place.',
      zh: '你对待复杂学科就像建筑师研究承重法则，从不满足于表层套路，而是偏爱在安静专注中一步步搭建严密的逻辑体系。当整套理论严丝合缝地贯通时，你会收获最大的满足。',
    },
    strengths: [
      { en: 'Sustained deep concentration', zh: '极强的深度专注力' },
      { en: 'Formal deductive precision', zh: '严密的逻辑推导与建模能力' },
      { en: 'Autonomous self-pacing', zh: '高度自律，无需外部督促' },
      { en: 'High tolerance for abstract complexity', zh: '能耐受高抽象度与长周期钻研' },
    ],
    watchOut: {
      en: 'Perfectionism in theory can delay real-world testing—occasionally ship a rough prototype or invite an outside perspective early.',
      zh: '有时会因追求理论完备而推迟动手或跨界尝试，不妨偶尔走出舒适区，用粗糙的原型或跨学科视角检验想法。',
    },
    learningStyle: {
      en: 'Sequential curricula, primary texts, proof-based problem sets, and uninterrupted solo study blocks.',
      zh: '适合体系化、层层递进的课程脉络，精读原著与深度推导训练往往能发挥最大效率。',
    },
    idealEnvironment: {
      en: 'Quiet research seminars, independent study labs, or mentoring relationships centered on intellectual depth.',
      zh: '安静专注的研究型环境、独立课题或重视深度探讨的导师指导关系。',
    },
  },

  'S-R-T-E': {
    code: 'S-R-T-E',
    family: 'analysts',
    name: { en: 'Competitive Scholar', zh: '竞赛学者' },
    tagline: {
      en: 'Disciplined systems learner who channels structured rigor toward ambitious benchmarks.',
      zh: '以清晰目标与卓越标准为牵引的体系化理性学习者。',
    },
    portrait: {
      en: 'You pair disciplined analytical study with a sharp instinct for clear standards and visible excellence. Benchmarks, honors, and rigorous academic arenas sharpen your focus rather than intimidating you, turning systematic preparation into consistent high performance.',
      zh: '你将严谨的逻辑积累与敏锐的目标感结合在一起。清晰的评价标准、学术竞赛与良性竞争不仅不会让你焦虑，反而能把你的体系化准备转化为稳定而亮眼的表现。',
    },
    strengths: [
      { en: 'Goal-anchored academic discipline', zh: '目标导向极强的自律执行' },
      { en: 'Composure under ranked evaluation', zh: '在高标准考核与竞赛中发挥稳健' },
      { en: 'Structured analytical clarity', zh: '思维清晰严谨，条理分明' },
      { en: 'High follow-through on long horizons', zh: '能坚持长周期的系统备考与积累' },
    ],
    watchOut: {
      en: 'Ensure external rankings remain a compass rather than your sole definition of worth; reserve space for curiosity with no scoreboard.',
      zh: '别让外部排名或头衔成为唯一的动力尺标，记得为自己保留一些「不计成绩、纯因好奇」的探索时间。',
    },
    learningStyle: {
      en: 'Structured syllabi with clear milestones, timed mock challenges, peer study cohorts, and measurable mastery metrics.',
      zh: '明确的大纲里程碑、阶段性挑战赛、高水平学习社群与量化反馈机制对你最有效。',
    },
    idealEnvironment: {
      en: 'Honors tracks, academic olympiads, structured pre-professional cohorts, and merit-driven institutions.',
      zh: '荣誉学位项目、学术竞赛团队、目标清晰的高标准训练营或研究型机构。',
    },
  },

  'S-R-P-I': {
    code: 'S-R-P-I',
    family: 'builders',
    name: { en: 'Systems Craftsman', zh: '工程匠人' },
    tagline: {
      en: 'Patient, self-driven builder who turns logical blueprints into durable real-world artifacts.',
      zh: '专注打磨细节的自驱实干者，擅长把逻辑蓝图变成可靠作品。',
    },
    portrait: {
      en: 'You learn best at the workbench—whether writing clean software, tuning hardware, or designing functional workflows. Guided by your own standards of craft, you steadily bridge logical structure with hands-on precision until things work effortlessly.',
      zh: '你在「工作台」前学得最快——无论是编写优雅的代码、调试装置还是搭建流程。凭借内在对工艺与质量的挑剔标准，你稳步把逻辑构想打磨成真正好用、耐用的真实成果。',
    },
    strengths: [
      { en: 'Methodical hands-on troubleshooting', zh: '稳健扎实的动手排障与建造力' },
      { en: 'Independent project ownership', zh: '能独立主导并完成完整工程项目' },
      { en: 'Practical architectural judgment', zh: '兼具逻辑严谨性与现实可行性判断' },
      { en: 'Quiet persistence on hard bugs', zh: '面对技术难题极具耐心与韧性' },
    ],
    watchOut: {
      en: 'Pair your craftsmanship with underlying theory—grasping the deeper math or principles behind your tools multiplies what you can build.',
      zh: '在专注动手实现之余，适度回溯背后的抽象原理，往往能帮你突破经验上限、做出更高阶的系统。',
    },
    learningStyle: {
      en: 'Project-based builds, lab experiments, documentation-plus-implementation loops, and solo maker sprints.',
      zh: '项目制学习、实验室实操、文档与编码同步推进是你的最佳吸收路径。',
    },
    idealEnvironment: {
      en: 'Engineering studios, maker labs, indie product teams, or applied technical apprenticeships.',
      zh: '工程工作室、创客实验室、独立产品研发团队或重视实操的应用型科研环境。',
    },
  },

  'S-R-P-E': {
    code: 'S-R-P-E',
    family: 'builders',
    name: { en: 'Pragmatic Executor', zh: '务实执行者' },
    tagline: {
      en: 'Dependable, results-focused organizer who keeps teams aligned and deliverables on schedule.',
      zh: '可靠高效的任务驱动型实干家，善于把复杂目标稳稳落地。',
    },
    portrait: {
      en: 'When others are still debating abstractions, you have already mapped the steps, assigned dependencies, and hit the first milestone. You thrive on tangible utility, shared accountability, and turning complex group initiatives into clean execution.',
      zh: '当别人还在争论抽象概念时，你往往已经拆解好步骤、对齐好节点并交付了第一阶段成果。你看重实际效用与团队契约，是推动复杂计划可靠落地的核心力量。',
    },
    strengths: [
      { en: 'Reliable milestone execution', zh: '极强的计划落地与节点交付力' },
      { en: 'Operational clarity in teams', zh: '善于分工协作与资源统筹' },
      { en: 'Pragmatic cost-benefit judgment', zh: '务实敏锐的投入产出评估' },
      { en: 'Steady follow-through under deadlines', zh: '在明确周期下输出稳定可靠' },
    ],
    watchOut: {
      en: 'Pause occasionally to question whether the team is climbing the right ladder, not just climbing efficiently.',
      zh: '在高效执行「怎么做」的同时，留出一点时间反问「为什么做」，确保方向本身同样值得投入。',
    },
    learningStyle: {
      en: 'Case studies, actionable checklists, clear deliverables, and collaborative group projects with defined roles.',
      zh: '真实案例拆解、清晰任务清单、明确截止时间与分工明确的小组项目最能让你进入状态。',
    },
    idealEnvironment: {
      en: 'Structured team projects, operations labs, applied business cases, and outcome-oriented organizations.',
      zh: '目标清晰的团队课题、商业实战案例、工程管理与注重交付结果的协作环境。',
    },
  },

  'S-C-T-I': {
    code: 'S-C-T-I',
    family: 'thinkers',
    name: { en: 'Humanist Thinker', zh: '人文哲思者' },
    tagline: {
      en: 'Reflective, imaginative scholar exploring meaning, culture, and the human condition in depth.',
      zh: '对人文与精神世界拥有细腻洞察的内在思想探索者。',
    },
    portrait: {
      en: 'You read between the lines of history, ideas, and human experience. With a quiet, steady rhythm and rich inner imagination, you sit comfortably with ambiguity and weave nuanced insights that others overlook in the rush for quick answers.',
      zh: '你擅长读懂历史、文本与人类经验背后的深层纹路。凭借沉静的节奏与丰沛的内在想象，你能在喧嚣中安顿下来，捕捉到他人匆忙掠过的微妙意义与思想幽微。',
    },
    strengths: [
      { en: 'Nuanced interpretive sensitivity', zh: '细腻敏锐的文本与情感洞察力' },
      { en: 'Deep philosophical reflection', zh: '擅长围绕根本命题作深度思辨' },
      { en: 'Original conceptual synthesis', zh: '富有诗意与独特视角的综合思考' },
      { en: 'Sustained contemplative focus', zh: '耐得住安静长考的专注力' },
    ],
    watchOut: {
      en: 'Structured argumentation and crisp outlines help translate your rich inner reflections into work others can immediately grasp.',
      zh: '适度引入逻辑提纲与结构化表达训练，能让你丰沛而深刻的内在思考更清晰地抵达他人。',
    },
    learningStyle: {
      en: 'Slow close reading, reflective essays, small-group seminars, and unhurried synthesis time.',
      zh: '经典精读、深度写作、小型研讨会以及充分的独处消化时间是最契合你的方式。',
    },
    idealEnvironment: {
      en: 'Seminar tables, humanities archives, quiet libraries, and thoughtful intellectual communities.',
      zh: '圆桌研讨课堂、图书馆与档案空间、以及鼓励长线思考的人文学术社群。',
    },
  },

  'S-C-T-E': {
    code: 'S-C-T-E',
    family: 'thinkers',
    name: { en: 'Expressive Storyteller', zh: '文艺表达者' },
    tagline: {
      en: 'Articulate communicator who bridges deep ideas with resonant human storytelling.',
      zh: '渴望用深厚思想与动人叙事连接世界的表达型学习者。',
    },
    portrait: {
      en: 'Ideas only feel complete to you once they can be shaped into language, narrative, or performance that moves an audience. You pair thoughtful conceptual grounding with vivid emotional intelligence, turning complex perspectives into memorable stories.',
      zh: '对你而言，一个想法只有被锤炼成打动人心的文字、讲述或作品，才算真正完成。你把稳重的思想底色与极强的情绪共鸣力融为一体，擅长让复杂议题变得鲜活可感。',
    },
    strengths: [
      { en: 'Compelling narrative voice', zh: '极具感染力的叙事与表达张力' },
      { en: 'Audience empathy and resonance', zh: '敏锐的受众共情与语境把握' },
      { en: 'Consistent creative craft', zh: '能保持稳定节奏打磨作品质感' },
      { en: 'Bridging ideas across people', zh: '善于把抽象观点转译为公共对话' },
    ],
    watchOut: {
      en: 'Protect your own authentic voice from drifting too far toward what wins immediate applause or external approval.',
      zh: '在意读者与听众反馈之余，守住自己真正相信的表达内核，别让外界掌声定义创作方向。',
    },
    learningStyle: {
      en: 'Writing workshops, presentations, debate, teaching back what you learn, and curated feedback.',
      zh: '写作工坊、演讲展示、辩论教学以及「以教促学」的公开输出最能激发你的潜能。',
    },
    idealEnvironment: {
      en: 'Editorial rooms, debate societies, liberal arts seminars, and communication-rich studios.',
      zh: '编辑出版团队、辩论社、通识研讨课堂以及高频对话与展示的创作空间。',
    },
  },

  'S-C-P-I': {
    code: 'S-C-P-I',
    family: 'creators',
    name: { en: 'Everyday Aesthete', zh: '生活美学家' },
    tagline: {
      en: 'Observant, tactile maker who shapes quiet intuition into refined visual and sensory craft.',
      zh: '于日常细微处感知美、并通过双手将灵感落地的沉静创造者。',
    },
    portrait: {
      en: 'You notice proportion, color, texture, and atmosphere before others have even looked up. Working steadily and independently, you refine sensory intuition into tangible objects, spaces, or experiences marked by unmistakable quiet craft.',
      zh: '他人尚未察觉的光影、比例、材质与氛围，早已落在你的眼底。你习惯用稳静而独立的节奏反复推敲质感，将直觉感受打磨成极具辨识度的实体或视觉作品。',
    },
    strengths: [
      { en: 'Refined aesthetic intuition', zh: '敏锐而细腻的审美直觉与质感判断' },
      { en: 'Tactile craft patience', zh: '愿意沉下心反复打磨细节的匠心' },
      { en: 'Independent visual originality', zh: '独立不盲从的原创审美视角' },
      { en: 'Sensory observation of detail', zh: '善于从日常生活提炼创作素材' },
    ],
    watchOut: {
      en: 'Structured project milestones and critique sessions can keep personal creative standards from stalling completion.',
      zh: '为创作设定清晰的阶段节点并适度引入外部反馈，能帮你把更多灵感顺利推向最终完成。',
    },
    learningStyle: {
      en: 'Studio practice, visual notebooks, design critiques, and hands-on material experimentation.',
      zh: '工作室实作、视觉手账、作品集互评以及对材料与工具的亲手探索最适合你。',
    },
    idealEnvironment: {
      en: 'Design ateliers, architecture studios, craft workshops, and calm tactile workspaces.',
      zh: '设计工作室、建筑与手作坊、以及氛围安宁且充满质感的工作空间。',
    },
  },

  'S-C-P-E': {
    code: 'S-C-P-E',
    family: 'creators',
    name: { en: 'Social Connector', zh: '社交连接者' },
    tagline: {
      en: 'Warm, collaborative catalyst who turns shared energy and creativity into collective momentum.',
      zh: '擅长在人际互动、团队共创与实践协作中激发集体潜能的连接者。',
    },
    portrait: {
      en: 'Learning comes alive for you in a room full of people trading perspectives. You naturally read group dynamics, spark collaboration, and bridge creative ideas with practical follow-through so everyone moves forward together.',
      zh: '对他人的想法碰撞与现场共创，你总能迅速感到兴奋。你天然读得懂团队氛围，擅长把零散创意与务实协作连接起来，让原本孤立的人和想法一起向前滚动。',
    },
    strengths: [
      { en: 'Collaborative facilitation', zh: '出色的团队组织与跨人际协同能力' },
      { en: 'Infectious positive energy', zh: '温暖且富有感召力的社交感染力' },
      { en: 'Practical creative teamwork', zh: '能把创意快速落地为团队行动' },
      { en: 'High social and emotional fluency', zh: '极高的人际敏感度与沟通流畅度' },
    ],
    watchOut: {
      en: 'Carve out dedicated solo reflection blocks so deep independent mastery keeps pace with your collaborative reach.',
      zh: '在丰富的社交与协作之外，记得为自己保留独处深度学习的时段，让个人核心壁垒同样扎实。',
    },
    learningStyle: {
      en: 'Group workshops, peer-led discussions, community projects, and experiential service learning.',
      zh: '小组讨论、社群项目、实践工作坊与真实服务型学习最能发挥你的优势。',
    },
    idealEnvironment: {
      en: 'Collaborative studios, student organizations, interdisciplinary team cohorts, and community hubs.',
      zh: '协同工作坊、社团与学生组织、跨专业小组项目及充满交流活力的社区环境。',
    },
  },

  'D-R-T-I': {
    code: 'D-R-T-I',
    family: 'analysts',
    name: { en: 'Frontier Explorer', zh: '前沿探索者' },
    tagline: {
      en: 'Curiosity-fueled rapid learner drawn to uncharted logic, emerging science, and hard puzzles.',
      zh: '被旺盛好奇心驱动的敏捷研究型学习者，热爱闯入未知前沿。',
    },
    portrait: {
      en: 'Once an intriguing problem catches your attention, you can assimilate an entire unfamiliar field in days. You thrive at the edge where disciplines collide, driven purely by the thrill of cracking what is not yet understood.',
      zh: '只要某个深层问题点燃了你的好奇心，你就能在几天内迅速吃透一个陌生领域的脉络。你偏爱学科交界处的未解地带，纯然为「弄懂没人搞清楚的事」而感到振奋。',
    },
    strengths: [
      { en: 'Rapid conceptual acquisition', zh: '极快的陌生概念吸收与迁移速度' },
      { en: 'Relentless first-principles curiosity', zh: '追根究底、不受边界限制的好奇心' },
      { en: 'Independent research initiative', zh: '极强的自主检索、拆解与研究能力' },
      { en: 'Cross-field analytical agility', zh: '跨领域的理性洞察与敏捷联想力' },
    ],
    watchOut: {
      en: 'Your appetite for new frontiers can scatter attention across too many threads—pick one anchor problem to finish deeply.',
      zh: '过多的好奇心分支容易让你涉猎广泛却浅尝辄止——选定一两个主航道深挖下去，成果会更惊人。',
    },
    learningStyle: {
      en: 'Self-directed deep dives, cutting-edge papers, open-ended research problems, and fast conceptual sprints.',
      zh: '自主选题钻研、前沿论文阅读、开放式难题挑战与高密度冲刺最让你着迷。',
    },
    idealEnvironment: {
      en: 'Frontier R&D labs, interdisciplinary research institutes, and self-paced honors environments.',
      zh: '前沿科研实验室、交叉学科研究中心或高度自由的独立研究项目。',
    },
  },

  'D-R-T-E': {
    code: 'D-R-T-E',
    family: 'analysts',
    name: { en: 'High-Stakes Strategist', zh: '精英竞争者' },
    tagline: {
      en: 'Sharp, fast-adapting analyst who accelerates under pressure and ambitious competition.',
      zh: '在高压挑战与激烈竞争中愈战愈勇的高速理性战略家。',
    },
    portrait: {
      en: 'High expectations sharpen your mind instead of clouding it. You dissect complex systems at speed, pivot tactics when variables shift, and perform at your absolute peak when outcomes are clear, consequential, and fiercely contested.',
      zh: '高压与高门槛非但不会乱了你的阵脚，反而能让你进入最敏锐的状态。你擅长高速拆解复杂局势并在动态变化中切换策略，越在关键战役里越能打出巅峰表现。',
    },
    strengths: [
      { en: 'Peak composure under pressure', zh: '高压情境下的冷静判断与抗压力' },
      { en: 'Fast strategic pattern recognition', zh: '快速识别关键变量与全局策略' },
      { en: 'High-velocity analytical learning', zh: '在紧迫周期内快速掌握硬核知识' },
      { en: 'Decisive competitive drive', zh: '清晰果断的胜负感与目标推进力' },
    ],
    watchOut: {
      en: 'Build deliberate reflection pauses between sprints so speed never outruns long-term judgment and personal recovery.',
      zh: '在连续高强度冲刺之间刻意留出复盘与休整时间，速度才不会透支你的长期判断力。',
    },
    learningStyle: {
      en: 'High-intensity simulations, competitive case challenges, rapid feedback loops, and stretch goals.',
      zh: '高强度实战模拟、限时案例对抗、即时反馈与略高于当前水平的挑战目标最适合你。',
    },
    idealEnvironment: {
      en: 'Competitive fellowships, quantitative strategy teams, debate/case competitions, and fast-moving arenas.',
      zh: '精英选拔项目、量化与战略团队、高水准竞赛舞台与节奏紧凑的一线战场。',
    },
  },

  'D-R-P-I': {
    code: 'D-R-P-I',
    family: 'builders',
    name: { en: 'Rapid Innovator', zh: '创新实干家' },
    tagline: {
      en: 'Agile, self-motivated builder who learns fastest by prototyping, testing, and iterating live.',
      zh: '信奉「边做边学」的敏捷实干派，通过快速试错把想法变成产品。',
    },
    portrait: {
      en: 'Rather than waiting for complete instructions, you learn by building a working version tonight and debugging tomorrow. Guided by independent logic and practical instinct, you treat every obstacle as raw material for a sharper iteration.',
      zh: '你很少等万事俱备才出发，更习惯当晚先做出第一版原型、第二天在真实运行中定位问题并迭代。你结合了独立逻辑与极强行动力，把每次试错都变成加速学习的燃料。',
    },
    strengths: [
      { en: 'High-bias toward shipping action', zh: '极强的破局行动力与落地速度' },
      { en: 'Fast build-measure-learn loops', zh: '敏锐的快速试错与迭代学习能力' },
      { en: 'Entrepreneurial self-reliance', zh: '不依赖外部条件即可独立启动项目' },
      { en: 'Resourceful problem solving', zh: '在约束条件下创造性解决工程难题' },
    ],
    watchOut: {
      en: 'Periodic architectural retrospectives prevent fast iteration from accumulating brittle shortcuts.',
      zh: '在高速迭代之余定期做复盘与架构整理，能让你的冲刺效率翻倍，避免重复踩坑。',
    },
    learningStyle: {
      en: 'Hackathons, live prototypes, zero-to-one side projects, and just-in-time technical deep dives.',
      zh: '黑客松、真实创业/开源项目、从零到一做产品以及「按需即学」最能让你爆发。',
    },
    idealEnvironment: {
      en: 'Startup studios, hackathons, product engineering labs, and autonomous maker teams.',
      zh: '创新孵化器、黑客松、敏捷产品研发团队及给予充分试错空间的工程环境。',
    },
  },

  'D-R-P-E': {
    code: 'D-R-P-E',
    family: 'builders',
    name: { en: 'Goal Hunter', zh: '目标猎手' },
    tagline: {
      en: 'Decisive, outcome-driven strategist who aligns people, tools, and speed around clear wins.',
      zh: '一旦锁定靶心便全力调动资源、高效拿结果的敏捷实干家。',
    },
    portrait: {
      en: 'You read both systems and incentives effortlessly. Once a target is worth pursuing, you strip away noise, rally the right resources, and execute with relentless velocity until the objective is secured.',
      zh: '你既看懂系统逻辑，也看懂激励机制。只要确认目标值得拿下，你就能迅速剥离无关噪音、整合最匹配的资源并以极高效率直奔结果。',
    },
    strengths: [
      { en: 'Laser-sharp outcome orientation', zh: '极强的目标锁定与结果导向思维' },
      { en: 'High-leverage resource synthesis', zh: '善于快速整合人脉、工具与信息' },
      { en: 'Fast adaptive execution', zh: '根据局势灵活调整路径的执行效率' },
      { en: 'Energized by measurable wins', zh: '在清晰阶段性回报中持续加速' },
    ],
    watchOut: {
      en: 'Remember to savor craft and deeper inquiry along the way—not every meaningful skill carries an immediate scoreboard.',
      zh: '除了紧盯终点线，也别忘了感受过程本身与底蕴积累——并非所有高价值能力都能立刻变现。',
    },
    learningStyle: {
      en: 'Sprint milestones, applied market cases, competitive team deliverables, and clear reward structures.',
      zh: '明确阶段性靶向目标、真实商业博弈案例与清晰激励机制能最大化你的投入度。',
    },
    idealEnvironment: {
      en: 'Venture teams, leadership tracks, high-velocity operations, and ambitious multidisciplinary projects.',
      zh: '创业与商业管理团队、高节奏运营项目以及讲究战绩与效率的实战平台。',
    },
  },

  'D-C-T-I': {
    code: 'D-C-T-I',
    family: 'thinkers',
    name: { en: 'Polymath Synthesizer', zh: '跨界思想者' },
    tagline: {
      en: 'Free-ranging conceptual thinker who spots unexpected bridges across distant disciplines.',
      zh: '在不同学科与概念间自由穿梭、擅长跨界连接的独立思想者。',
    },
    portrait: {
      en: 'Your mind rarely stays inside one syllabus. You borrow metaphors from biology to explain culture, link philosophy to technology, and thrive on following unexpected intellectual trails until a wholly original framework emerges.',
      zh: '你的思维从不被单一学科边界框住。你习惯用生态学隐喻理解社会，把哲学追问带入科技议题，在看似不相关的领域间穿梭碰撞，最终凝练出独树一帜的新视角。',
    },
    strengths: [
      { en: 'Cross-disciplinary pattern synthesis', zh: '卓越的跨学科联想与整合重构力' },
      { en: 'Divergent conceptual originality', zh: '思维灵动跳跃，创意视角源源不断' },
      { en: 'Independent intellectual courage', zh: '敢于质疑常规框架的独立思辨力' },
      { en: 'Comfort navigating ambiguity', zh: '在开放与复杂模糊问题中游刃有余' },
    ],
    watchOut: {
      en: 'Pair wide conceptual synthesis with deliberate grounding—choose one tangible artifact to anchor your best ideas.',
      zh: '天马行空的洞见需要落地的抓手——选一两件可交付的小作品，把思想变成现实影响。',
    },
    learningStyle: {
      en: 'Interdisciplinary reading, open-ended inquiry, visual concept mapping, and unscripted writing.',
      zh: '跨领域广泛阅读、开放式专题探究、自由写作与概念图谱梳理最能激发你的灵感。',
    },
    idealEnvironment: {
      en: 'Interdisciplinary fellowships, experimental media labs, futures research, and self-designed majors.',
      zh: '交叉学科项目、独立专业设计、未来研究实验室与思想高度自由的学术社群。',
    },
  },

  'D-C-T-E': {
    code: 'D-C-T-E',
    family: 'thinkers',
    name: { en: 'Catalyst Communicator', zh: '灵感传播者' },
    tagline: {
      en: 'Energetic synthesizer of bold ideas who turns fresh concepts into shared conversation.',
      zh: '敏锐捕捉时代灵感、并用极强感染力点燃他人的创意传播者。',
    },
    portrait: {
      en: 'You catch intellectual sparks early and know instinctively how to frame them so others lean in. Thriving on live dialogue, stage momentum, and conceptual energy, you bridge big ideas with public imagination.',
      zh: '你总能比别人更早捕捉到前沿观念的火花，并天然知道怎样讲述才能让周围人眼前一亮。鲜活的对话、舞台交流与公共传播，让你的创意能量成倍放大。',
    },
    strengths: [
      { en: 'Charismatic idea translation', zh: '极具感染力的观点传达与号召力' },
      { en: 'Rapid creative ideation', zh: '灵感涌现速度快，善于随机应变' },
      { en: 'Inspiring peers and audiences', zh: '擅长点燃团队热情与公共讨论' },
      { en: 'Wide cultural curiosity', zh: '对社会思潮与传播语境保持高敏锐度' },
    ],
    watchOut: {
      en: 'Back your charismatic sparks with quiet preparation and sustained follow-through so momentum becomes lasting substance.',
      zh: '灵感的火花需要扎实沉淀与后续行动来托底，别让精彩的开头停留在口头畅想。',
    },
    learningStyle: {
      en: 'Live pitches, collaborative brainstorming, podcast/media production, and discussion-driven seminars.',
      zh: '演讲路演、头脑风暴、播客/内容共创以及高频互动研讨最匹配你的学习节奏。',
    },
    idealEnvironment: {
      en: 'Media labs, public speaking arenas, creative strategy teams, and cultural forums.',
      zh: '新媒体实验室、演说与辩论舞台、创意策略团队以及思想活跃的公共论坛。',
    },
  },

  'D-C-P-I': {
    code: 'D-C-P-I',
    family: 'creators',
    name: { en: 'Independent Creator', zh: '自由创造者' },
    tagline: {
      en: 'Unconstrained, hands-on maker driven by personal vision and original creative output.',
      zh: '不受常规拘束的独立创作者，习惯直接用鲜活作品表达自我。',
    },
    portrait: {
      en: 'Formulas feel cramped to you; you learn by experimenting directly with tools, media, and form until something unmistakably yours takes shape. Driven by inner conviction rather than trends, your portfolio speaks louder than credentials.',
      zh: '既定模板对你而言往往过于狭窄，你更享受直接上手工具与媒介，在自由探索中做出带有强烈个人印记的作品。驱动你的是内在表达欲，作品集永远是你最好的名片。',
    },
    strengths: [
      { en: 'Unfiltered creative autonomy', zh: '不受条框束缚的原创突破力' },
      { en: 'Self-taught multi-tool fluency', zh: '为实现创意而快速自学各类工具' },
      { en: 'Portfolio-first creative drive', zh: '以作品为本的持续创造与交付动力' },
      { en: 'Distinctive personal signature', zh: '极具辨识度的个人风格与表达' },
    ],
    watchOut: {
      en: 'Selective collaboration and candid critique can reveal blind spots without compromising your creative independence.',
      zh: '保持独立性的同时，适当接纳信任同行的真诚反馈，往往能帮你看见自己忽略的盲区。',
    },
    learningStyle: {
      en: 'Open-ended studio projects, self-directed tool experimentation, and portfolio-centered exploration.',
      zh: '开放式独立创作项目、探索式工具实验与作品驱动型学习最契合你的天性。',
    },
    idealEnvironment: {
      en: 'Art and digital media studios, indie game/film collectives, and flexible portfolio-based programs.',
      zh: '数字媒体与艺术工作室、独立游戏/影像团队及重视作品集的自由培养环境。',
    },
  },

  'D-C-P-E': {
    code: 'D-C-P-E',
    family: 'creators',
    name: { en: 'Culture Trendsetter', zh: '趋势引领者' },
    tagline: {
      en: 'Dynamic, socially attuned creator who spots cultural currents early and rallies people around them.',
      zh: '敏锐捕捉时代风向并善于聚拢人气的社交型创意引领者。',
    },
    portrait: {
      en: 'You read emerging culture in real time and turn fleeting cultural signals into vibrant experiences, brands, or movements. Energized by audiences, teams, and fast experimentation, you thrive where creativity meets live community energy.',
      zh: '你能实时读懂正在发生的文化脉搏，并迅速把流动的趋势信号转化为富有魅力的项目、内容或社群事件。人群反馈、团队共创与快速实验，总能让你迸发出最鲜活的创造力。',
    },
    strengths: [
      { en: 'Sharp cultural radar', zh: '对流行风向与新生事物极度敏感' },
      { en: 'Community-building magnetism', zh: '很强的社群聚合力与创意号召力' },
      { en: 'Fast creative execution', zh: '从创意捕捉到活动/内容落地的敏捷力' },
      { en: 'Cross-team creative leadership', zh: '善于带动多元背景团队共同创造' },
    ],
    watchOut: {
      en: 'Invest regularly in timeless foundations and deep craft so your influence endures beyond the current trend cycle.',
      zh: '追逐前沿脉搏的同时，持续沉淀经典审美与深度思考，才能在趋势更迭中建立长期壁垒。',
    },
    learningStyle: {
      en: 'Live campaigns, creative studio teams, experiential events, and real-time audience iteration.',
      zh: '真实传播策划、跨界创意团队、活动运营与即时受众反馈闭环是最适合你的学习场域。',
    },
    idealEnvironment: {
      en: 'Creative agencies, cultural startups, media studios, and fast-moving collaborative ventures.',
      zh: '创意工作室、文化创新团队、品牌与新媒体孵化平台及高互动性的共创社区。',
    },
  },
};

export const SAAT_CODE_LIST = Object.keys(SAAT_TYPES) as SAATCode[];

// ---- Assessment Question & Likert Scale ----

export interface Question {
  id: number;
  statement: LocalizedText;
  /** 1..4 corresponding to Learning Pace, Cognitive Channel, Knowledge Orientation, Motivation Source */
  dimension: 1 | 2 | 3 | 4;
  /** 'left' = agreement pushes toward left pole (S/R/T/I), 'right' = pushes toward right pole (D/C/P/E) */
  direction: 'left' | 'right';
}

export type LikertValue = 1 | 2 | 3 | 4 | 5;

export const LIKERT_OPTIONS: readonly {
  value: LikertValue;
  label: LocalizedText;
  shortLabel: LocalizedText;
}[] = [
  {
    value: 1,
    label: { en: 'Strongly Disagree', zh: '完全不同意' },
    shortLabel: { en: 'Disagree', zh: '不同意' },
  },
  {
    value: 2,
    label: { en: 'Somewhat Disagree', zh: '比较不同意' },
    shortLabel: { en: 'Slightly No', zh: '偏不同意' },
  },
  {
    value: 3,
    label: { en: 'Neutral', zh: '中立' },
    shortLabel: { en: 'Neutral', zh: '中立' },
  },
  {
    value: 4,
    label: { en: 'Somewhat Agree', zh: '比较同意' },
    shortLabel: { en: 'Slightly Yes', zh: '偏同意' },
  },
  {
    value: 5,
    label: { en: 'Strongly Agree', zh: '完全同意' },
    shortLabel: { en: 'Agree', zh: '同意' },
  },
] as const;

// ---- Global Academic Recommendations ----

export interface AcademicTrackRec {
  title: LocalizedText;
  courses: LocalizedText;
  match: number;
  reason: LocalizedText;
}

export interface MajorRecommendation {
  name: LocalizedText;
  category: LocalizedText;
  match: number;
  reason: LocalizedText;
}

export interface CareerHorizon {
  title: LocalizedText;
  sector: LocalizedText;
  roles: LocalizedText[];
  reason: LocalizedText;
}
