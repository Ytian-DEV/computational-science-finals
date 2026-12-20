import { LabProblem } from '../../types/lab';
import { PYTHON_HARNESS_PRELUDE } from './harnessHelper';

export const LABS_6_TO_10: LabProblem[] = [
  // =========================================================================
  // L6: 60 Hz Power-Line Notch Filter & ECG Heart Rate Extraction
  // =========================================================================
  {
    id: 'L6',
    number: 6,
    shortTitle: 'ECG 60 Hz Notch Filter',
    title: 'Power-Line Notch Filter & ECG Heart Rate',
    subtitle: 'Band-Reject FFT Masking ($\\pm\\text{bw}$), Symmetric IFFT & BPM Extraction',
    difficulty: 'Intermediate',
    topicTags: ['Notch Filter', 'Band-Reject', 'Biomedical ECG', 'BPM'],
    professorTwist:
      'Instead of removing everything above a cutoff (low-pass), biomedical and audio labs ask for a **band-reject (notch) filter** that surgically excises 60 Hz (or 50 Hz) mains hum while keeping higher-frequency signal components intact, then extracts heart rate in beats per minute (BPM).',
    problemStatement:
      'An ECG recording (`ecg_hum.dat`) sampled at $f_s = 250\\text{ Hz}$ is corrupted by strong 60 Hz AC power-line interference. Implement `notch_filter_ecg(signal, fs=250.0, notch_freq=60.0, bw=2.0)` to:\n\n1. Compute `X = fft(signal)` and `freqs = fftfreq(N, d=1.0/fs)`.\n2. Zero out bins inside the symmetric notch band `np.abs(np.abs(freqs) - notch_freq) <= bw`.\n3. Reconstruct `cleaned = np.real(ifft(X_filt))`.\n4. Remove the mean of `cleaned`, locate the strongest positive-frequency peak inside the physiological heart-rate band **`0.5 <= f <= 3.5` Hz** (30–210 BPM), and convert to `heart_rate_bpm = 60.0 * f_peak`.\n5. Compute `notch_energy_removed_pct = 100.0 * (sum(x^2) - sum(cleaned^2)) / sum(x^2)`.',
    procedureSteps: [
      'Compute `freqs = fftfreq(N, d=1.0 / fs)` and `X = fft(signal)`.',
      'Build the notch mask `notch = np.abs(np.abs(freqs) - notch_freq) <= bw`, set `X_filt[notch] = 0.0`.',
      'Reconstruct `cleaned = np.real(ifft(X_filt))`.',
      'Run `fft(cleaned - np.mean(cleaned))`, restrict positive frequencies to `[0.5, 3.5]` Hz, pick the argmax, and multiply by `60.0` for BPM.',
      'Calculate percentage of total energy removed by the notch (`max(0.0, ...)`).',
    ],
    inputFormat: [
      '`signal`: 1D array-like voltage recording (mV).',
      '`fs`: Sampling rate in Hz (default `250.0`).',
      '`notch_freq`: Interference frequency to reject in Hz (default `60.0`).',
      '`bw`: Half-bandwidth around `notch_freq` in Hz (default `2.0`).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`cleaned` (`np.ndarray`): Notch-filtered real signal of length $N$.',
      '`heart_rate_bpm` (`float`): Extracted heart rate ($60 \\times f_{\\text{peak}}$).',
      '`notch_energy_removed_pct` (`float`): Percentage of total signal energy removed by the notch.',
    ],
    constraints: [
      'Filter both $+f_{\\text{notch}}$ and $-f_{\\text{notch}}$ using `np.abs(freqs)`.',
      'Search for `heart_rate_bpm` strictly inside $[0.5, 3.5]\\text{ Hz}$ so higher harmonics or residual noise do not fool the BPM detector.',
      'In the zero-hum edge case, `notch_energy_removed_pct` must be $\\approx 0.0\\%$.',
    ],
    dataset: {
      filename: 'ecg_hum.dat',
      columns: ['TimeSec', 'VoltageMV'],
      samplingInfo: '2500 samples (10.0 s), fs = 250.0 Hz, 60 Hz hum + 72 BPM ECG',
      previewRows: `0.000   0.0000
0.004   0.8312
0.008   0.6258
0.012  -0.7859
...`,
      setupCode: `import numpy as np
_fs = 250.0
_N = 2500
_t = np.arange(_N, dtype=float) / _fs
_ecg = 1.0 * np.sin(2 * np.pi * 1.2 * _t) + 0.35 * np.sin(2 * np.pi * 2.4 * _t) + 0.15 * np.sin(2 * np.pi * 15.0 * _t)
_hum = 0.8 * np.sin(2 * np.pi * 60.0 * _t)
np.savetxt("ecg_hum.dat", np.column_stack([_t, _ecg + _hum]), fmt=["%.4f", "%.6f"])`,
    },
    sampleCases: [
      {
        id: 'L6-S1',
        label: 'Sample 1 — 72 BPM ECG + 60 Hz Hum',
        inputDescription: 'N = 2000, fs = 250 Hz, 1.2 Hz heart wave (72 BPM) + 15 Hz QRS component + 60 Hz hum',
        inputCodePreview: 'res = notch_filter_ecg(sig, fs=250.0, notch_freq=60.0, bw=2.0)',
        expectedOutput: `{ heart_rate_bpm: 72.0000, notch_energy_removed_pct: 35.8025 }`,
        explanation: 'The 60 Hz hum is removed while preserving the 15 Hz feature and recovering 60 × 1.2 = 72 BPM.',
      },
      {
        id: 'L6-S2',
        label: 'Sample 2 — European 50 Hz Notch (fs = 200 Hz)',
        inputDescription: 'N = 1600, fs = 200 Hz, 1.5 Hz heart wave (90 BPM) + 50 Hz mains hum',
        inputCodePreview: 'res = notch_filter_ecg(sig, fs=200.0, notch_freq=50.0, bw=2.0)',
        expectedOutput: `{ heart_rate_bpm: 90.0000, notch_energy_removed_pct: 50.0000 }`,
        explanation: 'Tests parameterized notch_freq=50.0 and fs=200.0 rather than hardcoded 60 Hz / 250 Hz.',
      },
    ],
    functionName: 'notch_filter_ecg',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, ifft, fftfreq


def notch_filter_ecg(signal, fs=250.0, notch_freq=60.0, bw=2.0):
    """
    Apply a symmetric FFT notch filter and extract heart rate (BPM).

    Returns dict with:
        'cleaned', 'heart_rate_bpm', 'notch_energy_removed_pct'
    """
    x = np.asarray(signal, dtype=float).ravel()

    # TODO 1: Build symmetric notch mask: np.abs(np.abs(freqs) - notch_freq) <= bw
    # TODO 2: Reconstruct cleaned = np.real(ifft(X_filt))
    # TODO 3: Extract heart_rate_bpm from peak in [0.5, 3.5] Hz
    # TODO 4: Compute notch_energy_removed_pct
    return {
        "cleaned": x.copy(),
        "heart_rate_bpm": 0.0,
        "notch_energy_removed_pct": 0.0,
    }


if __name__ == "__main__":
    raw = np.loadtxt("ecg_hum.dat")
    res = notch_filter_ecg(raw[:, 1], fs=250.0, notch_freq=60.0, bw=2.0)
    print("Heart Rate (BPM):", round(res["heart_rate_bpm"], 2))
    print("Energy Removed (%):", round(res["notch_energy_removed_pct"], 2))
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, ifft, fftfreq


def notch_filter_ecg(signal, fs=250.0, notch_freq=60.0, bw=2.0):
    x = np.asarray(signal, dtype=float).ravel()
    n = len(x)
    X = fft(x)
    freqs = fftfreq(n, d=1.0 / float(fs))

    mask = np.abs(np.abs(freqs) - float(notch_freq)) <= float(bw)
    X_filt = X.copy()
    X_filt[mask] = 0.0

    cleaned = np.real(ifft(X_filt))

    # Extract heart rate strictly from [0.5, 3.5] Hz on zero-mean cleaned signal
    Xc = fft(cleaned - np.mean(cleaned))
    amp = (2.0 / n) * np.abs(Xc)
    hr_mask = (freqs >= 0.5) & (freqs <= 3.5)
    hr_freqs = freqs[hr_mask]
    hr_amp = amp[hr_mask]
    if len(hr_amp) == 0 or float(np.max(hr_amp)) < 1e-9:
        bpm = 0.0
    else:
        bpm = float(hr_freqs[int(np.argmax(hr_amp))] * 60.0)

    e_total = float(np.sum(x ** 2))
    e_clean = float(np.sum(cleaned ** 2))
    removed_pct = 0.0 if e_total == 0.0 else max(0.0, 100.0 * (e_total - e_clean) / e_total)

    return {
        "cleaned": cleaned,
        "heart_rate_bpm": bpm,
        "notch_energy_removed_pct": removed_pct,
    }


if __name__ == "__main__":
    raw = np.loadtxt("ecg_hum.dat")
    t, sig = raw[:, 0], raw[:, 1]
    res = notch_filter_ecg(sig, fs=250.0, notch_freq=60.0, bw=2.0)
    print("Heart Rate (BPM):", round(res["heart_rate_bpm"], 2))
    print("Energy Removed (%):", round(res["notch_energy_removed_pct"], 2))

    n = len(sig)
    f = fftfreq(n, d=1.0 / 250.0)
    pos = f > 0
    amp_raw = (2.0 / n) * np.abs(fft(sig))
    amp_cln = (2.0 / n) * np.abs(fft(res["cleaned"]))

    fig, axes = plt.subplots(3, 1, figsize=(10, 8))
    axes[0].plot(t[:500], sig[:500], color="silver", label="Raw + 60 Hz")
    axes[0].plot(t[:500], res["cleaned"][:500], color="crimson", linewidth=1.1, label="Notch Filtered")
    axes[0].legend()
    axes[0].set_title(f"ECG Signal (First 2 s) — Detected HR: {res['heart_rate_bpm']:.1f} BPM")
    axes[0].grid(alpha=0.3)

    axes[1].stem(f[pos], amp_raw[pos], markerfmt=" ", basefmt="-b")
    axes[1].set_xlim(0, 80)
    axes[1].set_title("Spectrum Before 60 Hz Notch")
    axes[1].grid(alpha=0.3)

    axes[2].stem(f[pos], amp_cln[pos], markerfmt=" ", basefmt="-g")
    axes[2].set_xlim(0, 80)
    axes[2].set_title("Spectrum After 60 Hz Notch")
    axes[2].set_xlabel("Frequency (Hz)")
    axes[2].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'A double `np.abs(...)` creates a symmetric notch at both `+notch_freq` and `-notch_freq`: `np.abs(np.abs(freqs) - notch_freq) <= bw`.',
      'Always restrict the BPM search with `(freqs >= 0.5) & (freqs <= 3.5)` and subtract the mean before computing the peak.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _t1(fn):
    fs = 250.0
    t = _np.arange(2500, dtype=float) / fs
    clean = 1.0 * _np.sin(2 * _np.pi * 1.2 * t) + 0.25 * _np.sin(2 * _np.pi * 15.0 * t)
    hum = 1.0 * _np.sin(2 * _np.pi * 60.0 * t)
    out = fn(clean + hum, fs=fs, notch_freq=60.0, bw=2.0)
    cln = _np.asarray(out["cleaned"], dtype=float)
    err = float(_np.max(_np.abs(cln - clean)))
    ok = err < 1e-6 and abs(out["heart_rate_bpm"] - 72.0) < 0.5 and 45.0 < out["notch_energy_removed_pct"] < 52.0
    return f"max|err|<1e-6, BPM=72.0, removed≈48.5%", f"max|err|={_fmt_val(err)}, BPM={_fmt_val(out['heart_rate_bpm'])}, removed={_fmt_val(out['notch_energy_removed_pct'])}%", ok, "Removes 60 Hz hum while preserving 15 Hz component and exact 72 BPM (10 s window)."

def _t2(fn):
    fs = 250.0
    t = _np.arange(2000, dtype=float) / fs
    clean = 1.2 * _np.sin(2 * _np.pi * 1.5 * t) + 0.4 * _np.sin(2 * _np.pi * 3.0 * t)
    hum = 0.9 * _np.sin(2 * _np.pi * 60.0 * t)
    out = fn(clean + hum, fs=fs, notch_freq=60.0, bw=2.0)
    cln = _np.asarray(out["cleaned"], dtype=float)
    err = float(_np.max(_np.abs(cln - clean)))
    ok = err < 1e-6 and abs(out["heart_rate_bpm"] - 90.0) < 0.5
    return f"max|err|<1e-6, BPM=90.0", f"max|err|={_fmt_val(err)}, BPM={_fmt_val(out['heart_rate_bpm'])}", ok, "90 BPM (1.5 Hz) with 2nd harmonic at 3.0 Hz."

def _t3(fn):
    raw = _np.loadtxt("ecg_hum.dat")
    t, sig = raw[:, 0], raw[:, 1]
    clean = 1.0 * _np.sin(2 * _np.pi * 1.2 * t) + 0.35 * _np.sin(2 * _np.pi * 2.4 * t) + 0.15 * _np.sin(2 * _np.pi * 15.0 * t)
    out = fn(sig, fs=250.0, notch_freq=60.0, bw=2.0)
    cln = _np.asarray(out["cleaned"], dtype=float)
    err = float(_np.max(_np.abs(cln - clean)))
    ok = err < 1e-3 and abs(out["heart_rate_bpm"] - 72.0) < 0.5 and 30.0 < out["notch_energy_removed_pct"] < 42.0
    return f"max|err|<1e-3, BPM=72.0, removed≈35.8%", f"max|err|={_fmt_val(err)}, BPM={_fmt_val(out['heart_rate_bpm'])}, removed={_fmt_val(out['notch_energy_removed_pct'])}%", ok, "Runs on pre-loaded ecg_hum.dat."

def _t4(fn):
    fs = 200.0
    t = _np.arange(1600, dtype=float) / fs
    clean = 1.0 * _np.sin(2 * _np.pi * 1.5 * t)
    hum = 1.0 * _np.sin(2 * _np.pi * 50.0 * t)
    out = fn(clean + hum, fs=fs, notch_freq=50.0, bw=2.0)
    cln = _np.asarray(out["cleaned"], dtype=float)
    err = float(_np.max(_np.abs(cln - clean)))
    ok = err < 1e-6 and abs(out["heart_rate_bpm"] - 90.0) < 0.5 and abs(out["notch_energy_removed_pct"] - 50.0) < 0.5
    return "max|err|<1e-6, BPM=90.0, removed=50.0%", f"max|err|={_fmt_val(err)}, BPM={_fmt_val(out['heart_rate_bpm'])}, removed={_fmt_val(out['notch_energy_removed_pct'])}%", ok, "European 50 Hz mains notch at fs=200 Hz."

def _t5(fn):
    fs = 250.0
    t = _np.arange(1000, dtype=float) / fs
    clean = 1.0 * _np.sin(2 * _np.pi * 1.0 * t)
    out = fn(clean, fs=fs, notch_freq=60.0, bw=2.0)
    cln = _np.asarray(out["cleaned"], dtype=float)
    err = float(_np.max(_np.abs(cln - clean)))
    ok = err < 1e-6 and abs(out["heart_rate_bpm"] - 60.0) < 0.5 and out["notch_energy_removed_pct"] < 1e-4
    return "max|err|<1e-6, BPM=60.0, removed=0.0%", f"max|err|={_fmt_val(err)}, BPM={_fmt_val(out['heart_rate_bpm'])}, removed={_fmt_val(out['notch_energy_removed_pct'])}%", ok, "Zero-hum clean ECG passes untouched."

def _t6(fn):
    fs = 250.0
    t = _np.arange(2001, dtype=float) / fs
    clean = 0.8 * _np.sin(2 * _np.pi * 1.25 * t)
    hum = 5.0 * _np.sin(2 * _np.pi * 60.0 * t)
    out = fn(clean + hum, fs=fs, notch_freq=60.0, bw=4.0)
    cln = _np.asarray(out["cleaned"], dtype=float)
    rms_err = float(_np.sqrt(_np.mean((cln - clean) ** 2)))
    ok = rms_err < 0.25 and abs(out["heart_rate_bpm"] - 75.0) < 8.0 and out["notch_energy_removed_pct"] > 95.0
    return "rms_err<0.25, BPM≈75.0, removed>95%", f"rms_err={_fmt_val(rms_err)}, BPM={_fmt_val(out['heart_rate_bpm'])}, removed={_fmt_val(out['notch_energy_removed_pct'])}%", ok, "Odd N=2001 with huge 5 mV 60 Hz hum dwarfing the 0.8 mV ECG."

_run_case("L6-1", "72 BPM ECG + 60 Hz Hum", "visible", "N=2000, fs=250Hz, notch=60Hz", "notch_filter_ecg", _t1)
_run_case("L6-2", "90 BPM + 2nd Harmonic", "visible", "N=2000, 1.5Hz + 3.0Hz + 60Hz hum", "notch_filter_ecg", _t2)
_run_case("L6-3", "Pre-Loaded ecg_hum.dat", "visible", "ecg_hum.dat (2000 rows)", "notch_filter_ecg", _t3)
_run_case("L6-4", "European 50 Hz Notch (fs=200)", "edge", "N=1600, fs=200Hz, notch=50Hz", "notch_filter_ecg", _t4)
_run_case("L6-5", "Zero-Hum Clean ECG", "edge", "N=1000, pure 60 BPM wave", "notch_filter_ecg", _t5)
_run_case("L6-6", "Odd N=2001 & Huge 5 mV Hum", "edge", "N=2001 (odd), 5mV hum vs 0.8mV ECG", "notch_filter_ecg", _t6)
`,
  },

  // =========================================================================
  // L7: Missing Sensor Dropout Imputation & FFT Recovery
  // =========================================================================
  {
    id: 'L7',
    number: 7,
    shortTitle: 'Gapped Sensor FFT',
    title: 'Missing Sensor Dropout Imputation & FFT',
    subtitle: 'Handling `NaN` and Sentinel (`-999.0`) Gaps via `np.interp` Before DFT',
    difficulty: 'Intermediate',
    topicTags: ['NaN Handling', 'np.interp', 'Data Cleaning', 'Sentinel Values'],
    professorTwist:
      'Passing even a single `NaN` into `scipy.fftpack.fft` turns the **entire** output spectrum into `NaN`! And leaving sentinel values like `-999.0` inside a weather column injects massive impulse spikes across all frequencies.',
    problemStatement:
      'Weather station logs (`sensor_dropouts.dat`) contain missing readings encoded either as `np.nan` or as a numeric `sentinel` code (default `-999.0`). Implement `analyze_gapped_sensor_fft(values, sentinel=-999.0, dt_days=1.0)` that:\n\n1. Identifies all invalid entries (`~np.isfinite(y)` or `y == sentinel`).\n2. Counts `gaps_repaired` as the number of invalid samples replaced.\n3. Repairs them with 1D linear interpolation using `np.interp(idx, valid_idx, y[valid_idx])` (which automatically flat-extrapolates leading/trailing edge dropouts!).\n4. Removes the mean of the imputed series (`imputed_mean`), runs FFT with `d=dt_days`, and extracts `dominant_period_days` and `dominant_amplitude`.',
    procedureSteps: [
      'Build boolean mask `invalid = (~np.isfinite(y)) | (np.isclose(y, sentinel))`.',
      'Set `gaps_repaired = int(np.sum(invalid))` and `valid = ~invalid`.',
      'If `gaps_repaired > 0`, interpolate: `y_clean[invalid] = np.interp(idx[invalid], idx[valid], y[valid])`.',
      'Compute `imputed_mean = float(np.mean(y_clean))`, subtract it, run `fft`, and find the dominant positive-frequency peak.',
    ],
    inputFormat: [
      '`values`: 1D array-like possibly containing `np.nan`, `np.inf`, or `sentinel`.',
      '`sentinel`: Missing-value sentinel float (default `-999.0`).',
      '`dt_days`: Sampling spacing in days (default `1.0`).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`gaps_repaired` (`int`): Total count of missing entries imputed.',
      '`dominant_period_days` (`float`): Period of the strongest AC component in days.',
      '`dominant_amplitude` (`float`): Physical amplitude in °C.',
      '`imputed_mean` (`float`): Arithmetic mean of the repaired series.',
    ],
    constraints: [
      'At least 2 valid observations exist in every test case.',
      'Dropouts may appear at index `0` (leading edge), `N-1` (trailing edge), or in consecutive multi-day blackouts.',
      'Zero missing entries must leave the signal untouched with `gaps_repaired = 0`.',
    ],
    dataset: {
      filename: 'sensor_dropouts.dat',
      columns: ['Day', 'TempC'],
      samplingInfo: '1460 daily samples (4 years) with NaN and -999.0 dropouts',
      previewRows: `0    15.0000
1    15.1721
2    -999.0000
3    15.5162
...`,
      setupCode: `import numpy as np
_N = 1460
_t = np.arange(_N, dtype=float)
_y = 15.0 + 10.0 * np.sin(2 * np.pi * _t / 365.0) + 2.0 * np.sin(2 * np.pi * _t / 182.5)
for _i in [2, 3, 50, 120, 121, 122, 400, 777, 1100, 1400]:
    _y[_i] = -999.0
for _i in [15, 250, 600, 900, 1350]:
    _y[_i] = np.nan
np.savetxt("sensor_dropouts.dat", np.column_stack([_t, _y]), fmt=["%d", "%.6f"])`,
    },
    sampleCases: [
      {
        id: 'L7-S1',
        label: 'Sample 1 — Mixed NaN & -999.0 Sentinels',
        inputDescription: 'N = 1460 days with 10 sentinel (-999.0) and 5 NaN dropouts',
        inputCodePreview: 'raw = np.loadtxt("sensor_dropouts.dat")\nres = analyze_gapped_sensor_fft(raw[:, 1], sentinel=-999.0)',
        expectedOutput: `{ gaps_repaired: 15, dominant_period_days: 365.0000, dominant_amplitude: 10.0000, imputed_mean: 15.0000 }`,
        explanation: 'All 15 corrupted points are smoothly bridged via np.interp before FFT, cleanly recovering the 365-day cycle.',
      },
      {
        id: 'L7-S2',
        label: 'Sample 2 — Leading & Trailing Edge Dropouts',
        inputDescription: 'Indices 0, 1 and N-2, N-1 are NaN / -999.0',
        inputCodePreview: 'res = analyze_gapped_sensor_fft(y, sentinel=-999.0)',
        expectedOutput: `{ gaps_repaired: 4, dominant_period_days: 365.0000, ... }`,
        explanation: 'np.interp gracefully clamps boundary gaps to the nearest valid reading.',
      },
    ],
    functionName: 'analyze_gapped_sensor_fft',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_gapped_sensor_fft(values, sentinel=-999.0, dt_days=1.0):
    """
    Repair NaN and sentinel dropouts via linear interpolation, then run FFT.

    Returns dict with:
        'gaps_repaired', 'dominant_period_days', 'dominant_amplitude', 'imputed_mean'
    """
    y = np.asarray(values, dtype=float).copy().ravel()

    # TODO 1: Detect invalid points (~np.isfinite or equal to sentinel)
    # TODO 2: Repair with np.interp using valid indices
    # TODO 3: Compute imputed_mean, subtract mean, run FFT with d=dt_days
    return {
        "gaps_repaired": 0,
        "dominant_period_days": 0.0,
        "dominant_amplitude": 0.0,
        "imputed_mean": 0.0,
    }


if __name__ == "__main__":
    raw = np.loadtxt("sensor_dropouts.dat")
    res = analyze_gapped_sensor_fft(raw[:, 1], sentinel=-999.0, dt_days=1.0)
    print("Result:", res)
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_gapped_sensor_fft(values, sentinel=-999.0, dt_days=1.0):
    y = np.asarray(values, dtype=float).copy().ravel()
    n = len(y)
    idx = np.arange(n)

    invalid = (~np.isfinite(y)) | np.isclose(y, float(sentinel))
    gaps_repaired = int(np.sum(invalid))
    valid = ~invalid

    if gaps_repaired > 0 and np.any(valid):
        y[invalid] = np.interp(idx[invalid], idx[valid], y[valid])

    imputed_mean = float(np.mean(y))
    centered = y - imputed_mean

    y_fft = fft(centered)
    freqs = fftfreq(n, d=float(dt_days))
    pos_f = freqs[1 : n // 2]
    pos_amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])

    if len(pos_amp) == 0 or float(np.max(pos_amp)) < 1e-9:
        return {
            "gaps_repaired": gaps_repaired,
            "dominant_period_days": 0.0,
            "dominant_amplitude": 0.0,
            "imputed_mean": imputed_mean,
        }

    k = int(np.argmax(pos_amp))
    return {
        "gaps_repaired": gaps_repaired,
        "dominant_period_days": float(1.0 / pos_f[k]),
        "dominant_amplitude": float(pos_amp[k]),
        "imputed_mean": imputed_mean,
    }


if __name__ == "__main__":
    raw = np.loadtxt("sensor_dropouts.dat")
    t, y_raw = raw[:, 0], raw[:, 1]
    res = analyze_gapped_sensor_fft(y_raw, sentinel=-999.0, dt_days=1.0)
    print("Result:", res)

    invalid = (~np.isfinite(y_raw)) | np.isclose(y_raw, -999.0)
    y_clean = y_raw.copy()
    idx = np.arange(len(y_clean))
    y_clean[invalid] = np.interp(idx[invalid], idx[~invalid], y_raw[~invalid])

    n = len(y_clean)
    f = fftfreq(n, d=1.0)[1 : n // 2]
    amp = (2.0 / n) * np.abs(fft(y_clean - np.mean(y_clean))[1 : n // 2])

    fig, axes = plt.subplots(2, 1, figsize=(10, 6))
    axes[0].plot(t, y_clean, color="royalblue", linewidth=0.9, label="Repaired Series")
    axes[0].scatter(t[invalid], y_clean[invalid], color="crimson", s=22, zorder=5, label="Imputed Gaps")
    axes[0].legend()
    axes[0].set_title(f"Gapped Sensor Recovery ({res['gaps_repaired']} gaps repaired)")
    axes[0].grid(alpha=0.3)

    axes[1].plot(1.0 / f, amp, color="seagreen", linewidth=1.2)
    axes[1].set_xlim(0, 500)
    axes[1].set_title("Recovered Period Spectrum")
    axes[1].set_xlabel("Period (Days)")
    axes[1].set_ylabel("Amplitude (°C)")
    axes[1].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'Always check `(~np.isfinite(y)) | np.isclose(y, float(sentinel))` because `np.nan == np.nan` is `False` in Python/NumPy!',
      '`np.interp(x_missing, x_valid, y_valid)` automatically handles leading and trailing edge gaps without raising an error.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _t1(fn):
    t = _np.arange(1460, dtype=float)
    y = 18.0 + 9.0 * _np.sin(2 * _np.pi * t / 365.0)
    for i in [10, 100, 300, 550, 900, 1200]:
        y[i] = _np.nan
    out = fn(y, sentinel=-999.0)
    exp = {"gaps_repaired": 6, "dominant_period_days": 365.0, "dominant_amplitude": 9.0, "imputed_mean": 18.0}
    ok = (
        out["gaps_repaired"] == 6
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 9.0) < 0.3
        and abs(out["imputed_mean"] - 18.0) < 0.3
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Scattered NaN dropouts repaired cleanly."

def _t2(fn):
    t = _np.arange(1460, dtype=float)
    y = 12.0 + 8.0 * _np.sin(2 * _np.pi * t / 365.0)
    for i in [20, 45, 700]:
        y[i] = -999.0
    for i in [200, 600, 1000]:
        y[i] = _np.nan
    out = fn(y, sentinel=-999.0)
    exp = {"gaps_repaired": 6, "dominant_period_days": 365.0, "dominant_amplitude": 8.0, "imputed_mean": 12.0}
    ok = (
        out["gaps_repaired"] == 6
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 8.0) < 0.3
        and abs(out["imputed_mean"] - 12.0) < 0.3
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Mixed sentinel -999.0 and NaN values."

def _t3(fn):
    raw = _np.loadtxt("sensor_dropouts.dat")
    out = fn(raw[:, 1], sentinel=-999.0)
    exp = {"gaps_repaired": 15, "dominant_period_days": 365.0, "dominant_amplitude": 10.0, "imputed_mean": 15.0}
    ok = (
        out["gaps_repaired"] == 15
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 10.0) < 0.4
        and abs(out["imputed_mean"] - 15.0) < 0.4
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Runs on pre-loaded sensor_dropouts.dat (15 missing points)."

def _t4(fn):
    t = _np.arange(1095, dtype=float)
    y = 10.0 + 7.5 * _np.sin(2 * _np.pi * t / 365.0)
    y[0] = _np.nan
    y[1] = -999.0
    y[-2] = _np.nan
    y[-1] = -999.0
    out = fn(y, sentinel=-999.0)
    exp = {"gaps_repaired": 4, "dominant_period_days": 365.0, "dominant_amplitude": 7.5, "imputed_mean": 10.0}
    ok = (
        out["gaps_repaired"] == 4
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 7.5) < 0.3
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Leading (index 0,1) and trailing (N-2,N-1) dropouts."

def _t5(fn):
    t = _np.arange(1460, dtype=float)
    y = 22.0 + 11.0 * _np.sin(2 * _np.pi * t / 365.0)
    y[500:507] = -99.0
    out = fn(y, sentinel=-99.0)
    exp = {"gaps_repaired": 7, "dominant_period_days": 365.0, "dominant_amplitude": 11.0, "imputed_mean": 22.0}
    ok = (
        out["gaps_repaired"] == 7
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 11.0) < 0.4
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Consecutive 7-day blackout with custom sentinel=-99.0."

def _t6(fn):
    t = _np.arange(730, dtype=float)
    y = 16.0 + 6.0 * _np.cos(2 * _np.pi * t / 365.0)
    out = fn(y, sentinel=-999.0)
    exp = {"gaps_repaired": 0, "dominant_period_days": 365.0, "dominant_amplitude": 6.0, "imputed_mean": 16.0}
    ok = (
        out["gaps_repaired"] == 0
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 6.0) < 0.05
        and abs(out["imputed_mean"] - 16.0) < 0.05
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Clean series with zero missing values."

_run_case("L7-1", "Scattered NaN Dropouts", "visible", "N=1460, 6 NaN gaps", "analyze_gapped_sensor_fft", _t1)
_run_case("L7-2", "Mixed -999.0 & NaN", "visible", "N=1460, 3 sentinels + 3 NaNs", "analyze_gapped_sensor_fft", _t2)
_run_case("L7-3", "Pre-Loaded sensor_dropouts.dat", "visible", "sensor_dropouts.dat (15 gaps)", "analyze_gapped_sensor_fft", _t3)
_run_case("L7-4", "Leading & Trailing Dropouts", "edge", "Indices 0,1 and N-2,N-1 invalid", "analyze_gapped_sensor_fft", _t4)
_run_case("L7-5", "7-Day Blackout (sentinel=-99)", "edge", "Consecutive slice [500:507]=-99", "analyze_gapped_sensor_fft", _t5)
_run_case("L7-6", "Zero Missing Values", "edge", "Clean signal, gaps_repaired=0", "analyze_gapped_sensor_fft", _t6)
`,
  },

  // =========================================================================
  // L8: Spectral Leakage & Hann Windowing for Closely Spaced Modes
  // =========================================================================
  {
    id: 'L8',
    number: 8,
    shortTitle: 'Hann Windowed Spectrum',
    title: 'Spectral Leakage & Hann Windowing',
    subtitle: 'Coherent Gain Correction (`2 * |X| / sum(w)`) & Separated Dual-Mode Peak Detection',
    difficulty: 'Advanced',
    topicTags: ['Hann Window', 'Spectral Leakage', 'Coherent Gain', 'Min Separation'],
    professorTwist:
      'When a finite recording does **not** span an exact integer number of cycles (e.g. $7.35\\text{ Hz}$ over $4\\text{ s}$), raw rectangular FFT smears energy into adjacent bins (spectral leakage), causing naive top-2 peak pickers to report two adjacent bins of the **same** peak! A Hann window + coherent gain correction + `min_sep_hz` solves this.',
    problemStatement:
      'Bridge accelerometer data (`bridge_accel.dat`, $f_s = 100\\text{ Hz}$) captures two closely spaced structural vibration modes whose frequencies do not align cleanly with FFT bins. Implement `analyze_windowed_spectrum(signal, fs=100.0, min_sep_hz=1.5)` that:\n\n1. Removes the DC mean: `y = signal - np.mean(signal)`.\n2. Multiplies by a Hann window: `w = np.hanning(N)` and computes `yw = y * w`.\n3. Applies **coherent gain correction** to the positive-frequency FFT magnitude so true physical amplitudes are preserved:\n   $$A[k] = \\frac{2\\,|X[k]|}{\\sum w}$$\n4. Selects the strongest positive-frequency peak `peak1`, then selects the strongest remaining peak `peak2` satisfying `|f - peak1_freq_hz| >= min_sep_hz`.\n5. Returns `peak1` and `peak2` ordered by **descending amplitude** (`peak1_amp >= peak2_amp`).',
    procedureSteps: [
      'Subtract mean from `signal` and multiply by `w = np.hanning(N)`.',
      'Compute `X = fft(y * w)` and `freqs = fftfreq(N, d=1.0 / fs)`.',
      'Take positive frequencies `1 : N // 2` and normalize using `amp = 2.0 * np.abs(X[1 : N // 2]) / np.sum(w)`.',
      'Find `i1 = np.argmax(amp)`.',
      'Mask candidates with `np.abs(pos_f - pos_f[i1]) >= min_sep_hz` and find the argmax of the masked array for `peak2`.',
    ],
    inputFormat: [
      '`signal`: 1D array-like acceleration signal.',
      '`fs`: Sampling frequency in Hz (default `100.0`).',
      '`min_sep_hz`: Minimum separation (Hz) required between peak 1 and peak 2 (default `1.5`).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`peak1_freq_hz` (`float`), `peak1_amp` (`float`), `peak2_freq_hz` (`float`), `peak2_amp` (`float`).',
    ],
    constraints: [
      'Coherent gain normalization must divide by **`np.sum(w)`** (NOT `N`), because `np.mean(np.hanning(N)) ≈ 0.5`!',
      'Using a raw rectangular window or omitting `min_sep_hz` fails on non-integer-cycle leakage tests.',
    ],
    dataset: {
      filename: 'bridge_accel.dat',
      columns: ['TimeSec', 'AccelG'],
      samplingInfo: '400 samples (4.0 s), fs = 100.0 Hz, non-integer-cycle modes 7.35 Hz & 11.65 Hz',
      previewRows: `0.00   0.0000
0.01   0.8921
0.02   1.4258
0.03   1.3847
...`,
      setupCode: `import numpy as np
_fs = 100.0
_N = 400
_t = np.arange(_N, dtype=float) / _fs
_y = 2.2 * np.sin(2 * np.pi * 7.35 * _t) + 0.9 * np.sin(2 * np.pi * 11.65 * _t)
np.savetxt("bridge_accel.dat", np.column_stack([_t, _y]), fmt=["%.3f", "%.6f"])`,
    },
    sampleCases: [
      {
        id: 'L8-S1',
        label: 'Sample 1 — Non-Integer-Cycle Leakage (7.35 Hz & 10.5 Hz)',
        inputDescription: 'N = 400, fs = 100 Hz (Δf = 0.25 Hz), strong 7.35 Hz (3.0 g) + weak 10.5 Hz (0.8 g)',
        inputCodePreview: 'res = analyze_windowed_spectrum(y, fs=100.0, min_sep_hz=1.5)',
        expectedOutput: `{ peak1_freq_hz: 7.2500, peak1_amp: 2.9500, peak2_freq_hz: 10.5000, peak2_amp: 0.8000 }`,
        explanation: '7.35 Hz falls between bins 7.25 and 7.50 Hz. Hann windowing suppresses sidelobes so the true 0.8 g peak at 10.5 Hz stands out cleanly.',
      },
    ],
    functionName: 'analyze_windowed_spectrum',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_windowed_spectrum(signal, fs=100.0, min_sep_hz=1.5):
    """
    Apply a Hann window with coherent gain correction and find top 2 separated peaks.

    Returns dict with:
        'peak1_freq_hz', 'peak1_amp', 'peak2_freq_hz', 'peak2_amp'
    """
    y = np.asarray(signal, dtype=float).ravel()

    # TODO 1: Subtract DC mean and multiply by np.hanning(len(y))
    # TODO 2: Compute positive-frequency FFT with amplitude = 2 * |X| / np.sum(w)
    # TODO 3: Find peak1 and the strongest peak2 at least min_sep_hz away from peak1
    return {
        "peak1_freq_hz": 0.0,
        "peak1_amp": 0.0,
        "peak2_freq_hz": 0.0,
        "peak2_amp": 0.0,
    }


if __name__ == "__main__":
    raw = np.loadtxt("bridge_accel.dat")
    res = analyze_windowed_spectrum(raw[:, 1], fs=100.0, min_sep_hz=1.5)
    print("Result:", res)
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_windowed_spectrum(signal, fs=100.0, min_sep_hz=1.5):
    y = np.asarray(signal, dtype=float).ravel()
    n = len(y)
    centered = y - np.mean(y)
    w = np.hanning(n)
    w_sum = float(np.sum(w))

    X = fft(centered * w)
    freqs = fftfreq(n, d=1.0 / float(fs))
    pos_f = freqs[1 : n // 2]
    pos_amp = (2.0 * np.abs(X[1 : n // 2])) / w_sum

    i1 = int(np.argmax(pos_amp))
    f1 = float(pos_f[i1])
    a1 = float(pos_amp[i1])

    sep_mask = np.abs(pos_f - f1) >= float(min_sep_hz)
    if np.any(sep_mask):
        cand_f = pos_f[sep_mask]
        cand_a = pos_amp[sep_mask]
        i2 = int(np.argmax(cand_a))
        f2 = float(cand_f[i2])
        a2 = float(cand_a[i2])
    else:
        f2, a2 = 0.0, 0.0

    return {
        "peak1_freq_hz": f1,
        "peak1_amp": a1,
        "peak2_freq_hz": f2,
        "peak2_amp": a2,
    }


if __name__ == "__main__":
    raw = np.loadtxt("bridge_accel.dat")
    t, sig = raw[:, 0], raw[:, 1]
    res = analyze_windowed_spectrum(sig, fs=100.0, min_sep_hz=1.5)
    print("Result:", res)

    n = len(sig)
    f = fftfreq(n, d=1.0 / 100.0)[1 : n // 2]
    rect_amp = (2.0 / n) * np.abs(fft(sig - np.mean(sig))[1 : n // 2])
    w = np.hanning(n)
    hann_amp = (2.0 / np.sum(w)) * np.abs(fft((sig - np.mean(sig)) * w)[1 : n // 2])

    fig, axes = plt.subplots(2, 1, figsize=(10, 6))
    axes[0].plot(t, sig, color="gray", alpha=0.6, label="Raw Signal")
    axes[0].plot(t, sig * w, color="royalblue", label="Hann-Windowed")
    axes[0].legend()
    axes[0].set_title("Bridge Acceleration: Rectangular vs Hann Taper")
    axes[0].grid(alpha=0.3)

    axes[1].plot(f, rect_amp, color="silver", linewidth=1.2, label="Rectangular FFT")
    axes[1].plot(f, hann_amp, color="crimson", linewidth=1.3, label="Hann Windowed FFT")
    axes[1].set_xlim(0, 25)
    axes[1].legend()
    axes[1].set_title("Spectral Leakage Reduction")
    axes[1].set_xlabel("Frequency (Hz)")
    axes[1].set_ylabel("Amplitude (g)")
    axes[1].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'A Hann window reduces peak height by roughly half (`sum(w) ≈ N / 2`). Dividing by `np.sum(w)` instead of `N` restores the exact physical amplitude.',
      'To exclude the first peak’s main lobe, filter with `np.abs(pos_f - f1) >= min_sep_hz` before finding `peak2`.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _t1(fn):
    fs = 100.0
    t = _np.arange(400, dtype=float) / fs
    y = 2.0 * _np.sin(2 * _np.pi * 8.0 * t) + 1.0 * _np.sin(2 * _np.pi * 14.0 * t)
    out = fn(y, fs=fs, min_sep_hz=1.5)
    exp = {"peak1_freq_hz": 8.0, "peak1_amp": 2.0, "peak2_freq_hz": 14.0, "peak2_amp": 1.0}
    ok = (
        abs(out["peak1_freq_hz"] - 8.0) <= 0.3
        and abs(out["peak1_amp"] - 2.0) <= 0.1
        and abs(out["peak2_freq_hz"] - 14.0) <= 0.3
        and abs(out["peak2_amp"] - 1.0) <= 0.1
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Coherent-gain normalization check on exact bin tones (8 Hz & 14 Hz)."

def _t2(fn):
    fs = 100.0
    t = _np.arange(400, dtype=float) / fs
    y = 3.0 * _np.sin(2 * _np.pi * 7.35 * t) + 0.8 * _np.sin(2 * _np.pi * 10.5 * t)
    out = fn(y, fs=fs, min_sep_hz=1.5)
    exp = {"peak1_freq_hz": 7.35, "peak1_amp": 3.0, "peak2_freq_hz": 10.5, "peak2_amp": 0.8}
    ok = (
        abs(out["peak1_freq_hz"] - 7.35) <= 0.4
        and abs(out["peak1_amp"] - 3.0) <= 0.5
        and abs(out["peak2_freq_hz"] - 10.5) <= 0.4
        and abs(out["peak2_amp"] - 0.8) <= 0.2
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Non-integer-cycle leakage test (7.35 Hz & 10.5 Hz)."

def _t3(fn):
    raw = _np.loadtxt("bridge_accel.dat")
    out = fn(raw[:, 1], fs=100.0, min_sep_hz=1.5)
    exp = {"peak1_freq_hz": 7.35, "peak1_amp": 2.2, "peak2_freq_hz": 11.65, "peak2_amp": 0.9}
    ok = (
        abs(out["peak1_freq_hz"] - 7.35) <= 0.4
        and abs(out["peak1_amp"] - 2.2) <= 0.4
        and abs(out["peak2_freq_hz"] - 11.65) <= 0.4
        and abs(out["peak2_amp"] - 0.9) <= 0.25
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Runs on pre-loaded bridge_accel.dat."

def _t4(fn):
    fs = 100.0
    t = _np.arange(400, dtype=float) / fs
    y = 4.0 * _np.sin(2 * _np.pi * 12.45 * t) + 0.5 * _np.sin(2 * _np.pi * 20.0 * t)
    out = fn(y, fs=fs, min_sep_hz=3.0)
    exp = {"peak1_freq_hz": 12.45, "peak1_amp": 4.0, "peak2_freq_hz": 20.0, "peak2_amp": 0.5}
    ok = (
        abs(out["peak1_freq_hz"] - 12.45) <= 0.4
        and abs(out["peak2_freq_hz"] - 20.0) <= 0.4
        and abs(out["peak2_amp"] - 0.5) <= 0.15
        and abs(out["peak1_freq_hz"] - out["peak2_freq_hz"]) >= 3.0
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Severe sidelobe smear requires min_sep_hz=3.0 suppression."

def _t5(fn):
    fs = 200.0
    t = _np.arange(800, dtype=float) / fs
    y = 50.0 + 2.5 * _np.sin(2 * _np.pi * 25.0 * t) + 1.2 * _np.cos(2 * _np.pi * 40.0 * t)
    out = fn(y, fs=fs, min_sep_hz=2.0)
    exp = {"peak1_freq_hz": 25.0, "peak1_amp": 2.5, "peak2_freq_hz": 40.0, "peak2_amp": 1.2}
    ok = (
        abs(out["peak1_freq_hz"] - 25.0) <= 0.4
        and abs(out["peak1_amp"] - 2.5) <= 0.15
        and abs(out["peak2_freq_hz"] - 40.0) <= 0.4
        and abs(out["peak2_amp"] - 1.2) <= 0.1
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Custom fs=200 Hz with +50.0 DC offset."

def _t6(fn):
    fs = 100.0
    t = _np.arange(501, dtype=float) / fs
    y = 1.8 * _np.sin(2 * _np.pi * 10.0 * t) + 1.1 * _np.sin(2 * _np.pi * 18.0 * t)
    out = fn(y, fs=fs, min_sep_hz=2.0)
    exp = {"peak1_freq_hz": 10.0, "peak1_amp": 1.8, "peak2_freq_hz": 18.0, "peak2_amp": 1.1}
    ok = (
        abs(out["peak1_freq_hz"] - 10.0) <= 0.4
        and abs(out["peak1_amp"] - 1.8) <= 0.2
        and abs(out["peak2_freq_hz"] - 18.0) <= 0.4
        and abs(out["peak2_amp"] - 1.1) <= 0.2
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Odd signal length (N=501)."

_run_case("L8-1", "Clean Dual Tone (8 & 14 Hz)", "visible", "N=400, fs=100Hz, coherent gain", "analyze_windowed_spectrum", _t1)
_run_case("L8-2", "Leakage (7.35 & 10.5 Hz)", "visible", "N=400, non-integer cycles", "analyze_windowed_spectrum", _t2)
_run_case("L8-3", "Pre-Loaded bridge_accel.dat", "visible", "bridge_accel.dat (400 rows)", "analyze_windowed_spectrum", _t3)
_run_case("L8-4", "Strong Smear (min_sep=3.0 Hz)", "edge", "12.45 Hz (4.0) + 20 Hz (0.5)", "analyze_windowed_spectrum", _t4)
_run_case("L8-5", "fs=200 Hz & +50 DC Offset", "edge", "N=800, 25 Hz & 40 Hz", "analyze_windowed_spectrum", _t5)
_run_case("L8-6", "Odd Signal Length (N=501)", "edge", "N=501, 10 Hz & 18 Hz", "analyze_windowed_spectrum", _t6)
`,
  },

  // =========================================================================
  // L9: Parseval's Theorem & Seismic Frequency-Band Energy
  // =========================================================================
  {
    id: 'L9',
    number: 9,
    shortTitle: "Parseval's Band Energy",
    title: "Parseval's Theorem & Seismic Band Energy",
    subtitle: 'Time vs. Frequency Energy Conservation & Low / Mid / High Band Breakdown',
    difficulty: 'Advanced',
    topicTags: ["Parseval's Theorem", 'Nyquist Bin', 'Seismic Bands', 'Energy %'],
    professorTwist:
      'Computational science finals love numerical verification checks! Here you verify **Parseval’s theorem** $\\sum |x[n]|^2 = \\frac{1}{N} \\sum |X[k]|^2$ on the zero-mean signal and compute exact percentage energy inside Low, Mid, and High frequency bands without double-counting DC or Nyquist bins.',
    problemStatement:
      'Analyze a seismograph trace (`seismic_event.dat`, $f_s = 50\\text{ Hz}$) using **Parseval’s energy theorem**. Subtract the mean (`y = signal - np.mean(signal)`), compute:\n\n- `time_energy` $= \\sum_{n=0}^{N-1} y[n]^2$\n- `freq_energy` $= \\frac{1}{N} \\sum_{k=0}^{N-1} |X[k]|^2$\n- `parseval_rel_error` $= \\frac{|\\text{time\\_energy} - \\text{freq\\_energy}|}{\\text{time\\_energy}}$ (`0.0` if zero energy)\n\nThen partition the **full two-sided** FFT energy $E[k] = |X[k]|^2 / N$ by `|freqs|` into three bands:\n- **Low**: `0 < |f| < low_max`\n- **Mid**: `low_max <= |f| < mid_max`\n- **High**: `|f| >= mid_max` (this naturally includes the single Nyquist bin on even $N$ with zero double-counting!)\n\nReturn percentages `low_pct`, `mid_pct`, `high_pct` summing to `100.0` (or all `0.0` for a constant signal).',
    procedureSteps: [
      'Subtract mean: `y = signal - np.mean(signal)`.',
      'Compute `X = fft(y)` and `freqs = fftfreq(N, d=1.0 / fs)`.',
      'Compute `time_energy = sum(y**2)`, `bin_energy = (np.abs(X)**2) / N`, `freq_energy = sum(bin_energy)`.',
      'Using `af = np.abs(freqs)` over the **full** two-sided spectrum, sum `bin_energy` in Low (`0 < af < low_max`), Mid (`low_max <= af < mid_max`), and High (`af >= mid_max`).',
      'Divide each band energy by `freq_energy` and multiply by `100.0`.',
    ],
    inputFormat: [
      '`signal`: 1D array-like seismograph readings.',
      '`fs`: Sampling rate in Hz (default `50.0`).',
      '`low_max`: Upper bound of Low band in Hz (default `5.0`).',
      '`mid_max`: Upper bound of Mid band in Hz (default `15.0`).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`time_energy`, `freq_energy`, `parseval_rel_error`, `low_pct`, `mid_pct`, `high_pct` (all `float`).',
    ],
    constraints: [
      'Verify exact energy on the **Nyquist frequency** `(-1)^n` for even $N$: if you naively doubled all positive bins including Nyquist, `high_pct` would be `200%`!',
      'Pure constant signal (zero AC energy) must return `0.0` for all 6 numeric fields.',
    ],
    dataset: {
      filename: 'seismic_event.dat',
      columns: ['TimeSec', 'VelocityMMs'],
      samplingInfo: '500 samples (10.0 s), fs = 50.0 Hz, Low (2 Hz) / Mid (10 Hz) / High (20 Hz)',
      previewRows: `0.00   0.0000
0.02   1.9087
0.04   1.4840
0.06  -0.3121
...`,
      setupCode: `import numpy as np
_fs = 50.0
_N = 500
_t = np.arange(_N, dtype=float) / _fs
_y = 1.0 * np.sin(2 * np.pi * 2.0 * _t) + 1.0 * np.sin(2 * np.pi * 10.0 * _t) + 1.0 * np.sin(2 * np.pi * 20.0 * _t)
np.savetxt("seismic_event.dat", np.column_stack([_t, _y]), fmt=["%.3f", "%.6f"])`,
    },
    sampleCases: [
      {
        id: 'L9-S1',
        label: 'Sample 1 — Equal 3-Band Seismic Mix',
        inputDescription: 'N = 500, fs = 50 Hz, equal-amplitude sines at 2 Hz (Low), 10 Hz (Mid), 20 Hz (High)',
        inputCodePreview: 'res = analyze_parseval_bands(sig, fs=50.0, low_max=5.0, mid_max=15.0)',
        expectedOutput: `{ time_energy: 750.0000, freq_energy: 750.0000, parseval_rel_error: 0.0000, low_pct: 33.3333, mid_pct: 33.3333, high_pct: 33.3333 }`,
        explanation: 'Each unit sine has energy N/2 = 250, so total energy is 750 and each band gets exactly 1/3 (33.33%).',
      },
      {
        id: 'L9-S2',
        label: 'Sample 2 — Pure Nyquist Alternating Wave (-1)^n',
        inputDescription: 'N = 100 (even), fs = 50 Hz, y = (-1)^n at f = 25 Hz (Nyquist)',
        inputCodePreview: 'y = (-1.0) ** np.arange(100)\nres = analyze_parseval_bands(y, fs=50.0)',
        expectedOutput: `{ time_energy: 100.0000, freq_energy: 100.0000, parseval_rel_error: 0.0000, low_pct: 0.0000, mid_pct: 0.0000, high_pct: 100.0000 }`,
        explanation: 'Catches the classic bug of doubling the Nyquist bin when summing single-sided spectra.',
      },
    ],
    functionName: 'analyze_parseval_bands',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_parseval_bands(signal, fs=50.0, low_max=5.0, mid_max=15.0):
    """
    Verify Parseval's theorem and compute Low/Mid/High band energy percentages.

    Returns dict with:
        'time_energy', 'freq_energy', 'parseval_rel_error',
        'low_pct', 'mid_pct', 'high_pct'
    """
    y = np.asarray(signal, dtype=float).ravel()
    y = y - np.mean(y)

    # TODO 1: Compute time_energy = sum(y**2) and freq_energy = sum(|fft(y)|**2) / N
    # TODO 2: Handle zero-energy (constant) signal
    # TODO 3: Use two-sided |freqs| to split bin_energy into Low / Mid / High percentages
    return {
        "time_energy": 0.0,
        "freq_energy": 0.0,
        "parseval_rel_error": 0.0,
        "low_pct": 0.0,
        "mid_pct": 0.0,
        "high_pct": 0.0,
    }


if __name__ == "__main__":
    raw = np.loadtxt("seismic_event.dat")
    res = analyze_parseval_bands(raw[:, 1], fs=50.0, low_max=5.0, mid_max=15.0)
    print("Result:", res)
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_parseval_bands(signal, fs=50.0, low_max=5.0, mid_max=15.0):
    y = np.asarray(signal, dtype=float).ravel()
    y = y - np.mean(y)
    n = len(y)

    time_energy = float(np.sum(y ** 2))
    X = fft(y)
    freqs = fftfreq(n, d=1.0 / float(fs))
    bin_energy = (np.abs(X) ** 2) / n
    freq_energy = float(np.sum(bin_energy))

    if time_energy < 1e-18:
        return {
            "time_energy": 0.0,
            "freq_energy": 0.0,
            "parseval_rel_error": 0.0,
            "low_pct": 0.0,
            "mid_pct": 0.0,
            "high_pct": 0.0,
        }

    rel_err = abs(time_energy - freq_energy) / time_energy
    af = np.abs(freqs)

    low_e = float(np.sum(bin_energy[(af > 0.0) & (af < float(low_max))]))
    mid_e = float(np.sum(bin_energy[(af >= float(low_max)) & (af < float(mid_max))]))
    high_e = float(np.sum(bin_energy[af >= float(mid_max)]))

    return {
        "time_energy": time_energy,
        "freq_energy": freq_energy,
        "parseval_rel_error": float(rel_err),
        "low_pct": 100.0 * low_e / freq_energy,
        "mid_pct": 100.0 * mid_e / freq_energy,
        "high_pct": 100.0 * high_e / freq_energy,
    }


if __name__ == "__main__":
    raw = np.loadtxt("seismic_event.dat")
    t, sig = raw[:, 0], raw[:, 1]
    res = analyze_parseval_bands(sig, fs=50.0, low_max=5.0, mid_max=15.0)
    print("Result:", res)

    fig, axes = plt.subplots(1, 2, figsize=(10, 3.6))
    axes[0].plot(t[:200], sig[:200], color="navy", linewidth=0.9)
    axes[0].set_title("Seismic Trace (First 4 s)")
    axes[0].set_xlabel("Time (s)")
    axes[0].grid(alpha=0.3)

    axes[1].bar(["Low (<5 Hz)", "Mid (5–15 Hz)", "High (>=15 Hz)"],
                [res["low_pct"], res["mid_pct"], res["high_pct"]],
                color=["royalblue", "darkorange", "crimson"])
    axes[1].set_ylim(0, 100)
    axes[1].set_ylabel("Energy Share (%)")
    axes[1].set_title("Parseval Band Energy Distribution")
    axes[1].grid(axis="y", alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'Summing `(np.abs(X) ** 2) / n` over the **full two-sided** `freqs` array handles both odd and even $N$ and the Nyquist bin automatically with zero special cases.',
      'Check `if time_energy < 1e-18:` to guard against constant/flatline signals.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _t1(fn):
    fs = 50.0
    t = _np.arange(500, dtype=float) / fs
    y = _np.sin(2*_np.pi*2.0*t) + _np.sin(2*_np.pi*10.0*t) + _np.sin(2*_np.pi*20.0*t)
    out = fn(y, fs=fs, low_max=5.0, mid_max=15.0)
    exp = {"time_energy": 750.0, "freq_energy": 750.0, "parseval_rel_error": 0.0, "low_pct": 33.3333, "mid_pct": 33.3333, "high_pct": 33.3333}
    ok = (
        abs(out["time_energy"] - 750.0) < 1e-4
        and out["parseval_rel_error"] < 1e-10
        and abs(out["low_pct"] - 100/3) < 0.1
        and abs(out["mid_pct"] - 100/3) < 0.1
        and abs(out["high_pct"] - 100/3) < 0.1
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Equal-energy 3-band seismic mix (2, 10, 20 Hz)."

def _t2(fn):
    fs = 50.0
    t = _np.arange(500, dtype=float) / fs
    y = 12.0 + 3.0 * _np.sin(2*_np.pi*10.0*t) + 1.0 * _np.sin(2*_np.pi*2.0*t)
    out = fn(y, fs=fs, low_max=5.0, mid_max=15.0)
    exp = {"time_energy": 2500.0, "freq_energy": 2500.0, "parseval_rel_error": 0.0, "low_pct": 10.0, "mid_pct": 90.0, "high_pct": 0.0}
    ok = (
        abs(out["time_energy"] - 2500.0) < 1e-4
        and out["parseval_rel_error"] < 1e-10
        and abs(out["low_pct"] - 10.0) < 0.1
        and abs(out["mid_pct"] - 90.0) < 0.1
        and abs(out["high_pct"]) < 0.01
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Mid-dominant tremor (90% Mid / 10% Low) with +12.0 DC offset."

def _t3(fn):
    raw = _np.loadtxt("seismic_event.dat")
    out = fn(raw[:, 1], fs=50.0, low_max=5.0, mid_max=15.0)
    exp = {"time_energy": 750.0, "freq_energy": 750.0, "parseval_rel_error": 0.0, "low_pct": 33.3333, "mid_pct": 33.3333, "high_pct": 33.3333}
    ok = (
        abs(out["time_energy"] - 750.0) < 0.1
        and out["parseval_rel_error"] < 1e-10
        and abs(out["low_pct"] - 100/3) < 0.2
        and abs(out["mid_pct"] - 100/3) < 0.2
        and abs(out["high_pct"] - 100/3) < 0.2
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Runs on pre-loaded seismic_event.dat."

def _t4(fn):
    y = (-1.0) ** _np.arange(100, dtype=float)
    out = fn(y, fs=50.0, low_max=5.0, mid_max=15.0)
    exp = {"time_energy": 100.0, "freq_energy": 100.0, "parseval_rel_error": 0.0, "low_pct": 0.0, "mid_pct": 0.0, "high_pct": 100.0}
    ok = (
        abs(out["time_energy"] - 100.0) < 1e-6
        and out["parseval_rel_error"] < 1e-10
        and abs(out["low_pct"]) < 1e-6
        and abs(out["mid_pct"]) < 1e-6
        and abs(out["high_pct"] - 100.0) < 1e-6
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Exact Nyquist (-1)^n on even N=100 catches Nyquist double-counting!"

def _t5(fn):
    fs = 50.0
    t = _np.arange(501, dtype=float) / fs
    y = 2.0 * _np.sin(2*_np.pi*3.0*t) + 2.0 * _np.sin(2*_np.pi*12.0*t)
    out = fn(y, fs=fs, low_max=8.0, mid_max=18.0)
    s = out["low_pct"] + out["mid_pct"] + out["high_pct"]
    ok = out["parseval_rel_error"] < 1e-10 and abs(s - 100.0) < 1e-6 and 48.0 < out["low_pct"] < 52.0 and 48.0 < out["mid_pct"] < 52.0
    return "parseval_err<1e-10, sum=100.0%, low≈50%, mid≈50%", _fmt_val(out), ok, "Odd N=501 with custom band cutoffs (8 Hz, 18 Hz)."

def _t6(fn):
    y = _np.full(200, 42.0)
    out = fn(y, fs=50.0)
    exp = {"time_energy": 0.0, "freq_energy": 0.0, "parseval_rel_error": 0.0, "low_pct": 0.0, "mid_pct": 0.0, "high_pct": 0.0}
    ok = all(abs(out[k]) < 1e-12 for k in exp)
    return _fmt_val(exp), _fmt_val(out), ok, "Pure constant zero-AC signal must return all 0.0 without NaN."

_run_case("L9-1", "Equal 3-Band Mix (2/10/20 Hz)", "visible", "N=500, fs=50Hz", "analyze_parseval_bands", _t1)
_run_case("L9-2", "Mid-Dominant + DC Offset", "visible", "N=500, 90% Mid / 10% Low, DC=+12", "analyze_parseval_bands", _t2)
_run_case("L9-3", "Pre-Loaded seismic_event.dat", "visible", "seismic_event.dat (500 rows)", "analyze_parseval_bands", _t3)
_run_case("L9-4", "Exact Nyquist (-1)^n Check", "edge", "N=100 (even), pure 25 Hz Nyquist", "analyze_parseval_bands", _t4)
_run_case("L9-5", "Odd N=501 & Custom Cutoffs", "edge", "N=501, low_max=8, mid_max=18", "analyze_parseval_bands", _t5)
_run_case("L9-6", "Pure Constant Signal", "edge", "N=200, constant 42.0", "analyze_parseval_bands", _t6)
`,
  },

  // =========================================================================
  // L10: Multi-Column Climate Matrix & Nyquist Aliasing Capstone
  // =========================================================================
  {
    id: 'L10',
    number: 10,
    shortTitle: 'Multi-Col & Aliasing',
    title: 'Multi-Column Matrix & Nyquist Aliasing Capstone',
    subtitle: 'Column Selection, Subsampling Stride, Nyquist Limit & Aliasing Detection',
    difficulty: 'Advanced',
    topicTags: ['Capstone', 'Nyquist Theorem', 'Subsampling', '7-Col Matrix'],
    professorTwist:
      'The ultimate synthesis of last year’s exam: switch columns inside a multi-column weather matrix (`TempAvg`, `TempMin`, `TempMax`, `Humidity`), downsample with `stride` (e.g., logging once every 5 days), and programmatically detect whether a target period falls below the Nyquist minimum resolvable period $2 \\cdot \\Delta t_{\\text{eff}}$.',
    problemStatement:
      'A smart-farm microclimate station logs 7 columns daily in `farm_microclimate.dat`:\n`[Year, Month, Day, TempAvg, TempMin, TempMax, Humidity]`.\n\nImplement `analyze_multicolumn_subsampled_fft(data, col_idx=3, dt_days=1.0, stride=1, target_period_days=365.0)` that:\n\n1. Slices column `col_idx` and downsamples every `stride`-th row: `y = data[::stride, col_idx]`.\n2. Computes:\n   - `n_samples = len(y)`\n   - `effective_dt_days = dt_days * stride`\n   - `nyquist_freq = 0.5 / effective_dt_days` (cycles/day)\n   - `min_resolvable_period_days = 2.0 * effective_dt_days`\n   - `is_target_aliased = bool(target_period_days < min_resolvable_period_days)`\n3. Centers `y`, runs FFT with `d=effective_dt_days`, and extracts `dominant_period_days` and `dominant_amplitude`.',
    procedureSteps: [
      'Slice `y = np.asarray(data, dtype=float)[::int(stride), int(col_idx)]`.',
      'Compute `effective_dt_days = float(dt_days) * int(stride)`.',
      'Compute `nyquist_freq = 0.5 / effective_dt_days` and `min_resolvable_period_days = 2.0 * effective_dt_days`.',
      'Flag `is_target_aliased = bool(float(target_period_days) < min_resolvable_period_days)` (strict `<`: a period **equal** to the Nyquist period is right on the boundary and NOT aliased!).',
      'Center `y`, call `fft(y - mean)` and `fftfreq(len(y), d=effective_dt_days)`, and pick the strongest positive-frequency peak.',
    ],
    inputFormat: [
      '`data`: 2D NumPy array of shape $(N, 7)$ (`[Year, Month, Day, TempAvg, TempMin, TempMax, Humidity]`).',
      '`col_idx`: Column index to analyze (`3`–`6`, default `3`).',
      '`dt_days`: Base sampling interval in days (default `1.0`).',
      '`stride`: Integer downsampling stride $\\ge 1$ (default `1`).',
      '`target_period_days`: Target period to check for aliasing (default `365.0`).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`n_samples`, `effective_dt_days`, `nyquist_freq`, `min_resolvable_period_days`, `is_target_aliased`, `dominant_period_days`, `dominant_amplitude`.',
    ],
    constraints: [
      'Exact Nyquist boundary test: when `target_period_days == 2.0 * effective_dt_days`, `is_target_aliased` must be `False`.',
      'Works for any `col_idx`, `stride >= 1`, `dt_days > 0`, and even or odd subsampled length.',
    ],
    dataset: {
      filename: 'farm_microclimate.dat',
      columns: ['Year', 'Month', 'Day', 'TempAvg', 'TempMin', 'TempMax', 'Humidity'],
      samplingInfo: '1825 daily rows (5 years), 7 columns, base dt = 1.0 day',
      previewRows: `2020  1  1  26.00  22.00  30.00  78.00
2020  1  2  26.07  22.08  30.10  78.21
2020  1  3  26.14  22.16  30.20  78.41
...`,
      setupCode: `import numpy as np
_N = 1825
_t = np.arange(_N, dtype=float)
_yr = 2020 + (_t // 365)
_mo = np.clip(1 + ((_t % 365) // 30.44).astype(int), 1, 12)
_da = 1 + (_t % 30).astype(int)
_tavg = 26.0 + 4.0 * np.sin(2 * np.pi * _t / 365.0)
_tmin = 22.0 + 4.5 * np.sin(2 * np.pi * _t / 365.0)
_tmax = 30.0 + 5.8 * np.sin(2 * np.pi * _t / 182.5)
_hum = 78.0 + 12.0 * np.sin(2 * np.pi * _t / 365.0) + 3.0 * np.sin(2 * np.pi * _t / 91.25)
np.savetxt("farm_microclimate.dat", np.column_stack([_yr, _mo, _da, _tavg, _tmin, _tmax, _hum]), fmt=["%d", "%d", "%d", "%.5f", "%.5f", "%.5f", "%.5f"])`,
    },
    sampleCases: [
      {
        id: 'L10-S1',
        label: 'Sample 1 — Column 5 (TempMax) Semi-Annual Cycle',
        inputDescription: 'farm_microclimate.dat, col_idx=5, dt_days=1.0, stride=1, target=182.5d',
        inputCodePreview: 'res = analyze_multicolumn_subsampled_fft(data, col_idx=5, dt_days=1.0, stride=1, target_period_days=182.5)',
        expectedOutput: `{ n_samples: 1825, effective_dt_days: 1.0000, nyquist_freq: 0.5000, min_resolvable_period_days: 2.0000, is_target_aliased: False, dominant_period_days: 182.5000, dominant_amplitude: 5.8000 }`,
        explanation: 'TempMax oscillates strongly every 182.5 days with amplitude 5.8°C, well above the 2-day Nyquist limit.',
      },
      {
        id: 'L10-S2',
        label: 'Sample 2 — Aliasing Alert (stride=5, target=7.0d)',
        inputDescription: 'Sampling every 5 days (min resolvable = 10d) while checking a 7-day cycle',
        inputCodePreview: 'res = analyze_multicolumn_subsampled_fft(data, col_idx=3, dt_days=1.0, stride=5, target_period_days=7.0)',
        expectedOutput: `{ effective_dt_days: 5.0000, nyquist_freq: 0.1000, min_resolvable_period_days: 10.0000, is_target_aliased: True, ... }`,
        explanation: 'Because 7.0 < 2 × 5.0 = 10.0 days, a weekly cycle cannot be resolved without aliasing.',
      },
    ],
    functionName: 'analyze_multicolumn_subsampled_fft',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_multicolumn_subsampled_fft(
    data, col_idx=3, dt_days=1.0, stride=1, target_period_days=365.0
):
    """
    Analyze a chosen column with subsampling stride and check Nyquist aliasing.
    """
    arr = np.asarray(data, dtype=float)
    y = arr[:: int(stride), int(col_idx)]

    # TODO 1: Compute n_samples, effective_dt_days, nyquist_freq, min_resolvable_period_days
    # TODO 2: Compute is_target_aliased (strictly target_period_days < min_resolvable_period_days)
    # TODO 3: Remove mean, run FFT with d=effective_dt_days, extract dominant period & amplitude
    return {
        "n_samples": len(y),
        "effective_dt_days": float(dt_days) * int(stride),
        "nyquist_freq": 0.0,
        "min_resolvable_period_days": 0.0,
        "is_target_aliased": False,
        "dominant_period_days": 0.0,
        "dominant_amplitude": 0.0,
    }


if __name__ == "__main__":
    data = np.loadtxt("farm_microclimate.dat")
    res = analyze_multicolumn_subsampled_fft(
        data, col_idx=5, dt_days=1.0, stride=1, target_period_days=182.5
    )
    print("Result:", res)
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_multicolumn_subsampled_fft(
    data, col_idx=3, dt_days=1.0, stride=1, target_period_days=365.0
):
    arr = np.asarray(data, dtype=float)
    st = int(stride)
    y = arr[::st, int(col_idx)]
    n = len(y)

    eff_dt = float(dt_days) * st
    nyquist_freq = 0.5 / eff_dt
    min_period = 2.0 * eff_dt
    is_aliased = bool(float(target_period_days) < min_period)

    centered = y - np.mean(y)
    y_fft = fft(centered)
    freqs = fftfreq(n, d=eff_dt)
    pos_f = freqs[1 : n // 2]
    pos_amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])

    if len(pos_amp) == 0 or float(np.max(pos_amp)) < 1e-9:
        dom_p, dom_a = 0.0, 0.0
    else:
        idx = int(np.argmax(pos_amp))
        dom_p = float(1.0 / pos_f[idx])
        dom_a = float(pos_amp[idx])

    return {
        "n_samples": int(n),
        "effective_dt_days": eff_dt,
        "nyquist_freq": nyquist_freq,
        "min_resolvable_period_days": min_period,
        "is_target_aliased": is_aliased,
        "dominant_period_days": dom_p,
        "dominant_amplitude": dom_a,
    }


if __name__ == "__main__":
    data = np.loadtxt("farm_microclimate.dat")
    res = analyze_multicolumn_subsampled_fft(
        data, col_idx=5, dt_days=1.0, stride=1, target_period_days=182.5
    )
    print("TempMax (col 5):", res)

    y = data[:, 5]
    n = len(y)
    f = fftfreq(n, d=1.0)[1 : n // 2]
    amp = (2.0 / n) * np.abs(fft(y - np.mean(y))[1 : n // 2])

    fig, axes = plt.subplots(2, 1, figsize=(10, 6))
    axes[0].plot(np.arange(n), data[:, 3], label="TempAvg (col 3)", alpha=0.8)
    axes[0].plot(np.arange(n), data[:, 5], label="TempMax (col 5)", alpha=0.8)
    axes[0].legend()
    axes[0].set_title("Multi-Column Microclimate Time Series")
    axes[0].set_xlabel("Day")
    axes[0].grid(alpha=0.3)

    axes[1].plot(1.0 / f, amp, color="crimson", linewidth=1.2)
    axes[1].set_xlim(0, 500)
    axes[1].set_title("Period Spectrum — TempMax (col 5)")
    axes[1].set_xlabel("Period (Days)")
    axes[1].set_ylabel("Amplitude (°C)")
    axes[1].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'Use `arr[::int(stride), int(col_idx)]` so slicing happens before computing `n = len(y)` and `fftfreq(n, d=effective_dt_days)`.',
      'Check the exact boundary: `is_target_aliased = bool(target_period_days < min_resolvable_period_days)` (strict `<`).',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _make_farm(n=1825, dt=1.0, offset=0.0):
    t = _np.arange(n, dtype=float) * dt
    yr = 2020 + t // 365
    mo = _np.clip(1 + ((t % 365) // 31), 1, 12)
    da = 1 + (t % 30)
    c3 = offset + 26.0 + 4.0 * _np.sin(2*_np.pi*t/365.0)
    c4 = offset + 22.0 + 4.5 * _np.sin(2*_np.pi*t/365.0)
    c5 = offset + 30.0 + 5.8 * _np.sin(2*_np.pi*t/182.5)
    c6 = 78.0 + 12.0 * _np.sin(2*_np.pi*t/365.0)
    return _np.column_stack([yr, mo, da, c3, c4, c5, c6])

def _t1(fn):
    mat = _make_farm()
    out = fn(mat, col_idx=3, dt_days=1.0, stride=1, target_period_days=365.0)
    exp = {"n_samples": 1825, "effective_dt_days": 1.0, "nyquist_freq": 0.5, "min_resolvable_period_days": 2.0, "is_target_aliased": False, "dominant_period_days": 365.0, "dominant_amplitude": 4.0}
    ok = (
        out["n_samples"] == 1825
        and abs(out["effective_dt_days"] - 1.0) < 1e-9
        and abs(out["nyquist_freq"] - 0.5) < 1e-9
        and abs(out["min_resolvable_period_days"] - 2.0) < 1e-9
        and out["is_target_aliased"] is False
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 4.0) < 0.1
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Baseline TempAvg (col 3), stride=1."

def _t2(fn):
    mat = _make_farm()
    out = fn(mat, col_idx=6, dt_days=1.0, stride=5, target_period_days=365.0)
    exp = {"n_samples": 365, "effective_dt_days": 5.0, "nyquist_freq": 0.1, "min_resolvable_period_days": 10.0, "is_target_aliased": False, "dominant_period_days": 365.0, "dominant_amplitude": 12.0}
    ok = (
        out["n_samples"] == 365
        and abs(out["effective_dt_days"] - 5.0) < 1e-9
        and abs(out["nyquist_freq"] - 0.1) < 1e-9
        and abs(out["min_resolvable_period_days"] - 10.0) < 1e-9
        and out["is_target_aliased"] is False
        and abs(out["dominant_period_days"] - 365.0) < 2.0
        and abs(out["dominant_amplitude"] - 12.0) < 0.2
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Humidity (col 6) downsampled by stride=5."

def _t3(fn):
    mat = _np.loadtxt("farm_microclimate.dat")
    out = fn(mat, col_idx=5, dt_days=1.0, stride=1, target_period_days=182.5)
    exp = {"n_samples": 1825, "effective_dt_days": 1.0, "nyquist_freq": 0.5, "min_resolvable_period_days": 2.0, "is_target_aliased": False, "dominant_period_days": 182.5, "dominant_amplitude": 5.8}
    ok = (
        out["n_samples"] == 1825
        and out["is_target_aliased"] is False
        and abs(out["dominant_period_days"] - 182.5) < 1.0
        and abs(out["dominant_amplitude"] - 5.8) < 0.1
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Runs on pre-loaded farm_microclimate.dat (TempMax, col 5)."

def _t4(fn):
    mat = _make_farm()
    out = fn(mat, col_idx=3, dt_days=1.0, stride=5, target_period_days=7.0)
    ok = (
        abs(out["effective_dt_days"] - 5.0) < 1e-9
        and abs(out["min_resolvable_period_days"] - 10.0) < 1e-9
        and out["is_target_aliased"] is True
    )
    return "effective_dt=5.0, min_period=10.0, is_target_aliased=True", _fmt_val(out), ok, "7-day target period violates 10-day Nyquist limit!"

def _t5(fn):
    mat = _make_farm()
    out = fn(mat, col_idx=3, dt_days=1.0, stride=5, target_period_days=10.0)
    ok = (
        abs(out["effective_dt_days"] - 5.0) < 1e-9
        and abs(out["min_resolvable_period_days"] - 10.0) < 1e-9
        and out["is_target_aliased"] is False
    )
    return "effective_dt=5.0, min_period=10.0, is_target_aliased=False", _fmt_val(out), ok, "Exact Nyquist boundary (target == min_period) is NOT aliased."

def _t6(fn):
    mat = _make_farm(n=2190, dt=0.5, offset=-100.0)
    out = fn(mat, col_idx=3, dt_days=0.5, stride=3, target_period_days=365.0)
    # 2190 / 3 = 730 samples, eff_dt = 1.5 days, total duration = 1095 days (3 yrs)
    exp = {"n_samples": 730, "effective_dt_days": 1.5, "nyquist_freq": 1/3.0, "min_resolvable_period_days": 3.0, "is_target_aliased": False, "dominant_period_days": 365.0, "dominant_amplitude": 4.0}
    ok = (
        out["n_samples"] == 730
        and abs(out["effective_dt_days"] - 1.5) < 1e-9
        and abs(out["nyquist_freq"] - 1.0/3.0) < 1e-6
        and abs(out["min_resolvable_period_days"] - 3.0) < 1e-9
        and out["is_target_aliased"] is False
        and abs(out["dominant_period_days"] - 365.0) < 2.0
        and abs(out["dominant_amplitude"] - 4.0) < 0.15
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Sub-daily dt=0.5d, stride=3, and -100°C offset."

_run_case("L10-1", "TempAvg (col 3, stride=1)", "visible", "N=1825, dt=1.0, col=3", "analyze_multicolumn_subsampled_fft", _t1)
_run_case("L10-2", "Humidity (col 6, stride=5)", "visible", "N=365 after stride=5, col=6", "analyze_multicolumn_subsampled_fft", _t2)
_run_case("L10-3", "Pre-Loaded farm_microclimate.dat", "visible", "farm_microclimate.dat (col 5, TempMax)", "analyze_multicolumn_subsampled_fft", _t3)
_run_case("L10-4", "Nyquist Aliasing Violation", "edge", "stride=5 (min=10d), target=7.0d", "analyze_multicolumn_subsampled_fft", _t4)
_run_case("L10-5", "Exact Nyquist Boundary", "edge", "stride=5 (min=10d), target=10.0d", "analyze_multicolumn_subsampled_fft", _t5)
_run_case("L10-6", "dt=0.5d, stride=3 & -100 Offset", "edge", "N=2190 -> 730, eff_dt=1.5d", "analyze_multicolumn_subsampled_fft", _t6)
`,
  },
];
