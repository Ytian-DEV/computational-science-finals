import { LabProblem } from '../../types/lab';
import { PYTHON_HARNESS_PRELUDE } from './harnessHelper';

export const LABS_1_TO_5: LabProblem[] = [
  // =========================================================================
  // L1: Stockholm Daily Temperature Periodicity (Direct Reference Clone)
  // =========================================================================
  {
    id: 'L1',
    number: 1,
    shortTitle: 'Stockholm Temp FFT',
    title: 'Stockholm Daily Temperature Periodicity',
    subtitle: 'Direct Practical Replica • 6-Column Matrix, Mean Removal & Period Refinement ($T = 1/f$)',
    difficulty: 'Core',
    topicTags: ['scipy.fftpack', 'Period Conversion', 'DC Removal', '6-Col .dat'],
    professorTwist:
      'Directly mirrors last year’s Final_Exam_Dejos.ipynb procedure: load a 6-column Stockholm-format matrix, extract TempAverage (col 3), remove the DC mean before running FFT so the 0 Hz spike cannot mask seasonal cycles, convert positive frequencies to period (days), and identify the dominant periodic driver.',
    problemStatement:
      'You are given a daily meteorological dataset formatted identically to `stockholm_td_adj.dat` with 6 whitespace-separated columns: $[\\text{Year}, \\text{Month}, \\text{Day}, \\text{TempAverage}, \\text{TempMin}, \\text{TempMax}]$. Using the Discrete Fourier Transform (`scipy.fftpack.fft` and `fftfreq`), isolate the positive-frequency spectrum of the daily average temperature, scale amplitudes to physical degrees Celsius ($2|X[k]|/N$), and convert frequency (cycles/day) to period in days ($T = 1/f$) to discover the dominant seasonal cycle.\n\nImplement `analyze_stockholm_fft(data, top_k=2)` and also generate the three laboratory plots (time-series, positive frequency spectrum, and refined period-domain spectrum) in the `if __name__ == "__main__":` block.',
    procedureSteps: [
      'Import `numpy`, `matplotlib.pyplot`, and `scipy.fftpack` (`fft`, `fftfreq`).',
      'Load `stockholm_temp.dat` using `np.loadtxt("stockholm_temp.dat")` and extract column 3 (`TempAverage`).',
      'Compute `mean_temp = float(np.mean(temp_avg))` and center the signal (`y = temp_avg - mean_temp`) so the DC component at $f = 0$ does not dominate the spectrum.',
      'Perform `y_fft = fft(y)` and compute single-sided physical amplitudes `2.0 * np.abs(y_fft[:N // 2]) / N` alongside `freqs = fftfreq(N, d=1.0)[:N // 2]`.',
      'Exclude bin $k = 0$ ($f = 0$). If the maximum remaining AC amplitude is negligible ($< 10^{-9}$), return `dominant_period_days = 0.0`, `dominant_amplitude = 0.0`, `top_periods_days = []`.',
      'Otherwise, sort positive-frequency bins by descending amplitude, convert each top frequency to period `1.0 / f`, and plot the temperature series, frequency spectrum, and period-domain curve.',
    ],
    inputFormat: [
      '`data`: 2D NumPy array of shape $(N, 6)$ where columns are `[Year, Month, Day, TempAverage, TempMin, TempMax]`.',
      '`top_k`: Optional integer (default `2`) specifying how many top positive-frequency periods to return in `top_periods_days`.',
      'Pre-loaded virtual file `stockholm_temp.dat` is created automatically in the working directory ($N = 1825$ daily rows, 5 years).',
    ],
    outputFormat: [
      'Return a Python `dict` with the exact keys:',
      '`dominant_period_days` (`float`): Period $T = 1/f_{\\text{peak}}$ of the strongest AC component in days (`0.0` for constant signal).',
      '`dominant_amplitude` (`float`): Single-sided physical amplitude $2|X[k_{\\text{peak}}]|/N$ in °C (`0.0` for constant signal).',
      '`mean_temp` (`float`): Arithmetic mean of `TempAverage` in °C.',
      '`top_periods_days` (`list[float]`): Top `top_k` peak periods (days) sorted by descending amplitude (`[]` for constant signal).',
    ],
    constraints: [
      '$N \\ge 30$ daily observations; $N$ may be **even or odd**.',
      'Sampling interval is $d = 1$ day ($f_s = 1\\text{ cycle/day}$, Nyquist period $= 2$ days).',
      'DC offset (`mean_temp`) may be arbitrarily large (e.g., $+250\\,^{\\circ}\\text{C}$); subtracting the mean is mandatory before selecting the peak.',
      'If the signal is completely flat (constant temperature), return `0.0` amplitude, `0.0` period, and `[]` without raising a division-by-zero error.',
    ],
    dataset: {
      filename: 'stockholm_temp.dat',
      columns: ['Year', 'Month', 'Day', 'TempAverage', 'TempMin', 'TempMax'],
      samplingInfo: '1825 daily samples (5 years, 2020–2024), d = 1.0 day',
      previewRows: `2020  1  1   6.20   2.10  10.30
2020  1  2   6.41   2.25  10.57
2020  1  3   6.62   2.40  10.84
2020  1  4   6.82   2.55  11.09
...`,
      setupCode: `import numpy as np
_N = 1825
_t = np.arange(_N, dtype=float)
_years = 2020 + (_t // 365)
_months = 1 + ((_t % 365) // 30.44).astype(int)
_months = np.clip(_months, 1, 12)
_days = 1 + (_t % 30).astype(int)
_tavg = 6.2 + 11.5 * np.sin(2 * np.pi * _t / 365.0) + 2.8 * np.sin(2 * np.pi * _t / 182.5)
_tmin = _tavg - 4.1
_tmax = _tavg + 4.1
_mat = np.column_stack([_years, _months, _days, _tavg, _tmin, _tmax])
np.savetxt("stockholm_temp.dat", _mat, fmt=["%d", "%d", "%d", "%.6f", "%.6f", "%.6f"])`,
    },
    sampleCases: [
      {
        id: 'L1-S1',
        label: 'Sample 1 — 4-Year Dual Harmonic',
        inputDescription: 'N = 1460 days (4 × 365), mean 5.5°C, 365d sine (10.0°C) + 182.5d sine (2.5°C)',
        inputCodePreview: 't = np.arange(1460)\ntavg = 5.5 + 10.0*sin(2*pi*t/365) + 2.5*sin(2*pi*t/182.5)\nres = analyze_stockholm_fft(data, top_k=2)',
        expectedOutput: `{ dominant_period_days: 365.0000, dominant_amplitude: 10.0000, mean_temp: 5.5000, top_periods_days: [365.0000, 182.5000] }`,
        explanation: 'Exact integer cycles yield zero spectral leakage: bin k=4 maps to 1460/4 = 365 days with amplitude 10.0°C, and k=8 maps to 182.5 days.',
      },
      {
        id: 'L1-S2',
        label: 'Sample 2 — Constant Flatline (Edge Case)',
        inputDescription: 'N = 365 days with constant TempAverage = 12.0°C',
        inputCodePreview: 'tavg = np.full(365, 12.0)\nres = analyze_stockholm_fft(data, top_k=2)',
        expectedOutput: `{ dominant_period_days: 0.0000, dominant_amplitude: 0.0000, mean_temp: 12.0000, top_periods_days: [] }`,
        explanation: 'After removing the DC mean of 12.0°C, all AC bins are zero. Guarding against flat signals prevents division by zero or picking floating-point noise.',
      },
    ],
    functionName: 'analyze_stockholm_fft',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_stockholm_fft(data, top_k=2):
    """
    Analyze daily average temperature periodicity using DFT/FFT.

    Parameters
    ----------
    data : np.ndarray, shape (N, 6)
        Columns: [Year, Month, Day, TempAverage, TempMin, TempMax]
    top_k : int
        Number of dominant positive-frequency periods to return.

    Returns
    -------
    dict with keys:
        'dominant_period_days', 'dominant_amplitude', 'mean_temp', 'top_periods_days'
    """
    temp_avg = np.asarray(data[:, 3], dtype=float)
    n = len(temp_avg)

    # TODO 1: Compute mean_temp and subtract it to remove the DC component

    # TODO 2: Run FFT and extract positive frequencies (excluding k = 0) and scaled amplitudes

    # TODO 3: Handle constant/flatline signal (max amplitude < 1e-9)

    # TODO 4: Sort bins by descending amplitude and convert top_k freqs to periods (days)

    return {
        "dominant_period_days": 0.0,
        "dominant_amplitude": 0.0,
        "mean_temp": float(np.mean(temp_avg)),
        "top_periods_days": [],
    }


if __name__ == "__main__":
    data = np.loadtxt("stockholm_temp.dat")
    result = analyze_stockholm_fft(data, top_k=2)
    print("Result:", result)

    # Optional: replicate the 3 lab practical plots
    temp_avg = data[:, 3]
    time_years = data[:, 0] + (data[:, 1] - 1) / 12 + (data[:, 2] - 1) / 365.25
    plt.figure(figsize=(10, 3.2))
    plt.plot(time_years, temp_avg, color="royalblue", linewidth=0.7)
    plt.title("Daily Average Temperature")
    plt.xlabel("Year")
    plt.ylabel("Temp (°C)")
    plt.grid(alpha=0.3)
    plt.tight_layout()
    plt.show()
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_stockholm_fft(data, top_k=2):
    arr = np.asarray(data, dtype=float)
    temp_avg = arr[:, 3]
    n = len(temp_avg)
    mean_temp = float(np.mean(temp_avg))

    centered = temp_avg - mean_temp
    y_fft = fft(centered)
    freqs = fftfreq(n, d=1.0)

    pos_freqs = freqs[1 : n // 2]
    pos_amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])

    if len(pos_amp) == 0 or float(np.max(pos_amp)) < 1e-9:
        return {
            "dominant_period_days": 0.0,
            "dominant_amplitude": 0.0,
            "mean_temp": mean_temp,
            "top_periods_days": [],
        }

    order = np.argsort(pos_amp)[::-1]
    k = min(int(top_k), len(order))
    top_idx = order[:k]

    top_periods = [float(1.0 / pos_freqs[i]) for i in top_idx]
    dom_period = float(top_periods[0])
    dom_amp = float(pos_amp[top_idx[0]])

    return {
        "dominant_period_days": dom_period,
        "dominant_amplitude": dom_amp,
        "mean_temp": mean_temp,
        "top_periods_days": top_periods,
    }


if __name__ == "__main__":
    data = np.loadtxt("stockholm_temp.dat")
    result = analyze_stockholm_fft(data, top_k=2)
    print("Result:", result)

    years, months, days, temp_avg = data[:, 0], data[:, 1], data[:, 2], data[:, 3]
    time_in_years = years + (months - 1) / 12 + (days - 1) / 365.25
    n = len(temp_avg)
    y_fft = fft(temp_avg - np.mean(temp_avg))
    freq = fftfreq(n, d=1.0)
    pos_f = freq[1 : n // 2]
    pos_amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])
    period_days = 1.0 / pos_f

    fig, axes = plt.subplots(3, 1, figsize=(10, 8))
    axes[0].plot(time_in_years, temp_avg, color="royalblue", linewidth=0.7)
    axes[0].set_title("Daily Average Temperature")
    axes[0].set_xlabel("Year")
    axes[0].set_ylabel("Temp (°C)")
    axes[0].grid(alpha=0.3)

    axes[1].stem(pos_f, pos_amp, markerfmt=" ", basefmt="-r")
    axes[1].set_xlim(0, 0.05)
    axes[1].set_title("Positive Frequency Spectrum (Cycles/Day)")
    axes[1].set_xlabel("Frequency (cycles/day)")
    axes[1].set_ylabel("Amplitude (°C)")
    axes[1].grid(alpha=0.3)

    axes[2].plot(period_days, pos_amp, color="crimson", linewidth=1.2)
    axes[2].set_xlim(0, 500)
    axes[2].set_xticks([91, 182, 365])
    axes[2].set_xticklabels(["91d (Season)", "182d (Half-Year)", "365d (Yearly)"])
    axes[2].set_title("Temperature Spikes by Period")
    axes[2].set_xlabel("Period (Days)")
    axes[2].set_ylabel("Amplitude (°C)")
    axes[2].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'Subtract `np.mean(temp_avg)` before calling `fft(...)`, and slice `[1 : n // 2]` to skip the DC bin at index 0.',
      'For a real cosine/sine wave $A\\sin(2\\pi f t)$ with integer cycles in $N$ samples, `2.0 * np.abs(y_fft[k]) / n` recovers the exact amplitude $A$.',
      'Guard flatline signals with `if float(np.max(pos_amp)) < 1e-9:` so you never divide by zero or return spurious noise bins.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _make_mat(tavg):
    n = len(tavg)
    t = _np.arange(n, dtype=float)
    return _np.column_stack([2020 + t // 365, 1 + ((t % 365) // 31), 1 + (t % 30), tavg, tavg - 3.0, tavg + 3.0])

def _t1(fn):
    t = _np.arange(1460, dtype=float)
    sig = 5.5 + 10.0 * _np.sin(2 * _np.pi * t / 365.0) + 2.5 * _np.sin(2 * _np.pi * t / 182.5)
    out = fn(_make_mat(sig), top_k=2)
    exp = {"dominant_period_days": 365.0, "dominant_amplitude": 10.0, "mean_temp": 5.5, "top_periods_days": [365.0, 182.5]}
    ok = (
        abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 10.0) < 0.05
        and abs(out["mean_temp"] - 5.5) < 0.05
        and len(out["top_periods_days"]) == 2
        and abs(out["top_periods_days"][0] - 365.0) < 1.0
        and abs(out["top_periods_days"][1] - 182.5) < 1.0
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Checks exact recovery of annual (365d) and semi-annual (182.5d) cycles."

def _t2(fn):
    t = _np.arange(2190, dtype=float)
    sig = 8.0 + 9.0 * _np.sin(2 * _np.pi * t / 365.0) + 4.0 * _np.sin(2 * _np.pi * t / 182.5) + 2.0 * _np.sin(2 * _np.pi * t / 91.25)
    out = fn(_make_mat(sig), top_k=3)
    exp_p = [365.0, 182.5, 91.25]
    exp = {"dominant_period_days": 365.0, "dominant_amplitude": 9.0, "mean_temp": 8.0, "top_periods_days": exp_p}
    tp = out.get("top_periods_days", [])
    ok = (
        abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 9.0) < 0.05
        and abs(out["mean_temp"] - 8.0) < 0.05
        and len(tp) == 3
        and all(abs(tp[i] - exp_p[i]) < 1.0 for i in range(3))
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Verifies top_k=3 ordering across annual, semi-annual, and quarterly harmonics."

def _t3(fn):
    mat = _np.loadtxt("stockholm_temp.dat")
    out = fn(mat, top_k=2)
    exp = {"dominant_period_days": 365.0, "dominant_amplitude": 11.5, "mean_temp": 6.2, "top_periods_days": [365.0, 182.5]}
    tp = out.get("top_periods_days", [])
    ok = (
        abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 11.5) < 0.08
        and abs(out["mean_temp"] - 6.2) < 0.08
        and len(tp) == 2
        and abs(tp[0] - 365.0) < 1.0
        and abs(tp[1] - 182.5) < 1.0
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Runs directly on the pre-loaded stockholm_temp.dat dataset."

def _t4(fn):
    t = _np.arange(1095, dtype=float)
    sig = 250.0 + 7.5 * _np.sin(2 * _np.pi * t / 365.0) + 1.5 * _np.sin(2 * _np.pi * t / 182.5)
    out = fn(_make_mat(sig), top_k=2)
    exp = {"dominant_period_days": 365.0, "dominant_amplitude": 7.5, "mean_temp": 250.0, "top_periods_days": [365.0, 182.5]}
    ok = (
        abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 7.5) < 0.08
        and abs(out["mean_temp"] - 250.0) < 0.08
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Large +250°C DC offset must be removed before picking the FFT peak."

def _t5(fn):
    t = _np.arange(731, dtype=float)
    sig = -4.0 + 6.0 * _np.cos(2 * _np.pi * t / 365.5)
    out = fn(_make_mat(sig), top_k=1)
    exp = {"dominant_period_days": 365.5, "dominant_amplitude": 6.0, "mean_temp": -4.0, "top_periods_days": [365.5]}
    ok = (
        abs(out["dominant_period_days"] - 365.5) < 1.5
        and abs(out["dominant_amplitude"] - 6.0) < 0.1
        and abs(out["mean_temp"] - (-4.0)) < 0.08
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Tests odd sample length (N=731) and negative mean temperature."

def _t6(fn):
    sig = _np.full(365, 12.0)
    out = fn(_make_mat(sig), top_k=2)
    exp = {"dominant_period_days": 0.0, "dominant_amplitude": 0.0, "mean_temp": 12.0, "top_periods_days": []}
    ok = (
        abs(out["dominant_period_days"]) < 1e-6
        and abs(out["dominant_amplitude"]) < 1e-6
        and abs(out["mean_temp"] - 12.0) < 1e-6
        and list(out["top_periods_days"]) == []
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Constant signal has zero AC energy and must return 0.0 period, 0.0 amp, and []."

_run_case("L1-1", "4-Year Dual Harmonic Matrix", "visible", "N=1460, mean=5.5, 365d & 182.5d waves, top_k=2", "analyze_stockholm_fft", _t1)
_run_case("L1-2", "6-Year Triple Harmonic (top_k=3)", "visible", "N=2190, 365d/182.5d/91.25d waves, top_k=3", "analyze_stockholm_fft", _t2)
_run_case("L1-3", "Pre-Loaded stockholm_temp.dat", "visible", "stockholm_temp.dat (1825 rows, 6 cols)", "analyze_stockholm_fft", _t3)
_run_case("L1-4", "Large +250°C DC Offset", "edge", "N=1095, DC offset = +250.0°C", "analyze_stockholm_fft", _t4)
_run_case("L1-5", "Odd Length & Negative Mean", "edge", "N=731 (odd), mean = -4.0°C", "analyze_stockholm_fft", _t5)
_run_case("L1-6", "Constant Flatline Signal", "edge", "N=365, constant 12.0°C everywhere", "analyze_stockholm_fft", _t6)
`,
  },

  // =========================================================================
  // L2: Hourly Electricity Demand Spectrum (Berkeley Ch. 24.04)
  // =========================================================================
  {
    id: 'L2',
    number: 2,
    shortTitle: 'Power Demand FFT',
    title: 'Hourly Electricity Demand Spectrum',
    subtitle: 'Berkeley Numerical Methods Ch. 24.04 • CSV Input, Diurnal & Weekly Cycles',
    difficulty: 'Core',
    topicTags: ['Berkeley Ch. 24.04', 'CSV', 'Diurnal/Weekly', 'Unit Conversion'],
    professorTwist:
      'In last year’s exam, the title said “Power consumption Dataset” while the instructions swapped in Stockholm weather data! This year, the professor could easily use the actual Berkeley hourly electricity demand CSV format ($d = 1$ hour), asking you to convert cycles/hour to both **hours** and **days**.',
    problemStatement:
      'Analyze an hourly power grid demand dataset (`power_demand.csv`) with columns `HourIndex,DemandMWh`. Remove the baseline DC load, apply the FFT with sampling spacing $d = 1.0\\text{ hour}$, and convert the dominant positive frequencies into both **hours** ($T_h = 1/f$) and **days** ($T_d = T_h / 24$).\n\nImplement `analyze_power_demand_fft(demand, top_k=2)`. In the `if __name__ == "__main__":` block, load `power_demand.csv` (skipping the header row with `skiprows=1, delimiter=","`) and generate the time-domain, frequency-domain, and period-domain plots.',
    procedureSteps: [
      'Convert `demand` to a 1D float NumPy array and subtract its mean (baseload power).',
      'Compute `fft(centered)` and `fftfreq(n, d=1.0)` (cycles per hour).',
      'Take positive frequencies `1 : n // 2` and single-sided amplitudes `(2.0 / n) * np.abs(y_fft[1 : n // 2])`.',
      'Sort by descending amplitude and pick the top `top_k` periods in hours (`1.0 / freq`).',
      'Compute `dominant_period_days = dominant_period_hours / 24.0` and return the dictionary.',
    ],
    inputFormat: [
      '`demand`: 1D array-like of hourly electricity demand values (MWh), sampled every 1 hour ($d = 1.0$).',
      '`top_k`: Optional integer (default `2`) for the number of peak periods in `top_periods_hours`.',
      'Virtual file `power_demand.csv` with header `HourIndex,DemandMWh` ($N = 672$ hours = 28 days).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`dominant_period_hours` (`float`): Period of the strongest AC peak in hours.',
      '`dominant_period_days` (`float`): Same period expressed in days (`dominant_period_hours / 24.0`).',
      '`dominant_amplitude` (`float`): Physical amplitude of the strongest AC component in MWh.',
      '`top_periods_hours` (`list[float]`): Top `top_k` periods (hours) sorted by descending amplitude.',
    ],
    constraints: [
      '$N \\ge 24$ hourly observations ($N$ may be even or odd).',
      'Baseload DC power can reach $500{,}000\\text{ MWh}$ (must be subtracted).',
      'Handle flat/constant demand by returning `0.0` for numeric peak fields and `[]` for `top_periods_hours`.',
    ],
    dataset: {
      filename: 'power_demand.csv',
      columns: ['HourIndex', 'DemandMWh'],
      samplingInfo: '672 hourly samples (28 days / 4 weeks), d = 1.0 hour',
      previewRows: `HourIndex,DemandMWh
0,12000.000
1,12681.773
2,13318.227
3,13871.958
...`,
      setupCode: `import numpy as np
_N = 672
_h = np.arange(_N, dtype=float)
_d = 12000.0 + 2400.0 * np.sin(2 * np.pi * _h / 24.0) + 1100.0 * np.sin(2 * np.pi * _h / 168.0) + 450.0 * np.sin(2 * np.pi * _h / 12.0)
_mat = np.column_stack([_h, _d])
np.savetxt("power_demand.csv", _mat, delimiter=",", header="HourIndex,DemandMWh", comments="", fmt=["%d", "%.4f"])`,
    },
    sampleCases: [
      {
        id: 'L2-S1',
        label: 'Sample 1 — 4-Week Diurnal + Weekly',
        inputDescription: 'N = 672 h (4 weeks), 24h peak (2400 MWh), 168h peak (1100 MWh), 12h peak (450 MWh)',
        inputCodePreview: 'raw = np.loadtxt("power_demand.csv", delimiter=",", skiprows=1)\nres = analyze_power_demand_fft(raw[:, 1], top_k=2)',
        expectedOutput: `{ dominant_period_hours: 24.0000, dominant_period_days: 1.0000, dominant_amplitude: 2400.0000, top_periods_hours: [24.0000, 168.0000] }`,
        explanation: 'Bin k=28 maps to 672/28 = 24 hours (1.0 day) and bin k=4 maps to 168 hours (7.0 days).',
      },
      {
        id: 'L2-S2',
        label: 'Sample 2 — Weekly Dominant on Odd Length',
        inputDescription: 'N = 337 h (odd), weekly 168.5h (3200 MWh) > diurnal 24.07h (1500 MWh)',
        inputCodePreview: 'res = analyze_power_demand_fft(demand, top_k=2)',
        expectedOutput: `{ dominant_period_hours: 168.5000, dominant_period_days: 7.0208, dominant_amplitude: 3200.0000, top_periods_hours: [168.5000, 24.0714] }`,
        explanation: 'Confirms you do not hardcode 24h as dominant and properly slice positive bins for odd N.',
      },
    ],
    functionName: 'analyze_power_demand_fft',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_power_demand_fft(demand, top_k=2):
    """
    Analyze hourly power demand spectrum using FFT (d = 1 hour).

    Returns dict with:
        'dominant_period_hours', 'dominant_period_days',
        'dominant_amplitude', 'top_periods_hours'
    """
    y = np.asarray(demand, dtype=float).ravel()
    n = len(y)

    # TODO: Remove DC mean, run FFT, extract positive freqs (d=1.0 hr), return dict
    return {
        "dominant_period_hours": 0.0,
        "dominant_period_days": 0.0,
        "dominant_amplitude": 0.0,
        "top_periods_hours": [],
    }


if __name__ == "__main__":
    raw = np.loadtxt("power_demand.csv", delimiter=",", skiprows=1)
    hours, demand = raw[:, 0], raw[:, 1]
    res = analyze_power_demand_fft(demand, top_k=2)
    print("Result:", res)
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_power_demand_fft(demand, top_k=2):
    y = np.asarray(demand, dtype=float).ravel()
    n = len(y)
    centered = y - np.mean(y)

    y_fft = fft(centered)
    freqs = fftfreq(n, d=1.0)
    pos_freqs = freqs[1 : n // 2]
    pos_amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])

    if len(pos_amp) == 0 or float(np.max(pos_amp)) < 1e-9:
        return {
            "dominant_period_hours": 0.0,
            "dominant_period_days": 0.0,
            "dominant_amplitude": 0.0,
            "top_periods_hours": [],
        }

    order = np.argsort(pos_amp)[::-1]
    k = min(int(top_k), len(order))
    top_idx = order[:k]
    top_periods = [float(1.0 / pos_freqs[i]) for i in top_idx]

    dom_h = float(top_periods[0])
    dom_amp = float(pos_amp[top_idx[0]])

    return {
        "dominant_period_hours": dom_h,
        "dominant_period_days": dom_h / 24.0,
        "dominant_amplitude": dom_amp,
        "top_periods_hours": top_periods,
    }


if __name__ == "__main__":
    raw = np.loadtxt("power_demand.csv", delimiter=",", skiprows=1)
    hours, demand = raw[:, 0], raw[:, 1]
    res = analyze_power_demand_fft(demand, top_k=2)
    print("Result:", res)

    n = len(demand)
    y_fft = fft(demand - np.mean(demand))
    f = fftfreq(n, d=1.0)[1 : n // 2]
    amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])
    period_h = 1.0 / f

    fig, axes = plt.subplots(3, 1, figsize=(10, 8))
    axes[0].plot(hours / 24.0, demand, color="teal", linewidth=0.9)
    axes[0].set_title("Hourly Electricity Demand")
    axes[0].set_xlabel("Time (Days)")
    axes[0].set_ylabel("Demand (MWh)")
    axes[0].grid(alpha=0.3)

    axes[1].stem(f, amp, markerfmt=" ", basefmt="-b")
    axes[1].set_xlim(0, 0.15)
    axes[1].set_title("Frequency Spectrum (Cycles/Hour)")
    axes[1].set_xlabel("Frequency (cycles/hr)")
    axes[1].set_ylabel("Amplitude (MWh)")
    axes[1].grid(alpha=0.3)

    axes[2].plot(period_h, amp, color="darkorange", linewidth=1.2)
    axes[2].set_xlim(0, 220)
    axes[2].set_xticks([12, 24, 168])
    axes[2].set_xticklabels(["12h", "24h (1d)", "168h (1wk)"])
    axes[2].set_title("Demand Spikes by Period (Hours)")
    axes[2].set_xlabel("Period (Hours)")
    axes[2].set_ylabel("Amplitude (MWh)")
    axes[2].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'Remember `np.loadtxt("power_demand.csv", delimiter=",", skiprows=1)` skips the CSV column header.',
      'Since $d = 1.0$ hour, `fftfreq(n, d=1.0)` returns cycles per hour, so `1.0 / f` gives hours directly; divide by `24.0` for days.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _t1(fn):
    h = _np.arange(672, dtype=float)
    d = 15000.0 + 3000.0 * _np.sin(2 * _np.pi * h / 24.0) + 1200.0 * _np.sin(2 * _np.pi * h / 168.0)
    out = fn(d, top_k=2)
    exp = {"dominant_period_hours": 24.0, "dominant_period_days": 1.0, "dominant_amplitude": 3000.0, "top_periods_hours": [24.0, 168.0]}
    tp = out.get("top_periods_hours", [])
    ok = (
        abs(out["dominant_period_hours"] - 24.0) < 0.2
        and abs(out["dominant_period_days"] - 1.0) < 0.02
        and abs(out["dominant_amplitude"] - 3000.0) < 1.0
        and len(tp) == 2 and abs(tp[0] - 24.0) < 0.2 and abs(tp[1] - 168.0) < 1.5
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Checks diurnal (24h) and weekly (168h) cycle extraction."

def _t2(fn):
    h = _np.arange(336, dtype=float)
    d = 9000.0 + 1800.0 * _np.sin(2 * _np.pi * h / 24.0) + 900.0 * _np.sin(2 * _np.pi * h / 168.0) + 500.0 * _np.sin(2 * _np.pi * h / 12.0)
    out = fn(d, top_k=3)
    exp_p = [24.0, 168.0, 12.0]
    exp = {"dominant_period_hours": 24.0, "dominant_period_days": 1.0, "dominant_amplitude": 1800.0, "top_periods_hours": exp_p}
    tp = out.get("top_periods_hours", [])
    ok = (
        abs(out["dominant_period_hours"] - 24.0) < 0.2
        and abs(out["dominant_amplitude"] - 1800.0) < 1.0
        and len(tp) == 3 and all(abs(tp[i] - exp_p[i]) < 1.0 for i in range(3))
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Verifies top_k=3 picks 24h, 168h, and 12h harmonics in descending amplitude."

def _t3(fn):
    raw = _np.loadtxt("power_demand.csv", delimiter=",", skiprows=1)
    out = fn(raw[:, 1], top_k=2)
    exp = {"dominant_period_hours": 24.0, "dominant_period_days": 1.0, "dominant_amplitude": 2400.0, "top_periods_hours": [24.0, 168.0]}
    tp = out.get("top_periods_hours", [])
    ok = (
        abs(out["dominant_period_hours"] - 24.0) < 0.2
        and abs(out["dominant_period_days"] - 1.0) < 0.02
        and abs(out["dominant_amplitude"] - 2400.0) < 1.0
        and len(tp) == 2 and abs(tp[1] - 168.0) < 1.5
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Runs on pre-loaded power_demand.csv (skiprows=1)."

def _t4(fn):
    h = _np.arange(672, dtype=float)
    d = 500000.0 + 2000.0 * _np.sin(2 * _np.pi * h / 24.0) + 800.0 * _np.sin(2 * _np.pi * h / 168.0)
    out = fn(d, top_k=2)
    exp = {"dominant_period_hours": 24.0, "dominant_period_days": 1.0, "dominant_amplitude": 2000.0, "top_periods_hours": [24.0, 168.0]}
    ok = abs(out["dominant_period_hours"] - 24.0) < 0.2 and abs(out["dominant_amplitude"] - 2000.0) < 2.0
    return _fmt_val(exp), _fmt_val(out), ok, "Massive 500,000 MWh baseload DC offset must not corrupt peak detection."

def _t5(fn):
    h = _np.arange(337, dtype=float)
    d = 10000.0 + 3200.0 * _np.sin(2 * _np.pi * h / 168.5) + 1500.0 * _np.sin(2 * _np.pi * h / 24.07142857)
    out = fn(d, top_k=2)
    exp = {"dominant_period_hours": 168.5, "dominant_period_days": 168.5 / 24.0, "dominant_amplitude": 3200.0, "top_periods_hours": [168.5, 24.0714]}
    ok = (
        abs(out["dominant_period_hours"] - 168.5) < 2.0
        and abs(out["dominant_period_days"] - 168.5 / 24.0) < 0.1
        and abs(out["dominant_amplitude"] - 3200.0) < 20.0
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Odd N=337 where weekly cycle dominates diurnal cycle."

def _t6(fn):
    h = _np.arange(48, dtype=float)
    d = 500.0 + 100.0 * _np.cos(2 * _np.pi * h / 24.0)
    out = fn(d, top_k=1)
    exp = {"dominant_period_hours": 24.0, "dominant_period_days": 1.0, "dominant_amplitude": 100.0, "top_periods_hours": [24.0]}
    ok = (
        abs(out["dominant_period_hours"] - 24.0) < 0.2
        and abs(out["dominant_period_days"] - 1.0) < 0.02
        and abs(out["dominant_amplitude"] - 100.0) < 0.5
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Short 48-hour window (only 2 diurnal cycles)."

_run_case("L2-1", "4-Week Diurnal + Weekly", "visible", "N=672h, 24h (3000 MWh) & 168h (1200 MWh)", "analyze_power_demand_fft", _t1)
_run_case("L2-2", "2-Week Triple Harmonic", "visible", "N=336h, 24h/168h/12h, top_k=3", "analyze_power_demand_fft", _t2)
_run_case("L2-3", "Pre-Loaded power_demand.csv", "visible", "power_demand.csv (672 rows)", "analyze_power_demand_fft", _t3)
_run_case("L2-4", "500k MWh Baseload Offset", "edge", "N=672h, DC offset = 500,000 MWh", "analyze_power_demand_fft", _t4)
_run_case("L2-5", "Odd Length & Weekly Dominant", "edge", "N=337h (odd), 168.5h strongest", "analyze_power_demand_fft", _t5)
_run_case("L2-6", "Short 48-Hour Window", "edge", "N=48h, single 24h cosine", "analyze_power_demand_fft", _t6)
`,
  },

  // =========================================================================
  // L3: Coastal Tide Gauge Harmonics (Non-Unit Sampling Interval d)
  // =========================================================================
  {
    id: 'L3',
    number: 3,
    shortTitle: 'Tidal Harmonics (dt)',
    title: 'Coastal Tide Gauge Harmonics',
    subtitle: 'Non-Unit Sampling Spacing $d = \\Delta t$ • Semidiurnal vs. Diurnal Classification',
    difficulty: 'Core',
    topicTags: ['fftfreq(n, d)', 'Tidal Physics', 'Classification'],
    professorTwist:
      'Many students blindly hardcode `fftfreq(n, d=1)` from last year’s exam! When the sensor logs every 15 minutes (`dt_hours=0.25`) or 30 minutes (`dt_hours=0.5`), forgetting `d=dt_hours` makes every frequency and period off by 2×–10×.',
    problemStatement:
      'A tide gauge off Leyte logs sea surface height every `dt_hours` hours in `leyte_tides.dat` (`[TimeHours, WaterLevelMeters]`). Use `fftfreq(N, d=dt_hours)` to find the dominant tidal frequency (cycles per hour), period (hours), physical amplitude (meters), and classify the dominant tide regime:\n\n- `"semidiurnal"` if $11.5 \\le T \\le 13.5$ hours (e.g., lunar $M_2 \\approx 12.42\\text{ h}$)\n- `"diurnal"` if $22.0 \\le T \\le 26.0$ hours (e.g., $K_1 \\approx 23.93\\text{ h}$)\n- `"other"` otherwise (e.g., short storm surge or flatline).',
    procedureSteps: [
      'Subtract mean sea level before calling `fft(...)`.',
      'Pass `d=dt_hours` explicitly to `fftfreq(n, d=dt_hours)` to obtain cycles per hour (cph).',
      'Extract positive bins `[1 : n // 2]`, compute single-sided amplitude `(2.0 / n) * np.abs(...)`.',
      'Pick the peak bin `idx = np.argmax(pos_amp)` and compute `dominant_freq_cph` and `dominant_period_hours = 1.0 / dominant_freq_cph`.',
      'Classify `tide_type` using the exact hour bands above.',
    ],
    inputFormat: [
      '`levels`: 1D array-like of tide heights in meters.',
      '`dt_hours`: Positive float sampling interval in hours (default `0.25`, i.e., 15 minutes).',
      'Virtual file `leyte_tides.dat` ($N = 1440$ samples = 15 days at 15-min spacing).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`dominant_freq_cph` (`float`): Dominant positive frequency in cycles/hour.',
      '`dominant_period_hours` (`float`): Period $T = 1/f$ in hours.',
      '`dominant_amplitude` (`float`): Single-sided physical amplitude in meters.',
      '`tide_type` (`str`): `"semidiurnal"`, `"diurnal"`, or `"other"`.',
    ],
    constraints: [
      '$dt_{\\text{hours}} \\in (0, 2.0]$; never assume `d=1.0`.',
      'Mean sea level may be negative (e.g., `-1.8 m` below datum).',
      '$N$ may be even or odd.',
    ],
    dataset: {
      filename: 'leyte_tides.dat',
      columns: ['TimeHours', 'WaterLevelMeters'],
      samplingInfo: '1440 samples (15 days), dt = 0.25 hours (15 min)',
      previewRows: `0.00   1.2000
0.25   1.2836
0.50   1.3659
0.75   1.4455
...`,
      setupCode: `import numpy as np
_N = 1440
_dt = 0.25
_t = np.arange(_N, dtype=float) * _dt
_h = 1.2 + 0.68 * np.sin(2 * np.pi * _t / 12.4138) + 0.35 * np.sin(2 * np.pi * _t / 24.0)
np.savetxt("leyte_tides.dat", np.column_stack([_t, _h]), fmt=["%.2f", "%.6f"])`,
    },
    sampleCases: [
      {
        id: 'L3-S1',
        label: 'Sample 1 — M2 Semidiurnal (15-min sampling)',
        inputDescription: 'N = 1440, dt = 0.25h, M2 period ≈ 12.41h (amp 0.85m)',
        inputCodePreview: 'res = analyze_tidal_harmonics(levels, dt_hours=0.25)',
        expectedOutput: `{ dominant_freq_cph: 0.0806, dominant_period_hours: 12.4138, dominant_amplitude: 0.8500, tide_type: "semidiurnal" }`,
        explanation: 'Using d=0.25 puts the peak at 0.0806 cph → 12.41 h, inside [11.5, 13.5] ("semidiurnal").',
      },
      {
        id: 'L3-S2',
        label: 'Sample 2 — Storm Surge (dt = 0.1h)',
        inputDescription: 'N = 1000, dt = 0.1h, surge period = 4.0h',
        inputCodePreview: 'res = analyze_tidal_harmonics(levels, dt_hours=0.1)',
        expectedOutput: `{ dominant_freq_cph: 0.2500, dominant_period_hours: 4.0000, dominant_amplitude: 1.5000, tide_type: "other" }`,
        explanation: '4.0 h falls outside both tidal bands, so tide_type is "other".',
      },
    ],
    functionName: 'analyze_tidal_harmonics',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_tidal_harmonics(levels, dt_hours=0.25):
    """
    Identify the dominant tidal harmonic using non-unit sampling interval dt_hours.

    Returns dict with:
        'dominant_freq_cph', 'dominant_period_hours',
        'dominant_amplitude', 'tide_type'
    """
    y = np.asarray(levels, dtype=float).ravel()
    n = len(y)

    # TODO: Remove DC mean, run fft, call fftfreq(n, d=dt_hours)
    # TODO: Compute dominant freq (cph), period (hours), amplitude, and classify tide_type
    return {
        "dominant_freq_cph": 0.0,
        "dominant_period_hours": 0.0,
        "dominant_amplitude": 0.0,
        "tide_type": "other",
    }


if __name__ == "__main__":
    raw = np.loadtxt("leyte_tides.dat")
    t_hrs, water = raw[:, 0], raw[:, 1]
    res = analyze_tidal_harmonics(water, dt_hours=0.25)
    print("Result:", res)
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_tidal_harmonics(levels, dt_hours=0.25):
    y = np.asarray(levels, dtype=float).ravel()
    n = len(y)
    centered = y - np.mean(y)

    y_fft = fft(centered)
    freqs = fftfreq(n, d=float(dt_hours))
    pos_freqs = freqs[1 : n // 2]
    pos_amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])

    if len(pos_amp) == 0 or float(np.max(pos_amp)) < 1e-9:
        return {
            "dominant_freq_cph": 0.0,
            "dominant_period_hours": 0.0,
            "dominant_amplitude": 0.0,
            "tide_type": "other",
        }

    idx = int(np.argmax(pos_amp))
    dom_freq = float(pos_freqs[idx])
    dom_period = 1.0 / dom_freq
    dom_amp = float(pos_amp[idx])

    if 11.5 <= dom_period <= 13.5:
        tide_type = "semidiurnal"
    elif 22.0 <= dom_period <= 26.0:
        tide_type = "diurnal"
    else:
        tide_type = "other"

    return {
        "dominant_freq_cph": dom_freq,
        "dominant_period_hours": dom_period,
        "dominant_amplitude": dom_amp,
        "tide_type": tide_type,
    }


if __name__ == "__main__":
    raw = np.loadtxt("leyte_tides.dat")
    t_hrs, water = raw[:, 0], raw[:, 1]
    res = analyze_tidal_harmonics(water, dt_hours=0.25)
    print("Result:", res)

    n = len(water)
    y_fft = fft(water - np.mean(water))
    f = fftfreq(n, d=0.25)[1 : n // 2]
    amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])

    fig, axes = plt.subplots(3, 1, figsize=(10, 8))
    axes[0].plot(t_hrs, water, color="steelblue", linewidth=0.9)
    axes[0].set_title("Leyte Coastal Tide Gauge (15-min sampling)")
    axes[0].set_xlabel("Time (Hours)")
    axes[0].set_ylabel("Water Level (m)")
    axes[0].grid(alpha=0.3)

    axes[1].stem(f, amp, markerfmt=" ", basefmt="-b")
    axes[1].set_xlim(0, 0.25)
    axes[1].set_title("Tidal Frequency Spectrum (cycles/hour)")
    axes[1].set_xlabel("Frequency (cph)")
    axes[1].set_ylabel("Amplitude (m)")
    axes[1].grid(alpha=0.3)

    axes[2].plot(1.0 / f, amp, color="seagreen", linewidth=1.2)
    axes[2].set_xlim(0, 36)
    axes[2].set_xticks([12.42, 24.0])
    axes[2].set_xticklabels(["12.42h (M2)", "24.0h (K1)"])
    axes[2].set_title("Tidal Harmonics by Period")
    axes[2].set_xlabel("Period (Hours)")
    axes[2].set_ylabel("Amplitude (m)")
    axes[2].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'Always pass `d=dt_hours` to `fftfreq(n, d=dt_hours)` so units are strictly cycles per hour.',
      'Check the classification bounds inclusively: `11.5 <= dom_period <= 13.5` for `"semidiurnal"`, `22.0 <= dom_period <= 26.0` for `"diurnal"`, else `"other"`.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _t1(fn):
    dt = 0.25
    t = _np.arange(1440, dtype=float) * dt
    y = 1.0 + 0.85 * _np.sin(2 * _np.pi * t / 12.4138) + 0.30 * _np.sin(2 * _np.pi * t / 24.0)
    out = fn(y, dt_hours=dt)
    exp = {"dominant_freq_cph": 1.0/12.4138, "dominant_period_hours": 12.4138, "dominant_amplitude": 0.85, "tide_type": "semidiurnal"}
    ok = (
        abs(out["dominant_period_hours"] - 12.4138) < 0.5
        and abs(out["dominant_freq_cph"] - 1.0/12.4138) < 0.005
        and abs(out["dominant_amplitude"] - 0.85) < 0.05
        and out["tide_type"] == "semidiurnal"
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Checks 15-min (d=0.25h) M2 semidiurnal tide."

def _t2(fn):
    dt = 0.25
    t = _np.arange(1440, dtype=float) * dt
    y = 0.5 + 0.90 * _np.sin(2 * _np.pi * t / 24.0) + 0.35 * _np.sin(2 * _np.pi * t / 12.0)
    out = fn(y, dt_hours=dt)
    exp = {"dominant_freq_cph": 1.0/24.0, "dominant_period_hours": 24.0, "dominant_amplitude": 0.90, "tide_type": "diurnal"}
    ok = (
        abs(out["dominant_period_hours"] - 24.0) < 0.5
        and abs(out["dominant_amplitude"] - 0.90) < 0.03
        and out["tide_type"] == "diurnal"
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Checks diurnal K1-like tide classification."

def _t3(fn):
    raw = _np.loadtxt("leyte_tides.dat")
    out = fn(raw[:, 1], dt_hours=0.25)
    exp = {"dominant_freq_cph": 1.0/12.4138, "dominant_period_hours": 12.4138, "dominant_amplitude": 0.68, "tide_type": "semidiurnal"}
    ok = (
        abs(out["dominant_period_hours"] - 12.4138) < 0.5
        and abs(out["dominant_amplitude"] - 0.68) < 0.05
        and out["tide_type"] == "semidiurnal"
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Runs on pre-loaded leyte_tides.dat."

def _t4(fn):
    dt = 0.5
    t = _np.arange(720, dtype=float) * dt
    y = 0.2 + 1.1 * _np.cos(2 * _np.pi * t / 12.0)
    out = fn(y, dt_hours=dt)
    exp = {"dominant_freq_cph": 1.0/12.0, "dominant_period_hours": 12.0, "dominant_amplitude": 1.1, "tide_type": "semidiurnal"}
    ok = (
        abs(out["dominant_period_hours"] - 12.0) < 0.2
        and abs(out["dominant_freq_cph"] - 1.0/12.0) < 0.002
        and abs(out["dominant_amplitude"] - 1.1) < 0.02
        and out["tide_type"] == "semidiurnal"
    )
    return _fmt_val(exp), _fmt_val(out), ok, "30-minute sampling interval (dt_hours=0.5) catches hardcoded d=0.25 or d=1."

def _t5(fn):
    dt = 0.1
    t = _np.arange(1000, dtype=float) * dt
    y = 2.0 + 1.5 * _np.sin(2 * _np.pi * t / 4.0)
    out = fn(y, dt_hours=dt)
    exp = {"dominant_freq_cph": 0.25, "dominant_period_hours": 4.0, "dominant_amplitude": 1.5, "tide_type": "other"}
    ok = (
        abs(out["dominant_period_hours"] - 4.0) < 0.1
        and abs(out["dominant_freq_cph"] - 0.25) < 0.005
        and abs(out["dominant_amplitude"] - 1.5) < 0.02
        and out["tide_type"] == "other"
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Fast 6-min sampling (dt=0.1h) with 4h storm surge -> 'other'."

def _t6(fn):
    dt = 0.25
    t = _np.arange(2881, dtype=float) * dt
    y = -1.8 + 0.72 * _np.sin(2 * _np.pi * t / 24.0083)
    out = fn(y, dt_hours=dt)
    exp = {"dominant_freq_cph": 1.0/24.0083, "dominant_period_hours": 24.0083, "dominant_amplitude": 0.72, "tide_type": "diurnal"}
    ok = (
        abs(out["dominant_period_hours"] - 24.0083) < 0.8
        and abs(out["dominant_amplitude"] - 0.72) < 0.05
        and out["tide_type"] == "diurnal"
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Odd N=2881 and negative mean sea level (-1.8 m)."

_run_case("L3-1", "M2 Semidiurnal (dt=0.25h)", "visible", "N=1440, dt=0.25h, T≈12.41h", "analyze_tidal_harmonics", _t1)
_run_case("L3-2", "Diurnal Dominant (dt=0.25h)", "visible", "N=1440, dt=0.25h, T=24.0h", "analyze_tidal_harmonics", _t2)
_run_case("L3-3", "Pre-Loaded leyte_tides.dat", "visible", "leyte_tides.dat (1440 rows)", "analyze_tidal_harmonics", _t3)
_run_case("L3-4", "30-Min Sampling (dt=0.5h)", "edge", "N=720, dt=0.5h, T=12.0h", "analyze_tidal_harmonics", _t4)
_run_case("L3-5", "Storm Surge (dt=0.1h, 'other')", "edge", "N=1000, dt=0.1h, T=4.0h", "analyze_tidal_harmonics", _t5)
_run_case("L3-6", "Negative Datum & Odd Length", "edge", "N=2881 (odd), mean=-1.8m, T≈24h", "analyze_tidal_harmonics", _t6)
`,
  },

  // =========================================================================
  // L4: Linearly Drifting Climate Series (Detrending Before FFT)
  // =========================================================================
  {
    id: 'L4',
    number: 4,
    shortTitle: 'Detrended Climate FFT',
    title: 'Linearly Drifting Climate Series',
    subtitle: 'Linear Detrending (`np.polyfit`) Before DFT to Eliminate Low-Frequency Ramp Leakage',
    difficulty: 'Intermediate',
    topicTags: ['Detrending', 'np.polyfit', 'Leakage Fix', 'Climate Drift'],
    professorTwist:
      'Real-world temperature records have a long-term warming trend! If you only subtract the mean and run FFT on a ramp + sine wave, the sawtooth jump between start and end floods the lowest frequency bins and can completely bury the annual cycle.',
    problemStatement:
      'A 21st-century temperature record (`warming_climate.dat`) exhibits a strong linear warming (or cooling) drift superimposed on a seasonal oscillation:\n\n$$y(t) = a + b \\cdot t + A\\sin(2\\pi t / T)$$\n\nImplement `analyze_detrended_climate(values, dt_days=1.0)` to fit and subtract the linear trend $a + b \\cdot t$ using least squares (`np.polyfit(t, values, 1)` where `t = np.arange(N) * dt_days`), then apply FFT to the detrended residuals to recover the true seasonal period and amplitude.',
    procedureSteps: [
      'Construct the time axis `t = np.arange(len(values), dtype=float) * float(dt_days)`.',
      'Fit a degree-1 polynomial: `slope, intercept = np.polyfit(t, values, 1)`.',
      'Compute residuals `detrended = values - (slope * t + intercept)`.',
      'Run `fft(detrended)` and `fftfreq(n, d=dt_days)` to get positive-frequency amplitudes `(2.0 / n) * np.abs(...)`.',
      'If `max(pos_amp) < 1e-6`, return `dominant_period_days = 0.0` and `dominant_amplitude = 0.0` (pure linear ramp edge case).',
    ],
    inputFormat: [
      '`values`: 1D array-like of temperature readings (°C).',
      '`dt_days`: Sampling interval in days (default `1.0`).',
      'Virtual file `warming_climate.dat` (`[Day, TempC]`, $N = 1825$ days).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`slope_per_day` (`float`): Fitted linear slope $b$ (°C/day).',
      '`intercept` (`float`): Fitted intercept $a$ at $t = 0$ (°C).',
      '`dominant_period_days` (`float`): Dominant period of the detrended residual in days (`0.0` for pure ramp).',
      '`dominant_amplitude` (`float`): Physical amplitude of the residual peak in °C (`0.0` for pure ramp).',
    ],
    constraints: [
      '$dt_{\\text{days}} > 0$ (may be `2.0` days in edge cases).',
      'Warming/cooling ramp may be 100× larger in peak-to-peak height than the seasonal oscillation.',
      'Pure linear trend ($A = 0$) must return `0.0` for both dominant period and amplitude.',
    ],
    dataset: {
      filename: 'warming_climate.dat',
      columns: ['Day', 'TempC'],
      samplingInfo: '1825 daily samples (5 years), dt = 1.0 day, strong warming drift',
      previewRows: `0    14.0000
1    14.1753
2    14.3497
3    14.5223
...`,
      setupCode: `import numpy as np
_N = 1825
_t = np.arange(_N, dtype=float)
_y = 14.0 + 0.03 * _t + 8.5 * np.sin(2 * np.pi * _t / 365.0)
np.savetxt("warming_climate.dat", np.column_stack([_t, _y]), fmt=["%d", "%.6f"])`,
    },
    sampleCases: [
      {
        id: 'L4-S1',
        label: 'Sample 1 — Massive Warming Ramp (+0.15°C/day)',
        inputDescription: 'N = 1825 days, ramp climbs +273.75°C while annual sine is only 2.5°C',
        inputCodePreview: 'y = 10.0 + 0.15 * t + 2.5 * np.sin(2 * np.pi * t / 365.0)\nres = analyze_detrended_climate(y)',
        expectedOutput: `{ slope_per_day: 0.1500, intercept: 10.0000, dominant_period_days: 365.0000, dominant_amplitude: 2.5000 }`,
        explanation: 'Without linear detrending, the +274°C ramp completely swamps the 2.5°C seasonal cycle in the FFT.',
      },
      {
        id: 'L4-S2',
        label: 'Sample 2 — Pure Linear Ramp (Zero Oscillation)',
        inputDescription: 'N = 365 days, y = 20.0 + 0.05 * t',
        inputCodePreview: 'res = analyze_detrended_climate(20.0 + 0.05 * t)',
        expectedOutput: `{ slope_per_day: 0.0500, intercept: 20.0000, dominant_period_days: 0.0000, dominant_amplitude: 0.0000 }`,
        explanation: 'After subtracting the linear fit, all residuals are ~0, so peak period and amplitude return 0.0.',
      },
    ],
    functionName: 'analyze_detrended_climate',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_detrended_climate(values, dt_days=1.0):
    """
    Remove a linear trend before FFT to uncover hidden periodic cycles.

    Returns dict with:
        'slope_per_day', 'intercept', 'dominant_period_days', 'dominant_amplitude'
    """
    y = np.asarray(values, dtype=float).ravel()
    n = len(y)
    t = np.arange(n, dtype=float) * float(dt_days)

    # TODO 1: Fit slope & intercept with np.polyfit(t, y, 1)
    # TODO 2: Subtract the linear trend to get residuals
    # TODO 3: Run FFT on residuals using d=dt_days and find dominant period/amplitude
    return {
        "slope_per_day": 0.0,
        "intercept": 0.0,
        "dominant_period_days": 0.0,
        "dominant_amplitude": 0.0,
    }


if __name__ == "__main__":
    raw = np.loadtxt("warming_climate.dat")
    res = analyze_detrended_climate(raw[:, 1], dt_days=1.0)
    print("Result:", res)
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, fftfreq


def analyze_detrended_climate(values, dt_days=1.0):
    y = np.asarray(values, dtype=float).ravel()
    n = len(y)
    dt = float(dt_days)
    t = np.arange(n, dtype=float) * dt

    slope, intercept = np.polyfit(t, y, 1)
    trend = slope * t + intercept
    detrended = y - trend

    y_fft = fft(detrended)
    freqs = fftfreq(n, d=dt)
    pos_f = freqs[1 : n // 2]
    pos_amp = (2.0 / n) * np.abs(y_fft[1 : n // 2])

    if len(pos_amp) == 0 or float(np.max(pos_amp)) < 1e-6:
        return {
            "slope_per_day": float(slope),
            "intercept": float(intercept),
            "dominant_period_days": 0.0,
            "dominant_amplitude": 0.0,
        }

    idx = int(np.argmax(pos_amp))
    return {
        "slope_per_day": float(slope),
        "intercept": float(intercept),
        "dominant_period_days": float(1.0 / pos_f[idx]),
        "dominant_amplitude": float(pos_amp[idx]),
    }


if __name__ == "__main__":
    raw = np.loadtxt("warming_climate.dat")
    t, y = raw[:, 0], raw[:, 1]
    res = analyze_detrended_climate(y, dt_days=1.0)
    print("Result:", res)

    trend = res["slope_per_day"] * t + res["intercept"]
    resid = y - trend
    n = len(y)
    f = fftfreq(n, d=1.0)[1 : n // 2]
    amp_raw = (2.0 / n) * np.abs(fft(y - np.mean(y))[1 : n // 2])
    amp_det = (2.0 / n) * np.abs(fft(resid)[1 : n // 2])

    fig, axes = plt.subplots(3, 1, figsize=(10, 8))
    axes[0].plot(t, y, color="gray", alpha=0.8, label="Raw")
    axes[0].plot(t, trend, color="crimson", linestyle="--", label="Linear Trend")
    axes[0].legend()
    axes[0].set_title("Drifting Climate Record & Fitted Trend")
    axes[0].grid(alpha=0.3)

    axes[1].plot(t, resid, color="royalblue", linewidth=0.9)
    axes[1].set_title("Detrended Residuals")
    axes[1].set_ylabel("Temp Anomaly (°C)")
    axes[1].grid(alpha=0.3)

    axes[2].plot(1.0 / f, amp_raw, color="gray", alpha=0.5, label="Without Detrend")
    axes[2].plot(1.0 / f, amp_det, color="green", label="Detrended")
    axes[2].set_xlim(0, 600)
    axes[2].legend()
    axes[2].set_title("Period Spectrum Comparison")
    axes[2].set_xlabel("Period (Days)")
    axes[2].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'Use `slope, intercept = np.polyfit(t, y, 1)` where `t = np.arange(n) * dt_days` so `slope` already has units of °C/day even when `dt_days != 1.0`.',
      'Pure linear ramps produce residuals of order $10^{-14}$ — check `np.max(pos_amp) < 1e-6`.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _t1(fn):
    t = _np.arange(1825, dtype=float)
    y = 14.0 + 0.03 * t + 8.5 * _np.sin(2 * _np.pi * t / 365.0)
    exp_s, exp_i = _np.polyfit(t, y, 1)
    out = fn(y, dt_days=1.0)
    exp = {"slope_per_day": float(exp_s), "intercept": float(exp_i), "dominant_period_days": 365.0, "dominant_amplitude": 8.5}
    ok = (
        abs(out["slope_per_day"] - exp_s) < 1e-4
        and abs(out["intercept"] - exp_i) < 0.05
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 8.5) < 0.35
    )
    return _fmt_val(exp), _fmt_val(out), ok, "5-year warming series with 365d seasonal wave (OLS detrend)."

def _t2(fn):
    t = _np.arange(1460, dtype=float)
    y = 22.0 + 0.01 * t + 5.0 * _np.sin(2 * _np.pi * t / 182.5)
    exp_s, exp_i = _np.polyfit(t, y, 1)
    out = fn(y, dt_days=1.0)
    exp = {"slope_per_day": float(exp_s), "intercept": float(exp_i), "dominant_period_days": 182.5, "dominant_amplitude": 5.0}
    ok = (
        abs(out["slope_per_day"] - exp_s) < 1e-4
        and abs(out["intercept"] - exp_i) < 0.05
        and abs(out["dominant_period_days"] - 182.5) < 1.0
        and abs(out["dominant_amplitude"] - 5.0) < 0.2
    )
    return _fmt_val(exp), _fmt_val(out), ok, "4-year mild drift with semi-annual (182.5d) cycle."

def _t3(fn):
    raw = _np.loadtxt("warming_climate.dat")
    exp_s, exp_i = _np.polyfit(raw[:, 0], raw[:, 1], 1)
    out = fn(raw[:, 1], dt_days=1.0)
    exp = {"slope_per_day": float(exp_s), "intercept": float(exp_i), "dominant_period_days": 365.0, "dominant_amplitude": 8.5}
    ok = (
        abs(out["slope_per_day"] - exp_s) < 1e-4
        and abs(out["dominant_period_days"] - 365.0) < 1.0
        and abs(out["dominant_amplitude"] - 8.5) < 0.35
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Runs on pre-loaded warming_climate.dat."

def _t4(fn):
    t = _np.arange(1825, dtype=float)
    y = 10.0 + 0.15 * t + 2.5 * _np.sin(2 * _np.pi * t / 365.0)
    exp_s, exp_i = _np.polyfit(t, y, 1)
    out = fn(y, dt_days=1.0)
    exp = {"slope_per_day": float(exp_s), "intercept": float(exp_i), "dominant_period_days": 365.0, "dominant_amplitude": 2.5}
    ok = (
        abs(out["slope_per_day"] - exp_s) < 1e-4
        and abs(out["dominant_period_days"] - 365.0) < 1.5
        and abs(out["dominant_amplitude"] - 2.5) < 0.2
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Massive +0.15°C/day ramp (+274°C total) dwarfs 2.5°C oscillation."

def _t5(fn):
    dt = 2.0
    t = _np.arange(730, dtype=float) * dt
    y = 30.0 - 0.02 * t + 4.0 * _np.sin(2 * _np.pi * t / 365.0)
    exp_s, exp_i = _np.polyfit(t, y, 1)
    out = fn(y, dt_days=dt)
    exp = {"slope_per_day": float(exp_s), "intercept": float(exp_i), "dominant_period_days": 365.0, "dominant_amplitude": 4.0}
    ok = (
        abs(out["slope_per_day"] - exp_s) < 1e-4
        and abs(out["intercept"] - exp_i) < 0.05
        and abs(out["dominant_period_days"] - 365.0) < 2.0
        and abs(out["dominant_amplitude"] - 4.0) < 0.25
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Negative cooling slope with dt_days=2.0."

def _t6(fn):
    t = _np.arange(365, dtype=float)
    y = 20.0 + 0.05 * t
    out = fn(y, dt_days=1.0)
    exp = {"slope_per_day": 0.05, "intercept": 20.0, "dominant_period_days": 0.0, "dominant_amplitude": 0.0}
    ok = (
        abs(out["slope_per_day"] - 0.05) < 1e-5
        and abs(out["intercept"] - 20.0) < 1e-5
        and abs(out["dominant_period_days"]) < 1e-6
        and abs(out["dominant_amplitude"]) < 1e-6
    )
    return _fmt_val(exp), _fmt_val(out), ok, "Pure linear ramp leaves zero periodic residual."

_run_case("L4-1", "5-Year Warming + 365d Cycle", "visible", "N=1825, slope=+0.03, T=365d", "analyze_detrended_climate", _t1)
_run_case("L4-2", "4-Year Mild Drift + 182.5d", "visible", "N=1460, slope=+0.01, T=182.5d", "analyze_detrended_climate", _t2)
_run_case("L4-3", "Pre-Loaded warming_climate.dat", "visible", "warming_climate.dat (1825 rows)", "analyze_detrended_climate", _t3)
_run_case("L4-4", "Extreme +0.15°C/day Ramp", "edge", "N=1825, +274°C drift vs 2.5°C wave", "analyze_detrended_climate", _t4)
_run_case("L4-5", "Cooling Slope & dt_days=2.0", "edge", "N=730, dt=2.0d, slope=-0.02", "analyze_detrended_climate", _t5)
_run_case("L4-6", "Pure Linear Ramp (No Wave)", "edge", "N=365, y = 20 + 0.05t", "analyze_detrended_climate", _t6)
`,
  },

  // =========================================================================
  // L5: Low-Pass FFT Denoising & Symmetric IFFT Reconstruction
  // =========================================================================
  {
    id: 'L5',
    number: 5,
    shortTitle: 'Low-Pass FFT & IFFT',
    title: 'Low-Pass FFT Denoising & Symmetric IFFT',
    subtitle: 'Symmetric Positive/Negative Frequency Zeroing, Real Reconstruction & Energy Retention',
    difficulty: 'Intermediate',
    topicTags: ['ifft', 'Low-Pass Filter', 'Conjugate Symmetry', 'Energy %'],
    professorTwist:
      'Last year’s notebook imported `ifft` on line 3 (`from scipy.fftpack import fft, ifft, fftfreq`) but never used it! A natural finals variation is asking you to zero high-frequency noise using `np.abs(freqs) > cutoff_freq` and reconstruct the clean signal with `ifft`.',
    problemStatement:
      'Solar irradiance sensor data (`solar_irradiance.dat`) is contaminated by high-frequency electronic jitter. Implement `lowpass_fft_denoise(signal, cutoff_freq, dt=1.0)` that:\n\n1. Computes `X = fft(signal)` and `freqs = fftfreq(N, d=dt)`.\n2. Zeros out all frequency bins where **`np.abs(freqs) > cutoff_freq`** (preserving **both** positive and negative halves so conjugate symmetry holds!).\n3. Reconstructs `x_raw = ifft(X_filt)` and records `max_imag_residual = float(np.max(np.abs(np.imag(x_raw))))`.\n4. Takes `denoised = np.real(x_raw)` and reports `rms_removed` and `retained_energy_pct`.',
    procedureSteps: [
      'Compute `X = fft(x)` and `freqs = fftfreq(len(x), d=float(dt))`.',
      'Apply the symmetric mask: `X_filt = np.where(np.abs(freqs) <= float(cutoff_freq), X, 0.0)`.',
      'Reconstruct `x_rec = ifft(X_filt)` and measure `max_imag_residual = float(np.max(np.abs(x_rec.imag)))`.',
      'Set `denoised = x_rec.real` and compute `rms_removed = float(np.sqrt(np.mean((x - denoised) ** 2)))`.',
      'Compute `retained_energy_pct = 100.0 * sum(denoised^2) / sum(x^2)` (return `100.0` if total energy is zero).',
    ],
    inputFormat: [
      '`signal`: 1D array-like real-valued signal.',
      '`cutoff_freq`: Non-negative float cutoff frequency (cycles per `dt` unit).',
      '`dt`: Sampling spacing (default `1.0`).',
      'Virtual file `solar_irradiance.dat` (`[Day, IrradianceWm2]`, $N = 730$ days).',
    ],
    outputFormat: [
      'Return a Python `dict` with keys:',
      '`denoised` (`np.ndarray` or `list[float]`): Real reconstructed signal of length $N$.',
      '`rms_removed` (`float`): Root-mean-square magnitude of removed residual $\\sqrt{\\text{mean}((x - \\hat{x})^2)}$.',
      '`retained_energy_pct` (`float`): Percentage of total signal energy retained (`0`–`100`).',
      '`max_imag_residual` (`float`): Maximum `|imag(ifft(X_filt))|` (must be $< 10^{-9}$ for symmetric masks!).',
    ],
    constraints: [
      'Do **not** zero only `freqs > cutoff_freq` — forgetting `np.abs(freqs)` breaks Hermitian symmetry and halves amplitude while producing huge imaginary residuals!',
      '`cutoff_freq = 0.0` keeps only the DC component (constant mean signal).',
      '`cutoff_freq` above Nyquist ($0.5 / dt$) must pass the signal through unchanged.',
    ],
    dataset: {
      filename: 'solar_irradiance.dat',
      columns: ['Day', 'IrradianceWm2'],
      samplingInfo: '730 daily samples (2 years), dt = 1.0 day',
      previewRows: `0    450.0000
1    451.7213
2    486.2654
3    465.1585
...`,
      setupCode: `import numpy as np
_N = 730
_t = np.arange(_N, dtype=float)
_clean = 450.0 + 100.0 * np.sin(2 * np.pi * _t / 365.0)
_noise = 30.0 * np.sin(2 * np.pi * _t / 5.0)
_sig = _clean + _noise
np.savetxt("solar_irradiance.dat", np.column_stack([_t, _sig]), fmt=["%d", "%.6f"])`,
    },
    sampleCases: [
      {
        id: 'L5-S1',
        label: 'Sample 1 — 365d Solar + 5d Noise (cutoff=0.05)',
        inputDescription: 'N = 730, clean 365d sine (100 W/m²) + 5d jitter (30 W/m²), cutoff=0.05 cpd',
        inputCodePreview: 'res = lowpass_fft_denoise(sig, cutoff_freq=0.05, dt=1.0)',
        expectedOutput: `{ rms_removed: 21.2132, max_imag_residual: 0.0000, retained_energy_pct: 99.7824 }`,
        explanation: '5d jitter sits at 0.2 cpd (> 0.05) and is completely removed; its RMS is 30/sqrt(2) = 21.2132.',
      },
      {
        id: 'L5-S2',
        label: 'Sample 2 — cutoff_freq = 0.0 (DC Only)',
        inputDescription: 'Any signal with mean 50.0, cutoff_freq=0.0',
        inputCodePreview: 'res = lowpass_fft_denoise(sig, cutoff_freq=0.0, dt=1.0)',
        expectedOutput: `{ denoised: [50.0, 50.0, ...], max_imag_residual: 0.0000 }`,
        explanation: 'Only bin k=0 survives, reconstructing the exact constant mean.',
      },
    ],
    functionName: 'lowpass_fft_denoise',
    packages: ['numpy', 'scipy', 'matplotlib'],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, ifft, fftfreq


def lowpass_fft_denoise(signal, cutoff_freq, dt=1.0):
    """
    Apply an ideal symmetric low-pass filter in the FFT domain and reconstruct via IFFT.

    Returns dict with:
        'denoised', 'rms_removed', 'retained_energy_pct', 'max_imag_residual'
    """
    x = np.asarray(signal, dtype=float).ravel()

    # TODO 1: Compute fft(x) and fftfreq(len(x), d=dt)
    # TODO 2: Zero bins where np.abs(freqs) > cutoff_freq (keep BOTH + and - freqs!)
    # TODO 3: Reconstruct with ifft and measure max imaginary residual before taking .real
    # TODO 4: Compute rms_removed and retained_energy_pct
    return {
        "denoised": x.copy(),
        "rms_removed": 0.0,
        "retained_energy_pct": 100.0,
        "max_imag_residual": 0.0,
    }


if __name__ == "__main__":
    raw = np.loadtxt("solar_irradiance.dat")
    res = lowpass_fft_denoise(raw[:, 1], cutoff_freq=0.05, dt=1.0)
    print("rms_removed:", round(res["rms_removed"], 4))
    print("retained_energy_pct:", round(res["retained_energy_pct"], 4))
    print("max_imag_residual:", res["max_imag_residual"])
`,
    referenceSolution: `import numpy as np
import matplotlib.pyplot as plt
from scipy.fftpack import fft, ifft, fftfreq


def lowpass_fft_denoise(signal, cutoff_freq, dt=1.0):
    x = np.asarray(signal, dtype=float).ravel()
    n = len(x)
    X = fft(x)
    freqs = fftfreq(n, d=float(dt))

    X_filt = np.where(np.abs(freqs) <= float(cutoff_freq), X, 0.0)
    x_rec = ifft(X_filt)
    max_imag = float(np.max(np.abs(np.imag(x_rec))))
    denoised = np.real(x_rec)

    diff = x - denoised
    rms_removed = float(np.sqrt(np.mean(diff ** 2)))
    total_energy = float(np.sum(x ** 2))
    retained_energy = float(np.sum(denoised ** 2))
    retained_pct = 100.0 if total_energy == 0.0 else 100.0 * (retained_energy / total_energy)

    return {
        "denoised": denoised,
        "rms_removed": rms_removed,
        "retained_energy_pct": retained_pct,
        "max_imag_residual": max_imag,
    }


if __name__ == "__main__":
    raw = np.loadtxt("solar_irradiance.dat")
    t, sig = raw[:, 0], raw[:, 1]
    res = lowpass_fft_denoise(sig, cutoff_freq=0.05, dt=1.0)
    print("rms_removed:", round(res["rms_removed"], 4))
    print("retained_energy_pct:", round(res["retained_energy_pct"], 4))
    print("max_imag_residual:", f"{res['max_imag_residual']:.3e}")

    n = len(sig)
    f = fftfreq(n, d=1.0)
    amp_raw = (2.0 / n) * np.abs(fft(sig - np.mean(sig)))
    amp_flt = (2.0 / n) * np.abs(fft(res["denoised"] - np.mean(res["denoised"])))

    fig, axes = plt.subplots(3, 1, figsize=(10, 8))
    axes[0].plot(t, sig, color="lightgray", label="Noisy")
    axes[0].plot(t, res["denoised"], color="crimson", linewidth=1.3, label="Denoised")
    axes[0].legend()
    axes[0].set_title("Solar Irradiance: Noisy vs Low-Pass Denoised")
    axes[0].grid(alpha=0.3)

    mask = f > 0
    axes[1].stem(f[mask], amp_raw[mask], markerfmt=" ", basefmt="-b")
    axes[1].axvline(0.05, color="red", linestyle="--", label="Cutoff 0.05 cpd")
    axes[1].legend()
    axes[1].set_title("Original Frequency Spectrum")
    axes[1].grid(alpha=0.3)

    axes[2].stem(f[mask], amp_flt[mask], markerfmt=" ", basefmt="-g")
    axes[2].set_xlim(0, 0.25)
    axes[2].set_title("Filtered Frequency Spectrum")
    axes[2].set_xlabel("Frequency (cycles/day)")
    axes[2].grid(alpha=0.3)

    plt.tight_layout()
    plt.show()
`,
    hints: [
      'Use `np.abs(freqs) <= cutoff_freq` so both positive and negative mirror bins survive identically.',
      'Measure `max_imag_residual = float(np.max(np.abs(np.imag(x_rec))))` **before** taking `np.real(x_rec)`.',
    ],
    testHarnessCode: `${PYTHON_HARNESS_PRELUDE}
import numpy as _np

def _t1(fn):
    t = _np.arange(730, dtype=float)
    clean = 450.0 + 100.0 * _np.sin(2 * _np.pi * t / 365.0)
    noise = 30.0 * _np.sin(2 * _np.pi * t / 5.0)
    out = fn(clean + noise, cutoff_freq=0.05, dt=1.0)
    den = _np.asarray(out["denoised"], dtype=float)
    max_err = float(_np.max(_np.abs(den - clean)))
    exp_rms = 30.0 / _np.sqrt(2.0)
    ok = (
        den.shape == clean.shape
        and max_err < 1e-6
        and abs(out["rms_removed"] - exp_rms) < 1e-4
        and out["max_imag_residual"] < 1e-9
        and 99.0 < out["retained_energy_pct"] < 100.0
    )
    return (
        f"max|denoised-clean|<1e-6, rms={_fmt_val(exp_rms)}, max_imag<1e-9",
        f"max|err|={_fmt_val(max_err)}, rms={_fmt_val(out['rms_removed'])}, max_imag={_fmt_val(out['max_imag_residual'])}, energy={_fmt_val(out['retained_energy_pct'])}%",
        ok,
        "Exact recovery of 365d solar cycle after stripping 5d noise."
    )

def _t2(fn):
    t = _np.arange(400, dtype=float)
    clean = 10.0 + 5.0 * _np.sin(2 * _np.pi * t / 200.0) + 3.0 * _np.cos(2 * _np.pi * t / 50.0)
    noise = 4.0 * _np.sin(2 * _np.pi * t / 4.0)
    out = fn(clean + noise, cutoff_freq=0.05, dt=1.0)
    den = _np.asarray(out["denoised"], dtype=float)
    max_err = float(_np.max(_np.abs(den - clean)))
    ok = max_err < 1e-6 and out["max_imag_residual"] < 1e-9 and abs(out["rms_removed"] - 4.0/_np.sqrt(2.0)) < 1e-4
    return (
        f"max|err|<1e-6, rms={_fmt_val(4.0/_np.sqrt(2.0))}, max_imag<1e-9",
        f"max|err|={_fmt_val(max_err)}, rms={_fmt_val(out['rms_removed'])}, max_imag={_fmt_val(out['max_imag_residual'])}",
        ok,
        "Multi-tone passband (200d & 50d) preserved while 4d tone removed."
    )

def _t3(fn):
    raw = _np.loadtxt("solar_irradiance.dat")
    t, sig = raw[:, 0], raw[:, 1]
    clean = 450.0 + 100.0 * _np.sin(2 * _np.pi * t / 365.0)
    out = fn(sig, cutoff_freq=0.05, dt=1.0)
    den = _np.asarray(out["denoised"], dtype=float)
    max_err = float(_np.max(_np.abs(den - clean)))
    ok = max_err < 1e-3 and out["max_imag_residual"] < 1e-9 and abs(out["rms_removed"] - 21.2132) < 0.01
    return (
        "max|err|<1e-3, rms=21.2132, max_imag<1e-9",
        f"max|err|={_fmt_val(max_err)}, rms={_fmt_val(out['rms_removed'])}, max_imag={_fmt_val(out['max_imag_residual'])}",
        ok,
        "Runs on pre-loaded solar_irradiance.dat."
    )

def _t4(fn):
    t = _np.arange(200, dtype=float)
    sig = 50.0 + 10.0 * _np.sin(2 * _np.pi * t / 20.0)
    out = fn(sig, cutoff_freq=0.0, dt=1.0)
    den = _np.asarray(out["denoised"], dtype=float)
    max_err = float(_np.max(_np.abs(den - 50.0)))
    ok = max_err < 1e-8 and out["max_imag_residual"] < 1e-9 and abs(out["rms_removed"] - 10.0/_np.sqrt(2.0)) < 1e-4
    return (
        f"denoised==50.0 everywhere, rms={_fmt_val(10.0/_np.sqrt(2.0))}",
        f"max|den-50|={_fmt_val(max_err)}, rms={_fmt_val(out['rms_removed'])}, max_imag={_fmt_val(out['max_imag_residual'])}",
        ok,
        "cutoff_freq=0.0 keeps only the DC mean component."
    )

def _t5(fn):
    t = _np.arange(128, dtype=float)
    sig = 5.0 + 3.0 * _np.sin(2 * _np.pi * t / 16.0) + 1.0 * _np.cos(2 * _np.pi * t / 4.0)
    out = fn(sig, cutoff_freq=1.0, dt=1.0)
    den = _np.asarray(out["denoised"], dtype=float)
    max_err = float(_np.max(_np.abs(den - sig)))
    ok = max_err < 1e-8 and abs(out["rms_removed"]) < 1e-8 and abs(out["retained_energy_pct"] - 100.0) < 1e-6
    return (
        "max|err|<1e-8, rms=0.0, retained=100.0%",
        f"max|err|={_fmt_val(max_err)}, rms={_fmt_val(out['rms_removed'])}, retained={_fmt_val(out['retained_energy_pct'])}%",
        ok,
        "Cutoff above Nyquist passes the entire signal unchanged."
    )

def _t6(fn):
    t = _np.arange(365, dtype=float)
    clean = 20.0 + 12.0 * _np.sin(2 * _np.pi * t / 73.0)
    noise = 8.0 * _np.sin(2 * _np.pi * t / 3.65)
    out = fn(clean + noise, cutoff_freq=0.1, dt=1.0)
    den = _np.asarray(out["denoised"], dtype=float)
    max_err = float(_np.max(_np.abs(den - clean)))
    ok = max_err < 1e-6 and out["max_imag_residual"] < 1e-9
    return (
        "max|err|<1e-6, max_imag<1e-9 (catches asymmetric masking!)",
        f"max|err|={_fmt_val(max_err)}, max_imag={_fmt_val(out['max_imag_residual'])}",
        ok,
        "Odd N=365 verifies both + and - FFT bins are masked symmetrically (exact 5 & 100 cycles)."
    )

_run_case("L5-1", "365d Solar + 5d Jitter", "visible", "N=730, cutoff=0.05 cpd", "lowpass_fft_denoise", _t1)
_run_case("L5-2", "Multi-Tone Passband", "visible", "N=400, keep 200d+50d, drop 4d", "lowpass_fft_denoise", _t2)
_run_case("L5-3", "Pre-Loaded solar_irradiance.dat", "visible", "solar_irradiance.dat (730 rows)", "lowpass_fft_denoise", _t3)
_run_case("L5-4", "cutoff_freq = 0.0 (DC Only)", "edge", "N=200, cutoff=0.0", "lowpass_fft_denoise", _t4)
_run_case("L5-5", "Cutoff Above Nyquist (Pass-Through)", "edge", "N=128, cutoff=1.0 (>0.5)", "lowpass_fft_denoise", _t5)
_run_case("L5-6", "Odd N=365 Symmetry Check", "edge", "N=365 (odd), symmetric +/- mask", "lowpass_fft_denoise", _t6)
`,
  },
];
