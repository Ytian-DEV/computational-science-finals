import { MockExam } from '../../types/exam';
import { makeWaveFftVerifier, mcq } from './helpers';

export const exam7: MockExam = {
  id: 'E7',
  number: 7,
  shortTitle: 'SIR Epidemic & AM Sidebands',
  title: 'Mock Exam 7 — SIR Epidemic Model, AM Carrier Sidebands & SymPy Matrices',
  subtitle: 'Compartmental SIR differential equations, amplitude modulation FFT sidebands, and SymPy `Matrix` algebra.',
  focusTags: ['SIR Epidemic ODE', 'AM Carrier + Sidebands FFT', 'SymPy Matrix & Sum'],
  syllabusOutcomes: [
    'LO 4.1.1 Investigate scientific algorithms (epidemiological & signal models)',
    'LO 4.2.1 Examine ordinary differential equation functions (SIR compartmental ODEs)',
    'LO 4.3.1 Use Fourier transform for signal processing (AM sideband detection)',
    'CO 5 Manipulate mathematical objects (SymPy Matrix, integrate, Sum)',
  ],
  test1: [
    mcq('E7', 1, 'ODEs (LO 4.2.1)', 'In the SIR epidemic model ($S\' = -\\beta S I$, $I\' = \\beta S I - \\gamma I$, $R\' = \\gamma I$), what quantity is conserved ($d(S+I+R)/dt = 0$)?', 'Only $S(t)$', 'Total population $S + I + R$', 'The ratio $\\beta / \\gamma$', 'The peak infection time', 'B', 'Summing all three derivatives yields $-\\beta SI + (\\beta SI - \\gamma I) + \\gamma I = 0$, so $S+I+R$ is constant.'),
    mcq('E7', 2, 'Fourier Transform (LO 4.3.1)', 'An AM signal $(1 + m\\cos(2\\pi f_m t))\\sin(2\\pi f_c t)$ with $f_c = 20\\text{ Hz}, f_m = 4\\text{ Hz}$ produces FFT peaks at which frequencies?', '4 Hz and 20 Hz only', '16 Hz, 20 Hz, and 24 Hz', '5 Hz and 80 Hz', '20 Hz only', 'B', 'Product-to-sum trig identities split modulation into carrier $f_c = 20$ plus lower/upper sidebands $f_c \\pm f_m = 16, 24\\text{ Hz}$.'),
    mcq('E7', 3, 'SymPy (CO 5)', 'How do you create a $2 \\times 2$ symbolic matrix in SymPy?', 'Matrix([[2, 1], [3, 4]])', 'np.array([[2, 1], [3, 4]])', 'mat(2, 2, [2, 1, 3, 4])', 'SymMatrix(2, 1, 3, 4)', 'A', '`sympy.Matrix([[...], [...]])` constructs symbolic matrices with `.det()`, `.inv()`, `.eigenvals()`, and `.trace()`.'),
    mcq('E7', 4, 'SymPy (CO 5)', 'For $M = \\begin{pmatrix} 2 & 1 \\\\ 3 & 4 \\end{pmatrix}$, what does `M.det()` return?', '5', '11', '-5', '6', 'A', '$\\det(M) = (2)(4) - (1)(3) = 8 - 3 = 5$.'),
    mcq('E7', 5, 'Linear Algebra (LO 4.4.1)', 'Which SciPy module computes determinants, inverses, and eigenvalues for numerical NumPy arrays?', 'scipy.linalg', 'scipy.special', 'scipy.fft', 'scipy.sym', 'A', '`scipy.linalg` provides `det`, `inv`, `solve`, `eig`, and matrix decompositions.'),
    mcq('E7', 6, 'Differential Equations (LO 4.2.1)', 'Which of the following classifies the SIR equations ($dS/dt, dI/dt, dR/dt$)?', 'System of nonlinear ODEs', 'System of linear PDEs', 'Single algebraic equation', 'Laplace transform', 'A', 'All derivatives are with respect to one variable $t$, and the $S\\cdot I$ term makes the ODE system nonlinear.'),
    mcq('E7', 7, 'Special Functions (LO 4.1.1)', 'Which function appears in circularly symmetric heat conduction and drumhead vibrations?', 'Bessel function', 'Heaviside step', 'Logistic map', 'Lorenz map', 'A', 'Bessel functions solve radial boundary-value problems with circular symmetry.'),
    mcq('E7', 8, 'SymPy (CO 5)', 'Which SymPy function does NOT belong to the simplification family?', 'trigsimp', 'powsimp', 'logcombine', 'samsimp', 'D', '`samsimp` is not a SymPy function.'),
    mcq('E7', 9, 'Signal Processing (LO 4.3.1)', 'What happens in the frequency spectrum when a temporal audio signal is sampled at $sr = 1000\\text{ Hz}$?', 'Frequencies up to $500\\text{ Hz}$ can be uniquely represented without aliasing', 'Only integer frequencies exist', 'The signal becomes spatial', 'All amplitudes double', 'A', 'By Nyquist-Shannon, unique reconstruction holds up to $sr/2 = 500\\text{ Hz}$.'),
    mcq('E7', 10, 'Scientific Models (LO 4.1.1)', 'The Navier-Stokes equations are a system of _______ describing fluid motion in space.', 'ODEs', 'PDEs', 'Polynomials', 'Sparse matrices', 'B', 'Velocity and pressure vary across 3D space and time, making Navier-Stokes a system of PDEs.'),
    mcq('E7', 11, 'Optimization (LO 4.1.1)', 'Finding the minimum error of a complicated cost function is an example of _______.', 'optimization', 'symbolic integration', 'spectral leakage', 'diagonalization', 'A', 'Optimization finds minima or maxima of objective functions.'),
    mcq('E7', 12, 'SymPy (CO 5)', 'Which function converts a symbolic SymPy expression into a fast numerical Python/NumPy function?', 'lambdify', 'evalf', 'integrate', 'factor', 'A', '`lambdify` compiles symbolic formulas into vectorized numerical callables.'),
    mcq('E7', 13, 'Linear Algebra (LO 4.4.1)', 'Why use sparse matrices for large finite-difference meshes?', 'They eliminate zero entries from memory and arithmetic', 'They increase dense memory allocation', 'They automatically solve nonlinear ODEs', 'They convert floats to Rationals', 'A', 'Sparse matrices store only non-zeros, drastically reducing memory and runtime.'),
    mcq('E7', 14, 'Fluid Instability (LO 4.1.1)', 'Which instability arises at the interface between two fluids of different densities?', 'Rayleigh-Taylor instability', 'N-body instability', 'Euler buckling', 'Gibbs phenomenon', 'A', 'Rayleigh-Taylor occurs between a heavy fluid above a light fluid (or accelerating into it).'),
    mcq('E7', 15, 'SymPy Types (CO 5)', 'Which SymPy expression evaluates `Sum(n/(n**2 + 2), (n, 1, 4))` to a decimal float?', '.evalf()', '.simplify()', '.factor()', '.diff()', 'A', '`.evalf()` (or `N(...)`) numerically evaluates symbolic sums and constants.'),
  ],
  test2a: {
    title: 'SIR Compartmental Epidemic ODE Model',
    subtitle: 'Complete the 10 blanks to simulate Susceptible, Infected, and Recovered curves for two transmission rates $\\beta$.',
    description:
      'The Kermack–McKendrick SIR model tracks normalized population fractions $S(t), I(t), R(t)$. Complete the `odeint` model and compare baseline transmission ($\\beta=0.35$) against social distancing ($\\beta=0.18$).',
    equations: [
      '\\frac{dS}{dt} = -\\beta S I',
      '\\frac{dI}{dt} = \\beta S I - \\gamma I',
      '\\frac{dR}{dt} = \\gamma I',
    ],
    parametersNote: 'Parameters: $\\beta = 0.35,\\; \\gamma = 0.1$; initial state $[S_0, I_0, R_0] = [0.99, 0.01, 0.0]$ over $t \\in [0, 60]$ ($600$ points).',
    plotSpec: { kind: 'sir_epidemic' },
    codeTemplate: `from scipy.integrate import {{b1}}
import matplotlib.pyplot as plt
import numpy as np

def SIRModel(y, t, beta, gamma):
    S, I, R = {{b2}}
    dS = {{b3}}
    dI = {{b4}}
    dR = {{b5}}
    return [dS, dI, dR]

beta, gamma = {{b6}}
t = np.linspace(0, 60, 600)
y0 = {{b7}}

sol = odeint({{b8}}, y0, t, args=(beta, gamma))
sol_low = odeint(SIRModel, y0, t, args=(0.18, gamma))

plt.figure(figsize=(8, 4))
plt.plot(t, {{b9}}, 'b', label='Susceptible S')
plt.plot(t, {{b10}}, 'r', label='Infected I')
plt.plot(t, sol[:, 2], 'g', label='Recovered R')
plt.plot(t, sol_low[:, 1], 'r--', label='Infected (beta=0.18)')
plt.xlabel('Days t'); plt.ylabel('Population Fraction'); plt.legend()
plt.show()`,
    blanks: [
      { id: 'b1', label: '1', placeholder: 'odeint', acceptedAnswers: ['odeint'], hint: 'Import odeint from scipy.integrate.' },
      { id: 'b2', label: '2', placeholder: 'y', acceptedAnswers: ['y'], hint: 'Unpack the state vector y.' },
      { id: 'b3', label: '3', placeholder: 'dS/dt', acceptedAnswers: ['-beta*S*I', '-beta * S * I'], hint: '-beta * S * I' },
      { id: 'b4', label: '4', placeholder: 'dI/dt', acceptedAnswers: ['beta*S*I-gamma*I', 'beta * S * I - gamma * I'], hint: 'beta * S * I - gamma * I' },
      { id: 'b5', label: '5', placeholder: 'dR/dt', acceptedAnswers: ['gamma*I', 'gamma * I'], hint: 'gamma * I' },
      { id: 'b6', label: '6', placeholder: '0.35, 0.1', acceptedAnswers: ['0.35,0.1', '0.35, 0.1'], hint: 'beta, gamma = 0.35, 0.1' },
      { id: 'b7', label: '7', placeholder: '[0.99, 0.01, 0.0]', acceptedAnswers: ['[0.99,0.01,0]', '[0.99,0.01,0.0]', '[0.99, 0.01, 0]', '[0.99, 0.01, 0.0]'], hint: 'Initial [S0, I0, R0] = [0.99, 0.01, 0.0].' },
      { id: 'b8', label: '8', placeholder: 'SIRModel', acceptedAnswers: ['SIRModel'], hint: 'ODE derivative function name.' },
      { id: 'b9', label: '9', placeholder: 'sol[:, 0]', acceptedAnswers: ['sol[:,0]', 'sol[:, 0]'], hint: 'Susceptible column of sol.' },
      { id: 'b10', label: '10', placeholder: 'sol[:, 1]', acceptedAnswers: ['sol[:,1]', 'sol[:, 1]'], hint: 'Infected column of sol.' },
    ],
    packages: ['numpy', 'scipy', 'matplotlib'],
    verifyCode: `
import numpy as np
ok = 'sol' in locals() and sol.shape == (600, 3) and abs(float(np.sum(sol[-1])) - 1.0) < 1e-4
__checks__.append({'label': 'SIR Conservation S+I+R = 1.0', 'passed': bool(ok), 'points': 14 if ok else 0, 'maxPoints': 14, 'detail': 'S+I+R conserved at 1.0.' if ok else 'Check SIR derivatives.'})
__checks__.append({'label': 'Epidemic Curve Plot Rendered', 'passed': __num_plots__ >= 1, 'points': 6 if __num_plots__ >= 1 else 0, 'maxPoints': 6, 'detail': 'Plot rendered.' if __num_plots__ >= 1 else 'Missing plot.'})
`,
    solutionCode: `from scipy.integrate import odeint
import matplotlib.pyplot as plt
import numpy as np

def SIRModel(y, t, beta, gamma):
    S, I, R = y
    return [-beta * S * I, beta * S * I - gamma * I, gamma * I]

beta, gamma = 0.35, 0.1
t = np.linspace(0, 60, 600)
y0 = [0.99, 0.01, 0.0]

sol = odeint(SIRModel, y0, t, args=(beta, gamma))
sol_low = odeint(SIRModel, y0, t, args=(0.18, gamma))

plt.figure(figsize=(8, 4))
plt.plot(t, sol[:, 0], 'b', label='Susceptible S')
plt.plot(t, sol[:, 1], 'r', label='Infected I')
plt.plot(t, sol[:, 2], 'g', label='Recovered R')
plt.plot(t, sol_low[:, 1], 'r--', label='Infected (beta=0.18)')
plt.xlabel('Days t'); plt.ylabel('Population Fraction'); plt.legend()
plt.show()`,
  },
  test2b: {
    title: 'Amplitude Modulated (AM) Carrier & Sideband FFT',
    subtitle: 'Synthesize an AM wave and reveal the carrier ($20\\text{ Hz}$) and sidebands ($16\\text{ Hz}, 24\\text{ Hz}$) via FFT.',
    equation: '$$x(t) = \\big(1 + m\\cos(2\\pi f_m t)\\big)\\sin(2\\pi f_c t)$$',
    parameterSpecs: [
      '• Carrier frequency $f_c = 20\\text{ Hz}$, modulating frequency $f_m = 4\\text{ Hz}$, modulation index $m = 0.8$',
      '• Sampling rate $sr = 1000$, `t = np.arange(0, 1, 1/sr)`',
      '• Compute `X = fft(x)`, `freq = np.arange(N) / (N / sr)` and plot time wave + FFT stem (`xlim(0, 35)`)',
    ],
    expectedVariables: 't (or time), x, X = fft(x), freq',
    plotSpec: {
      kind: 'wave_fft',
      title: 'AM Signal (fc=20 Hz, fm=4 Hz, m=0.8)',
      frequencies: [],
      amplitudes: [],
      amModulated: { fc: 20, fm: 4, m: 0.8 },
      sr: 1000,
      xlim: 35,
    },
    starterCode: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
fc, fm, m = 20, 4, 0.8

# TODO: Construct AM signal x, compute X = fft(x), freq, and plot time & FFT stem
`,
    packages: ['numpy', 'matplotlib'],
    verifyCode: makeWaveFftVerifier({
      sr: 1000,
      frequencies: [],
      amplitudes: [],
      amModulated: { fc: 20, fm: 4, m: 0.8 },
    }),
    hints: [
      'Compute `x = (1 + m * np.cos(2 * np.pi * fm * t)) * np.sin(2 * np.pi * fc * t)`.',
      'Compute `X = fft(x)` and `freq = np.arange(len(X)) / (len(X) / sr)`.',
    ],
    referenceSolution: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
t = np.arange(0, 1, 1/sr)
fc, fm, m = 20, 4, 0.8

x = (1 + m * np.cos(2 * np.pi * fm * t)) * np.sin(2 * np.pi * fc * t)
X = fft(x)
N = len(X)
freq = np.arange(N) / (N / sr)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(t, x, 'k')
ax1.set_xlabel('Time (s)'); ax1.set_ylabel('Amplitude')
ax2.stem(freq, np.abs(X))
ax2.set_xlim(0, 35)
ax2.set_xlabel('freq (Hz)'); ax2.set_ylabel('|X(freq)|')
plt.tight_layout()
plt.show()`,
  },
  test3: {
    title: 'Program Tracing: SymPy Matrix Determinant, Integration & Sum',
    formulaHintLabel: '$2\\times 2$ determinant and symbolic summation:',
    formulaHintLatex: '$$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc, \\qquad \\sum_{n=1}^{4} \\frac{n}{n^2 + 2}$$',
    cells: [
      {
        id: 'E7-t1',
        cellNumber: 1,
        code: `from sympy import *
x, n = symbols("x,n")
M = Matrix([[2, 1], [3, 4]])
M.det()`,
        expectedDisplay: '5',
        expectedNumeric: 5,
        numericTolerance: 1e-6,
        isNumeric: true,
        acceptedStrings: ['5'],
        explanation: '$\\det(M) = 2(4) - 1(3) = 5$.',
      },
      {
        id: 'E7-t2',
        cellNumber: 2,
        code: `integrate(3*x**2 + 6*x + 2, x)`,
        expectedDisplay: 'x**3 + 3*x**2 + 2*x',
        expectedLatex: 'x^3 + 3x^2 + 2x',
        expectedSympy: 'x**3 + 3*x**2 + 2*x',
        acceptedStrings: ['x**3 + 3*x**2 + 2*x', 'x^3 + 3x^2 + 2x', 'x**3+3*x**2+2*x'],
        explanation: 'Power rule gives $x^3 + 3x^2 + 2x$ (no $+C$).',
      },
      {
        id: 'E7-t3',
        cellNumber: 3,
        code: `fx = n/(n**2 + 2)
z = Sum(fx, (n, 1, 4))
z`,
        expectedDisplay: 'Sum(n/(n**2 + 2), (n, 1, 4))',
        expectedLatex: '\\sum_{n=1}^{4} \\frac{n}{n^2 + 2}',
        acceptedStrings: [
          'Sum(n/(n**2 + 2), (n, 1, 4))',
          'Sum(n/(n**2+2),(n,1,4))',
          'sum(n/(n**2+2),(n,1,4))',
        ],
        explanation: 'Capital-S `Sum` stays unevaluated symbolically.',
      },
      {
        id: 'E7-t4',
        cellNumber: 4,
        code: `res = z.evalf()
print(round(res, 5))`,
        expectedDisplay: '1.16162',
        expectedNumeric: 1.16162,
        numericTolerance: 0.00002,
        isNumeric: true,
        acceptedStrings: ['1.16162'],
        explanation: '$\\frac{1}{3} + \\frac{2}{6} + \\frac{3}{11} + \\frac{4}{18} = \\frac{115}{99} \\approx 1.161616... \\to 1.16162$.',
      },
    ],
  },
};
