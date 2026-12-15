import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam8: MockExam = {
  id: 'E8',
  number: 8,
  shortTitle: 'SciPy Linalg & Decay FFT',
  title: 'Mock Exam 8 — Coupled Spring Linear Algebra (`scipy.linalg`), Harmonic Decay FFT & `solve`',
  subtitle: 'Stiffness matrix equilibrium & modal eigenvalues (`LO 4.4.1`), exponentially decaying harmonics, and SymPy `solve()`.',
  focusTags: ['SciPy Linear Algebra (LO 4.4.1)', 'Exponential Decay FFT', 'SymPy solve() & Sum'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (matrix factorization & root solving)',
    'LO 4.3.1 Use Fourier transform for signal processing (exponentially damped harmonic amplitudes)',
    'LO 4.4.1 Explore linear algebra equation (`scipy.linalg.solve`, `eig`, `det`)',
    'CO 5 Manipulate mathematical expressions using SymPy solve, diff, and Sum',
  ],
  test1: [
    mcq('E8', 1, 'Linear Algebra (LO 4.4.1)', 'Which module in SciPy/NumPy provides `solve`, `eig`, `inv`, and `det` for matrix equations?', 'linspace', 'linalg', 'linmod', 'linalgebra', 'B', 'Both `numpy.linalg` and `scipy.linalg` expose standard linear algebra routines.'),
    mcq('E8', 2, 'Linear Algebra (LO 4.4.1)', 'Given symmetric stiffness matrix $K$ and force vector $f$, how do you solve $K u = f$ in SciPy?', 'linalg.solve(K, f)', 'linalg.eig(K, f)', 'linalg.dot(K, f)', 'linalg.norm(K, f)', 'A', '`scipy.linalg.solve(K, f)` solves the linear system $Ku = f$.'),
    mcq('E8', 3, 'SymPy (CO 5)', 'What does `solve(x**2 - 5*x + 6, x)` return in SymPy?', '[2, 3]', '[-2, -3]', '(x - 2)*(x - 3)', '5/6', 'A', '`sympy.solve(expr, x)` solves `expr = 0` and returns a Python list of roots `[2, 3]`.'),
    mcq('E8', 4, 'Linear Algebra (LO 4.4.1)', 'In modal vibration analysis $K v = \\lambda v$, what do the eigenvalues $\\lambda$ and eigenvectors $v$ represent?', 'Squared natural frequencies and mode shapes', 'Sampling rate and Nyquist bins', 'Initial time and step size', 'Symbolic constants', 'A', 'Eigenvalues give $\\omega^2$ (squared modal frequencies) and eigenvectors give the corresponding displacement mode shapes.'),
    mcq('E8', 5, 'Fourier Transform (LO 4.3.1)', 'A signal with harmonic amplitudes $a_k = 2^{-(k-1)}$ for $f_k = 3k\\text{ Hz}$ ($k=1..6$) will have its tallest FFT peak at _______.', '3 Hz', '6 Hz', '18 Hz', '0 Hz', 'A', 'At $k=1$, $f_1 = 3\\text{ Hz}$ has amplitude $2^0 = 1.0$, which is larger than every higher harmonic.'),
    mcq('E8', 6, 'Sparse Matrices (LO 4.4.1)', 'Large finite-element stiffness matrices with banded non-zeros near the diagonal are best stored as _______ matrices.', 'Dense', 'Sparse', 'Randomized', 'Complex', 'B', 'Sparse storage dramatically reduces memory and solve time on banded/sparse PDE/FEM matrices.'),
    mcq('E8', 7, 'Special Functions (LO 4.1.1)', 'Which function solves circularly symmetric heat conduction problems?', "Bessel's function", 'Rayleigh-Taylor function', 'Navier-Stokes', 'Logistic map', 'A', "Bessel's functions appear in circular and cylindrical symmetry."),
    mcq('E8', 8, 'SymPy (CO 5)', 'Which SymPy function is NOT part of `simplify`?', 'trigsimp', 'powsimp', 'logcombine', 'samsimp', 'D', '`samsimp` does not exist in SymPy.'),
    mcq('E8', 9, 'Differential Equations (LO 4.2.1)', 'A differential equation containing partial derivatives with respect to $x, y, z, t$ is a _______.', 'ODE', 'PDE', 'NDE', 'QDE', 'B', 'Multiple independent variables means Partial Differential Equation (PDE).'),
    mcq('E8', 10, 'SymPy (CO 5)', 'Which function translates symbolic SymPy formulas into fast NumPy numerical callables?', 'lambdify', 'betafy', 'deltafy', 'alphafy', 'A', '`lambdify` bridges symbolic SymPy and vectorized NumPy.'),
    mcq('E8', 11, 'CAS (CO 5)', 'SymPy and Sage are notable _______ in Python.', 'CAS', 'DAS', 'TAS', 'RAS', 'A', 'CAS stands for Computer Algebra System.'),
    mcq('E8', 12, 'Fluid Dynamics (LO 4.1.1)', 'The _______ equations are a system of PDEs describing fluid motion in space.', 'Navier-Stokes', 'Bessel', 'Yang-Mills', 'Rayleigh-Taylor', 'A', 'Navier-Stokes describes viscous fluid flow.'),
    mcq('E8', 13, 'Optimization (LO 4.1.1)', 'Finding the minima or maxima of a complicated function is called _______.', 'optimization', 'ordering', 'spectralization', 'integrating', 'A', 'Optimization finds extrema (minima/maxima) of functions.'),
    mcq('E8', 14, 'Chaos (LO 4.2.1)', 'Objects of similar mass interacting gravitationally in space form the chaotic _______.', 'N-body problem', 'Double pendulum', 'Harmonic oscillator', 'Logistic map', 'A', 'The N-body problem models interacting celestial masses.'),
    mcq('E8', 15, 'SymPy Types (CO 5)', 'All are numerical types in SymPy EXCEPT _______.', 'Real', 'Floating', 'Rational', 'Imaginary', 'B', '`Floating` is not a SymPy numerical type name.'),
  ],
  test2a: {
    title: 'Coupled 3-Mass Spring System (`scipy.linalg.solve` & `eig`)',
    subtitle: 'Complete the 10 blanks to assemble the $3 \\times 3$ stiffness matrix $K$, solve $Ku = f$, and extract natural mode shapes.',
    description:
      'Three equal masses connected by springs of stiffness $k=10$ obey $K u = f$. Complete the `scipy.linalg` script to compute static displacements $u$, eigenvalues/eigenvectors, and plot the static displacement vs mode 1 shape.',
    equations: [
      'K = k \\begin{pmatrix} 2 & -1 & 0 \\\\ -1 & 2 & -1 \\\\ 0 & -1 & 2 \\end{pmatrix}',
      'K u = f, \\qquad K v = \\lambda v',
    ],
    parametersNote: 'Parameters: $k = 10.0$, force vector $f = [1.0, 2.0, 3.0]$.',
    plotSpec: { kind: 'coupled_springs' },
    codeTemplate: `from scipy import {{b1}}
import matplotlib.pyplot as plt
import numpy as np

k = {{b2}}
K = k * np.array({{b3}}, dtype=float)
f = np.array({{b4}}, dtype=float)

# Solve K * u = f
u = linalg.{{b5}}(K, f)
# Compute eigenvalues and eigenvectors
vals, vecs = linalg.{{b6}}(K)
detK = linalg.{{b7}}(K)

idx = np.argmin(np.real(vals))
mode1 = np.abs(np.real(vecs[:, {{b8}}]))

masses = [1, 2, 3]
plt.figure(figsize=(7, 4))
plt.plot(masses, {{b9}}, 'ko-', label='Static u')
plt.plot(masses, {{b10}}, 'bs--', label='Mode 1 Shape')
plt.xlabel('Mass Index'); plt.ylabel('Displacement'); plt.legend()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'linalg', acceptedAnswers: ['linalg'], hint: 'Import linalg from scipy.' },
      { id: 'b2', label: '2', placeholder: '10.0', acceptedAnswers: ['10', '10.0'], hint: 'Spring constant k = 10.0.' },
      { id: 'b3', label: '3', placeholder: '[[2,-1,0],[-1,2,-1],[0,-1,2]]', acceptedAnswers: ['[[2,-1,0],[-1,2,-1],[0,-1,2]]', '[[2, -1, 0], [-1, 2, -1], [0, -1, 2]]'], hint: 'Tridiagonal stiffness matrix [[2,-1,0],[-1,2,-1],[0,-1,2]].' },
      { id: 'b4', label: '4', placeholder: '[1.0, 2.0, 3.0]', acceptedAnswers: ['[1,2,3]', '[1.0,2.0,3.0]', '[1, 2, 3]', '[1.0, 2.0, 3.0]'], hint: 'Force vector [1.0, 2.0, 3.0].' },
      { id: 'b5', label: '5', placeholder: 'solve', acceptedAnswers: ['solve'], hint: 'Linear system solver in scipy.linalg.' },
      { id: 'b6', label: '6', placeholder: 'eig', acceptedAnswers: ['eig', 'eigh'], hint: 'Eigenvalue/eigenvector solver.' },
      { id: 'b7', label: '7', placeholder: 'det', acceptedAnswers: ['det'], hint: 'Determinant function.' },
      { id: 'b8', label: '8', placeholder: 'idx', acceptedAnswers: ['idx'], hint: 'Index of the smallest eigenvalue.' },
      { id: 'b9', label: '9', placeholder: 'u', acceptedAnswers: ['u'], hint: 'Static displacement vector u.' },
      { id: 'b10', label: '10', placeholder: 'mode1', acceptedAnswers: ['mode1'], hint: 'First mode shape vector mode1.' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok_u = 'u' in locals() and len(u) == 3 and np.allclose(u, [0.25, 0.4, 0.35], atol=1e-4)
ok_d = 'detK' in locals() and abs(float(detK) - 4000.0) < 1e-2
__checks__.append({'label': 'Static Solution u & Determinant det(K)', 'passed': bool(ok_u and ok_d), 'points': 14 if (ok_u and ok_d) else 0, 'maxPoints': 14, 'detail': 'u = [0.25, 0.4, 0.35] and det(K) = 4000 verified.' if (ok_u and ok_d) else 'Check K, f, solve, det.'})
__checks__.append({'label': 'Mode Shape Plot Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': 'Plot rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy import linalg
import matplotlib.pyplot as plt
import numpy as np

k = 10.0
K = k * np.array([[2, -1, 0], [-1, 2, -1], [0, -1, 2]], dtype=float)
f = np.array([1.0, 2.0, 3.0], dtype=float)

u = linalg.solve(K, f)
vals, vecs = linalg.eig(K)
detK = linalg.det(K)

idx = np.argmin(np.real(vals))
mode1 = np.abs(np.real(vecs[:, idx]))

masses = [1, 2, 3]
plt.figure(figsize=(7, 4))
plt.plot(masses, u, 'ko-', label='Static u')
plt.plot(masses, mode1, 'bs--', label='Mode 1 Shape')
plt.xlabel('Mass Index'); plt.ylabel('Displacement'); plt.legend()
plt.show()`,
  },
  test2b: {
    title: 'Exponentially Decaying Harmonic Wave & FFT',
    subtitle: 'Sum 6 harmonics spaced by 3 Hz with geometric amplitude decay $2^{-(k-1)}$ and analyze with FFT.',
    equation: '$$x(t) = \\sum_{k=1}^{6} 2^{-(k-1)}\\sin\\!\\big(2\\pi (3k) t\\big)$$',
    parameterSpecs: [
      '• Frequencies $f_k = 3k = [3, 6, 9, 12, 15, 18]$ Hz',
      '• Amplitudes $a_k = 2^{-(k-1)} = [1, \\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{16}, \\frac{1}{32}]$',
      '• Sampling rate $sr = 1000$, `t = np.arange(0, 1, 1/sr)`',
      '• Compute `X = fft(x)`, `freq = np.arange(N) / (N / sr)` and plot time signal + FFT stem (`xlim(0, 22)`)',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'Geometric Decay Harmonics (f=3k Hz, n=6)',
      frequencies: [3, 6, 9, 12, 15, 18],
      amplitudes: [1, 1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32],
      sr: 1000,
      xlim: 22,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.zeros_like(t)

# TODO: Loop k = 1..6, synthesize x, compute X = fft(x), freq, and plot
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [3, 6, 9, 12, 15, 18],
      amplitudes: [1, 1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32],
    }),
    hints: [
      'Loop `for k in range(1, 7): x += (2**(-(k-1))) * np.sin(2*np.pi*(3*k)*t)`.',
      'Compute `X = fft(x)` and `freq = np.arange(len(X)) / (len(X) / sr)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
x = np.zeros_like(t)
for k in range(1, 7):
    x += (2.0 ** (-(k - 1))) * np.sin(2 * np.pi * (3 * k) * t)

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
    title: 'Program Tracing: Symbolic Equation Solving, Differentiation & Exponential Sum',
    formulaHintLabel: 'Quadratic roots & finite series:',
    formulaHintLatex: '$$ax^2 + bx + c = 0, \\qquad \\sum_{n=1}^{5} \\frac{1}{2^n + n}$$',
    cells: [
      {
        id: 'E8-t1',
        cellNumber: 1,
        code: `from sympy import *
x, n = symbols("x,n")
solve(x**2 - 5*x + 6, x)`,
        expectedDisplay: '[2, 3]',
        acceptedStrings: ['[2, 3]', '[2,3]', '2, 3', '2,3'],
        explanation: 'Factoring $(x - 2)(x - 3) = 0$ returns the list of roots `[2, 3]`.',
      },
      {
        id: 'E8-t2',
        cellNumber: 2,
        code: `diff(x**3 * exp(0), x)`,
        expectedDisplay: '3*x**2',
        expectedLatex: '3x^2',
        expectedSympy: '3*x**2',
        acceptedStrings: ['3*x**2', '3x^2'],
        explanation: '`exp(0)` simplifies to $1$, so $\\frac{d}{dx}(x^3) = 3x^2$.',
      },
      {
        id: 'E8-t3',
        cellNumber: 3,
        code: `fx = 1/(2**n + n)
z = Sum(fx, (n, 1, 5))
z`,
        expectedDisplay: 'Sum(1/(n + 2**n), (n, 1, 5))',
        expectedLatex: '\\sum_{n=1}^{5} \\frac{1}{2^n + n}',
        acceptedStrings: [
          'Sum(1/(n + 2**n), (n, 1, 5))',
          'Sum(1/(2**n + n), (n, 1, 5))',
          'Sum(1/(2**n+n),(n,1,5))',
          'sum(1/(2**n+n),(n,1,5))',
        ],
        explanation: 'Capital-S `Sum` remains unevaluated symbolically.',
      },
      {
        id: 'E8-t4',
        cellNumber: 4,
        code: `res = z.evalf()
print(round(res, 5))`,
        expectedDisplay: '0.66794',
        expectedNumeric: 0.66794,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['0.66794'],
        explanation: '$\\frac{1}{3} + \\frac{1}{6} + \\frac{1}{11} + \\frac{1}{20} + \\frac{1}{37} = \\frac{5437}{8140} \\approx 0.667936 \\to 0.66794$.',
      },
    ],
  },
};
