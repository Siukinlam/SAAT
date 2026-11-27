'use client';

import { useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Compass,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Sparkles,
  Target,
} from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';
import {
  DIMENSIONS,
  type AcademicTrackRec,
  type CareerHorizon,
  type DimensionScores,
  type LearnerStage,
  type MajorRecommendation,
  type SAATType,
} from '@/lib/types';
import { cn } from '@/lib/utils';

interface FullReportProps {
  type: SAATType;
  scores: DimensionScores;
  stage: LearnerStage;
  academicTracks: AcademicTrackRec[];
  majorRecs: MajorRecommendation[];
  careerHorizons: CareerHorizon[];
}

type PathwayTab = 'tracks' | 'majors' | 'careers';

function getAxisNarrative(
  index: number,
  val: number,
  locale: 'en' | 'zh'
): { strengthTag: string; narrative: string } {
  const dim = DIMENSIONS[index];
  const dist = Math.abs(val - 0.5);
  const isRight = val > 0.5;
  const pole = isRight ? dim.right : dim.left;
  const otherPole = isRight ? dim.left : dim.right;
  const pct = Math.round((isRight ? val : 1 - val) * 100);

  if (dist < 0.08) {
    return {
      strengthTag: locale === 'zh' ? `均衡弹性 · ${pct}%` : `Balanced · ${pct}%`,
      narrative:
        locale === 'zh'
          ? `你在「${dim.name.zh}」维度处于高度均衡区间，既能在需要时运用${pole.label.zh}方式推进，也能自然切换到${otherPole.label.zh}状态。这种跨端弹性让你很少被单一学习场景卡住。`
          : `You sit near the center of ${dim.name.en}, moving comfortably between ${pole.label.en} habits and ${otherPole.label.en} approaches as coursework demands. That flexibility keeps you adaptable across contrasting classrooms.`,
    };
  }

  if (dist < 0.22) {
    return {
      strengthTag:
        locale === 'zh'
          ? `温和偏向${pole.label.zh} · ${pct}%`
          : `Moderate ${pole.label.en} · ${pct}%`,
      narrative:
        locale === 'zh'
          ? `你在「${dim.name.zh}」上温和倾向「${pole.label.zh}」——${pole.extendedDesc.zh}同时你仍保留着一定的${otherPole.label.zh}适应力，能在必要时调整策略。`
          : `You show a clear, steady preference toward ${pole.label.en} (${pole.letter}) — ${pole.extendedDesc.en} At the same time, you retain helpful flexibility to borrow ${otherPole.label.en} strategies when needed.`,
    };
  }

  return {
    strengthTag:
      locale === 'zh'
        ? `显著${pole.label.zh} · ${pct}%`
        : `Strong ${pole.label.en} · ${pct}%`,
    narrative:
      locale === 'zh'
        ? `你在「${dim.name.zh}」呈现出非常鲜明的「${pole.label.zh}」特质——${pole.extendedDesc.zh}顺应而非对抗这一天性，往往能让你事半功倍。`
        : `You exhibit a pronounced ${pole.label.en} (${pole.letter}) signature — ${pole.extendedDesc.en} Designing your schedule and coursework around this grain rather than fighting it unlocks effortless momentum.`,
  };
}

