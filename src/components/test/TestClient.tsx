'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RotateCcw, Sparkles } from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY, formatTemplate } from '@/lib/i18n/dictionary';
import { QUESTIONS } from '@/lib/questions';
import { evaluate } from '@/lib/saat-engine';
import { normalizeStage, type LearnerStage, type LikertValue } from '@/lib/types';
import { QuestionCard } from '@/components/test/QuestionCard';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const DRAFT_STORAGE_KEY = 'saat_quiz_draft_v2';

interface QuizDraft {
  answers: Record<number, LikertValue>;
  currentIndex: number;
  stage: LearnerStage;
  updatedAt: number;
}

const STAGE_OPTIONS: LearnerStage[] = ['pre-uni', 'university', 'lifelong'];

function subscribeStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

function getDraftSnapshot(): string | null {
  try {
    return localStorage.getItem(DRAFT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getDraftServerSnapshot(): string | null {
  return null;
}

export function TestClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { locale, tr } = useLocale();

  const initialStage = normalizeStage(searchParams.get('stage'));

  const [stage, setStage] = useState<LearnerStage>(initialStage);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, LikertValue>>({});
  const [draftDismissed, setDraftDismissed] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rawDraft = useSyncExternalStore(
    subscribeStorage,
    getDraftSnapshot,
    getDraftServerSnapshot
  );

  const savedDraft = useMemo<QuizDraft | null>(() => {
    if (draftDismissed || Object.keys(answers).length > 0 || !rawDraft) return null;
    try {
      const parsed = JSON.parse(rawDraft) as QuizDraft;
      const count = parsed?.answers ? Object.keys(parsed.answers).length : 0;
      return count > 0 && count < QUESTIONS.length ? parsed : null;
    } catch {
      return null;
    }
  }, [answers, draftDismissed, rawDraft]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    };
  }, []);

  const persistDraft = useCallback(
    (nextAnswers: Record<number, LikertValue>, nextIndex: number, nextStage: LearnerStage) => {
      try {
        const draft: QuizDraft = {
          answers: nextAnswers,
          currentIndex: nextIndex,
          stage: nextStage,
          updatedAt: Date.now(),
        };
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
      } catch {
        // Ignore storage quota errors
      }
    },
    []
  );

  const clearDraft = useCallback(() => {
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {}
  }, []);

  const handleResumeDraft = () => {
    if (!savedDraft) return;
    setAnswers(savedDraft.answers);
    setStage(savedDraft.stage || initialStage);
    const targetIdx = Math.min(QUESTIONS.length - 1, Math.max(0, savedDraft.currentIndex));
    setCurrentIndex(targetIdx);
    setDraftDismissed(true);
  };

  const handleStartFresh = () => {
    clearDraft();
    setDraftDismissed(true);
    setAnswers({});
    setCurrentIndex(0);
  };

  const handleStageChange = (nextStage: LearnerStage) => {
    setStage(nextStage);
    if (Object.keys(answers).length > 0) {
      persistDraft(answers, currentIndex, nextStage);
    }
  };

  const currentQuestion = QUESTIONS[currentIndex];

  const handleAnswer = useCallback(
    (value: LikertValue) => {
      if (isTransitioning || isSynthesizing) return;

      const q = QUESTIONS[currentIndex];
      const nextAnswers = { ...answers, [q.id]: value };
      setAnswers(nextAnswers);
      setDraftDismissed(true);
      setIsTransitioning(true);

      if (currentIndex < QUESTIONS.length - 1) {
        const nextIdx = currentIndex + 1;
        persistDraft(nextAnswers, nextIdx, stage);
        advanceTimerRef.current = setTimeout(() => {
          setCurrentIndex(nextIdx);
          setIsTransitioning(false);
        }, 160);
      } else {
        clearDraft();
        setIsSynthesizing(true);
        advanceTimerRef.current = setTimeout(() => {
          const result = evaluate(QUESTIONS, nextAnswers);
          const params = new URLSearchParams({
            stage,
            d1: String(result.scores.d1),
            d2: String(result.scores.d2),
            d3: String(result.scores.d3),
            d4: String(result.scores.d4),
          });
          router.push(`/result/${result.code}?${params.toString()}`);
        }, 380);
      }
    },
    [answers, clearDraft, currentIndex, isSynthesizing, isTransitioning, persistDraft, router, stage]
  );

  const handleBack = useCallback(() => {
    if (isTransitioning || isSynthesizing || currentIndex <= 0) return;
    const prevIdx = currentIndex - 1;
    setCurrentIndex(prevIdx);
    persistDraft(answers, prevIdx, stage);
  }, [answers, currentIndex, isSynthesizing, isTransitioning, persistDraft, stage]);

  const handleNext = useCallback(() => {
    if (isTransitioning || isSynthesizing) return;
    const q = QUESTIONS[currentIndex];
    if (!answers[q.id] || currentIndex >= QUESTIONS.length - 1) return;
    const nextIdx = currentIndex + 1;
    setCurrentIndex(nextIdx);
    persistDraft(answers, nextIdx, stage);
  }, [answers, currentIndex, isSynthesizing, isTransitioning, persistDraft, stage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        handleAnswer(Number(e.key) as LikertValue);
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        if (currentIndex > 0) {
          e.preventDefault();
          handleBack();
        }
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (answers[currentQuestion.id] && currentIndex < QUESTIONS.length - 1) {
          e.preventDefault();
          handleNext();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [answers, currentIndex, currentQuestion.id, handleAnswer, handleBack, handleNext]);

  if (isSynthesizing) {
    return (
      <main className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-3xl bg-white border border-[#E6E0D4] p-10 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF3F8] border border-[#C8D7E6] text-[#1E2D4A] mx-auto flex items-center justify-center animate-pulse">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="font-editorial text-2xl font-semibold text-[#181614]">
            {tr(UI_COPY.test.calculatingTitle)}
          </h2>
          <p className="text-sm text-[#56514A]">{tr(UI_COPY.test.calculatingSub)}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Eyebrow & Stage Lens Selector */}
        <div className="rounded-2xl bg-[#F3EFE7]/75 border border-[#E6E0D4] p-4 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
              {tr(UI_COPY.test.eyebrow)}
            </span>
            <span className="text-xs text-[#56514A]">
              {tr(UI_COPY.test.stagePrompt)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {STAGE_OPTIONS.map((opt) => {
              const meta = UI_COPY.test.stages[opt];
              const active = stage === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleStageChange(opt)}
                  className={cn(
                    'text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer',
                    active
                      ? 'bg-white border-[#1E2D4A] shadow-2xs'
                      : 'bg-white/50 border-[#E6E0D4] hover:bg-white'
                  )}
                >
                  <div className="text-xs font-semibold text-[#181614]">
                    {tr(meta.label)}
                  </div>
                  <div className="text-[11px] text-[#847D73] mt-0.5">
                    {tr(meta.hint)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Resume Draft Banner */}
        {savedDraft && (
          <div className="rounded-2xl bg-[#EEF3F8] border border-[#C8D7E6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-sm font-semibold text-[#181614]">
                {tr(UI_COPY.test.resumeTitle)}
              </div>
              <p className="text-xs text-[#56514A]">
                {formatTemplate(UI_COPY.test.resumeDesc, locale, {
                  count: Object.keys(savedDraft.answers).length,
                })}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button size="sm" variant="primary" onClick={handleResumeDraft}>
                {tr(UI_COPY.test.resumeBtn)}
              </Button>
              <Button size="sm" variant="outline" onClick={handleStartFresh}>
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{tr(UI_COPY.test.restartBtn)}</span>
              </Button>
            </div>
          </div>
        )}

        {/* Main Question Card */}
        <QuestionCard
          questionNumber={currentIndex + 1}
          totalQuestions={QUESTIONS.length}
          statement={tr(currentQuestion.statement)}
          dimension={currentQuestion.dimension}
          selectedValue={answers[currentQuestion.id]}
          isTransitioning={isTransitioning}
          onAnswer={handleAnswer}
          onBack={handleBack}
          onNext={handleNext}
          canGoBack={currentIndex > 0}
          canGoForward={
            Boolean(answers[currentQuestion.id]) && currentIndex < QUESTIONS.length - 1
          }
        />
      </div>
    </main>
  );
}
