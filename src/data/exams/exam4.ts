import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam4: MockExam = {
  id: 'E4',
  number: 4,
  shortTitle: 'Damped Oscillator & Sawtooth FFT',
  title: 'Mock Exam 4 — Damped Harmonic Oscillator, Sawtooth Series & SymPy Algebra',
  subtitle: 'Second-order ODE reduction, sawtooth Fourier harmonics, and SymPy expand/factor + alternating series.',
  focusTags: ['2nd-Order Damped ODE', 'Sawtooth Harmonics FFT', 'SymPy expand/factor & Alternating Sum'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (second-order physical systems)',
    'LO 4.2.1 Examine ordinary differential equation functions (underdamped, critical, overdamped)',
    'LO 4.3.1 Use Fourier transform for signal processing (sawtooth series spectrum)',
    'CO 5 Manipulate mathematical expressions using SymPy expand, factor, integrate, and Sum',
  ],
  test1: [
    mcq('E4', 1, 'ODEs (LO 4.2.1)', 'For a damped harmonic oscillator $m x\'\' + c x\' + k x = 0$ with $m=1, k=4$, what damping coefficient $c$ produces critical damping ($c^2 = 4mk$)?', 'c = 1', 'c = 2', 'c = 4', 'c = 8', 'C', 'Critical damping satisfies $c = 2\\sqrt{mk} = 2\\sqrt{1\\cdot 4} = 4$.'),
    mcq('E4', 2, 'SymPy (CO 5)', 'Which SymPy function factors $x^2 - 5x + 6$ into $(x - 2)(x - 3)$?', 'simplify()', 'factor()', 'apart()', 'collect()', 'B', '`sympy.factor()` factors polynomials over the rationals into irreducible factors.'),
    mcq('E4', 3, 'Fourier Transform (LO 4.3.1)', 'A sawtooth wave Fourier series contains _______.', 'only odd harmonics', 'only even harmonics', 'both even and odd harmonics decaying as $1/k$', 'a single DC constant', 'C', 'Unlike a square wave (odd harmonics only), a sawtooth wave contains all integer harmonics $k=1,2,3,\\dots$ with amplitude $\\propto 1/k$.'),
    mcq('E4', 4, 'Special Functions (LO 4.1.1)', 'Which function in `scipy.special` finds the first $m$ zeros of the Bessel function $J_n(x)$?', 'jn_zeros(n, m)', 'bessel_roots(n, m)', 'fsolve_jn(n, m)', 'zero_j(n, m)', 'A', '`scipy.special.jn_zeros(n, m)` returns an array of the first $m$ positive zeros of $J_n(x)$.'),
    mcq('E4', 5, 'Linear Algebra (LO 4.4.1)', 'Which SciPy linear algebra routine computes the inverse of a square non-singular matrix $A$?', 'scipy.linalg.inv(A)', 'scipy.linalg.rev(A)', 'scipy.linalg.recip(A)', 'scipy.linalg.t(A)', 'A', '`scipy.linalg.inv(A)` computes $A^{-1}$.'),
    mcq('E4', 6, 'SymPy (CO 5)', 'What does `sympy.expand((x + 2)**2)` return?', 'x**2 + 4', 'x**2 + 4*x + 4', '(x + 2)*(x + 2)', '2*x + 4', 'B', '`expand()` distributes products and powers algebraically.'),
    mcq('E4', 7, 'Differential Equations (LO 4.2.1)', 'If an ODE has 1 independent variable (time $t$) and 3 dependent state variables ($x, y, z$), it is classified as _______.', 'a system of ODEs', 'a 3D PDE', 'a stochastic difference equation', 'an algebraic system', 'A', 'Because derivatives are with respect to a single independent variable $t$, it is a system of Ordinary Differential Equations (ODEs).'),
    mcq('E4', 8, 'Fourier Transform (LO 4.3.1)', 'If you increase the sampling rate `sr` while keeping duration fixed at $1\\text{ s}$, what happens to `len(fft(x))`?', 'It stays 1000', 'It equals `sr`', 'It halves', 'It becomes `sr / 2`', 'B', 'The DFT length $N$ equals the number of time-domain samples ($sr \\times 1\\text{ s} = sr$).'),
    mcq('E4', 9, 'SymPy (CO 5)', 'Which SymPy function simplifies trigonometric expressions using identities like $\\sin^2 x + \\cos^2 x = 1$?', 'powsimp', 'trigsimp', 'radsimp', 'ratsimp', 'B', '`trigsimp()` applies trigonometric identities to simplify expressions.'),
    mcq('E4', 10, 'Scientific Computing (LO 4.1.1)', 'Which Python library provides `odeint`, `special`, `linalg`, and `optimize` under one scientific umbrella?', 'SymPy', 'SciPy', 'Matplotlib', 'Tkinter', 'B', 'SciPy organizes scientific algorithms into submodules including `integrate`, `special`, `linalg`, and `optimize`.'),
    mcq('E4', 11, 'Numerical Analysis (LO 4.4.1)', 'What is the condition number $\\kappa(A)$ used for in linear algebra?', 'Measuring how sensitive $Ax=b$ is to rounding errors', 'Counting non-zero elements in a sparse matrix', 'Computing the FFT frequency spacing', 'Finding symbolic antiderivatives', 'A', 'A large condition number indicates an ill-conditioned matrix where small perturbations in $A$ or $b$ cause large errors in $x$.'),
    mcq('E4', 12, 'Fluid Dynamics (LO 4.1.1)', 'Which system of PDEs expresses conservation of momentum and mass for viscous fluid flow?', 'Lorenz equations', 'Navier-Stokes equations', 'Bessel equations', 'Cauchy-Riemann equations', 'B', 'The Navier-Stokes equations describe fluid motion in 3D space.'),
    mcq('E4', 13, 'SymPy (CO 5)', 'How do you substitute $x = 3$ into a SymPy expression `expr`?', 'expr.subs(x, 3)', 'expr.replace(3)', 'expr.lambda(x=3)', 'expr.eval(3)', 'A', '`expr.subs(x, 3)` performs symbolic substitution.'),
    mcq('E4', 14, 'Signal Processing (LO 4.3.1)', 'Aliasing occurs in discrete sampling when _______.', 'signal frequencies exceed half the sampling rate ($sr/2$)', 'amplitude is below 1.0', 'the signal is pure sine', 'a sparse matrix is used', 'A', 'By the Nyquist-Shannon theorem, frequencies above $sr/2$ fold back as lower-frequency aliases.'),
    mcq('E4', 15, 'SymPy Types (CO 5)', 'What does `round(expr.evalf(), 5)` return?', 'A symbolic Rational', 'A floating-point number rounded to 5 decimal places', 'An unevaluated Sum', 'A tuple of 5 roots', 'B', '`.evalf()` converts to floating-point and `round(..., 5)` rounds to 5 decimal places.'),
  ],
  test2a: {
    title: 'Damped Harmonic Oscillator (3 Damping Regimes)',
    subtitle: 'Complete the 10 blanks to convert the 2nd-order spring-damper ODE into a 1st-order system and compare all 3 damping regimes.',
    description:
      'Reduce $x\'\' + c x\' + k x = 0$ into a 2D state $[x, v]$ where $v = dx/dt$, then integrate underdamped ($c=0.4$), critically damped ($c=4.0$), and overdamped ($c=7.0$) cases.',
    equations: [
      '\\frac{dx}{dt} = v',
      '\\frac{dv}{dt} = -c v - k x',
    ],
    parametersNote: 'Parameters: $k = 4.0$, initial condition $[x_0, v_0] = [1.0, 0.0]$, time $t \\in [0, 10]$ ($500$ points).',
    plotSpec: { kind: 'damped_oscillator' },
    codeTemplate: `from scipy.integrate import {{b1}}
import matplotlib.pyplot as plt
import numpy as np

def DampedOsc(state, t, c, k):
    x, v = {{b2}}
    dxdt = {{b3}}
    dvdt = {{b4}}
    return [dxdt, dvdt]

k = {{b5}}
t = np.linspace(0, 10, 500)
y0 = {{b6}}

sol_under = odeint(DampedOsc, y0, t, args=({{b7}}, k))
sol_crit  = odeint(DampedOsc, y0, t, args=(4.0, k))
sol_over  = odeint(DampedOsc, y0, t, args=({{b8}}, k))

plt.figure(figsize=(8, 4))
plt.plot(t, {{b9}}, 'b', label='Underdamped (c=0.4)')
plt.plot(t, sol_crit[:, 0], 'g', label='Critical (c=4.0)')
plt.plot(t, {{b10}}, 'r', label='Overdamped (c=7.0)')
plt.xlabel('Time t'); plt.ylabel('Displacement x(t)'); plt.legend()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'odeint', acceptedAnswers: ['odeint'], hint: 'Import odeint from scipy.integrate.' },
      { id: 'b2', label: '2', placeholder: 'state', acceptedAnswers: ['state'], hint: 'Unpack the input state vector.' },
      { id: 'b3', label: '3', placeholder: 'dx/dt', acceptedAnswers: ['v'], hint: 'Velocity v is dx/dt.' },
      { id: 'b4', label: '4', placeholder: 'dv/dt', acceptedAnswers: ['-c*v-k*x', '-c * v - k * x', '-k*x-c*v'], hint: 'Acceleration: -c*v - k*x.' },
      { id: 'b5', label: '5', placeholder: '4.0', acceptedAnswers: ['4', '4.0'], hint: 'Spring stiffness k = 4.0.' },
      { id: 'b6', label: '6', placeholder: '[1.0, 0.0]', acceptedAnswers: ['[1,0]', '[1.0,0.0]', '[1, 0]', '[1.0, 0.0]'], hint: 'Initial displacement 1, velocity 0.' },
      { id: 'b7', label: '7', placeholder: '0.4', acceptedAnswers: ['0.4'], hint: 'Underdamped damping coefficient.' },
      { id: 'b8', label: '8', placeholder: '7.0', acceptedAnswers: ['7', '7.0'], hint: 'Overdamped damping coefficient.' },
      { id: 'b9', label: '9', placeholder: 'sol_under[:, 0]', acceptedAnswers: ['sol_under[:,0]', 'sol_under[:, 0]'], hint: 'Displacement column of sol_under.' },
      { id: 'b10', label: '10', placeholder: 'sol_over[:, 0]', acceptedAnswers: ['sol_over[:,0]', 'sol_over[:, 0]'], hint: 'Displacement column of sol_over.' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok = 'sol_under' in locals() and 'sol_crit' in locals() and sol_crit.shape == (500, 2) and abs(float(sol_crit[-1, 0])) < 1e-4
__checks__.append({'label': '3-Regime Damped ODE Solution', 'passed': bool(ok), 'points': 14 if ok else 0, 'maxPoints': 14, 'detail': 'Critical damping decays cleanly to 0.' if ok else 'Check ODE reduction & arguments.'})
__checks__.append({'label': 'Oscillator Plot Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': 'Plot rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy.integrate import odeint
import matplotlib.pyplot as plt
import numpy as np

def DampedOsc(state, t, c, k):
    x, v = state
    return [v, -c * v - k * x]

k = 4.0
t = np.linspace(0, 10, 500)
y0 = [1.0, 0.0]

sol_under = odeint(DampedOsc, y0, t, args=(0.4, k))
sol_crit  = odeint(DampedOsc, y0, t, args=(4.0, k))
sol_over  = odeint(DampedOsc, y0, t, args=(7.0, k))

plt.figure(figsize=(8, 4))
plt.plot(t, sol_under[:, 0], 'b', label='Underdamped (c=0.4)')
plt.plot(t, sol_crit[:, 0], 'g', label='Critical (c=4.0)')
plt.plot(t, sol_over[:, 0], 'r', label='Overdamped (c=7.0)')
plt.xlabel('Time t'); plt.ylabel('Displacement x(t)'); plt.legend()
plt.show()`,
  },
  test2b: {
    title: 'Sawtooth Harmonic Series & FFT Spectrum',
    subtitle: 'Synthesize an 8-harmonic sawtooth wave and inspect both odd & even harmonics via FFT.',
    equation: '$$x(t) = \\sum_{k=1}^{8} \\frac{1}{k}\\sin(2\\pi (2k) t)$$',
    parameterSpecs: [
      '• Harmonics $k = 1, 2, \\dots, 8$: frequencies $f_k = 2k = [2, 4, 6, 8, 10, 12, 14, 16]$ Hz',
      '• Amplitudes $a_k = 1/k$',
      '• Sampling rate $sr = 1000$, `t = np.arange(0, 1, 1/sr)`',
      '• Compute `X = fft(x)`, `freq = np.arange(N) / (N / sr)`, plot time & FFT stem (`xlim(0, 20)`)',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'Sawtooth Harmonic Series (n=8)',
      frequencies: [2, 4, 6, 8, 10, 12, 14, 16],
      amplitudes: [1, 1 / 2, 1 / 3, 1 / 4, 1 / 5, 1 / 6, 1 / 7, 1 / 8],
      sr: 1000,
      xlim: 20,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.zeros_like(t)

# TODO: Sum k = 1..8 of (1/k)*sin(2*pi*(2*k)*t), compute FFT, and plot
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [2, 4, 6, 8, 10, 12, 14, 16],
      amplitudes: [1, 1 / 2, 1 / 3, 1 / 4, 1 / 5, 1 / 6, 1 / 7, 1 / 8],
    }),
    hints: [
      'Loop `for k in range(1, 9): x += (1/k) * np.sin(2*np.pi*(2*k)*t)`.',
      'Compute `X = fft(x)` and `freq = np.arange(len(X)) / (len(X) / sr)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.zeros_like(t)
for k in range(1, 9):
    x += (1.0 / k) * np.sin(2 * np.pi * (2 * k) * t)

X = fft(x)
N = len(X)
freq = np.arange(N) / (N / sr)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(t, x, 'k')
ax1.set_xlabel('Time (s)'); ax1.set_ylabel('Amplitude')
ax2.stem(freq, np.abs(X))
ax2.set_xlim(0, 20)
ax2.set_xlabel('freq (Hz)'); ax2.set_ylabel('|X(freq)|')
plt.tight_layout()
plt.show()`,
  },
  test3: {
    title: 'Program Tracing: Polynomial Expansion, Integration & Alternating Sum',
    formulaHintLabel: 'Binomial expansion and alternating series:',
    formulaHintLatex: '$$(a+b)^2 = a^2 + 2ab + b^2, \\qquad \\sum_{n=1}^{5} \\frac{(-1)^{n+1}}{n^2}$$',
    cells: [
      {
        id: 'E4-t1',
        cellNumber: 1,
        code: `from sympy import *
x, n = symbols("x,n")
expr = expand((x + 2)**2 - 4)
expr`,
        expectedDisplay: 'x**2 + 4*x',
        expectedLatex: 'x^2 + 4x',
        expectedSympy: 'x**2 + 4*x',
        acceptedStrings: ['x**2 + 4*x', 'x^2 + 4x', 'x**2+4*x'],
        explanation: '$(x+2)^2 - 4 = x^2 + 4x + 4 - 4 = x^2 + 4x$.',
      },
      {
        id: 'E4-t2',
        cellNumber: 2,
        code: `integrate(expr, x)`,
        expectedDisplay: 'x**3/3 + 2*x**2',
        expectedLatex: '\\frac{x^3}{3} + 2x^2',
        expectedSympy: 'x**3/3 + 2*x**2',
        acceptedStrings: ['x**3/3 + 2*x**2', 'x^3/3 + 2x^2', '(x**3)/3+2*x**2'],
        explanation: '$\\int (x^2 + 4x)\\,dx = \\frac{x^3}{3} + 2x^2$.',
      },
      {
        id: 'E4-t3',
        cellNumber: 3,
        code: `alt = (-1)**(n+1) / n**2
z = Sum(alt, (n, 1, 5))
z`,
        expectedDisplay: 'Sum((-1)**(n + 1)/n**2, (n, 1, 5))',
        expectedLatex: '\\sum_{n=1}^{5} \\frac{(-1)^{n+1}}{n^2}',
        acceptedStrings: [
          'Sum((-1)**(n + 1)/n**2, (n, 1, 5))',
          'Sum((-1)**(n+1)/n**2,(n,1,5))',
          'sum((-1)**(n+1)/n**2,(n,1,5))',
        ],
        explanation: 'Capital-S `Sum` remains unevaluated symbolically.',
      },
      {
        id: 'E4-t4',
        cellNumber: 4,
        code: `res = z.evalf()
print(round(res, 5))`,
        expectedDisplay: '0.83861',
        expectedNumeric: 0.83861,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['0.83861'],
        explanation: '$1 - \\frac{1}{4} + \\frac{1}{9} - \\frac{1}{16} + \\frac{1}{25} = \\frac{3019}{3600} \\approx 0.83861$.',
      },
    ],
  },
};
