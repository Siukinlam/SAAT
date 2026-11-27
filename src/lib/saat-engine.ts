// ============================================================
// SAAT Scoring & Profile Helpers — 60-Item 5-Point Likert Engine
// ============================================================

import {
  type SAATCode,
  type DimensionScores,
  type Dim1,
  type Dim2,
  type Dim3,
  type Dim4,
  type Question,
  type LikertValue,
  type DimensionInfo,
  DIMENSIONS,
} from './types';
import type { Locale } from './i18n/types';

export type AnswerInput = LikertValue[] | Record<number, LikertValue>;

/**
 * Compute normalized 4-dimension scores (0.00 ~ 1.00) from 60 Likert responses.
 * Accepts either an ordered LikertValue[] aligned with `questions` or a map keyed by question.id.
 */
export function calculateScores(
  questions: Question[],
  answers: AnswerInput
): [number, number, number, number] {
  const dimData: { sum: number; count: number }[] = [
    { sum: 0, count: 0 },
    { sum: 0, count: 0 },
    { sum: 0, count: 0 },
    { sum: 0, count: 0 },
  ];

  const isArray = Array.isArray(answers);

  questions.forEach((q, idx) => {
    const answer = isArray ? answers[idx] : answers[q.id];
    if (!answer) return;

    const d = q.dimension - 1;
    if (d < 0 || d > 3) return;

    const raw = (answer - 1) / 4; // 1..5 -> 0..1
    const score = q.direction === 'right' ? raw : 1 - raw;

    dimData[d].sum += score;
    dimData[d].count++;
  });

  return dimData.map((d) =>
    d.count > 0 ? Math.round((d.sum / d.count) * 100) / 100 : 0.5
  ) as [number, number, number, number];
}

export function scoresToCode(scores: [number, number, number, number]): SAATCode {
  const d1: Dim1 = scores[0] <= 0.5 ? 'S' : 'D';
  const d2: Dim2 = scores[1] <= 0.5 ? 'R' : 'C';
  const d3: Dim3 = scores[2] <= 0.5 ? 'T' : 'P';
  const d4: Dim4 = scores[3] <= 0.5 ? 'I' : 'E';
  return `${d1}-${d2}-${d3}-${d4}`;
}

export function evaluate(
  questions: Question[],
  answers: AnswerInput
): { code: SAATCode; scores: DimensionScores } {
  const raw = calculateScores(questions, answers);
  return {
    code: scoresToCode(raw),
    scores: { d1: raw[0], d2: raw[1], d3: raw[2], d4: raw[3] },
  };
}

/**
 * Generates clean, illustrative prototype scores when a user opens /result/[type]
 * directly from the homepage or Archetype Atlas without taking the quiz.
 */
export function getRepresentativeScores(code: SAATCode): DimensionScores {
  const [d1, d2, d3, d4] = code.split('-') as [Dim1, Dim2, Dim3, Dim4];
  return {
    d1: d1 === 'S' ? 0.22 : 0.78,
    d2: d2 === 'R' ? 0.20 : 0.80,
    d3: d3 === 'T' ? 0.18 : 0.82,
    d4: d4 === 'I' ? 0.24 : 0.76,
  };
}

export function clampScore(val: number): number {
  if (!Number.isFinite(val)) return 0.5;
  return Math.min(1, Math.max(0, Math.round(val * 100) / 100));
}

export function getShareText(code: SAATCode, name: string, locale: Locale): string {
  const displayCode = code.replace(/-/g, ' ');
  if (locale === 'zh') {
    return `我在 SAAT 学格测评中的结果是 ${displayCode}「${name}」！来测测你的四维学格与学习方式：`;
  }
  return `My SAAT Academic Archetype is ${displayCode} — ${name}. Discover how your mind actually learns:`;
}

export interface AdjacentArchetype {
  code: SAATCode;
  flippedDimension: DimensionInfo;
  fromLetter: string;
  toLetter: string;
}

export function getAdjacentTypes(code: SAATCode): AdjacentArchetype[] {
  const parts = code.split('-') as [Dim1, Dim2, Dim3, Dim4];
  const pairs: [string, string][] = [
    ['S', 'D'],
    ['R', 'C'],
    ['T', 'P'],
    ['I', 'E'],
  ];

  return pairs.map(([left, right], i) => {
    const current = parts[i];
    const flipped = current === left ? right : left;
    const nextParts = [...parts];
    nextParts[i] = flipped as never;
    return {
      code: nextParts.join('-') as SAATCode,
      flippedDimension: DIMENSIONS[i],
      fromLetter: current,
      toLetter: flipped,
    };
  });
}