function getPlaybookTips(scores: DimensionScores, locale: 'en' | 'zh'): { title: string; body: string }[] {
  const { d1, d2, d3, d4 } = scores;
  const tips: { title: string; body: string }[] = [];

  if (d1 < 0.42) {
    tips.push({
      title: locale === 'zh' ? '固定节律与块状深潜' : 'Protect Structured Deep Blocks',
      body:
        locale === 'zh'
          ? '每周日固定规划核心学习时段，使用 45–60 分钟不受打扰的单任务专注块，避免频繁切换上下文消耗势能。'
          : 'Anchor key coursework in recurring weekly blocks of 45–60 uninterrupted minutes. Protecting sequence and rhythm prevents context-switching fatigue.',
    });
  } else if (d1 > 0.58) {
    tips.push({
      title: locale === 'zh' ? '弹性冲刺与高能换挡' : 'Use Energy-Matched Sprints',
      body:
        locale === 'zh'
          ? '保留 2–3 条可切换的学习线程，在精力高峰期攻坚硬核难点，在低谷期切换到整理或灵感收集，并用真实小节点倒逼聚焦。'
          : 'Keep 2–3 complementary threads ready so you can ride curiosity peaks on hard work, pivot during dips, and set crisp mini-deadlines as focus anchors.',
    });
  } else {
    tips.push({
      title: locale === 'zh' ? '主干固定、支线灵活' : 'Anchor Core Tasks, Flex Explorations',
      body:
        locale === 'zh'
          ? '为必须交付的主线功课留出固定基线时段，把自由探索与拓展阅读放在弹性空白窗口，兼顾稳健与灵气。'
          : 'Lock foundational coursework into predictable anchor hours while leaving open afternoon/weekend windows for spontaneous deep dives.',
    });
  }

  if (d2 < 0.42) {
    tips.push({
      title: locale === 'zh' ? '逻辑骨架与推演笔记' : 'Map Arguments & First-Principle Trees',
      body:
        locale === 'zh'
          ? '阅读或听课后用「论点—证据—边界条件」重写框架，多做刻意变式推演，能帮你把零散信息压缩成牢不可破的模型。'
          : 'Translate lectures into premise-evidence-conclusion trees and work through edge cases. Compressing facts into clean frameworks maximizes retention.',
    });
  } else if (d2 > 0.58) {
    tips.push({
      title: locale === 'zh' ? '视觉隐喻与叙事记忆' : 'Encode Ideas via Metaphor & Story',
      body:
        locale === 'zh'
          ? '把抽象概念画成草图、空间关系或类比故事，再用自己的话讲一遍；意象与意义连接一旦建立，记忆效率会翻倍。'
          : 'Sketch mental models visually, link dry formulas to vivid analogies or historical stories, and narrate concepts aloud to lock in understanding.',
    });
  } else {
    tips.push({
      title: locale === 'zh' ? '先搭框架，再填故事' : 'Pair Logical Skeletons with Vivid Hooks',
      body:
        locale === 'zh'
          ? '先用结构化提纲理清骨架，再为关键节点配上直觉案例或图像隐喻，左右通道合流会成为你稀缺的表达力。'
          : 'Outline the analytical structure first, then attach memorable examples or visual metaphors to key nodes—turning dual-channel thinking into an edge.',
    });
  }

  if (d3 < 0.42) {
    tips.push({
      title: locale === 'zh' ? '追问「为什么」与一手文献' : 'Follow the "Why" to Primary Sources',
      body:
        locale === 'zh'
          ? '不要止步于套用公式或二手总结，主动回溯原始定义、经典原著或论文推导；底层一旦通透，上层应用触类旁通。'
          : 'Go past summary sheets to primary derivations, foundational papers, or original texts. Once the root principle clicks, surface variations become effortless.',
    });
  } else if (d3 > 0.58) {
    tips.push({
      title: locale === 'zh' ? '做中学与即时真实反馈' : 'Build Early to Learn Fast',
      body:
        locale === 'zh'
          ? '学新知识先确立一个小项目或真实问题，边查资料边做第一版原型；在动手排错中遇到的困惑，往往学得最深最牢。'
          : 'Frame every new subject around a concrete build, lab test, or case problem. Learning just-in-time while debugging real prototypes cements skill rapidly.',
    });
  } else {
    tips.push({
      title: locale === 'zh' ? '理论—实操微循环' : 'Run Tight Theory-to-Practice Loops',
      body:
        locale === 'zh'
          ? '每弄懂一个核心原理，立刻用一个小实验、代码片或案例把它用出来，在抽象理解与动手检验之间形成正向飞轮。'
          : 'Alternate study and application within the same session: grasp one core principle, then immediately test it on a concrete case or small artifact.',
    });
  }

  if (d4 < 0.42) {
    tips.push({
      title: locale === 'zh' ? '个人精进标尺与自主选题' : 'Set Self-Authored Mastery Benchmarks',
      body:
        locale === 'zh'
          ? '比起只看排名，记录自己的长期作品档案或个人好奇清单更能持续充电；选那些你真正想搞明白的问题投入时间。'
          : 'Track growth with a personal learning log or portfolio of genuine questions rather than external scoreboards. Autonomy fuels your best endurance.',
    });
  } else if (d4 > 0.58) {
    tips.push({
      title: locale === 'zh' ? '引入同伴场域与公开节点' : 'Design Visible Milestones & Peer Momentum',
      body:
        locale === 'zh'
          ? '加入高水准学习小组、竞赛团队或定期向同伴展示阶段成果，把外界期待与公开承诺变成稳定的助推火箭。'
          : 'Study alongside ambitious peers, join competitions or demo days, and share milestone commitments publicly so external momentum amplifies your output.',
    });
  } else {
    tips.push({
      title: locale === 'zh' ? '内驱定方向、外驱提冲劲' : 'Choose by Curiosity, Sprint with Peers',
      body:
        locale === 'zh'
          ? '选方向时忠于内心好奇，进入攻坚期则借力社群打卡、导师反馈与阶段目标加速交付，双引擎协同最稳健。'
          : 'Select subjects from authentic curiosity, then invite mentor check-ins or cohort milestones during demanding execution phases.',
    });
  }

  return tips;
}

