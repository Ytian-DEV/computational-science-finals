export const PYTHON_HARNESS_PRELUDE = `
import time as _t_mod
import traceback as _tb_mod
import numpy as _np_h

def _fmt_val(v, ndigits=4):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, (int, _np_h.integer)):
        return str(int(v))
    if isinstance(v, (float, _np_h.floating)):
        if _np_h.isnan(v):
            return "NaN"
        if _np_h.isinf(v):
            return "inf" if v > 0 else "-inf"
        if abs(v) > 0 and abs(v) < 1e-4:
            return f"{float(v):.3e}"
        return f"{float(v):.{ndigits}f}"
    if isinstance(v, (list, tuple)):
        return "[" + ", ".join(_fmt_val(x, ndigits) for x in v) + "]"
    if isinstance(v, dict):
        parts = [f"{k}: {_fmt_val(val, ndigits)}" for k, val in v.items()]
        return "{ " + ", ".join(parts) + " }"
    return str(v)

def _record(cid, name, category, input_summary, expected_str, actual_str, passed, detail="", error="", duration_ms=0):
    __test_results__.append({
        "id": str(cid),
        "name": str(name),
        "category": str(category),
        "passed": bool(passed),
        "inputSummary": str(input_summary),
        "expected": str(expected_str),
        "actual": str(actual_str),
        "detail": str(detail),
        "error": str(error),
        "durationMs": round(float(duration_ms), 2),
    })

def _run_case(cid, name, category, input_summary, fn_name, test_fn):
    fn = __user_ns__.get(fn_name)
    if not __runtime_ok__ and fn is None:
        _record(
            cid, name, category, input_summary,
            f"Function \`{fn_name}\` executes cleanly",
            f"Script error before defining \`{fn_name}\`: {__runtime_err__}",
            False,
            "Fix the syntax or runtime error in your code first.",
            __runtime_err__,
            0,
        )
        return
    if not callable(fn):
        _record(
            cid, name, category, input_summary,
            f"Callable function named \`{fn_name}\`",
            "Not defined" if fn is None else f"Found {type(fn).__name__} instead of function",
            False,
            f"Make sure your solution defines \`def {fn_name}(...):\`, keeping the exact function name.",
            "",
            0,
        )
        return
    t0 = _t_mod.perf_counter()
    try:
        expected_str, actual_str, passed, detail = test_fn(fn)
        dt_ms = (_t_mod.perf_counter() - t0) * 1000.0
        _record(cid, name, category, input_summary, expected_str, actual_str, passed, detail, "", dt_ms)
    except Exception as exc:
        dt_ms = (_t_mod.perf_counter() - t0) * 1000.0
        _record(
            cid, name, category, input_summary,
            "No runtime exception; return expected dict",
            f"Exception ({type(exc).__name__}): {exc}",
            False,
            "Your function raised an exception on this test case.",
            _tb_mod.format_exc(),
            dt_ms,
        )
    finally:
        try:
            import matplotlib.pyplot as _plt_h
            _plt_h.close('all')
        except Exception:
            pass
`;
