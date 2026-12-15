import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam1: MockExam = {
  id: 'E1',
  number: 1,
  shortTitle: '2025 Paper Mirror',
  title: 'Mock Exam 1 — 2025 Lecture Final Exam Mirror',
  subtitle: 'Exact recreation of last year’s Visayas State University CSci 143 Final Exam (Lorenz ODE, Fibonacci Wave FFT, SymPy Calculus & Sums).',
  focusTags: ['Lorenz 3D ODE', 'Fibonacci FFT', 'SymPy Double Integral & Sum'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms in Python (CAS, Special Functions, PDEs, Sparse Matrices)',
    'LO 4.2.1 Examine ordinary differential equation functions (Lorenz system via odeint)',
    'LO 4.3.1 Use Fourier transform for signal processing (Fibonacci reciprocal harmonic summation)',
    'CO 5 Manipulate mathematical expressions and objects for symbolic computation using SymPy',
  ],
  test1: [
    mcq(
      'E1',
      1,
      'CAS / CO 5',
      'SymPy and Sage are the two notable _______ in Python.',
      'CAS',
      'DAS',
      'RAS',
      'TAS',
      'A',
      'SymPy and Sage are Computer Algebra Systems (CAS) for symbolic mathematical computation in Python.'
    ),
    mcq(
      'E1',
      2,
      'Linear Algebra (LO 4.4.1)',
      'The _______ module contains a lot of matrix related functions.',
      'linalig',
      'linspace',
      'linalg',
      'linmat',
      'C',
      'Both NumPy and SciPy expose linear algebra operations (solve, eig, inv, det) in the `linalg` submodule.'
    ),
    mcq(
      'E1',
      3,
      'Fourier Transform (LO 4.3.1)',
      '_______ analysis is a fundamental application of Fourier transforms.',
      'Spectre',
      'Septer',
      'Spectral',
      'Spectrum',
      'C',
      'Spectral analysis decomposes a signal into its constituent frequency components via the Fourier transform.'
    ),
    mcq(
      'E1',
      4,
      'Scientific Models (LO 4.1.1)',
      'An elusive theory that would reconcile general relativity and quantum mechanics.',
      'quantum relativity',
      'anything',
      'everything',
      'quantum electrogravity',
      'C',
      'A "Theory of Everything" (TOE) is the hypothetical single framework reconciling general relativity and quantum mechanics.'
    ),
    mcq(
      'E1',
      5,
      'Signal Processing (LO 4.3.1)',
      'An audio signal is an example of a/an _______ signal.',
      'temporal',
      'spatial',
      'numerical',
      'precision',
      'A',
      'Audio amplitude varies over time, making it a temporal (time-domain) signal.'
    ),
    mcq(
      'E1',
      6,
      'Differential Equations (LO 4.2.1)',
      'A differential equation with two or more independent variables.',
      'NDE',
      'ODE',
      'PDE',
      'QDE',
      'C',
      'A Partial Differential Equation (PDE) involves partial derivatives with respect to two or more independent variables (whereas an ODE has one).'
    ),
    mcq(
      'E1',
      7,
      'SymPy (CO 5)',
      'All are functions of `simplify` in SymPy EXCEPT _______.',
      'trigsimp',
      'powsimp',
      'logcombine',
      'samsimp',
      'D',
      'SymPy includes `trigsimp`, `powsimp`, and `logcombine` in its simplification family; `samsimp` does not exist.'
    ),
    mcq(
      'E1',
      8,
      'Fluid Instability (LO 4.1.1)',
      'An instability of an interface between two fluids of different density.',
      'Yang-Mills',
      'Rayleigh-Taylor',
      "Bessel's",
      'Navier-Stokes',
      'B',
      'The Rayleigh-Taylor instability occurs at the interface between two fluids of different densities when the lighter fluid pushes the heavier fluid.'
    ),
    mcq(
      'E1',
      9,
      'Scientific Algorithms (LO 4.1.1)',
      'Finding minima or maxima of a function is an example of _______ for complicated equations.',
      'optimization',
      'ordering',
      'operating',
      'integrating',
      'A',
      'Mathematical optimization (e.g., `scipy.optimize`) searches for minima or maxima of objective functions.'
    ),
    mcq(
      'E1',
      10,
      'Linear Algebra (LO 4.4.1)',
      '_______ matrices are often useful in numerical simulations dealing with large systems.',
      'Randomized',
      'Complete',
      'Dense',
      'Sparse',
      'D',
      'Sparse matrices store only non-zero entries (`scipy.sparse`), saving massive memory and computation in large physical simulations.'
    ),
    mcq(
      'E1',
      11,
      'SymPy Types (CO 5)',
      'All are numerical types in SymPy EXCEPT _______.',
      'Real',
      'Floating',
      'Rational',
      'Imaginary',
      'B',
      'SymPy defines `Real`/`Float`, `Rational`, and `Integer`/`Imaginary` concepts, whereas `Floating` is not a SymPy numerical type.'
    ),
    mcq(
      'E1',
      12,
      'Special Functions (LO 4.1.1)',
      'A function that appears on heat conduction with circular symmetry.',
      'Yang-Mills',
      'Rayleigh-Taylor',
      "Bessel's",
      'Navier-Stokes',
      'C',
      "Bessel's functions ($J_n(x)$) naturally arise when solving Laplace's or heat equations in cylindrical/circular coordinates."
    ),
    mcq(
      'E1',
      13,
      'Dynamical Systems (LO 4.2.1)',
      'A chaotic dynamic system that arises from objects with almost similar masses interacting in space.',
      'Double pendulum',
      'N-body problem',
      'Butterfly effect',
      'Logistic map',
      'B',
      'The N-body problem models gravitational interactions among N celestial bodies of comparable mass and exhibits chaotic dynamics for $N \\ge 3$.'
    ),
    mcq(
      'E1',
      14,
      'SymPy Evaluation (CO 5)',
      'The _______ function improves direct numerical evaluation.',
      'lambdify',
      'deltafy',
      'alphafy',
      'betafy',
      'A',
      '`sympy.lambdify` converts symbolic SymPy expressions into fast executable NumPy/Python numerical functions.'
    ),
    mcq(
      'E1',
      15,
      'Fluid Dynamics (LO 4.1.1)',
      'The system of partial differential equations that describe the motion of a fluid in space.',
      'Yang-Mills',
      'Rayleigh-Taylor',
      "Bessel's",
      'Navier-Stokes',
      'D',
      'The Navier-Stokes equations govern viscous fluid motion in space and time.'
    ),
  ],
  test2a: {
    title: 'The Lorenz Chaotic Attractor (3D ODE System)',
    subtitle: 'Fill in the 10 missing statements, constants, or expressions (2 pts per blank).',
    description:
      'The Lorenz system is a 3D system of ordinary differential equations famous for chaotic trajectories and the butterfly effect. Complete the blanks so the script integrates three parameter combinations and renders the 3 side-by-side 3D phase portraits.',
    equations: [
      '\\frac{dx}{dt} = \\sigma(y - x)',
      '\\frac{dy}{dt} = x(\\rho - z) - y',
      '\\frac{dz}{dt} = xy - \\beta z',
    ],
    parametersNote: 'Parameters: $\\sigma = 8,\\; \\rho = 28,\\; \\beta = \\frac{8}{3}$; initial condition $(x_0, y_0, z_0) = (1, 1, 1)$ over $t \\in [0, 25]$ with $10000$ points.',
    plotSpec: { kind: 'lorenz3d' },
    codeTemplate: `from scipy.integrate import {{b1}}
from mpl_toolkits.mplot3d import Axes3D
import matplotlib.pyplot as plt
import numpy as np

def LorenzFunction(xyz, t, sigma, rho, beta):
    x, y, z = {{b2}}
    # return order: dx/dt, dy/dt, dz/dt
    return [{{b3}}, {{b4}}, {{b5}}]

sigma, rho, beta = {{b6}}
t = np.linspace(0, 25, 10000)
# starting values x,y,z = 1,1,1
xyz0 = {{b7}}
xyz1 = odeint(LorenzFunction, xyz0, t, args=(sigma, rho, beta))
xyz2 = odeint(LorenzFunction, xyz0, t, args=(sigma, rho, 0.6*beta))
xyz3 = odeint(LorenzFunction, xyz0, t, args=(2*sigma, rho, 0.6*beta))

fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(12, 4), subplot_kw={'projection': '3d'})
for ax, xyz, c in [(ax1, xyz1, 'r'), (ax2, xyz2, 'b'), (ax3, xyz3, 'g')]:
    # 3D plotting order: x-axis, y-axis, z-axis
    ax.plot({{b8}}, {{b9}}, {{b10}}, c, alpha=0.5)
    ax.set_xlabel('$x$', fontsize=14)
    ax.set_ylabel('$y$', fontsize=14)
    ax.set_zlabel('$z$', fontsize=14)
    ax.set_xticks([-15, 0, 15])
    ax.set_yticks([-20, 0, 20])
    ax.set_zticks([10, 20, 40])
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'ode solver', acceptedAnswers: ['odeint'], hint: 'SciPy ODE integration function from scipy.integrate.' },
      { id: 'b2', label: '2', placeholder: 'unpack state', acceptedAnswers: ['xyz'], hint: 'Unpack the input state vector parameter.' },
      { id: 'b3', label: '3', placeholder: 'dx/dt', acceptedAnswers: ['sigma*(y-x)', 'sigma * (y - x)'], hint: 'First Lorenz equation: sigma*(y - x).' },
      { id: 'b4', label: '4', placeholder: 'dy/dt', acceptedAnswers: ['x*(rho-z)-y', 'x * (rho - z) - y', 'rho*x-x*z-y'], hint: 'Second Lorenz equation: x*(rho - z) - y.' },
      { id: 'b5', label: '5', placeholder: 'dz/dt', acceptedAnswers: ['x*y-beta*z', 'x * y - beta * z'], hint: 'Third Lorenz equation: x*y - beta*z.' },
      { id: 'b6', label: '6', placeholder: '8, 28, 8/3', acceptedAnswers: ['8,28,8/3', '8, 28, 8/3', '(8,28,8/3)', '(8, 28, 8/3)'], hint: 'Unpack sigma, rho, beta = 8, 28, 8/3.' },
      { id: 'b7', label: '7', placeholder: '[1, 1, 1]', acceptedAnswers: ['[1,1,1]', '[1, 1, 1]', '(1,1,1)', '[1.0,1.0,1.0]'], hint: 'Initial state vector [1, 1, 1].' },
      { id: 'b8', label: '8', placeholder: 'x slice', acceptedAnswers: ['xyz[:,0]', 'xyz[:, 0]'], hint: 'All rows, column 0 of xyz.' },
      { id: 'b9', label: '9', placeholder: 'y slice', acceptedAnswers: ['xyz[:,1]', 'xyz[:, 1]'], hint: 'All rows, column 1 of xyz.' },
      { id: 'b10', label: '10', placeholder: 'z slice', acceptedAnswers: ['xyz[:,2]', 'xyz[:, 2]'], hint: 'All rows, column 2 of xyz.' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok_sol = 'xyz1' in locals() and hasattr(xyz1, 'shape') and xyz1.shape == (10000, 3)
ok_val = ok_sol and abs(float(xyz1[-1, 2]) - 27.0) < 25.0 and np.isfinite(xyz1).all()
__checks__.append({'label': 'ODE Integration (xyz1 shape & finite)', 'passed': bool(ok_val), 'points': 14 if ok_val else 0, 'maxPoints': 14, 'detail': 'Lorenz trajectory computed.' if ok_val else 'Check odeint & derivatives.'})
__checks__.append({'label': '3D Subplot Rendering', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': '3D figure generated.' if __num_plots__ >= 1 else 'Plot failed.'})
`,
    solutionCode: `from scipy.integrate import odeint
from mpl_toolkits.mplot3d import Axes3D
import matplotlib.pyplot as plt
import numpy as np

def LorenzFunction(xyz, t, sigma, rho, beta):
    x, y, z = xyz
    return [sigma * (y - x), x * (rho - z) - y, x * y - beta * z]

sigma, rho, beta = 8, 28, 8/3
t = np.linspace(0, 25, 10000)
xyz0 = [1, 1, 1]
xyz1 = odeint(LorenzFunction, xyz0, t, args=(sigma, rho, beta))
xyz2 = odeint(LorenzFunction, xyz0, t, args=(sigma, rho, 0.6*beta))
xyz3 = odeint(LorenzFunction, xyz0, t, args=(2*sigma, rho, 0.6*beta))

fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(12, 4), subplot_kw={'projection': '3d'})
for ax, xyz, c in [(ax1, xyz1, 'r'), (ax2, xyz2, 'b'), (ax3, xyz3, 'g')]:
    ax.plot(xyz[:, 0], xyz[:, 1], xyz[:, 2], c, alpha=0.5)
    ax.set_xlabel('$x$', fontsize=14)
    ax.set_ylabel('$y$', fontsize=14)
    ax.set_zlabel('$z$', fontsize=14)
    ax.set_xticks([-15, 0, 15])
    ax.set_yticks([-20, 0, 20])
    ax.set_zticks([10, 20, 40])
plt.show()`,
  },
  test2b: {
    title: 'Fibonacci Reciprocal Wave Summation & FFT Spectrum',
    subtitle: 'Recreate the 30-pt programming problem from last year’s paper inside the live coding box.',
    equation: '$$x(t) = \\sum_{i=1}^{n} (a_i)\\sin(2\\pi f_i t)$$',
    parameterSpecs: [
      '• $a_i$: amplitude (Fibonacci reciprocal starting from $1$: $1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{5}, \\frac{1}{8}, \\frac{1}{13}, \\frac{1}{21}$)',
      '• $f_i$: frequency (Fibonacci sequence starting from $1$: $1, 2, 3, 5, 8, 13, 21$ Hz)',
      '• $t$: time over $1$ time unit with sampling rate $sr = 1000$ (`time = np.arange(0, 1, 1/sr)`), $n = 7$ wave functions',
      '• Plot both the time-domain composite wave and the FFT stem plot `plt.stem(freq, np.abs(X))` with `xlim(0, 25)`',
    ],
    expectedVariables: 'time (or t), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'Fibonacci Harmonic Wave (n=7)',
      frequencies: [1, 2, 3, 5, 8, 13, 21],
      amplitudes: [1, 1 / 2, 1 / 3, 1 / 5, 1 / 8, 1 / 13, 1 / 21],
      sr: 1000,
      xlim: 25,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft, ifft

sr = 1000
time = np.arange(0, 1, 1/sr)

# Synthesize x(t) for n = 7 Fibonacci harmonics (f = 1, 2, 3, 5, 8, 13, 21)
x = np.zeros_like(time)
# TODO: build the Fibonacci loop and sum (1/f_i) * sin(2 * pi * f_i * time)


# TODO: plot time-domain waveform and compute X = fft(x), freq = n / T
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [1, 2, 3, 5, 8, 13, 21],
      amplitudes: [1, 1 / 2, 1 / 3, 1 / 5, 1 / 8, 1 / 13, 1 / 21],
    }),
    hints: [
      'Initialize `a, b = 1, 1` and loop 7 times: add `(1/a) * np.sin(2 * np.pi * a * time)`, then update `a, b = b, a + b`.',
      'Compute `X = fft(x)`, `N = len(X)`, `T = N / sr`, and `freq = np.arange(N) / T`.',
      'Plot time-domain with `plt.plot(time, x)` and frequency-domain with `plt.stem(freq, np.abs(X))` + `plt.xlim(0, 25)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft, ifft

sr = 1000
time = np.arange(0, 1, 1/sr)

a, b = 1, 1
x = np.zeros_like(time)
for _ in range(7):
    x += (1.0 / a) * np.sin(2 * np.pi * a * time)
    a, b = b, a + b

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(time, x, color='black')
ax1.set_xlabel('Time')
ax1.set_ylabel('Amplitude')

X = fft(x)
N = len(X)
n = np.arange(N)
T = N / sr
freq = n / T

ax2.stem(freq, np.abs(X))
ax2.set_xlabel('freq')
ax2.set_ylabel('FFT Amplitude |X(freq)|')
ax2.set_xlim(0, 25)
plt.tight_layout()
plt.show()`,
  },
  test3: {
    title: 'Program Tracing: SymPy Integration, Unevaluated Sum & evalf()',
    formulaHintLabel: 'The indefinite integral of a polynomial is:',
    formulaHintLatex: '$$\\int a x^n \\, dx = a \\frac{x^{n+1}}{n+1} + C$$',
    cells: [
      {
        id: 'E1-t1',
        cellNumber: 1,
        code: `from sympy import *
x, fx, n = symbols("x,fx,n")
fx = 4*x**3+3*x**2-3
integrate(fx)`,
        expectedDisplay: 'x**4 + x**3 - 3*x',
        expectedLatex: 'x^4 + x^3 - 3x',
        expectedSympy: 'x**4 + x**3 - 3*x',
        acceptedStrings: ['x**4 + x**3 - 3*x', 'x^4 + x^3 - 3x', 'x**4+x**3-3*x'],
        explanation: 'SymPy `integrate(fx)` integrates term-by-term without adding $+C$: $\\int (4x^3+3x^2-3)\\,dx = x^4 + x^3 - 3x$.',
      },
      {
        id: 'E1-t2',
        cellNumber: 2,
        code: `integrate(integrate(fx))`,
        expectedDisplay: 'x**5/5 + x**4/4 - 3*x**2/2',
        expectedLatex: '\\frac{x^5}{5} + \\frac{x^4}{4} - \\frac{3x^2}{2}',
        expectedSympy: 'x**5/5 + x**4/4 - 3*x**2/2',
        acceptedStrings: ['x**5/5 + x**4/4 - 3*x**2/2', '(x**5)/5 + (x**4)/4 - 3*(x**2)/2', 'x^5/5 + x^4/4 - 3x^2/2'],
        explanation: 'Integrating a second time applies the power rule again: $\\frac{x^5}{5} + \\frac{x^4}{4} - \\frac{3x^2}{2}$.',
      },
      {
        id: 'E1-t3',
        cellNumber: 3,
        code: `fx = n/(2*n**3+3*n**2)
z = Sum(fx, (n,1,5))
z`,
        expectedDisplay: 'Sum(n/(2*n**3 + 3*n**2), (n, 1, 5))',
        expectedLatex: '\\sum_{n=1}^{5} \\frac{n}{2n^3 + 3n^2}',
        acceptedStrings: [
          'Sum(n/(2*n**3 + 3*n**2), (n, 1, 5))',
          'Sum(n/(2*n**3+3*n**2),(n,1,5))',
          'sum_{n=1}^{5} n/(2n^3+3n^2)',
          'sum(n/(2*n**3+3*n**2),(n,1,5))',
        ],
        explanation: 'Capital-S `Sum(...)` creates an unevaluated summation object in SymPy; it does NOT list the 5 individual fractions.',
      },
      {
        id: 'E1-t4',
        cellNumber: 4,
        code: `res = z.evalf()
print(round(res,5))`,
        expectedDisplay: '0.34658',
        expectedNumeric: 0.34658,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['0.34658'],
        explanation: '`z.evalf()` sums all 5 terms ($\\frac{1}{5}+\\frac{2}{28}+\\frac{3}{81}+\\frac{4}{176}+\\frac{5}{325} = \\frac{187339}{540540} \\approx 0.3465775$), which rounds to `0.34658`.',
      },
    ],
  },
};