export function FullReport({
  type,
  scores,
  stage,
  academicTracks,
  majorRecs,
  careerHorizons,
}: FullReportProps) {
  const { locale, tr } = useLocale();
  const defaultTab: PathwayTab =
    stage === 'pre-uni' ? 'tracks' : stage === 'lifelong' ? 'careers' : 'majors';
  const [activeTab, setActiveTab] = useState<PathwayTab>(defaultTab);

  const scoreArr = [scores.d1, scores.d2, scores.d3, scores.d4];
  const playbookTips = getPlaybookTips(scores, locale);

  const tabs: { id: PathwayTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'tracks', label: tr(UI_COPY.result.tabTracks), icon: BookOpen },
    { id: 'majors', label: tr(UI_COPY.result.tabMajors), icon: GraduationCap },
    { id: 'careers', label: tr(UI_COPY.result.tabCareers), icon: Briefcase },
  ];

  const mentorNote =
    locale === 'zh'
      ? `${type.code.startsWith('S') ? '这位学习者偏向稳健有序的节奏，在可预期、有安全感的步调中最能沉淀深度。' : '这位学习者思维灵动敏捷，需要保有试错和跨线程探索的弹性空间。'}${
          type.code.includes('R')
            ? '他的理性逻辑与结构拆解能力尤为突出，适合用事实和推理展开对话。'
            : '他丰沛的想象力、审美直觉与跨界联想是极珍贵的天赋，不宜被机械刷题磨钝。'
        }${
          type.code.includes('I')
            ? '比起频繁催促或横向攀比，尊重他的自主空间与内在标准更能激发持久投入。'
            : '适时的正向认可、同伴切磋以及清晰可见的里程碑反馈，能极大点亮他的前进动力。'
        }`
      : `${
          type.code.startsWith('S')
            ? 'This learner thrives on steady pacing and clear continuity, doing their deepest thinking when given room to build systematically.'
            : 'This learner is naturally dynamic and adaptive, thriving when given latitude to explore parallel threads and sprint on curiosity.'
        } ${
          type.code.includes('R')
            ? 'Their analytical clarity responds best to transparent reasoning and evidence-based dialogue.'
            : 'Their imaginative, associative thinking is a rare asset—avoid flattening it into rote repetition.'
        } ${
          type.code.includes('I')
            ? 'Respecting their autonomy and self-set standards will unlock far stronger commitment than external pressure.'
            : 'Consistent recognition, peer cohorts, and visible milestones serve as powerful positive catalysts.'
        }`;

  return (
    <div className="space-y-8">
      {/* 1. Portrait, Strengths, Growth Edge & Ideal Environment */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 print-break-avoid">
        {/* Portrait & Environment */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-8 space-y-6 print-flat">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#847D73]">
              <Compass className="w-4 h-4 text-[#1E2D4A]" />
              <span>{tr(UI_COPY.result.portraitTitle)}</span>
            </div>
            <p className="text-base text-[#181614] leading-relaxed">
              {tr(type.portrait)}
            </p>
          </div>

          <div className="pt-5 border-t border-[#F3EFE7] space-y-2">
            <div className="text-xs font-mono uppercase tracking-[0.12em] text-[#847D73]">
              {tr(UI_COPY.result.environmentTitle)}
            </div>
            <p className="text-sm text-[#56514A] leading-relaxed">
              {tr(type.idealEnvironment)}
            </p>
          </div>
        </div>

        {/* Strengths & Growth Edge */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-2xl bg-white border border-[#E6E0D4] p-6 space-y-4 print-flat">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#1E4B37]">
              <Sparkles className="w-4 h-4" />
              <span>{tr(UI_COPY.result.strengthsTitle)}</span>
            </div>
            <ul className="space-y-2.5">
              {type.strengths.map((s, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#181614]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] mt-2 shrink-0" />
                  <span>{tr(s)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#FBF4E8] border border-[#E9D5B0] p-6 space-y-2.5 print-flat flex-1">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#7C5012]">
              <Target className="w-4 h-4" />
              <span>{tr(UI_COPY.result.watchOutTitle)}</span>
            </div>
            <p className="text-sm text-[#5C3D0E] leading-relaxed">
              {tr(type.watchOut)}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Four-Axis Deep Interpretation */}
      <section className="rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-8 space-y-6 print-break-avoid print-flat">
        <div className="space-y-1">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#181614]">
            {tr(UI_COPY.result.deepDiveTitle)}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DIMENSIONS.map((dim, idx) => {
            const val = scoreArr[idx];
            const { strengthTag, narrative } = getAxisNarrative(idx, val, locale);
            return (
              <div
                key={dim.key}
                className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-[#181614] flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: dim.colorHex }}
                    />
                    {tr(dim.name)}
                  </span>
                  <span
                    className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: dim.softBgHex,
                      borderColor: dim.borderHex,
                      color: dim.colorHex,
                    }}
                  >
                    {strengthTag}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#56514A] leading-relaxed">
                  {narrative}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Personalized Learning Playbook */}
      <section className="rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-8 space-y-6 print-break-avoid print-flat">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#847D73]">
              <Lightbulb className="w-4 h-4 text-[#A66E1E]" />
              <span>{tr(UI_COPY.result.playbookTitle)}</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#181614]">
              {tr(type.learningStyle)}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {playbookTips.map((tip, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-5 flex items-start gap-3.5"
            >
              <span className="w-7 h-7 rounded-lg bg-[#1E2D4A] text-[#FAF8F4] font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                0{idx + 1}
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#181614]">{tip.title}</h3>
                <p className="text-xs sm:text-sm text-[#56514A] leading-relaxed">
                  {tip.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Academic Pathways, University Majors & Career Horizons */}
      <section className="rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-8 space-y-6 print-flat">
        <div className="space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#181614]">
            {tr(UI_COPY.result.pathwaysTitle)}
          </h2>
          <p className="text-sm text-[#56514A] max-w-2xl leading-relaxed">
            {tr(UI_COPY.result.pathwaysSubtitle)}
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div className="no-print flex flex-wrap gap-2 border-b border-[#E6E0D4] pb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer',
                  active
                    ? 'bg-[#1E2D4A] text-[#FAF8F4] border-[#1E2D4A]'
                    : 'bg-[#FAF8F4] text-[#56514A] border-[#E6E0D4] hover:bg-white hover:text-[#181614]'
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Pre-University Tracks */}
        <div className={cn('space-y-3', activeTab === 'tracks' ? 'block' : 'hidden print-show-all')}>
          <h3 className="print-only text-xs font-mono uppercase tracking-wider text-[#847D73] pt-2">
            {tr(UI_COPY.result.tabTracks)}
          </h3>
          {academicTracks.map((track, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-5 flex flex-col sm:flex-row sm:items-start gap-4 print-break-avoid"
            >
              <div className="w-14 h-14 rounded-xl bg-[#EEF3F8] border border-[#C8D7E6] flex flex-col items-center justify-center shrink-0">
                <span className="font-mono text-base font-bold text-[#1E2D4A]">
                  {track.match}%
                </span>
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-base font-semibold text-[#181614]">
                    {tr(track.title)}
                  </h4>
                  {track.match >= 90 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#EDF5F0] text-[#1E4B37] border border-[#C2DEC9]">
                      {tr(UI_COPY.result.strongMatch)}
                    </span>
                  )}
                </div>
                <p className="text-xs font-mono text-[#26547C]">
                  {tr(track.courses)}
                </p>
                <p className="text-sm text-[#56514A] leading-relaxed">
                  {tr(track.reason)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tab 2: University Majors */}
        <div className={cn('space-y-3', activeTab === 'majors' ? 'block' : 'hidden print-show-all')}>
          <h3 className="print-only text-xs font-mono uppercase tracking-wider text-[#847D73] pt-4">
            {tr(UI_COPY.result.tabMajors)}
          </h3>
          {majorRecs.map((major, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-5 flex flex-col sm:flex-row sm:items-start gap-4 print-break-avoid"
            >
              <div className="w-14 h-14 rounded-xl bg-[#EDF5F0] border border-[#C2DEC9] flex items-center justify-center shrink-0">
                <span className="font-mono text-base font-bold text-[#1E4B37]">
                  {major.match}%
                </span>
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-base font-semibold text-[#181614]">
                    {tr(major.name)}
                  </h4>
                  <span className="px-2 py-0.5 rounded-full text-[11px] bg-white border border-[#E6E0D4] text-[#56514A]">
                    {tr(major.category)}
                  </span>
                  {major.match >= 90 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#EDF5F0] text-[#1E4B37] border border-[#C2DEC9]">
                      {tr(UI_COPY.result.strongMatch)}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#56514A] leading-relaxed">
                  {tr(major.reason)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tab 3: Career Horizons */}
        <div className={cn('grid grid-cols-1 md:grid-cols-2 gap-4', activeTab === 'careers' ? 'grid' : 'hidden print-show-all')}>
          <h3 className="print-only md:col-span-2 text-xs font-mono uppercase tracking-wider text-[#847D73] pt-4">
            {tr(UI_COPY.result.tabCareers)}
          </h3>
          {careerHorizons.map((horizon, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-5 space-y-3 print-break-avoid"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#847D73]">
                  {tr(horizon.sector)}
                </div>
                <h4 className="text-base font-semibold text-[#181614] mt-0.5">
                  {tr(horizon.title)}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {horizon.roles.map((r, j) => (
                  <span
                    key={j}
                    className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E0D4] text-xs font-medium text-[#181614]"
                  >
                    {tr(r)}
                  </span>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-[#56514A] leading-relaxed">
                {tr(horizon.reason)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Note for Mentors, Educators & Parents */}
      <section className="rounded-2xl bg-[#F3EFE7] border border-[#D5CCB9] p-6 sm:p-8 space-y-3 print-break-avoid print-flat">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#1E2D4A]">
          <HeartHandshake className="w-4 h-4" />
          <span>{tr(UI_COPY.result.mentorTitle)}</span>
        </div>
        <p className="text-sm sm:text-base text-[#181614] leading-relaxed">
          {mentorNote}
        </p>
      </section>
    </div>
  );
}
