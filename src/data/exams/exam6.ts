import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam6: MockExam = {
  id: 'E6',
  number: 6,
  shortTitle: 'Van der Pol & Triangle FFT',
  title: 'Mock Exam 6 — Van der Pol Limit Cycles, Triangular Wave FFT & Taylor Series',
  subtitle: 'Nonlinear self-excited oscillator ODEs, alternating-sign triangular Fourier series, and SymPy `series()`.',
  focusTags: ['Van der Pol ODE', 'Triangular Wave FFT', 'SymPy Series & Sum'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (nonlinear relaxation oscillations)',
    'LO 4.2.1 Examine ordinary differential equation functions (Van der Pol limit cycles)',
    'LO 4.3.1 Use Fourier transform for signal processing (triangular wave harmonics)',
    'CO 5 Manipulate mathematical expressions using SymPy diff, series, and Sum',
  ],
  test1: [
    mcq('E6', 1, 'ODEs (LO 4.2.1)', 'The Van der Pol equation $x\'\' - \\mu(1 - x^2)x\' + x = 0$ exhibits what hallmark nonlinear behavior for $\\mu > 0$?', 'A unique stable limit cycle', 'Monotonic decay to infinity for all $x_0$', 'Pure linear simple harmonic motion', 'Zero frequency spectrum', 'A', 'Regardless of nonzero initial conditions, Van der Pol trajectories spiral onto a single closed stable limit cycle.'),
    mcq('E6', 2, 'SymPy (CO 5)', 'Which SymPy method generates a Maclaurin/Taylor expansion of `expr` around `x = 0` up to order $O(x^4)$?', 'expr.taylor(x, 0, 4)', 'expr.series(x, 0, 4)', 'expr.expand(4)', 'expr.approx(x, 4)', 'B', '`expr.series(x, x0, n)` returns the Taylor series around `x0` up to order $O((x-x_0)^n)$.'),
    mcq('E6', 3, 'Fourier Transform (LO 4.3.1)', 'Why does a triangular wave converge much faster than a square wave in Fourier synthesis?', 'Its odd harmonics decay as $1/m^2$ instead of $1/m$', 'It uses only even frequencies', 'It requires complex sampling rates', 'It has no fundamental frequency', 'A', 'Because a triangular wave is continuous (only its derivative has jumps), its Fourier coefficients decay as $1/(2k+1)^2$.'),
    mcq('E6', 4, 'CAS (CO 5)', 'SymPy and Sage belong to which category of mathematical software?', 'Computer Algebra Systems (CAS)', 'Relational Database Systems', 'Shader Compilers', 'Packet Analyzers', 'A', 'CAS tools manipulate symbols algebraically rather than purely approximating with floats.'),
    mcq('E6', 5, 'Linear Algebra (LO 4.4.1)', 'Which `scipy.linalg` function computes the LU factorization $A = P L U$?', 'scipy.linalg.lu(A)', 'scipy.linalg.qr(A)', 'scipy.linalg.svd(A)', 'scipy.linalg.cholesky(A)', 'A', '`scipy.linalg.lu(A)` returns `(P, L, U)`.'),
    mcq('E6', 6, 'Signal Processing (LO 4.3.1)', 'In `np.fft.fft(x)`, if `x` is real-valued of length $N=1000$, `np.abs(X)` is symmetric about _______.', '0 Hz', '500 Hz (Nyquist bin $N/2$)', '1000 Hz', '250 Hz', 'B', 'For real inputs, $|X[k]| = |X[N-k]|$, symmetric around the Nyquist index $N/2 = 500$.'),
    mcq('E6', 7, 'SymPy (CO 5)', 'What does `series(exp(x), x, 0, 4).removeO()` do?', 'Removes the Big-O remainder term $O(x^4)$ so the polynomial can be evaluated numerically', 'Deletes the constant term 1', 'Converts $e^x$ to $\\ln(x)$', 'Differentiates the series', 'A', '`.removeO()` strips the `O(x**4)` term so the truncated polynomial can be plotted or passed to `lambdify`.'),
    mcq('E6', 8, 'Special Functions (LO 4.1.1)', 'What does `scipy.special.gamma(5)` evaluate to?', '120', '24', '60', '5', 'B', 'Since $\\Gamma(n) = (n-1)!$, $\\Gamma(5) = 4! = 24.0$.'),
    mcq('E6', 9, 'PDEs (LO 4.1.1)', 'Which classical PDE describes fluid velocity and pressure fields in space and time?', 'Navier-Stokes', 'Lotka-Volterra', 'Van der Pol', 'Fibonacci', 'A', 'The Navier-Stokes equations are the fundamental PDEs of fluid dynamics.'),
    mcq('E6', 10, 'SymPy (CO 5)', 'Which simplify function combines $\\sin^2(x) + \\cos^2(x)$ into $1$?', 'powsimp', 'trigsimp', 'logcombine', 'factor', 'B', '`trigsimp` applies trigonometric identities.'),
    mcq('E6', 11, 'ODEs (LO 4.2.1)', 'When integrating an ODE with `odeint(f, y0, t)`, `t[0]` represents _______.', 'the step size $\\Delta t$', 'the initial time corresponding to `y0`', 'the maximum eigenvalue', 'the sampling rate', 'B', '`y0` is the state at `t[0]`, and `odeint` outputs the state at every point in `t`.'),
    mcq('E6', 12, 'Linear Algebra (LO 4.4.1)', 'Which matrix property is required for Cholesky decomposition $A = L L^T$?', 'Symmetric and positive definite', 'Skew-symmetric and singular', 'Diagonal with zeros', 'Non-square', 'A', 'Cholesky decomposition applies to Hermitian/symmetric positive-definite matrices.'),
    mcq('E6', 13, 'SymPy (CO 5)', 'What happens if you pass a SymPy `Sum` object to `round(z, 5)` WITHOUT calling `.evalf()` first?', 'SymPy automatically computes the float', 'Python raises a TypeError because `Sum` is symbolic', 'It returns 0.0', 'It returns a tuple', 'B', 'An unevaluated `Sum` must be evaluated with `.evalf()` (or `.doit()`) before `round()`.'),
    mcq('E6', 14, 'Chaos (LO 4.2.1)', 'Which famous instability occurs when a denser fluid sits atop a lighter fluid?', 'Rayleigh-Taylor instability', 'Bessel oscillation', 'Nyquist aliasing', 'Gibbs overshoot', 'A', 'Rayleigh-Taylor instability develops at the density-inverted interface of two fluids.'),
    mcq('E6', 15, 'SymPy (CO 5)', 'Which function converts a symbolic expression into a fast NumPy numerical callable?', 'lambdify', 'sympify', 'nsimplify', 'evaluate', 'A', '`lambdify` generates a fast callable backed by NumPy or math.'),
  ],
  test2a: {
    title: 'Van der Pol Relaxation Oscillator (3 Values of $\\mu$)',
    subtitle: 'Complete the 10 blanks to solve the Van der Pol ODE for $\\mu \\in \\{0.5, 2.0, 5.0\\}$ and plot $x(t)$ alongside the phase-space limit cycles.',
    description:
      'Rewrite $x\'\' - \\mu(1 - x^2)x\' + x = 0$ as a first-order system $[dx/dt, dv/dt]$ and plot both $x(t)$ vs $t$ and $dx/dt$ vs $x$.',
    equations: [
      '\\frac{dx}{dt} = v',
      '\\frac{dv}{dt} = \\mu(1 - x^2)v - x',
    ],
    parametersNote: 'Parameters: $\\mu \\in \\{0.5, 2.0, 5.0\\}$; initial state $[2.0, 0.0]$ over $t \\in [0, 25]$ ($1500$ points).',
    plotSpec: { kind: 'van_der_pol' },
    codeTemplate: `from scipy.integrate import {{b1}}
import matplotlib.pyplot as plt
import numpy as np

def VanDerPol(state, t, mu):
    x, v = {{b2}}
    dxdt = {{b3}}
    dvdt = {{b4}}
    return [dxdt, dvdt]

t = np.linspace(0, 25, 1500)
y0 = {{b5}}

sol1 = odeint(VanDerPol, y0, t, args=({{b6}}))
sol2 = odeint(VanDerPol, y0, t, args=(2.0,))
sol3 = odeint(VanDerPol, y0, t, args=({{b7}}))

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
for sol, col, lbl in [(sol1, 'b', 'mu=0.5'), (sol2, 'g', 'mu=2.0'), (sol3, 'r', 'mu=5.0')]:
    ax1.plot(t, {{b8}}, col, label=lbl)
    ax2.plot({{b9}}, {{b10}}, col, label=lbl)

ax1.set_xlabel('Time t'); ax1.set_ylabel('x(t)'); ax1.legend()
ax2.set_xlabel('x'); ax2.set_ylabel('dx/dt'); ax2.legend()
plt.tight_layout()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'odeint', acceptedAnswers: ['odeint'], hint: 'Import odeint from scipy.integrate.' },
      { id: 'b2', label: '2', placeholder: 'state', acceptedAnswers: ['state'], hint: 'Unpack state into x, v.' },
      { id: 'b3', label: '3', placeholder: 'dx/dt', acceptedAnswers: ['v'], hint: 'dx/dt = v.' },
      { id: 'b4', label: '4', placeholder: 'dv/dt', acceptedAnswers: ['mu*(1-x**2)*v-x', 'mu * (1 - x**2) * v - x'], hint: 'mu*(1 - x**2)*v - x.' },
      { id: 'b5', label: '5', placeholder: '[2.0, 0.0]', acceptedAnswers: ['[2,0]', '[2.0,0.0]', '[2, 0]', '[2.0, 0.0]'], hint: 'Initial state [2.0, 0.0].' },
      { id: 'b6', label: '6', placeholder: '0.5,', acceptedAnswers: ['0.5,', '0.5 ,'], hint: '1-element tuple needs trailing comma: 0.5,' },
      { id: 'b7', label: '7', placeholder: '5.0,', acceptedAnswers: ['5.0,', '5,', '5.0 ,'], hint: '1-element tuple needs trailing comma: 5.0,' },
      { id: 'b8', label: '8', placeholder: 'sol[:, 0]', acceptedAnswers: ['sol[:,0]', 'sol[:, 0]'], hint: 'Displacement x(t) column.' },
      { id: 'b9', label: '9', placeholder: 'sol[:, 0]', acceptedAnswers: ['sol[:,0]', 'sol[:, 0]'], hint: 'Phase x-axis column.' },
      { id: 'b10', label: '10', placeholder: 'sol[:, 1]', acceptedAnswers: ['sol[:,1]', 'sol[:, 1]'], hint: 'Phase velocity y-axis column.' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok = 'sol2' in locals() and sol2.shape == (1500, 2) and np.isfinite(sol2).all() and abs(float(np.max(sol2[:, 0])) - 2.02) < 0.25
__checks__.append({'label': 'Van der Pol Limit Cycle (mu=2.0)', 'passed': bool(ok), 'points': 14 if ok else 0, 'maxPoints': 14, 'detail': 'Limit cycle amplitude ~2.0 verified.' if ok else 'Check ODE & trailing comma in args.'})
__checks__.append({'label': '2-Panel Phase Plot Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': 'Plot rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy.integrate import odeint
import matplotlib.pyplot as plt
import numpy as np

def VanDerPol(state, t, mu):
    x, v = state
    return [v, mu * (1 - x**2) * v - x]

t = np.linspace(0, 25, 1500)
y0 = [2.0, 0.0]

sol1 = odeint(VanDerPol, y0, t, args=(0.5,))
sol2 = odeint(VanDerPol, y0, t, args=(2.0,))
sol3 = odeint(VanDerPol, y0, t, args=(5.0,))

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
for sol, col, lbl in [(sol1, 'b', 'mu=0.5'), (sol2, 'g', 'mu=2.0'), (sol3, 'r', 'mu=5.0')]:
    ax1.plot(t, sol[:, 0], col, label=lbl)
    ax2.plot(sol[:, 0], sol[:, 1], col, label=lbl)

ax1.set_xlabel('Time t'); ax1.set_ylabel('x(t)'); ax1.legend()
ax2.set_xlabel('x'); ax2.set_ylabel('dx/dt'); ax2.legend()
plt.tight_layout()
plt.show()`,
  },
  test2b: {
    title: 'Triangular Wave Fourier Synthesis & FFT Spectrum',
    subtitle: 'Build a 6-term triangular wave using alternating-sign odd harmonics decaying as $1/m^2$.',
    equation: '$$x(t) = \\sum_{k=0}^{5} \\frac{(-1)^k}{(2k+1)^2}\\sin\\!\\big(2\\pi (2k+1) f_0 t\\big)$$',
    parameterSpecs: [
      '• Fundamental frequency $f_0 = 2\\text{ Hz}$, $k = 0, 1, 2, 3, 4, 5$ ($m = 2k+1 = [1, 3, 5, 7, 9, 11]$)',
      '• Frequencies $f_k = [2, 6, 10, 14, 18, 22]$ Hz with signed weights $a_k = \\frac{(-1)^k}{m^2}$',
      '• Sampling rate $sr = 1000$, `t = np.arange(0, 1, 1/sr)`',
      '• Compute `X = fft(x)`, `freq = np.arange(N) / (N / sr)` and plot time wave + FFT stem (`xlim(0, 26)`)',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'Triangular Wave Fourier Series (f₀=2 Hz, n=6)',
      frequencies: [2, 6, 10, 14, 18, 22],
      amplitudes: [1, -1 / 9, 1 / 25, -1 / 49, 1 / 81, -1 / 121],
      sr: 1000,
      xlim: 26,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
f0 = 2
x = np.zeros_like(t)

# TODO: Loop k = 0..5 to build the triangular wave x, compute X = fft(x), freq, and plot
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [2, 6, 10, 14, 18, 22],
      amplitudes: [1, -1 / 9, 1 / 25, -1 / 49, 1 / 81, -1 / 121],
    }),
    hints: [
      'Loop `for k in range(6): m = 2*k + 1; x += ((-1)**k / (m**2)) * np.sin(2*np.pi*m*f0*t)`.',
      'Compute `X = fft(x)` and `freq = np.arange(len(X)) / (len(X) / sr)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
f0 = 2
x = np.zeros_like(t)

for k in range(6):
    m = 2 * k + 1
    x += ((-1)**k / (m**2)) * np.sin(2 * np.pi * m * f0 * t)

X = fft(x)
N = len(X)
freq = np.arange(N) / (N / sr)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(t, x, 'k')
ax1.set_xlabel('Time (s)'); ax1.set_ylabel('Amplitude')
ax2.stem(freq, np.abs(X))
ax2.set_xlim(0, 26)
ax2.set_xlabel('freq (Hz)'); ax2.set_ylabel('|X(freq)|')
plt.tight_layout()
plt.show()`,
  },
  test3: {
    title: 'Program Tracing: Double Derivative, Taylor Series & Telescoping Sum',
    formulaHintLabel: 'Maclaurin expansion of $e^x$ and partial-fraction sum:',
    formulaHintLatex: '$$e^x = \\sum_{k=0}^{\\infty} \\frac{x^k}{k!}, \\qquad \\sum_{n=1}^{5} \\frac{1}{n^2 + n}$$',
    cells: [
      {
        id: 'E6-t1',
        cellNumber: 1,
        code: `from sympy import *
x, n = symbols("x,n")
fx = x**4 - 2*x**3 + 5*x
diff(fx, x, 2)`,
        expectedDisplay: '12*x*(x - 1)',
        expectedLatex: '12x^2 - 12x',
        expectedSympy: '12*x**2 - 12*x',
        acceptedStrings: ['12*x**2 - 12*x', '12*x*(x - 1)', '12x^2 - 12x', '12*x**2-12*x'],
        explanation: 'First derivative is $4x^3 - 6x^2 + 5$; second derivative is $12x^2 - 12x$.',
      },
      {
        id: 'E6-t2',
        cellNumber: 2,
        code: `series(exp(x), x, 0, 4)`,
        expectedDisplay: '1 + x + x**2/2 + x**3/6 + O(x**4)',
        expectedLatex: '1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + O(x^4)',
        acceptedStrings: [
          '1 + x + x**2/2 + x**3/6 + O(x**4)',
          '1+x+x**2/2+x**3/6+O(x**4)',
          '1 + x + x^2/2 + x^3/6 + O(x^4)',
        ],
        explanation: '`series(exp(x), x, 0, 4)` outputs terms up to $x^3$ plus the Big-O remainder `O(x**4)`.',
      },
      {
        id: 'E6-t3',
        cellNumber: 3,
        code: `g = 1/(n**2 + n)
z = Sum(g, (n, 1, 5))
z`,
        expectedDisplay: 'Sum(1/(n**2 + n), (n, 1, 5))',
        expectedLatex: '\\sum_{n=1}^{5} \\frac{1}{n^2 + n}',
        acceptedStrings: [
          'Sum(1/(n**2 + n), (n, 1, 5))',
          'Sum(1/(n**2+n),(n,1,5))',
          'sum(1/(n**2+n),(n,1,5))',
        ],
        explanation: 'Capital-S `Sum` remains unevaluated symbolically.',
      },
      {
        id: 'E6-t4',
        cellNumber: 4,
        code: `res = z.evalf()
print(round(res, 5))`,
        expectedDisplay: '0.83333',
        expectedNumeric: 0.83333,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['0.83333'],
        explanation: 'Telescoping $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$ sums to $1 - \\frac{1}{6} = \\frac{5}{6} \\approx 0.83333$.',
      },
    ],
  },
};
