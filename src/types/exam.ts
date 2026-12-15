export type ChoiceKey = 'A' | 'B' | 'C' | 'D';

export interface McqChoice {
  key: ChoiceKey;
  text: string;
}

export interface McqQuestion {
  id: string;
  number: number;
  prompt: string;
  choices: McqChoice[];
  answer: ChoiceKey;
  topic: string;
  explanation: string;
}

export interface CodeBlank {
  id: string;
  label: string;
  placeholder: string;
  acceptedAnswers: string[];
  hint: string;
}

export type PlotSpec =
  | { kind: 'lorenz3d' }
  | { kind: 'rossler3d' }
  | { kind: 'lotka_volterra' }
  | { kind: 'damped_oscillator' }
  | { kind: 'bessel_modes' }
  | { kind: 'van_der_pol' }
  | { kind: 'sir_epidemic' }
  | { kind: 'coupled_springs' }
  | { kind: 'duffing' }
  | { kind: 'nonlinear_pendulum' }
  | {
      kind: 'wave_fft';
      title: string;
      frequencies: number[];
      amplitudes: number[];
      useCosine?: boolean;
      mixedCosineFreqs?: number[];
      sr?: number;
      xlim?: number;
      showFiltered?: boolean;
      cutoffHz?: number;
      amModulated?: { fc: number; fm: number; m: number };
    };

export interface CodeAnalysisProblem {
  title: string;
  subtitle: string;
  description: string;
  equations: string[];
  parametersNote: string;
  plotSpec: PlotSpec;
  /** Uses {{b1}} .. {{b10}} tokens */
  codeTemplate: string;
  blanks: CodeBlank[];
  packages: string[];
  verifyCode: string;
  solutionCode: string;
}

export interface CodingLabProblem {
  title: string;
  subtitle: string;
  equation: string;
  parameterSpecs: string[];
  starterCode: string;
  expectedVariables: string;
  plotSpec: PlotSpec;
  packages: string[];
  /** Python script that populates `__checks__` list of dicts: {label, passed, points, maxPoints, detail} */
  verifyCode: string;
  hints: string[];
  referenceSolution: string;
}

export interface TracingCell {
  id: string;
  cellNumber: number;
  code: string;
  expectedDisplay: string;
  expectedLatex?: string;
  expectedSympy?: string;
  expectedNumeric?: number;
  numericTolerance?: number;
  acceptedStrings: string[];
  explanation: string;
  isNumeric?: boolean;
}

export interface ProgramTracingProblem {
  title: string;
  formulaHintLabel: string;
  formulaHintLatex: string;
  cells: TracingCell[];
}

export interface MockExam {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  focusTags: string[];
  syllabusOutcomes: string[];
  test1: McqQuestion[];
  test2a: CodeAnalysisProblem;
  test2b: CodingLabProblem;
  test3: ProgramTracingProblem;
}

export interface VerificationCheck {
  label: string;
  passed: boolean;
  points: number;
  maxPoints: number;
  detail: string;
}

export interface CodingLabRunResult {
  stdout: string;
  stderr: string;
  plots: string[];
  checks: VerificationCheck[];
  score: number;
  maxScore: number;
  ranAt: number;
}

export interface ExamAttemptState {
  mcqAnswers: Record<string, ChoiceKey>;
  test2aBlanks: Record<string, string>;
  test2aVerifiedScore?: number;
  test2bCode: string;
  test2bResult?: CodingLabRunResult;
  test3Answers: Record<string, string>;
  test3SympyVerified?: Record<string, boolean>;
  submitted: boolean;
  submittedAt?: number;
  elapsedSeconds?: number;
}

export interface ExamScoreBreakdown {
  test1: number;
  test1Max: number;
  test2a: number;
  test2aMax: number;
  test2b: number;
  test2bMax: number;
  test3: number;
  test3Max: number;
  total: number;
  maxTotal: number;
  percentage: number;
}
