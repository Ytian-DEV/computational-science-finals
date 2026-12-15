import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam5: MockExam = {
  id: 'E5',
  number: 5,
  shortTitle: 'Bessel Functions & FFT Filter',
  title: 'Mock Exam 5 — Bessel Special Functions, Low-Pass FFT Filtering & Limits',
  subtitle: 'SciPy special functions (`jn`, `jn_zeros`), spectral low-pass denoising via `fft`/`ifft`, and SymPy `limit`.',
  focusTags: ['Bessel Functions (LO 4.1.1)', 'FFT Low-Pass Filter + ifft', 'SymPy Limit & Sum'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (scipy.special Bessel functions & roots)',
    'LO 4.3.1 Use Fourier transform for signal processing (spectral filtering & inverse FFT)',
    'LO 4.4.1 Explore linear algebra equations and orthogonal modes',
    'CO 5 Manipulate mathematical expressions using SymPy integrate, limit, and Sum',
  ],
  test1: [
    mcq('E5', 1, 'Special Functions (LO 4.1.1)', 'Which function evaluates the Bessel function of the first kind of integer order $n$ at array $x$?', 'scipy.special.jn(n, x)', 'scipy.special.bessel(n, x)', 'scipy.integrate.jn(n, x)', 'numpy.bessel(n, x)', 'A', '`scipy.special.jn(n, x)` (or `jv(v, x)`) computes $J_n(x)$.'),
    mcq('E5', 2, 'Signal Processing (LO 4.3.1)', 'To remove high-frequency noise above a cutoff $f_c$ in the frequency domain before calling `ifft`, you should _______.', 'multiply the time signal by $f_c$', 'zero out bins of `X` where `freq > fc` (and symmetric negative frequencies)', 'sort the array `X` in descending order', 'take the determinant of `X`', 'B', 'An ideal low-pass spectral filter zeroes out FFT coefficients above the cutoff frequency (preserving conjugate symmetry for real `ifft`).'),
    mcq('E5', 3, 'SymPy (CO 5)', 'What does `limit((x**2 - 4)/(x - 2), x, 2)` return in SymPy?', '0', '2', '4', 'oo (infinity)', 'C', 'Factoring $(x-2)(x+2)/(x-2) = x+2$ yields $\\lim_{x\\to 2} (x+2) = 4$.'),
    mcq('E5', 4, 'Fourier Transform (LO 4.3.1)', 'After calling `ifft(X_filtered)`, why do we commonly take `.real` (or `np.real(...)`) before plotting?', 'To discard tiny $10^{-16}j$ floating-point rounding residuals', 'To double the frequency', 'To convert radians to degrees', 'Because `ifft` returns strings', 'A', 'Floating-point arithmetic leaves negligible imaginary noise (~`1e-16j`) even for symmetric real spectra.'),
    mcq('E5', 5, 'Physics Models (LO 4.1.1)', 'Bessel functions arise naturally when solving PDEs on a _______ domain.', 'circular / cylindrical', '1D infinite line', 'cubic Cartesian lattice only', 'discrete graph', 'A', 'Separating variables in polar/cylindrical coordinates leads directly to Bessel’s differential equation.'),
    mcq('E5', 6, 'SymPy (CO 5)', 'How is positive infinity represented in SymPy for limits and improper integrals?', 'inf', 'oo', 'np.inf', 'infty', 'B', 'SymPy uses two lowercase o’s (`oo`) for $+\\infty$ and `-oo` for $-\\infty$.'),
    mcq('E5', 7, 'Linear Algebra (LO 4.4.1)', 'Which matrix decomposition factors $A = U \\Sigma V^T$?', 'LU decomposition', 'Singular Value Decomposition (SVD)', 'Cholesky decomposition', 'QR decomposition', 'B', '`scipy.linalg.svd` computes the Singular Value Decomposition $U \\Sigma V^T$.'),
    mcq('E5', 8, 'CAS (CO 5)', 'Which two tools were explicitly highlighted as notable Computer Algebra Systems (CAS) in Python?', 'NumPy and SciPy', 'SymPy and Sage', 'Matplotlib and Seaborn', 'Pandas and Polars', 'B', 'SymPy and Sage are the two notable CAS in Python.'),
    mcq('E5', 9, 'Differential Equations (LO 4.2.1)', 'Which type of differential equation involves partial derivatives with respect to both $r$ and $t$?', 'ODE', 'PDE', 'Algebraic equation', 'Discrete map', 'B', 'Two or more independent variables ($r$ and $t$) defines a Partial Differential Equation (PDE).'),
    mcq('E5', 10, 'SymPy (CO 5)', 'What does `powsimp(x**a * x**b)` produce?', 'x**(a + b)', 'x**(a * b)', 'a*x + b*x', 'log(x)*(a+b)', 'A', '`powsimp` combines powers with matching bases or exponents.'),
    mcq('E5', 11, 'Optimization (LO 4.1.1)', 'Which SciPy submodule contains root-finding and minimization algorithms (`minimize`, `brentq`)?', 'scipy.special', 'scipy.optimize', 'scipy.fft', 'scipy.sparse', 'B', '`scipy.optimize` handles minimization, curve fitting, and root finding.'),
    mcq('E5', 12, 'Linear Algebra (LO 4.4.1)', 'A matrix where 98% of entries are zero is best stored as a _______ matrix.', 'Dense', 'Sparse', 'Vandermonde', 'Hankel', 'B', 'Sparse matrices (`scipy.sparse`) avoid storing zero entries.'),
    mcq('E5', 13, 'SymPy (CO 5)', 'Which SymPy function speeds up repeated numerical evaluation of a symbolic expression over a NumPy grid?', 'lambdify', 'sympify', 'doit', 'simplify', 'A', '`lambdify` compiles symbolic expressions into fast NumPy-compatible functions.'),
    mcq('E5', 14, 'Chaos (LO 4.2.1)', 'Why is the N-body problem ($N \\ge 3$) considered chaotic?', 'It has no gravitational forces', 'Small perturbations in initial positions/velocities grow exponentially', 'Its equations are linear', 'It uses sparse matrices', 'B', 'Three or more interacting masses exhibit sensitive dependence on initial conditions.'),
    mcq('E5', 15, 'SymPy Types (CO 5)', 'Which of these is NOT a valid SymPy numerical type?', 'Integer', 'Rational', 'Real', 'Floating', 'D', 'SymPy uses `Float`/`Real`, `Rational`, `Integer`, and `Imaginary`—not `Floating`.'),
  ],
  test2a: {
    title: 'Bessel Functions & Cylindrical Heat Mode Zeros',
    subtitle: 'Complete the 10 blanks to evaluate $J_0(x), J_1(x), J_2(x)$ and locate the roots of $J_0(x)$ using `scipy.special`.',
    description:
      'Bessel functions govern radial temperature profiles on a circular disk. Complete the SciPy code to compute $J_0, J_1, J_2$, find the first 3 positive zeros of $J_0$, and plot the curves with root markers.',
    equations: [
      'x^2 y\'\' + x y\' + (x^2 - n^2)y = 0',
      'J_n(x) = \\sum_{k=0}^{\\infty} \\frac{(-1)^k}{k!\\,(n+k)!}\\left(\\frac{x}{2}\\right)^{2k+n}',
    ],
    parametersNote: 'Domain: $x \\in [0, 15]$ with $200$ points; orders $n = 0, 1, 2$; find first $3$ roots of $J_0(x)$.',
    plotSpec: { kind: 'bessel_modes' },
    codeTemplate: `from scipy import {{b1}}
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace({{b2}}, {{b3}}, 200)
j0 = special.{{b4}}(0, x)
j1 = special.{{b5}}(1, x)
j2 = special.jn({{b6}}, x)

# First 3 positive zeros of J_0(x)
roots = special.{{b7}}(0, {{b8}})

plt.figure(figsize=(8, 4))
plt.plot(x, {{b9}}, 'b', label='J0(x)')
plt.plot(x, j1, 'r', label='J1(x)')
plt.plot(x, j2, 'g', label='J2(x)')
plt.scatter(roots, np.zeros_like(roots), color='k', zorder=5, label='J0 roots')
plt.axhline({{b10}}, color='gray', linestyle='--', linewidth=0.8)
plt.xlabel('x'); plt.ylabel('Jn(x)'); plt.legend()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'special', acceptedAnswers: ['special'], hint: 'SciPy submodule for Bessel, Gamma, and Error functions.' },
      { id: 'b2', label: '2', placeholder: '0', acceptedAnswers: ['0', '0.0'], hint: 'Start of domain [0, 15].' },
      { id: 'b3', label: '3', placeholder: '15', acceptedAnswers: ['15', '15.0'], hint: 'End of domain [0, 15].' },
      { id: 'b4', label: '4', placeholder: 'jn', acceptedAnswers: ['jn', 'jv'], hint: 'Bessel function of the first kind.' },
      { id: 'b5', label: '5', placeholder: 'jn', acceptedAnswers: ['jn', 'jv'], hint: 'Bessel function of the first kind.' },
      { id: 'b6', label: '6', placeholder: '2', acceptedAnswers: ['2'], hint: 'Order n = 2 for J2.' },
      { id: 'b7', label: '7', placeholder: 'jn_zeros', acceptedAnswers: ['jn_zeros'], hint: 'SciPy helper that returns the first k positive zeros of J_n.' },
      { id: 'b8', label: '8', placeholder: '3', acceptedAnswers: ['3'], hint: 'Number of roots requested.' },
      { id: 'b9', label: '9', placeholder: 'j0', acceptedAnswers: ['j0'], hint: 'Array holding J0(x).' },
      { id: 'b10', label: '10', placeholder: '0', acceptedAnswers: ['0', '0.0'], hint: 'Horizontal axis at y = 0.' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok_r = 'roots' in locals() and len(roots) == 3 and abs(float(roots[0]) - 2.404825) < 1e-3
ok_j = 'j0' in locals() and len(j0) == 200 and abs(float(j0[0]) - 1.0) < 1e-6
__checks__.append({'label': 'Bessel Curves & J0 Roots', 'passed': bool(ok_r and ok_j), 'points': 14 if (ok_r and ok_j) else 0, 'maxPoints': 14, 'detail': 'J0(0)=1 and first root ≈ 2.4048 verified.' if (ok_r and ok_j) else 'Check jn and jn_zeros.'})
__checks__.append({'label': 'Bessel Plot Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': 'Plot rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy import special
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 15, 200)
j0 = special.jn(0, x)
j1 = special.jn(1, x)
j2 = special.jn(2, x)

roots = special.jn_zeros(0, 3)

plt.figure(figsize=(8, 4))
plt.plot(x, j0, 'b', label='J0(x)')
plt.plot(x, j1, 'r', label='J1(x)')
plt.plot(x, j2, 'g', label='J2(x)')
plt.scatter(roots, np.zeros_like(roots), color='k', zorder=5, label='J0 roots')
plt.axhline(0, color='gray', linestyle='--', linewidth=0.8)
plt.xlabel('x'); plt.ylabel('Jn(x)'); plt.legend()
plt.show()`,
  },
  test2b: {
    title: 'Multi-Tone FFT & Low-Pass Spectral Filtering (`ifft`)',
    subtitle: 'Synthesize a 3-tone signal, compute `X = fft(x)`, zero out frequencies above 10 Hz, and reconstruct `x_filtered = np.real(ifft(...))`.',
    equation: '$$x(t) = \\sin(2\\pi (2) t) + 0.6\\sin(2\\pi (7) t) + 0.4\\sin(2\\pi (22) t)$$',
    parameterSpecs: [
      '• Components: $f = [2, 7, 22]$ Hz with amplitudes $[1.0, 0.6, 0.4]$',
      '• Sampling rate $sr = 1000$, `t = np.arange(0, 1, 1/sr)`',
      '• Compute `X = fft(x)` and `freq = np.arange(N) / (N / sr)`',
      '• Create a filtered spectrum keeping only frequencies $\\le 10\\text{ Hz}$ (and symmetric negative bins `freq >= sr - 10`), then compute `x_filtered = np.real(ifft(X_filt))`',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq, x_filtered',
    plotSpec: {
      kind: 'wave_fft',
      title: '3-Tone Signal (2, 7, 22 Hz; cutoff 10 Hz)',
      frequencies: [2, 7, 22],
      amplitudes: [1.0, 0.6, 0.4],
      sr: 1000,
      xlim: 30,
      cutoffHz: 10,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft, ifft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.sin(2*np.pi*2*t) + 0.6*np.sin(2*np.pi*7*t) + 0.4*np.sin(2*np.pi*22*t)

# TODO: Compute X = fft(x), freq, zero out bins with 10 < freq < sr - 10, compute x_filtered, and plot
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [2, 7, 22],
      amplitudes: [1.0, 0.6, 0.4],
      requireFilteredVar: true,
      cutoffHz: 10,
    }),
    hints: [
      'Copy `X_filt = X.copy()`, then set `X_filt[(freq > 10) & (freq < sr - 10)] = 0`.',
      'Reconstruct the filtered wave with `x_filtered = np.real(ifft(X_filt))`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft, ifft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.sin(2*np.pi*2*t) + 0.6*np.sin(2*np.pi*7*t) + 0.4*np.sin(2*np.pi*22*t)

X = fft(x)
N = len(X)
freq = np.arange(N) / (N / sr)

X_filt = X.copy()
X_filt[(freq > 10) & (freq < sr - 10)] = 0
x_filtered = np.real(ifft(X_filt))

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(t, x, color='lightgray', label='Original')
ax1.plot(t, x_filtered, color='black', label='Filtered (<=10 Hz)')
ax1.legend(); ax1.set_xlabel('Time (s)'); ax1.set_ylabel('Amplitude')

ax2.stem(freq, np.abs(X))
ax2.set_xlim(0, 30)
ax2.set_xlabel('freq (Hz)'); ax2.set_ylabel('|X(freq)|')
plt.tight_layout()
plt.show()`,
  },
  test3: {
    title: 'Program Tracing: Indefinite Integral, Symbolic Limit & Sum',
    formulaHintLabel: 'Indefinite integral & removable discontinuity limit:',
    formulaHintLatex: '$$\\lim_{x\\to a}\\frac{f(x)}{g(x)}, \\qquad \\sum_{n=1}^{4}\\frac{2n-1}{n^3+1}$$',
    cells: [
      {
        id: 'E5-t1',
        cellNumber: 1,
        code: `from sympy import *
x, n = symbols("x,n")
fx = 6*x**2 - 4*x + 5
integrate(fx, x)`,
        expectedDisplay: '2*x**3 - 2*x**2 + 5*x',
        expectedLatex: '2x^3 - 2x^2 + 5x',
        expectedSympy: '2*x**3 - 2*x**2 + 5*x',
        acceptedStrings: ['2*x**3 - 2*x**2 + 5*x', '2x^3 - 2x^2 + 5x', '2*x**3-2*x**2+5*x'],
        explanation: 'Power rule gives $6\\frac{x^3}{3} - 4\\frac{x^2}{2} + 5x = 2x^3 - 2x^2 + 5x$.',
      },
      {
        id: 'E5-t2',
        cellNumber: 2,
        code: `limit((x**2 - 4)/(x - 2), x, 2)`,
        expectedDisplay: '4',
        expectedNumeric: 4,
        numericTolerance: 1e-6,
        isNumeric: true,
        acceptedStrings: ['4'],
        explanation: 'Simplifying $(x-2)(x+2)/(x-2) = x+2$ gives $\\lim_{x\\to 2}(x+2) = 4$.',
      },
      {
        id: 'E5-t3',
        cellNumber: 3,
        code: `h = (2*n - 1)/(n**3 + 1)
z = Sum(h, (n, 1, 4))
z`,
        expectedDisplay: 'Sum((2*n - 1)/(n**3 + 1), (n, 1, 4))',
        expectedLatex: '\\sum_{n=1}^{4} \\frac{2n-1}{n^3+1}',
        acceptedStrings: [
          'Sum((2*n - 1)/(n**3 + 1), (n, 1, 4))',
          'Sum((2*n-1)/(n**3+1),(n,1,4))',
          'sum((2*n-1)/(n**3+1),(n,1,4))',
        ],
        explanation: 'Capital-S `Sum` returns an unevaluated symbolic sum.',
      },
      {
        id: 'E5-t4',
        cellNumber: 4,
        code: `res = z.evalf()
print(round(res, 5))`,
        expectedDisplay: '1.1196',
        expectedNumeric: 1.1196,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['1.1196', '1.11960'],
        explanation: '$\\frac{1}{2} + \\frac{3}{9} + \\frac{5}{28} + \\frac{7}{65} = \\frac{6113}{5460} \\approx 1.119597 \\to 1.1196$.',
      },
    ],
  },
};
