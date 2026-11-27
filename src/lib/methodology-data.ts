import type { LocalizedText } from './i18n/types';

export interface MethodologyFaqItem {
  id: string;
  q: LocalizedText;
  a: LocalizedText;
}

export interface ConfidenceBandInfo {
  id: 'balanced' | 'moderate' | 'strong';
  rangeLabel: LocalizedText;
  deltaLabel: string;
  title: LocalizedText;
  description: LocalizedText;
  accentHex: string;
  softBgHex: string;
  borderHex: string;
}

export const METHODOLOGY_COPY = {
  eyebrow: {
    en: 'PSYCHOMETRIC ARCHITECTURE · SAAT MODEL',
    zh: '测评方法论 · SAAT 四维学格模型',
  },
  title: {
    en: 'How SAAT Maps Academic Temperament',
    zh: 'SAAT 如何科学描摹你的四维学格',
  },
  subtitle: {
    en: 'A transparent breakdown of our four bipolar cognitive axes, 60-item balanced Likert scoring engine, confidence-band interpretation, and non-clinical boundaries.',
    zh: '公开透明地说明 SAAT 的四维连续光谱结构、60 题双向平衡 Likert 计分逻辑、倾向强度区间与非临床使用边界。',
  },
  ctaStart: {
    en: 'Take 60-Item Assessment',
    zh: '开始 60 题测评',
  },
  ctaAtlas: {
    en: 'Browse 16 Archetypes',
    zh: '浏览 16 种学格',
  },
  sections: {
    architecture: {
      eyebrow: { en: '01 · BIPOLAR SPECTRUM MODEL', zh: '01 · 四维双向连续谱模型' },
      title: {
        en: 'Four Orthogonal Axes, Not Rigid Boxes',
        zh: '四条独立连续光谱，而非非黑即白的标签',
      },
      lead: {
        en: 'SAAT draws from trait-continuum psychometrics rather than fixed personality typing. Every learner sits somewhere along four independent bipolar continuums—15 dedicated statements per axis—yielding 2 × 2 × 2 × 2 = 16 academic archetypes grouped into four intellectual families by Thinking (R/C) and Knowledge (T/P).',
        zh: 'SAAT 借鉴特质连续体（Trait-Continuum）心理测量思路，而非把人装进僵化盒子。每位学习者都在四条相互独立的双极连续谱上拥有真实位置——每条轴线由 15 道题目交叉测量，组合出 2 × 2 × 2 × 2 = 16 种学格，并按「思维通道 (R/C)」与「知识偏好 (T/P)」归入四大学格家族。',
      },
      axisCount: { en: '15 items / axis', zh: '15 题 / 维度' },
    },
    scoring: {
      eyebrow: { en: '02 · BALANCED LIKERT SCORING', zh: '02 · 双向平衡计分引擎' },
      title: {
        en: '60-Item Scoring & Confidence-Band Placement',
        zh: '60 道量表计分公式与倾向强度分区',
      },
      lead: {
        en: 'To counter acquiescence ("yes-saying") bias, each 15-item dimension alternates left-pole and right-pole statements. Your 1–5 responses are normalized, polarity-aligned, averaged to a 0.00–1.00 continuum, and mapped to an 8-pole radar signature.',
        zh: '为抵消「默认同意偏差」，每个维度的 15 道题均交替设计左极与右极反向陈述。系统将你的 1–5 级作答归一化、反向校准后求均值（0.00–1.00），既决定四字母代号，也精确呈现八极雷达张力。',
      },
      steps: [
        {
          step: '01',
          title: { en: 'Normalize 5-Point Scale', zh: '五级量表线性归一化' },
          formula: 'raw = (answer − 1) / 4  ∈ [0.00, 1.00]',
          detail: {
            en: 'Strongly Disagree (1) maps to 0.00, Neutral (3) to 0.50, and Strongly Agree (5) to 1.00.',
            zh: '完全不同意 (1) 对应 0.00，中立 (3) 对应 0.50，完全同意 (5) 对应 1.00。',
          },
        },
        {
          step: '02',
          title: { en: 'Balance Left & Right Polarity', zh: '左右极性双向反转校准' },
          formula: "score = (direction === 'right') ? raw : 1 − raw",
          detail: {
            en: 'Agreement with a left-pole statement (S/R/T/I) pulls the axis toward 0.00; right-pole agreement (D/C/P/E) pushes toward 1.00.',
            zh: '认同左极陈述（S/R/T/I）拉向 0.00 端；认同右极陈述（D/C/P/E）推向 1.00 端，避免单向题干诱导。',
          },
        },
        {
          step: '03',
          title: { en: 'Axis Mean & Threshold', zh: '维度均值与 0.50 中线定型' },
          formula: 'axis ≤ 0.50 → Left (S/R/T/I)  |  axis > 0.50 → Right (D/C/P/E)',
          detail: {
            en: 'All 15 items per axis are averaged and rounded to 0.01 precision. Opposing poles sit 180° apart on the radar with a 12% inner floor so low poles stay legible.',
            zh: '每个维度 15 题取均值并保留两位小数；八极雷达图将对立两极置于 180° 两端，并保留 12% 中心底盘使双端形态清晰可见。',
          },
        },
      ],
      bandsTitle: {
        en: 'How Confidence Bands Interpret Distance from 50%',
        zh: '如何解读偏离 50% 中线的三个倾向强度区间',
      },
    },
    disclaimer: {
      eyebrow: { en: '03 · TRANSPARENT SCOPE & ETHICS', zh: '03 · 非临床边界与使用声明' },
      title: {
        en: 'Non-Clinical, Non-Diagnostic Scope',
        zh: '非临床诊断与非能力评级声明',
      },
      body: {
        en: 'SAAT is an open-source educational reflection and study-strategy instrument—not a clinical psychological evaluation, psychiatric screen, neurodevelopmental diagnosis, or measure of intellectual ceiling. Your 4-letter profile captures current habitual preferences across pace, reasoning style, knowledge focus, and motivation—habits that naturally evolve across coursework, mentorship, and life stages. Always pair your profile with real-world experimentation and qualified academic advising.',
        zh: 'SAAT 是一套面向自我觉察与学习策略设计的开源教育辅助工具，绝非临床心理诊断、精神医学筛查或智力水平评级测试。你的四字母学格反映的是当前阶段在节奏、思维、知识关注与动力来源上的偏好习惯——这些倾向会随着学业训练、导师启发与成长阶段而变化。请将测评结果作为自我对话与选课/选方向的参考坐标，而非贴给自己的永久标签。',
      },
      isPointsTitle: { en: 'What SAAT Is Built For', zh: 'SAAT 适合用来做什么' },
      isPoints: [
        {
          en: 'Diagnosing why certain study routines feel effortless while others drain energy',
          zh: '理解为何某些学习方法让你如鱼得水、而另一些方法事倍功半',
        },
        {
          en: 'Comparing Pre-University tracks, University majors, and Career horizons',
          zh: '对照高中选科组合、大学专业方向与中长期职业探索视野',
        },
        {
          en: 'Facilitating constructive conversations between students, parents, and mentors',
          zh: '为学生、导师与家长之间提供理性客观的沟通语言',
        },
      ],
      notPointsTitle: { en: 'What SAAT Does Not Claim', zh: 'SAAT 明确不做以下判断' },
      notPoints: [
        {
          en: 'Does not measure IQ, aptitude ceiling, or predict standardized exam scores',
          zh: '不衡量智商高低、能力上限，也不预测具体考试分数',
        },
        {
          en: 'Not a medical, ADHD/neurodivergent, or clinical mental-health assessment',
          zh: '不构成任何医学、神经多样性或临床心理健康诊断依据',
        },
        {
          en: 'Does not restrict you from succeeding in any discipline—all 16 types thrive everywhere',
          zh: '不限制你选择任何学科——任何学格都能在不同领域走出卓越路径',
        },
      ],
    },
    faq: {
      eyebrow: { en: '04 · FREQUENTLY ASKED QUESTIONS', zh: '04 · 常见问题解答 (FAQ)' },
      title: {
        en: 'Methodology & Assessment FAQ',
        zh: '关于测评原理与隐私的 8 个常见疑问',
      },
    },
  },
} as const;

