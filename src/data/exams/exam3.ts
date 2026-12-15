import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam3: MockExam = {
  id: 'E3',
  number: 3,
  shortTitle: 'Rössler Chaos & Primes FFT',
  title: 'Mock Exam 3 — Rössler 3D Attractor, Prime-Frequency Spectrum & SymPy Product',
  subtitle: '3D chaotic spiral trajectories, prime harmonic wave synthesis, and SymPy definite integration + `Product`.',
  focusTags: ['Rössler 3D ODE', 'Prime Harmonics FFT', 'SymPy Definite Integral & Product'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (chaos, numerical integration, Fourier methods)',
    'LO 4.2.1 Examine ordinary differential equation functions (Rössler system in 3D)',
    'LO 4.3.1 Use Fourier transform for signal processing (prime frequency decomposition)',
    'CO 5 Manipulate mathematical expressions using SymPy integrate, Product, and evalf',
  ],
  test1: [
    mcq('E3', 1, 'SymPy (CO 5)', 'Which SymPy function evaluates a definite integral $\\int_a^b f(x)\\,dx$?', 'integrate(f, (x, a, b))', 'definite(f, a, b)', 'quad(f, a, b)', 'sum(f, (x, a, b))', 'A', 'Passing a tuple `(x, a, b)` as the second argument to `sympy.integrate` computes the definite integral from `a` to `b`.'),
    mcq('E3', 2, 'Chaos & ODEs (LO 4.2.1)', 'The Rössler system has how many coupled first-order differential equations?', '2', '3', '4', '6', 'B', 'Like Lorenz, the Rössler attractor is a continuous 3D system ($dx/dt$, $dy/dt$, $dz/dt$), the minimum dimension for autonomous continuous chaos.'),
    mcq('E3', 3, 'Plotting (LO 4.2.1)', 'Which keyword in `plt.subplots(1, 3, subplot_kw=...)` enables 3D axes for trajectory plotting?', "{'mode': '3d'}", "{'projection': '3d'}", "{'axes': 'xyz'}", "{'dim': 3}", 'B', "`subplot_kw={'projection': '3d'}` creates `Axes3D` subplots from `mpl_toolkits.mplot3d`."),
    mcq('E3', 4, 'Fourier Transform (LO 4.3.1)', 'What is the inverse operation that converts a frequency-domain spectrum `X` back to the time domain?', 'fft_inv(X)', 'ifft(X)', 'rfft(X)', 'spectral(X)', 'B', '`numpy.fft.ifft` computes the Inverse Fast Fourier Transform.'),
    mcq('E3', 5, 'Special Functions (LO 4.1.1)', 'Which `scipy.special` function computes the Gauss error function encountered in diffusion and probability?', 'erf(x)', 'airy(x)', 'legendre(n)', 'hankel1(v, x)', 'A', '`scipy.special.erf` computes $\\text{erf}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_0^x e^{-t^2}\\,dt$.'),
    mcq('E3', 6, 'SymPy (CO 5)', 'Which SymPy simplification function combines logarithms like $\\log(a) + \\log(b)$ into $\\log(ab)$?', 'powsimp', 'trigsimp', 'logcombine', 'radsimp', 'C', '`logcombine()` merges sums/multiples of logarithms under positive assumptions.'),
    mcq('E3', 7, 'Linear Algebra (LO 4.4.1)', 'What does `scipy.linalg.det(A)` return for a singular square matrix $A$?', '1', '0', 'Infinity', 'An identity matrix', 'B', 'A singular matrix has linearly dependent rows/columns, so its determinant is 0.'),
    mcq('E3', 8, 'Numerical Integration (LO 4.2.1)', 'In `odeint(f, y0, t, args=(a, b, c))`, what happens if `args` contains only one parameter `a`?', 'Pass args=(a)', 'Pass args=(a,)', 'Pass args=[a]', 'Pass args=a', 'B', 'Python requires a trailing comma `(a,)` to create a 1-element tuple; `(a)` is just parenthesized scalar `a` and raises a `TypeError`.'),
    mcq('E3', 9, 'SymPy (CO 5)', 'In SymPy, `Product(expr, (n, 1, 4))` represents _______.', 'dot product of 4 vectors', 'an unevaluated symbolic product $\\prod_{n=1}^4 \\text{expr}$', 'elementwise NumPy multiplication', 'matrix Kronecker product', 'B', 'Capital-P `Product` is the multiplicative analogue of `Sum` and stays unevaluated until `.doit()` or `.evalf()`.'),
    mcq('E3', 10, 'Signal Processing (LO 4.3.1)', 'If sampling rate $sr = 1000$ and signal length $N = 1000$, what is the frequency bin spacing $\\Delta f = sr / N$?', '0.1 Hz', '1.0 Hz', '2.0 Hz', '10.0 Hz', 'B', 'Frequency resolution $\\Delta f = sr / N = 1000 / 1000 = 1.0\\text{ Hz}$ per bin.'),
    mcq('E3', 11, 'Fluid Dynamics (LO 4.1.1)', 'Which phenomenon describes two fluids of different densities destabilizing at their horizontal interface under gravity?', 'Lorenz bifurcation', 'Rayleigh-Taylor instability', 'Gibbs phenomenon', 'Kelvin damping', 'B', 'Rayleigh-Taylor instability occurs when a denser fluid is accelerated/supported by a lighter fluid.'),
    mcq('E3', 12, 'SymPy (CO 5)', 'Which SymPy function turns a symbolic expression into a vectorized callable for `numpy` arrays?', 'vectorize()', 'lambdify()', 'evalf()', 'subs()', 'B', '`lambdify(x, expr, "numpy")` compiles a SymPy expression into a fast NumPy-backed function.'),
    mcq('E3', 13, 'Linear Algebra (LO 4.4.1)', 'Which function decomposes a matrix into eigenvalues and eigenvectors in SciPy?', 'scipy.linalg.svd', 'scipy.linalg.eig', 'scipy.linalg.lu', 'scipy.linalg.qr', 'B', '`scipy.linalg.eig(A)` returns `(eigenvalues, eigenvectors)`.'),
    mcq('E3', 14, 'SymPy Types (CO 5)', 'Which of the following is NOT a built-in SymPy simplify function?', 'trigsimp', 'powsimp', 'logcombine', 'polysimp', 'D', 'SymPy provides `trigsimp`, `powsimp`, and `logcombine` (`polysimp` does not exist).'),
    mcq('E3', 15, 'Dynamical Systems (LO 4.2.1)', 'In chaotic attractors like Lorenz and Rössler, sensitivity to initial conditions is popularly called the _______.', 'Spectral leak', 'Butterfly effect', 'Nyquist alias', 'Runge phenomenon', 'B', 'Exponential divergence of nearby trajectories in phase space is known as the butterfly effect.'),
  ],
  test2a: {
    title: 'The Rössler 3D Chaotic Attractor',
    subtitle: 'Complete the 10 blanks to simulate the Rössler ODE across three bifurcation values of parameter $c$.',
    description:
      'Otto Rössler designed a simpler 3D chaotic system with only one nonlinear term ($xz$). Complete the script to integrate $c \\in \\{4.0, 5.7, 8.5\\}$ and render 3 side-by-side 3D phase portraits.',
    equations: [
      '\\frac{dx}{dt} = -y - z',
      '\\frac{dy}{dt} = x + ay',
      '\\frac{dz}{dt} = b + z(x - c)',
    ],
    parametersNote: 'Parameters: $a = 0.2,\\; b = 0.2,\\; c = 5.7$; initial state $[0.1, 0, 0]$ over $t \\in [0, 75]$ with $6000$ points.',
    plotSpec: { kind: 'rossler3d' },
    codeTemplate: `from scipy.integrate import {{b1}}
from mpl_toolkits.mplot3d import Axes3D
import matplotlib.pyplot as plt
import numpy as np

def RosslerSystem(xyz, t, a, b, c):
    x, y, z = {{b2}}
    return [{{b3}}, {{b4}}, {{b5}}]

a, b, c = {{b6}}
t = np.linspace(0, 75, 6000)
xyz0 = {{b7}}

sol1 = odeint(RosslerSystem, xyz0, t, args=(a, b, 4.0))
sol2 = odeint(RosslerSystem, xyz0, t, args=(a, b, c))
sol3 = odeint(RosslerSystem, xyz0, t, args=(a, b, 8.5))

fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(12, 4), subplot_kw={'projection': '3d'})
for ax, sol, col in [(ax1, sol1, 'r'), (ax2, sol2, 'b'), (ax3, sol3, 'g')]:
    ax.plot({{b8}}, {{b9}}, {{b10}}, col, alpha=0.6)
    ax.set_xlabel('$x$'); ax.set_ylabel('$y$'); ax.set_zlabel('$z$')
plt.tight_layout()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'odeint', acceptedAnswers: ['odeint'], hint: 'ODE solver from scipy.integrate.' },
      { id: 'b2', label: '2', placeholder: 'xyz', acceptedAnswers: ['xyz'], hint: 'Unpack the state vector parameter.' },
      { id: 'b3', label: '3', placeholder: 'dx/dt', acceptedAnswers: ['-y-z', '-y - z'], hint: 'First Rössler equation: -y - z.' },
      { id: 'b4', label: '4', placeholder: 'dy/dt', acceptedAnswers: ['x+a*y', 'x + a * y'], hint: 'Second Rössler equation: x + a*y.' },
      { id: 'b5', label: '5', placeholder: 'dz/dt', acceptedAnswers: ['b+z*(x-c)', 'b + z * (x - c)'], hint: 'Third Rössler equation: b + z*(x - c).' },
      { id: 'b6', label: '6', placeholder: '0.2, 0.2, 5.7', acceptedAnswers: ['0.2,0.2,5.7', '0.2, 0.2, 5.7'], hint: 'Default constants a, b, c = 0.2, 0.2, 5.7.' },
      { id: 'b7', label: '7', placeholder: '[0.1, 0, 0]', acceptedAnswers: ['[0.1,0,0]', '[0.1, 0, 0]', '[0.1,0.0,0.0]'], hint: 'Initial conditions [0.1, 0, 0].' },
      { id: 'b8', label: '8', placeholder: 'x column', acceptedAnswers: ['sol[:,0]', 'sol[:, 0]'], hint: 'x-coordinate slice of `sol`.' },
      { id: 'b9', label: '9', placeholder: 'y column', acceptedAnswers: ['sol[:,1]', 'sol[:, 1]'], hint: 'y-coordinate slice of `sol`.' },
      { id: 'b10', label: '10', placeholder: 'z column', acceptedAnswers: ['sol[:,2]', 'sol[:, 2]'], hint: 'z-coordinate slice of `sol`.' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok = 'sol2' in locals() and hasattr(sol2, 'shape') and sol2.shape == (6000, 3) and np.isfinite(sol2).all()
__checks__.append({'label': 'Rössler Attractor Integration (sol2)', 'passed': bool(ok), 'points': 14 if ok else 0, 'maxPoints': 14, 'detail': 'Rössler trajectory valid.' if ok else 'Check derivatives & initial values.'})
__checks__.append({'label': '3D Subplots Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': '3D plots rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy.integrate import odeint
from mpl_toolkits.mplot3d import Axes3D
import matplotlib.pyplot as plt
import numpy as np

def RosslerSystem(xyz, t, a, b, c):
    x, y, z = xyz
    return [-y - z, x + a * y, b + z * (x - c)]

a, b, c = 0.2, 0.2, 5.7
t = np.linspace(0, 75, 6000)
xyz0 = [0.1, 0, 0]

sol1 = odeint(RosslerSystem, xyz0, t, args=(a, b, 4.0))
sol2 = odeint(RosslerSystem, xyz0, t, args=(a, b, c))
sol3 = odeint(RosslerSystem, xyz0, t, args=(a, b, 8.5))

fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(12, 4), subplot_kw={'projection': '3d'})
for ax, sol, col in [(ax1, sol1, 'r'), (ax2, sol2, 'b'), (ax3, sol3, 'g')]:
    ax.plot(sol[:, 0], sol[:, 1], sol[:, 2], col, alpha=0.6)
    ax.set_xlabel('$x$'); ax.set_ylabel('$y$'); ax.set_zlabel('$z$')
plt.tight_layout()
plt.show()`,
  },
  test2b: {
    title: 'Prime-Frequency Reciprocal Wave & FFT',
    subtitle: 'Sum sine waves at the first 6 prime frequencies with reciprocal amplitudes and verify the spectrum.',
    equation: '$$x(t) = \\sum_{i=1}^{6} \\frac{1}{p_i}\\sin(2\\pi p_i t)$$',
    parameterSpecs: [
      '• Prime frequencies $p = [2, 3, 5, 7, 11, 13]$ Hz with amplitudes $a_i = \\frac{1}{p_i}$',
      '• Sampling rate $sr = 1000$, duration $1$ s (`t = np.arange(0, 1, 1/sr)`)',
      '• Compute `X = fft(x)`, `freq = np.arange(N) / (N / sr)` and plot time signal + FFT stem (`xlim(0, 20)`)',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'Prime-Frequency Reciprocal Wave (n=6)',
      frequencies: [2, 3, 5, 7, 11, 13],
      amplitudes: [1 / 2, 1 / 3, 1 / 5, 1 / 7, 1 / 11, 1 / 13],
      sr: 1000,
      xlim: 20,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
primes = [2, 3, 5, 7, 11, 13]

x = np.zeros_like(t)
# TODO: Synthesize x(t) and compute X, freq, plus subplots
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [2, 3, 5, 7, 11, 13],
      amplitudes: [1 / 2, 1 / 3, 1 / 5, 1 / 7, 1 / 11, 1 / 13],
    }),
    hints: [
      'Loop `for p in primes: x += (1/p) * np.sin(2*np.pi*p*t)`.',
      'Compute `X = fft(x)` and `freq = np.arange(len(X)) / (len(X) / sr)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
primes = [2, 3, 5, 7, 11, 13]

x = np.zeros_like(t)
for p in primes:
    x += (1.0 / p) * np.sin(2 * np.pi * p * t)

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
    title: 'Program Tracing: Definite Integration & SymPy Product',
    formulaHintLabel: 'Definite integral & telescoping product:',
    formulaHintLatex: '$$\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad \\prod_{n=1}^{k} g(n)$$',
    cells: [
      {
        id: 'E3-t1',
        cellNumber: 1,
        code: `from sympy import *
x, n = symbols("x,n")
fx = 3*x**2 + 2*x - 1
integrate(fx, x)`,
        expectedDisplay: 'x**3 + x**2 - x',
        expectedLatex: 'x^3 + x^2 - x',
        expectedSympy: 'x**3 + x**2 - x',
        acceptedStrings: ['x**3 + x**2 - x', 'x^3 + x^2 - x', 'x**3+x**2-x'],
        explanation: 'Indefinite integral of $3x^2 + 2x - 1$ without $+C$ is $x^3 + x^2 - x$.',
      },
      {
        id: 'E3-t2',
        cellNumber: 2,
        code: `integrate(fx, (x, 0, 2))`,
        expectedDisplay: '10',
        expectedNumeric: 10,
        numericTolerance: 1e-6,
        isNumeric: true,
        acceptedStrings: ['10'],
        explanation: 'Evaluating $F(2) - F(0) = (8 + 4 - 2) - 0 = 10$.',
      },
      {
        id: 'E3-t3',
        cellNumber: 3,
        code: `g = (n+1)/(n+2)
p = Product(g, (n, 1, 4))
p`,
        expectedDisplay: 'Product((n + 1)/(n + 2), (n, 1, 4))',
        expectedLatex: '\\prod_{n=1}^{4} \\frac{n+1}{n+2}',
        acceptedStrings: [
          'Product((n + 1)/(n + 2), (n, 1, 4))',
          'Product((n+1)/(n+2),(n,1,4))',
          'product((n+1)/(n+2),(n,1,4))',
        ],
        explanation: 'Capital-P `Product` remains unevaluated symbolically until `.doit()` or `.evalf()` is called.',
      },
      {
        id: 'E3-t4',
        cellNumber: 4,
        code: `res = p.evalf()
print(round(res, 5))`,
        expectedDisplay: '0.33333',
        expectedNumeric: 0.33333,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['0.33333'],
        explanation: '$\\frac{2}{3} \\cdot \\frac{3}{4} \\cdot \\frac{4}{5} \\cdot \\frac{5}{6} = \\frac{2}{6} = \\frac{1}{3} \\approx 0.33333$.',
      },
    ],
  },
};
