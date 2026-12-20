/* eslint-disable no-undef */
/* Classic Web Worker hosting Pyodide for in-browser Python execution & verification */

const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
importScripts(PYODIDE_BASE + 'pyodide.js');

let pyodide = null;
let initPromise = null;
const loadedPackages = new Set();

async function ensurePyodide(packages = []) {
  if (!pyodide) {
    if (!initPromise) {
      self.postMessage({ type: 'status', status: 'loading', detail: 'Loading Pyodide WebAssembly runtime...' });
      initPromise = loadPyodide({ indexURL: PYODIDE_BASE });
    }
    pyodide = await initPromise;
  }

  const needed = packages.filter((pkg) => pkg && !loadedPackages.has(pkg));
  if (needed.length > 0) {
    self.postMessage({
      type: 'status',
      status: 'loading',
      detail: `Loading scientific packages (${needed.join(', ')})...`,
    });
    await pyodide.loadPackage(needed);
    needed.forEach((p) => loadedPackages.add(p));
  }
  self.postMessage({ type: 'status', status: 'ready', detail: 'Python runtime ready' });
  return pyodide;
}

const PRELUDE_CODE = `
import sys, io, base64, json, traceback

def __capture_plots__():
    images = []
    try:
        import matplotlib.pyplot as plt
        for num in plt.get_fignums():
            fig = plt.figure(num)
            buf = io.BytesIO()
            fig.savefig(buf, format='png', dpi=125, bbox_inches='tight', facecolor='white')
            buf.seek(0)
            images.append(base64.b64encode(buf.read()).decode('ascii'))
        plt.close('all')
    except Exception:
        pass
    return images
`;