export const CONFIDENCE_BANDS: ConfidenceBandInfo[] = [
  {
    id: 'balanced',
    rangeLabel: { en: '50% – 57% Dominant', zh: '主导端 50% – 57%' },
    deltaLabel: '|score − 0.50| < 0.08',
    title: {
      en: 'Balanced / Cross-Pole Adaptability',
      zh: '均衡弹性区间（双端自如切换）',
    },
    description: {
      en: 'Scores within 8 percentage points of the 50% center signal high versatility. The assigned letter reflects a slight lean, while your report playbook intentionally blends strategies from both poles.',
      zh: '距 50% 中点偏离不足 8 个百分点时，说明你在该维度具备很高的适应弹性。字母仅代表轻微倾向，专属策略会主动融合左右两端的优势做法。',
    },
    accentHex: '#26547C',
    softBgHex: '#EEF3F8',
    borderHex: '#C8D7E6',
  },
  {
    id: 'moderate',
    rangeLabel: { en: '58% – 71% Dominant', zh: '主导端 58% – 71%' },
    deltaLabel: '0.08 ≤ |score − 0.50| < 0.22',
    title: {
      en: 'Moderate Habitual Preference',
      zh: '温和稳定倾向（清晰惯性 + 可调弹性）',
    },
    description: {
      en: 'You exhibit a dependable default rhythm along this pole while keeping enough secondary flexibility to stretch into the opposite mode when projects require it.',
      zh: '你在此方向上已形成稳定的默认学习惯性，但在项目或课程需要时，依然保留着借用对侧策略的灵活空间。',
    },
    accentHex: '#2D6A4F',
    softBgHex: '#EDF5F0',
    borderHex: '#C2DEC9',
  },
  {
    id: 'strong',
    rangeLabel: { en: '72% – 100% Dominant', zh: '主导端 72% – 100%' },
    deltaLabel: '|score − 0.50| ≥ 0.22',
    title: {
      en: 'Pronounced Cognitive Signature',
      zh: '显著学格特征（强主导驱动力）',
    },
    description: {
      en: 'A clear separation from equilibrium indicates this pole strongly shapes how you focus, encode concepts, and sustain effort—structuring study routines with this grain pays immediate dividends.',
      zh: '较大幅度偏离中线意味着该极性深刻影响你的专注机制、信息加工与精力续航。顺应这一天性编排学习环境与计划，往往事半功倍。',
    },
    accentHex: '#B85636',
    softBgHex: '#FAF0EC',
    borderHex: '#E8C9BE',
  },
];

