import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam9: MockExam = {
  id: 'E9',
  number: 9,
  shortTitle: 'Duffing Chaos & Mixed FFT',
  title: 'Mock Exam 9 — Duffing Driven Oscillator, Mixed Sine-Cosine FFT & Partial Fractions',
  subtitle: 'Non-autonomous driven nonlinear ODE (`cos(omega*t)`), mixed phase harmonic spectrum, and SymPy `apart()`.',
  focusTags: ['Duffing Forced ODE', 'Mixed Sine+Cosine FFT', 'SymPy apart() & Double Integral'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (nonlinear driven oscillators)',
    'LO 4.2.1 Examine ordinary differential equation functions (time-dependent forcing)',
    'LO 4.3.1 Use Fourier transform for signal processing (magnitude invariance across sin/cos)',
    'CO 5 Manipulate mathematical expressions using SymPy apart, integrate, and Sum',
  ],
  test1: [
    mcq('E9', 1, 'ODEs (LO 4.2.1)', 'In the driven Duffing equation $x\'\' + \\delta x\' + \\alpha x + \\beta x^3 = \\gamma\\cos(\\omega t)$, why does the ODE function require `t` explicitly inside its body?', 'Because the forcing term $\\gamma\\cos(\\omega t)$ depends directly on time `t`', 'Because `odeint` ignores `t` otherwise', 'To set the FFT sampling rate', 'To convert radians to degrees', 'A', 'Unlike autonomous systems (Lorenz, Van der Pol), a driven oscillator is non-autonomous: its RHS explicitly evaluates $\\cos(\\omega t)$.'),
    mcq('E9', 2, 'SymPy (CO 5)', 'Which SymPy function performs partial fraction decomposition on rational expressions like $\\frac{1}{(x-1)(x+1)}$?', 'factor()', 'apart()', 'together()', 'cancel()', 'B', '`apart()` decomposes a rational function into partial fractions (the inverse of `together()`).'),
    mcq('E9', 3, 'Fourier Transform (LO 4.3.1)', 'How do $\\sin(2\\pi f t)$ and $\\cos(2\\pi f t)$ of the same amplitude $A$ differ in an FFT magnitude plot `np.abs(fft(x))`?', 'They have identical peak magnitudes $|X(f)|$ (they differ only in phase)', 'Cosine has twice the magnitude of sine', 'Sine appears at negative frequencies only', 'Cosine appears at $2f$', 'A', 'Euler’s formula shifts phase by $90^\\circ$, leaving magnitude $|X(f)|$ unchanged for pure frequencies.'),
    mcq('E9', 4, 'SymPy (CO 5)', 'What does `apart(1/((x - 1)*(x + 1)))` output in SymPy?', '1/(x**2 - 1)', '1/(2*(x - 1)) - 1/(2*(x + 1))', 'log(x - 1) + log(x + 1)', '(x - 1)*(x + 1)', 'B', 'Partial fractions split $\\frac{1}{x^2-1}$ into $\\frac{1}{2(x-1)} - \\frac{1}{2(x+1)}$.'),
    mcq('E9', 5, 'Linear Algebra (LO 4.4.1)', 'What is the rank of a $3 \\times 3$ identity matrix $I_3$?', '0', '1', '3', '9', 'C', 'All 3 rows/columns of $I_3$ are linearly independent, so $\\text{rank}(I_3) = 3$.'),
    mcq('E9', 6, 'Special Functions (LO 4.1.1)', 'Which `scipy.special` function is fundamental to heat conduction in circular/cylindrical geometries?', 'Bessel function (`jn`)', 'Gamma function (`gamma`)', 'Error function (`erf`)', 'Beta function (`beta`)', 'A', 'Bessel functions $J_n(x)$ solve cylindrical/circular boundary-value problems.'),
    mcq('E9', 7, 'Chaos (LO 4.2.1)', 'Which instability develops at the interface of two fluids of different densities?', 'Rayleigh-Taylor instability', 'Duffing resonance', 'Nyquist aliasing', 'Euler instability', 'A', 'Rayleigh-Taylor instability occurs when a lighter fluid accelerates/supports a heavier fluid.'),
    mcq('E9', 8, 'SymPy (CO 5)', 'Which of these is NOT a SymPy simplification function?', 'trigsimp', 'powsimp', 'logcombine', 'samsimp', 'D', '`samsimp` is fictional; the others are real SymPy simplifiers.'),
    mcq('E9', 9, 'Differential Equations (LO 4.2.1)', 'An equation involving $\\frac{\\partial u}{\\partial t}$ and $\\frac{\\partial^2 u}{\\partial x^2}$ is a _______.', 'ODE', 'PDE', 'NDE', 'QDE', 'B', 'Derivatives with respect to two independent variables ($x, t$) define a Partial Differential Equation (PDE).'),
    mcq('E9', 10, 'Signal Processing (LO 4.3.1)', 'What type of signal is a recorded acoustic waveform $x(t)$?', 'Spatial signal', 'Temporal signal', 'Static matrix', 'Symbolic polynomial', 'B', 'Audio amplitude varies with time $t$, making it a temporal signal.'),
    mcq('E9', 11, 'CAS (CO 5)', 'SymPy and Sage are two notable _______ in Python.', 'CAS', 'DAS', 'RAS', 'TAS', 'A', 'Computer Algebra Systems (CAS).'),
    mcq('E9', 12, 'Linear Algebra (LO 4.4.1)', 'Which Python module name provides `solve`, `eig`, and `det` in NumPy and SciPy?', 'linalg', 'linmat', 'linspace', 'linalig', 'A', '`linalg` is the standard submodule name.'),
    mcq('E9', 13, 'SymPy (CO 5)', 'Which function compiles a SymPy expression into a fast numerical function?', 'lambdify', 'deltafy', 'alphafy', 'betafy', 'A', '`lambdify` generates a fast numerical Python/NumPy function.'),
    mcq('E9', 14, 'Fluid Dynamics (LO 4.1.1)', 'The _______ equations are a system of PDEs describing fluid motion in space.', 'Navier-Stokes', 'Yang-Mills', 'Bessel', 'Lorenz', 'A', 'Navier-Stokes equations govern fluid velocity and pressure.'),
    mcq('E9', 15, 'SymPy Types (CO 5)', 'All are numerical types in SymPy EXCEPT _______.', 'Real', 'Floating', 'Rational', 'Imaginary', 'B', '`Floating` is not a SymPy type.'),
  ],
  test2a: {
    title: 'Forced Nonlinear Duffing Oscillator (Double-Well Chaos)',
    subtitle: 'Complete the 10 blanks to simulate the time-dependent forced Duffing ODE and render its time series + phase portrait.',
    description:
      'The Duffing oscillator models a spring with cubic stiffness nonlinearity driven by a periodic cosine force. Complete the `odeint` implementation and plot $x(t)$ vs $t$ and $v(t)$ vs $x(t)$.',
    equations: [
      '\\frac{dx}{dt} = v',
      '\\frac{dv}{dt} = -\\delta v - \\alpha x - \\beta x^3 + \\gamma\\cos(\\omega t)',
    ],
    parametersNote: 'Parameters: $\\delta = 0.2,\\; \\alpha = -1.0,\\; \\beta = 1.0,\\; \\gamma = 0.3,\\; \\omega = 1.2$; initial state $[1.0, 0.0]$ over $t \\in [0, 60]$ ($3000$ points).',
    plotSpec: { kind: 'duffing' },
    codeTemplate: `from scipy.integrate import {{b1}}
import matplotlib.pyplot as plt
import numpy as np

def Duffing(state, t, delta, alpha, beta, gamma, omega):
    x, v = {{b2}}
    dxdt = {{b3}}
    dvdt = {{b4}}
    return [dxdt, dvdt]

delta, alpha, beta, gamma, omega = {{b5}}
t = np.linspace(0, 60, 3000)
y0 = {{b6}}

sol = odeint({{b7}}, y0, t, args=({{b8}}))

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.plot(t, {{b9}}, 'b')
ax1.set_xlabel('Time t'); ax1.set_ylabel('x(t)')
ax2.plot(sol[:, 0], {{b10}}, 'r', linewidth=0.8)
ax2.set_xlabel('x'); ax2.set_ylabel('dx/dt')
plt.tight_layout()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'odeint', acceptedAnswers: ['odeint'], hint: 'Import odeint from scipy.integrate.' },
      { id: 'b2', label: '2', placeholder: 'state', acceptedAnswers: ['state'], hint: 'Unpack state into x and v.' },
      { id: 'b3', label: '3', placeholder: 'dx/dt', acceptedAnswers: ['v'], hint: 'dx/dt = v.' },
      { id: 'b4', label: '4', placeholder: 'dv/dt', acceptedAnswers: ['-delta*v-alpha*x-beta*x**3+gamma*np.cos(omega*t)', '-delta * v - alpha * x - beta * x**3 + gamma * np.cos(omega * t)'], hint: '-delta*v - alpha*x - beta*x**3 + gamma*np.cos(omega*t).' },
      { id: 'b5', label: '5', placeholder: '0.2, -1.0, 1.0, 0.3, 1.2', acceptedAnswers: ['0.2,-1,1,0.3,1.2', '0.2,-1.0,1.0,0.3,1.2', '0.2, -1, 1, 0.3, 1.2', '0.2, -1.0, 1.0, 0.3, 1.2'], hint: 'delta, alpha, beta, gamma, omega.' },
      { id: 'b6', label: '6', placeholder: '[1.0, 0.0]', acceptedAnswers: ['[1,0]', '[1.0,0.0]', '[1, 0]', '[1.0, 0.0]'], hint: 'Initial state [1.0, 0.0].' },
      { id: 'b7', label: '7', placeholder: 'Duffing', acceptedAnswers: ['Duffing'], hint: 'Derivative function name.' },
      { id: 'b8', label: '8', placeholder: 'delta, alpha, beta, gamma, omega', acceptedAnswers: ['delta,alpha,beta,gamma,omega', 'delta, alpha, beta, gamma, omega'], hint: 'Arguments tuple passed to Duffing.' },
      { id: 'b9', label: '9', placeholder: 'sol[:, 0]', acceptedAnswers: ['sol[:,0]', 'sol[:, 0]'], hint: 'Displacement column x(t).' },
      { id: 'b10', label: '10', placeholder: 'sol[:, 1]', acceptedAnswers: ['sol[:,1]', 'sol[:, 1]'], hint: 'Velocity column v(t).' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok = 'sol' in locals() and sol.shape == (3000, 2) and np.isfinite(sol).all() and abs(float(np.max(sol[:, 0]))) < 3.0
__checks__.append({'label': 'Duffing Forced Trajectory', 'passed': bool(ok), 'points': 14 if ok else 0, 'maxPoints': 14, 'detail': 'Bounded Duffing chaotic attractor integrated.' if ok else 'Check dv/dt forcing term & args.'})
__checks__.append({'label': 'Phase Plot Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': 'Plot rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy.integrate import odeint
import matplotlib.pyplot as plt
import numpy as np

def Duffing(state, t, delta, alpha, beta, gamma, omega):
    x, v = state
    return [v, -delta * v - alpha * x - beta * x**3 + gamma * np.cos(omega * t)]

delta, alpha, beta, gamma, omega = 0.2, -1.0, 1.0, 0.3, 1.2
t = np.linspace(0, 60, 3000)
y0 = [1.0, 0.0]

sol = odeint(Duffing, y0, t, args=(delta, alpha, beta, gamma, omega))

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.plot(t, sol[:, 0], 'b')
ax1.set_xlabel('Time t'); ax1.set_ylabel('x(t)')
ax2.plot(sol[:, 0], sol[:, 1], 'r', linewidth=0.8)
ax2.set_xlabel('x'); ax2.set_ylabel('dx/dt')
plt.tight_layout()
plt.show()`,
  },
  test2b: {
    title: 'Mixed Sine-Cosine Harmonic Synthesis & FFT',
    subtitle: 'Combine even-frequency sine harmonics with multiple-of-3 cosine harmonics and verify their combined FFT spectrum.',
    equation: '$$x(t) = \\sum_{k=1}^{4} \\frac{1}{k}\\sin(2\\pi (2k) t) + \\sum_{j=1}^{3} \\frac{1}{j+1}\\cos(2\\pi (3j) t)$$',
    parameterSpecs: [
      '• Sine terms: $f = [2, 4, 6, 8]$ Hz with amplitudes $[1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}]$',
      '• Cosine terms: $f = [3, 6, 9]$ Hz with amplitudes $[\\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}]$ (note 6 Hz combines sine + cosine in quadrature!)',
      '• Sampling rate $sr = 1000$, `t = np.arange(0, 1, 1/sr)`',
      '• Compute `X = fft(x)`, `freq = np.arange(N) / (N / sr)` and plot time wave + FFT stem (`xlim(0, 15)`)',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'Mixed Sine + Cosine Harmonics',
      frequencies: [2, 4, 6, 8],
      amplitudes: [1, 1 / 2, 1 / 3, 1 / 4],
      mixedCosineFreqs: [3, 6, 9],
      sr: 1000,
      xlim: 15,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.zeros_like(t)

# TODO: Sum sine terms (k=1..4) and cosine terms (j=1..3), compute FFT, and plot
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [2, 4, 6, 8],
      amplitudes: [1, 1 / 2, 1 / 3, 1 / 4],
      mixedCosineFreqs: [3, 6, 9],
    }),
    hints: [
      'First loop `for k in range(1, 5): x += (1/k)*np.sin(2*np.pi*(2*k)*t)`.',
      'Second loop `for j in range(1, 4): x += (1/(j+1))*np.cos(2*np.pi*(3*j)*t)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.zeros_like(t)

for k in range(1, 5):
    x += (1.0 / k) * np.sin(2 * np.pi * (2 * k) * t)
for j in range(1, 4):
    x += (1.0 / (j + 1)) * np.cos(2 * np.pi * (3 * j) * t)

X = fft(x)
N = len(X)
freq = np.arange(N) / (N / sr)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(t, x, 'k')
ax1.set_xlabel('Time (s)'); ax1.set_ylabel('Amplitude')
ax2.stem(freq, np.abs(X))
ax2.set_xlim(0, 15)
ax2.set_xlabel('freq (Hz)'); ax2.set_ylabel('|X(freq)|')
plt.tight_layout()
plt.show()`,
  },
  test3: {
    title: 'Program Tracing: Partial Fractions, Double Integral & Rational Sum',
    formulaHintLabel: 'Partial fraction decomposition & power rule:',
    formulaHintLatex: '$$\\frac{1}{x^2 - 1} = \\frac{1}{2(x-1)} - \\frac{1}{2(x+1)}, \\qquad \\sum_{n=1}^{4}\\frac{n^2}{n^3+2}$$',
    cells: [
      {
        id: 'E9-t1',
        cellNumber: 1,
        code: `from sympy import *
x, n = symbols("x,n")
apart(1/((x - 1)*(x + 1)))`,
        expectedDisplay: '-1/(2*(x + 1)) + 1/(2*(x - 1))',
        expectedLatex: '\\frac{1}{2(x-1)} - \\frac{1}{2(x+1)}',
        expectedSympy: '1/(2*(x - 1)) - 1/(2*(x + 1))',
        acceptedStrings: [
          '-1/(2*(x + 1)) + 1/(2*(x - 1))',
          '1/(2*(x - 1)) - 1/(2*(x + 1))',
          '1/(2*(x-1))-1/(2*(x+1))',
        ],
        explanation: 'Partial fractions yield $\\frac{1}{2(x-1)} - \\frac{1}{2(x+1)}$.',
      },
      {
        id: 'E9-t2',
        cellNumber: 2,
        code: `fx = 6*x**2 + 4*x
integrate(integrate(fx, x), x)`,
        expectedDisplay: 'x**4/2 + 2*x**3/3',
        expectedLatex: '\\frac{x^4}{2} + \\frac{2x^3}{3}',
        expectedSympy: 'x**4/2 + 2*x**3/3',
        acceptedStrings: ['x**4/2 + 2*x**3/3', 'x^4/2 + 2x^3/3', '(x**4)/2 + 2*(x**3)/3'],
        explanation: 'First integral: $2x^3 + 2x^2$. Second integral: $\\frac{x^4}{2} + \\frac{2x^3}{3}$.',
      },
      {
        id: 'E9-t3',
        cellNumber: 3,
        code: `g = n**2/(n**3 + 2)
z = Sum(g, (n, 1, 4))
z`,
        expectedDisplay: 'Sum(n**2/(n**3 + 2), (n, 1, 4))',
        expectedLatex: '\\sum_{n=1}^{4} \\frac{n^2}{n^3 + 2}',
        acceptedStrings: [
          'Sum(n**2/(n**3 + 2), (n, 1, 4))',
          'Sum(n**2/(n**3+2),(n,1,4))',
          'sum(n**2/(n**3+2),(n,1,4))',
        ],
        explanation: 'Capital-S `Sum` stays unevaluated symbolically.',
      },
      {
        id: 'E9-t4',
        cellNumber: 4,
        code: `res = z.evalf()
print(round(res, 5))`,
        expectedDisplay: '1.2861',
        expectedNumeric: 1.2861,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['1.2861', '1.28610'],
        explanation: '$\\frac{1}{3} + \\frac{4}{10} + \\frac{9}{29} + \\frac{16}{66} = \\frac{6154}{4785} \\approx 1.286102 \\to 1.2861$.',
      },
    ],
  },
};
