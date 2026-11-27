// ============================================================
// SAAT Assessment Inventory — 60 Statements · 5-Point Likert Scale
// 15 statements per dimension (alternating left/right polarity),
// interleaved across the 4 cognitive axes for balanced pacing.
// ============================================================

import type { Question } from './types';

const RAW_QUESTIONS: Question[] = [
  // ===== Dimension 1: Learning Pace (S - Steady / D - Dynamic) — 15 items =====
  {
    id: 1,
    dimension: 1,
    direction: 'left',
    statement: {
      en: 'I like planning out my daily schedule in advance.',
      zh: '我喜欢提前规划每一天的日程安排。',
    },
  },
  {
    id: 2,
    dimension: 1,
    direction: 'right',
    statement: {
      en: 'Plans rarely survive reality; I trust my ability to improvise in the moment.',
      zh: '计划赶不上变化，我更相信临场发挥。',
    },
  },
  {
    id: 3,
    dimension: 1,
    direction: 'left',
    statement: {
      en: 'Once I start a task, I stick to moving forward step by step.',
      zh: '一旦开始一件事，我会坚持按部就班地推进。',
    },
  },
  {
    id: 4,
    dimension: 1,
    direction: 'right',
    statement: {
      en: 'I often juggle several threads at once, jumping between tasks.',
      zh: '我经常同时进行好几件事，在不同任务间跳来跳去。',
    },
  },
  {
    id: 5,
    dimension: 1,
    direction: 'left',
    statement: {
      en: 'A steady routine and a dedicated study space make me most effective.',
      zh: '稳定的作息和固定的学习环境让我效率最高。',
    },
  },
  {
    id: 6,
    dimension: 1,
    direction: 'right',
    statement: {
      en: 'The urgency of an approaching deadline actually sharpens my focus.',
      zh: '截止日期临近时的紧迫感反而让我更专注。',
    },
  },
  {
    id: 7,
    dimension: 1,
    direction: 'left',
    statement: {
      en: 'Before making an important decision, I take ample time to gather information.',
      zh: '做重要决定前，我需要充分的时间收集信息。',
    },
  },
  {
    id: 8,
    dimension: 1,
    direction: 'right',
    statement: {
      en: 'I frequently change my mind at the last minute and follow what feels right.',
      zh: '我经常在最后一刻改变主意，跟着当下的感觉走。',
    },
  },
  {
    id: 9,
    dimension: 1,
    direction: 'left',
    statement: {
      en: 'I enjoy breaking large ambitions down into small milestones and checking them off.',
      zh: '我喜欢把大目标拆解成小步骤，一步步完成。',
    },
  },
  {
    id: 10,
    dimension: 1,
    direction: 'right',
    statement: {
      en: 'Doing the exact same thing repeatedly quickly leaves me bored.',
      zh: '重复做同样的事情会让我感到厌倦。',
    },
  },
  {
    id: 11,
    dimension: 1,
    direction: 'left',
    statement: {
      en: 'I am rarely late; I usually prefer to arrive ahead of time.',
      zh: '我很少迟到，通常都会提前到达。',
    },
  },
  {
    id: 12,
    dimension: 1,
    direction: 'right',
    statement: {
      en: 'My desk or room looks cluttered to others, yet I always know where things are.',
      zh: '我的桌面或房间通常不是特别整洁，但我能找到需要的东西。',
    },
  },
  {
    id: 13,
    dimension: 1,
    direction: 'left',
    statement: {
      en: 'Once I build a productive habit, I maintain it consistently over the long haul.',
      zh: '养成一个新习惯后，我会长期坚持下去。',
    },
  },
  {
    id: 14,
    dimension: 1,
    direction: 'right',
    statement: {
      en: 'When inspiration hits, I will drop what I am doing to chase the new idea.',
      zh: '灵感来了我会立刻放下手头的事去追逐新想法。',
    },
  },
  {
    id: 15,
    dimension: 1,
    direction: 'left',
    statement: {
      en: 'Rather than multitasking, I do my best work focusing deeply on one thing at a time.',
      zh: '比起多任务并行，我更擅长一次专注做好一件事。',
    },
  },

  // ===== Dimension 2: Cognitive Channel (R - Rational / C - Creative) — 15 items =====
  {
    id: 16,
    dimension: 2,
    direction: 'left',
    statement: {
      en: 'When facing a complex problem, I map out every possible logical chain first.',
      zh: '面对复杂问题时，我倾向于列出所有可能的逻辑链条。',
    },
  },
  {
    id: 17,
    dimension: 2,
    direction: 'right',
    statement: {
      en: 'I frequently rely on gut intuition to make calls—and it is usually right.',
      zh: '我经常依靠直觉做判断，而且通常是对的。',
    },
  },
  {
    id: 18,
    dimension: 2,
    direction: 'left',
    statement: {
      en: 'Hard data persuades me far more than a compelling anecdote.',
      zh: '数据比故事更能说服我。',
    },
  },
  {
    id: 19,
    dimension: 2,
    direction: 'right',
    statement: {
      en: 'A vivid metaphor helps me grasp an idea better than a table of statistics.',
      zh: '一个好的比喻比一组数据更能让我理解问题。',
    },
  },
  {
    id: 20,
    dimension: 2,
    direction: 'left',
    statement: {
      en: 'I immediately notice logical gaps or contradictions when people speak or write.',
      zh: '我很快能察觉别人说话或写作中的逻辑漏洞。',
    },
  },
  {
    id: 21,
    dimension: 2,
    direction: 'right',
    statement: {
      en: 'I often think in vivid mental scenes and imagery rather than words or numbers.',
      zh: '我经常在脑海中产生画面或场景，而不是文字或数字。',
    },
  },
  {
    id: 22,
    dimension: 2,
    direction: 'left',
    statement: {
      en: 'When weighing choices, I write down pros and cons to analyze them objectively.',
      zh: '做选择时，我会列出优缺点清单进行理性分析。',
    },
  },
  {
    id: 23,
    dimension: 2,
    direction: 'right',
    statement: {
      en: 'Sometimes I cannot fully explain why a choice feels right—I just sense it.',
      zh: '有时候我自己也说不清为什么会做出某个决定，但我就是有直觉。',
    },
  },
  {
    id: 24,
    dimension: 2,
    direction: 'left',
    statement: {
      en: 'I gravitate toward games and puzzles that reward strategy and calculation.',
      zh: '我喜欢玩需要策略和逻辑推演的游戏。',
    },
  },
  {
    id: 25,
    dimension: 2,
    direction: 'right',
    statement: {
      en: 'A piece of music, a painting, or a single line of prose can deeply shift my mood.',
      zh: '我经常会因为一首歌、一幅画或一段文字而产生强烈的情绪共鸣。',
    },
  },
  {
    id: 26,
    dimension: 2,
    direction: 'left',
    statement: {
      en: 'In a debate, I focus on verifiable evidence rather than the emotions in the room.',
      zh: '在争论中，我更关注事实和证据，而非情绪波动。',
    },
  },
  {
    id: 27,
    dimension: 2,
    direction: 'right',
    statement: {
      en: 'Narrative storytelling sticks in my memory longer than a strictly bulleted lecture.',
      zh: '比起条理分明的罗列式讲解，故事性的叙述更容易让我记住内容。',
    },
  },
  {
    id: 28,
    dimension: 2,
    direction: 'left',
    statement: {
      en: 'I naturally categorize ideas and organize them into clean mental taxonomies.',
      zh: '我喜欢把事物分门别类，建立起清晰的思维框架。',
    },
  },
  {
    id: 29,
    dimension: 2,
    direction: 'right',
    statement: {
      en: 'My thoughts leap quickly across associations, so others sometimes struggle to follow.',
      zh: '我的想法经常跳跃，别人有时会跟不上我的联想路径。',
    },
  },
  {
    id: 30,
    dimension: 2,
    direction: 'left',
    statement: {
      en: 'I prefer judging work against objective criteria rather than personal taste.',
      zh: '我习惯用客观标准来评价事物，而非单纯依赖个人感受。',
    },
  },

  // ===== Dimension 3: Knowledge Orientation (T - Theoretical / P - Practical) — 15 items =====
  {
    id: 31,
    dimension: 3,
    direction: 'left',
    statement: {
      en: 'I cannot help digging into why a phenomenon works the way it does.',
      zh: '我总是忍不住去探究事物背后的原理和「为什么」。',
    },
  },
  {
    id: 32,
    dimension: 3,
    direction: 'right',
    statement: {
      en: 'Knowing how to apply something well matters more to me than proving why it works.',
      zh: '知道怎么用得顺手就够了，不一定非得深究底层推导。',
    },
  },
  {
    id: 33,
    dimension: 3,
    direction: 'left',
    statement: {
      en: 'I genuinely enjoy reading long-form essays that examine a concept in theoretical depth.',
      zh: '我喜欢阅读深入探讨某个主题的理论性文章。',
    },
  },
  {
    id: 34,
    dimension: 3,
    direction: 'right',
    statement: {
      en: 'Building or practicing something once teaches me more than reading ten chapters about it.',
      zh: '亲手做一遍比读十遍说明书记得更牢。',
    },
  },
  {
    id: 35,
    dimension: 3,
    direction: 'left',
    statement: {
      en: 'Uncovering the root principle behind a hard problem gives me a rush of satisfaction.',
      zh: '一个问题弄懂了底层逻辑，我会感到极大的满足。',
    },
  },
  {
    id: 36,
    dimension: 3,
    direction: 'right',
    statement: {
      en: 'When learning a new topic, I care most about what concrete problem it helps solve.',
      zh: '我更关注一个知识能帮我解决什么实际问题。',
    },
  },
  {
    id: 37,
    dimension: 3,
    direction: 'left',
    statement: {
      en: 'I stay curious about how complex systems work even when they have no immediate utility.',
      zh: '我对事物的运作机制充满好奇，哪怕它暂时和我没有直接关系。',
    },
  },
  {
    id: 38,
    dimension: 3,
    direction: 'right',
    statement: {
      en: 'I would rather jump straight into building than spend hours studying abstract theory.',
      zh: '与其花大把时间啃纯理论，我宁愿直接上手先做起来。',
    },
  },
  {
    id: 39,
    dimension: 3,
    direction: 'left',
    statement: {
      en: 'Exploring abstract concepts and philosophical debates genuinely energizes me.',
      zh: '抽象概念和理论层面的思辨讨论让我感到兴奋。',
    },
  },
  {
    id: 40,
    dimension: 3,
    direction: 'right',
    statement: {
      en: 'I excel at turning someone else’s broad vision into an executable action plan.',
      zh: '我擅长把抽象想法落地成具体可执行的方案。',
    },
  },
  {
    id: 41,
    dimension: 3,
    direction: 'left',
    statement: {
      en: 'I am drawn to foundational questions in mathematics, science, or philosophy.',
      zh: '我喜欢探索哲学、数学或基础科学中的深层命题。',
    },
  },
  {
    id: 42,
    dimension: 3,
    direction: 'right',
    statement: {
      en: 'I prefer learning where I can see tangible output and results quickly.',
      zh: '我更喜欢能较快看到实际成果的学习或工作。',
    },
  },
  {
    id: 43,
    dimension: 3,
    direction: 'left',
    statement: {
      en: 'Precisely defining terms and conceptual boundaries matters deeply to me.',
      zh: '对我来说，弄清楚一个概念的准确定义和边界非常重要。',
    },
  },
  {
    id: 44,
    dimension: 3,
    direction: 'right',
    statement: {
      en: 'I usually learn by trial and error rather than reading the entire manual first.',
      zh: '我倾向于通过直接尝试和迭代试错来学习，而不是先通读说明书。',
    },
  },
  {
    id: 45,
    dimension: 3,
    direction: 'left',
    statement: {
      en: 'Spending an entire afternoon unpacking a single theoretical puzzle feels like time well spent.',
      zh: '花一整个下午思考一个深层理论问题，对我来说是一种享受。',
    },
  },

  // ===== Dimension 4: Motivation Source (I - Internal / E - External) — 15 items =====
  {
    id: 46,
    dimension: 4,
    direction: 'left',
    statement: {
      en: 'Even if nobody else ever sees my work, I hold myself to doing it well.',
      zh: '即使没有人知道或监督，我也会尽力把事情做到最好。',
    },
  },
  {
    id: 47,
    dimension: 4,
    direction: 'right',
    statement: {
      en: 'Visible rankings, leaderboards, or honors push me to perform at a higher level.',
      zh: '公开的排名、奖学金或评比能给我极大的冲劲。',
    },
  },
  {
    id: 48,
    dimension: 4,
    direction: 'left',
    statement: {
      en: 'I dive deepest when I truly want to understand a topic—not just because it is graded.',
      zh: '我真正投入学习往往是因为内心真想搞懂，而不仅仅为了应付考核。',
    },
  },
  {
    id: 49,
    dimension: 4,
    direction: 'right',
    statement: {
      en: 'Recognition and encouragement from mentors or peers mean a great deal to me.',
      zh: '获得师长、同伴或外界的赞赏与认可对我来说非常重要。',
    },
  },
  {
    id: 50,
    dimension: 4,
    direction: 'left',
    statement: {
      en: 'The quiet pride of mastering a hard challenge outweighs any external prize.',
      zh: '攻克一个难题后内心的成就感，比任何外在奖励都更打动我。',
    },
  },
  {
    id: 51,
    dimension: 4,
    direction: 'right',
    statement: {
      en: 'Clear tangible rewards—like scholarships, honors, or career upside—markedly raise my drive.',
      zh: '如果有明确的奖项、回报或职业收益作为牵引，我的投入度会明显提升。',
    },
  },
  {
    id: 52,
    dimension: 4,
    direction: 'left',
    statement: {
      en: 'Other people’s opinions rarely sway me from the academic path I choose.',
      zh: '我不太在意别人怎么评价我为自己选定的方向。',
    },
  },
  {
    id: 53,
    dimension: 4,
    direction: 'right',
    statement: {
      en: 'Seeing strong peers excel ignites my competitive instinct to raise my own game.',
      zh: '看到身边的优秀同伴表现出色，会激发出我更强的追赶与竞争欲。',
    },
  },
  {
    id: 54,
    dimension: 4,
    direction: 'left',
    statement: {
      en: 'When I fall short, it stings mostly because I disappointed my own standard, not others.',
      zh: '受挫时打击我最大的往往是没达到自己的要求，而非他人的看法。',
    },
  },
  {
    id: 55,
    dimension: 4,
    direction: 'right',
    statement: {
      en: 'Sharing milestones and breakthroughs publicly keeps me energized and accountable.',
      zh: '在社群或朋友面前分享自己的阶段性成果，会让我更有前进动力。',
    },
  },
  {
    id: 56,
    dimension: 4,
    direction: 'left',
    statement: {
      en: 'I choose fields primarily out of authentic fascination rather than prestige or job hype.',
      zh: '我选择发展方向时更多出于真实热爱与好奇，而非热门光环。',
    },
  },
  {
    id: 57,
    dimension: 4,
    direction: 'right',
    statement: {
      en: 'Well-defined milestones and external feedback loops keep my motivation high.',
      zh: '清晰的阶段激励机制与及时正反馈能让我一直保持干劲。',
    },
  },
  {
    id: 58,
    dimension: 4,
    direction: 'left',
    statement: {
      en: 'Quiet solo reflection recharges me more than busy social study sessions.',
      zh: '相比热闹的社交式学习，安静独处思考更能帮我恢复能量。',
    },
  },
  {
    id: 59,
    dimension: 4,
    direction: 'right',
    statement: {
      en: 'Knowing a team or audience is counting on me pushes me to deliver stronger work.',
      zh: '在团队共创中，别人的期待会推着我交出比单打独斗更好的成果。',
    },
  },
  {
    id: 60,
    dimension: 4,
    direction: 'left',
    statement: {
      en: 'Even without external deadlines or pressure, I set high expectations for myself.',
      zh: '哪怕完全没有外界施压，我也会为自己设定颇高的标准。',
    },
  },
];

// Interleave across the 4 dimensions (15 blocks of [d1, d2, d3, d4])
// so the user never faces 15 consecutive items from the same axis.
const dimBuckets: [Question[], Question[], Question[], Question[]] = [[], [], [], []];
for (const q of RAW_QUESTIONS) {
  dimBuckets[q.dimension - 1].push(q);
}

export const QUESTIONS: Question[] = Array.from({ length: 15 }, (_, round) => [
  dimBuckets[0][round],
  dimBuckets[1][round],
  dimBuckets[2][round],
  dimBuckets[3][round],
]).flat();