export const METHODOLOGY_FAQS: MethodologyFaqItem[] = [
  {
    id: 'what-is-saat',
    q: {
      en: 'What does SAAT stand for and what does it measure?',
      zh: 'SAAT 代表什么？它主要测量学习的哪些方面？',
    },
    a: {
      en: 'SAAT stands for Student Academic Aptitude Type. It measures four practical dimensions of academic temperament: Learning Pace (Steady S vs. Dynamic D), Cognitive Channel (Rational R vs. Creative C), Knowledge Orientation (Theoretical T vs. Practical P), and Motivation Source (Internal I vs. External E), yielding 16 distinct archetypes.',
      zh: 'SAAT 全称为 Student Academic Aptitude Type（学生学业倾向类型系统）。它从学习节奏（稳步 S / 灵动 D）、思维通道（理性 R / 创造 C）、知识偏好（理论 T / 实践 P）与动力来源（内驱 I / 外驱 E）四个维度描摹学习者的真实偏好，组合出 16 种学格档案。',
    },
  },
  {
    id: 'vs-mbti-iq',
    q: {
      en: 'How is SAAT different from MBTI or an IQ test?',
      zh: 'SAAT 与 MBTI 性格测试或智商 (IQ) 测试有什么区别？',
    },
    a: {
      en: 'Unlike general personality inventories (such as MBTI) or intelligence tests, SAAT focuses specifically on how you organize coursework, process new concepts, balance theory with hands-on building, and stay motivated over demanding academic semesters. Every archetype is equally capable—there are no "better" or "smarter" codes.',
      zh: '不同于泛社交性格测试（如 MBTI）或智力评级测试，SAAT 聚焦于具体的学习与科研场景：你如何推进任务、加工信息、平衡原理与实操，以及在高难度学期中靠什么持续蓄力。16 种学格没有高低优劣之分，只是不同的心智节律。',
    },
  },
  {
    id: 'scoring-math',
    q: {
      en: 'How does the 60-item scoring algorithm calculate my 4-letter code?',
      zh: '60 道量表题是如何计算得出 4 字母学格代号的？',
    },
    a: {
      en: 'Each of the four axes has 15 5-point Likert statements alternating between left-pole and right-pole phrasing. Each answer maps to 0.00–1.00, reverses for left-pole items, and averages per axis. Scores at or below 0.50 map to the left pole (S, R, T, I) and scores above 0.50 map to the right pole (D, C, P, E), while your exact percentages populate the 8-pole radar chart and spectrum bars.',
      zh: '四大维度各包含 15 道五级 Likert 量表题，并且正反极性交替分布以消除答题惯性。作答结果经 0.00–1.00 归一化与反向题校准后求平均值：≤ 0.50 归入左极（S/R/T/I），> 0.50 归入右极（D/C/P/E），同时保留精确百分比用于绘制八极雷达图与连续光谱条。',
    },
  },
  {
    id: 'balanced-scores',
    q: {
      en: 'What if one or more of my axis scores land near 50% ("Balanced")?',
      zh: '如果我在某个维度上的得分接近 50%（「均衡」区间），该怎么解读？',
    },
    a: {
      en: 'Landing within 8 percentage points of 50% (roughly 50%–57% on the dominant side) means you operate flexibly across both ends of that axis. Treat the letter as a light tiebreaker, read both adjacent archetypes using the result-page flipper, and use the hybrid strategies highlighted in your Learning Playbook.',
      zh: '当某个维度落在距中点 8% 以内（即主导端 50%–57%）时，说明你在该维度具备很强的双端切换能力。此时 4 字母仅作轻微倾向参考，建议结合结果页底部的「相邻学格」对比阅读，并采用报告为你生成的双通道融合策略。',
    },
  },
  {
    id: 'change-over-time',
    q: {
      en: 'Can my SAAT archetype shift between high school, university, and career?',
      zh: '我的 SAAT 学格会在高中、大学或职场阶段发生变化吗？',
    },
    a: {
      en: 'Yes. While foundational cognitive preferences often remain recognizable, changing coursework demands, research mentorship, or career pivots can shift how you pace projects or balance theory and practice. That is why SAAT lets you select your learner lens (Pre-University, University, or Lifelong) and retake the assessment anytime.',
      zh: '会的。核心思维底色通常较为稳定，但从高中应试走向大学独立研究、或跨入职场项目攻坚时，你的时间节奏与理论/实操比重往往会主动进化。因此 SAAT 支持按高中预科、大学本硕或终身进阶切换视角，也欢迎随时重测对比。',
    },
  },
  {
    id: 'clinical-disclaimer',
    q: {
      en: 'Is SAAT a clinical, psychological, or diagnostic assessment?',
      zh: 'SAAT 属于临床心理测评或专业诊断工具吗？',
    },
    a: {
      en: 'No. SAAT is strictly a non-clinical educational self-reflection framework. It does not diagnose learning differences, ADHD, anxiety, or mental health conditions, and it should not be used as a high-stakes admissions gate or clinical evaluation.',
      zh: '不是。SAAT 明确界定为非临床的教育自省工具，不具备任何心理疾病、注意力缺陷或神经发育差异的诊断效力，也不应用于刚性筛选或医疗决策。',
    },
  },
  {
    id: 'privacy-storage',
    q: {
      en: 'Where are my assessment answers stored? Is any personal data collected?',
      zh: '我的答题记录保存在哪里？网站会收集或上传个人隐私数据吗？',
    },
    a: {
      en: 'All 60-item scoring runs locally in your browser with zero account sign-up and zero server-side response storage. In-progress answers are saved only in your browser localStorage so you can resume if interrupted, and your final report is encoded transparently in the shareable result URL query parameters.',
      zh: '所有 60 题计分均在你的浏览器本地完成，无需注册账号，服务器不会存储你的作答记录。未完成的草稿仅保存在本地浏览器 localStorage 中以便续答，而最终报告的分值直接以透明 URL 参数呈现，方便你自主保存或分享。',
    },
  },
  {
    id: 'free-open-source',
    q: {
      en: 'Why is the complete SAAT report free with no paywall?',
      zh: '为什么 SAAT 完整深度报告与学格卡片全部免费且开源？',
    },
    a: {
      en: 'SAAT is maintained as an open-source MIT project dedicated to helping students, educators, and self-learners worldwide understand how they learn best—from eight-pole radar profiles and tailored study playbooks to A4 PDF dossiers and downloadable PNG archetype cards.',
      zh: 'SAAT 作为开源 MIT 项目运营，旨在让全球学生、教育者与终身学习者都能零门槛看懂自己的心智节律——完整八极雷达图、四维解读、学习策略、学科与专业视野、A4 打印排版以及高清学格卡片下载均永久免费开放。',
    },
  },
];
