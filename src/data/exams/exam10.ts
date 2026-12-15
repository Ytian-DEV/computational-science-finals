import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam10: MockExam = {
  id: 'E10',
  number: 10,
  shortTitle: 'Nonlinear Pendulum & Finale',
  title: 'Mock Exam 10 — Damped Nonlinear Pendulum, Lucas Wave FFT & Comprehensive Finale',
  subtitle: 'Full-difficulty capstone matching every section and trap of the VSU CSci 143 Lecture Final Exam.',
  focusTags: ['Nonlinear Pendulum ODE', 'Lucas Sequence FFT', 'SymPy Double Integral & Sum'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (nonlinear mechanics & numerical stability)',
    'LO 4.2.1 Examine ordinary differential equation functions (large-angle pendulum dynamics)',
    'LO 4.3.1 Use Fourier transform for signal processing (Lucas harmonic decomposition)',
    'CO 5 Manipulate mathematical expressions using SymPy integrate, Sum, and evalf',
  ],
  test1: [
    mcq('E10', 1, 'ODEs (LO 4.2.1)', 'Why does the nonlinear pendulum $\\theta\'\' + b\\theta\' + \\frac{g}{L}\\sin(\\theta) = 0$ differ from simple harmonic motion at large initial angles $\\theta_0$?', 'Because $\\sin(\\theta) \\approx \\theta$ only holds for small angles', 'Because $g$ becomes negative', 'Because `odeint` cannot evaluate `np.sin`', 'Because $t$ is imaginary', 'A', 'For large amplitudes, $\\sin(\\theta) < \\theta$ softens the restoring torque, lengthening the oscillation period.'),
    mcq('E10', 2, 'CAS (CO 5)', 'SymPy and Sage are the two notable _______ in Python.', 'CAS', 'DAS', 'RAS', 'TAS', 'A', 'Computer Algebra Systems (CAS) perform exact symbolic math.'),
    mcq('E10', 3, 'Linear Algebra (LO 4.4.1)', 'Which module contains `solve`, `det`, `inv`, and `eig` for matrix computations?', 'linalg', 'linspace', 'linmat', 'linalig', 'A', '`scipy.linalg` and `numpy.linalg`.'),
    mcq('E10', 4, 'Fourier Transform (LO 4.3.1)', '_______ analysis is a fundamental application of Fourier transforms.', 'Spectral', 'Spectre', 'Septer', 'Spectrum', 'A', 'Spectral analysis decomposes signals into frequency components.'),
    mcq('E10', 5, 'SymPy (CO 5)', 'Which of these is NOT a valid `simplify`-family function in SymPy?', 'trigsimp', 'powsimp', 'logcombine', 'samsimp', 'D', '`samsimp` is not a SymPy function.'),
    mcq('E10', 6, 'Fluid Instability (LO 4.1.1)', 'An instability at the interface between two fluids of different density is the _______ instability.', 'Rayleigh-Taylor', 'Yang-Mills', "Bessel's", 'Navier-Stokes', 'A', 'Rayleigh-Taylor instability.'),
    mcq('E10', 7, 'Special Functions (LO 4.1.1)', 'Which function appears in heat conduction with circular symmetry?', "Bessel's function", 'Navier-Stokes', 'Rayleigh-Taylor', 'Yang-Mills', 'A', "Bessel's functions $J_n(x)$."),
    mcq('E10', 8, 'SymPy (CO 5)', 'The _______ function improves direct numerical evaluation of symbolic SymPy expressions.', 'lambdify', 'deltafy', 'alphafy', 'betafy', 'A', '`lambdify` compiles symbolic trees into fast NumPy/Python callables.'),
    mcq('E10', 9, 'Fluid Dynamics (LO 4.1.1)', 'The system of partial differential equations describing fluid motion in space is _______.', 'Navier-Stokes', 'Yang-Mills', 'Rayleigh-Taylor', "Bessel's", 'A', 'Navier-Stokes equations.'),
    mcq('E10', 10, 'Differential Equations (LO 4.2.1)', 'A differential equation with two or more independent variables is a _______.', 'PDE', 'ODE', 'NDE', 'QDE', 'A', 'Partial Differential Equation (PDE).'),
    mcq('E10', 11, 'Linear Algebra (LO 4.4.1)', '_______ matrices are critical in large numerical simulations because they omit storing zeros.', 'Sparse', 'Dense', 'Complete', 'Randomized', 'A', 'Sparse matrices (`scipy.sparse`).'),
    mcq('E10', 12, 'SymPy Types (CO 5)', 'All are numerical types in SymPy EXCEPT _______.', 'Real', 'Floating', 'Rational', 'Imaginary', 'B', '`Floating` is not a SymPy numerical type.'),
    mcq('E10', 13, 'Chaos (LO 4.2.1)', 'A chaotic dynamic system arising from objects of similar mass interacting in space is the _______.', 'N-body problem', 'Double pendulum', 'Butterfly effect', 'Logistic map', 'A', 'The N-body problem.'),
    mcq('E10', 14, 'Optimization (LO 4.1.1)', 'Finding minima or maxima of a complicated function is called _______.', 'optimization', 'ordering', 'operating', 'integrating', 'A', 'Optimization finds extrema.'),
    mcq('E10', 15, 'SymPy Tracing (CO 5)', 'When tracing `z = Sum(fx, (n, 1, 5)); res = z.evalf(); print(round(res, 5))`, what is printed?', 'A single float rounded to 5 decimal places (the total sum)', 'A list of 5 separate fractions', 'An unevaluated `Sum(...)` string', 'A syntax error', 'A', '`.evalf()` collapses the symbolic `Sum` into a single numerical scalar, which `round(..., 5)` rounds to 5 decimal places.'),
  ],
  test2a: {
    title: 'Damped Nonlinear Pendulum (3 Initial Angles)',
    subtitle: 'Complete the 10 blanks to solve the nonlinear pendulum ODE $\\theta\'\' + b\\omega + (g/L)\\sin(\\theta) = 0$ for 3 initial angles.',
    description:
      'Compare small-angle oscillation ($\\theta_0 = 0.5\\text{ rad}$) against large-angle nonlinear motion ($\\theta_0 = 1.5$ and $2.8\\text{ rad}$) with viscous damping $b = 0.25$.',
    equations: [
      '\\frac{d\\theta}{dt} = \\omega',
      '\\frac{d\\omega}{dt} = -b\\omega - \\frac{g}{L}\\sin(\\theta)',
    ],
    parametersNote: 'Parameters: $b = 0.25,\\; g = 9.81,\\; L = 1.0$; initial $\\omega_0 = 0.0$ over $t \\in [0, 12]$ ($800$ points).',
    plotSpec: { kind: 'nonlinear_pendulum' },
    codeTemplate: `from scipy.integrate import {{b1}}
import matplotlib.pyplot as plt
import numpy as np

def Pendulum(state, t, b, g, L):
    theta, omega = {{b2}}
    dtheta = {{b3}}
    domega = {{b4}}
    return [dtheta, domega]

b, g, L = {{b5}}
t = np.linspace(0, 12, 800)

sol1 = odeint(Pendulum, [{{b6}}, 0.0], t, args=(b, g, L))
sol2 = odeint(Pendulum, [1.5, 0.0], t, args=({{b7}}))
sol3 = odeint(Pendulum, [{{b8}}, 0.0], t, args=(b, g, L))

plt.figure(figsize=(8, 4))
plt.plot(t, {{b9}}, 'b', label='theta0 = 0.5 rad')
plt.plot(t, sol2[:, 0], 'g', label='theta0 = 1.5 rad')
plt.plot(t, {{b10}}, 'r', label='theta0 = 2.8 rad')
plt.xlabel('Time t'); plt.ylabel('Angle theta (rad)'); plt.legend()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'odeint', acceptedAnswers: ['odeint'], hint: 'Import odeint from scipy.integrate.' },
      { id: 'b2', label: '2', placeholder: 'state', acceptedAnswers: ['state'], hint: 'Unpack state into theta and omega.' },
      { id: 'b3', label: '3', placeholder: 'dtheta/dt', acceptedAnswers: ['omega'], hint: 'dtheta/dt = omega.' },
      { id: 'b4', label: '4', placeholder: 'domega/dt', acceptedAnswers: ['-b*omega-(g/L)*np.sin(theta)', '-b * omega - (g / L) * np.sin(theta)', '-b*omega-g/L*np.sin(theta)'], hint: '-b*omega - (g/L)*np.sin(theta).' },
      { id: 'b5', label: '5', placeholder: '0.25, 9.81, 1.0', acceptedAnswers: ['0.25,9.81,1', '0.25,9.81,1.0', '0.25, 9.81, 1', '0.25, 9.81, 1.0'], hint: 'b, g, L = 0.25, 9.81, 1.0.' },
      { id: 'b6', label: '6', placeholder: '0.5', acceptedAnswers: ['0.5'], hint: 'First initial angle 0.5 rad.' },
      { id: 'b7', label: '7', placeholder: 'b, g, L', acceptedAnswers: ['b,g,L', 'b, g, L'], hint: 'Parameters tuple (b, g, L).' },
      { id: 'b8', label: '8', placeholder: '2.8', acceptedAnswers: ['2.8'], hint: 'Third initial angle 2.8 rad.' },
      { id: 'b9', label: '9', placeholder: 'sol1[:, 0]', acceptedAnswers: ['sol1[:,0]', 'sol1[:, 0]'], hint: 'Angle column of sol1.' },
      { id: 'b10', label: '10', placeholder: 'sol3[:, 0]', acceptedAnswers: ['sol3[:,0]', 'sol3[:, 0]'], hint: 'Angle column of sol3.' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok = 'sol1' in locals() and 'sol3' in locals() and sol3.shape == (800, 2) and abs(float(sol3[-1, 0])) < 1.0
__checks__.append({'label': 'Nonlinear Pendulum Integration', 'passed': bool(ok), 'points': 14 if ok else 0, 'maxPoints': 14, 'detail': 'Damped pendulum decays smoothly toward 0.' if ok else 'Check domega/dt and parameters.'})
__checks__.append({'label': 'Pendulum Plot Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': 'Plot rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy.integrate import odeint
import matplotlib.pyplot as plt
import numpy as np

def Pendulum(state, t, b, g, L):
    theta, omega = state
    return [omega, -b * omega - (g / L) * np.sin(theta)]

b, g, L = 0.25, 9.81, 1.0
t = np.linspace(0, 12, 800)

sol1 = odeint(Pendulum, [0.5, 0.0], t, args=(b, g, L))
sol2 = odeint(Pendulum, [1.5, 0.0], t, args=(b, g, L))
sol3 = odeint(Pendulum, [2.8, 0.0], t, args=(b, g, L))

plt.figure(figsize=(8, 4))
plt.plot(t, sol1[:, 0], 'b', label='theta0 = 0.5 rad')
plt.plot(t, sol2[:, 0], 'g', label='theta0 = 1.5 rad')
plt.plot(t, sol3[:, 0], 'r', label='theta0 = 2.8 rad')
plt.xlabel('Time t'); plt.ylabel('Angle theta (rad)'); plt.legend()
plt.show()`,
  },
  test2b: {
    title: 'Lucas-Sequence Reciprocal Wave & FFT Spectrum',
    subtitle: 'Capstone sister problem to Image 3: replace Fibonacci frequencies with the Lucas sequence $[1, 3, 4, 7, 11, 18]$ Hz.',
    equation: '$$x(t) = \\sum_{i=1}^{6} \\frac{1}{L_i}\\sin(2\\pi L_i t)$$',
    parameterSpecs: [
      '• $L_i$: Lucas frequencies $L = [1, 3, 4, 7, 11, 18]$ Hz (where $L_{k} = L_{k-1} + L_{k-2}$ starting from $1, 3$)',
      '• $a_i$: Lucas reciprocal amplitude $1 / L_i$',
      '• Sampling rate $sr = 1000$, duration $1$ time unit (`t = np.arange(0, 1, 1/sr)`)',
      '• Compute `X = fft(x)`, `freq = np.arange(N) / (N / sr)` and plot time signal + FFT stem (`xlim(0, 22)`)',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'Lucas Reciprocal Harmonic Wave (n=6)',
      frequencies: [1, 3, 4, 7, 11, 18],
      amplitudes: [1, 1 / 3, 1 / 4, 1 / 7, 1 / 11, 1 / 18],
      sr: 1000,
      xlim: 22,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.zeros_like(t)

# TODO: Generate Lucas sequence [1, 3, 4, 7, 11, 18], sum (1/L_i)*sin(2*pi*L_i*t), compute FFT, and plot
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [1, 3, 4, 7, 11, 18],
      amplitudes: [1, 1 / 3, 1 / 4, 1 / 7, 1 / 11, 1 / 18],
    }),
    hints: [
      'Initialize `a, b = 1, 3` and loop 6 times: `x += (1/a) * np.sin(2*np.pi*a*t); a, b = b, a + b`.',
      'Compute `X = fft(x)` and `freq = np.arange(len(X)) / (len(X) / sr)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.zeros_like(t)

a, b = 1, 3
for _ in range(6):
    x += (1.0 / a) * np.sin(2 * np.pi * a * t)
    a, b = b, a + b

X = fft(x)
N = len(X)
freq = np.arange(N) / (N / sr)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(t, x, 'k')
ax1.set_xlabel('Time (s)'); ax1.set_ylabel('Amplitude')
ax2.stem(freq, np.abs(X))
ax2.set_xlim(0, 22)
ax2.set_xlabel('freq (Hz)'); ax2.set_ylabel('|X(freq)|')
plt.tight_layout()
plt.show()`,
  },
  test3: {
    title: 'Program Tracing: Double Polynomial Integration & Rational Sum Finale',
    formulaHintLabel: 'Power-rule double integral & 5-term rational summation:',
    formulaHintLatex: '$$\\int a x^n\\,dx = a\\frac{x^{n+1}}{n+1} + C, \\qquad \\sum_{n=1}^{5} \\frac{n+1}{3n^2 + 2n}$$',
    cells: [
      {
        id: 'E10-t1',
        cellNumber: 1,
        code: `from sympy import *
x, fx, n = symbols("x,fx,n")
fx = 5*x**4 - 4*x**3 + 6*x
integrate(fx)`,
        expectedDisplay: 'x**5 - x**4 + 3*x**2',
        expectedLatex: 'x^5 - x^4 + 3x^2',
        expectedSympy: 'x**5 - x**4 + 3*x**2',
        acceptedStrings: ['x**5 - x**4 + 3*x**2', 'x^5 - x^4 + 3x^2', 'x**5-x**4+3*x**2'],
        explanation: 'Integrating term-by-term without $+C$ gives $x^5 - x^4 + 3x^2$.',
      },
      {
        id: 'E10-t2',
        cellNumber: 2,
        code: `integrate(integrate(fx))`,
        expectedDisplay: 'x**6/6 - x**5/5 + x**3',
        expectedLatex: '\\frac{x^6}{6} - \\frac{x^5}{5} + x^3',
        expectedSympy: 'x**6/6 - x**5/5 + x**3',
        acceptedStrings: ['x**6/6 - x**5/5 + x**3', 'x^6/6 - x^5/5 + x^3', '(x**6)/6 - (x**5)/5 + x**3'],
        explanation: 'Integrating a second time gives $\\frac{x^6}{6} - \\frac{x^5}{5} + x^3$.',
      },
      {
        id: 'E10-t3',
        cellNumber: 3,
        code: `fx = (n + 1)/(3*n**2 + 2*n)
z = Sum(fx, (n, 1, 5))
z`,
        expectedDisplay: 'Sum((n + 1)/(3*n**2 + 2*n), (n, 1, 5))',
        expectedLatex: '\\sum_{n=1}^{5} \\frac{n+1}{3n^2 + 2n}',
        acceptedStrings: [
          'Sum((n + 1)/(3*n**2 + 2*n), (n, 1, 5))',
          'Sum((n+1)/(3*n**2+2*n),(n,1,5))',
          'sum((n+1)/(3*n**2+2*n),(n,1,5))',
        ],
        explanation: 'Capital-S `Sum` stays unevaluated symbolically.',
      },
      {
        id: 'E10-t4',
        cellNumber: 4,
        code: `res = z.evalf()
print(round(res, 5))`,
        expectedDisplay: '0.86859',
        expectedNumeric: 0.86859,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['0.86859'],
        explanation: '$\\frac{2}{5} + \\frac{3}{16} + \\frac{4}{33} + \\frac{5}{56} + \\frac{6}{85} = \\frac{54575}{62832} \\approx 0.868586 \\to 0.86859$.',
      },
    ],
  },
};
