export type LabDifficulty = 'Core' | 'Intermediate' | 'Advanced';

export interface LabSampleCase {
  id: string;
  label: string;
  inputDescription: string;
  inputCodePreview: string;
  expectedOutput: string;
  explanation: string;
}

export interface LabDatasetInfo {
  filename: string;
  columns: string[];
  samplingInfo: string;
  previewRows: string;
  setupCode: string;
}

export interface LabProblem {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  difficulty: LabDifficulty;
  topicTags: string[];
  professorTwist: string;
  problemStatement: string;
  procedureSteps: string[];
  inputFormat: string[];
  outputFormat: string[];
  constraints: string[];
  dataset: LabDatasetInfo;
  sampleCases: LabSampleCase[];
  functionName: string;
  packages: string[];
  starterCode: string;
  referenceSolution: string;
  hints: string[];
  testHarnessCode: string;
}

export interface LabTestCaseResult {
  id: string;
  name: string;
  category: 'visible' | 'edge';
  passed: boolean;
  inputSummary: string;
  expected: string;
  actual: string;
  detail: string;
  error?: string;
  durationMs: number;
}

export interface LabRunResult {
  stdout: string;
  stderr: string;
  plots: string[];
  tests: LabTestCaseResult[];
  passedCount: number;
  totalCount: number;
  visiblePassed: number;
  visibleTotal: number;
  edgePassed: number;
  edgeTotal: number;
  runtimeOk: boolean;
  ranAt: number;
}

export interface LabAttemptState {
  code: string;
  lastResult?: LabRunResult;
  solved: boolean;
}
