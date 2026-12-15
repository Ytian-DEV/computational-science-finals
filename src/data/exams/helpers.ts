import { McqChoice, McqQuestion, ChoiceKey } from '../../types/exam';

export function mcq(
  examId: string,
  number: number,
  topic: string,
  prompt: string,
  a: string,
  b: string,
  c: string,
  d: string,
  answer: ChoiceKey,
  explanation: string
): McqQuestion {
  const choices: McqChoice[] = [
    { key: 'A', text: a },
    { key: 'B', text: b },
    { key: 'C', text: c },
    { key: 'D', text: d },
  ];
  return {
    id: `${examId}-q${number}`,
    number,
    topic,
    prompt,
    choices,
    answer,
    explanation,
  };
}

export interface WaveVerifierOptions {
  sr?: number;
  frequencies: number[];
  amplitudes: number[];
  useCosine?: boolean;
  mixedCosineFreqs?: number[];
  amModulated?: { fc: number; fm: number; m: number };
  requireFilteredVar?: boolean;
  cutoffHz?: number;
}

export function makeWaveFftVerifier(opts: WaveVerifierOptions): string {
  const sr = opts.sr ?? 1000;
  const freqsPy = JSON.stringify(opts.frequencies);
  const ampsPy = JSON.stringify(opts.amplitudes);
  const useCosPy = opts.useCosine ? 'True' : 'False';
  const mixedCosPy = JSON.stringify(opts.mixedCosineFreqs ?? []);
  const amPy = opts.amModulated ? JSON.stringify(opts.amModulated) : 'None';
  const reqFiltPy = opts.requireFilteredVar ? 'True' : 'False';
  const cutoffPy = opts.cutoffHz ?? 10;

  return `
import numpy as np
from numpy.fft import fft, ifft

__sr = ${sr}
__freqs = ${freqsPy}
__amps = ${ampsPy}
__use_cos = ${useCosPy}
__mixed_cos = ${mixedCosPy}
__am_cfg = ${amPy}
__req_filt = ${reqFiltPy}
__cutoff = ${cutoffPy}

def __build_ref(t_arr):
    if __am_cfg is not None:
        fc, fm, m = __am_cfg['fc'], __am_cfg['fm'], __am_cfg['m']
        return (1.0 + m * np.cos(2 * np.pi * fm * t_arr)) * np.sin(2 * np.pi * fc * t_arr)
    y = np.zeros_like(t_arr, dtype=float)
    for f_i, a_i in zip(__freqs, __amps):
        if __use_cos:
            y = y + a_i * np.cos(2 * np.pi * f_i * t_arr)
        else:
            y = y + a_i * np.sin(2 * np.pi * f_i * t_arr)
    for idx, fc_i in enumerate(__mixed_cos):
        y = y + (1.0 / (idx + 2)) * np.cos(2 * np.pi * fc_i * t_arr)
    return y

__t_var = locals().get('time', locals().get('t', None))
__x_var = locals().get('x', None)
__X_var = locals().get('X', None)
__freq_var = locals().get('freq', None)

# 1. Time vector check (6 pts)
__t_ok = False
__t_detail = "Define 'time' or 't' with sr=" + str(__sr) + " samples over [0, 1)."
if __t_var is not None:
    try:
        __ta = np.asarray(__t_var, dtype=float)
        if len(__ta) == __sr and abs(float(__ta[0])) < 1e-6 and 0.98 <= float(__ta[-1]) <= 1.001:
            __t_ok = True
            __t_detail = f"Time grid verified: {len(__ta)} samples from {__ta[0]:.3f} to {__ta[-1]:.4f}."
        else:
            __t_detail = f"Expected {__sr} samples in [0, 1); got len={len(__ta)}, range=[{__ta[0]:.3f}, {__ta[-1]:.3f}]."
    except Exception as ex:
        __t_detail = f"Invalid time array: {ex}"

__checks__.append({
    'label': 'Sampling Grid (t / time)',
    'passed': __t_ok,
    'points': 6 if __t_ok else 0,
    'maxPoints': 6,
    'detail': __t_detail
})

# 2. Waveform synthesis check (10 pts)
__x_ok = False
__x_detail = "Synthesize waveform into variable 'x'."
__x_ref_best = None
if __x_var is not None:
    try:
        __xa = np.asarray(__x_var, dtype=float)
        __t_a = np.arange(0, 1, 1.0 / __sr)
        __t_b = np.linspace(0, 1, __sr)
        __ref_a = __build_ref(__t_a)
        __ref_b = __build_ref(__t_b)
        __err_a = float(np.max(np.abs(__xa - __ref_a))) if len(__xa) == len(__ref_a) else 1e9
        __err_b = float(np.max(np.abs(__xa - __ref_b))) if len(__xa) == len(__ref_b) else 1e9
        __err = min(__err_a, __err_b)
        __x_ref_best = __ref_a if __err_a <= __err_b else __ref_b
        if __err < 0.05:
            __x_ok = True
            __x_detail = f"Signal 'x' matches target wave (max abs error = {__err:.2e})."
        else:
            __x_detail = f"Signal 'x' differs from target equation (max abs error = {__err:.4f})."
    except Exception as ex:
        __x_detail = f"Error checking 'x': {ex}"

__checks__.append({
    'label': 'Composite Wave Equation (x)',
    'passed': __x_ok,
    'points': 10 if __x_ok else 0,
    'maxPoints': 10,
    'detail': __x_detail
})

# 3. FFT Spectrum check (8 pts)
__fft_ok = False
__fft_detail = "Compute X = fft(x) and frequency bins 'freq = n / T'."
if __X_var is not None and __freq_var is not None and __x_ref_best is not None:
    try:
        __Xa = np.abs(np.asarray(__X_var))
        __fa = np.asarray(__freq_var, dtype=float)
        __Xref = np.abs(fft(__x_ref_best))
        if len(__Xa) == len(__Xref) and len(__fa) == len(__Xref):
            __mag_err = float(np.max(np.abs(__Xa - __Xref)))
            if __mag_err < 1.0 and abs(float(__fa[1]) - 1.0) < 0.05:
                __fft_ok = True
                __fft_detail = f"FFT magnitude spectrum & frequency axis verified (N={len(__Xa)})."
            else:
                __fft_detail = f"FFT magnitude or freq scaling mismatch (err={__mag_err:.2f}, df={__fa[1]:.3f})."
        else:
            __fft_detail = f"Length mismatch: len(X)={len(__Xa)}, len(freq)={len(__fa)}, expected {len(__Xref)}."
    except Exception as ex:
        __fft_detail = f"Error checking FFT: {ex}"

__checks__.append({
    'label': 'Fourier Transform & Frequency Axis (X, freq)',
    'passed': __fft_ok,
    'points': 8 if __fft_ok else 0,
    'maxPoints': 8,
    'detail': __fft_detail
})

# 4. Extra check (filtered signal or peak frequency check) (3 pts)
__extra_ok = False
__extra_detail = ""
if __req_filt:
    __xf = locals().get('x_filtered', None)
    if __xf is not None and __t_ok:
        try:
            __xfa = np.asarray(__xf, dtype=float)
            __t_a = np.arange(0, 1, 1.0 / __sr)
            __X_tmp = fft(__build_ref(__t_a))
            __f_tmp = np.arange(len(__X_tmp)) / (len(__X_tmp) / __sr)
            __X_tmp[(__f_tmp > __cutoff) & (__f_tmp < __sr - __cutoff)] = 0
            __xf_ref = np.real(ifft(__X_tmp))
            __err_f = float(np.max(np.abs(__xfa - __xf_ref)))
            if __err_f < 0.08:
                __extra_ok = True
                __extra_detail = f"Filtered signal 'x_filtered' verified (max err = {__err_f:.2e})."
            else:
                __extra_detail = f"'x_filtered' does not match low-pass cutoff {__cutoff} Hz (err={__err_f:.3f})."
        except Exception as ex:
            __extra_detail = f"Error checking 'x_filtered': {ex}"
    else:
        __extra_detail = "Compute inverse FFT into variable 'x_filtered'."
else:
    if __fft_ok:
        __Xa = np.abs(np.asarray(__X_var))
        __fa = np.asarray(__freq_var, dtype=float)
        __half = __Xa[:len(__Xa)//2]
        __peak_f = float(__fa[int(np.argmax(__half))])
        __extra_ok = True
        __extra_detail = f"Dominant spectral peak detected at {__peak_f:.1f} Hz."
    else:
        __extra_detail = "Complete FFT calculation to detect dominant spectral peaks."

__checks__.append({
    'label': 'Filtered Signal (x_filtered)' if __req_filt else 'Spectral Peak Integrity',
    'passed': __extra_ok,
    'points': 3 if __extra_ok else 0,
    'maxPoints': 3,
    'detail': __extra_detail
})

# 5. Plot generation check (3 pts)
__plot_ok = __num_plots__ >= 1
__checks__.append({
    'label': 'Matplotlib Visualization Rendered',
    'passed': __plot_ok,
    'points': 3 if __plot_ok else 0,
    'maxPoints': 3,
    'detail': f"Rendered {__num_plots__} plot(s)." if __plot_ok else "No Matplotlib plot detected. Include plt.plot / plt.stem and plt.show()."
})
`;
}
