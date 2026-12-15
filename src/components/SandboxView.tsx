import React, { useState } from 'react';
import { CodingLabRunResult } from '../types/exam';
import { PythonRunnerBox } from './PythonRunnerBox';

const TEMPLATES = [
  {
    id: 'lorenz',
    name: 'Lorenz 3D Attractor',
    packages: ['numpy', 'scipy', 'matplotlib'],
    code: `from scipy.integrate import odeint
from mpl_toolkits.mplot3d import Axes3D
import matplotlib.pyplot as plt
import numpy as np

def LorenzFunction(xyz, t, sigma, rho, beta):
    x, y, z = xyz
    return [sigma * (y - x), x * (rho - z) - y, x * y - beta * z]

sigma, rho, beta = 8, 28, 8/3
t = np.linspace(0, 25, 4000)
xyz0 = [1, 1, 1]
xyz1 = odeint(LorenzFunction, xyz0, t, args=(sigma, rho, beta))
xyz2 = odeint(LorenzFunction, xyz0, t, args=(sigma, rho, 0.6*beta))
xyz3 = odeint(LorenzFunction, xyz0, t, args=(2*sigma, rho, 0.6*beta))

fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(12, 3.6), subplot_kw={'projection': '3d'})
for ax, xyz, c in [(ax1, xyz1, 'r'), (ax2, xyz2, 'b'), (ax3, xyz3, 'g')]:
    ax.plot(xyz[:, 0], xyz[:, 1], xyz[:, 2], c, alpha=0.6)
    ax.set_xlabel('$x$'); ax.set_ylabel('$y$'); ax.set_zlabel('$z$')
plt.tight_layout()
plt.show()
print("Final state (xyz1):", np.round(xyz1[-1], 3))`,
  },
  {
    id: 'fib_fft',
    name: 'Fibonacci Wave + FFT',
    packages: ['numpy', 'matplotlib'],
    code: `import matplotlib.pyplot as plt
import numpy as np
from numpy.fft import fft

sr = 1000
time = np.arange(0, 1, 1/sr)
a, b = 1, 1
x = np.zeros_like(time)
freqs = []
for _ in range(7):
    freqs.append(a)
    x += (1 / a) * np.sin(2 * np.pi * a * time)
    a, b = b, a + b

print("Frequencies:", freqs)

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 5))
ax1.plot(time, x, color='black')
ax1.set_title("Fibonacci Reciprocal Harmonic Wave")
ax1.set_xlabel("Time"); ax1.set_ylabel("Amplitude")

X = fft(x)
N = len(X)
freq = np.arange(N) / (N / sr)
ax2.stem(freq, np.abs(X))
ax2.set_xlim(0, 25)
ax2.set_xlabel("freq (Hz)"); ax2.set_ylabel("FFT Amplitude |X(freq)|")
plt.tight_layout()
plt.show()`,
  },
  {
    id: 'sympy_trace',
    name: 'SymPy Integral & Sum',
    packages: ['sympy'],
    code: `from sympy import *

x, fx, n = symbols("x fx n")
fx = 4*x**3 + 3*x**2 - 3
print("Out[1]:", integrate(fx, x))
print("Out[2]:", integrate(integrate(fx, x), x))

fx2 = n / (2*n**3 + 3*n**2)
z = Sum(fx2, (n, 1, 5))
print("Out[3]:", z)
res = z.evalf()
print("Out[4]:", round(res, 5))`,
  },
  {
    id: 'linalg',
    name: 'SciPy Linear Algebra & Bessel',
    packages: ['numpy', 'scipy', 'matplotlib'],
    code: `import numpy as np
from scipy import linalg, special
import matplotlib.pyplot as plt

K = np.array([[2, -1, 0], [-1, 2, -1], [0, -1, 2]], dtype=float)
f = np.array([1.0, 0.0, 2.0])
u = linalg.solve(K, f)
vals, vecs = linalg.eig(K)
print("Displacements u:", np.round(u, 4))
print("Eigenvalues:", np.round(np.real(vals), 4))

x = np.linspace(0, 15, 200)
plt.figure(figsize=(7, 3))
for n in range(3):
    plt.plot(x, special.jn(n, x), label=f"J_{n}(x)")
plt.legend(); plt.grid(alpha=0.3); plt.title("Bessel Functions")
plt.show()`,
  },
];

export const SandboxView: React.FC = () => {
  const [selectedId, setSelectedId] = useState(TEMPLATES[0].id);
  const [code, setCode] = useState(TEMPLATES[0].code);
  const [packages, setPackages] = useState<string[]>(TEMPLATES[0].packages);
  const [result, setResult] = useState<CodingLabRunResult | undefined>(undefined);

  const loadTemplate = (tpl: (typeof TEMPLATES)[number]) => {
    setSelectedId(tpl.id);
    setCode(tpl.code);
    setPackages(tpl.packages);
    setResult(undefined);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              In-House Python Scientific Sandbox
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Runs real Python 3 with NumPy, SciPy, SymPy, and Matplotlib inside your browser via Pyodide.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => loadTemplate(tpl)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  selectedId === tpl.id
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                    : 'border border-neutral-200 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800'
                }`}
              >
                {tpl.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <PythonRunnerBox
        title="Interactive Scratchpad"
        code={code}
        onChange={setCode}
        packages={packages}
        lastResult={result}
        onResult={setResult}
      />
    </div>
  );
};
