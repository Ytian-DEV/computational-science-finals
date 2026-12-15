export interface CheatsheetCard {
  id: string;
  module: string;
  title: string;
  summary: string;
  points: string[];
  code?: string;
}

export const CHEATSHEET_CARDS: CheatsheetCard[] = [
  {
    id: 'cs-1',
    module: 'Module 4 • Lesson 4.1',
    title: 'Special Functions (`scipy.special`)',
    summary: 'Bessel, Gamma, Error, and orthogonal functions used in wave propagation, heat conduction with circular symmetry, and physics.',
    points: [
      'Bessel functions of the first kind $J_n(x)$ appear in heat conduction and vibrations with circular/cylindrical symmetry.',
      '`scipy.special.jn(n, x)` or `scipy.special.jv(v, x)` evaluates $J_n(x)$; `scipy.special.jn_zeros(n, nt)` finds the first `nt` zeros.',
      '`scipy.special.gamma(z)` extends factorial: $\\Gamma(n) = (n-1)!$ for positive integers.',
      '`scipy.special.erf(x)` computes the Gauss error function $\\frac{2}{\\sqrt{\\pi}}\\int_0^x e^{-t^2} dt$.',
    ],
    code: `from scipy import special
import numpy as np
x = np.linspace(0, 15, 200)
j0 = special.jn(0, x)
zeros = special.jn_zeros(0, 3)`,
  },
  {
    id: 'cs-2',
    module: 'Module 4 • Lesson 4.2',
    title: 'Ordinary Differential Equations (`scipy.integrate.odeint`)',
    summary: 'Integrating first-order ODE systems (Lorenz, Rössler, Lotka-Volterra, Van der Pol, SIR, Duffing, Pendulum).',
    points: [
      'Signature: `odeint(func, y0, t, args=(...))` — note `func(y, t, *args)` takes state `y` FIRST and time `t` SECOND!',
      'Higher-order ODEs like $x\'\' + c x\' + k x = 0$ must be rewritten as a 2D first-order system: `dx/dt = v`, `dv/dt = -c*v - k*x`.',
      'Returns shape `(len(t), len(y0))`: slice columns with `sol[:, 0]`, `sol[:, 1]`, `sol[:, 2]`.',
      'For 3D attractors in Matplotlib: `plt.subplots(1, 3, subplot_kw={\'projection\': \'3d\'})` and `ax.plot(xyz[:,0], xyz[:,1], xyz[:,2])`.',
    ],
    code: `from scipy.integrate import odeint
def lorenz(xyz, t, sigma, rho, beta):
    x, y, z = xyz
    return [sigma*(y - x), x*(rho - z) - y, x*y - beta*z]
sol = odeint(lorenz, [1, 1, 1], t, args=(8, 28, 8/3))`,
  },
  {
    id: 'cs-3',
    module: 'Module 4 • Lesson 4.3',
    title: 'Fourier Transformation (`fft` / `ifft`)',
    summary: 'Decomposing temporal signals into frequency-domain spectral components.',
    points: [
      'Given sampling rate $sr$ and duration $1\\text{ s}$: `t = np.arange(0, 1, 1/sr)` (or `np.linspace(0, 1, sr, endpoint=False)`).',
      'Compute DFT via `X = fft(x)`, length `N = len(X)`, bins `n = np.arange(N)`, period `T = N / sr`, frequencies `freq = n / T`.',
      'Time-domain signal amplitude for a sinusoid $A\\sin(2\\pi f t)$ has raw FFT peak $|X(f)| \\approx A \\cdot N / 2$.',
      'Plot frequency spectrum with `plt.stem(freq, np.abs(X))` and restrict positive view with `plt.xlim(0, 25)` or `N//2`.',
    ],
    code: `from numpy.fft import fft, ifft
X = fft(x)
N = len(X)
T = N / sr
freq = np.arange(N) / T
plt.stem(freq, np.abs(X))`,
  },
  {
    id: 'cs-4',
    module: 'Module 4 • Lesson 4.4',
    title: 'Linear Algebra (`scipy.linalg` & `numpy.linalg`)',
    summary: 'Solving $Ax = b$, matrix decompositions, determinants, and eigenvalue problems.',
    points: [
      '`scipy.linalg.solve(A, b)` solves $Ax = b$ directly (faster & more stable than `inv(A) @ b`).',
      '`scipy.linalg.eig(A)` returns `(eigenvalues, eigenvectors)` for mode shapes and stability analysis.',
      '`scipy.linalg.det(A)` and `scipy.linalg.inv(A)` compute determinant and inverse.',
      'Large systems with mostly zero entries use **sparse** matrices (`scipy.sparse`) to save memory and runtime.',
    ],
    code: `from scipy import linalg
import numpy as np
K = np.array([[2, -1, 0], [-1, 2, -1], [0, -1, 2]], dtype=float)
u = linalg.solve(K, np.array([1, 0, 1]))
vals, vecs = linalg.eig(K)`,
  },
  {
    id: 'cs-5',
    module: 'CO 5 • Symbolic Computation',
    title: 'SymPy Symbolic Math & Exam Tracing Traps',
    summary: 'Exact symbolic algebra, calculus, unevaluated sums, and numerical evaluation (`evalf`).',
    points: [
      '**Trap 1 (`integrate` omits $+C$):** `integrate(4*x**3 + 3*x**2 - 3)` returns `x**4 + x**3 - 3*x` (no `+ C`!).',
      '**Trap 2 (`Sum` is unevaluated):** `z = Sum(fx, (n, 1, 5))` stays symbolic `Sum(...)`, NOT a comma-separated list of terms!',
      '**Trap 3 (`evalf()` sums it):** `z.evalf()` collapses `Sum` into a single float; `round(res, 5)` rounds that single scalar.',
      '**Trap 4 (Simplification family):** `trigsimp`, `powsimp`, `logcombine`, `expand`, `factor`, `apart` exist in SymPy (`samsimp` does NOT).',
      '**Trap 5 (`lambdify`):** `lambdify(x, expr, "numpy")` converts a SymPy expression into a fast numerical function.',
    ],
    code: `from sympy import *
x, n = symbols("x n")
fx = n / (2*n**3 + 3*n**2)
z = Sum(fx, (n, 1, 5))   # stays Sum(...)
print(round(z.evalf(), 5))  # 0.34658`,
  },
  {
    id: 'cs-6',
    module: 'Exam Theory • Classical Physics & Math Models',
    title: 'Named Equations & Phenomena Tested in Test I MCQ',
    summary: 'High-yield definitions directly from the 2025 CSci 143 Lecture Final Exam.',
    points: [
      '**CAS (Computer Algebra Systems):** SymPy and Sage are the two notable CAS in Python.',
      '**Navier-Stokes equations:** System of PDEs describing the motion of a fluid in space.',
      '**Rayleigh-Taylor instability:** Instability of an interface between two fluids of different density.',
      '**Bessel’s function:** Appears in heat conduction and wave propagation with circular symmetry.',
      '**N-body problem:** Chaotic dynamical system arising from objects with similar masses interacting in space.',
      '**Quantum gravity:** Elusive theory that would reconcile general relativity and quantum mechanics.',
      '**PDE vs ODE:** Differential equation with two or more independent variables is a PDE; optimization finds minima/maxima.',
    ],
  },
];
