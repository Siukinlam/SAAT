import type { LocalizedText } from './types';

export const UI_COPY = {
  brand: {
    title: { en: 'SAAT', zh: 'SAAT 学格' },
    subtitle: {
      en: 'Student Academic Aptitude Type',
      zh: '学业倾向类型系统',
    },
  },
  nav: {
    methodology: { en: 'Methodology', zh: '四维模型' },
    archetypes: { en: '16 Archetypes', zh: '16种学格' },
    assessment: { en: 'Assessment', zh: '开始测评' },
    startCta: { en: 'Take the Test', zh: '开始免费测评' },
  },
  hero: {
    eyebrow: {
      en: 'PSYCHOMETRIC INVENTORY · 60 ITEMS · FREE FULL REPORT',
      zh: '学业心理测验 · 60道量表题 · 完整报告免费开放',
    },
    headlinePrefix: {
      en: 'Discover how your mind',
      zh: '发现你的',
    },
    headlineHighlight: {
      en: 'actually learns.',
      zh: '学格图谱',
    },
    subheadline: {
      en: 'Map your academic aptitude across four cognitive axes—Pace, Thinking, Knowledge, and Drive—to uncover your 4-letter archetype, ideal study rituals, and academic direction.',
      zh: '基于学习节奏、思维通道、知识偏好与动力来源四个维度，定位你的专属4字母学格代号，获取个性化的学科路径、专业方向与学习方法报告。',
    },
    primaryCta: {
      en: 'Start 60-Item Assessment',
      zh: '开始 60 题测评',
    },
    secondaryCta: {
      en: 'Explore All 16 Archetypes',
      zh: '浏览 16 种学格图鉴',
    },
    metaFact1: { en: '60 Likert Statements', zh: '60 道五级量表题' },
    metaFact2: { en: '~5–6 Minutes', zh: '约 5–6 分钟' },
    metaFact3: { en: 'Complete Report Free', zh: '深度报告全免费' },
    specimenLabel: {
      en: 'INTERACTIVE SPECIMEN',
      zh: '交互式学格标本',
    },
    specimenHint: {
      en: 'Flip any axis to preview all 16 archetypes',
      zh: '点击切换四维极性，实时预览全部16种学格',
    },
    specimenOpen: {
      en: 'Open Dossier',
      zh: '查看完整档案',
    },
  },
  dimensions: {
    eyebrow: { en: 'THE FOUR AXES', zh: '四维学格模型' },
    title: {
      en: 'Four lenses on academic temperament',
      zh: '四个维度，描摹真实的学习习惯与心智倾向',
    },
    subtitle: {
      en: 'Adapted from trait-continuum psychometrics, SAAT avoids rigid boxes—measuring where you sit along four independent spectrums.',
      zh: '不同于非黑即白的标签分类，SAAT 在四条独立连续谱上测量你的真实倾向强度，15 题交叉校准每条轴线。',
    },
    poleLeftTag: { en: 'Left Pole', zh: '左端倾向' },
    poleRightTag: { en: 'Right Pole', zh: '右端倾向' },
  },
  showcase: {
    eyebrow: { en: 'ARCHETYPE ATLAS', zh: '十六学格图鉴' },
    title: {
      en: 'All 16 Academic Archetypes',
      zh: '16 种学格，你是哪一种？',
    },
    subtitle: {
      en: 'Grouped into four intellectual families by Thinking (R/C) and Knowledge (T/P). Select any card to read its full profile.',
      zh: '依据「思维通道 (R/C)」与「知识偏好 (T/P)」划分为四大学格家族。点击任意卡片即可阅读完整解读。',
    },
    allFilter: { en: 'All 16', zh: '全部 16 种' },
    exploreAtlasBtn: {
      en: 'Open Interactive Filter Atlas',
      zh: '进入高级筛选图鉴',
    },
  },
  howItWorks: {
    eyebrow: { en: 'HOW IT WORKS', zh: '测评流程' },
    title: {
      en: 'Five minutes to a clear academic compass',
      zh: '5–6 分钟，四步生成你的学业指南',
    },
    steps: [
      {
        num: '01',
        title: { en: 'Reflect on 60 Statements', zh: '完成 60 道陈述量表' },
        desc: {
          en: 'Rate 60 balanced 5-point Likert items across 4 cognitive dimensions (~5–6 min).',
          zh: '使用 5 级 Likert 量表作答 60 道四维交叉陈述题，支持键盘快捷键，约需 5–6 分钟。',
        },
      },
      {
        num: '02',
        title: { en: 'Calibrate Your 4-Axis Spectrum', zh: '校准四维倾向光谱' },
        desc: {
          en: 'Balanced left-right scoring computes both your 4-letter code and exact pole intensities.',
          zh: '双向平衡计分引擎精准算出你的 4 字母学格代号与各维度倾向百分位。',
        },
      },
      {
        num: '03',
        title: { en: 'Read Your Complete Free Dossier', zh: '免费阅读完整深度报告' },
        desc: {
          en: 'Explore your 8-pole radar chart, learning playbook, academic tracks, university majors, and career horizons—no paywall.',
          zh: '免费解锁八极雷达图、四维深度解析、学习策略、学科与大学专业匹配及职业视野，全程无付费墙。',
        },
      },
      {
        num: '04',
        title: { en: 'Export PDF & Compare Notes', zh: '导出 PDF 并分享对照' },
        desc: {
          en: 'Print a crisp A4 dossier or share your profile link with mentors, peers, and family.',
          zh: '一键排版导出精美 A4 PDF 报告，或复制链接与导师、同学及家人探讨交流。',
        },
      },
    ],
  },
  closingCta: {
    eyebrow: { en: 'READY TO BEGIN?', zh: '准备好了吗？' },
    title: {
      en: 'Find the study rhythm and direction built for your mind.',
      zh: '找到真正契合你心智节律的学习方式与学业方向。',
    },
    subtitle: {
      en: '60 statements · ~5–6 minutes · Instant, complimentary full report',
      zh: '60 道量表题 · 约 5–6 分钟 · 完整深度报告永久免费',
    },
    button: { en: 'Begin the Assessment', zh: '立即开始测评' },
  },
  atlas: {
    eyebrow: { en: 'COMPLETE TAXONOMY', zh: '完整学格目录' },
    title: { en: 'The 16-Archetype Atlas', zh: '16 种学格探索图鉴' },
    subtitle: {
      en: 'Filter by intellectual family or toggle individual dimension poles to compare how different combinations think, study, and thrive.',
      zh: '按四大家族或任意单维极性筛选，直观对比不同学格在思考习惯、学习方法与学科偏好上的差异。',
    },
    showingPrefix: { en: 'Showing', zh: '当前展示' },
    showingSuffix: { en: 'archetypes', zh: '种学格' },
    resetFilters: { en: 'Reset filters', zh: '重置筛选' },
    anyPole: { en: 'Any', zh: '不限' },
  },
  test: {
    eyebrow: { en: 'SAAT INVENTORY · 60 ITEMS', zh: 'SAAT 学格测评 · 60 题' },
    stagePrompt: {
      en: 'Your current academic lens (tailors recommendations in your report):',
      zh: '选择你当前的学习阶段（用于定制结果页中的学科与路径推荐）：',
    },
    stages: {
      'pre-uni': {
        label: { en: 'Pre-University / High School', zh: '高中 / 预科阶段' },
        hint: { en: 'Coursework & track focus', zh: '侧重学科组合与选课方向' },
      },
      university: {
        label: { en: 'University / College', zh: '大学 / 本硕阶段' },
        hint: { en: 'Majors & research focus', zh: '侧重专业匹配与学术深造' },
      },
      lifelong: {
        label: { en: 'Lifelong / Career Pivot', zh: '终身学习 / 职业进阶' },
        hint: { en: 'Skills & career horizons', zh: '侧重跨界成长与职业视野' },
      },
    },
    resumeTitle: {
      en: 'Resume your saved progress?',
      zh: '检测到未完成的测评进度',
    },
    resumeDesc: {
      en: 'You have answered {count} of 60 statements.',
      zh: '你已作答 {count} / 60 题，进度已自动保存在本地浏览器。',
    },
    resumeBtn: { en: 'Continue Assessment', zh: '继续作答' },
    restartBtn: { en: 'Start Fresh', zh: '重新开始' },
    backBtn: { en: 'Previous', zh: '上一题' },
    nextBtn: { en: 'Next', zh: '下一题' },
    minutesLeft: { en: '~{min} min left', zh: '约剩 {min} 分钟' },
    quarterLabel: { en: 'Section {n}/4', zh: '第 {n}/4 阶段' },
    keyboardHint: {
      en: 'Tip: Press keys 1–5 to answer, ← or Backspace to go back.',
      zh: '快捷操作：按数字键 1–5 快速作答，← 或退格键返回上一题。',
    },
    calculatingTitle: {
      en: 'Synthesizing your academic profile…',
      zh: '正在生成你的四维学格档案…',
    },
    calculatingSub: {
      en: 'Computing scores across all 60 responses.',
      zh: '正在综合校准 60 道题目的四维倾向分数。',
    },
  },
  result: {
    referenceBannerTitle: {
      en: 'Archetype Reference Profile',
      zh: '标准学格档案预览',
    },
    referenceBannerDesc: {
      en: 'You are viewing the canonical profile for {code} with illustrative dimension scores. Take the 60-question assessment to generate your personalized radar chart.',
      zh: '你当前浏览的是 {code} 的标准原型档案（雷达图为典型参考值）。完成 60 题测评即可获得属于你自己的真实得分图谱。',
    },
    referenceBannerCta: {
      en: 'Take 60-Question Test',
      zh: '测出我的真实分数',
    },
    personalBadge: {
      en: 'PERSONALIZED DOSSIER · 60 ITEMS',
      zh: '个人专属学格报告 · 60题完整校准',
    },
    shareBtn: { en: 'Share Profile', zh: '分享学格名片' },
    copiedToast: {
      en: 'Share summary & link copied to clipboard',
      zh: '分享文案与专属链接已复制',
    },
    saveCardBtn: { en: 'Save Archetype Card', zh: '保存学格卡片' },
    cardSavedToast: { en: 'Card PNG Downloaded', zh: '卡片图片已保存' },
    exportPdfBtn: { en: 'Export / Print PDF', zh: '导出 / 打印 PDF' },
    retakeBtn: { en: 'Retake Assessment', zh: '重新测评' },
    radarTitle: {
      en: 'Eight-Pole Cognitive Signature',
      zh: '八极学格雷达图谱',
    },
    radarSubtitle: {
      en: 'Opposing traits sit 180° apart so neither pole ever collapses.',
      zh: '每条维度的左右两极互呈 180° 分布，真实呈现各端倾向强度。',
    },
    barsTitle: {
      en: 'Four-Axis Spectrum Breakdown',
      zh: '四维连续光谱分析',
    },
    barsSubtitle: {
      en: 'Measured from center (50% equilibrium) outward toward your dominant pole.',
      zh: '以 50% 中点为基线向主导极性延伸，清晰展示倾向强弱。',
    },
    portraitTitle: { en: 'Archetype Portrait', zh: '学格画像' },
    strengthsTitle: { en: 'Core Strengths', zh: '核心优势' },
    watchOutTitle: { en: 'Constructive Growth Edge', zh: '盲点提醒与成长建议' },
    environmentTitle: { en: 'Ideal Learning Environment', zh: '最佳学习环境' },
    deepDiveTitle: { en: 'Four-Axis Interpretation', zh: '四维度深度解读' },
    playbookTitle: { en: 'Personalized Learning Playbook', zh: '专属学习策略与方法' },
    pathwaysTitle: {
      en: 'Academic Pathways & Horizons',
      zh: '学科路径、专业匹配与职业视野',
    },
    pathwaysSubtitle: {
      en: 'Switch across stages to inspect how your aptitude maps from foundational coursework to university majors and long-term careers.',
      zh: '自由切换三个学业与成长阶段，查看该学格在基础选课、大学专业与未来职业方向上的适配建议。',
    },
    tabTracks: { en: 'Pre-University Tracks', zh: '高中 / 预科选课方向' },
    tabMajors: { en: 'University Majors', zh: '大学专业推荐' },
    tabCareers: { en: 'Career Horizons', zh: '未来职业视野' },
    strongMatch: { en: 'Top Fit', zh: '高契合' },
    mentorTitle: {
      en: 'A Note for Mentors, Educators & Parents',
      zh: '致导师、教师与家长的一段话',
    },
    adjacentTitle: {
      en: 'Explore Adjacent Archetypes',
      zh: '探索相邻学格',
    },
    adjacentSubtitle: {
      en: 'See how flipping a single dimension shifts learning temperament.',
      zh: '仅变化其中任意一个维度时，学格特质会产生怎样的微妙迁移。',
    },
    allTypesBtn: { en: 'View All 16 Archetypes', zh: '查看全部 16 种学格' },
  },
  footer: {
    blurb: {
      en: 'An open-source, four-dimensional academic temperament framework helping students and lifelong learners align how they study with what they pursue.',
      zh: '一套开源的四维学业倾向框架，帮助学生与终身学习者看清自己的思维节律，找到匹配的学习方式与方向。',
    },
    exploreTitle: { en: 'Explore', zh: '导航' },
    notesTitle: { en: 'Editorial Note', zh: '说明' },
    disclaimer: {
      en: 'SAAT is designed for self-reflection and academic planning. Use your profile as a compass alongside curiosity, mentorship, and lived experience.',
      zh: 'SAAT 学格测评旨在提供自我觉察与学业规划参考，不构成绝对标签。最好的选择永远结合你的热爱、实践与真实境遇。',
    },
    copyright: {
      en: '© 2026 SAAT · saattype.com · Open-Source MIT License',
      zh: '© 2026 SAAT 学格 · saattype.com · 开源项目 MIT License',
    },
  },
} as const satisfies Record<string, unknown>;

export function formatTemplate(
  template: LocalizedText,
  locale: 'en' | 'zh',
  vars: Record<string, string | number>
): string {
  let out = template[locale];
  for (const [key, val] of Object.entries(vars)) {
    out = out.replace(`{${key}}`, String(val));
  }
  return out;
}
