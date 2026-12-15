import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam2: MockExam = {
  id: 'E2',
  number: 2,
  shortTitle: 'Predator-Prey & Square Wave',
  title: 'Mock Exam 2 — Lotka-Volterra ODE, Odd-Harmonic Wave & SymPy Derivatives',
  subtitle: 'Coupled predator-prey dynamics, square-wave Fourier synthesis, and nested SymPy differentiation.',
  focusTags: ['Lotka-Volterra ODE', 'Odd-Harmonic FFT', 'SymPy Nested diff()'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (numerical methods & nonlinear modeling)',
    'LO 4.2.1 Examine ordinary differential equation functions (coupled ecological ODEs)',
    'LO 4.3.1 Use Fourier transform for odd-harmonic signal synthesis & spectrum inspection',
    'CO 5 Manipulate mathematical expressions using SymPy diff, Sum, and evalf',
  ],
  test1: [
    mcq('E2', 1, 'ODEs (LO 4.2.1)', 'In `scipy.integrate.odeint(func, y0, t)`, what is the required parameter order for `func`?', '(t, y)', '(y, t)', '(y0, dt)', '(t, y0, dy)', 'B', '`odeint` expects `func(y, t, *args)` with the state vector `y` first and time `t` second (unlike `solve_ivp` which uses `(t, y)`).'),
    mcq('E2', 2, 'Fourier Transform (LO 4.3.1)', 'Which module provides `fft` and `ifft` in standard NumPy scientific workflows?', 'numpy.linalg', 'numpy.fft', 'numpy.random', 'numpy.polynomial', 'B', '`from numpy.fft import fft, ifft` provides the Fast Fourier Transform and its inverse.'),
    mcq('E2', 3, 'SymPy (CO 5)', 'Which SymPy function simplifies rational expressions by canceling common factors in numerator and denominator?', 'expand()', 'cancel()', 'trigsimp()', 'nsimplify()', 'B', '`cancel()` puts a rational expression into standard $p/q$ form and cancels common factors.'),
    mcq('E2', 4, 'Special Functions (LO 4.1.1)', 'Which SciPy special function extends the factorial to non-integer complex values ($\\Gamma(n) = (n-1)!$)?', 'scipy.special.erf', 'scipy.special.gamma', 'scipy.special.beta', 'scipy.special.zeta', 'B', 'The Gamma function $\\Gamma(z)$ generalizes the factorial function.'),
    mcq('E2', 5, 'Linear Algebra (LO 4.4.1)', 'What is the most numerically stable way to solve $Ax = b$ in SciPy?', 'linalg.inv(A) @ b', 'linalg.solve(A, b)', 'linalg.det(A) / b', 'linalg.eig(A)', 'B', '`scipy.linalg.solve(A, b)` uses LU factorization without explicitly forming $A^{-1}$, making it faster and more accurate.'),
    mcq('E2', 6, 'Signal Processing (LO 4.3.1)', 'For a real signal sampled at $sr = 1000\\text{ Hz}$ for $1\\text{ s}$, what is the Nyquist frequency?', '250 Hz', '500 Hz', '1000 Hz', '2000 Hz', 'B', 'The Nyquist frequency is half the sampling rate: $sr / 2 = 500\\text{ Hz}$.'),
    mcq('E2', 7, 'SymPy (CO 5)', 'What does `Sum(fx, (n, 1, 4))` (capital S) return in SymPy?', 'A Python list of 4 values', 'An unevaluated symbolic Sum object', 'A float rounded to 5 digits', 'A NumPy array', 'B', 'Capital-S `Sum` represents an unevaluated summation; call `.doit()` or `.evalf()` to compute it.'),
    mcq('E2', 8, 'Dynamical Systems (LO 4.2.1)', 'The Lotka-Volterra equations model the interaction between _______.', 'two fluids of different density', 'predator and prey populations', 'an RLC circuit and thermal bath', 'planetary rings', 'B', 'Lotka-Volterra is a classic pair of first-order nonlinear ODEs modeling prey and predator populations.'),
    mcq('E2', 9, 'Differential Equations (LO 4.2.1)', 'To solve a second-order ODE $y\'\' + 2y\' + 5y = 0$ with `odeint`, you must _______.', 'pass order=2 to odeint', 'rewrite it as two coupled first-order ODEs', 'use scipy.linalg.solve', 'differentiate it twice', 'B', '`odeint` solves first-order systems $\\mathbf{y}\' = f(\\mathbf{y}, t)$, so higher-order ODEs are converted into a state vector $[y, y\']$.'),
    mcq('E2', 10, 'SymPy (CO 5)', 'Which SymPy command computes the third derivative of `f` with respect to `x`?', 'diff(f, x, 3)', 'derive(f, 3)', 'dsolve(f, x, 3)', 'limit(f, x, 3)', 'A', '`diff(f, x, 3)` (or `diff(f, x, x, x)`) returns $\\frac{d^3 f}{dx^3}$.'),
    mcq('E2', 11, 'Fourier Transform (LO 4.3.1)', 'In an FFT stem plot `plt.stem(freq, np.abs(X))`, what does `np.abs(X)` compute?', 'Phase angle in radians', 'Complex conjugate', 'Magnitude (amplitude) of each frequency bin', 'Power spectral density squared', 'C', '`np.abs(X)` takes the complex modulus $\\sqrt{\\text{Re}^2 + \\text{Im}^2}$, giving the FFT amplitude.'),
    mcq('E2', 12, 'Physics & PDEs (LO 4.1.1)', 'Which equation governs heat diffusion $u_t = \\alpha \\nabla^2 u$ in space and time?', 'Algebraic equation', 'ODE', 'PDE', 'Eigenvalue equation', 'C', 'Because temperature $u(x, t)$ depends on both space and time, the heat equation is a Partial Differential Equation (PDE).'),
    mcq('E2', 13, 'SymPy (CO 5)', 'How do you symbolically represent $e^x$ in SymPy?', 'math.e**x', 'exp(x)', 'np.exp(x)', 'euler(x)', 'B', '`sympy.exp(x)` creates a symbolic exponential expression compatible with `diff`, `integrate`, and `series`.'),
    mcq('E2', 14, 'Numerical Precision (LO 4.1.1)', 'Why are sparse matrix formats (`csr_matrix`, `csc_matrix`) preferred for 2D/3D PDE grids?', 'They force exact rational arithmetic', 'They avoid storing and multiplying zeros', 'They automatically plot 3D surfaces', 'They convert ODEs into FFTs', 'B', 'Finite-difference PDE matrices are mostly zeros; sparse formats drop storage from $O(N^2)$ to $O(N)$.'),
    mcq('E2', 15, 'SymPy Types (CO 5)', 'Which SymPy class represents an exact fraction like $17/30$ without floating-point rounding?', 'Float(17, 30)', 'Rational(17, 30)', 'Real(17, 30)', 'Decimal(17, 30)', 'B', '`Rational(p, q)` creates an exact symbolic rational number in SymPy.'),
  ],
  test2a: {
    title: 'Lotka-Volterra Predator-Prey ODE System',
    subtitle: 'Complete the 10 blanks to simulate prey $u(t)$ and predator $v(t)$ dynamics and plot both time series and phase portrait.',
    description:
      'The Lotka-Volterra system models oscillating biological populations. Complete the SciPy `odeint` derivative function, parameter unpacking, and 2-panel visualization.',
    equations: [
      '\\frac{du}{dt} = \\alpha u - \\beta u v',
      '\\frac{dv}{dt} = \\delta u v - \\gamma v',
    ],
    parametersNote: 'Parameters: $\\alpha = 1.1,\\; \\beta = 0.4,\\; \\delta = 0.1,\\; \\gamma = 0.4$; initial state $[u_0, v_0] = [10, 5]$ on $t \\in [0, 30]$ ($600$ points).',
    plotSpec: { kind: 'lotka_volterra' },
    codeTemplate: `from scipy.integrate import {{b1}}
import matplotlib.pyplot as plt
import numpy as np

def LotkaVolterra(uv, t, alpha, beta, delta, gamma):
    u, v = {{b2}}
    du_dt = {{b3}}
    dv_dt = {{b4}}
    return [du_dt, dv_dt]

alpha, beta, delta, gamma = {{b5}}
t = np.linspace(0, 30, 600)
uv0 = {{b6}}
sol = odeint({{b7}}, uv0, t, args=({{b8}}))

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.plot(t, {{b9}}, 'b', label='Prey (u)')
ax1.plot(t, {{b10}}, 'r', label='Predator (v)')
ax1.set_xlabel('Time t'); ax1.set_ylabel('Population'); ax1.legend()

ax2.plot(sol[:, 0], sol[:, 1], 'g')
ax2.set_xlabel('Prey u'); ax2.set_ylabel('Predator v')
plt.tight_layout()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'odeint', acceptedAnswers: ['odeint'], hint: 'Import the ODE integrator from scipy.integrate.' },
      { id: 'b2', label: '2', placeholder: 'uv', acceptedAnswers: ['uv'], hint: 'Unpack the state tuple/list `uv`.' },
      { id: 'b3', label: '3', placeholder: 'du/dt', acceptedAnswers: ['alpha*u-beta*u*v', 'alpha * u - beta * u * v'], hint: 'Prey growth minus predation: alpha*u - beta*u*v.' },
      { id: 'b4', label: '4', placeholder: 'dv/dt', acceptedAnswers: ['delta*u*v-gamma*v', 'delta * u * v - gamma * v'], hint: 'Predator growth minus death: delta*u*v - gamma*v.' },
      { id: 'b5', label: '5', placeholder: '1.1, 0.4, 0.1, 0.4', acceptedAnswers: ['1.1,0.4,0.1,0.4', '1.1, 0.4, 0.1, 0.4'], hint: 'Assign alpha, beta, delta, gamma = 1.1, 0.4, 0.1, 0.4.' },
      { id: 'b6', label: '6', placeholder: '[10, 5]', acceptedAnswers: ['[10,5]', '[10, 5]', '(10,5)', '(10, 5)'], hint: 'Initial prey and predator counts [10, 5].' },
      { id: 'b7', label: '7', placeholder: 'LotkaVolterra', acceptedAnswers: ['LotkaVolterra'], hint: 'Name of the ODE derivative function.' },
      { id: 'b8', label: '8', placeholder: 'alpha, beta, delta, gamma', acceptedAnswers: ['alpha,beta,delta,gamma', 'alpha, beta, delta, gamma'], hint: 'Extra arguments tuple passed to LotkaVolterra.' },
      { id: 'b9', label: '9', placeholder: 'sol[:, 0]', acceptedAnswers: ['sol[:,0]', 'sol[:, 0]'], hint: 'First column of `sol` (prey u).' },
      { id: 'b10', label: '10', placeholder: 'sol[:, 1]', acceptedAnswers: ['sol[:,1]', 'sol[:, 1]'], hint: 'Second column of `sol` (predator v).' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok = 'sol' in locals() and hasattr(sol, 'shape') and sol.shape == (600, 2) and np.isfinite(sol).all()
__checks__.append({'label': 'Lotka-Volterra Solution Array', 'passed': bool(ok), 'points': 14 if ok else 0, 'maxPoints': 14, 'detail': 'Population trajectories integrated.' if ok else 'Check odeint call & equations.'})
__checks__.append({'label': '2-Panel Plot Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': 'Plots rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy.integrate import odeint
import matplotlib.pyplot as plt
import numpy as np

def LotkaVolterra(uv, t, alpha, beta, delta, gamma):
    u, v = uv
    du_dt = alpha * u - beta * u * v
    dv_dt = delta * u * v - gamma * v
    return [du_dt, dv_dt]

alpha, beta, delta, gamma = 1.1, 0.4, 0.1, 0.4
t = np.linspace(0, 30, 600)
uv0 = [10, 5]
sol = odeint(LotkaVolterra, uv0, t, args=(alpha, beta, delta, gamma))

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.plot(t, sol[:, 0], 'b', label='Prey (u)')
ax1.plot(t, sol[:, 1], 'r', label='Predator (v)')
ax1.set_xlabel('Time t'); ax1.set_ylabel('Population'); ax1.legend()

ax2.plot(sol[:, 0], sol[:, 1], 'g')
ax2.set_xlabel('Prey u'); ax2.set_ylabel('Predator v')
plt.tight_layout()
plt.show()`,
  },
  test2b: {
    title: 'Odd-Harmonic Square Wave Approximation & FFT',
    subtitle: 'Synthesize a truncated square-wave Fourier series and extract its odd-harmonic spectrum.',
    equation: '$$x(t) = \\sum_{k=1}^{n} \\frac{1}{2k - 1}\\sin\\!\\big(2\\pi (2k - 1) f_0 t\\big)$$',
    parameterSpecs: [
      '• Fundamental frequency $f_0 = 3\\text{ Hz}$, number of harmonics $n = 6$ (frequencies $3, 9, 15, 21, 27, 33\\text{ Hz}$)',
      '• Amplitude of the $k$-th term: $a_k = \\frac{1}{2k - 1}$ ($1, \\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\frac{1}{9}, \\frac{1}{11}$)',
      '• Sampling rate $sr = 1000$, duration $1$ time unit (`t = np.arange(0, 1, 1/sr)`)',
      '• Compute `X = fft(x)` and `freq = np.arange(N) / (N / sr)`; plot time wave and stem FFT up to `xlim(0, 40)`',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'Odd-Harmonic Square Wave (f₀ = 3 Hz, n = 6)',
      frequencies: [3, 9, 15, 21, 27, 33],
      amplitudes: [1, 1 / 3, 1 / 5, 1 / 7, 1 / 9, 1 / 11],
      sr: 1000,
      xlim: 40,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
f0 = 3
n_terms = 6

x = np.zeros_like(t)
# TODO: Sum odd harmonics k = 1..6 into x


# TODO: Compute X = fft(x), freq, and plot both time wave & FFT stem
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [3, 9, 15, 21, 27, 33],
      amplitudes: [1, 1 / 3, 1 / 5, 1 / 7, 1 / 9, 1 / 11],
    }),
    hints: [
      'Loop `for k in range(1, 7): m = 2*k - 1; x += (1/m) * np.sin(2*np.pi*m*f0*t)`.',
      'Use `X = fft(x)`, `N = len(X)`, `freq = np.arange(N) / (N / sr)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
f0 = 3

x = np.zeros_like(t)
for k in range(1, 7):
    m = 2 * k - 1
    x += (1.0 / m) * np.sin(2 * np.pi * m * f0 * t)

X = fft(x)
N = len(X)
freq = np.arange(N) / (N / sr)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(t, x, 'k')
ax1.set_xlabel('Time (s)'); ax1.set_ylabel('Amplitude')
ax2.stem(freq, np.abs(X))
ax2.set_xlim(0, 40)
ax2.set_xlabel('freq (Hz)'); ax2.set_ylabel('|X(freq)|')
plt.tight_layout()
plt.show()`,
  },
  test3: {
    title: 'Program Tracing: Nested SymPy Differentiation & Telescoping Sum',
    formulaHintLabel: 'Power rule for symbolic differentiation:',
    formulaHintLatex: '$$\\frac{d}{dx}(a x^n) = a n x^{n-1}$$',
    cells: [
      {
        id: 'E2-t1',
        cellNumber: 1,
        code: `from sympy import *
x, n = symbols("x,n")
fx = 2*x**4 - 5*x**2 + 7*x
diff(fx, x)`,
        expectedDisplay: '8*x**3 - 10*x + 7',
        expectedLatex: '8x^3 - 10x + 7',
        expectedSympy: '8*x**3 - 10*x + 7',
        acceptedStrings: ['8*x**3 - 10*x + 7', '8x^3 - 10x + 7', '8*x**3-10*x+7'],
        explanation: 'First derivative of $2x^4 - 5x^2 + 7x$ is $8x^3 - 10x + 7$.',
      },
      {
        id: 'E2-t2',
        cellNumber: 2,
        code: `diff(diff(fx, x), x)`,
        expectedDisplay: '24*x**2 - 10',
        expectedLatex: '24x^2 - 10',
        expectedSympy: '24*x**2 - 10',
        acceptedStrings: ['24*x**2 - 10', '24x^2 - 10', '24*x**2-10'],
        explanation: 'Second derivative differentiates $8x^3 - 10x + 7$ to $24x^2 - 10$.',
      },
      {
        id: 'E2-t3',
        cellNumber: 3,
        code: `g = 1/(n*(n+2))
s = Sum(g, (n,1,4))
s`,
        expectedDisplay: 'Sum(1/(n*(n + 2)), (n, 1, 4))',
        expectedLatex: '\\sum_{n=1}^{4} \\frac{1}{n(n+2)}',
        acceptedStrings: [
          'Sum(1/(n*(n + 2)), (n, 1, 4))',
          'Sum(1/(n*(n+2)),(n,1,4))',
          'sum(1/(n*(n+2)),(n,1,4))',
        ],
        explanation: 'Capital-S `Sum` stays unevaluated until `.doit()` or `.evalf()` is called.',
      },
      {
        id: 'E2-t4',
        cellNumber: 4,
        code: `res = s.evalf()
print(round(res, 5))`,
        expectedDisplay: '0.56667',
        expectedNumeric: 0.56667,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['0.56667'],
        explanation: '$\\frac{1}{3} + \\frac{1}{8} + \\frac{1}{15} + \\frac{1}{24} = \\frac{17}{30} \\approx 0.566666... \\to 0.56667$.',
      },
    ],
  },
};
