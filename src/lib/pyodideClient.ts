import { VerificationCheck } from '../types/exam';
import { LabTestCaseResult } from '../types/lab';

export type PyodideStatus = 'idle' | 'loading' | 'ready' | 'running' | 'error';

export interface RunPythonResponse {
  stdout: string;
  stderr: string;
  plots: string[];
  checks: VerificationCheck[];
  runtimeOk: boolean;
}

export interface RunLabTestsResponse {
  stdout: string;
  stderr: string;
  plots: string[];
  tests: LabTestCaseResult[];
  runtimeOk: boolean;
}

interface PendingJob {
  resolve: (value: any) => void;
  reject: (reason?: any) => void;
  timer: ReturnType<typeof setTimeout>;
}

class PyodideClient {
  private worker: Worker | null = null;
  private reqCounter = 0;
  private pending = new Map<number, PendingJob>();
  private status: PyodideStatus = 'idle';
  private statusDetail = 'Python runtime loads on first run';
  private listeners = new Set<(status: PyodideStatus, detail: string) => void>();

  private setStatus(status: PyodideStatus, detail: string) {
    this.status = status;
    this.statusDetail = detail;
    this.listeners.forEach((fn) => fn(status, detail));
  }

  public getStatus(): { status: PyodideStatus; detail: string } {
    return { status: this.status, detail: this.statusDetail };
  }

  public subscribe(fn: (status: PyodideStatus, detail: string) => void): () => void {
    this.listeners.add(fn);
    fn(this.status, this.statusDetail);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;

    const worker = new Worker('/pyodide-worker.js');
    worker.onmessage = (ev) => {
      const data = ev.data;
      if (data.type === 'status') {
        this.setStatus(data.status, data.detail || '');
        return;
      }
      const job = this.pending.get(data.id);
      if (!job) return;
      clearTimeout(job.timer);
      this.pending.delete(data.id);
      if (data.ok) {
        this.setStatus('ready', 'Python runtime ready');
        job.resolve(data.result);
      } else {
        this.setStatus('error', data.error || 'Execution error');
        job.reject(new Error(data.error || 'Pyodide execution failed'));
      }
    };

    worker.onerror = (err) => {
      this.setStatus('error', err.message || 'Worker error');
      this.pending.forEach((job) => {
        clearTimeout(job.timer);
        job.reject(new Error(err.message || 'Pyodide worker crashed'));
      });
      this.pending.clear();
      this.worker = null;
    };

    this.worker = worker;
    return worker;
  }

  private post<T>(payload: Record<string, unknown>, timeoutMs = 45000): Promise<T> {
    const worker = this.ensureWorker();
    const id = ++this.reqCounter;
    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        this.resetWorker();
        reject(new Error('Execution timed out (infinite loop or heavy computation). Worker was reset.'));
      }, timeoutMs);

      this.pending.set(id, { resolve, reject, timer });
      worker.postMessage({ id, ...payload });
    });
  }

  public resetWorker() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.pending.forEach((job) => {
      clearTimeout(job.timer);
      job.reject(new Error('Worker reset'));
    });
    this.pending.clear();
    this.setStatus('idle', 'Runtime reset');
  }

  public async warmup(packages: string[] = ['numpy']): Promise<void> {
    this.setStatus('loading', 'Initializing Pyodide...');
    await this.post({ action: 'warmup', packages }, 90000);
  }

  public async runCode(
    code: string,
    packages: string[] = [],
    verifyCode = ''
  ): Promise<RunPythonResponse> {
    this.setStatus('running', 'Executing Python...');
    return this.post<RunPythonResponse>(
      { action: 'run', code, packages, verifyCode },
      60000
    );
  }

  public async runLabTests(
    code: string,
    packages: string[] = [],
    datasetSetupCode = '',
    testHarnessCode = ''
  ): Promise<RunLabTestsResponse> {
    this.setStatus('running', 'Running Python & automated tests...');
    return this.post<RunLabTestsResponse>(
      { action: 'run_lab_tests', code, packages, datasetSetupCode, testHarnessCode },
      75000
    );
  }

  public async verifySympy(userInput: string, expectedSympy: string): Promise<boolean> {
    try {
      const res = await this.post<{ equivalent: boolean }>(
        { action: 'verify_sympy', userInput, expectedSympy },
        30000
      );
      return Boolean(res?.equivalent);
    } catch {
      return false;
    }
  }
}

export const pyodideClient = new PyodideClient();