self.onmessage = async (event) => {
  const {
    id,
    action,
    code,
    packages = [],
    verifyCode = '',
    userInput = '',
    expectedSympy = '',
    datasetSetupCode = '',
    testHarnessCode = '',
  } = event.data;

  try {
    const reqPackages = new Set(packages);
    const combinedSrc = `${code || ''}\n${datasetSetupCode || ''}\n${testHarnessCode || ''}`;
    if (action === 'verify_sympy') {
      reqPackages.add('sympy');
    }
    if (combinedSrc.includes('matplotlib')) reqPackages.add('matplotlib');
    if (combinedSrc.includes('scipy')) reqPackages.add('scipy');
    if (combinedSrc.includes('sympy')) reqPackages.add('sympy');
    if (combinedSrc.includes('numpy')) reqPackages.add('numpy');

    const py = await ensurePyodide(Array.from(reqPackages));

    if (action === 'warmup') {
      self.postMessage({ id, ok: true });
      return;
    }

    if (action === 'verify_sympy') {
      py.globals.set('__user_raw__', userInput || '');
      py.globals.set('__expected_raw__', expectedSympy || '');
      const resultJson = await py.runPythonAsync(`
import json
from sympy import simplify, sympify, Symbol, Eq
from sympy.parsing.sympy_parser import (
    parse_expr,
    standard_transformations,
    implicit_multiplication_application,
    convert_xor,
)

def _check_sympy(raw_u, raw_e):
    try:
        u_clean = raw_u.strip().replace('^', '**')
        if not u_clean:
            return {'equivalent': False, 'error': 'Empty input'}
        trans = standard_transformations + (implicit_multiplication_application, convert_xor)
        local_dict = {
            'x': Symbol('x'),
            'n': Symbol('n'),
            'y': Symbol('y'),
            't': Symbol('t'),
        }
        e_expr = sympify(raw_e, locals=local_dict)
        try:
            u_expr = sympify(u_clean, locals=local_dict)
        except Exception:
            u_expr = parse_expr(u_clean, local_dict=local_dict, transformations=trans)
        if u_expr == e_expr:
            return {'equivalent': True}
        diff = simplify(u_expr - e_expr)
        if diff == 0:
            return {'equivalent': True}
        # Allow missing + C or constant offset? No, exact anti-derivative without C per SymPy
        return {'equivalent': False}
    except Exception as ex:
        return {'equivalent': False, 'error': str(ex)}

json.dumps(_check_sympy(__user_raw__, __expected_raw__))
      `);
      self.postMessage({ id, ok: true, result: JSON.parse(resultJson) });
      return;
    }

    if (action === 'run') {
      await py.runPythonAsync(PRELUDE_CODE);

      // Configure matplotlib non-interactive backend if matplotlib is loaded
      if (reqPackages.has('matplotlib')) {
        await py.runPythonAsync(`
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
plt.close('all')
plt.show = lambda *args, **kwargs: None
        `);
      }

      py.globals.set('__user_code__', code || '');
      py.globals.set('__verify_code__', verifyCode || '');

      const payloadJson = await py.runPythonAsync(`
import sys, io, json, traceback

__stdout_buf__ = io.StringIO()
__stderr_buf__ = io.StringIO()
__old_stdout__, __old_stderr__ = sys.stdout, sys.stderr
sys.stdout, sys.stderr = __stdout_buf__, __stderr_buf__

__exec_ns__ = {}
__checks__ = []
__runtime_ok__ = True

try:
    exec(__user_code__, __exec_ns__)
except Exception:
    __runtime_ok__ = False
    traceback.print_exc(file=__stderr_buf__)
finally:
    sys.stdout, sys.stderr = __old_stdout__, __old_stderr__

__plots__ = __capture_plots__()

if __verify_code__.strip():
    try:
        __v_ns__ = dict(__exec_ns__)
        __v_ns__['__checks__'] = []
        __v_ns__['__runtime_ok__'] = __runtime_ok__
        __v_ns__['__num_plots__'] = len(__plots__)
        exec(__verify_code__, __v_ns__)
        __checks__ = __v_ns__.get('__checks__', [])
    except Exception as vex:
        __checks__ = [{
            'label': 'Verification harness error',
            'passed': False,
            'points': 0,
            'maxPoints': 30,
            'detail': str(vex)
        }]

json.dumps({
    'stdout': __stdout_buf__.getvalue(),
    'stderr': __stderr_buf__.getvalue(),
    'plots': __plots__,
    'checks': __checks__,
    'runtimeOk': __runtime_ok__
})
      `);

      self.postMessage({ id, ok: true, result: JSON.parse(payloadJson) });
      return;
    }

    if (action === 'run_lab_tests') {
      await py.runPythonAsync(PRELUDE_CODE);

      if (reqPackages.has('matplotlib')) {
        await py.runPythonAsync(`
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
plt.close('all')
plt.show = lambda *args, **kwargs: None
        `);
      }

      py.globals.set('__dataset_setup__', datasetSetupCode || '');
      py.globals.set('__user_code__', code || '');
      py.globals.set('__test_harness__', testHarnessCode || '');

      const payloadJson = await py.runPythonAsync(`
import sys, io, json, traceback

# 1. Materialize virtual dataset file in current working directory (isolated namespace)
__ds_ns__ = {}
if __dataset_setup__.strip():
    try:
        exec(__dataset_setup__, __ds_ns__)
    except Exception as _dsex:
        pass

# 2. Execute user script & capture stdout/stderr and Matplotlib figures
__stdout_buf__ = io.StringIO()
__stderr_buf__ = io.StringIO()
__old_stdout__, __old_stderr__ = sys.stdout, sys.stderr
sys.stdout, sys.stderr = __stdout_buf__, __stderr_buf__

__exec_ns__ = {'__name__': '__main__'}
__runtime_ok__ = True
__runtime_err__ = ''

try:
    exec(__user_code__, __exec_ns__)
except Exception as _ex:
    __runtime_ok__ = False
    __runtime_err__ = f"{type(_ex).__name__}: {_ex}"
    traceback.print_exc(file=__stderr_buf__)
finally:
    sys.stdout, sys.stderr = __old_stdout__, __old_stderr__

__plots__ = __capture_plots__()

# Ensure no stale figures leak into test harness calls
try:
    import matplotlib.pyplot as _plt_clean
    _plt_clean.close('all')
except Exception:
    pass

# 3. Execute automated test harness against user namespace
__test_results__ = []
if __test_harness__.strip():
    try:
        __harness_ns__ = {
            '__user_ns__': __exec_ns__,
            '__runtime_ok__': __runtime_ok__,
            '__runtime_err__': __runtime_err__,
            '__test_results__': [],
        }
        exec(__test_harness__, __harness_ns__)
        __test_results__ = __harness_ns__.get('__test_results__', [])
    except Exception as _hex:
        __test_results__ = [{
            'id': 'harness_err',
            'name': 'Test Harness Execution Error',
            'category': 'edge',
            'passed': False,
            'inputSummary': 'Harness initialization',
            'expected': 'Valid test harness execution',
            'actual': f'Exception ({type(_hex).__name__}): {_hex}',
            'detail': 'An unexpected error occurred while running the test suite.',
            'error': traceback.format_exc(),
            'durationMs': 0,
        }]

json.dumps({
    'stdout': __stdout_buf__.getvalue(),
    'stderr': __stderr_buf__.getvalue(),
    'plots': __plots__,
    'tests': __test_results__,
    'runtimeOk': __runtime_ok__,
})
      `);

      self.postMessage({ id, ok: true, result: JSON.parse(payloadJson) });
      return;
    }

    self.postMessage({ id, ok: false, error: `Unknown action: ${action}` });
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  }
};
