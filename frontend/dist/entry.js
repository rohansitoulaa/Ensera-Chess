var Ip = Object.defineProperty;
var Lp = (e, t, n) => t in e ? Ip(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var re = (e, t, n) => Lp(e, typeof t != "symbol" ? t + "" : t, n);
function jp(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Pf = { exports: {} }, ns = {}, Nf = { exports: {} }, X = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lo = Symbol.for("react.element"), Rp = Symbol.for("react.portal"), Mp = Symbol.for("react.fragment"), bp = Symbol.for("react.strict_mode"), Ap = Symbol.for("react.profiler"), Fp = Symbol.for("react.provider"), zp = Symbol.for("react.context"), $p = Symbol.for("react.forward_ref"), Up = Symbol.for("react.suspense"), Bp = Symbol.for("react.memo"), Hp = Symbol.for("react.lazy"), $u = Symbol.iterator;
function Wp(e) {
  return e === null || typeof e != "object" ? null : (e = $u && e[$u] || e["@@iterator"], typeof e == "function" ? e : null);
}
var If = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Lf = Object.assign, jf = {};
function Or(e, t, n) {
  this.props = e, this.context = t, this.refs = jf, this.updater = n || If;
}
Or.prototype.isReactComponent = {};
Or.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Or.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Rf() {
}
Rf.prototype = Or.prototype;
function Ia(e, t, n) {
  this.props = e, this.context = t, this.refs = jf, this.updater = n || If;
}
var La = Ia.prototype = new Rf();
La.constructor = Ia;
Lf(La, Or.prototype);
La.isPureReactComponent = !0;
var Uu = Array.isArray, Mf = Object.prototype.hasOwnProperty, ja = { current: null }, bf = { key: !0, ref: !0, __self: !0, __source: !0 };
function Af(e, t, n) {
  var r, o = {}, i = null, s = null;
  if (t != null) for (r in t.ref !== void 0 && (s = t.ref), t.key !== void 0 && (i = "" + t.key), t) Mf.call(t, r) && !bf.hasOwnProperty(r) && (o[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) o.children = n;
  else if (1 < l) {
    for (var a = Array(l), u = 0; u < l; u++) a[u] = arguments[u + 2];
    o.children = a;
  }
  if (e && e.defaultProps) for (r in l = e.defaultProps, l) o[r] === void 0 && (o[r] = l[r]);
  return { $$typeof: Lo, type: e, key: i, ref: s, props: o, _owner: ja.current };
}
function Vp(e, t) {
  return { $$typeof: Lo, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Ra(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Lo;
}
function Kp(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Bu = /\/+/g;
function Us(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Kp("" + e.key) : t.toString(36);
}
function ci(e, t, n, r, o) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var s = !1;
  if (e === null) s = !0;
  else switch (i) {
    case "string":
    case "number":
      s = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case Lo:
        case Rp:
          s = !0;
      }
  }
  if (s) return s = e, o = o(s), e = r === "" ? "." + Us(s, 0) : r, Uu(o) ? (n = "", e != null && (n = e.replace(Bu, "$&/") + "/"), ci(o, t, n, "", function(u) {
    return u;
  })) : o != null && (Ra(o) && (o = Vp(o, n + (!o.key || s && s.key === o.key ? "" : ("" + o.key).replace(Bu, "$&/") + "/") + e)), t.push(o)), 1;
  if (s = 0, r = r === "" ? "." : r + ":", Uu(e)) for (var l = 0; l < e.length; l++) {
    i = e[l];
    var a = r + Us(i, l);
    s += ci(i, t, n, a, o);
  }
  else if (a = Wp(e), typeof a == "function") for (e = a.call(e), l = 0; !(i = e.next()).done; ) i = i.value, a = r + Us(i, l++), s += ci(i, t, n, a, o);
  else if (i === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return s;
}
function Uo(e, t, n) {
  if (e == null) return e;
  var r = [], o = 0;
  return ci(e, r, "", "", function(i) {
    return t.call(n, i, o++);
  }), r;
}
function Qp(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var He = { current: null }, fi = { transition: null }, qp = { ReactCurrentDispatcher: He, ReactCurrentBatchConfig: fi, ReactCurrentOwner: ja };
function Ff() {
  throw Error("act(...) is not supported in production builds of React.");
}
X.Children = { map: Uo, forEach: function(e, t, n) {
  Uo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Uo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Uo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Ra(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
X.Component = Or;
X.Fragment = Mp;
X.Profiler = Ap;
X.PureComponent = Ia;
X.StrictMode = bp;
X.Suspense = Up;
X.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = qp;
X.act = Ff;
X.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Lf({}, e.props), o = e.key, i = e.ref, s = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (i = t.ref, s = ja.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
    for (a in t) Mf.call(t, a) && !bf.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var u = 0; u < a; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: Lo, type: e.type, key: o, ref: i, props: r, _owner: s };
};
X.createContext = function(e) {
  return e = { $$typeof: zp, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Fp, _context: e }, e.Consumer = e;
};
X.createElement = Af;
X.createFactory = function(e) {
  var t = Af.bind(null, e);
  return t.type = e, t;
};
X.createRef = function() {
  return { current: null };
};
X.forwardRef = function(e) {
  return { $$typeof: $p, render: e };
};
X.isValidElement = Ra;
X.lazy = function(e) {
  return { $$typeof: Hp, _payload: { _status: -1, _result: e }, _init: Qp };
};
X.memo = function(e, t) {
  return { $$typeof: Bp, type: e, compare: t === void 0 ? null : t };
};
X.startTransition = function(e) {
  var t = fi.transition;
  fi.transition = {};
  try {
    e();
  } finally {
    fi.transition = t;
  }
};
X.unstable_act = Ff;
X.useCallback = function(e, t) {
  return He.current.useCallback(e, t);
};
X.useContext = function(e) {
  return He.current.useContext(e);
};
X.useDebugValue = function() {
};
X.useDeferredValue = function(e) {
  return He.current.useDeferredValue(e);
};
X.useEffect = function(e, t) {
  return He.current.useEffect(e, t);
};
X.useId = function() {
  return He.current.useId();
};
X.useImperativeHandle = function(e, t, n) {
  return He.current.useImperativeHandle(e, t, n);
};
X.useInsertionEffect = function(e, t) {
  return He.current.useInsertionEffect(e, t);
};
X.useLayoutEffect = function(e, t) {
  return He.current.useLayoutEffect(e, t);
};
X.useMemo = function(e, t) {
  return He.current.useMemo(e, t);
};
X.useReducer = function(e, t, n) {
  return He.current.useReducer(e, t, n);
};
X.useRef = function(e) {
  return He.current.useRef(e);
};
X.useState = function(e) {
  return He.current.useState(e);
};
X.useSyncExternalStore = function(e, t, n) {
  return He.current.useSyncExternalStore(e, t, n);
};
X.useTransition = function() {
  return He.current.useTransition();
};
X.version = "18.3.1";
Nf.exports = X;
var _ = Nf.exports;
const kt = /* @__PURE__ */ jp(_);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gp = _, Yp = Symbol.for("react.element"), Xp = Symbol.for("react.fragment"), Jp = Object.prototype.hasOwnProperty, Zp = Gp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, eg = { key: !0, ref: !0, __self: !0, __source: !0 };
function zf(e, t, n) {
  var r, o = {}, i = null, s = null;
  n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (s = t.ref);
  for (r in t) Jp.call(t, r) && !eg.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) o[r] === void 0 && (o[r] = t[r]);
  return { $$typeof: Yp, type: e, key: i, ref: s, props: o, _owner: Zp.current };
}
ns.Fragment = Xp;
ns.jsx = zf;
ns.jsxs = zf;
Pf.exports = ns;
var p = Pf.exports, $f = { exports: {} }, it = {}, Uf = { exports: {} }, Bf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(R, V) {
    var Q = R.length;
    R.push(V);
    e: for (; 0 < Q; ) {
      var ie = Q - 1 >>> 1, ue = R[ie];
      if (0 < o(ue, V)) R[ie] = V, R[Q] = ue, Q = ie;
      else break e;
    }
  }
  function n(R) {
    return R.length === 0 ? null : R[0];
  }
  function r(R) {
    if (R.length === 0) return null;
    var V = R[0], Q = R.pop();
    if (Q !== V) {
      R[0] = Q;
      e: for (var ie = 0, ue = R.length, lt = ue >>> 1; ie < lt; ) {
        var Fe = 2 * (ie + 1) - 1, Ot = R[Fe], ze = Fe + 1, q = R[ze];
        if (0 > o(Ot, Q)) ze < ue && 0 > o(q, Ot) ? (R[ie] = q, R[ze] = Q, ie = ze) : (R[ie] = Ot, R[Fe] = Q, ie = Fe);
        else if (ze < ue && 0 > o(q, Q)) R[ie] = q, R[ze] = Q, ie = ze;
        else break e;
      }
    }
    return V;
  }
  function o(R, V) {
    var Q = R.sortIndex - V.sortIndex;
    return Q !== 0 ? Q : R.id - V.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function() {
      return i.now();
    };
  } else {
    var s = Date, l = s.now();
    e.unstable_now = function() {
      return s.now() - l;
    };
  }
  var a = [], u = [], f = 1, d = null, c = 3, v = !1, m = !1, S = !1, O = typeof setTimeout == "function" ? setTimeout : null, g = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function y(R) {
    for (var V = n(u); V !== null; ) {
      if (V.callback === null) r(u);
      else if (V.startTime <= R) r(u), V.sortIndex = V.expirationTime, t(a, V);
      else break;
      V = n(u);
    }
  }
  function C(R) {
    if (S = !1, y(R), !m) if (n(a) !== null) m = !0, xe(P);
    else {
      var V = n(u);
      V !== null && fe(C, V.startTime - R);
    }
  }
  function P(R, V) {
    m = !1, S && (S = !1, g(I), I = -1), v = !0;
    var Q = c;
    try {
      for (y(V), d = n(a); d !== null && (!(d.expirationTime > V) || R && !G()); ) {
        var ie = d.callback;
        if (typeof ie == "function") {
          d.callback = null, c = d.priorityLevel;
          var ue = ie(d.expirationTime <= V);
          V = e.unstable_now(), typeof ue == "function" ? d.callback = ue : d === n(a) && r(a), y(V);
        } else r(a);
        d = n(a);
      }
      if (d !== null) var lt = !0;
      else {
        var Fe = n(u);
        Fe !== null && fe(C, Fe.startTime - V), lt = !1;
      }
      return lt;
    } finally {
      d = null, c = Q, v = !1;
    }
  }
  var D = !1, j = null, I = -1, H = 5, L = -1;
  function G() {
    return !(e.unstable_now() - L < H);
  }
  function F() {
    if (j !== null) {
      var R = e.unstable_now();
      L = R;
      var V = !0;
      try {
        V = j(!0, R);
      } finally {
        V ? A() : (D = !1, j = null);
      }
    } else D = !1;
  }
  var A;
  if (typeof h == "function") A = function() {
    h(F);
  };
  else if (typeof MessageChannel < "u") {
    var $ = new MessageChannel(), ee = $.port2;
    $.port1.onmessage = F, A = function() {
      ee.postMessage(null);
    };
  } else A = function() {
    O(F, 0);
  };
  function xe(R) {
    j = R, D || (D = !0, A());
  }
  function fe(R, V) {
    I = O(function() {
      R(e.unstable_now());
    }, V);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(R) {
    R.callback = null;
  }, e.unstable_continueExecution = function() {
    m || v || (m = !0, xe(P));
  }, e.unstable_forceFrameRate = function(R) {
    0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < R ? Math.floor(1e3 / R) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return c;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(R) {
    switch (c) {
      case 1:
      case 2:
      case 3:
        var V = 3;
        break;
      default:
        V = c;
    }
    var Q = c;
    c = V;
    try {
      return R();
    } finally {
      c = Q;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(R, V) {
    switch (R) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        R = 3;
    }
    var Q = c;
    c = R;
    try {
      return V();
    } finally {
      c = Q;
    }
  }, e.unstable_scheduleCallback = function(R, V, Q) {
    var ie = e.unstable_now();
    switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? ie + Q : ie) : Q = ie, R) {
      case 1:
        var ue = -1;
        break;
      case 2:
        ue = 250;
        break;
      case 5:
        ue = 1073741823;
        break;
      case 4:
        ue = 1e4;
        break;
      default:
        ue = 5e3;
    }
    return ue = Q + ue, R = { id: f++, callback: V, priorityLevel: R, startTime: Q, expirationTime: ue, sortIndex: -1 }, Q > ie ? (R.sortIndex = Q, t(u, R), n(a) === null && R === n(u) && (S ? (g(I), I = -1) : S = !0, fe(C, Q - ie))) : (R.sortIndex = ue, t(a, R), m || v || (m = !0, xe(P))), R;
  }, e.unstable_shouldYield = G, e.unstable_wrapCallback = function(R) {
    var V = c;
    return function() {
      var Q = c;
      c = V;
      try {
        return R.apply(this, arguments);
      } finally {
        c = Q;
      }
    };
  };
})(Bf);
Uf.exports = Bf;
var tg = Uf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ng = _, ot = tg;
function N(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Hf = /* @__PURE__ */ new Set(), fo = {};
function Fn(e, t) {
  yr(e, t), yr(e + "Capture", t);
}
function yr(e, t) {
  for (fo[e] = t, e = 0; e < t.length; e++) Hf.add(t[e]);
}
var $t = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Pl = Object.prototype.hasOwnProperty, rg = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Hu = {}, Wu = {};
function og(e) {
  return Pl.call(Wu, e) ? !0 : Pl.call(Hu, e) ? !1 : rg.test(e) ? Wu[e] = !0 : (Hu[e] = !0, !1);
}
function ig(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function sg(e, t, n, r) {
  if (t === null || typeof t > "u" || ig(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function We(e, t, n, r, o, i, s) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = s;
}
var Ie = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  Ie[e] = new We(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  Ie[t] = new We(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  Ie[e] = new We(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  Ie[e] = new We(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  Ie[e] = new We(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  Ie[e] = new We(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  Ie[e] = new We(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  Ie[e] = new We(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  Ie[e] = new We(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Ma = /[\-:]([a-z])/g;
function ba(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Ma,
    ba
  );
  Ie[t] = new We(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Ma, ba);
  Ie[t] = new We(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Ma, ba);
  Ie[t] = new We(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Ie[e] = new We(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Ie.xlinkHref = new We("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Ie[e] = new We(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Aa(e, t, n, r) {
  var o = Ie.hasOwnProperty(t) ? Ie[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (sg(t, n, o, r) && (n = null), r || o === null ? og(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, r = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Wt = ng.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Bo = Symbol.for("react.element"), Zn = Symbol.for("react.portal"), er = Symbol.for("react.fragment"), Fa = Symbol.for("react.strict_mode"), Nl = Symbol.for("react.profiler"), Wf = Symbol.for("react.provider"), Vf = Symbol.for("react.context"), za = Symbol.for("react.forward_ref"), Il = Symbol.for("react.suspense"), Ll = Symbol.for("react.suspense_list"), $a = Symbol.for("react.memo"), Xt = Symbol.for("react.lazy"), Kf = Symbol.for("react.offscreen"), Vu = Symbol.iterator;
function Fr(e) {
  return e === null || typeof e != "object" ? null : (e = Vu && e[Vu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var pe = Object.assign, Bs;
function Gr(e) {
  if (Bs === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Bs = t && t[1] || "";
  }
  return `
` + Bs + e;
}
var Hs = !1;
function Ws(e, t) {
  if (!e || Hs) return "";
  Hs = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (u) {
        var r = u;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (u) {
        r = u;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var o = u.stack.split(`
`), i = r.stack.split(`
`), s = o.length - 1, l = i.length - 1; 1 <= s && 0 <= l && o[s] !== i[l]; ) l--;
      for (; 1 <= s && 0 <= l; s--, l--) if (o[s] !== i[l]) {
        if (s !== 1 || l !== 1)
          do
            if (s--, l--, 0 > l || o[s] !== i[l]) {
              var a = `
` + o[s].replace(" at new ", " at ");
              return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
            }
          while (1 <= s && 0 <= l);
        break;
      }
    }
  } finally {
    Hs = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Gr(e) : "";
}
function lg(e) {
  switch (e.tag) {
    case 5:
      return Gr(e.type);
    case 16:
      return Gr("Lazy");
    case 13:
      return Gr("Suspense");
    case 19:
      return Gr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Ws(e.type, !1), e;
    case 11:
      return e = Ws(e.type.render, !1), e;
    case 1:
      return e = Ws(e.type, !0), e;
    default:
      return "";
  }
}
function jl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case er:
      return "Fragment";
    case Zn:
      return "Portal";
    case Nl:
      return "Profiler";
    case Fa:
      return "StrictMode";
    case Il:
      return "Suspense";
    case Ll:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Vf:
      return (e.displayName || "Context") + ".Consumer";
    case Wf:
      return (e._context.displayName || "Context") + ".Provider";
    case za:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case $a:
      return t = e.displayName || null, t !== null ? t : jl(e.type) || "Memo";
    case Xt:
      t = e._payload, e = e._init;
      try {
        return jl(e(t));
      } catch {
      }
  }
  return null;
}
function ag(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return jl(t);
    case 8:
      return t === Fa ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function pn(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Qf(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function ug(e) {
  var t = Qf(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var o = n.get, i = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return o.call(this);
    }, set: function(s) {
      r = "" + s, i.call(this, s);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(s) {
      r = "" + s;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function Ho(e) {
  e._valueTracker || (e._valueTracker = ug(e));
}
function qf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Qf(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Oi(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Rl(e, t) {
  var n = t.checked;
  return pe({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Ku(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = pn(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Gf(e, t) {
  t = t.checked, t != null && Aa(e, "checked", t, !1);
}
function Ml(e, t) {
  Gf(e, t);
  var n = pn(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? bl(e, t.type, n) : t.hasOwnProperty("defaultValue") && bl(e, t.type, pn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Qu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function bl(e, t, n) {
  (t !== "number" || Oi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Yr = Array.isArray;
function fr(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + pn(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0, r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function Al(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(N(91));
  return pe({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function qu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(N(92));
      if (Yr(n)) {
        if (1 < n.length) throw Error(N(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: pn(n) };
}
function Yf(e, t) {
  var n = pn(t.value), r = pn(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Gu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Xf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Fl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Xf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Wo, Jf = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Wo = Wo || document.createElement("div"), Wo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Wo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function ho(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var eo = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, cg = ["Webkit", "ms", "Moz", "O"];
Object.keys(eo).forEach(function(e) {
  cg.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), eo[t] = eo[e];
  });
});
function Zf(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || eo.hasOwnProperty(e) && eo[e] ? ("" + t).trim() : t + "px";
}
function ed(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, o = Zf(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : e[n] = o;
  }
}
var fg = pe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function zl(e, t) {
  if (t) {
    if (fg[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(N(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(N(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(N(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(N(62));
  }
}
function $l(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Ul = null;
function Ua(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Bl = null, dr = null, hr = null;
function Yu(e) {
  if (e = Mo(e)) {
    if (typeof Bl != "function") throw Error(N(280));
    var t = e.stateNode;
    t && (t = ls(t), Bl(e.stateNode, e.type, t));
  }
}
function td(e) {
  dr ? hr ? hr.push(e) : hr = [e] : dr = e;
}
function nd() {
  if (dr) {
    var e = dr, t = hr;
    if (hr = dr = null, Yu(e), t) for (e = 0; e < t.length; e++) Yu(t[e]);
  }
}
function rd(e, t) {
  return e(t);
}
function od() {
}
var Vs = !1;
function id(e, t, n) {
  if (Vs) return e(t, n);
  Vs = !0;
  try {
    return rd(e, t, n);
  } finally {
    Vs = !1, (dr !== null || hr !== null) && (od(), nd());
  }
}
function po(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ls(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(N(231, t, typeof n));
  return n;
}
var Hl = !1;
if ($t) try {
  var zr = {};
  Object.defineProperty(zr, "passive", { get: function() {
    Hl = !0;
  } }), window.addEventListener("test", zr, zr), window.removeEventListener("test", zr, zr);
} catch {
  Hl = !1;
}
function dg(e, t, n, r, o, i, s, l, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (f) {
    this.onError(f);
  }
}
var to = !1, Ti = null, Di = !1, Wl = null, hg = { onError: function(e) {
  to = !0, Ti = e;
} };
function pg(e, t, n, r, o, i, s, l, a) {
  to = !1, Ti = null, dg.apply(hg, arguments);
}
function gg(e, t, n, r, o, i, s, l, a) {
  if (pg.apply(this, arguments), to) {
    if (to) {
      var u = Ti;
      to = !1, Ti = null;
    } else throw Error(N(198));
    Di || (Di = !0, Wl = u);
  }
}
function zn(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function sd(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Xu(e) {
  if (zn(e) !== e) throw Error(N(188));
}
function mg(e) {
  var t = e.alternate;
  if (!t) {
    if (t = zn(e), t === null) throw Error(N(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null) break;
    var i = o.alternate;
    if (i === null) {
      if (r = o.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === i.child) {
      for (i = o.child; i; ) {
        if (i === n) return Xu(o), e;
        if (i === r) return Xu(o), t;
        i = i.sibling;
      }
      throw Error(N(188));
    }
    if (n.return !== r.return) n = o, r = i;
    else {
      for (var s = !1, l = o.child; l; ) {
        if (l === n) {
          s = !0, n = o, r = i;
          break;
        }
        if (l === r) {
          s = !0, r = o, n = i;
          break;
        }
        l = l.sibling;
      }
      if (!s) {
        for (l = i.child; l; ) {
          if (l === n) {
            s = !0, n = i, r = o;
            break;
          }
          if (l === r) {
            s = !0, r = i, n = o;
            break;
          }
          l = l.sibling;
        }
        if (!s) throw Error(N(189));
      }
    }
    if (n.alternate !== r) throw Error(N(190));
  }
  if (n.tag !== 3) throw Error(N(188));
  return n.stateNode.current === n ? e : t;
}
function ld(e) {
  return e = mg(e), e !== null ? ad(e) : null;
}
function ad(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = ad(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var ud = ot.unstable_scheduleCallback, Ju = ot.unstable_cancelCallback, vg = ot.unstable_shouldYield, yg = ot.unstable_requestPaint, me = ot.unstable_now, Sg = ot.unstable_getCurrentPriorityLevel, Ba = ot.unstable_ImmediatePriority, cd = ot.unstable_UserBlockingPriority, Pi = ot.unstable_NormalPriority, wg = ot.unstable_LowPriority, fd = ot.unstable_IdlePriority, rs = null, Lt = null;
function Cg(e) {
  if (Lt && typeof Lt.onCommitFiberRoot == "function") try {
    Lt.onCommitFiberRoot(rs, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var xt = Math.clz32 ? Math.clz32 : Eg, kg = Math.log, xg = Math.LN2;
function Eg(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (kg(e) / xg | 0) | 0;
}
var Vo = 64, Ko = 4194304;
function Xr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Ni(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, o = e.suspendedLanes, i = e.pingedLanes, s = n & 268435455;
  if (s !== 0) {
    var l = s & ~o;
    l !== 0 ? r = Xr(l) : (i &= s, i !== 0 && (r = Xr(i)));
  } else s = n & ~o, s !== 0 ? r = Xr(s) : i !== 0 && (r = Xr(i));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r, i = t & -t, o >= i || o === 16 && (i & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - xt(t), o = 1 << n, r |= e[n], t &= ~o;
  return r;
}
function _g(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Og(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
    var s = 31 - xt(i), l = 1 << s, a = o[s];
    a === -1 ? (!(l & n) || l & r) && (o[s] = _g(l, t)) : a <= t && (e.expiredLanes |= l), i &= ~l;
  }
}
function Vl(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function dd() {
  var e = Vo;
  return Vo <<= 1, !(Vo & 4194240) && (Vo = 64), e;
}
function Ks(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function jo(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - xt(t), e[t] = n;
}
function Tg(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - xt(n), i = 1 << o;
    t[o] = 0, r[o] = -1, e[o] = -1, n &= ~i;
  }
}
function Ha(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - xt(n), o = 1 << r;
    o & t | e[r] & t && (e[r] |= t), n &= ~o;
  }
}
var oe = 0;
function hd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var pd, Wa, gd, md, vd, Kl = !1, Qo = [], on = null, sn = null, ln = null, go = /* @__PURE__ */ new Map(), mo = /* @__PURE__ */ new Map(), en = [], Dg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Zu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      on = null;
      break;
    case "dragenter":
    case "dragleave":
      sn = null;
      break;
    case "mouseover":
    case "mouseout":
      ln = null;
      break;
    case "pointerover":
    case "pointerout":
      go.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      mo.delete(t.pointerId);
  }
}
function $r(e, t, n, r, o, i) {
  return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [o] }, t !== null && (t = Mo(t), t !== null && Wa(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function Pg(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return on = $r(on, e, t, n, r, o), !0;
    case "dragenter":
      return sn = $r(sn, e, t, n, r, o), !0;
    case "mouseover":
      return ln = $r(ln, e, t, n, r, o), !0;
    case "pointerover":
      var i = o.pointerId;
      return go.set(i, $r(go.get(i) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return i = o.pointerId, mo.set(i, $r(mo.get(i) || null, e, t, n, r, o)), !0;
  }
  return !1;
}
function yd(e) {
  var t = On(e.target);
  if (t !== null) {
    var n = zn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = sd(n), t !== null) {
          e.blockedOn = t, vd(e.priority, function() {
            gd(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function di(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ql(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Ul = r, n.target.dispatchEvent(r), Ul = null;
    } else return t = Mo(n), t !== null && Wa(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function ec(e, t, n) {
  di(e) && n.delete(t);
}
function Ng() {
  Kl = !1, on !== null && di(on) && (on = null), sn !== null && di(sn) && (sn = null), ln !== null && di(ln) && (ln = null), go.forEach(ec), mo.forEach(ec);
}
function Ur(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Kl || (Kl = !0, ot.unstable_scheduleCallback(ot.unstable_NormalPriority, Ng)));
}
function vo(e) {
  function t(o) {
    return Ur(o, e);
  }
  if (0 < Qo.length) {
    Ur(Qo[0], e);
    for (var n = 1; n < Qo.length; n++) {
      var r = Qo[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (on !== null && Ur(on, e), sn !== null && Ur(sn, e), ln !== null && Ur(ln, e), go.forEach(t), mo.forEach(t), n = 0; n < en.length; n++) r = en[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < en.length && (n = en[0], n.blockedOn === null); ) yd(n), n.blockedOn === null && en.shift();
}
var pr = Wt.ReactCurrentBatchConfig, Ii = !0;
function Ig(e, t, n, r) {
  var o = oe, i = pr.transition;
  pr.transition = null;
  try {
    oe = 1, Va(e, t, n, r);
  } finally {
    oe = o, pr.transition = i;
  }
}
function Lg(e, t, n, r) {
  var o = oe, i = pr.transition;
  pr.transition = null;
  try {
    oe = 4, Va(e, t, n, r);
  } finally {
    oe = o, pr.transition = i;
  }
}
function Va(e, t, n, r) {
  if (Ii) {
    var o = Ql(e, t, n, r);
    if (o === null) nl(e, t, r, Li, n), Zu(e, r);
    else if (Pg(o, e, t, n, r)) r.stopPropagation();
    else if (Zu(e, r), t & 4 && -1 < Dg.indexOf(e)) {
      for (; o !== null; ) {
        var i = Mo(o);
        if (i !== null && pd(i), i = Ql(e, t, n, r), i === null && nl(e, t, r, Li, n), i === o) break;
        o = i;
      }
      o !== null && r.stopPropagation();
    } else nl(e, t, r, null, n);
  }
}
var Li = null;
function Ql(e, t, n, r) {
  if (Li = null, e = Ua(r), e = On(e), e !== null) if (t = zn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = sd(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Li = e, null;
}
function Sd(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Sg()) {
        case Ba:
          return 1;
        case cd:
          return 4;
        case Pi:
        case wg:
          return 16;
        case fd:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var nn = null, Ka = null, hi = null;
function wd() {
  if (hi) return hi;
  var e, t = Ka, n = t.length, r, o = "value" in nn ? nn.value : nn.textContent, i = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++) ;
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === o[i - r]; r++) ;
  return hi = o.slice(e, 1 < r ? 1 - r : void 0);
}
function pi(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function qo() {
  return !0;
}
function tc() {
  return !1;
}
function st(e) {
  function t(n, r, o, i, s) {
    this._reactName = n, this._targetInst = o, this.type = r, this.nativeEvent = i, this.target = s, this.currentTarget = null;
    for (var l in e) e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(i) : i[l]);
    return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? qo : tc, this.isPropagationStopped = tc, this;
  }
  return pe(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = qo);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = qo);
  }, persist: function() {
  }, isPersistent: qo }), t;
}
var Tr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Qa = st(Tr), Ro = pe({}, Tr, { view: 0, detail: 0 }), jg = st(Ro), Qs, qs, Br, os = pe({}, Ro, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: qa, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Br && (Br && e.type === "mousemove" ? (Qs = e.screenX - Br.screenX, qs = e.screenY - Br.screenY) : qs = Qs = 0, Br = e), Qs);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : qs;
} }), nc = st(os), Rg = pe({}, os, { dataTransfer: 0 }), Mg = st(Rg), bg = pe({}, Ro, { relatedTarget: 0 }), Gs = st(bg), Ag = pe({}, Tr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Fg = st(Ag), zg = pe({}, Tr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), $g = st(zg), Ug = pe({}, Tr, { data: 0 }), rc = st(Ug), Bg = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, Hg = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Wg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Vg(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Wg[e]) ? !!t[e] : !1;
}
function qa() {
  return Vg;
}
var Kg = pe({}, Ro, { key: function(e) {
  if (e.key) {
    var t = Bg[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = pi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Hg[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: qa, charCode: function(e) {
  return e.type === "keypress" ? pi(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? pi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Qg = st(Kg), qg = pe({}, os, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), oc = st(qg), Gg = pe({}, Ro, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: qa }), Yg = st(Gg), Xg = pe({}, Tr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Jg = st(Xg), Zg = pe({}, os, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), e0 = st(Zg), t0 = [9, 13, 27, 32], Ga = $t && "CompositionEvent" in window, no = null;
$t && "documentMode" in document && (no = document.documentMode);
var n0 = $t && "TextEvent" in window && !no, Cd = $t && (!Ga || no && 8 < no && 11 >= no), ic = " ", sc = !1;
function kd(e, t) {
  switch (e) {
    case "keyup":
      return t0.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function xd(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var tr = !1;
function r0(e, t) {
  switch (e) {
    case "compositionend":
      return xd(t);
    case "keypress":
      return t.which !== 32 ? null : (sc = !0, ic);
    case "textInput":
      return e = t.data, e === ic && sc ? null : e;
    default:
      return null;
  }
}
function o0(e, t) {
  if (tr) return e === "compositionend" || !Ga && kd(e, t) ? (e = wd(), hi = Ka = nn = null, tr = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Cd && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var i0 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function lc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!i0[e.type] : t === "textarea";
}
function Ed(e, t, n, r) {
  td(r), t = ji(t, "onChange"), 0 < t.length && (n = new Qa("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var ro = null, yo = null;
function s0(e) {
  Md(e, 0);
}
function is(e) {
  var t = or(e);
  if (qf(t)) return e;
}
function l0(e, t) {
  if (e === "change") return t;
}
var _d = !1;
if ($t) {
  var Ys;
  if ($t) {
    var Xs = "oninput" in document;
    if (!Xs) {
      var ac = document.createElement("div");
      ac.setAttribute("oninput", "return;"), Xs = typeof ac.oninput == "function";
    }
    Ys = Xs;
  } else Ys = !1;
  _d = Ys && (!document.documentMode || 9 < document.documentMode);
}
function uc() {
  ro && (ro.detachEvent("onpropertychange", Od), yo = ro = null);
}
function Od(e) {
  if (e.propertyName === "value" && is(yo)) {
    var t = [];
    Ed(t, yo, e, Ua(e)), id(s0, t);
  }
}
function a0(e, t, n) {
  e === "focusin" ? (uc(), ro = t, yo = n, ro.attachEvent("onpropertychange", Od)) : e === "focusout" && uc();
}
function u0(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return is(yo);
}
function c0(e, t) {
  if (e === "click") return is(t);
}
function f0(e, t) {
  if (e === "input" || e === "change") return is(t);
}
function d0(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var _t = typeof Object.is == "function" ? Object.is : d0;
function So(e, t) {
  if (_t(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!Pl.call(t, o) || !_t(e[o], t[o])) return !1;
  }
  return !0;
}
function cc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function fc(e, t) {
  var n = cc(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = cc(n);
  }
}
function Td(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Td(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Dd() {
  for (var e = window, t = Oi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Oi(e.document);
  }
  return t;
}
function Ya(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function h0(e) {
  var t = Dd(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Td(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ya(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length, i = Math.min(r.start, o);
        r = r.end === void 0 ? i : Math.min(r.end, o), !e.extend && i > r && (o = r, r = i, i = o), o = fc(n, i);
        var s = fc(
          n,
          r
        );
        o && s && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(), t.setStart(o.node, o.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var p0 = $t && "documentMode" in document && 11 >= document.documentMode, nr = null, ql = null, oo = null, Gl = !1;
function dc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Gl || nr == null || nr !== Oi(r) || (r = nr, "selectionStart" in r && Ya(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), oo && So(oo, r) || (oo = r, r = ji(ql, "onSelect"), 0 < r.length && (t = new Qa("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = nr)));
}
function Go(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var rr = { animationend: Go("Animation", "AnimationEnd"), animationiteration: Go("Animation", "AnimationIteration"), animationstart: Go("Animation", "AnimationStart"), transitionend: Go("Transition", "TransitionEnd") }, Js = {}, Pd = {};
$t && (Pd = document.createElement("div").style, "AnimationEvent" in window || (delete rr.animationend.animation, delete rr.animationiteration.animation, delete rr.animationstart.animation), "TransitionEvent" in window || delete rr.transitionend.transition);
function ss(e) {
  if (Js[e]) return Js[e];
  if (!rr[e]) return e;
  var t = rr[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Pd) return Js[e] = t[n];
  return e;
}
var Nd = ss("animationend"), Id = ss("animationiteration"), Ld = ss("animationstart"), jd = ss("transitionend"), Rd = /* @__PURE__ */ new Map(), hc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function mn(e, t) {
  Rd.set(e, t), Fn(t, [e]);
}
for (var Zs = 0; Zs < hc.length; Zs++) {
  var el = hc[Zs], g0 = el.toLowerCase(), m0 = el[0].toUpperCase() + el.slice(1);
  mn(g0, "on" + m0);
}
mn(Nd, "onAnimationEnd");
mn(Id, "onAnimationIteration");
mn(Ld, "onAnimationStart");
mn("dblclick", "onDoubleClick");
mn("focusin", "onFocus");
mn("focusout", "onBlur");
mn(jd, "onTransitionEnd");
yr("onMouseEnter", ["mouseout", "mouseover"]);
yr("onMouseLeave", ["mouseout", "mouseover"]);
yr("onPointerEnter", ["pointerout", "pointerover"]);
yr("onPointerLeave", ["pointerout", "pointerover"]);
Fn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Fn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Fn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Fn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Fn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Fn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Jr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), v0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jr));
function pc(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, gg(r, t, void 0, e), e.currentTarget = null;
}
function Md(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], o = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t) for (var s = r.length - 1; 0 <= s; s--) {
        var l = r[s], a = l.instance, u = l.currentTarget;
        if (l = l.listener, a !== i && o.isPropagationStopped()) break e;
        pc(o, l, u), i = a;
      }
      else for (s = 0; s < r.length; s++) {
        if (l = r[s], a = l.instance, u = l.currentTarget, l = l.listener, a !== i && o.isPropagationStopped()) break e;
        pc(o, l, u), i = a;
      }
    }
  }
  if (Di) throw e = Wl, Di = !1, Wl = null, e;
}
function le(e, t) {
  var n = t[ea];
  n === void 0 && (n = t[ea] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (bd(t, e, 2, !1), n.add(r));
}
function tl(e, t, n) {
  var r = 0;
  t && (r |= 4), bd(n, e, r, t);
}
var Yo = "_reactListening" + Math.random().toString(36).slice(2);
function wo(e) {
  if (!e[Yo]) {
    e[Yo] = !0, Hf.forEach(function(n) {
      n !== "selectionchange" && (v0.has(n) || tl(n, !1, e), tl(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Yo] || (t[Yo] = !0, tl("selectionchange", !1, t));
  }
}
function bd(e, t, n, r) {
  switch (Sd(t)) {
    case 1:
      var o = Ig;
      break;
    case 4:
      o = Lg;
      break;
    default:
      o = Va;
  }
  n = o.bind(null, t, n, e), o = void 0, !Hl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), r ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
}
function nl(e, t, n, r, o) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var s = r.tag;
    if (s === 3 || s === 4) {
      var l = r.stateNode.containerInfo;
      if (l === o || l.nodeType === 8 && l.parentNode === o) break;
      if (s === 4) for (s = r.return; s !== null; ) {
        var a = s.tag;
        if ((a === 3 || a === 4) && (a = s.stateNode.containerInfo, a === o || a.nodeType === 8 && a.parentNode === o)) return;
        s = s.return;
      }
      for (; l !== null; ) {
        if (s = On(l), s === null) return;
        if (a = s.tag, a === 5 || a === 6) {
          r = i = s;
          continue e;
        }
        l = l.parentNode;
      }
    }
    r = r.return;
  }
  id(function() {
    var u = i, f = Ua(n), d = [];
    e: {
      var c = Rd.get(e);
      if (c !== void 0) {
        var v = Qa, m = e;
        switch (e) {
          case "keypress":
            if (pi(n) === 0) break e;
          case "keydown":
          case "keyup":
            v = Qg;
            break;
          case "focusin":
            m = "focus", v = Gs;
            break;
          case "focusout":
            m = "blur", v = Gs;
            break;
          case "beforeblur":
          case "afterblur":
            v = Gs;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            v = nc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = Mg;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = Yg;
            break;
          case Nd:
          case Id:
          case Ld:
            v = Fg;
            break;
          case jd:
            v = Jg;
            break;
          case "scroll":
            v = jg;
            break;
          case "wheel":
            v = e0;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = $g;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = oc;
        }
        var S = (t & 4) !== 0, O = !S && e === "scroll", g = S ? c !== null ? c + "Capture" : null : c;
        S = [];
        for (var h = u, y; h !== null; ) {
          y = h;
          var C = y.stateNode;
          if (y.tag === 5 && C !== null && (y = C, g !== null && (C = po(h, g), C != null && S.push(Co(h, C, y)))), O) break;
          h = h.return;
        }
        0 < S.length && (c = new v(c, m, null, n, f), d.push({ event: c, listeners: S }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (c = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", c && n !== Ul && (m = n.relatedTarget || n.fromElement) && (On(m) || m[Ut])) break e;
        if ((v || c) && (c = f.window === f ? f : (c = f.ownerDocument) ? c.defaultView || c.parentWindow : window, v ? (m = n.relatedTarget || n.toElement, v = u, m = m ? On(m) : null, m !== null && (O = zn(m), m !== O || m.tag !== 5 && m.tag !== 6) && (m = null)) : (v = null, m = u), v !== m)) {
          if (S = nc, C = "onMouseLeave", g = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (S = oc, C = "onPointerLeave", g = "onPointerEnter", h = "pointer"), O = v == null ? c : or(v), y = m == null ? c : or(m), c = new S(C, h + "leave", v, n, f), c.target = O, c.relatedTarget = y, C = null, On(f) === u && (S = new S(g, h + "enter", m, n, f), S.target = y, S.relatedTarget = O, C = S), O = C, v && m) t: {
            for (S = v, g = m, h = 0, y = S; y; y = Gn(y)) h++;
            for (y = 0, C = g; C; C = Gn(C)) y++;
            for (; 0 < h - y; ) S = Gn(S), h--;
            for (; 0 < y - h; ) g = Gn(g), y--;
            for (; h--; ) {
              if (S === g || g !== null && S === g.alternate) break t;
              S = Gn(S), g = Gn(g);
            }
            S = null;
          }
          else S = null;
          v !== null && gc(d, c, v, S, !1), m !== null && O !== null && gc(d, O, m, S, !0);
        }
      }
      e: {
        if (c = u ? or(u) : window, v = c.nodeName && c.nodeName.toLowerCase(), v === "select" || v === "input" && c.type === "file") var P = l0;
        else if (lc(c)) if (_d) P = f0;
        else {
          P = u0;
          var D = a0;
        }
        else (v = c.nodeName) && v.toLowerCase() === "input" && (c.type === "checkbox" || c.type === "radio") && (P = c0);
        if (P && (P = P(e, u))) {
          Ed(d, P, n, f);
          break e;
        }
        D && D(e, c, u), e === "focusout" && (D = c._wrapperState) && D.controlled && c.type === "number" && bl(c, "number", c.value);
      }
      switch (D = u ? or(u) : window, e) {
        case "focusin":
          (lc(D) || D.contentEditable === "true") && (nr = D, ql = u, oo = null);
          break;
        case "focusout":
          oo = ql = nr = null;
          break;
        case "mousedown":
          Gl = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Gl = !1, dc(d, n, f);
          break;
        case "selectionchange":
          if (p0) break;
        case "keydown":
        case "keyup":
          dc(d, n, f);
      }
      var j;
      if (Ga) e: {
        switch (e) {
          case "compositionstart":
            var I = "onCompositionStart";
            break e;
          case "compositionend":
            I = "onCompositionEnd";
            break e;
          case "compositionupdate":
            I = "onCompositionUpdate";
            break e;
        }
        I = void 0;
      }
      else tr ? kd(e, n) && (I = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (I = "onCompositionStart");
      I && (Cd && n.locale !== "ko" && (tr || I !== "onCompositionStart" ? I === "onCompositionEnd" && tr && (j = wd()) : (nn = f, Ka = "value" in nn ? nn.value : nn.textContent, tr = !0)), D = ji(u, I), 0 < D.length && (I = new rc(I, e, null, n, f), d.push({ event: I, listeners: D }), j ? I.data = j : (j = xd(n), j !== null && (I.data = j)))), (j = n0 ? r0(e, n) : o0(e, n)) && (u = ji(u, "onBeforeInput"), 0 < u.length && (f = new rc("onBeforeInput", "beforeinput", null, n, f), d.push({ event: f, listeners: u }), f.data = j));
    }
    Md(d, t);
  });
}
function Co(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function ji(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e, i = o.stateNode;
    o.tag === 5 && i !== null && (o = i, i = po(e, n), i != null && r.unshift(Co(e, i, o)), i = po(e, t), i != null && r.push(Co(e, i, o))), e = e.return;
  }
  return r;
}
function Gn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function gc(e, t, n, r, o) {
  for (var i = t._reactName, s = []; n !== null && n !== r; ) {
    var l = n, a = l.alternate, u = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 && u !== null && (l = u, o ? (a = po(n, i), a != null && s.unshift(Co(n, a, l))) : o || (a = po(n, i), a != null && s.push(Co(n, a, l)))), n = n.return;
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var y0 = /\r\n?/g, S0 = /\u0000|\uFFFD/g;
function mc(e) {
  return (typeof e == "string" ? e : "" + e).replace(y0, `
`).replace(S0, "");
}
function Xo(e, t, n) {
  if (t = mc(t), mc(e) !== t && n) throw Error(N(425));
}
function Ri() {
}
var Yl = null, Xl = null;
function Jl(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Zl = typeof setTimeout == "function" ? setTimeout : void 0, w0 = typeof clearTimeout == "function" ? clearTimeout : void 0, vc = typeof Promise == "function" ? Promise : void 0, C0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof vc < "u" ? function(e) {
  return vc.resolve(null).then(e).catch(k0);
} : Zl;
function k0(e) {
  setTimeout(function() {
    throw e;
  });
}
function rl(e, t) {
  var n = t, r = 0;
  do {
    var o = n.nextSibling;
    if (e.removeChild(n), o && o.nodeType === 8) if (n = o.data, n === "/$") {
      if (r === 0) {
        e.removeChild(o), vo(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = o;
  } while (n);
  vo(t);
}
function an(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function yc(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Dr = Math.random().toString(36).slice(2), It = "__reactFiber$" + Dr, ko = "__reactProps$" + Dr, Ut = "__reactContainer$" + Dr, ea = "__reactEvents$" + Dr, x0 = "__reactListeners$" + Dr, E0 = "__reactHandles$" + Dr;
function On(e) {
  var t = e[It];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Ut] || n[It]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = yc(e); e !== null; ) {
        if (n = e[It]) return n;
        e = yc(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Mo(e) {
  return e = e[It] || e[Ut], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function or(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(N(33));
}
function ls(e) {
  return e[ko] || null;
}
var ta = [], ir = -1;
function vn(e) {
  return { current: e };
}
function ae(e) {
  0 > ir || (e.current = ta[ir], ta[ir] = null, ir--);
}
function se(e, t) {
  ir++, ta[ir] = e.current, e.current = t;
}
var gn = {}, Ae = vn(gn), Ge = vn(!1), Ln = gn;
function Sr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return gn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, i;
  for (i in n) o[i] = t[i];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function Ye(e) {
  return e = e.childContextTypes, e != null;
}
function Mi() {
  ae(Ge), ae(Ae);
}
function Sc(e, t, n) {
  if (Ae.current !== gn) throw Error(N(168));
  se(Ae, t), se(Ge, n);
}
function Ad(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(N(108, ag(e) || "Unknown", o));
  return pe({}, n, r);
}
function bi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || gn, Ln = Ae.current, se(Ae, e), se(Ge, Ge.current), !0;
}
function wc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(N(169));
  n ? (e = Ad(e, t, Ln), r.__reactInternalMemoizedMergedChildContext = e, ae(Ge), ae(Ae), se(Ae, e)) : ae(Ge), se(Ge, n);
}
var bt = null, as = !1, ol = !1;
function Fd(e) {
  bt === null ? bt = [e] : bt.push(e);
}
function _0(e) {
  as = !0, Fd(e);
}
function yn() {
  if (!ol && bt !== null) {
    ol = !0;
    var e = 0, t = oe;
    try {
      var n = bt;
      for (oe = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      bt = null, as = !1;
    } catch (o) {
      throw bt !== null && (bt = bt.slice(e + 1)), ud(Ba, yn), o;
    } finally {
      oe = t, ol = !1;
    }
  }
  return null;
}
var sr = [], lr = 0, Ai = null, Fi = 0, ut = [], ct = 0, jn = null, At = 1, Ft = "";
function En(e, t) {
  sr[lr++] = Fi, sr[lr++] = Ai, Ai = e, Fi = t;
}
function zd(e, t, n) {
  ut[ct++] = At, ut[ct++] = Ft, ut[ct++] = jn, jn = e;
  var r = At;
  e = Ft;
  var o = 32 - xt(r) - 1;
  r &= ~(1 << o), n += 1;
  var i = 32 - xt(t) + o;
  if (30 < i) {
    var s = o - o % 5;
    i = (r & (1 << s) - 1).toString(32), r >>= s, o -= s, At = 1 << 32 - xt(t) + o | n << o | r, Ft = i + e;
  } else At = 1 << i | n << o | r, Ft = e;
}
function Xa(e) {
  e.return !== null && (En(e, 1), zd(e, 1, 0));
}
function Ja(e) {
  for (; e === Ai; ) Ai = sr[--lr], sr[lr] = null, Fi = sr[--lr], sr[lr] = null;
  for (; e === jn; ) jn = ut[--ct], ut[ct] = null, Ft = ut[--ct], ut[ct] = null, At = ut[--ct], ut[ct] = null;
}
var rt = null, nt = null, ce = !1, Ct = null;
function $d(e, t) {
  var n = dt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Cc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, rt = e, nt = an(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, rt = e, nt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = jn !== null ? { id: At, overflow: Ft } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = dt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, rt = e, nt = null, !0) : !1;
    default:
      return !1;
  }
}
function na(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function ra(e) {
  if (ce) {
    var t = nt;
    if (t) {
      var n = t;
      if (!Cc(e, t)) {
        if (na(e)) throw Error(N(418));
        t = an(n.nextSibling);
        var r = rt;
        t && Cc(e, t) ? $d(r, n) : (e.flags = e.flags & -4097 | 2, ce = !1, rt = e);
      }
    } else {
      if (na(e)) throw Error(N(418));
      e.flags = e.flags & -4097 | 2, ce = !1, rt = e;
    }
  }
}
function kc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  rt = e;
}
function Jo(e) {
  if (e !== rt) return !1;
  if (!ce) return kc(e), ce = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Jl(e.type, e.memoizedProps)), t && (t = nt)) {
    if (na(e)) throw Ud(), Error(N(418));
    for (; t; ) $d(e, t), t = an(t.nextSibling);
  }
  if (kc(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(N(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              nt = an(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      nt = null;
    }
  } else nt = rt ? an(e.stateNode.nextSibling) : null;
  return !0;
}
function Ud() {
  for (var e = nt; e; ) e = an(e.nextSibling);
}
function wr() {
  nt = rt = null, ce = !1;
}
function Za(e) {
  Ct === null ? Ct = [e] : Ct.push(e);
}
var O0 = Wt.ReactCurrentBatchConfig;
function Hr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(N(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(N(147, e));
      var o = r, i = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(s) {
        var l = o.refs;
        s === null ? delete l[i] : l[i] = s;
      }, t._stringRef = i, t);
    }
    if (typeof e != "string") throw Error(N(284));
    if (!n._owner) throw Error(N(290, e));
  }
  return e;
}
function Zo(e, t) {
  throw e = Object.prototype.toString.call(t), Error(N(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function xc(e) {
  var t = e._init;
  return t(e._payload);
}
function Bd(e) {
  function t(g, h) {
    if (e) {
      var y = g.deletions;
      y === null ? (g.deletions = [h], g.flags |= 16) : y.push(h);
    }
  }
  function n(g, h) {
    if (!e) return null;
    for (; h !== null; ) t(g, h), h = h.sibling;
    return null;
  }
  function r(g, h) {
    for (g = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? g.set(h.key, h) : g.set(h.index, h), h = h.sibling;
    return g;
  }
  function o(g, h) {
    return g = dn(g, h), g.index = 0, g.sibling = null, g;
  }
  function i(g, h, y) {
    return g.index = y, e ? (y = g.alternate, y !== null ? (y = y.index, y < h ? (g.flags |= 2, h) : y) : (g.flags |= 2, h)) : (g.flags |= 1048576, h);
  }
  function s(g) {
    return e && g.alternate === null && (g.flags |= 2), g;
  }
  function l(g, h, y, C) {
    return h === null || h.tag !== 6 ? (h = fl(y, g.mode, C), h.return = g, h) : (h = o(h, y), h.return = g, h);
  }
  function a(g, h, y, C) {
    var P = y.type;
    return P === er ? f(g, h, y.props.children, C, y.key) : h !== null && (h.elementType === P || typeof P == "object" && P !== null && P.$$typeof === Xt && xc(P) === h.type) ? (C = o(h, y.props), C.ref = Hr(g, h, y), C.return = g, C) : (C = Ci(y.type, y.key, y.props, null, g.mode, C), C.ref = Hr(g, h, y), C.return = g, C);
  }
  function u(g, h, y, C) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== y.containerInfo || h.stateNode.implementation !== y.implementation ? (h = dl(y, g.mode, C), h.return = g, h) : (h = o(h, y.children || []), h.return = g, h);
  }
  function f(g, h, y, C, P) {
    return h === null || h.tag !== 7 ? (h = Nn(y, g.mode, C, P), h.return = g, h) : (h = o(h, y), h.return = g, h);
  }
  function d(g, h, y) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return h = fl("" + h, g.mode, y), h.return = g, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Bo:
          return y = Ci(h.type, h.key, h.props, null, g.mode, y), y.ref = Hr(g, null, h), y.return = g, y;
        case Zn:
          return h = dl(h, g.mode, y), h.return = g, h;
        case Xt:
          var C = h._init;
          return d(g, C(h._payload), y);
      }
      if (Yr(h) || Fr(h)) return h = Nn(h, g.mode, y, null), h.return = g, h;
      Zo(g, h);
    }
    return null;
  }
  function c(g, h, y, C) {
    var P = h !== null ? h.key : null;
    if (typeof y == "string" && y !== "" || typeof y == "number") return P !== null ? null : l(g, h, "" + y, C);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Bo:
          return y.key === P ? a(g, h, y, C) : null;
        case Zn:
          return y.key === P ? u(g, h, y, C) : null;
        case Xt:
          return P = y._init, c(
            g,
            h,
            P(y._payload),
            C
          );
      }
      if (Yr(y) || Fr(y)) return P !== null ? null : f(g, h, y, C, null);
      Zo(g, y);
    }
    return null;
  }
  function v(g, h, y, C, P) {
    if (typeof C == "string" && C !== "" || typeof C == "number") return g = g.get(y) || null, l(h, g, "" + C, P);
    if (typeof C == "object" && C !== null) {
      switch (C.$$typeof) {
        case Bo:
          return g = g.get(C.key === null ? y : C.key) || null, a(h, g, C, P);
        case Zn:
          return g = g.get(C.key === null ? y : C.key) || null, u(h, g, C, P);
        case Xt:
          var D = C._init;
          return v(g, h, y, D(C._payload), P);
      }
      if (Yr(C) || Fr(C)) return g = g.get(y) || null, f(h, g, C, P, null);
      Zo(h, C);
    }
    return null;
  }
  function m(g, h, y, C) {
    for (var P = null, D = null, j = h, I = h = 0, H = null; j !== null && I < y.length; I++) {
      j.index > I ? (H = j, j = null) : H = j.sibling;
      var L = c(g, j, y[I], C);
      if (L === null) {
        j === null && (j = H);
        break;
      }
      e && j && L.alternate === null && t(g, j), h = i(L, h, I), D === null ? P = L : D.sibling = L, D = L, j = H;
    }
    if (I === y.length) return n(g, j), ce && En(g, I), P;
    if (j === null) {
      for (; I < y.length; I++) j = d(g, y[I], C), j !== null && (h = i(j, h, I), D === null ? P = j : D.sibling = j, D = j);
      return ce && En(g, I), P;
    }
    for (j = r(g, j); I < y.length; I++) H = v(j, g, I, y[I], C), H !== null && (e && H.alternate !== null && j.delete(H.key === null ? I : H.key), h = i(H, h, I), D === null ? P = H : D.sibling = H, D = H);
    return e && j.forEach(function(G) {
      return t(g, G);
    }), ce && En(g, I), P;
  }
  function S(g, h, y, C) {
    var P = Fr(y);
    if (typeof P != "function") throw Error(N(150));
    if (y = P.call(y), y == null) throw Error(N(151));
    for (var D = P = null, j = h, I = h = 0, H = null, L = y.next(); j !== null && !L.done; I++, L = y.next()) {
      j.index > I ? (H = j, j = null) : H = j.sibling;
      var G = c(g, j, L.value, C);
      if (G === null) {
        j === null && (j = H);
        break;
      }
      e && j && G.alternate === null && t(g, j), h = i(G, h, I), D === null ? P = G : D.sibling = G, D = G, j = H;
    }
    if (L.done) return n(
      g,
      j
    ), ce && En(g, I), P;
    if (j === null) {
      for (; !L.done; I++, L = y.next()) L = d(g, L.value, C), L !== null && (h = i(L, h, I), D === null ? P = L : D.sibling = L, D = L);
      return ce && En(g, I), P;
    }
    for (j = r(g, j); !L.done; I++, L = y.next()) L = v(j, g, I, L.value, C), L !== null && (e && L.alternate !== null && j.delete(L.key === null ? I : L.key), h = i(L, h, I), D === null ? P = L : D.sibling = L, D = L);
    return e && j.forEach(function(F) {
      return t(g, F);
    }), ce && En(g, I), P;
  }
  function O(g, h, y, C) {
    if (typeof y == "object" && y !== null && y.type === er && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Bo:
          e: {
            for (var P = y.key, D = h; D !== null; ) {
              if (D.key === P) {
                if (P = y.type, P === er) {
                  if (D.tag === 7) {
                    n(g, D.sibling), h = o(D, y.props.children), h.return = g, g = h;
                    break e;
                  }
                } else if (D.elementType === P || typeof P == "object" && P !== null && P.$$typeof === Xt && xc(P) === D.type) {
                  n(g, D.sibling), h = o(D, y.props), h.ref = Hr(g, D, y), h.return = g, g = h;
                  break e;
                }
                n(g, D);
                break;
              } else t(g, D);
              D = D.sibling;
            }
            y.type === er ? (h = Nn(y.props.children, g.mode, C, y.key), h.return = g, g = h) : (C = Ci(y.type, y.key, y.props, null, g.mode, C), C.ref = Hr(g, h, y), C.return = g, g = C);
          }
          return s(g);
        case Zn:
          e: {
            for (D = y.key; h !== null; ) {
              if (h.key === D) if (h.tag === 4 && h.stateNode.containerInfo === y.containerInfo && h.stateNode.implementation === y.implementation) {
                n(g, h.sibling), h = o(h, y.children || []), h.return = g, g = h;
                break e;
              } else {
                n(g, h);
                break;
              }
              else t(g, h);
              h = h.sibling;
            }
            h = dl(y, g.mode, C), h.return = g, g = h;
          }
          return s(g);
        case Xt:
          return D = y._init, O(g, h, D(y._payload), C);
      }
      if (Yr(y)) return m(g, h, y, C);
      if (Fr(y)) return S(g, h, y, C);
      Zo(g, y);
    }
    return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, h !== null && h.tag === 6 ? (n(g, h.sibling), h = o(h, y), h.return = g, g = h) : (n(g, h), h = fl(y, g.mode, C), h.return = g, g = h), s(g)) : n(g, h);
  }
  return O;
}
var Cr = Bd(!0), Hd = Bd(!1), zi = vn(null), $i = null, ar = null, eu = null;
function tu() {
  eu = ar = $i = null;
}
function nu(e) {
  var t = zi.current;
  ae(zi), e._currentValue = t;
}
function oa(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function gr(e, t) {
  $i = e, eu = ar = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (qe = !0), e.firstContext = null);
}
function pt(e) {
  var t = e._currentValue;
  if (eu !== e) if (e = { context: e, memoizedValue: t, next: null }, ar === null) {
    if ($i === null) throw Error(N(308));
    ar = e, $i.dependencies = { lanes: 0, firstContext: e };
  } else ar = ar.next = e;
  return t;
}
var Tn = null;
function ru(e) {
  Tn === null ? Tn = [e] : Tn.push(e);
}
function Wd(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n, ru(t)) : (n.next = o.next, o.next = n), t.interleaved = n, Bt(e, r);
}
function Bt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Jt = !1;
function ou(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Vd(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function zt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function un(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, Z & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), r.pending = t, Bt(e, n);
  }
  return o = r.interleaved, o === null ? (t.next = t, ru(r)) : (t.next = o.next, o.next = t), r.interleaved = t, Bt(e, n);
}
function gi(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ha(e, n);
  }
}
function Ec(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var o = null, i = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var s = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        i === null ? o = i = s : i = i.next = s, n = n.next;
      } while (n !== null);
      i === null ? o = i = t : i = i.next = t;
    } else o = i = t;
    n = { baseState: r.baseState, firstBaseUpdate: o, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Ui(e, t, n, r) {
  var o = e.updateQueue;
  Jt = !1;
  var i = o.firstBaseUpdate, s = o.lastBaseUpdate, l = o.shared.pending;
  if (l !== null) {
    o.shared.pending = null;
    var a = l, u = a.next;
    a.next = null, s === null ? i = u : s.next = u, s = a;
    var f = e.alternate;
    f !== null && (f = f.updateQueue, l = f.lastBaseUpdate, l !== s && (l === null ? f.firstBaseUpdate = u : l.next = u, f.lastBaseUpdate = a));
  }
  if (i !== null) {
    var d = o.baseState;
    s = 0, f = u = a = null, l = i;
    do {
      var c = l.lane, v = l.eventTime;
      if ((r & c) === c) {
        f !== null && (f = f.next = {
          eventTime: v,
          lane: 0,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        });
        e: {
          var m = e, S = l;
          switch (c = t, v = n, S.tag) {
            case 1:
              if (m = S.payload, typeof m == "function") {
                d = m.call(v, d, c);
                break e;
              }
              d = m;
              break e;
            case 3:
              m.flags = m.flags & -65537 | 128;
            case 0:
              if (m = S.payload, c = typeof m == "function" ? m.call(v, d, c) : m, c == null) break e;
              d = pe({}, d, c);
              break e;
            case 2:
              Jt = !0;
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64, c = o.effects, c === null ? o.effects = [l] : c.push(l));
      } else v = { eventTime: v, lane: c, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, f === null ? (u = f = v, a = d) : f = f.next = v, s |= c;
      if (l = l.next, l === null) {
        if (l = o.shared.pending, l === null) break;
        c = l, l = c.next, c.next = null, o.lastBaseUpdate = c, o.shared.pending = null;
      }
    } while (!0);
    if (f === null && (a = d), o.baseState = a, o.firstBaseUpdate = u, o.lastBaseUpdate = f, t = o.shared.interleaved, t !== null) {
      o = t;
      do
        s |= o.lane, o = o.next;
      while (o !== t);
    } else i === null && (o.shared.lanes = 0);
    Mn |= s, e.lanes = s, e.memoizedState = d;
  }
}
function _c(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], o = r.callback;
    if (o !== null) {
      if (r.callback = null, r = n, typeof o != "function") throw Error(N(191, o));
      o.call(r);
    }
  }
}
var bo = {}, jt = vn(bo), xo = vn(bo), Eo = vn(bo);
function Dn(e) {
  if (e === bo) throw Error(N(174));
  return e;
}
function iu(e, t) {
  switch (se(Eo, t), se(xo, e), se(jt, bo), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Fl(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Fl(t, e);
  }
  ae(jt), se(jt, t);
}
function kr() {
  ae(jt), ae(xo), ae(Eo);
}
function Kd(e) {
  Dn(Eo.current);
  var t = Dn(jt.current), n = Fl(t, e.type);
  t !== n && (se(xo, e), se(jt, n));
}
function su(e) {
  xo.current === e && (ae(jt), ae(xo));
}
var de = vn(0);
function Bi(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var il = [];
function lu() {
  for (var e = 0; e < il.length; e++) il[e]._workInProgressVersionPrimary = null;
  il.length = 0;
}
var mi = Wt.ReactCurrentDispatcher, sl = Wt.ReactCurrentBatchConfig, Rn = 0, he = null, Ce = null, Oe = null, Hi = !1, io = !1, _o = 0, T0 = 0;
function je() {
  throw Error(N(321));
}
function au(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!_t(e[n], t[n])) return !1;
  return !0;
}
function uu(e, t, n, r, o, i) {
  if (Rn = i, he = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, mi.current = e === null || e.memoizedState === null ? I0 : L0, e = n(r, o), io) {
    i = 0;
    do {
      if (io = !1, _o = 0, 25 <= i) throw Error(N(301));
      i += 1, Oe = Ce = null, t.updateQueue = null, mi.current = j0, e = n(r, o);
    } while (io);
  }
  if (mi.current = Wi, t = Ce !== null && Ce.next !== null, Rn = 0, Oe = Ce = he = null, Hi = !1, t) throw Error(N(300));
  return e;
}
function cu() {
  var e = _o !== 0;
  return _o = 0, e;
}
function Pt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Oe === null ? he.memoizedState = Oe = e : Oe = Oe.next = e, Oe;
}
function gt() {
  if (Ce === null) {
    var e = he.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Ce.next;
  var t = Oe === null ? he.memoizedState : Oe.next;
  if (t !== null) Oe = t, Ce = e;
  else {
    if (e === null) throw Error(N(310));
    Ce = e, e = { memoizedState: Ce.memoizedState, baseState: Ce.baseState, baseQueue: Ce.baseQueue, queue: Ce.queue, next: null }, Oe === null ? he.memoizedState = Oe = e : Oe = Oe.next = e;
  }
  return Oe;
}
function Oo(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ll(e) {
  var t = gt(), n = t.queue;
  if (n === null) throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = Ce, o = r.baseQueue, i = n.pending;
  if (i !== null) {
    if (o !== null) {
      var s = o.next;
      o.next = i.next, i.next = s;
    }
    r.baseQueue = o = i, n.pending = null;
  }
  if (o !== null) {
    i = o.next, r = r.baseState;
    var l = s = null, a = null, u = i;
    do {
      var f = u.lane;
      if ((Rn & f) === f) a !== null && (a = a.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var d = {
          lane: f,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        a === null ? (l = a = d, s = r) : a = a.next = d, he.lanes |= f, Mn |= f;
      }
      u = u.next;
    } while (u !== null && u !== i);
    a === null ? s = r : a.next = l, _t(r, t.memoizedState) || (qe = !0), t.memoizedState = r, t.baseState = s, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    o = e;
    do
      i = o.lane, he.lanes |= i, Mn |= i, o = o.next;
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function al(e) {
  var t = gt(), n = t.queue;
  if (n === null) throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, o = n.pending, i = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var s = o = o.next;
    do
      i = e(i, s.action), s = s.next;
    while (s !== o);
    _t(i, t.memoizedState) || (qe = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
  }
  return [i, r];
}
function Qd() {
}
function qd(e, t) {
  var n = he, r = gt(), o = t(), i = !_t(r.memoizedState, o);
  if (i && (r.memoizedState = o, qe = !0), r = r.queue, fu(Xd.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Oe !== null && Oe.memoizedState.tag & 1) {
    if (n.flags |= 2048, To(9, Yd.bind(null, n, r, o, t), void 0, null), Te === null) throw Error(N(349));
    Rn & 30 || Gd(n, t, o);
  }
  return o;
}
function Gd(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = he.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, he.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Yd(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Jd(t) && Zd(e);
}
function Xd(e, t, n) {
  return n(function() {
    Jd(t) && Zd(e);
  });
}
function Jd(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !_t(e, n);
  } catch {
    return !0;
  }
}
function Zd(e) {
  var t = Bt(e, 1);
  t !== null && Et(t, e, 1, -1);
}
function Oc(e) {
  var t = Pt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Oo, lastRenderedState: e }, t.queue = e, e = e.dispatch = N0.bind(null, he, e), [t.memoizedState, e];
}
function To(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = he.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, he.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function eh() {
  return gt().memoizedState;
}
function vi(e, t, n, r) {
  var o = Pt();
  he.flags |= e, o.memoizedState = To(1 | t, n, void 0, r === void 0 ? null : r);
}
function us(e, t, n, r) {
  var o = gt();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (Ce !== null) {
    var s = Ce.memoizedState;
    if (i = s.destroy, r !== null && au(r, s.deps)) {
      o.memoizedState = To(t, n, i, r);
      return;
    }
  }
  he.flags |= e, o.memoizedState = To(1 | t, n, i, r);
}
function Tc(e, t) {
  return vi(8390656, 8, e, t);
}
function fu(e, t) {
  return us(2048, 8, e, t);
}
function th(e, t) {
  return us(4, 2, e, t);
}
function nh(e, t) {
  return us(4, 4, e, t);
}
function rh(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function oh(e, t, n) {
  return n = n != null ? n.concat([e]) : null, us(4, 4, rh.bind(null, t, e), n);
}
function du() {
}
function ih(e, t) {
  var n = gt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && au(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function sh(e, t) {
  var n = gt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && au(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function lh(e, t, n) {
  return Rn & 21 ? (_t(n, t) || (n = dd(), he.lanes |= n, Mn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, qe = !0), e.memoizedState = n);
}
function D0(e, t) {
  var n = oe;
  oe = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = sl.transition;
  sl.transition = {};
  try {
    e(!1), t();
  } finally {
    oe = n, sl.transition = r;
  }
}
function ah() {
  return gt().memoizedState;
}
function P0(e, t, n) {
  var r = fn(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, uh(e)) ch(t, n);
  else if (n = Wd(e, t, n, r), n !== null) {
    var o = Be();
    Et(n, e, r, o), fh(n, t, r);
  }
}
function N0(e, t, n) {
  var r = fn(e), o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (uh(e)) ch(t, o);
  else {
    var i = e.alternate;
    if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
      var s = t.lastRenderedState, l = i(s, n);
      if (o.hasEagerState = !0, o.eagerState = l, _t(l, s)) {
        var a = t.interleaved;
        a === null ? (o.next = o, ru(t)) : (o.next = a.next, a.next = o), t.interleaved = o;
        return;
      }
    } catch {
    } finally {
    }
    n = Wd(e, t, o, r), n !== null && (o = Be(), Et(n, e, r, o), fh(n, t, r));
  }
}
function uh(e) {
  var t = e.alternate;
  return e === he || t !== null && t === he;
}
function ch(e, t) {
  io = Hi = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function fh(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ha(e, n);
  }
}
var Wi = { readContext: pt, useCallback: je, useContext: je, useEffect: je, useImperativeHandle: je, useInsertionEffect: je, useLayoutEffect: je, useMemo: je, useReducer: je, useRef: je, useState: je, useDebugValue: je, useDeferredValue: je, useTransition: je, useMutableSource: je, useSyncExternalStore: je, useId: je, unstable_isNewReconciler: !1 }, I0 = { readContext: pt, useCallback: function(e, t) {
  return Pt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: pt, useEffect: Tc, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, vi(
    4194308,
    4,
    rh.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return vi(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return vi(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Pt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Pt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = P0.bind(null, he, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Pt();
  return e = { current: e }, t.memoizedState = e;
}, useState: Oc, useDebugValue: du, useDeferredValue: function(e) {
  return Pt().memoizedState = e;
}, useTransition: function() {
  var e = Oc(!1), t = e[0];
  return e = D0.bind(null, e[1]), Pt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = he, o = Pt();
  if (ce) {
    if (n === void 0) throw Error(N(407));
    n = n();
  } else {
    if (n = t(), Te === null) throw Error(N(349));
    Rn & 30 || Gd(r, t, n);
  }
  o.memoizedState = n;
  var i = { value: n, getSnapshot: t };
  return o.queue = i, Tc(Xd.bind(
    null,
    r,
    i,
    e
  ), [e]), r.flags |= 2048, To(9, Yd.bind(null, r, i, n, t), void 0, null), n;
}, useId: function() {
  var e = Pt(), t = Te.identifierPrefix;
  if (ce) {
    var n = Ft, r = At;
    n = (r & ~(1 << 32 - xt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = _o++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = T0++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, L0 = {
  readContext: pt,
  useCallback: ih,
  useContext: pt,
  useEffect: fu,
  useImperativeHandle: oh,
  useInsertionEffect: th,
  useLayoutEffect: nh,
  useMemo: sh,
  useReducer: ll,
  useRef: eh,
  useState: function() {
    return ll(Oo);
  },
  useDebugValue: du,
  useDeferredValue: function(e) {
    var t = gt();
    return lh(t, Ce.memoizedState, e);
  },
  useTransition: function() {
    var e = ll(Oo)[0], t = gt().memoizedState;
    return [e, t];
  },
  useMutableSource: Qd,
  useSyncExternalStore: qd,
  useId: ah,
  unstable_isNewReconciler: !1
}, j0 = { readContext: pt, useCallback: ih, useContext: pt, useEffect: fu, useImperativeHandle: oh, useInsertionEffect: th, useLayoutEffect: nh, useMemo: sh, useReducer: al, useRef: eh, useState: function() {
  return al(Oo);
}, useDebugValue: du, useDeferredValue: function(e) {
  var t = gt();
  return Ce === null ? t.memoizedState = e : lh(t, Ce.memoizedState, e);
}, useTransition: function() {
  var e = al(Oo)[0], t = gt().memoizedState;
  return [e, t];
}, useMutableSource: Qd, useSyncExternalStore: qd, useId: ah, unstable_isNewReconciler: !1 };
function yt(e, t) {
  if (e && e.defaultProps) {
    t = pe({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ia(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : pe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var cs = { isMounted: function(e) {
  return (e = e._reactInternals) ? zn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Be(), o = fn(e), i = zt(r, o);
  i.payload = t, n != null && (i.callback = n), t = un(e, i, o), t !== null && (Et(t, e, o, r), gi(t, e, o));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Be(), o = fn(e), i = zt(r, o);
  i.tag = 1, i.payload = t, n != null && (i.callback = n), t = un(e, i, o), t !== null && (Et(t, e, o, r), gi(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Be(), r = fn(e), o = zt(n, r);
  o.tag = 2, t != null && (o.callback = t), t = un(e, o, r), t !== null && (Et(t, e, r, n), gi(t, e, r));
} };
function Dc(e, t, n, r, o, i, s) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, s) : t.prototype && t.prototype.isPureReactComponent ? !So(n, r) || !So(o, i) : !0;
}
function dh(e, t, n) {
  var r = !1, o = gn, i = t.contextType;
  return typeof i == "object" && i !== null ? i = pt(i) : (o = Ye(t) ? Ln : Ae.current, r = t.contextTypes, i = (r = r != null) ? Sr(e, o) : gn), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = cs, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = i), t;
}
function Pc(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && cs.enqueueReplaceState(t, t.state, null);
}
function sa(e, t, n, r) {
  var o = e.stateNode;
  o.props = n, o.state = e.memoizedState, o.refs = {}, ou(e);
  var i = t.contextType;
  typeof i == "object" && i !== null ? o.context = pt(i) : (i = Ye(t) ? Ln : Ae.current, o.context = Sr(e, i)), o.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (ia(e, t, i, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && cs.enqueueReplaceState(o, o.state, null), Ui(e, n, o, r), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function xr(e, t) {
  try {
    var n = "", r = t;
    do
      n += lg(r), r = r.return;
    while (r);
    var o = n;
  } catch (i) {
    o = `
Error generating stack: ` + i.message + `
` + i.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function ul(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function la(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var R0 = typeof WeakMap == "function" ? WeakMap : Map;
function hh(e, t, n) {
  n = zt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ki || (Ki = !0, va = r), la(e, t);
  }, n;
}
function ph(e, t, n) {
  n = zt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    n.payload = function() {
      return r(o);
    }, n.callback = function() {
      la(e, t);
    };
  }
  var i = e.stateNode;
  return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
    la(e, t), typeof r != "function" && (cn === null ? cn = /* @__PURE__ */ new Set([this]) : cn.add(this));
    var s = t.stack;
    this.componentDidCatch(t.value, { componentStack: s !== null ? s : "" });
  }), n;
}
function Nc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new R0();
    var o = /* @__PURE__ */ new Set();
    r.set(t, o);
  } else o = r.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), r.set(t, o));
  o.has(n) || (o.add(n), e = q0.bind(null, e, t, n), t.then(e, e));
}
function Ic(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Lc(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = zt(-1, 1), t.tag = 2, un(n, t, 1))), n.lanes |= 1), e);
}
var M0 = Wt.ReactCurrentOwner, qe = !1;
function Ue(e, t, n, r) {
  t.child = e === null ? Hd(t, null, n, r) : Cr(t, e.child, n, r);
}
function jc(e, t, n, r, o) {
  n = n.render;
  var i = t.ref;
  return gr(t, o), r = uu(e, t, n, r, i, o), n = cu(), e !== null && !qe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Ht(e, t, o)) : (ce && n && Xa(t), t.flags |= 1, Ue(e, t, r, o), t.child);
}
function Rc(e, t, n, r, o) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" && !wu(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, gh(e, t, i, r, o)) : (e = Ci(n.type, null, r, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (i = e.child, !(e.lanes & o)) {
    var s = i.memoizedProps;
    if (n = n.compare, n = n !== null ? n : So, n(s, r) && e.ref === t.ref) return Ht(e, t, o);
  }
  return t.flags |= 1, e = dn(i, r), e.ref = t.ref, e.return = t, t.child = e;
}
function gh(e, t, n, r, o) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (So(i, r) && e.ref === t.ref) if (qe = !1, t.pendingProps = r = i, (e.lanes & o) !== 0) e.flags & 131072 && (qe = !0);
    else return t.lanes = e.lanes, Ht(e, t, o);
  }
  return aa(e, t, n, r, o);
}
function mh(e, t, n) {
  var r = t.pendingProps, o = r.children, i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, se(cr, tt), tt |= n;
  else {
    if (!(n & 1073741824)) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, se(cr, tt), tt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, se(cr, tt), tt |= r;
  }
  else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, se(cr, tt), tt |= r;
  return Ue(e, t, o, n), t.child;
}
function vh(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function aa(e, t, n, r, o) {
  var i = Ye(n) ? Ln : Ae.current;
  return i = Sr(t, i), gr(t, o), n = uu(e, t, n, r, i, o), r = cu(), e !== null && !qe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Ht(e, t, o)) : (ce && r && Xa(t), t.flags |= 1, Ue(e, t, n, o), t.child);
}
function Mc(e, t, n, r, o) {
  if (Ye(n)) {
    var i = !0;
    bi(t);
  } else i = !1;
  if (gr(t, o), t.stateNode === null) yi(e, t), dh(t, n, r), sa(t, n, r, o), r = !0;
  else if (e === null) {
    var s = t.stateNode, l = t.memoizedProps;
    s.props = l;
    var a = s.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = pt(u) : (u = Ye(n) ? Ln : Ae.current, u = Sr(t, u));
    var f = n.getDerivedStateFromProps, d = typeof f == "function" || typeof s.getSnapshotBeforeUpdate == "function";
    d || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== u) && Pc(t, s, r, u), Jt = !1;
    var c = t.memoizedState;
    s.state = c, Ui(t, r, s, o), a = t.memoizedState, l !== r || c !== a || Ge.current || Jt ? (typeof f == "function" && (ia(t, n, f, r), a = t.memoizedState), (l = Jt || Dc(t, n, l, r, c, a, u)) ? (d || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), s.props = r, s.state = a, s.context = u, r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    s = t.stateNode, Vd(e, t), l = t.memoizedProps, u = t.type === t.elementType ? l : yt(t.type, l), s.props = u, d = t.pendingProps, c = s.context, a = n.contextType, typeof a == "object" && a !== null ? a = pt(a) : (a = Ye(n) ? Ln : Ae.current, a = Sr(t, a));
    var v = n.getDerivedStateFromProps;
    (f = typeof v == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== d || c !== a) && Pc(t, s, r, a), Jt = !1, c = t.memoizedState, s.state = c, Ui(t, r, s, o);
    var m = t.memoizedState;
    l !== d || c !== m || Ge.current || Jt ? (typeof v == "function" && (ia(t, n, v, r), m = t.memoizedState), (u = Jt || Dc(t, n, u, r, c, m, a) || !1) ? (f || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, m, a), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, m, a)), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && c === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), s.props = r, s.state = m, s.context = a, r = u) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && c === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return ua(e, t, n, r, i, o);
}
function ua(e, t, n, r, o, i) {
  vh(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return o && wc(t, n, !1), Ht(e, t, i);
  r = t.stateNode, M0.current = t;
  var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && s ? (t.child = Cr(t, e.child, null, i), t.child = Cr(t, null, l, i)) : Ue(e, t, l, i), t.memoizedState = r.state, o && wc(t, n, !0), t.child;
}
function yh(e) {
  var t = e.stateNode;
  t.pendingContext ? Sc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Sc(e, t.context, !1), iu(e, t.containerInfo);
}
function bc(e, t, n, r, o) {
  return wr(), Za(o), t.flags |= 256, Ue(e, t, n, r), t.child;
}
var ca = { dehydrated: null, treeContext: null, retryLane: 0 };
function fa(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Sh(e, t, n) {
  var r = t.pendingProps, o = de.current, i = !1, s = (t.flags & 128) !== 0, l;
  if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), l ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), se(de, o & 1), e === null)
    return ra(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (s = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, s = { mode: "hidden", children: s }, !(r & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = s) : i = hs(s, r, 0, null), e = Nn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = fa(n), t.memoizedState = ca, e) : hu(t, s));
  if (o = e.memoizedState, o !== null && (l = o.dehydrated, l !== null)) return b0(e, t, s, r, l, o, n);
  if (i) {
    i = r.fallback, s = t.mode, o = e.child, l = o.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(s & 1) && t.child !== o ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = dn(o, a), r.subtreeFlags = o.subtreeFlags & 14680064), l !== null ? i = dn(l, i) : (i = Nn(i, s, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, s = e.child.memoizedState, s = s === null ? fa(n) : { baseLanes: s.baseLanes | n, cachePool: null, transitions: s.transitions }, i.memoizedState = s, i.childLanes = e.childLanes & ~n, t.memoizedState = ca, r;
  }
  return i = e.child, e = i.sibling, r = dn(i, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function hu(e, t) {
  return t = hs({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ei(e, t, n, r) {
  return r !== null && Za(r), Cr(t, e.child, null, n), e = hu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function b0(e, t, n, r, o, i, s) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = ul(Error(N(422))), ei(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, o = t.mode, r = hs({ mode: "visible", children: r.children }, o, 0, null), i = Nn(i, o, s, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, t.mode & 1 && Cr(t, e.child, null, s), t.child.memoizedState = fa(s), t.memoizedState = ca, i);
  if (!(t.mode & 1)) return ei(e, t, s, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
    return r = l, i = Error(N(419)), r = ul(i, r, void 0), ei(e, t, s, r);
  }
  if (l = (s & e.childLanes) !== 0, qe || l) {
    if (r = Te, r !== null) {
      switch (s & -s) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      o = o & (r.suspendedLanes | s) ? 0 : o, o !== 0 && o !== i.retryLane && (i.retryLane = o, Bt(e, o), Et(r, e, o, -1));
    }
    return Su(), r = ul(Error(N(421))), ei(e, t, s, r);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = G0.bind(null, e), o._reactRetry = t, null) : (e = i.treeContext, nt = an(o.nextSibling), rt = t, ce = !0, Ct = null, e !== null && (ut[ct++] = At, ut[ct++] = Ft, ut[ct++] = jn, At = e.id, Ft = e.overflow, jn = t), t = hu(t, r.children), t.flags |= 4096, t);
}
function Ac(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), oa(e.return, t, n);
}
function cl(e, t, n, r, o) {
  var i = e.memoizedState;
  i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: o } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = o);
}
function wh(e, t, n) {
  var r = t.pendingProps, o = r.revealOrder, i = r.tail;
  if (Ue(e, t, r.children, n), r = de.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Ac(e, n, t);
      else if (e.tag === 19) Ac(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (se(de, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (o) {
    case "forwards":
      for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && Bi(e) === null && (o = n), n = n.sibling;
      n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), cl(t, !1, o, n, i);
      break;
    case "backwards":
      for (n = null, o = t.child, t.child = null; o !== null; ) {
        if (e = o.alternate, e !== null && Bi(e) === null) {
          t.child = o;
          break;
        }
        e = o.sibling, o.sibling = n, n = o, o = e;
      }
      cl(t, !0, n, null, i);
      break;
    case "together":
      cl(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function yi(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Ht(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Mn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(N(153));
  if (t.child !== null) {
    for (e = t.child, n = dn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = dn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function A0(e, t, n) {
  switch (t.tag) {
    case 3:
      yh(t), wr();
      break;
    case 5:
      Kd(t);
      break;
    case 1:
      Ye(t.type) && bi(t);
      break;
    case 4:
      iu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, o = t.memoizedProps.value;
      se(zi, r._currentValue), r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (se(de, de.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Sh(e, t, n) : (se(de, de.current & 1), e = Ht(e, t, n), e !== null ? e.sibling : null);
      se(de, de.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return wh(e, t, n);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), se(de, de.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, mh(e, t, n);
  }
  return Ht(e, t, n);
}
var Ch, da, kh, xh;
Ch = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
da = function() {
};
kh = function(e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode, Dn(jt.current);
    var i = null;
    switch (n) {
      case "input":
        o = Rl(e, o), r = Rl(e, r), i = [];
        break;
      case "select":
        o = pe({}, o, { value: void 0 }), r = pe({}, r, { value: void 0 }), i = [];
        break;
      case "textarea":
        o = Al(e, o), r = Al(e, r), i = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ri);
    }
    zl(n, r);
    var s;
    n = null;
    for (u in o) if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null) if (u === "style") {
      var l = o[u];
      for (s in l) l.hasOwnProperty(s) && (n || (n = {}), n[s] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (fo.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (l = o != null ? o[u] : void 0, r.hasOwnProperty(u) && a !== l && (a != null || l != null)) if (u === "style") if (l) {
        for (s in l) !l.hasOwnProperty(s) || a && a.hasOwnProperty(s) || (n || (n = {}), n[s] = "");
        for (s in a) a.hasOwnProperty(s) && l[s] !== a[s] && (n || (n = {}), n[s] = a[s]);
      } else n || (i || (i = []), i.push(
        u,
        n
      )), n = a;
      else u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (i = i || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (i = i || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (fo.hasOwnProperty(u) ? (a != null && u === "onScroll" && le("scroll", e), i || l === a || (i = [])) : (i = i || []).push(u, a));
    }
    n && (i = i || []).push("style", n);
    var u = i;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
xh = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Wr(e, t) {
  if (!ce) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function Re(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags & 14680064, r |= o.flags & 14680064, o.return = e, o = o.sibling;
  else for (o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, o.return = e, o = o.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function F0(e, t, n) {
  var r = t.pendingProps;
  switch (Ja(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Re(t), null;
    case 1:
      return Ye(t.type) && Mi(), Re(t), null;
    case 3:
      return r = t.stateNode, kr(), ae(Ge), ae(Ae), lu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Jo(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ct !== null && (wa(Ct), Ct = null))), da(e, t), Re(t), null;
    case 5:
      su(t);
      var o = Dn(Eo.current);
      if (n = t.type, e !== null && t.stateNode != null) kh(e, t, n, r, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(N(166));
          return Re(t), null;
        }
        if (e = Dn(jt.current), Jo(t)) {
          r = t.stateNode, n = t.type;
          var i = t.memoizedProps;
          switch (r[It] = t, r[ko] = i, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              le("cancel", r), le("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              le("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < Jr.length; o++) le(Jr[o], r);
              break;
            case "source":
              le("error", r);
              break;
            case "img":
            case "image":
            case "link":
              le(
                "error",
                r
              ), le("load", r);
              break;
            case "details":
              le("toggle", r);
              break;
            case "input":
              Ku(r, i), le("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!i.multiple }, le("invalid", r);
              break;
            case "textarea":
              qu(r, i), le("invalid", r);
          }
          zl(n, i), o = null;
          for (var s in i) if (i.hasOwnProperty(s)) {
            var l = i[s];
            s === "children" ? typeof l == "string" ? r.textContent !== l && (i.suppressHydrationWarning !== !0 && Xo(r.textContent, l, e), o = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (i.suppressHydrationWarning !== !0 && Xo(
              r.textContent,
              l,
              e
            ), o = ["children", "" + l]) : fo.hasOwnProperty(s) && l != null && s === "onScroll" && le("scroll", r);
          }
          switch (n) {
            case "input":
              Ho(r), Qu(r, i, !0);
              break;
            case "textarea":
              Ho(r), Gu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = Ri);
          }
          r = o, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          s = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Xf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, { is: r.is }) : (e = s.createElement(n), n === "select" && (s = e, r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n), e[It] = t, e[ko] = r, Ch(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (s = $l(n, r), n) {
              case "dialog":
                le("cancel", e), le("close", e), o = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                le("load", e), o = r;
                break;
              case "video":
              case "audio":
                for (o = 0; o < Jr.length; o++) le(Jr[o], e);
                o = r;
                break;
              case "source":
                le("error", e), o = r;
                break;
              case "img":
              case "image":
              case "link":
                le(
                  "error",
                  e
                ), le("load", e), o = r;
                break;
              case "details":
                le("toggle", e), o = r;
                break;
              case "input":
                Ku(e, r), o = Rl(e, r), le("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, o = pe({}, r, { value: void 0 }), le("invalid", e);
                break;
              case "textarea":
                qu(e, r), o = Al(e, r), le("invalid", e);
                break;
              default:
                o = r;
            }
            zl(n, o), l = o;
            for (i in l) if (l.hasOwnProperty(i)) {
              var a = l[i];
              i === "style" ? ed(e, a) : i === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && Jf(e, a)) : i === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && ho(e, a) : typeof a == "number" && ho(e, "" + a) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (fo.hasOwnProperty(i) ? a != null && i === "onScroll" && le("scroll", e) : a != null && Aa(e, i, a, s));
            }
            switch (n) {
              case "input":
                Ho(e), Qu(e, r, !1);
                break;
              case "textarea":
                Ho(e), Gu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + pn(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, i = r.value, i != null ? fr(e, !!r.multiple, i, !1) : r.defaultValue != null && fr(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Ri);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return Re(t), null;
    case 6:
      if (e && t.stateNode != null) xh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(N(166));
        if (n = Dn(Eo.current), Dn(jt.current), Jo(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[It] = t, (i = r.nodeValue !== n) && (e = rt, e !== null)) switch (e.tag) {
            case 3:
              Xo(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Xo(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          i && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[It] = t, t.stateNode = r;
      }
      return Re(t), null;
    case 13:
      if (ae(de), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (ce && nt !== null && t.mode & 1 && !(t.flags & 128)) Ud(), wr(), t.flags |= 98560, i = !1;
        else if (i = Jo(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!i) throw Error(N(318));
            if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(N(317));
            i[It] = t;
          } else wr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Re(t), i = !1;
        } else Ct !== null && (wa(Ct), Ct = null), i = !0;
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || de.current & 1 ? ke === 0 && (ke = 3) : Su())), t.updateQueue !== null && (t.flags |= 4), Re(t), null);
    case 4:
      return kr(), da(e, t), e === null && wo(t.stateNode.containerInfo), Re(t), null;
    case 10:
      return nu(t.type._context), Re(t), null;
    case 17:
      return Ye(t.type) && Mi(), Re(t), null;
    case 19:
      if (ae(de), i = t.memoizedState, i === null) return Re(t), null;
      if (r = (t.flags & 128) !== 0, s = i.rendering, s === null) if (r) Wr(i, !1);
      else {
        if (ke !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (s = Bi(e), s !== null) {
            for (t.flags |= 128, Wr(i, !1), r = s.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, s = i.alternate, s === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = s.childLanes, i.lanes = s.lanes, i.child = s.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = s.memoizedProps, i.memoizedState = s.memoizedState, i.updateQueue = s.updateQueue, i.type = s.type, e = s.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return se(de, de.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        i.tail !== null && me() > Er && (t.flags |= 128, r = !0, Wr(i, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Bi(s), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Wr(i, !0), i.tail === null && i.tailMode === "hidden" && !s.alternate && !ce) return Re(t), null;
        } else 2 * me() - i.renderingStartTime > Er && n !== 1073741824 && (t.flags |= 128, r = !0, Wr(i, !1), t.lanes = 4194304);
        i.isBackwards ? (s.sibling = t.child, t.child = s) : (n = i.last, n !== null ? n.sibling = s : t.child = s, i.last = s);
      }
      return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = me(), t.sibling = null, n = de.current, se(de, r ? n & 1 | 2 : n & 1), t) : (Re(t), null);
    case 22:
    case 23:
      return yu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? tt & 1073741824 && (Re(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Re(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(N(156, t.tag));
}
function z0(e, t) {
  switch (Ja(t), t.tag) {
    case 1:
      return Ye(t.type) && Mi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return kr(), ae(Ge), ae(Ae), lu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return su(t), null;
    case 13:
      if (ae(de), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(N(340));
        wr();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return ae(de), null;
    case 4:
      return kr(), null;
    case 10:
      return nu(t.type._context), null;
    case 22:
    case 23:
      return yu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ti = !1, be = !1, $0 = typeof WeakSet == "function" ? WeakSet : Set, b = null;
function ur(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    ge(e, t, r);
  }
  else n.current = null;
}
function ha(e, t, n) {
  try {
    n();
  } catch (r) {
    ge(e, t, r);
  }
}
var Fc = !1;
function U0(e, t) {
  if (Yl = Ii, e = Dd(), Ya(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var o = r.anchorOffset, i = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, i.nodeType;
        } catch {
          n = null;
          break e;
        }
        var s = 0, l = -1, a = -1, u = 0, f = 0, d = e, c = null;
        t: for (; ; ) {
          for (var v; d !== n || o !== 0 && d.nodeType !== 3 || (l = s + o), d !== i || r !== 0 && d.nodeType !== 3 || (a = s + r), d.nodeType === 3 && (s += d.nodeValue.length), (v = d.firstChild) !== null; )
            c = d, d = v;
          for (; ; ) {
            if (d === e) break t;
            if (c === n && ++u === o && (l = s), c === i && ++f === r && (a = s), (v = d.nextSibling) !== null) break;
            d = c, c = d.parentNode;
          }
          d = v;
        }
        n = l === -1 || a === -1 ? null : { start: l, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Xl = { focusedElem: e, selectionRange: n }, Ii = !1, b = t; b !== null; ) if (t = b, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, b = e;
  else for (; b !== null; ) {
    t = b;
    try {
      var m = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (m !== null) {
            var S = m.memoizedProps, O = m.memoizedState, g = t.stateNode, h = g.getSnapshotBeforeUpdate(t.elementType === t.type ? S : yt(t.type, S), O);
            g.__reactInternalSnapshotBeforeUpdate = h;
          }
          break;
        case 3:
          var y = t.stateNode.containerInfo;
          y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(N(163));
      }
    } catch (C) {
      ge(t, t.return, C);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, b = e;
      break;
    }
    b = t.return;
  }
  return m = Fc, Fc = !1, m;
}
function so(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var i = o.destroy;
        o.destroy = void 0, i !== void 0 && ha(t, n, i);
      }
      o = o.next;
    } while (o !== r);
  }
}
function fs(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function pa(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Eh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Eh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[It], delete t[ko], delete t[ea], delete t[x0], delete t[E0])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function _h(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function zc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || _h(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ga(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ri));
  else if (r !== 4 && (e = e.child, e !== null)) for (ga(e, t, n), e = e.sibling; e !== null; ) ga(e, t, n), e = e.sibling;
}
function ma(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (ma(e, t, n), e = e.sibling; e !== null; ) ma(e, t, n), e = e.sibling;
}
var Pe = null, St = !1;
function qt(e, t, n) {
  for (n = n.child; n !== null; ) Oh(e, t, n), n = n.sibling;
}
function Oh(e, t, n) {
  if (Lt && typeof Lt.onCommitFiberUnmount == "function") try {
    Lt.onCommitFiberUnmount(rs, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      be || ur(n, t);
    case 6:
      var r = Pe, o = St;
      Pe = null, qt(e, t, n), Pe = r, St = o, Pe !== null && (St ? (e = Pe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pe.removeChild(n.stateNode));
      break;
    case 18:
      Pe !== null && (St ? (e = Pe, n = n.stateNode, e.nodeType === 8 ? rl(e.parentNode, n) : e.nodeType === 1 && rl(e, n), vo(e)) : rl(Pe, n.stateNode));
      break;
    case 4:
      r = Pe, o = St, Pe = n.stateNode.containerInfo, St = !0, qt(e, t, n), Pe = r, St = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!be && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        o = r = r.next;
        do {
          var i = o, s = i.destroy;
          i = i.tag, s !== void 0 && (i & 2 || i & 4) && ha(n, t, s), o = o.next;
        } while (o !== r);
      }
      qt(e, t, n);
      break;
    case 1:
      if (!be && (ur(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (l) {
        ge(n, t, l);
      }
      qt(e, t, n);
      break;
    case 21:
      qt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (be = (r = be) || n.memoizedState !== null, qt(e, t, n), be = r) : qt(e, t, n);
      break;
    default:
      qt(e, t, n);
  }
}
function $c(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new $0()), t.forEach(function(r) {
      var o = Y0.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(o, o));
    });
  }
}
function vt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var o = n[r];
    try {
      var i = e, s = t, l = s;
      e: for (; l !== null; ) {
        switch (l.tag) {
          case 5:
            Pe = l.stateNode, St = !1;
            break e;
          case 3:
            Pe = l.stateNode.containerInfo, St = !0;
            break e;
          case 4:
            Pe = l.stateNode.containerInfo, St = !0;
            break e;
        }
        l = l.return;
      }
      if (Pe === null) throw Error(N(160));
      Oh(i, s, o), Pe = null, St = !1;
      var a = o.alternate;
      a !== null && (a.return = null), o.return = null;
    } catch (u) {
      ge(o, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Th(t, e), t = t.sibling;
}
function Th(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (vt(t, e), Dt(e), r & 4) {
        try {
          so(3, e, e.return), fs(3, e);
        } catch (S) {
          ge(e, e.return, S);
        }
        try {
          so(5, e, e.return);
        } catch (S) {
          ge(e, e.return, S);
        }
      }
      break;
    case 1:
      vt(t, e), Dt(e), r & 512 && n !== null && ur(n, n.return);
      break;
    case 5:
      if (vt(t, e), Dt(e), r & 512 && n !== null && ur(n, n.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          ho(o, "");
        } catch (S) {
          ge(e, e.return, S);
        }
      }
      if (r & 4 && (o = e.stateNode, o != null)) {
        var i = e.memoizedProps, s = n !== null ? n.memoizedProps : i, l = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          l === "input" && i.type === "radio" && i.name != null && Gf(o, i), $l(l, s);
          var u = $l(l, i);
          for (s = 0; s < a.length; s += 2) {
            var f = a[s], d = a[s + 1];
            f === "style" ? ed(o, d) : f === "dangerouslySetInnerHTML" ? Jf(o, d) : f === "children" ? ho(o, d) : Aa(o, f, d, u);
          }
          switch (l) {
            case "input":
              Ml(o, i);
              break;
            case "textarea":
              Yf(o, i);
              break;
            case "select":
              var c = o._wrapperState.wasMultiple;
              o._wrapperState.wasMultiple = !!i.multiple;
              var v = i.value;
              v != null ? fr(o, !!i.multiple, v, !1) : c !== !!i.multiple && (i.defaultValue != null ? fr(
                o,
                !!i.multiple,
                i.defaultValue,
                !0
              ) : fr(o, !!i.multiple, i.multiple ? [] : "", !1));
          }
          o[ko] = i;
        } catch (S) {
          ge(e, e.return, S);
        }
      }
      break;
    case 6:
      if (vt(t, e), Dt(e), r & 4) {
        if (e.stateNode === null) throw Error(N(162));
        o = e.stateNode, i = e.memoizedProps;
        try {
          o.nodeValue = i;
        } catch (S) {
          ge(e, e.return, S);
        }
      }
      break;
    case 3:
      if (vt(t, e), Dt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        vo(t.containerInfo);
      } catch (S) {
        ge(e, e.return, S);
      }
      break;
    case 4:
      vt(t, e), Dt(e);
      break;
    case 13:
      vt(t, e), Dt(e), o = e.child, o.flags & 8192 && (i = o.memoizedState !== null, o.stateNode.isHidden = i, !i || o.alternate !== null && o.alternate.memoizedState !== null || (mu = me())), r & 4 && $c(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (be = (u = be) || f, vt(t, e), be = u) : vt(t, e), Dt(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !f && e.mode & 1) for (b = e, f = e.child; f !== null; ) {
          for (d = b = f; b !== null; ) {
            switch (c = b, v = c.child, c.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                so(4, c, c.return);
                break;
              case 1:
                ur(c, c.return);
                var m = c.stateNode;
                if (typeof m.componentWillUnmount == "function") {
                  r = c, n = c.return;
                  try {
                    t = r, m.props = t.memoizedProps, m.state = t.memoizedState, m.componentWillUnmount();
                  } catch (S) {
                    ge(r, n, S);
                  }
                }
                break;
              case 5:
                ur(c, c.return);
                break;
              case 22:
                if (c.memoizedState !== null) {
                  Bc(d);
                  continue;
                }
            }
            v !== null ? (v.return = c, b = v) : Bc(d);
          }
          f = f.sibling;
        }
        e: for (f = null, d = e; ; ) {
          if (d.tag === 5) {
            if (f === null) {
              f = d;
              try {
                o = d.stateNode, u ? (i = o.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (l = d.stateNode, a = d.memoizedProps.style, s = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = Zf("display", s));
              } catch (S) {
                ge(e, e.return, S);
              }
            }
          } else if (d.tag === 6) {
            if (f === null) try {
              d.stateNode.nodeValue = u ? "" : d.memoizedProps;
            } catch (S) {
              ge(e, e.return, S);
            }
          } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
            d.child.return = d, d = d.child;
            continue;
          }
          if (d === e) break e;
          for (; d.sibling === null; ) {
            if (d.return === null || d.return === e) break e;
            f === d && (f = null), d = d.return;
          }
          f === d && (f = null), d.sibling.return = d.return, d = d.sibling;
        }
      }
      break;
    case 19:
      vt(t, e), Dt(e), r & 4 && $c(e);
      break;
    case 21:
      break;
    default:
      vt(
        t,
        e
      ), Dt(e);
  }
}
function Dt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (_h(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(N(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (ho(o, ""), r.flags &= -33);
          var i = zc(e);
          ma(e, i, o);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo, l = zc(e);
          ga(e, l, s);
          break;
        default:
          throw Error(N(161));
      }
    } catch (a) {
      ge(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function B0(e, t, n) {
  b = e, Dh(e);
}
function Dh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; b !== null; ) {
    var o = b, i = o.child;
    if (o.tag === 22 && r) {
      var s = o.memoizedState !== null || ti;
      if (!s) {
        var l = o.alternate, a = l !== null && l.memoizedState !== null || be;
        l = ti;
        var u = be;
        if (ti = s, (be = a) && !u) for (b = o; b !== null; ) s = b, a = s.child, s.tag === 22 && s.memoizedState !== null ? Hc(o) : a !== null ? (a.return = s, b = a) : Hc(o);
        for (; i !== null; ) b = i, Dh(i), i = i.sibling;
        b = o, ti = l, be = u;
      }
      Uc(e);
    } else o.subtreeFlags & 8772 && i !== null ? (i.return = o, b = i) : Uc(e);
  }
}
function Uc(e) {
  for (; b !== null; ) {
    var t = b;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            be || fs(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !be) if (n === null) r.componentDidMount();
            else {
              var o = t.elementType === t.type ? n.memoizedProps : yt(t.type, n.memoizedProps);
              r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var i = t.updateQueue;
            i !== null && _c(t, i, r);
            break;
          case 3:
            var s = t.updateQueue;
            if (s !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              _c(t, s, n);
            }
            break;
          case 5:
            var l = t.stateNode;
            if (n === null && t.flags & 4) {
              n = l;
              var a = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a.autoFocus && n.focus();
                  break;
                case "img":
                  a.src && (n.src = a.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var u = t.alternate;
              if (u !== null) {
                var f = u.memoizedState;
                if (f !== null) {
                  var d = f.dehydrated;
                  d !== null && vo(d);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(N(163));
        }
        be || t.flags & 512 && pa(t);
      } catch (c) {
        ge(t, t.return, c);
      }
    }
    if (t === e) {
      b = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, b = n;
      break;
    }
    b = t.return;
  }
}
function Bc(e) {
  for (; b !== null; ) {
    var t = b;
    if (t === e) {
      b = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, b = n;
      break;
    }
    b = t.return;
  }
}
function Hc(e) {
  for (; b !== null; ) {
    var t = b;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            fs(4, t);
          } catch (a) {
            ge(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              ge(t, o, a);
            }
          }
          var i = t.return;
          try {
            pa(t);
          } catch (a) {
            ge(t, i, a);
          }
          break;
        case 5:
          var s = t.return;
          try {
            pa(t);
          } catch (a) {
            ge(t, s, a);
          }
      }
    } catch (a) {
      ge(t, t.return, a);
    }
    if (t === e) {
      b = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return, b = l;
      break;
    }
    b = t.return;
  }
}
var H0 = Math.ceil, Vi = Wt.ReactCurrentDispatcher, pu = Wt.ReactCurrentOwner, ht = Wt.ReactCurrentBatchConfig, Z = 0, Te = null, ye = null, Ne = 0, tt = 0, cr = vn(0), ke = 0, Do = null, Mn = 0, ds = 0, gu = 0, lo = null, Qe = null, mu = 0, Er = 1 / 0, Mt = null, Ki = !1, va = null, cn = null, ni = !1, rn = null, Qi = 0, ao = 0, ya = null, Si = -1, wi = 0;
function Be() {
  return Z & 6 ? me() : Si !== -1 ? Si : Si = me();
}
function fn(e) {
  return e.mode & 1 ? Z & 2 && Ne !== 0 ? Ne & -Ne : O0.transition !== null ? (wi === 0 && (wi = dd()), wi) : (e = oe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Sd(e.type)), e) : 1;
}
function Et(e, t, n, r) {
  if (50 < ao) throw ao = 0, ya = null, Error(N(185));
  jo(e, n, r), (!(Z & 2) || e !== Te) && (e === Te && (!(Z & 2) && (ds |= n), ke === 4 && tn(e, Ne)), Xe(e, r), n === 1 && Z === 0 && !(t.mode & 1) && (Er = me() + 500, as && yn()));
}
function Xe(e, t) {
  var n = e.callbackNode;
  Og(e, t);
  var r = Ni(e, e === Te ? Ne : 0);
  if (r === 0) n !== null && Ju(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Ju(n), t === 1) e.tag === 0 ? _0(Wc.bind(null, e)) : Fd(Wc.bind(null, e)), C0(function() {
      !(Z & 6) && yn();
    }), n = null;
    else {
      switch (hd(r)) {
        case 1:
          n = Ba;
          break;
        case 4:
          n = cd;
          break;
        case 16:
          n = Pi;
          break;
        case 536870912:
          n = fd;
          break;
        default:
          n = Pi;
      }
      n = bh(n, Ph.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Ph(e, t) {
  if (Si = -1, wi = 0, Z & 6) throw Error(N(327));
  var n = e.callbackNode;
  if (mr() && e.callbackNode !== n) return null;
  var r = Ni(e, e === Te ? Ne : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = qi(e, r);
  else {
    t = r;
    var o = Z;
    Z |= 2;
    var i = Ih();
    (Te !== e || Ne !== t) && (Mt = null, Er = me() + 500, Pn(e, t));
    do
      try {
        K0();
        break;
      } catch (l) {
        Nh(e, l);
      }
    while (!0);
    tu(), Vi.current = i, Z = o, ye !== null ? t = 0 : (Te = null, Ne = 0, t = ke);
  }
  if (t !== 0) {
    if (t === 2 && (o = Vl(e), o !== 0 && (r = o, t = Sa(e, o))), t === 1) throw n = Do, Pn(e, 0), tn(e, r), Xe(e, me()), n;
    if (t === 6) tn(e, r);
    else {
      if (o = e.current.alternate, !(r & 30) && !W0(o) && (t = qi(e, r), t === 2 && (i = Vl(e), i !== 0 && (r = i, t = Sa(e, i))), t === 1)) throw n = Do, Pn(e, 0), tn(e, r), Xe(e, me()), n;
      switch (e.finishedWork = o, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(N(345));
        case 2:
          _n(e, Qe, Mt);
          break;
        case 3:
          if (tn(e, r), (r & 130023424) === r && (t = mu + 500 - me(), 10 < t)) {
            if (Ni(e, 0) !== 0) break;
            if (o = e.suspendedLanes, (o & r) !== r) {
              Be(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = Zl(_n.bind(null, e, Qe, Mt), t);
            break;
          }
          _n(e, Qe, Mt);
          break;
        case 4:
          if (tn(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var s = 31 - xt(r);
            i = 1 << s, s = t[s], s > o && (o = s), r &= ~i;
          }
          if (r = o, r = me() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * H0(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Zl(_n.bind(null, e, Qe, Mt), r);
            break;
          }
          _n(e, Qe, Mt);
          break;
        case 5:
          _n(e, Qe, Mt);
          break;
        default:
          throw Error(N(329));
      }
    }
  }
  return Xe(e, me()), e.callbackNode === n ? Ph.bind(null, e) : null;
}
function Sa(e, t) {
  var n = lo;
  return e.current.memoizedState.isDehydrated && (Pn(e, t).flags |= 256), e = qi(e, t), e !== 2 && (t = Qe, Qe = n, t !== null && wa(t)), e;
}
function wa(e) {
  Qe === null ? Qe = e : Qe.push.apply(Qe, e);
}
function W0(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var o = n[r], i = o.getSnapshot;
        o = o.value;
        try {
          if (!_t(i(), o)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function tn(e, t) {
  for (t &= ~gu, t &= ~ds, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - xt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Wc(e) {
  if (Z & 6) throw Error(N(327));
  mr();
  var t = Ni(e, 0);
  if (!(t & 1)) return Xe(e, me()), null;
  var n = qi(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Vl(e);
    r !== 0 && (t = r, n = Sa(e, r));
  }
  if (n === 1) throw n = Do, Pn(e, 0), tn(e, t), Xe(e, me()), n;
  if (n === 6) throw Error(N(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, _n(e, Qe, Mt), Xe(e, me()), null;
}
function vu(e, t) {
  var n = Z;
  Z |= 1;
  try {
    return e(t);
  } finally {
    Z = n, Z === 0 && (Er = me() + 500, as && yn());
  }
}
function bn(e) {
  rn !== null && rn.tag === 0 && !(Z & 6) && mr();
  var t = Z;
  Z |= 1;
  var n = ht.transition, r = oe;
  try {
    if (ht.transition = null, oe = 1, e) return e();
  } finally {
    oe = r, ht.transition = n, Z = t, !(Z & 6) && yn();
  }
}
function yu() {
  tt = cr.current, ae(cr);
}
function Pn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, w0(n)), ye !== null) for (n = ye.return; n !== null; ) {
    var r = n;
    switch (Ja(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Mi();
        break;
      case 3:
        kr(), ae(Ge), ae(Ae), lu();
        break;
      case 5:
        su(r);
        break;
      case 4:
        kr();
        break;
      case 13:
        ae(de);
        break;
      case 19:
        ae(de);
        break;
      case 10:
        nu(r.type._context);
        break;
      case 22:
      case 23:
        yu();
    }
    n = n.return;
  }
  if (Te = e, ye = e = dn(e.current, null), Ne = tt = t, ke = 0, Do = null, gu = ds = Mn = 0, Qe = lo = null, Tn !== null) {
    for (t = 0; t < Tn.length; t++) if (n = Tn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var o = r.next, i = n.pending;
      if (i !== null) {
        var s = i.next;
        i.next = o, r.next = s;
      }
      n.pending = r;
    }
    Tn = null;
  }
  return e;
}
function Nh(e, t) {
  do {
    var n = ye;
    try {
      if (tu(), mi.current = Wi, Hi) {
        for (var r = he.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), r = r.next;
        }
        Hi = !1;
      }
      if (Rn = 0, Oe = Ce = he = null, io = !1, _o = 0, pu.current = null, n === null || n.return === null) {
        ke = 1, Do = t, ye = null;
        break;
      }
      e: {
        var i = e, s = n.return, l = n, a = t;
        if (t = Ne, l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var u = a, f = l, d = f.tag;
          if (!(f.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var c = f.alternate;
            c ? (f.updateQueue = c.updateQueue, f.memoizedState = c.memoizedState, f.lanes = c.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var v = Ic(s);
          if (v !== null) {
            v.flags &= -257, Lc(v, s, l, i, t), v.mode & 1 && Nc(i, u, t), t = v, a = u;
            var m = t.updateQueue;
            if (m === null) {
              var S = /* @__PURE__ */ new Set();
              S.add(a), t.updateQueue = S;
            } else m.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              Nc(i, u, t), Su();
              break e;
            }
            a = Error(N(426));
          }
        } else if (ce && l.mode & 1) {
          var O = Ic(s);
          if (O !== null) {
            !(O.flags & 65536) && (O.flags |= 256), Lc(O, s, l, i, t), Za(xr(a, l));
            break e;
          }
        }
        i = a = xr(a, l), ke !== 4 && (ke = 2), lo === null ? lo = [i] : lo.push(i), i = s;
        do {
          switch (i.tag) {
            case 3:
              i.flags |= 65536, t &= -t, i.lanes |= t;
              var g = hh(i, a, t);
              Ec(i, g);
              break e;
            case 1:
              l = a;
              var h = i.type, y = i.stateNode;
              if (!(i.flags & 128) && (typeof h.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (cn === null || !cn.has(y)))) {
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var C = ph(i, l, t);
                Ec(i, C);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      jh(n);
    } catch (P) {
      t = P, ye === n && n !== null && (ye = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Ih() {
  var e = Vi.current;
  return Vi.current = Wi, e === null ? Wi : e;
}
function Su() {
  (ke === 0 || ke === 3 || ke === 2) && (ke = 4), Te === null || !(Mn & 268435455) && !(ds & 268435455) || tn(Te, Ne);
}
function qi(e, t) {
  var n = Z;
  Z |= 2;
  var r = Ih();
  (Te !== e || Ne !== t) && (Mt = null, Pn(e, t));
  do
    try {
      V0();
      break;
    } catch (o) {
      Nh(e, o);
    }
  while (!0);
  if (tu(), Z = n, Vi.current = r, ye !== null) throw Error(N(261));
  return Te = null, Ne = 0, ke;
}
function V0() {
  for (; ye !== null; ) Lh(ye);
}
function K0() {
  for (; ye !== null && !vg(); ) Lh(ye);
}
function Lh(e) {
  var t = Mh(e.alternate, e, tt);
  e.memoizedProps = e.pendingProps, t === null ? jh(e) : ye = t, pu.current = null;
}
function jh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = z0(n, t), n !== null) {
        n.flags &= 32767, ye = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        ke = 6, ye = null;
        return;
      }
    } else if (n = F0(n, t, tt), n !== null) {
      ye = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ye = t;
      return;
    }
    ye = t = e;
  } while (t !== null);
  ke === 0 && (ke = 5);
}
function _n(e, t, n) {
  var r = oe, o = ht.transition;
  try {
    ht.transition = null, oe = 1, Q0(e, t, n, r);
  } finally {
    ht.transition = o, oe = r;
  }
  return null;
}
function Q0(e, t, n, r) {
  do
    mr();
  while (rn !== null);
  if (Z & 6) throw Error(N(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(N(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var i = n.lanes | n.childLanes;
  if (Tg(e, i), e === Te && (ye = Te = null, Ne = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ni || (ni = !0, bh(Pi, function() {
    return mr(), null;
  })), i = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || i) {
    i = ht.transition, ht.transition = null;
    var s = oe;
    oe = 1;
    var l = Z;
    Z |= 4, pu.current = null, U0(e, n), Th(n, e), h0(Xl), Ii = !!Yl, Xl = Yl = null, e.current = n, B0(n), yg(), Z = l, oe = s, ht.transition = i;
  } else e.current = n;
  if (ni && (ni = !1, rn = e, Qi = o), i = e.pendingLanes, i === 0 && (cn = null), Cg(n.stateNode), Xe(e, me()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], r(o.value, { componentStack: o.stack, digest: o.digest });
  if (Ki) throw Ki = !1, e = va, va = null, e;
  return Qi & 1 && e.tag !== 0 && mr(), i = e.pendingLanes, i & 1 ? e === ya ? ao++ : (ao = 0, ya = e) : ao = 0, yn(), null;
}
function mr() {
  if (rn !== null) {
    var e = hd(Qi), t = ht.transition, n = oe;
    try {
      if (ht.transition = null, oe = 16 > e ? 16 : e, rn === null) var r = !1;
      else {
        if (e = rn, rn = null, Qi = 0, Z & 6) throw Error(N(331));
        var o = Z;
        for (Z |= 4, b = e.current; b !== null; ) {
          var i = b, s = i.child;
          if (b.flags & 16) {
            var l = i.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var u = l[a];
                for (b = u; b !== null; ) {
                  var f = b;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      so(8, f, i);
                  }
                  var d = f.child;
                  if (d !== null) d.return = f, b = d;
                  else for (; b !== null; ) {
                    f = b;
                    var c = f.sibling, v = f.return;
                    if (Eh(f), f === u) {
                      b = null;
                      break;
                    }
                    if (c !== null) {
                      c.return = v, b = c;
                      break;
                    }
                    b = v;
                  }
                }
              }
              var m = i.alternate;
              if (m !== null) {
                var S = m.child;
                if (S !== null) {
                  m.child = null;
                  do {
                    var O = S.sibling;
                    S.sibling = null, S = O;
                  } while (S !== null);
                }
              }
              b = i;
            }
          }
          if (i.subtreeFlags & 2064 && s !== null) s.return = i, b = s;
          else e: for (; b !== null; ) {
            if (i = b, i.flags & 2048) switch (i.tag) {
              case 0:
              case 11:
              case 15:
                so(9, i, i.return);
            }
            var g = i.sibling;
            if (g !== null) {
              g.return = i.return, b = g;
              break e;
            }
            b = i.return;
          }
        }
        var h = e.current;
        for (b = h; b !== null; ) {
          s = b;
          var y = s.child;
          if (s.subtreeFlags & 2064 && y !== null) y.return = s, b = y;
          else e: for (s = h; b !== null; ) {
            if (l = b, l.flags & 2048) try {
              switch (l.tag) {
                case 0:
                case 11:
                case 15:
                  fs(9, l);
              }
            } catch (P) {
              ge(l, l.return, P);
            }
            if (l === s) {
              b = null;
              break e;
            }
            var C = l.sibling;
            if (C !== null) {
              C.return = l.return, b = C;
              break e;
            }
            b = l.return;
          }
        }
        if (Z = o, yn(), Lt && typeof Lt.onPostCommitFiberRoot == "function") try {
          Lt.onPostCommitFiberRoot(rs, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      oe = n, ht.transition = t;
    }
  }
  return !1;
}
function Vc(e, t, n) {
  t = xr(n, t), t = hh(e, t, 1), e = un(e, t, 1), t = Be(), e !== null && (jo(e, 1, t), Xe(e, t));
}
function ge(e, t, n) {
  if (e.tag === 3) Vc(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Vc(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (cn === null || !cn.has(r))) {
        e = xr(n, e), e = ph(t, e, 1), t = un(t, e, 1), e = Be(), t !== null && (jo(t, 1, e), Xe(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function q0(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Be(), e.pingedLanes |= e.suspendedLanes & n, Te === e && (Ne & n) === n && (ke === 4 || ke === 3 && (Ne & 130023424) === Ne && 500 > me() - mu ? Pn(e, 0) : gu |= n), Xe(e, t);
}
function Rh(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ko, Ko <<= 1, !(Ko & 130023424) && (Ko = 4194304)) : t = 1);
  var n = Be();
  e = Bt(e, t), e !== null && (jo(e, t, n), Xe(e, n));
}
function G0(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Rh(e, n);
}
function Y0(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(N(314));
  }
  r !== null && r.delete(t), Rh(e, n);
}
var Mh;
Mh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ge.current) qe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return qe = !1, A0(e, t, n);
    qe = !!(e.flags & 131072);
  }
  else qe = !1, ce && t.flags & 1048576 && zd(t, Fi, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      yi(e, t), e = t.pendingProps;
      var o = Sr(t, Ae.current);
      gr(t, n), o = uu(null, t, r, e, o, n);
      var i = cu();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ye(r) ? (i = !0, bi(t)) : i = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, ou(t), o.updater = cs, t.stateNode = o, o._reactInternals = t, sa(t, r, e, n), t = ua(null, t, r, !0, i, n)) : (t.tag = 0, ce && i && Xa(t), Ue(null, t, o, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (yi(e, t), e = t.pendingProps, o = r._init, r = o(r._payload), t.type = r, o = t.tag = J0(r), e = yt(r, e), o) {
          case 0:
            t = aa(null, t, r, e, n);
            break e;
          case 1:
            t = Mc(null, t, r, e, n);
            break e;
          case 11:
            t = jc(null, t, r, e, n);
            break e;
          case 14:
            t = Rc(null, t, r, yt(r.type, e), n);
            break e;
        }
        throw Error(N(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : yt(r, o), aa(e, t, r, o, n);
    case 1:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : yt(r, o), Mc(e, t, r, o, n);
    case 3:
      e: {
        if (yh(t), e === null) throw Error(N(387));
        r = t.pendingProps, i = t.memoizedState, o = i.element, Vd(e, t), Ui(t, r, null, n);
        var s = t.memoizedState;
        if (r = s.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: s.cache, pendingSuspenseBoundaries: s.pendingSuspenseBoundaries, transitions: s.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
          o = xr(Error(N(423)), t), t = bc(e, t, r, n, o);
          break e;
        } else if (r !== o) {
          o = xr(Error(N(424)), t), t = bc(e, t, r, n, o);
          break e;
        } else for (nt = an(t.stateNode.containerInfo.firstChild), rt = t, ce = !0, Ct = null, n = Hd(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (wr(), r === o) {
            t = Ht(e, t, n);
            break e;
          }
          Ue(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Kd(t), e === null && ra(t), r = t.type, o = t.pendingProps, i = e !== null ? e.memoizedProps : null, s = o.children, Jl(r, o) ? s = null : i !== null && Jl(r, i) && (t.flags |= 32), vh(e, t), Ue(e, t, s, n), t.child;
    case 6:
      return e === null && ra(t), null;
    case 13:
      return Sh(e, t, n);
    case 4:
      return iu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Cr(t, null, r, n) : Ue(e, t, r, n), t.child;
    case 11:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : yt(r, o), jc(e, t, r, o, n);
    case 7:
      return Ue(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ue(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ue(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, o = t.pendingProps, i = t.memoizedProps, s = o.value, se(zi, r._currentValue), r._currentValue = s, i !== null) if (_t(i.value, s)) {
          if (i.children === o.children && !Ge.current) {
            t = Ht(e, t, n);
            break e;
          }
        } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
          var l = i.dependencies;
          if (l !== null) {
            s = i.child;
            for (var a = l.firstContext; a !== null; ) {
              if (a.context === r) {
                if (i.tag === 1) {
                  a = zt(-1, n & -n), a.tag = 2;
                  var u = i.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var f = u.pending;
                    f === null ? a.next = a : (a.next = f.next, f.next = a), u.pending = a;
                  }
                }
                i.lanes |= n, a = i.alternate, a !== null && (a.lanes |= n), oa(
                  i.return,
                  n,
                  t
                ), l.lanes |= n;
                break;
              }
              a = a.next;
            }
          } else if (i.tag === 10) s = i.type === t.type ? null : i.child;
          else if (i.tag === 18) {
            if (s = i.return, s === null) throw Error(N(341));
            s.lanes |= n, l = s.alternate, l !== null && (l.lanes |= n), oa(s, n, t), s = i.sibling;
          } else s = i.child;
          if (s !== null) s.return = i;
          else for (s = i; s !== null; ) {
            if (s === t) {
              s = null;
              break;
            }
            if (i = s.sibling, i !== null) {
              i.return = s.return, s = i;
              break;
            }
            s = s.return;
          }
          i = s;
        }
        Ue(e, t, o.children, n), t = t.child;
      }
      return t;
    case 9:
      return o = t.type, r = t.pendingProps.children, gr(t, n), o = pt(o), r = r(o), t.flags |= 1, Ue(e, t, r, n), t.child;
    case 14:
      return r = t.type, o = yt(r, t.pendingProps), o = yt(r.type, o), Rc(e, t, r, o, n);
    case 15:
      return gh(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : yt(r, o), yi(e, t), t.tag = 1, Ye(r) ? (e = !0, bi(t)) : e = !1, gr(t, n), dh(t, r, o), sa(t, r, o, n), ua(null, t, r, !0, e, n);
    case 19:
      return wh(e, t, n);
    case 22:
      return mh(e, t, n);
  }
  throw Error(N(156, t.tag));
};
function bh(e, t) {
  return ud(e, t);
}
function X0(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function dt(e, t, n, r) {
  return new X0(e, t, n, r);
}
function wu(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function J0(e) {
  if (typeof e == "function") return wu(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === za) return 11;
    if (e === $a) return 14;
  }
  return 2;
}
function dn(e, t) {
  var n = e.alternate;
  return n === null ? (n = dt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Ci(e, t, n, r, o, i) {
  var s = 2;
  if (r = e, typeof e == "function") wu(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else e: switch (e) {
    case er:
      return Nn(n.children, o, i, t);
    case Fa:
      s = 8, o |= 8;
      break;
    case Nl:
      return e = dt(12, n, t, o | 2), e.elementType = Nl, e.lanes = i, e;
    case Il:
      return e = dt(13, n, t, o), e.elementType = Il, e.lanes = i, e;
    case Ll:
      return e = dt(19, n, t, o), e.elementType = Ll, e.lanes = i, e;
    case Kf:
      return hs(n, o, i, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Wf:
          s = 10;
          break e;
        case Vf:
          s = 9;
          break e;
        case za:
          s = 11;
          break e;
        case $a:
          s = 14;
          break e;
        case Xt:
          s = 16, r = null;
          break e;
      }
      throw Error(N(130, e == null ? e : typeof e, ""));
  }
  return t = dt(s, n, t, o), t.elementType = e, t.type = r, t.lanes = i, t;
}
function Nn(e, t, n, r) {
  return e = dt(7, e, r, t), e.lanes = n, e;
}
function hs(e, t, n, r) {
  return e = dt(22, e, r, t), e.elementType = Kf, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function fl(e, t, n) {
  return e = dt(6, e, null, t), e.lanes = n, e;
}
function dl(e, t, n) {
  return t = dt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Z0(e, t, n, r, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ks(0), this.expirationTimes = Ks(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ks(0), this.identifierPrefix = r, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function Cu(e, t, n, r, o, i, s, l, a) {
  return e = new Z0(e, t, n, l, a), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = dt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ou(i), e;
}
function em(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Zn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Ah(e) {
  if (!e) return gn;
  e = e._reactInternals;
  e: {
    if (zn(e) !== e || e.tag !== 1) throw Error(N(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ye(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(N(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ye(n)) return Ad(e, n, t);
  }
  return t;
}
function Fh(e, t, n, r, o, i, s, l, a) {
  return e = Cu(n, r, !0, e, o, i, s, l, a), e.context = Ah(null), n = e.current, r = Be(), o = fn(n), i = zt(r, o), i.callback = t ?? null, un(n, i, o), e.current.lanes = o, jo(e, o, r), Xe(e, r), e;
}
function ps(e, t, n, r) {
  var o = t.current, i = Be(), s = fn(o);
  return n = Ah(n), t.context === null ? t.context = n : t.pendingContext = n, t = zt(i, s), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = un(o, t, s), e !== null && (Et(e, o, s, i), gi(e, o, s)), s;
}
function Gi(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Kc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ku(e, t) {
  Kc(e, t), (e = e.alternate) && Kc(e, t);
}
function tm() {
  return null;
}
var zh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function xu(e) {
  this._internalRoot = e;
}
gs.prototype.render = xu.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(N(409));
  ps(e, t, null, null);
};
gs.prototype.unmount = xu.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    bn(function() {
      ps(null, e, null, null);
    }), t[Ut] = null;
  }
};
function gs(e) {
  this._internalRoot = e;
}
gs.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = md();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < en.length && t !== 0 && t < en[n].priority; n++) ;
    en.splice(n, 0, e), n === 0 && yd(e);
  }
};
function Eu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ms(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Qc() {
}
function nm(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var i = r;
      r = function() {
        var u = Gi(s);
        i.call(u);
      };
    }
    var s = Fh(t, r, e, 0, null, !1, !1, "", Qc);
    return e._reactRootContainer = s, e[Ut] = s.current, wo(e.nodeType === 8 ? e.parentNode : e), bn(), s;
  }
  for (; o = e.lastChild; ) e.removeChild(o);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var u = Gi(a);
      l.call(u);
    };
  }
  var a = Cu(e, 0, !1, null, null, !1, !1, "", Qc);
  return e._reactRootContainer = a, e[Ut] = a.current, wo(e.nodeType === 8 ? e.parentNode : e), bn(function() {
    ps(t, a, n, r);
  }), a;
}
function vs(e, t, n, r, o) {
  var i = n._reactRootContainer;
  if (i) {
    var s = i;
    if (typeof o == "function") {
      var l = o;
      o = function() {
        var a = Gi(s);
        l.call(a);
      };
    }
    ps(t, s, e, o);
  } else s = nm(n, t, e, o, r);
  return Gi(s);
}
pd = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Xr(t.pendingLanes);
        n !== 0 && (Ha(t, n | 1), Xe(t, me()), !(Z & 6) && (Er = me() + 500, yn()));
      }
      break;
    case 13:
      bn(function() {
        var r = Bt(e, 1);
        if (r !== null) {
          var o = Be();
          Et(r, e, 1, o);
        }
      }), ku(e, 1);
  }
};
Wa = function(e) {
  if (e.tag === 13) {
    var t = Bt(e, 134217728);
    if (t !== null) {
      var n = Be();
      Et(t, e, 134217728, n);
    }
    ku(e, 134217728);
  }
};
gd = function(e) {
  if (e.tag === 13) {
    var t = fn(e), n = Bt(e, t);
    if (n !== null) {
      var r = Be();
      Et(n, e, t, r);
    }
    ku(e, t);
  }
};
md = function() {
  return oe;
};
vd = function(e, t) {
  var n = oe;
  try {
    return oe = e, t();
  } finally {
    oe = n;
  }
};
Bl = function(e, t, n) {
  switch (t) {
    case "input":
      if (Ml(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = ls(r);
            if (!o) throw Error(N(90));
            qf(r), Ml(r, o);
          }
        }
      }
      break;
    case "textarea":
      Yf(e, n);
      break;
    case "select":
      t = n.value, t != null && fr(e, !!n.multiple, t, !1);
  }
};
rd = vu;
od = bn;
var rm = { usingClientEntryPoint: !1, Events: [Mo, or, ls, td, nd, vu] }, Vr = { findFiberByHostInstance: On, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, om = { bundleType: Vr.bundleType, version: Vr.version, rendererPackageName: Vr.rendererPackageName, rendererConfig: Vr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Wt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = ld(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Vr.findFiberByHostInstance || tm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ri = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ri.isDisabled && ri.supportsFiber) try {
    rs = ri.inject(om), Lt = ri;
  } catch {
  }
}
it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = rm;
it.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Eu(t)) throw Error(N(200));
  return em(e, t, null, n);
};
it.createRoot = function(e, t) {
  if (!Eu(e)) throw Error(N(299));
  var n = !1, r = "", o = zh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Cu(e, 1, !1, null, null, n, !1, r, o), e[Ut] = t.current, wo(e.nodeType === 8 ? e.parentNode : e), new xu(t);
};
it.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(N(188)) : (e = Object.keys(e).join(","), Error(N(268, e)));
  return e = ld(t), e = e === null ? null : e.stateNode, e;
};
it.flushSync = function(e) {
  return bn(e);
};
it.hydrate = function(e, t, n) {
  if (!ms(t)) throw Error(N(200));
  return vs(null, e, t, !0, n);
};
it.hydrateRoot = function(e, t, n) {
  if (!Eu(e)) throw Error(N(405));
  var r = n != null && n.hydratedSources || null, o = !1, i = "", s = zh;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = Fh(t, null, e, 1, n ?? null, o, !1, i, s), e[Ut] = t.current, wo(e), r) for (e = 0; e < r.length; e++) n = r[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
    n,
    o
  );
  return new gs(t);
};
it.render = function(e, t, n) {
  if (!ms(t)) throw Error(N(200));
  return vs(null, e, t, !1, n);
};
it.unmountComponentAtNode = function(e) {
  if (!ms(e)) throw Error(N(40));
  return e._reactRootContainer ? (bn(function() {
    vs(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Ut] = null;
    });
  }), !0) : !1;
};
it.unstable_batchedUpdates = vu;
it.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ms(n)) throw Error(N(200));
  if (e == null || e._reactInternals === void 0) throw Error(N(38));
  return vs(e, t, n, !1, r);
};
it.version = "18.3.1-next-f1338f8080-20240426";
function $h() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($h);
    } catch (e) {
      console.error(e);
    }
}
$h(), $f.exports = it;
var im = $f.exports, Uh, qc = im;
Uh = qc.createRoot, qc.hydrateRoot;
var Sn = class extends Error {
  constructor(t) {
    super(t.message);
    re(this, "status");
    re(this, "url");
    re(this, "requestId");
    re(this, "payload");
    re(this, "code");
    Object.setPrototypeOf(this, new.target.prototype), this.name = t.name ?? "PluginFetchError", this.url = t.url, this.requestId = t.requestId, this.status = t.status, this.payload = t.payload, this.code = t.code;
  }
}, sm = class extends Sn {
  constructor(e) {
    super({ ...e, name: "PluginAuthError" });
  }
}, lm = class extends Sn {
  constructor(e) {
    super({ ...e, name: "PluginForbiddenError" });
  }
}, am = class extends Sn {
  constructor(e) {
    super({ ...e, name: "PluginNotFoundError" });
  }
}, um = class extends Sn {
  constructor(e) {
    super({ ...e, name: "PluginValidationError" });
  }
}, cm = class extends Sn {
  constructor(e) {
    super({ ...e, name: "PluginRateLimitError" });
  }
}, fm = class extends Sn {
  constructor(e) {
    super({ ...e, name: "PluginServerError" });
  }
}, oi = class extends Sn {
  constructor(e) {
    super({ ...e, name: "PluginNetworkError" });
  }
}, Bh = class extends Sn {
  constructor(e) {
    super({ ...e, name: "PluginResponseError" });
  }
}, wt = class extends Error {
  constructor(e) {
    super(e), Object.setPrototypeOf(this, new.target.prototype), this.name = "PluginStorageError";
  }
}, hl = class extends wt {
  constructor(e = "plugin.storage: quota exceeded for this instance") {
    super(e), Object.setPrototypeOf(this, new.target.prototype), this.name = "PluginStorageQuotaError";
  }
}, Jn = class extends Error {
  constructor(e) {
    super(e), Object.setPrototypeOf(this, new.target.prototype), this.name = "PluginFetchInputError";
  }
}, dm = "0.1.0";
function Gc(e) {
  return new Promise((t) => setTimeout(t, e));
}
function hm() {
  const e = globalThis.crypto;
  return e != null && e.randomUUID ? e.randomUUID() : `req_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}
function pm(e) {
  if (!e || typeof e != "string")
    throw new Jn(
      "plugin.fetch: path must be a non-empty string"
    );
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e) || e.startsWith("//"))
    throw new Jn(
      "plugin.fetch: absolute URLs are not allowed; use a relative path like '/tasks'"
    );
  if (!e.startsWith("/"))
    throw new Jn("plugin.fetch: path must start with '/'");
  if (e.includes("\\"))
    throw new Jn(
      "plugin.fetch: backslashes are not allowed in paths"
    );
  if (e.includes("/../") || e.endsWith("/..") || e.startsWith("/.."))
    throw new Jn(
      "plugin.fetch: path traversal ('..') is not allowed"
    );
}
function gm(e, t) {
  return `${e.replace(/\/+$/, "")}${t}`;
}
function Hh(e) {
  return e ? e.toLowerCase().includes("application/json") : !1;
}
async function mm(e) {
  try {
    return await e.json();
  } catch {
    return;
  }
}
function vm(e) {
  if (!e || typeof e != "object") return {};
  const t = e, n = typeof t.message == "string" ? t.message : void 0, r = typeof t.code == "string" ? t.code : void 0;
  return { message: n, code: r };
}
function ym(e) {
  const { status: t, url: n, requestId: r, payload: o } = e, { message: i, code: s } = vm(o), l = i ?? `Request failed with status ${t}`;
  return t === 401 ? new sm({
    message: l,
    url: n,
    requestId: r,
    status: t,
    payload: o,
    code: s
  }) : t === 403 ? new lm({
    message: l,
    url: n,
    requestId: r,
    status: t,
    payload: o,
    code: s
  }) : t === 404 ? new am({
    message: l,
    url: n,
    requestId: r,
    status: t,
    payload: o,
    code: s
  }) : t === 429 ? new cm({
    message: l,
    url: n,
    requestId: r,
    status: t,
    payload: o,
    code: s
  }) : t === 400 || t === 422 ? new um({
    message: l,
    url: n,
    requestId: r,
    status: t,
    payload: o,
    code: s
  }) : t >= 500 ? new fm({
    message: l,
    url: n,
    requestId: r,
    status: t,
    payload: o,
    code: s
  }) : new Bh({
    message: l,
    url: n,
    requestId: r,
    status: t,
    payload: o,
    code: s
  });
}
function Yc(e) {
  const { attempt: t, max: n, method: r, status: o, networkError: i, allowNonIdempotent: s } = e;
  if (t >= n) return !1;
  const l = r.toUpperCase();
  return !(l === "GET" || l === "HEAD" || l === "PUT" || l === "DELETE" || l === "OPTIONS") && !s ? !1 : !!(i || o === 502 || o === 503 || o === 504);
}
async function Sm(e, t) {
  if (t === "none") return;
  if (e.status === 204) return null;
  if (t === "blob") return await e.blob();
  if (t === "text") return await e.text();
  const n = e.headers.get("content-type");
  if (Hh(n))
    return await e.json();
  throw new Error("NON_JSON");
}
function wm(e) {
  const t = e, n = t == null ? void 0 : t.logger, r = typeof (n == null ? void 0 : n.error) == "function" ? n.error.bind(n) : console.error.bind(console), o = typeof (n == null ? void 0 : n.warn) == "function" ? n.warn.bind(n) : console.warn.bind(console), i = typeof (n == null ? void 0 : n.info) == "function" ? n.info.bind(n) : console.info.bind(console), s = typeof (n == null ? void 0 : n.debug) == "function" ? n.debug.bind(n) : console.debug.bind(console);
  return { error: r, warn: o, info: i, debug: s };
}
function Cm(e) {
  const t = String((e == null ? void 0 : e.message) ?? e ?? "").toLowerCase();
  return t.includes("cors") ? {
    code: "CORS",
    hint: "Browser blocked the response due to CORS policy/preflight."
  } : t.includes("mixed content") ? {
    code: "DNS_OR_TLS",
    hint: "Mixed content (HTTPS page calling HTTP API) or blocked by browser."
  } : t.includes("ssl") || t.includes("tls") || t.includes("certificate") ? {
    code: "DNS_OR_TLS",
    hint: "TLS/SSL handshake or certificate issue."
  } : t.includes("dns") || t.includes("name not resolved") || t.includes("not known") ? {
    code: "DNS_OR_TLS",
    hint: "DNS resolution failure or invalid hostname."
  } : {
    code: "UNREACHABLE",
    hint: "Server unreachable (network down, CORS, DNS, firewall, or connection issue)."
  };
}
function km(e) {
  const t = wm(e);
  return async function(r, o = {}) {
    var y, C, P;
    pm(r);
    const i = gm(e.apiBase, r), s = o.requestId ?? hm();
    if (o.json !== void 0 && o.body !== void 0)
      throw new Jn(
        "plugin.fetch: provide either 'json' or 'body', not both"
      );
    const l = (o.method ?? "GET").toUpperCase(), a = o.expect ?? "json", u = o.timeoutMs ?? 3e4, f = ((y = o.retry) == null ? void 0 : y.count) ?? 0, d = ((C = o.retry) == null ? void 0 : C.backoffMs) ?? 250;
    if (typeof navigator < "u" && navigator && navigator.onLine === !1) {
      const D = { navigatorOnLine: !1 };
      throw t.error("[plugin.fetch] OFFLINE", { url: i, requestId: s, method: l, payload: D }), new oi({
        message: "Client appears to be offline (navigator.onLine=false)",
        url: i,
        requestId: s,
        payload: D,
        code: "OFFLINE"
      });
    }
    const c = new Headers(o.headers ?? {});
    !c.has("Authorization") && e.token && c.set("Authorization", `Bearer ${e.token}`), c.set("X-Ensera-Plugin", e.featureSlug), c.set("X-Ensera-Instance", e.instanceId), c.set("X-Ensera-SDK", dm), c.set("X-Request-Id", s);
    let v = o.body;
    o.json !== void 0 && (v = JSON.stringify(o.json), c.has("Content-Type") || c.set("Content-Type", "application/json")), c.has("Accept") || c.set("Accept", "application/json");
    const m = new AbortController();
    let S = !1;
    const O = setTimeout(() => {
      S = !0, m.abort();
    }, u), g = o.signal, h = () => m.abort();
    g && (g.aborted ? m.abort() : g.addEventListener("abort", h, { once: !0 }));
    try {
      let D, j = !1;
      for (let H = 0; H <= f; H++) {
        j = !1;
        try {
          const L = await fetch(i, {
            ...o,
            method: l,
            headers: c,
            body: v,
            signal: m.signal
          });
          if (D = L.status, !L.ok) {
            const F = L.headers.get("content-type"), A = Hh(F) ? await mm(L) : await L.text().catch(() => {
            });
            if (Yc({
              attempt: H,
              max: f,
              method: l,
              status: L.status,
              networkError: !1,
              allowNonIdempotent: !1
              // keep conservative; caller can override by using retry only on GET
            })) {
              t.warn("[plugin.fetch] retrying http error", {
                url: i,
                requestId: s,
                method: l,
                attempt: H,
                status: L.status
              }), await Gc(d * (H + 1));
              continue;
            }
            const ee = ym({
              status: L.status,
              url: i,
              requestId: s,
              payload: A
            });
            throw t.error("[plugin.fetch] http error", {
              url: i,
              requestId: s,
              method: l,
              status: L.status,
              payload: A,
              errorName: ee == null ? void 0 : ee.name
            }), ee;
          }
          let G;
          try {
            G = await Sm(L, a);
          } catch (F) {
            if ((F == null ? void 0 : F.message) === "NON_JSON") {
              const A = await L.text().catch(() => {
              }), $ = new Bh({
                message: "Expected JSON response but received non-JSON content",
                url: i,
                requestId: s,
                status: L.status,
                payload: A,
                code: "NON_JSON_RESPONSE"
              });
              throw t.error("[plugin.fetch] non-json response", {
                url: i,
                requestId: s,
                method: l,
                status: L.status,
                payload: A
              }), $;
            }
            throw F;
          }
          return (P = t.debug) == null || P.call(t, "[plugin.fetch] success", {
            url: i,
            requestId: s,
            method: l,
            status: L.status
          }), {
            data: G,
            status: L.status,
            headers: L.headers,
            url: i,
            requestId: s
          };
        } catch (L) {
          if (m.signal.aborted) {
            const $ = S ? "TIMEOUT" : "ABORTED", ee = S ? "Request timed out" : "Request aborted";
            throw t.error("[plugin.fetch] aborted", {
              url: i,
              requestId: s,
              method: l,
              attempt: H,
              code: $,
              timeoutMs: u,
              originalError: String((L == null ? void 0 : L.message) ?? L)
            }), new oi({
              message: ee,
              url: i,
              requestId: s,
              code: $,
              payload: {
                timeoutMs: u,
                timedOut: S,
                originalError: String((L == null ? void 0 : L.message) ?? L)
              }
            });
          }
          if (j = !0, Yc({
            attempt: H,
            max: f,
            method: l,
            status: D,
            networkError: !0,
            allowNonIdempotent: !1
          })) {
            t.warn("[plugin.fetch] retrying network error", {
              url: i,
              requestId: s,
              method: l,
              attempt: H,
              lastStatus: D,
              originalError: String((L == null ? void 0 : L.message) ?? L)
            }), await Gc(d * (H + 1));
            continue;
          }
          let F = {
            code: "NETWORK_ERROR",
            hint: "Network error."
          };
          typeof navigator < "u" && navigator && navigator.onLine === !1 ? F = {
            code: "OFFLINE",
            hint: "Client appears offline (navigator.onLine=false)."
          } : F = Cm(L);
          const A = {
            originalError: String((L == null ? void 0 : L.message) ?? L),
            detectedCode: F.code,
            hint: F.hint,
            lastStatus: D
          };
          throw t.error("[plugin.fetch] network error", {
            url: i,
            requestId: s,
            method: l,
            payload: A
          }), new oi({
            message: F.hint,
            url: i,
            requestId: s,
            payload: A,
            code: F.code
          });
        }
      }
      const I = { status: D, networkError: j };
      throw t.error("[plugin.fetch] retry exhausted", {
        url: i,
        requestId: s,
        method: l,
        payload: I
      }), new oi({
        message: "Request failed after retries",
        url: i,
        requestId: s,
        payload: I,
        code: "NETWORK_ERROR"
      });
    } finally {
      clearTimeout(O), g && g.removeEventListener("abort", h);
    }
  };
}
function xm(e) {
  if (!e || typeof e != "string")
    throw new wt(
      "plugin.storage: key must be a non-empty string"
    );
  if (e.includes(":"))
    throw new wt("plugin.storage: key must not include ':'");
  if (e.length > 200)
    throw new wt("plugin.storage: key too long");
}
function Kr(e) {
  return encodeURIComponent(e);
}
function Em(e, t = 1) {
  return `ens:v${t}:${Kr(e.featureSlug)}:${Kr(e.workspaceId)}:${Kr(
    e.spaceId
  )}:${Kr(e.instanceId)}:${Kr(e.userId)}`;
}
function _m(e) {
  const t = Em(e, 1), n = `${t}:`, r = "localStorage";
  function o(f) {
    return xm(f), `${n}${f}`;
  }
  function i(f) {
    return f.startsWith(n);
  }
  function s(f) {
    return f.length * 2;
  }
  function l() {
    let f = 0;
    for (let d = 0; d < localStorage.length; d++) {
      const c = localStorage.key(d);
      if (!c || !i(c)) continue;
      const v = localStorage.getItem(c) ?? "";
      f += s(c) + s(v);
    }
    return f;
  }
  function a(f) {
    if (l() + s(f) > 1e6)
      throw new hl();
  }
  const u = {
    getItem(f) {
      const d = o(f);
      try {
        return localStorage.getItem(d);
      } catch (c) {
        const v = String((c == null ? void 0 : c.message) ?? c);
        throw new wt(`plugin.storage.getItem failed: ${v}`);
      }
    },
    setItem(f, d) {
      const c = o(f);
      if (typeof d != "string")
        throw new wt("plugin.storage: value must be a string");
      try {
        a(d), localStorage.setItem(c, d);
      } catch (v) {
        const m = String((v == null ? void 0 : v.message) ?? v);
        throw String((v == null ? void 0 : v.name) ?? "").toLowerCase().includes("quota") || m.toLowerCase().includes("quota") ? new hl(
          "plugin.storage: browser quota exceeded"
        ) : v instanceof hl ? v : new wt(`plugin.storage.setItem failed: ${m}`);
      }
    },
    removeItem(f) {
      const d = o(f);
      try {
        localStorage.removeItem(d);
      } catch (c) {
        const v = String((c == null ? void 0 : c.message) ?? c);
        throw new wt(
          `plugin.storage.removeItem failed: ${v}`
        );
      }
    },
    clear() {
      try {
        const f = [];
        for (let d = 0; d < localStorage.length; d++) {
          const c = localStorage.key(d);
          c && i(c) && f.push(c);
        }
        for (const d of f) localStorage.removeItem(d);
      } catch (f) {
        const d = String((f == null ? void 0 : f.message) ?? f);
        throw new wt(`plugin.storage.clear failed: ${d}`);
      }
    },
    keys() {
      try {
        const f = [];
        for (let d = 0; d < localStorage.length; d++) {
          const c = localStorage.key(d);
          !c || !i(c) || f.push(c.slice(n.length));
        }
        return f.sort();
      } catch (f) {
        const d = String((f == null ? void 0 : f.message) ?? f);
        throw new wt(`plugin.storage.keys failed: ${d}`);
      }
    },
    getJSON(f) {
      const d = u.getItem(f);
      if (d == null) return null;
      try {
        return JSON.parse(d);
      } catch {
        throw new wt(
          `plugin.storage.getJSON: invalid JSON stored at key '${f}'`
        );
      }
    },
    setJSON(f, d) {
      const c = JSON.stringify(d);
      u.setItem(f, c);
    },
    info() {
      let f;
      try {
        f = l();
      } catch {
        f = void 0;
      }
      return { namespace: t, backend: r, approxBytesUsed: f };
    }
  };
  return u;
}
function Om(e) {
  if (!e) return e;
  const t = {};
  for (const [n, r] of Object.entries(e)) {
    const o = n.toLowerCase();
    ["password", "token", "authorization", "cookie", "secret", "key"].some((i) => o.includes(i)) ? t[n] = "[REDACTED]" : t[n] = r;
  }
  return t;
}
function Tm(e) {
  function t(n, r, o) {
    const i = {
      level: n,
      message: r,
      meta: Om(o),
      tags: {
        featureSlug: e.featureSlug,
        instanceId: e.instanceId,
        workspaceId: e.workspaceId,
        spaceId: e.spaceId,
        userId: e.userId
      },
      ts: Date.now()
    };
    (n === "debug" ? console.debug : n === "info" ? console.info : n === "warn" ? console.warn : console.error)(`[${e.featureSlug}] ${r}`, i);
  }
  return {
    debug(n, r) {
      t("debug", n, r);
    },
    info(n, r) {
      t("info", n, r);
    },
    warn(n, r) {
      t("warn", n, r);
    },
    error(n, r) {
      t("error", n, r);
    }
  };
}
var Xc = 5e3;
function Dm() {
  const e = globalThis.crypto;
  return e != null && e.randomUUID ? e.randomUUID() : `notif_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}
function Pm(e) {
  if (e.coreOrigin) return e.coreOrigin;
  try {
    return new URL(e.apiBase).origin;
  } catch {
    return window.location.origin;
  }
}
function Nm(e) {
  const t = Pm(e);
  function n(l, a) {
    return new Promise((u, f) => {
      const d = Dm();
      let c = !1;
      const v = setTimeout(() => {
        c || (c = !0, S(), f(
          new Error(
            `Notification request timeout after ${Xc}ms`
          )
        ));
      }, Xc), m = (g) => {
        if (c || g.origin !== t) return;
        const h = g.data;
        (h == null ? void 0 : h.type) === "ENSERA_NOTIFICATION_RESPONSE" && (h == null ? void 0 : h.requestId) === d && (c = !0, S(), h.ok ? u({
          success: !0,
          id: h.id,
          sent: h.sent,
          emailSent: h.emailSent,
          pushSent: h.pushSent
        }) : u({
          success: !1,
          error: h.error
        }));
      }, S = () => {
        clearTimeout(v), window.removeEventListener("message", m);
      };
      window.addEventListener("message", m);
      const O = {
        type: "ENSERA_SEND_NOTIFICATION",
        requestId: d,
        payload: {
          ...l,
          featureSlug: e.featureSlug,
          options: a
        }
      };
      window.parent.postMessage(O, t);
    });
  }
  async function r(l, a) {
    var u, f, d, c;
    return (u = l.userId) != null && u.trim() ? (f = l.type) != null && f.trim() ? (d = l.title) != null && d.trim() ? (c = l.message) != null && c.trim() ? n(l, a) : {
      success: !1,
      error: "message is required"
    } : {
      success: !1,
      error: "title is required"
    } : {
      success: !1,
      error: "type is required"
    } : {
      success: !1,
      error: "userId is required"
    };
  }
  async function o(l, a) {
    if (!(l != null && l.length))
      return {
        success: !1,
        count: 0,
        errors: [
          { index: 0, userId: "", error: "notifications array is empty" }
        ]
      };
    const u = await Promise.allSettled(
      l.map((c) => r(c, a))
    );
    let f = 0;
    const d = [];
    return u.forEach((c, v) => {
      var m, S;
      if (c.status === "fulfilled" && c.value.success)
        f++;
      else {
        const O = c.status === "rejected" ? ((m = c.reason) == null ? void 0 : m.message) || "Unknown error" : c.value.error || "Failed to send";
        d.push({
          index: v,
          userId: ((S = l[v]) == null ? void 0 : S.userId) || "",
          error: O
        });
      }
    }), {
      success: d.length === 0,
      count: f,
      errors: d.length > 0 ? d : void 0
    };
  }
  async function i(l, a) {
    return r(
      {
        ...l,
        userId: e.userId
      },
      a
    );
  }
  async function s() {
    if (!("Notification" in window))
      throw new Error("Browser notifications not supported");
    return Notification.permission === "granted" ? "granted" : Notification.permission === "denied" ? "denied" : await Notification.requestPermission();
  }
  return {
    send: r,
    sendBulk: o,
    sendToSelf: i,
    requestPermission: s
  };
}
function Im(e) {
  const t = km(e), n = (r, o) => t(r, o);
  return {
    ctx: e,
    fetch: n,
    get: (r, o = {}) => n(r, { ...o, method: "GET" }),
    post: (r, o = {}) => n(r, { ...o, method: "POST" }),
    put: (r, o = {}) => n(r, { ...o, method: "PUT" }),
    patch: (r, o = {}) => n(r, { ...o, method: "PATCH" }),
    delete: (r, o = {}) => n(r, { ...o, method: "DELETE" }),
    storage: _m(e),
    log: Tm(e),
    notify: Nm(e)
  };
}
var Lm = "ENSERA_THEME_CHANGE", Wh = "data-ensera-theme", jm = "dark", Yi = "#FFFFFF", Vh = "#111827", Po = qh(), Jc = !1, Ca = /* @__PURE__ */ new Set();
function Xi(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function pl(e) {
  return parseInt(e, 16);
}
function Kh(e) {
  return e === "dark" ? "dark" : "light";
}
function Qh(e) {
  var n;
  const t = e && "payload" in e ? (n = e.payload) == null ? void 0 : n.theme : e ?? void 0;
  return {
    mode: Kh(t == null ? void 0 : t.mode)
  };
}
function qh() {
  if (typeof document > "u")
    return { mode: "light" };
  const e = document.documentElement.getAttribute(Wh);
  return { mode: Kh(e) };
}
function _u() {
  for (const e of Ca)
    e();
}
function Rm(e, t) {
  e.setAttribute(Wh, t.mode), e.classList.toggle(jm, t.mode === "dark"), e.style.colorScheme = t.mode;
}
function Ao() {
  Jc || typeof window > "u" || (window.addEventListener(Lm, (e) => {
    const t = e.detail;
    Po = Qh(t), _u();
  }), Jc = !0);
}
function Mm(e, t) {
  const n = Qh(e);
  return Po = n, typeof document < "u" && Rm(document.documentElement, n), _u(), n;
}
function bm(e) {
  return Ao(), e ? Mm(e) : (Po = qh(), _u(), Po);
}
function Zc() {
  return Ao(), Po;
}
function Am(e) {
  return Ao(), Ca.add(e), () => Ca.delete(e);
}
function Pr() {
  return Ao(), _.useSyncExternalStore(
    Am,
    Zc,
    Zc
  );
}
function vr(e) {
  const t = String(e ?? "").trim().replace(/^#/, "");
  return t.length === 3 ? `#${t.split("").map((n) => `${n}${n}`).join("").toUpperCase()}` : t.length !== 6 || /[^0-9A-Fa-f]/.test(t) ? null : `#${t.toUpperCase()}`;
}
function Ji(e) {
  const t = vr(e);
  return t ? {
    r: pl(t.slice(1, 3)),
    g: pl(t.slice(3, 5)),
    b: pl(t.slice(5, 7))
  } : null;
}
function Gh(e, t, n) {
  const r = (o) => Xi(Math.round(o), 0, 255).toString(16).padStart(2, "0");
  return `#${r(e)}${r(t)}${r(n)}`.toUpperCase();
}
function Fm(e, t, n) {
  const r = e / 255, o = t / 255, i = n / 255, s = Math.max(r, o, i), l = Math.min(r, o, i), a = s - l, u = (s + l) / 2;
  if (a === 0)
    return { h: 0, s: 0, l: u };
  const f = u > 0.5 ? a / (2 - s - l) : a / (s + l);
  let d = 0;
  switch (s) {
    case r:
      d = (o - i) / a + (o < i ? 6 : 0);
      break;
    case o:
      d = (i - r) / a + 2;
      break;
    default:
      d = (r - o) / a + 4;
      break;
  }
  return d /= 6, { h: d, s: f, l: u };
}
function zm(e, t, n) {
  if (t === 0) {
    const s = n * 255;
    return { r: s, g: s, b: s };
  }
  const r = (s, l, a) => {
    let u = a;
    return u < 0 && (u += 1), u > 1 && (u -= 1), u < 1 / 6 ? s + (l - s) * 6 * u : u < 1 / 2 ? l : u < 2 / 3 ? s + (l - s) * (2 / 3 - u) * 6 : s;
  }, o = n < 0.5 ? n * (1 + t) : n + t - n * t, i = 2 * n - o;
  return {
    r: r(i, o, e + 1 / 3) * 255,
    g: r(i, o, e) * 255,
    b: r(i, o, e - 1 / 3) * 255
  };
}
function ka(e, t, n) {
  const r = Ji(e), o = Ji(t);
  if (!r || !o) return vr(e) ?? e;
  const i = Xi(n, 0, 1), s = 1 - i;
  return Gh(
    r.r * s + o.r * i,
    r.g * s + o.g * i,
    r.b * s + o.b * i
  );
}
function gl(e) {
  const t = e / 255;
  return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
}
function Zi(e) {
  const t = Ji(e);
  if (!t) return 0;
  const n = gl(t.r), r = gl(t.g), o = gl(t.b);
  return 0.2126 * n + 0.7152 * r + 0.0722 * o;
}
function es(e, t) {
  const n = Zi(e), r = Zi(t), o = Math.max(n, r), i = Math.min(n, r);
  return (o + 0.05) / (i + 0.05);
}
function $m(e, t, n) {
  const r = vr(e) ?? vr(t) ?? "#000000", o = vr(t) ?? Vh;
  if (es(r, o) >= n)
    return r;
  const s = Zi(o) < Zi(r) ? Yi : "#111111";
  let l = r;
  for (let a = 1; a <= 12; a += 1)
    if (l = ka(r, s, a * 0.06), es(l, o) >= n)
      return l;
  return l;
}
function Um(e, t) {
  const n = vr(e);
  if (!n) return e;
  const r = Ji(n);
  if (!r) return n;
  const o = Fm(r.r, r.g, r.b);
  let i = o.l, s = o.s;
  t === "light" && o.l < 0.42 ? (i = 0.56, s = Xi(o.s * 0.96, 0, 1)) : t === "dark" && o.l > 0.72 && (i = 0.56, s = Xi(o.s * 0.94, 0, 1));
  const l = zm(o.h, s, i);
  return Gh(l.r, l.g, l.b);
}
function ii(e, t) {
  const n = t.role ?? "solid", r = Um(e, t.mode), o = t.mode === "dark" ? Vh : Yi;
  switch (n) {
    case "surface":
      return ka(r, o, t.mode === "dark" ? 0.78 : 0.86);
    case "border":
      return ka(r, o, t.mode === "dark" ? 0.52 : 0.6);
    case "text":
      return $m(
        r,
        o,
        t.mode === "dark" ? 4 : 4.5
      );
    case "solid":
    default:
      return r;
  }
}
function Bm(e) {
  const t = es(Yi, e), n = es("#111111", e);
  return t >= n ? Yi : "#111111";
}
function ef(e, t) {
  const n = ii(e, { mode: t, role: "solid" }), r = ii(e, { mode: t, role: "surface" }), o = ii(e, { mode: t, role: "border" }), i = ii(e, { mode: t, role: "text" });
  return {
    solid: n,
    surface: r,
    border: o,
    text: i,
    contrastText: Bm(n)
  };
}
Ao();
var M = {
  // Spacing scale (in pixels)
  spacing: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20
  },
  // Row heights for context menu items
  rowHeight: {
    compact: 32,
    default: 44,
    comfortable: 56,
    large: 72
  },
  // Font sizes
  fontSize: {
    sm: 12,
    md: 14,
    lg: 16
  },
  // Font weights
  fontWeight: {
    medium: 500
  },
  // Border radius
  radius: {
    md: 6,
    lg: 8
  },
  // Colors (Light mode - context menu specific)
  colors: {
    // Backgrounds
    bg: {
      primary: "#FFFFFF",
      secondary: "#F9FAFB",
      hover: "#F3F4F6",
      disabled: "#F9FAFB"
    },
    // Borders
    border: {
      default: "#E5E7EB",
      hover: "#D1D5DB",
      focus: "#3B82F6"
    },
    // Text
    text: {
      primary: "#111827",
      secondary: "#6B7280",
      tertiary: "#9CA3AF",
      disabled: "#D1D5DB",
      inverse: "#FFFFFF"
    },
    // Status/Accent
    accent: {
      primary: "#3B82F6",
      primaryHover: "#2563EB",
      danger: "#EF4444"
    }
  },
  // Transitions
  transition: {
    fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)"
  }
}, Hm = (e) => {
  const t = {
    border: "1px solid",
    cursor: "pointer",
    fontWeight: M.fontWeight.medium,
    transition: `all ${M.transition.fast}`,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: M.spacing.sm,
    fontFamily: "ui-sans-serif, system-ui",
    outline: "none"
  };
  switch (e) {
    case "primary":
      return {
        ...t,
        backgroundColor: M.colors.accent.primary,
        borderColor: M.colors.accent.primary,
        color: M.colors.text.inverse
      };
    case "secondary":
      return {
        ...t,
        backgroundColor: M.colors.bg.primary,
        borderColor: M.colors.border.default,
        color: M.colors.text.primary
      };
    case "ghost":
      return {
        ...t,
        backgroundColor: "transparent",
        borderColor: "transparent",
        color: M.colors.text.secondary
      };
    case "danger":
      return {
        ...t,
        backgroundColor: M.colors.accent.danger,
        borderColor: M.colors.accent.danger,
        color: M.colors.text.inverse
      };
    default:
      return t;
  }
}, Wm = (e) => {
  switch (e) {
    case "primary":
      return {
        backgroundColor: M.colors.accent.primaryHover,
        borderColor: M.colors.accent.primaryHover
      };
    case "secondary":
      return {
        backgroundColor: M.colors.bg.hover,
        borderColor: M.colors.border.hover
      };
    case "ghost":
      return {
        backgroundColor: M.colors.bg.hover
      };
    case "danger":
      return {
        backgroundColor: "#DC2626"
      };
    default:
      return {};
  }
}, Vm = (e) => {
  switch (e) {
    case "sm":
      return {
        height: 28,
        padding: `0 ${M.spacing.md}px`,
        fontSize: M.fontSize.sm,
        borderRadius: M.radius.md
      };
    case "md":
      return {
        height: 36,
        padding: `0 ${M.spacing.lg}px`,
        fontSize: M.fontSize.md,
        borderRadius: M.radius.lg
      };
    case "lg":
      return {
        height: 44,
        padding: `0 ${M.spacing.xl}px`,
        fontSize: M.fontSize.lg,
        borderRadius: M.radius.lg
      };
    default:
      return {};
  }
}, Km = kt.forwardRef(
  ({
    variant: e = "secondary",
    size: t = "md",
    fullWidth: n = !1,
    icon: r,
    iconPosition: o = "left",
    disabled: i,
    children: s,
    style: l,
    onMouseEnter: a,
    onMouseLeave: u,
    ...f
  }, d) => {
    const [c, v] = kt.useState(!1), m = Hm(e), S = Vm(t), O = c ? Wm(e) : {}, y = {
      ...m,
      ...S,
      ...O,
      ...i ? {
        opacity: 0.5,
        cursor: "not-allowed",
        pointerEvents: "none"
      } : {},
      ...n ? { width: "100%" } : {},
      ...l
    };
    return /* @__PURE__ */ p.jsxs(
      "button",
      {
        ref: d,
        disabled: i,
        style: y,
        onMouseEnter: (C) => {
          v(!0), a == null || a(C);
        },
        onMouseLeave: (C) => {
          v(!1), u == null || u(C);
        },
        ...f,
        children: [
          r && o === "left" && /* @__PURE__ */ p.jsx("span", { children: r }),
          s,
          r && o === "right" && /* @__PURE__ */ p.jsx("span", { children: r })
        ]
      }
    );
  }
);
Km.displayName = "Button";
var Qm = (e) => {
  switch (e) {
    case "sm":
      return {
        height: 28,
        padding: `0 ${M.spacing.sm}px`,
        fontSize: M.fontSize.sm
      };
    case "md":
      return {
        height: 36,
        padding: `0 ${M.spacing.md}px`,
        fontSize: M.fontSize.md
      };
    case "lg":
      return {
        height: 44,
        padding: `0 ${M.spacing.lg}px`,
        fontSize: M.fontSize.lg
      };
    default:
      return {};
  }
}, qm = kt.forwardRef(
  ({
    size: e = "md",
    variant: t = "default",
    error: n = !1,
    fullWidth: r = !1,
    disabled: o = !1,
    leftIcon: i,
    rightIcon: s,
    style: l,
    className: a,
    ...u
  }, f) => {
    const [d, c] = kt.useState(!1), v = Qm(e), m = {
      border: "1px solid",
      borderRadius: M.radius.lg,
      fontFamily: "ui-sans-serif, system-ui",
      transition: `all ${M.transition.fast}`,
      outline: "none",
      ...v
    }, S = t === "filled" ? {
      backgroundColor: M.colors.bg.secondary,
      borderColor: "transparent"
    } : {
      backgroundColor: M.colors.bg.primary,
      borderColor: M.colors.border.default
    }, O = n ? {
      borderColor: M.colors.accent.danger
    } : d ? {
      borderColor: M.colors.border.focus,
      boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)"
    } : {}, g = o ? {
      backgroundColor: M.colors.bg.disabled,
      color: M.colors.text.disabled,
      cursor: "not-allowed"
    } : {}, h = r ? { width: "100%" } : {}, y = {};
    i && (y.paddingLeft = `${M.spacing.xl + 4}px`), s && (y.paddingRight = `${M.spacing.xl + 4}px`);
    const C = {
      ...m,
      ...S,
      ...O,
      ...g,
      ...h,
      ...y,
      ...l
    };
    return i || s ? /* @__PURE__ */ p.jsxs(
      "div",
      {
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          width: r ? "100%" : "auto"
        },
        children: [
          i && /* @__PURE__ */ p.jsx(
            "div",
            {
              style: {
                position: "absolute",
                left: M.spacing.md,
                display: "flex",
                alignItems: "center",
                color: M.colors.text.tertiary,
                pointerEvents: "none"
              },
              children: i
            }
          ),
          /* @__PURE__ */ p.jsx(
            "input",
            {
              ref: f,
              disabled: o,
              style: C,
              className: a,
              onFocus: (P) => {
                var D;
                c(!0), (D = u.onFocus) == null || D.call(u, P);
              },
              onBlur: (P) => {
                var D;
                c(!1), (D = u.onBlur) == null || D.call(u, P);
              },
              ...u
            }
          ),
          s && /* @__PURE__ */ p.jsx(
            "div",
            {
              style: {
                position: "absolute",
                right: M.spacing.md,
                display: "flex",
                alignItems: "center",
                color: M.colors.text.tertiary,
                pointerEvents: "none"
              },
              children: s
            }
          )
        ]
      }
    ) : /* @__PURE__ */ p.jsx(
      "input",
      {
        ref: f,
        disabled: o,
        style: C,
        className: a,
        onFocus: (P) => {
          var D;
          c(!0), (D = u.onFocus) == null || D.call(u, P);
        },
        onBlur: (P) => {
          var D;
          c(!1), (D = u.onBlur) == null || D.call(u, P);
        },
        ...u
      }
    );
  }
);
qm.displayName = "Input";
var Gm = (e) => {
  switch (e) {
    case "sm":
      return {
        width: 28,
        height: 28,
        fontSize: 14
      };
    case "md":
      return {
        width: 36,
        height: 36,
        fontSize: 18
      };
    case "lg":
      return {
        width: 44,
        height: 44,
        fontSize: 20
      };
    default:
      return {};
  }
}, Ym = (e) => {
  const t = {
    border: "1px solid",
    cursor: "pointer",
    transition: `all ${M.transition.fast}`,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    outline: "none"
  };
  switch (e) {
    case "default":
      return {
        ...t,
        backgroundColor: M.colors.bg.primary,
        borderColor: M.colors.border.default,
        color: M.colors.text.primary
      };
    case "ghost":
      return {
        ...t,
        backgroundColor: "transparent",
        borderColor: "transparent",
        color: M.colors.text.secondary
      };
    case "primary":
      return {
        ...t,
        backgroundColor: M.colors.accent.primary,
        borderColor: M.colors.accent.primary,
        color: M.colors.text.inverse
      };
    case "danger":
      return {
        ...t,
        backgroundColor: "transparent",
        borderColor: "transparent",
        color: M.colors.accent.danger
      };
    default:
      return t;
  }
}, Xm = (e) => {
  switch (e) {
    case "default":
      return {
        backgroundColor: M.colors.bg.hover,
        borderColor: M.colors.border.hover
      };
    case "ghost":
      return {
        backgroundColor: M.colors.bg.hover
      };
    case "primary":
      return {
        backgroundColor: M.colors.accent.primaryHover,
        borderColor: M.colors.accent.primaryHover
      };
    case "danger":
      return {
        backgroundColor: "rgba(239, 68, 68, 0.1)"
      };
    default:
      return {};
  }
}, Jm = kt.forwardRef(
  ({
    size: e = "md",
    variant: t = "ghost",
    icon: n,
    disabled: r,
    style: o,
    onMouseEnter: i,
    onMouseLeave: s,
    ...l
  }, a) => {
    const [u, f] = kt.useState(!1), d = Ym(t), c = Gm(e), v = u ? Xm(t) : {}, S = {
      ...d,
      ...c,
      ...v,
      ...r ? {
        opacity: 0.5,
        cursor: "not-allowed",
        pointerEvents: "none"
      } : {},
      borderRadius: M.radius.lg,
      ...o
    };
    return /* @__PURE__ */ p.jsx(
      "button",
      {
        ref: a,
        disabled: r,
        style: S,
        onMouseEnter: (O) => {
          f(!0), i == null || i(O);
        },
        onMouseLeave: (O) => {
          f(!1), s == null || s(O);
        },
        ...l,
        children: n
      }
    );
  }
);
Jm.displayName = "IconButton";
var Zm = (e) => {
  switch (e) {
    case "start":
      return "flex-start";
    case "center":
      return "center";
    case "end":
      return "flex-end";
    case "stretch":
      return "stretch";
    default:
      return "center";
  }
}, ev = (e) => {
  switch (e) {
    case "start":
      return "flex-start";
    case "center":
      return "center";
    case "end":
      return "flex-end";
    case "between":
      return "space-between";
    case "around":
      return "space-around";
    case "evenly":
      return "space-evenly";
    default:
      return "flex-start";
  }
}, Yh = kt.forwardRef(
  ({
    height: e = "default",
    customHeight: t,
    align: n = "center",
    justify: r = "start",
    gap: o = M.spacing.md,
    padding: i = M.spacing.md,
    fullWidth: s = !0,
    divider: l = !1,
    children: a,
    style: u,
    ...f
  }, d) => {
    const c = t ?? M.rowHeight[e], v = {
      display: "flex",
      alignItems: Zm(n),
      justifyContent: ev(r),
      gap: o,
      padding: `0 ${i}px`,
      height: typeof c == "number" ? `${c}px` : c,
      width: s ? "100%" : "auto",
      boxSizing: "border-box",
      fontFamily: "ui-sans-serif, system-ui",
      overflow: "hidden",
      ...u
    };
    if (l && kt.Children.count(a) > 1) {
      const m = kt.Children.toArray(a), S = [];
      return m.forEach((O, g) => {
        S.push(
          /* @__PURE__ */ p.jsx(kt.Fragment, { children: O }, `child-${g}`)
        ), g < m.length - 1 && S.push(
          /* @__PURE__ */ p.jsx(
            "div",
            {
              style: {
                width: 1,
                height: "60%",
                backgroundColor: M.colors.border.default,
                flexShrink: 0
              }
            },
            `divider-${g}`
          )
        );
      }), /* @__PURE__ */ p.jsx("div", { ref: d, style: v, ...f, children: S });
    }
    return /* @__PURE__ */ p.jsx("div", { ref: d, style: v, ...f, children: a });
  }
);
Yh.displayName = "Row";
var tv = kt.forwardRef(
  ({
    expandable: e = !1,
    minHeight: t = M.rowHeight.default,
    maxHeight: n = 120,
    children: r,
    style: o,
    ...i
  }, s) => {
    const l = e ? {
      minHeight: `${t}px`,
      maxHeight: `${n}px`,
      height: "auto"
    } : {
      height: `${t}px`
    };
    return /* @__PURE__ */ p.jsx(
      Yh,
      {
        ref: s,
        customHeight: "auto",
        style: {
          ...l,
          ...o
        },
        ...i,
        children: r
      }
    );
  }
);
tv.displayName = "ContextRow";
const nv = "vendor/stockfish/stockfish-nnue-16-single.js";
function rv() {
  const e = _.useRef(null), t = _.useRef(null), [n, r] = _.useState(!1);
  _.useEffect(() => {
    const i = new URL(nv, window.location.href), s = new Worker(i);
    e.current = s;
    let l = !1;
    return s.onmessage = (a) => {
      const u = typeof a.data == "string" ? a.data : "";
      if (!l && u.includes("uciok")) {
        s.postMessage("isready");
        return;
      }
      if (!l && u.includes("readyok")) {
        l = !0, r(!0);
        return;
      }
      if (u.startsWith("bestmove")) {
        const f = u.split(" ")[1];
        f && t.current && (t.current.resolve(f), t.current = null);
      }
    }, s.onerror = () => {
      r(!1), t.current && (t.current.reject(
        new Error("Failed to load the local Stockfish worker.")
      ), t.current = null);
    }, s.postMessage("uci"), () => {
      var a;
      (a = t.current) == null || a.reject(
        new Error("Stockfish worker terminated before responding.")
      ), t.current = null, s.postMessage("quit"), s.terminate(), e.current = null, r(!1);
    };
  }, []);
  const o = _.useCallback(
    (i, s = 10) => new Promise((l, a) => {
      const u = e.current;
      if (!u || !n) {
        a(new Error("Stockfish worker not available"));
        return;
      }
      t.current && t.current.reject(
        new Error("Stockfish is already calculating a move.")
      ), t.current = { resolve: l, reject: a }, u.postMessage(`position fen ${i}`), u.postMessage(`go depth ${s}`);
    }),
    [n]
  );
  return { ready: n, getBestMove: o };
}
function ov(e) {
  return e !== null ? { comment: e, variations: [] } : { variations: [] };
}
function iv(e, t, n, r, o) {
  const i = { move: e, variations: o };
  return t && (i.suffix = t), n && (i.nag = n), r !== null && (i.comment = r), i;
}
function sv(...e) {
  const [t, ...n] = e;
  let r = t;
  for (const o of n)
    o !== null && (r.variations = [o, ...o.variations], o.variations = [], r = o);
  return t;
}
function lv(e, t) {
  if (t.marker && t.marker.comment) {
    let n = t.root;
    for (; ; ) {
      const r = n.variations[0];
      if (!r) {
        n.comment = t.marker.comment;
        break;
      }
      n = r;
    }
  }
  return {
    headers: e,
    root: t.root,
    result: (t.marker && t.marker.result) ?? void 0
  };
}
function av(e, t) {
  function n() {
    this.constructor = e;
  }
  n.prototype = t.prototype, e.prototype = new n();
}
function _r(e, t, n, r) {
  var o = Error.call(this, e);
  return Object.setPrototypeOf && Object.setPrototypeOf(o, _r.prototype), o.expected = t, o.found = n, o.location = r, o.name = "SyntaxError", o;
}
av(_r, Error);
function ml(e, t, n) {
  return n = n || " ", e.length > t ? e : (t -= e.length, n += n.repeat(t), e + n.slice(0, t));
}
_r.prototype.format = function(e) {
  var t = "Error: " + this.message;
  if (this.location) {
    var n = null, r;
    for (r = 0; r < e.length; r++)
      if (e[r].source === this.location.source) {
        n = e[r].text.split(/\r\n|\n|\r/g);
        break;
      }
    var o = this.location.start, i = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(o) : o, s = this.location.source + ":" + i.line + ":" + i.column;
    if (n) {
      var l = this.location.end, a = ml("", i.line.toString().length, " "), u = n[o.line - 1], f = o.line === l.line ? l.column : u.length + 1, d = f - o.column || 1;
      t += `
 --> ` + s + `
` + a + ` |
` + i.line + " | " + u + `
` + a + " | " + ml("", o.column - 1, " ") + ml("", d, "^");
    } else
      t += `
 at ` + s;
  }
  return t;
};
_r.buildMessage = function(e, t) {
  var n = {
    literal: function(u) {
      return '"' + o(u.text) + '"';
    },
    class: function(u) {
      var f = u.parts.map(function(d) {
        return Array.isArray(d) ? i(d[0]) + "-" + i(d[1]) : i(d);
      });
      return "[" + (u.inverted ? "^" : "") + f.join("") + "]";
    },
    any: function() {
      return "any character";
    },
    end: function() {
      return "end of input";
    },
    other: function(u) {
      return u.description;
    }
  };
  function r(u) {
    return u.charCodeAt(0).toString(16).toUpperCase();
  }
  function o(u) {
    return u.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(f) {
      return "\\x0" + r(f);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(f) {
      return "\\x" + r(f);
    });
  }
  function i(u) {
    return u.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(f) {
      return "\\x0" + r(f);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(f) {
      return "\\x" + r(f);
    });
  }
  function s(u) {
    return n[u.type](u);
  }
  function l(u) {
    var f = u.map(s), d, c;
    if (f.sort(), f.length > 0) {
      for (d = 1, c = 1; d < f.length; d++)
        f[d - 1] !== f[d] && (f[c] = f[d], c++);
      f.length = c;
    }
    switch (f.length) {
      case 1:
        return f[0];
      case 2:
        return f[0] + " or " + f[1];
      default:
        return f.slice(0, -1).join(", ") + ", or " + f[f.length - 1];
    }
  }
  function a(u) {
    return u ? '"' + o(u) + '"' : "end of input";
  }
  return "Expected " + l(e) + " but " + a(t) + " found.";
};
function uv(e, t) {
  t = t !== void 0 ? t : {};
  var n = {}, r = t.grammarSource, o = { pgn: Ru }, i = Ru, s = "[", l = '"', a = "]", u = ".", f = "O-O-O", d = "O-O", c = "0-0-0", v = "0-0", m = "$", S = "{", O = "}", g = ";", h = "(", y = ")", C = "1-0", P = "0-1", D = "1/2-1/2", j = "*", I = /^[a-zA-Z]/, H = /^[^"]/, L = /^[0-9]/, G = /^[.]/, F = /^[a-zA-Z1-8\-=]/, A = /^[+#]/, $ = /^[!?]/, ee = /^[^}]/, xe = /^[^\r\n]/, fe = /^[ \t\r\n]/, R = Ke("tag pair"), V = J("[", !1), Q = J('"', !1), ie = J("]", !1), ue = Ke("tag name"), lt = Se([["a", "z"], ["A", "Z"]], !1, !1), Fe = Ke("tag value"), Ot = Se(['"'], !0, !1), ze = Ke("move number"), q = Se([["0", "9"]], !1, !1), mt = J(".", !1), Rt = Se(["."], !1, !1), wn = Ke("standard algebraic notation"), Le = J("O-O-O", !1), Ve = J("O-O", !1), Un = J("0-0-0", !1), Es = J("0-0", !1), Bn = Se([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], !1, !1), Kt = Se(["+", "#"], !1, !1), _s = Ke("suffix annotation"), Hn = Se(["!", "?"], !1, !1), Os = Ke("NAG"), Fo = J("$", !1), Ts = Ke("brace comment"), Ir = J("{", !1), Lr = Se(["}"], !0, !1), jr = J("}", !1), Tt = Ke("rest of line comment"), Rr = J(";", !1), Cn = Se(["\r", `
`], !0, !1), Ds = Ke("variation"), Ps = J("(", !1), Ns = J(")", !1), Wn = Ke("game termination marker"), Vn = J("1-0", !1), Kn = J("0-1", !1), Qn = J("1/2-1/2", !1), Is = J("*", !1), Ls = Ke("whitespace"), zo = Se([" ", "	", "\r", `
`], !1, !1), js = function(w, x) {
    return lv(w, x);
  }, Mr = function(w) {
    return Object.fromEntries(w);
  }, Rs = function(w, x) {
    return [w, x];
  }, Ms = function(w, x) {
    return { root: w, marker: x };
  }, bs = function(w, x) {
    return sv(ov(w), ...x.flat());
  }, As = function(w, x, E, U, B) {
    return iv(w, x, E, U, B);
  }, br = function(w) {
    return w;
  }, Fs = function(w) {
    return w.replace(/[\r\n]+/g, " ");
  }, qn = function(w) {
    return w.trim();
  }, Ar = function(w) {
    return w;
  }, zs = function(w, x) {
    return { result: w, comment: x };
  }, k = t.peg$currPos | 0, Qt = [{ line: 1, column: 1 }], Je = k, te = t.peg$maxFailExpected || [], T = t.peg$silentFails | 0, Ee;
  if (t.startRule) {
    if (!(t.startRule in o))
      throw new Error(`Can't start parsing from rule "` + t.startRule + '".');
    i = o[t.startRule];
  }
  function J(w, x) {
    return { type: "literal", text: w, ignoreCase: x };
  }
  function Se(w, x, E) {
    return { type: "class", parts: w, inverted: x, ignoreCase: E };
  }
  function Ze() {
    return { type: "end" };
  }
  function Ke(w) {
    return { type: "other", description: w };
  }
  function Lu(w) {
    var x = Qt[w], E;
    if (x)
      return x;
    if (w >= Qt.length)
      E = Qt.length - 1;
    else
      for (E = w; !Qt[--E]; )
        ;
    for (x = Qt[E], x = {
      line: x.line,
      column: x.column
    }; E < w; )
      e.charCodeAt(E) === 10 ? (x.line++, x.column = 1) : x.column++, E++;
    return Qt[w] = x, x;
  }
  function ju(w, x, E) {
    var U = Lu(w), B = Lu(x), ne = {
      source: r,
      start: {
        offset: w,
        line: U.line,
        column: U.column
      },
      end: {
        offset: x,
        line: B.line,
        column: B.column
      }
    };
    return ne;
  }
  function z(w) {
    k < Je || (k > Je && (Je = k, te = []), te.push(w));
  }
  function wp(w, x, E) {
    return new _r(
      _r.buildMessage(w, x),
      w,
      x,
      E
    );
  }
  function Ru() {
    var w, x, E;
    return w = k, x = Cp(), E = Ep(), w = js(x, E), w;
  }
  function Cp() {
    var w, x, E;
    for (w = k, x = [], E = Mu(); E !== n; )
      x.push(E), E = Mu();
    return E = $e(), w = Mr(x), w;
  }
  function Mu() {
    var w, x, E, U, B, ne, kn;
    return T++, w = k, $e(), e.charCodeAt(k) === 91 ? (x = s, k++) : (x = n, T === 0 && z(V)), x !== n ? ($e(), E = kp(), E !== n ? ($e(), e.charCodeAt(k) === 34 ? (U = l, k++) : (U = n, T === 0 && z(Q)), U !== n ? (B = xp(), e.charCodeAt(k) === 34 ? (ne = l, k++) : (ne = n, T === 0 && z(Q)), ne !== n ? ($e(), e.charCodeAt(k) === 93 ? (kn = a, k++) : (kn = n, T === 0 && z(ie)), kn !== n ? w = Rs(E, B) : (k = w, w = n)) : (k = w, w = n)) : (k = w, w = n)) : (k = w, w = n)) : (k = w, w = n), T--, w === n && T === 0 && z(R), w;
  }
  function kp() {
    var w, x, E;
    if (T++, w = k, x = [], E = e.charAt(k), I.test(E) ? k++ : (E = n, T === 0 && z(lt)), E !== n)
      for (; E !== n; )
        x.push(E), E = e.charAt(k), I.test(E) ? k++ : (E = n, T === 0 && z(lt));
    else
      x = n;
    return x !== n ? w = e.substring(w, k) : w = x, T--, w === n && (x = n, T === 0 && z(ue)), w;
  }
  function xp() {
    var w, x, E;
    for (T++, w = k, x = [], E = e.charAt(k), H.test(E) ? k++ : (E = n, T === 0 && z(Ot)); E !== n; )
      x.push(E), E = e.charAt(k), H.test(E) ? k++ : (E = n, T === 0 && z(Ot));
    return w = e.substring(w, k), T--, x = n, T === 0 && z(Fe), w;
  }
  function Ep() {
    var w, x, E;
    return w = k, x = bu(), $e(), E = Np(), E === n && (E = null), $e(), w = Ms(x, E), w;
  }
  function bu() {
    var w, x, E, U;
    for (w = k, x = $s(), x === n && (x = null), E = [], U = Au(); U !== n; )
      E.push(U), U = Au();
    return w = bs(x, E), w;
  }
  function Au() {
    var w, x, E, U, B, ne, kn, $o;
    if (w = k, $e(), _p(), $e(), x = Op(), x !== n) {
      for (E = Tp(), E === n && (E = null), U = [], B = Fu(); B !== n; )
        U.push(B), B = Fu();
      for (B = $e(), ne = $s(), ne === n && (ne = null), kn = [], $o = zu(); $o !== n; )
        kn.push($o), $o = zu();
      w = As(x, E, U, ne, kn);
    } else
      k = w, w = n;
    return w;
  }
  function _p() {
    var w, x, E, U, B, ne;
    for (T++, w = k, x = [], E = e.charAt(k), L.test(E) ? k++ : (E = n, T === 0 && z(q)); E !== n; )
      x.push(E), E = e.charAt(k), L.test(E) ? k++ : (E = n, T === 0 && z(q));
    if (e.charCodeAt(k) === 46 ? (E = u, k++) : (E = n, T === 0 && z(mt)), E !== n) {
      for (U = $e(), B = [], ne = e.charAt(k), G.test(ne) ? k++ : (ne = n, T === 0 && z(Rt)); ne !== n; )
        B.push(ne), ne = e.charAt(k), G.test(ne) ? k++ : (ne = n, T === 0 && z(Rt));
      x = [x, E, U, B], w = x;
    } else
      k = w, w = n;
    return T--, w === n && (x = n, T === 0 && z(ze)), w;
  }
  function Op() {
    var w, x, E, U, B, ne;
    if (T++, w = k, x = k, e.substr(k, 5) === f ? (E = f, k += 5) : (E = n, T === 0 && z(Le)), E === n && (e.substr(k, 3) === d ? (E = d, k += 3) : (E = n, T === 0 && z(Ve)), E === n && (e.substr(k, 5) === c ? (E = c, k += 5) : (E = n, T === 0 && z(Un)), E === n && (e.substr(k, 3) === v ? (E = v, k += 3) : (E = n, T === 0 && z(Es)), E === n))))
      if (E = k, U = e.charAt(k), I.test(U) ? k++ : (U = n, T === 0 && z(lt)), U !== n) {
        if (B = [], ne = e.charAt(k), F.test(ne) ? k++ : (ne = n, T === 0 && z(Bn)), ne !== n)
          for (; ne !== n; )
            B.push(ne), ne = e.charAt(k), F.test(ne) ? k++ : (ne = n, T === 0 && z(Bn));
        else
          B = n;
        B !== n ? (U = [U, B], E = U) : (k = E, E = n);
      } else
        k = E, E = n;
    return E !== n ? (U = e.charAt(k), A.test(U) ? k++ : (U = n, T === 0 && z(Kt)), U === n && (U = null), E = [E, U], x = E) : (k = x, x = n), x !== n ? w = e.substring(w, k) : w = x, T--, w === n && (x = n, T === 0 && z(wn)), w;
  }
  function Tp() {
    var w, x, E;
    for (T++, w = k, x = [], E = e.charAt(k), $.test(E) ? k++ : (E = n, T === 0 && z(Hn)); E !== n; )
      x.push(E), x.length >= 2 ? E = n : (E = e.charAt(k), $.test(E) ? k++ : (E = n, T === 0 && z(Hn)));
    return x.length < 1 ? (k = w, w = n) : w = x, T--, w === n && (x = n, T === 0 && z(_s)), w;
  }
  function Fu() {
    var w, x, E, U, B;
    if (T++, w = k, $e(), e.charCodeAt(k) === 36 ? (x = m, k++) : (x = n, T === 0 && z(Fo)), x !== n) {
      if (E = k, U = [], B = e.charAt(k), L.test(B) ? k++ : (B = n, T === 0 && z(q)), B !== n)
        for (; B !== n; )
          U.push(B), B = e.charAt(k), L.test(B) ? k++ : (B = n, T === 0 && z(q));
      else
        U = n;
      U !== n ? E = e.substring(E, k) : E = U, E !== n ? w = br(E) : (k = w, w = n);
    } else
      k = w, w = n;
    return T--, w === n && T === 0 && z(Os), w;
  }
  function $s() {
    var w;
    return w = Dp(), w === n && (w = Pp()), w;
  }
  function Dp() {
    var w, x, E, U, B;
    if (T++, w = k, e.charCodeAt(k) === 123 ? (x = S, k++) : (x = n, T === 0 && z(Ir)), x !== n) {
      for (E = k, U = [], B = e.charAt(k), ee.test(B) ? k++ : (B = n, T === 0 && z(Lr)); B !== n; )
        U.push(B), B = e.charAt(k), ee.test(B) ? k++ : (B = n, T === 0 && z(Lr));
      E = e.substring(E, k), e.charCodeAt(k) === 125 ? (U = O, k++) : (U = n, T === 0 && z(jr)), U !== n ? w = Fs(E) : (k = w, w = n);
    } else
      k = w, w = n;
    return T--, w === n && (x = n, T === 0 && z(Ts)), w;
  }
  function Pp() {
    var w, x, E, U, B;
    if (T++, w = k, e.charCodeAt(k) === 59 ? (x = g, k++) : (x = n, T === 0 && z(Rr)), x !== n) {
      for (E = k, U = [], B = e.charAt(k), xe.test(B) ? k++ : (B = n, T === 0 && z(Cn)); B !== n; )
        U.push(B), B = e.charAt(k), xe.test(B) ? k++ : (B = n, T === 0 && z(Cn));
      E = e.substring(E, k), w = qn(E);
    } else
      k = w, w = n;
    return T--, w === n && (x = n, T === 0 && z(Tt)), w;
  }
  function zu() {
    var w, x, E, U;
    return T++, w = k, $e(), e.charCodeAt(k) === 40 ? (x = h, k++) : (x = n, T === 0 && z(Ps)), x !== n ? (E = bu(), E !== n ? ($e(), e.charCodeAt(k) === 41 ? (U = y, k++) : (U = n, T === 0 && z(Ns)), U !== n ? w = Ar(E) : (k = w, w = n)) : (k = w, w = n)) : (k = w, w = n), T--, w === n && T === 0 && z(Ds), w;
  }
  function Np() {
    var w, x, E;
    return T++, w = k, e.substr(k, 3) === C ? (x = C, k += 3) : (x = n, T === 0 && z(Vn)), x === n && (e.substr(k, 3) === P ? (x = P, k += 3) : (x = n, T === 0 && z(Kn)), x === n && (e.substr(k, 7) === D ? (x = D, k += 7) : (x = n, T === 0 && z(Qn)), x === n && (e.charCodeAt(k) === 42 ? (x = j, k++) : (x = n, T === 0 && z(Is))))), x !== n ? ($e(), E = $s(), E === n && (E = null), w = zs(x, E)) : (k = w, w = n), T--, w === n && (x = n, T === 0 && z(Wn)), w;
  }
  function $e() {
    var w, x;
    for (T++, w = [], x = e.charAt(k), fe.test(x) ? k++ : (x = n, T === 0 && z(zo)); x !== n; )
      w.push(x), x = e.charAt(k), fe.test(x) ? k++ : (x = n, T === 0 && z(zo));
    return T--, x = n, T === 0 && z(Ls), w;
  }
  if (Ee = i(), t.peg$library)
    return (
      /** @type {any} */
      {
        peg$result: Ee,
        peg$currPos: k,
        peg$FAILED: n,
        peg$maxFailExpected: te,
        peg$maxFailPos: Je
      }
    );
  if (Ee !== n && k === e.length)
    return Ee;
  throw Ee !== n && k < e.length && z(Ze()), wp(
    te,
    Je < e.length ? e.charAt(Je) : null,
    Je < e.length ? ju(Je, Je + 1) : ju(Je, Je)
  );
}
/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */
const ki = 0xffffffffffffffffn;
function vl(e, t) {
  return (e << t | e >> 64n - t) & 0xffffffffffffffffn;
}
function tf(e, t) {
  return e * t & ki;
}
function cv(e) {
  return function() {
    let t = BigInt(e & ki), n = BigInt(e >> 64n & ki);
    const r = tf(vl(tf(t, 5n), 7n), 9n);
    return n ^= t, t = (vl(t, 24n) ^ n ^ n << 16n) & ki, n = vl(n, 37n), e = n << 64n | t, r;
  };
}
const ys = cv(0xa187eb39cdcaed8f31c4b365b102e01en), fv = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => ys()))), dv = Array.from({ length: 8 }, () => ys()), hv = Array.from({ length: 16 }, () => ys()), yl = ys(), Me = "w", et = "b", ve = "p", xa = "n", xi = "b", Zr = "r", Zt = "q", we = "k", Sl = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
class si {
  constructor(t, n) {
    re(this, "color");
    re(this, "from");
    re(this, "to");
    re(this, "piece");
    re(this, "captured");
    re(this, "promotion");
    /**
     * @deprecated This field is deprecated and will be removed in version 2.0.0.
     * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
     * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
     * `isBigPawn`
     */
    re(this, "flags");
    re(this, "san");
    re(this, "lan");
    re(this, "before");
    re(this, "after");
    const { color: r, piece: o, from: i, to: s, flags: l, captured: a, promotion: u } = n, f = _e(i), d = _e(s);
    this.color = r, this.piece = o, this.from = f, this.to = d, this.san = t._moveToSan(n, t._moves({ legal: !0 })), this.lan = f + d, this.before = t.fen(), t._makeMove(n), this.after = t.fen(), t._undoMove(), this.flags = "";
    for (const c in K)
      K[c] & l && (this.flags += xn[c]);
    a && (this.captured = a), u && (this.promotion = u, this.lan += u);
  }
  isCapture() {
    return this.flags.indexOf(xn.CAPTURE) > -1;
  }
  isPromotion() {
    return this.flags.indexOf(xn.PROMOTION) > -1;
  }
  isEnPassant() {
    return this.flags.indexOf(xn.EP_CAPTURE) > -1;
  }
  isKingsideCastle() {
    return this.flags.indexOf(xn.KSIDE_CASTLE) > -1;
  }
  isQueensideCastle() {
    return this.flags.indexOf(xn.QSIDE_CASTLE) > -1;
  }
  isBigPawn() {
    return this.flags.indexOf(xn.BIG_PAWN) > -1;
  }
}
const De = -1, xn = {
  NORMAL: "n",
  CAPTURE: "c",
  BIG_PAWN: "b",
  EP_CAPTURE: "e",
  PROMOTION: "p",
  KSIDE_CASTLE: "k",
  QSIDE_CASTLE: "q",
  NULL_MOVE: "-"
}, K = {
  NORMAL: 1,
  CAPTURE: 2,
  BIG_PAWN: 4,
  EP_CAPTURE: 8,
  PROMOTION: 16,
  KSIDE_CASTLE: 32,
  QSIDE_CASTLE: 64,
  NULL_MOVE: 128
}, Ea = {
  Event: "?",
  Site: "?",
  Date: "????.??.??",
  Round: "?",
  White: "?",
  Black: "?",
  Result: "*"
}, pv = {
  WhiteTitle: null,
  BlackTitle: null,
  WhiteElo: null,
  BlackElo: null,
  WhiteUSCF: null,
  BlackUSCF: null,
  WhiteNA: null,
  BlackNA: null,
  WhiteType: null,
  BlackType: null,
  EventDate: null,
  EventSponsor: null,
  Section: null,
  Stage: null,
  Board: null,
  Opening: null,
  Variation: null,
  SubVariation: null,
  ECO: null,
  NIC: null,
  Time: null,
  UTCTime: null,
  UTCDate: null,
  TimeControl: null,
  SetUp: null,
  FEN: null,
  Termination: null,
  Annotator: null,
  Mode: null,
  PlyCount: null
}, gv = {
  ...Ea,
  ...pv
}, W = {
  a8: 0,
  b8: 1,
  c8: 2,
  d8: 3,
  e8: 4,
  f8: 5,
  g8: 6,
  h8: 7,
  a7: 16,
  b7: 17,
  c7: 18,
  d7: 19,
  e7: 20,
  f7: 21,
  g7: 22,
  h7: 23,
  a6: 32,
  b6: 33,
  c6: 34,
  d6: 35,
  e6: 36,
  f6: 37,
  g6: 38,
  h6: 39,
  a5: 48,
  b5: 49,
  c5: 50,
  d5: 51,
  e5: 52,
  f5: 53,
  g5: 54,
  h5: 55,
  a4: 64,
  b4: 65,
  c4: 66,
  d4: 67,
  e4: 68,
  f4: 69,
  g4: 70,
  h4: 71,
  a3: 80,
  b3: 81,
  c3: 82,
  d3: 83,
  e3: 84,
  f3: 85,
  g3: 86,
  h3: 87,
  a2: 96,
  b2: 97,
  c2: 98,
  d2: 99,
  e2: 100,
  f2: 101,
  g2: 102,
  h2: 103,
  a1: 112,
  b1: 113,
  c1: 114,
  d1: 115,
  e1: 116,
  f1: 117,
  g1: 118,
  h1: 119
}, wl = {
  b: [16, 32, 17, 15],
  w: [-16, -32, -17, -15]
}, nf = {
  n: [-18, -33, -31, -14, 18, 33, 31, 14],
  b: [-17, -15, 17, 15],
  r: [-16, 1, 16, -1],
  q: [-17, -16, -15, 1, 17, 16, 15, -1],
  k: [-17, -16, -15, 1, 17, 16, 15, -1]
}, mv = [
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  24,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  2,
  24,
  2,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  2,
  53,
  56,
  53,
  2,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  24,
  24,
  24,
  24,
  24,
  56,
  0,
  56,
  24,
  24,
  24,
  24,
  24,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  2,
  53,
  56,
  53,
  2,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  2,
  24,
  2,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  24,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  20
], vv = [
  17,
  0,
  0,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  17,
  0,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  16,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  16,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  16,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  -16,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  -16,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  -16,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  0,
  -17,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  0,
  0,
  -17
], yv = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 }, Sv = "pnbrqkPNBRQK", rf = [xa, xi, Zr, Zt], wv = 7, Cv = 6, kv = 1, xv = 0, li = {
  [we]: K.KSIDE_CASTLE,
  [Zt]: K.QSIDE_CASTLE
}, Gt = {
  w: [
    { square: W.a1, flag: K.QSIDE_CASTLE },
    { square: W.h1, flag: K.KSIDE_CASTLE }
  ],
  b: [
    { square: W.a8, flag: K.QSIDE_CASTLE },
    { square: W.h8, flag: K.KSIDE_CASTLE }
  ]
}, Ev = { b: kv, w: Cv }, Cl = "--";
function In(e) {
  return e >> 4;
}
function No(e) {
  return e & 15;
}
function Xh(e) {
  return "0123456789".indexOf(e) !== -1;
}
function _e(e) {
  const t = No(e), n = In(e);
  return "abcdefgh".substring(t, t + 1) + "87654321".substring(n, n + 1);
}
function Qr(e) {
  return e === Me ? et : Me;
}
function _v(e) {
  const t = e.split(/\s+/);
  if (t.length !== 6)
    return {
      ok: !1,
      error: "Invalid FEN: must contain six space-delimited fields"
    };
  const n = parseInt(t[5], 10);
  if (isNaN(n) || n <= 0)
    return {
      ok: !1,
      error: "Invalid FEN: move number must be a positive integer"
    };
  const r = parseInt(t[4], 10);
  if (isNaN(r) || r < 0)
    return {
      ok: !1,
      error: "Invalid FEN: half move counter number must be a non-negative integer"
    };
  if (!/^(-|[abcdefgh][36])$/.test(t[3]))
    return { ok: !1, error: "Invalid FEN: en-passant square is invalid" };
  if (/[^kKqQ-]/.test(t[2]))
    return { ok: !1, error: "Invalid FEN: castling availability is invalid" };
  if (!/^(w|b)$/.test(t[1]))
    return { ok: !1, error: "Invalid FEN: side-to-move is invalid" };
  const o = t[0].split("/");
  if (o.length !== 8)
    return {
      ok: !1,
      error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
    };
  for (let s = 0; s < o.length; s++) {
    let l = 0, a = !1;
    for (let u = 0; u < o[s].length; u++)
      if (Xh(o[s][u])) {
        if (a)
          return {
            ok: !1,
            error: "Invalid FEN: piece data is invalid (consecutive number)"
          };
        l += parseInt(o[s][u], 10), a = !0;
      } else {
        if (!/^[prnbqkPRNBQK]$/.test(o[s][u]))
          return {
            ok: !1,
            error: "Invalid FEN: piece data is invalid (invalid piece)"
          };
        l += 1, a = !1;
      }
    if (l !== 8)
      return {
        ok: !1,
        error: "Invalid FEN: piece data is invalid (too many squares in rank)"
      };
  }
  if (t[3][1] == "3" && t[1] == "w" || t[3][1] == "6" && t[1] == "b")
    return { ok: !1, error: "Invalid FEN: illegal en-passant square" };
  const i = [
    { color: "white", regex: /K/g },
    { color: "black", regex: /k/g }
  ];
  for (const { color: s, regex: l } of i) {
    if (!l.test(t[0]))
      return { ok: !1, error: `Invalid FEN: missing ${s} king` };
    if ((t[0].match(l) || []).length > 1)
      return { ok: !1, error: `Invalid FEN: too many ${s} kings` };
  }
  return Array.from(o[0] + o[7]).some((s) => s.toUpperCase() === "P") ? {
    ok: !1,
    error: "Invalid FEN: some pawns are on the edge rows"
  } : { ok: !0 };
}
function Ov(e, t) {
  const n = e.from, r = e.to, o = e.piece;
  let i = 0, s = 0, l = 0;
  for (let a = 0, u = t.length; a < u; a++) {
    const f = t[a].from, d = t[a].to, c = t[a].piece;
    o === c && n !== f && r === d && (i++, In(n) === In(f) && s++, No(n) === No(f) && l++);
  }
  return i > 0 ? s > 0 && l > 0 ? _e(n) : l > 0 ? _e(n).charAt(1) : _e(n).charAt(0) : "";
}
function Yt(e, t, n, r, o, i = void 0, s = K.NORMAL) {
  const l = In(r);
  if (o === ve && (l === wv || l === xv))
    for (let a = 0; a < rf.length; a++) {
      const u = rf[a];
      e.push({
        color: t,
        from: n,
        to: r,
        piece: o,
        captured: i,
        promotion: u,
        flags: s | K.PROMOTION
      });
    }
  else
    e.push({
      color: t,
      from: n,
      to: r,
      piece: o,
      captured: i,
      flags: s
    });
}
function of(e) {
  let t = e.charAt(0);
  return t >= "a" && t <= "h" ? e.match(/[a-h]\d.*[a-h]\d/) ? void 0 : ve : (t = t.toLowerCase(), t === "o" ? we : t);
}
function kl(e) {
  return e.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
}
class sf {
  constructor(t = Sl, { skipValidation: n = !1 } = {}) {
    re(this, "_board", new Array(128));
    re(this, "_turn", Me);
    re(this, "_header", {});
    re(this, "_kings", { w: De, b: De });
    re(this, "_epSquare", -1);
    re(this, "_halfMoves", 0);
    re(this, "_moveNumber", 0);
    re(this, "_history", []);
    re(this, "_comments", {});
    re(this, "_castling", { w: 0, b: 0 });
    re(this, "_hash", 0n);
    // tracks number of times a position has been seen for repetition checking
    re(this, "_positionCount", /* @__PURE__ */ new Map());
    this.load(t, { skipValidation: n });
  }
  clear({ preserveHeaders: t = !1 } = {}) {
    this._board = new Array(128), this._kings = { w: De, b: De }, this._turn = Me, this._castling = { w: 0, b: 0 }, this._epSquare = De, this._halfMoves = 0, this._moveNumber = 1, this._history = [], this._comments = {}, this._header = t ? this._header : { ...gv }, this._hash = this._computeHash(), this._positionCount = /* @__PURE__ */ new Map(), this._header.SetUp = null, this._header.FEN = null;
  }
  load(t, { skipValidation: n = !1, preserveHeaders: r = !1 } = {}) {
    let o = t.split(/\s+/);
    if (o.length >= 2 && o.length < 6) {
      const l = ["-", "-", "0", "1"];
      t = o.concat(l.slice(-(6 - o.length))).join(" ");
    }
    if (o = t.split(/\s+/), !n) {
      const { ok: l, error: a } = _v(t);
      if (!l)
        throw new Error(a);
    }
    const i = o[0];
    let s = 0;
    this.clear({ preserveHeaders: r });
    for (let l = 0; l < i.length; l++) {
      const a = i.charAt(l);
      if (a === "/")
        s += 8;
      else if (Xh(a))
        s += parseInt(a, 10);
      else {
        const u = a < "a" ? Me : et;
        this._put({ type: a.toLowerCase(), color: u }, _e(s)), s++;
      }
    }
    this._turn = o[1], o[2].indexOf("K") > -1 && (this._castling.w |= K.KSIDE_CASTLE), o[2].indexOf("Q") > -1 && (this._castling.w |= K.QSIDE_CASTLE), o[2].indexOf("k") > -1 && (this._castling.b |= K.KSIDE_CASTLE), o[2].indexOf("q") > -1 && (this._castling.b |= K.QSIDE_CASTLE), this._epSquare = o[3] === "-" ? De : W[o[3]], this._halfMoves = parseInt(o[4], 10), this._moveNumber = parseInt(o[5], 10), this._hash = this._computeHash(), this._updateSetup(t), this._incPositionCount();
  }
  fen({ forceEnpassantSquare: t = !1 } = {}) {
    var s, l;
    let n = 0, r = "";
    for (let a = W.a8; a <= W.h1; a++) {
      if (this._board[a]) {
        n > 0 && (r += n, n = 0);
        const { color: u, type: f } = this._board[a];
        r += u === Me ? f.toUpperCase() : f.toLowerCase();
      } else
        n++;
      a + 1 & 136 && (n > 0 && (r += n), a !== W.h1 && (r += "/"), n = 0, a += 8);
    }
    let o = "";
    this._castling[Me] & K.KSIDE_CASTLE && (o += "K"), this._castling[Me] & K.QSIDE_CASTLE && (o += "Q"), this._castling[et] & K.KSIDE_CASTLE && (o += "k"), this._castling[et] & K.QSIDE_CASTLE && (o += "q"), o = o || "-";
    let i = "-";
    if (this._epSquare !== De)
      if (t)
        i = _e(this._epSquare);
      else {
        const a = this._epSquare + (this._turn === Me ? 16 : -16), u = [a + 1, a - 1];
        for (const f of u) {
          if (f & 136)
            continue;
          const d = this._turn;
          if (((s = this._board[f]) == null ? void 0 : s.color) === d && ((l = this._board[f]) == null ? void 0 : l.type) === ve) {
            this._makeMove({
              color: d,
              from: f,
              to: this._epSquare,
              piece: ve,
              captured: ve,
              flags: K.EP_CAPTURE
            });
            const c = !this._isKingAttacked(d);
            if (this._undoMove(), c) {
              i = _e(this._epSquare);
              break;
            }
          }
        }
      }
    return [
      r,
      this._turn,
      o,
      i,
      this._halfMoves,
      this._moveNumber
    ].join(" ");
  }
  _pieceKey(t) {
    if (!this._board[t])
      return 0n;
    const { color: n, type: r } = this._board[t], o = {
      w: 0,
      b: 1
    }[n], i = {
      p: 0,
      n: 1,
      b: 2,
      r: 3,
      q: 4,
      k: 5
    }[r];
    return fv[o][i][t];
  }
  _epKey() {
    return this._epSquare === De ? 0n : dv[this._epSquare & 7];
  }
  _castlingKey() {
    const t = this._castling.w >> 5 | this._castling.b >> 3;
    return hv[t];
  }
  _computeHash() {
    let t = 0n;
    for (let n = W.a8; n <= W.h1; n++) {
      if (n & 136) {
        n += 7;
        continue;
      }
      this._board[n] && (t ^= this._pieceKey(n));
    }
    return t ^= this._epKey(), t ^= this._castlingKey(), this._turn === "b" && (t ^= yl), t;
  }
  /*
   * Called when the initial board setup is changed with put() or remove().
   * modifies the SetUp and FEN properties of the header object. If the FEN
   * is equal to the default position, the SetUp and FEN are deleted the setup
   * is only updated if history.length is zero, ie moves haven't been made.
   */
  _updateSetup(t) {
    this._history.length > 0 || (t !== Sl ? (this._header.SetUp = "1", this._header.FEN = t) : (this._header.SetUp = null, this._header.FEN = null));
  }
  reset() {
    this.load(Sl);
  }
  get(t) {
    return this._board[W[t]];
  }
  findPiece(t) {
    var r;
    const n = [];
    for (let o = W.a8; o <= W.h1; o++) {
      if (o & 136) {
        o += 7;
        continue;
      }
      !this._board[o] || ((r = this._board[o]) == null ? void 0 : r.color) !== t.color || this._board[o].color === t.color && this._board[o].type === t.type && n.push(_e(o));
    }
    return n;
  }
  put({ type: t, color: n }, r) {
    return this._put({ type: t, color: n }, r) ? (this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), !0) : !1;
  }
  _set(t, n) {
    this._hash ^= this._pieceKey(t), this._board[t] = n, this._hash ^= this._pieceKey(t);
  }
  _put({ type: t, color: n }, r) {
    if (Sv.indexOf(t.toLowerCase()) === -1 || !(r in W))
      return !1;
    const o = W[r];
    if (t == we && !(this._kings[n] == De || this._kings[n] == o))
      return !1;
    const i = this._board[o];
    return i && i.type === we && (this._kings[i.color] = De), this._set(o, { type: t, color: n }), t === we && (this._kings[n] = o), !0;
  }
  _clear(t) {
    this._hash ^= this._pieceKey(t), delete this._board[t];
  }
  remove(t) {
    const n = this.get(t);
    return this._clear(W[t]), n && n.type === we && (this._kings[n.color] = De), this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), n;
  }
  _updateCastlingRights() {
    var r, o, i, s, l, a, u, f, d, c, v, m;
    this._hash ^= this._castlingKey();
    const t = ((r = this._board[W.e1]) == null ? void 0 : r.type) === we && ((o = this._board[W.e1]) == null ? void 0 : o.color) === Me, n = ((i = this._board[W.e8]) == null ? void 0 : i.type) === we && ((s = this._board[W.e8]) == null ? void 0 : s.color) === et;
    (!t || ((l = this._board[W.a1]) == null ? void 0 : l.type) !== Zr || ((a = this._board[W.a1]) == null ? void 0 : a.color) !== Me) && (this._castling.w &= -65), (!t || ((u = this._board[W.h1]) == null ? void 0 : u.type) !== Zr || ((f = this._board[W.h1]) == null ? void 0 : f.color) !== Me) && (this._castling.w &= -33), (!n || ((d = this._board[W.a8]) == null ? void 0 : d.type) !== Zr || ((c = this._board[W.a8]) == null ? void 0 : c.color) !== et) && (this._castling.b &= -65), (!n || ((v = this._board[W.h8]) == null ? void 0 : v.type) !== Zr || ((m = this._board[W.h8]) == null ? void 0 : m.color) !== et) && (this._castling.b &= -33), this._hash ^= this._castlingKey();
  }
  _updateEnPassantSquare() {
    var i, s;
    if (this._epSquare === De)
      return;
    const t = this._epSquare + (this._turn === Me ? -16 : 16), n = this._epSquare + (this._turn === Me ? 16 : -16), r = [n + 1, n - 1];
    if (this._board[t] !== null || this._board[this._epSquare] !== null || ((i = this._board[n]) == null ? void 0 : i.color) !== Qr(this._turn) || ((s = this._board[n]) == null ? void 0 : s.type) !== ve) {
      this._hash ^= this._epKey(), this._epSquare = De;
      return;
    }
    const o = (l) => {
      var a, u;
      return !(l & 136) && ((a = this._board[l]) == null ? void 0 : a.color) === this._turn && ((u = this._board[l]) == null ? void 0 : u.type) === ve;
    };
    r.some(o) || (this._hash ^= this._epKey(), this._epSquare = De);
  }
  _attacked(t, n, r) {
    const o = [];
    for (let i = W.a8; i <= W.h1; i++) {
      if (i & 136) {
        i += 7;
        continue;
      }
      if (this._board[i] === void 0 || this._board[i].color !== t)
        continue;
      const s = this._board[i], l = i - n;
      if (l === 0)
        continue;
      const a = l + 119;
      if (mv[a] & yv[s.type]) {
        if (s.type === ve) {
          if (l > 0 && s.color === Me || l <= 0 && s.color === et)
            if (r)
              o.push(_e(i));
            else
              return !0;
          continue;
        }
        if (s.type === "n" || s.type === "k")
          if (r) {
            o.push(_e(i));
            continue;
          } else
            return !0;
        const u = vv[a];
        let f = i + u, d = !1;
        for (; f !== n; ) {
          if (this._board[f] != null) {
            d = !0;
            break;
          }
          f += u;
        }
        if (!d)
          if (r) {
            o.push(_e(i));
            continue;
          } else
            return !0;
      }
    }
    return r ? o : !1;
  }
  attackers(t, n) {
    return n ? this._attacked(n, W[t], !0) : this._attacked(this._turn, W[t], !0);
  }
  _isKingAttacked(t) {
    const n = this._kings[t];
    return n === -1 ? !1 : this._attacked(Qr(t), n);
  }
  hash() {
    return this._hash.toString(16);
  }
  isAttacked(t, n) {
    return this._attacked(n, W[t]);
  }
  isCheck() {
    return this._isKingAttacked(this._turn);
  }
  inCheck() {
    return this.isCheck();
  }
  isCheckmate() {
    return this.isCheck() && this._moves().length === 0;
  }
  isStalemate() {
    return !this.isCheck() && this._moves().length === 0;
  }
  isInsufficientMaterial() {
    const t = {
      b: 0,
      n: 0,
      r: 0,
      q: 0,
      k: 0,
      p: 0
    }, n = [];
    let r = 0, o = 0;
    for (let i = W.a8; i <= W.h1; i++) {
      if (o = (o + 1) % 2, i & 136) {
        i += 7;
        continue;
      }
      const s = this._board[i];
      s && (t[s.type] = s.type in t ? t[s.type] + 1 : 1, s.type === xi && n.push(o), r++);
    }
    if (r === 2)
      return !0;
    if (
      // k vs. kn .... or .... k vs. kb
      r === 3 && (t[xi] === 1 || t[xa] === 1)
    )
      return !0;
    if (r === t[xi] + 2) {
      let i = 0;
      const s = n.length;
      for (let l = 0; l < s; l++)
        i += n[l];
      if (i === 0 || i === s)
        return !0;
    }
    return !1;
  }
  isThreefoldRepetition() {
    return this._getPositionCount(this._hash) >= 3;
  }
  isDrawByFiftyMoves() {
    return this._halfMoves >= 100;
  }
  isDraw() {
    return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
  }
  isGameOver() {
    return this.isCheckmate() || this.isDraw();
  }
  moves({ verbose: t = !1, square: n = void 0, piece: r = void 0 } = {}) {
    const o = this._moves({ square: n, piece: r });
    return t ? o.map((i) => new si(this, i)) : o.map((i) => this._moveToSan(i, o));
  }
  _moves({ legal: t = !0, piece: n = void 0, square: r = void 0 } = {}) {
    var v;
    const o = r ? r.toLowerCase() : void 0, i = n == null ? void 0 : n.toLowerCase(), s = [], l = this._turn, a = Qr(l);
    let u = W.a8, f = W.h1, d = !1;
    if (o)
      if (o in W)
        u = f = W[o], d = !0;
      else
        return [];
    for (let m = u; m <= f; m++) {
      if (m & 136) {
        m += 7;
        continue;
      }
      if (!this._board[m] || this._board[m].color === a)
        continue;
      const { type: S } = this._board[m];
      let O;
      if (S === ve) {
        if (i && i !== S)
          continue;
        O = m + wl[l][0], this._board[O] || (Yt(s, l, m, O, ve), O = m + wl[l][1], Ev[l] === In(m) && !this._board[O] && Yt(s, l, m, O, ve, void 0, K.BIG_PAWN));
        for (let g = 2; g < 4; g++)
          O = m + wl[l][g], !(O & 136) && (((v = this._board[O]) == null ? void 0 : v.color) === a ? Yt(s, l, m, O, ve, this._board[O].type, K.CAPTURE) : O === this._epSquare && Yt(s, l, m, O, ve, ve, K.EP_CAPTURE));
      } else {
        if (i && i !== S)
          continue;
        for (let g = 0, h = nf[S].length; g < h; g++) {
          const y = nf[S][g];
          for (O = m; O += y, !(O & 136); ) {
            if (!this._board[O])
              Yt(s, l, m, O, S);
            else {
              if (this._board[O].color === l)
                break;
              Yt(s, l, m, O, S, this._board[O].type, K.CAPTURE);
              break;
            }
            if (S === xa || S === we)
              break;
          }
        }
      }
    }
    if ((i === void 0 || i === we) && (!d || f === this._kings[l])) {
      if (this._castling[l] & K.KSIDE_CASTLE) {
        const m = this._kings[l], S = m + 2;
        !this._board[m + 1] && !this._board[S] && !this._attacked(a, this._kings[l]) && !this._attacked(a, m + 1) && !this._attacked(a, S) && Yt(s, l, this._kings[l], S, we, void 0, K.KSIDE_CASTLE);
      }
      if (this._castling[l] & K.QSIDE_CASTLE) {
        const m = this._kings[l], S = m - 2;
        !this._board[m - 1] && !this._board[m - 2] && !this._board[m - 3] && !this._attacked(a, this._kings[l]) && !this._attacked(a, m - 1) && !this._attacked(a, S) && Yt(s, l, this._kings[l], S, we, void 0, K.QSIDE_CASTLE);
      }
    }
    if (!t || this._kings[l] === -1)
      return s;
    const c = [];
    for (let m = 0, S = s.length; m < S; m++)
      this._makeMove(s[m]), this._isKingAttacked(l) || c.push(s[m]), this._undoMove();
    return c;
  }
  move(t, { strict: n = !1 } = {}) {
    let r = null;
    if (typeof t == "string")
      r = this._moveFromSan(t, n);
    else if (t === null)
      r = this._moveFromSan(Cl, n);
    else if (typeof t == "object") {
      const i = this._moves();
      for (let s = 0, l = i.length; s < l; s++)
        if (t.from === _e(i[s].from) && t.to === _e(i[s].to) && (!("promotion" in i[s]) || t.promotion === i[s].promotion)) {
          r = i[s];
          break;
        }
    }
    if (!r)
      throw typeof t == "string" ? new Error(`Invalid move: ${t}`) : new Error(`Invalid move: ${JSON.stringify(t)}`);
    if (this.isCheck() && r.flags & K.NULL_MOVE)
      throw new Error("Null move not allowed when in check");
    const o = new si(this, r);
    return this._makeMove(r), this._incPositionCount(), o;
  }
  _push(t) {
    this._history.push({
      move: t,
      kings: { b: this._kings.b, w: this._kings.w },
      turn: this._turn,
      castling: { b: this._castling.b, w: this._castling.w },
      epSquare: this._epSquare,
      halfMoves: this._halfMoves,
      moveNumber: this._moveNumber
    });
  }
  _movePiece(t, n) {
    this._hash ^= this._pieceKey(t), this._board[n] = this._board[t], delete this._board[t], this._hash ^= this._pieceKey(n);
  }
  _makeMove(t) {
    var o, i, s, l;
    const n = this._turn, r = Qr(n);
    if (this._push(t), t.flags & K.NULL_MOVE) {
      n === et && this._moveNumber++, this._halfMoves++, this._turn = r, this._epSquare = De;
      return;
    }
    if (this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), t.captured && (this._hash ^= this._pieceKey(t.to)), this._movePiece(t.from, t.to), t.flags & K.EP_CAPTURE && (this._turn === et ? this._clear(t.to - 16) : this._clear(t.to + 16)), t.promotion && (this._clear(t.to), this._set(t.to, { type: t.promotion, color: n })), this._board[t.to].type === we) {
      if (this._kings[n] = t.to, t.flags & K.KSIDE_CASTLE) {
        const a = t.to - 1, u = t.to + 1;
        this._movePiece(u, a);
      } else if (t.flags & K.QSIDE_CASTLE) {
        const a = t.to + 1, u = t.to - 2;
        this._movePiece(u, a);
      }
      this._castling[n] = 0;
    }
    if (this._castling[n]) {
      for (let a = 0, u = Gt[n].length; a < u; a++)
        if (t.from === Gt[n][a].square && this._castling[n] & Gt[n][a].flag) {
          this._castling[n] ^= Gt[n][a].flag;
          break;
        }
    }
    if (this._castling[r]) {
      for (let a = 0, u = Gt[r].length; a < u; a++)
        if (t.to === Gt[r][a].square && this._castling[r] & Gt[r][a].flag) {
          this._castling[r] ^= Gt[r][a].flag;
          break;
        }
    }
    if (this._hash ^= this._castlingKey(), t.flags & K.BIG_PAWN) {
      let a;
      n === et ? a = t.to - 16 : a = t.to + 16, !(t.to - 1 & 136) && ((o = this._board[t.to - 1]) == null ? void 0 : o.type) === ve && ((i = this._board[t.to - 1]) == null ? void 0 : i.color) === r || !(t.to + 1 & 136) && ((s = this._board[t.to + 1]) == null ? void 0 : s.type) === ve && ((l = this._board[t.to + 1]) == null ? void 0 : l.color) === r ? (this._epSquare = a, this._hash ^= this._epKey()) : this._epSquare = De;
    } else
      this._epSquare = De;
    t.piece === ve ? this._halfMoves = 0 : t.flags & (K.CAPTURE | K.EP_CAPTURE) ? this._halfMoves = 0 : this._halfMoves++, n === et && this._moveNumber++, this._turn = r, this._hash ^= yl;
  }
  undo() {
    const t = this._hash, n = this._undoMove();
    if (n) {
      const r = new si(this, n);
      return this._decPositionCount(t), r;
    }
    return null;
  }
  _undoMove() {
    const t = this._history.pop();
    if (t === void 0)
      return null;
    this._hash ^= this._epKey(), this._hash ^= this._castlingKey();
    const n = t.move;
    this._kings = t.kings, this._turn = t.turn, this._castling = t.castling, this._epSquare = t.epSquare, this._halfMoves = t.halfMoves, this._moveNumber = t.moveNumber, this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), this._hash ^= yl;
    const r = this._turn, o = Qr(r);
    if (n.flags & K.NULL_MOVE)
      return n;
    if (this._movePiece(n.to, n.from), n.piece && (this._clear(n.from), this._set(n.from, { type: n.piece, color: r })), n.captured)
      if (n.flags & K.EP_CAPTURE) {
        let i;
        r === et ? i = n.to - 16 : i = n.to + 16, this._set(i, { type: ve, color: o });
      } else
        this._set(n.to, { type: n.captured, color: o });
    if (n.flags & (K.KSIDE_CASTLE | K.QSIDE_CASTLE)) {
      let i, s;
      n.flags & K.KSIDE_CASTLE ? (i = n.to + 1, s = n.to - 1) : (i = n.to - 2, s = n.to + 1), this._movePiece(s, i);
    }
    return n;
  }
  pgn({ newline: t = `
`, maxWidth: n = 0 } = {}) {
    const r = [];
    let o = !1;
    for (const c in this._header)
      this._header[c] && r.push(`[${c} "${this._header[c]}"]` + t), o = !0;
    o && this._history.length && r.push(t);
    const i = (c) => {
      const v = this._comments[this.fen()];
      if (typeof v < "u") {
        const m = c.length > 0 ? " " : "";
        c = `${c}${m}{${v}}`;
      }
      return c;
    }, s = [];
    for (; this._history.length > 0; )
      s.push(this._undoMove());
    const l = [];
    let a = "";
    for (s.length === 0 && l.push(i("")); s.length > 0; ) {
      a = i(a);
      const c = s.pop();
      if (!c)
        break;
      if (!this._history.length && c.color === "b") {
        const v = `${this._moveNumber}. ...`;
        a = a ? `${a} ${v}` : v;
      } else c.color === "w" && (a.length && l.push(a), a = this._moveNumber + ".");
      a = a + " " + this._moveToSan(c, this._moves({ legal: !0 })), this._makeMove(c);
    }
    if (a.length && l.push(i(a)), l.push(this._header.Result || "*"), n === 0)
      return r.join("") + l.join(" ");
    const u = function() {
      return r.length > 0 && r[r.length - 1] === " " ? (r.pop(), !0) : !1;
    }, f = function(c, v) {
      for (const m of v.split(" "))
        if (m) {
          if (c + m.length > n) {
            for (; u(); )
              c--;
            r.push(t), c = 0;
          }
          r.push(m), c += m.length, r.push(" "), c++;
        }
      return u() && c--, c;
    };
    let d = 0;
    for (let c = 0; c < l.length; c++) {
      if (d + l[c].length > n && l[c].includes("{")) {
        d = f(d, l[c]);
        continue;
      }
      d + l[c].length > n && c !== 0 ? (r[r.length - 1] === " " && r.pop(), r.push(t), d = 0) : c !== 0 && (r.push(" "), d++), r.push(l[c]), d += l[c].length;
    }
    return r.join("");
  }
  /**
   * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
   */
  header(...t) {
    for (let n = 0; n < t.length; n += 2)
      typeof t[n] == "string" && typeof t[n + 1] == "string" && (this._header[t[n]] = t[n + 1]);
    return this._header;
  }
  // TODO: value validation per spec
  setHeader(t, n) {
    return this._header[t] = n ?? Ea[t] ?? null, this.getHeaders();
  }
  removeHeader(t) {
    return t in this._header ? (this._header[t] = Ea[t] || null, !0) : !1;
  }
  // return only non-null headers (omit placemarker nulls)
  getHeaders() {
    const t = {};
    for (const [n, r] of Object.entries(this._header))
      r !== null && (t[n] = r);
    return t;
  }
  loadPgn(t, { strict: n = !1, newlineChar: r = `\r?
` } = {}) {
    r !== `\r?
` && (t = t.replace(new RegExp(r, "g"), `
`));
    const o = uv(t);
    this.reset();
    const i = o.headers;
    let s = "";
    for (const u in i)
      u.toLowerCase() === "fen" && (s = i[u]), this.header(u, i[u]);
    if (!n)
      s && this.load(s, { preserveHeaders: !0 });
    else if (i.SetUp === "1") {
      if (!("FEN" in i))
        throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
      this.load(i.FEN, { preserveHeaders: !0 });
    }
    let l = o.root;
    for (; l; ) {
      if (l.move) {
        const u = this._moveFromSan(l.move, n);
        if (u == null)
          throw new Error(`Invalid move in PGN: ${l.move}`);
        this._makeMove(u), this._incPositionCount();
      }
      l.comment !== void 0 && (this._comments[this.fen()] = l.comment), l = l.variations[0];
    }
    const a = o.result;
    a && Object.keys(this._header).length && this._header.Result !== a && this.setHeader("Result", a);
  }
  /*
   * Convert a move from 0x88 coordinates to Standard Algebraic Notation
   * (SAN)
   *
   * @param {boolean} strict Use the strict SAN parser. It will throw errors
   * on overly disambiguated moves (see below):
   *
   * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
   * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
   * 4. ... Ne7 is technically the valid SAN
   */
  _moveToSan(t, n) {
    let r = "";
    if (t.flags & K.KSIDE_CASTLE)
      r = "O-O";
    else if (t.flags & K.QSIDE_CASTLE)
      r = "O-O-O";
    else {
      if (t.flags & K.NULL_MOVE)
        return Cl;
      if (t.piece !== ve) {
        const o = Ov(t, n);
        r += t.piece.toUpperCase() + o;
      }
      t.flags & (K.CAPTURE | K.EP_CAPTURE) && (t.piece === ve && (r += _e(t.from)[0]), r += "x"), r += _e(t.to), t.promotion && (r += "=" + t.promotion.toUpperCase());
    }
    return this._makeMove(t), this.isCheck() && (this.isCheckmate() ? r += "#" : r += "+"), this._undoMove(), r;
  }
  // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
  _moveFromSan(t, n = !1) {
    let r = kl(t);
    if (n || (r === "0-0" ? r = "O-O" : r === "0-0-0" && (r = "O-O-O")), r == Cl)
      return {
        color: this._turn,
        from: 0,
        to: 0,
        piece: "k",
        flags: K.NULL_MOVE
      };
    let o = of(r), i = this._moves({ legal: !0, piece: o });
    for (let c = 0, v = i.length; c < v; c++)
      if (r === kl(this._moveToSan(i[c], i)))
        return i[c];
    if (n)
      return null;
    let s, l, a, u, f, d = !1;
    if (l = r.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/), l ? (s = l[1], a = l[2], u = l[3], f = l[4], a.length == 1 && (d = !0)) : (l = r.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/), l && (s = l[1], a = l[2], u = l[3], f = l[4], a.length == 1 && (d = !0))), o = of(r), i = this._moves({
      legal: !0,
      piece: s || o
    }), !u)
      return null;
    for (let c = 0, v = i.length; c < v; c++)
      if (a) {
        if ((!s || s.toLowerCase() == i[c].piece) && W[a] == i[c].from && W[u] == i[c].to && (!f || f.toLowerCase() == i[c].promotion))
          return i[c];
        if (d) {
          const m = _e(i[c].from);
          if ((!s || s.toLowerCase() == i[c].piece) && W[u] == i[c].to && (a == m[0] || a == m[1]) && (!f || f.toLowerCase() == i[c].promotion))
            return i[c];
        }
      } else if (r === kl(this._moveToSan(i[c], i)).replace("x", ""))
        return i[c];
    return null;
  }
  ascii() {
    let t = `   +------------------------+
`;
    for (let n = W.a8; n <= W.h1; n++) {
      if (No(n) === 0 && (t += " " + "87654321"[In(n)] + " |"), this._board[n]) {
        const r = this._board[n].type, i = this._board[n].color === Me ? r.toUpperCase() : r.toLowerCase();
        t += " " + i + " ";
      } else
        t += " . ";
      n + 1 & 136 && (t += `|
`, n += 8);
    }
    return t += `   +------------------------+
`, t += "     a  b  c  d  e  f  g  h", t;
  }
  perft(t) {
    const n = this._moves({ legal: !1 });
    let r = 0;
    const o = this._turn;
    for (let i = 0, s = n.length; i < s; i++)
      this._makeMove(n[i]), this._isKingAttacked(o) || (t - 1 > 0 ? r += this.perft(t - 1) : r++), this._undoMove();
    return r;
  }
  setTurn(t) {
    return this._turn == t ? !1 : (this.move("--"), !0);
  }
  turn() {
    return this._turn;
  }
  board() {
    const t = [];
    let n = [];
    for (let r = W.a8; r <= W.h1; r++)
      this._board[r] == null ? n.push(null) : n.push({
        square: _e(r),
        type: this._board[r].type,
        color: this._board[r].color
      }), r + 1 & 136 && (t.push(n), n = [], r += 8);
    return t;
  }
  squareColor(t) {
    if (t in W) {
      const n = W[t];
      return (In(n) + No(n)) % 2 === 0 ? "light" : "dark";
    }
    return null;
  }
  history({ verbose: t = !1 } = {}) {
    const n = [], r = [];
    for (; this._history.length > 0; )
      n.push(this._undoMove());
    for (; ; ) {
      const o = n.pop();
      if (!o)
        break;
      t ? r.push(new si(this, o)) : r.push(this._moveToSan(o, this._moves())), this._makeMove(o);
    }
    return r;
  }
  /*
   * Keeps track of position occurrence counts for the purpose of repetition
   * checking. Old positions are removed from the map if their counts are reduced to 0.
   */
  _getPositionCount(t) {
    return this._positionCount.get(t) ?? 0;
  }
  _incPositionCount() {
    this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
  }
  _decPositionCount(t) {
    const n = this._positionCount.get(t) ?? 0;
    n === 1 ? this._positionCount.delete(t) : this._positionCount.set(t, n - 1);
  }
  _pruneComments() {
    const t = [], n = {}, r = (o) => {
      o in this._comments && (n[o] = this._comments[o]);
    };
    for (; this._history.length > 0; )
      t.push(this._undoMove());
    for (r(this.fen()); ; ) {
      const o = t.pop();
      if (!o)
        break;
      this._makeMove(o), r(this.fen());
    }
    this._comments = n;
  }
  getComment() {
    return this._comments[this.fen()];
  }
  setComment(t) {
    this._comments[this.fen()] = t.replace("{", "[").replace("}", "]");
  }
  /**
   * @deprecated Renamed to `removeComment` for consistency
   */
  deleteComment() {
    return this.removeComment();
  }
  removeComment() {
    const t = this._comments[this.fen()];
    return delete this._comments[this.fen()], t;
  }
  getComments() {
    return this._pruneComments(), Object.keys(this._comments).map((t) => ({ fen: t, comment: this._comments[t] }));
  }
  /**
   * @deprecated Renamed to `removeComments` for consistency
   */
  deleteComments() {
    return this.removeComments();
  }
  removeComments() {
    return this._pruneComments(), Object.keys(this._comments).map((t) => {
      const n = this._comments[t];
      return delete this._comments[t], { fen: t, comment: n };
    });
  }
  setCastlingRights(t, n) {
    for (const o of [we, Zt])
      n[o] !== void 0 && (n[o] ? this._castling[t] |= li[o] : this._castling[t] &= ~li[o]);
    this._updateCastlingRights();
    const r = this.getCastlingRights(t);
    return (n[we] === void 0 || n[we] === r[we]) && (n[Zt] === void 0 || n[Zt] === r[Zt]);
  }
  getCastlingRights(t) {
    return {
      [we]: (this._castling[t] & li[we]) !== 0,
      [Zt]: (this._castling[t] & li[Zt]) !== 0
    };
  }
  moveNumber() {
    return this._moveNumber;
  }
}
function Tv(e) {
  const t = e.slice(0, 2), n = e.slice(2, 4), r = e.length > 4 ? e[4] : void 0;
  return { from: t, to: n, promotion: r };
}
function Dv(e, t, n) {
  return e.isCheckmate() ? e.turn() === n ? "Checkmate -- you lose!" : "Checkmate -- you win!" : e.isStalemate() ? "Stalemate -- draw!" : e.isDraw() ? "Draw!" : t ? "Thinking..." : e.isCheck() ? "Check!" : e.turn() === n ? "Your turn" : "AI's turn";
}
function Pv(e, t) {
  return e.isGameOver() ? e.isCheckmate() ? e.turn() === t ? "loss" : "win" : "draw" : null;
}
function Nv(e) {
  const { getBestMove: t, engineReady: n, aiDepth: r, playerColor: o, onFenChange: i, onGameOver: s } = e, l = _.useRef(new sf()), [a, u] = _.useState(l.current.fen()), [f, d] = _.useState(!1), [c, v] = _.useState([]), m = _.useRef(Date.now()), S = l.current, O = Dv(S, f, o), g = S.isGameOver(), h = _.useCallback(
    (G) => {
      const F = l.current.fen();
      u(F), i == null || i(F, G.join(" "));
    },
    [i]
  ), y = _.useCallback(
    (G) => {
      const F = Pv(l.current, o);
      F && (s == null || s(F, G.join(" "), G.length));
    },
    [o, s]
  ), C = _.useCallback(
    async (G) => {
      if (!(l.current.isGameOver() || !n)) {
        d(!0);
        try {
          const F = await t(l.current.fen(), r), A = Tv(F), $ = l.current.move({
            from: A.from,
            to: A.to,
            promotion: A.promotion
          });
          if ($) {
            const ee = [...G, $.san];
            v(ee), h(ee), y(ee);
          }
        } catch (F) {
          console.error("Stockfish error:", F);
        } finally {
          d(!1);
        }
      }
    },
    [t, n, r, h, y]
  ), P = _.useCallback(
    (G, F) => {
      if (f || S.isGameOver() || S.turn() !== o)
        return !1;
      let A;
      try {
        A = S.move({
          from: G,
          to: F,
          promotion: "q"
        });
      } catch {
        return !1;
      }
      if (!A) return !1;
      const $ = [...c, A.san];
      return v($), h($), S.isGameOver() ? y($) : C($), !0;
    },
    [S, f, o, c, h, y, C]
  ), D = _.useCallback(() => {
    if (f || c.length === 0) return;
    S.undo(), S.undo();
    const G = c.slice(0, -2);
    v(G), h(G);
  }, [S, f, c, h]), j = _.useCallback(() => {
    g || s == null || s("loss", c.join(" "), c.length);
  }, [g, c, s]), I = _.useCallback(
    (G = "w") => {
      l.current = new sf(), u(l.current.fen()), v([]), d(!1), m.current = Date.now();
    },
    []
  ), H = _.useCallback(
    (G, F) => {
      try {
        l.current.load(G), u(G);
        const A = F ? F.split(" ").filter(Boolean) : [];
        v(A), !l.current.isGameOver() && l.current.turn() !== o && C(A);
      } catch {
        l.current.reset(), u(l.current.fen()), v([]);
      }
    },
    [o, C]
  ), L = _.useCallback(() => {
    n && !l.current.isGameOver() && C([]);
  }, [n, C]);
  return {
    fen: a,
    status: O,
    isGameOver: g,
    isThinking: f,
    moves: c,
    moveCount: c.length,
    onDrop: P,
    undoMove: D,
    resign: j,
    resetGame: I,
    loadGame: H,
    triggerAiFirst: L,
    startTime: m.current
  };
}
function Iv(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
const Io = "abcdefgh".split(""), Ei = {
  a8: "bR",
  b8: "bN",
  c8: "bB",
  d8: "bQ",
  e8: "bK",
  f8: "bB",
  g8: "bN",
  h8: "bR",
  a7: "bP",
  b7: "bP",
  c7: "bP",
  d7: "bP",
  e7: "bP",
  f7: "bP",
  g7: "bP",
  h7: "bP",
  a2: "wP",
  b2: "wP",
  c2: "wP",
  d2: "wP",
  e2: "wP",
  f2: "wP",
  g2: "wP",
  h2: "wP",
  a1: "wR",
  b1: "wN",
  c1: "wB",
  d1: "wQ",
  e1: "wK",
  f1: "wB",
  g1: "wN",
  h1: "wR"
}, Lv = {
  a: 0,
  b: 1,
  c: 2,
  d: 3,
  e: 4,
  f: 5,
  g: 6,
  h: 7
}, jv = {
  a: 7,
  b: 6,
  c: 5,
  d: 4,
  e: 3,
  f: 2,
  g: 1,
  h: 0
}, Rv = [7, 6, 5, 4, 3, 2, 1, 0], Mv = [0, 1, 2, 3, 4, 5, 6, 7], lf = {
  wP: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsx("path", { d: "m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z", style: {
    opacity: "1",
    fill: "#ffffff",
    fillOpacity: "1",
    fillRule: "nonzero",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "miter",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }) })),
  wR: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    opacity: "1",
    fill: "#ffffff",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }, { children: [p.jsx("path", { d: "M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z ", style: { strokeLinecap: "butt" } }), p.jsx("path", { d: "M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z ", style: { strokeLinecap: "butt" } }), p.jsx("path", { d: "M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14", style: { strokeLinecap: "butt" } }), p.jsx("path", { d: "M 34,14 L 31,17 L 14,17 L 11,14" }), p.jsx("path", { d: "M 31,17 L 31,29.5 L 14,29.5 L 14,17", style: { strokeLinecap: "butt", strokeLinejoin: "miter" } }), p.jsx("path", { d: "M 31,29.5 L 32.5,32 L 12.5,32 L 14,29.5" }), p.jsx("path", { d: "M 11,14 L 34,14", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } })] })) })),
  wN: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    opacity: "1",
    fill: "none",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }, { children: [p.jsx("path", { d: "M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18", style: { fill: "#ffffff", stroke: "#000000" } }), p.jsx("path", { d: "M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10", style: { fill: "#ffffff", stroke: "#000000" } }), p.jsx("path", { d: "M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z", style: { fill: "#000000", stroke: "#000000" } }), p.jsx("path", { d: "M 15 15.5 A 0.5 1.5 0 1 1  14,15.5 A 0.5 1.5 0 1 1  15 15.5 z", transform: "matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)", style: { fill: "#000000", stroke: "#000000" } })] })) })),
  wB: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    opacity: "1",
    fill: "none",
    fillRule: "evenodd",
    fillOpacity: "1",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }, { children: [p.jsxs("g", Object.assign({ style: { fill: "#ffffff", stroke: "#000000", strokeLinecap: "butt" } }, { children: [p.jsx("path", { d: "M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z" }), p.jsx("path", { d: "M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" }), p.jsx("path", { d: "M 25 8 A 2.5 2.5 0 1 1  20,8 A 2.5 2.5 0 1 1  25 8 z" })] })), p.jsx("path", { d: "M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } })] })) })),
  wQ: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    fill: "#ffffff",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  } }, { children: [p.jsx("path", { d: "M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z" }), p.jsx("path", { d: "M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 11,36 11,36 C 9.5,37.5 11,38.5 11,38.5 C 17.5,39.5 27.5,39.5 34,38.5 C 34,38.5 35.5,37.5 34,36 C 34,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 z" }), p.jsx("path", { d: "M 11.5,30 C 15,29 30,29 33.5,30", style: { fill: "none" } }), p.jsx("path", { d: "M 12,33.5 C 18,32.5 27,32.5 33,33.5", style: { fill: "none" } }), p.jsx("circle", { cx: "6", cy: "12", r: "2" }), p.jsx("circle", { cx: "14", cy: "9", r: "2" }), p.jsx("circle", { cx: "22.5", cy: "8", r: "2" }), p.jsx("circle", { cx: "31", cy: "9", r: "2" }), p.jsx("circle", { cx: "39", cy: "12", r: "2" })] })) })),
  wK: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    fill: "none",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }, { children: [p.jsx("path", { d: "M 22.5,11.63 L 22.5,6", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } }), p.jsx("path", { d: "M 20,8 L 25,8", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } }), p.jsx("path", { d: "M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25", style: {
    fill: "#ffffff",
    stroke: "#000000",
    strokeLinecap: "butt",
    strokeLinejoin: "miter"
  } }), p.jsx("path", { d: "M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37", style: { fill: "#ffffff", stroke: "#000000" } }), p.jsx("path", { d: "M 12.5,30 C 18,27 27,27 32.5,30", style: { fill: "none", stroke: "#000000" } }), p.jsx("path", { d: "M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5", style: { fill: "none", stroke: "#000000" } }), p.jsx("path", { d: "M 12.5,37 C 18,34 27,34 32.5,37", style: { fill: "none", stroke: "#000000" } })] })) })),
  bP: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsx("path", { d: "m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z", style: {
    opacity: "1",
    fill: "#000000",
    fillOpacity: "1",
    fillRule: "nonzero",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "miter",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }) })),
  bR: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    opacity: "1",
    fill: "#000000",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }, { children: [p.jsx("path", { d: "M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z ", style: { strokeLinecap: "butt" } }), p.jsx("path", { d: "M 12.5,32 L 14,29.5 L 31,29.5 L 32.5,32 L 12.5,32 z ", style: { strokeLinecap: "butt" } }), p.jsx("path", { d: "M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z ", style: { strokeLinecap: "butt" } }), p.jsx("path", { d: "M 14,29.5 L 14,16.5 L 31,16.5 L 31,29.5 L 14,29.5 z ", style: { strokeLinecap: "butt", strokeLinejoin: "miter" } }), p.jsx("path", { d: "M 14,16.5 L 11,14 L 34,14 L 31,16.5 L 14,16.5 z ", style: { strokeLinecap: "butt" } }), p.jsx("path", { d: "M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14 L 11,14 z ", style: { strokeLinecap: "butt" } }), p.jsx("path", { d: "M 12,35.5 L 33,35.5 L 33,35.5", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } }), p.jsx("path", { d: "M 13,31.5 L 32,31.5", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } }), p.jsx("path", { d: "M 14,29.5 L 31,29.5", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } }), p.jsx("path", { d: "M 14,16.5 L 31,16.5", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } }), p.jsx("path", { d: "M 11,14 L 34,14", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } })] })) })),
  bN: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    opacity: "1",
    fill: "none",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }, { children: [p.jsx("path", { d: "M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18", style: { fill: "#000000", stroke: "#000000" } }), p.jsx("path", { d: "M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10", style: { fill: "#000000", stroke: "#000000" } }), p.jsx("path", { d: "M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z", style: { fill: "#ffffff", stroke: "#ffffff" } }), p.jsx("path", { d: "M 15 15.5 A 0.5 1.5 0 1 1  14,15.5 A 0.5 1.5 0 1 1  15 15.5 z", transform: "matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)", style: { fill: "#ffffff", stroke: "#ffffff" } }), p.jsx("path", { d: "M 24.55,10.4 L 24.1,11.85 L 24.6,12 C 27.75,13 30.25,14.49 32.5,18.75 C 34.75,23.01 35.75,29.06 35.25,39 L 35.2,39.5 L 37.45,39.5 L 37.5,39 C 38,28.94 36.62,22.15 34.25,17.66 C 31.88,13.17 28.46,11.02 25.06,10.5 L 24.55,10.4 z ", style: { fill: "#ffffff", stroke: "none" } })] })) })),
  bB: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    opacity: "1",
    fill: "none",
    fillRule: "evenodd",
    fillOpacity: "1",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }, { children: [p.jsxs("g", Object.assign({ style: { fill: "#000000", stroke: "#000000", strokeLinecap: "butt" } }, { children: [p.jsx("path", { d: "M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z" }), p.jsx("path", { d: "M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" }), p.jsx("path", { d: "M 25 8 A 2.5 2.5 0 1 1  20,8 A 2.5 2.5 0 1 1  25 8 z" })] })), p.jsx("path", { d: "M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18", style: { fill: "none", stroke: "#ffffff", strokeLinejoin: "miter" } })] })) })),
  bQ: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    fill: "#000000",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  } }, { children: [p.jsx("path", { d: "M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z", style: { strokeLinecap: "butt", fill: "#000000" } }), p.jsx("path", { d: "m 9,26 c 0,2 1.5,2 2.5,4 1,1.5 1,1 0.5,3.5 -1.5,1 -1,2.5 -1,2.5 -1.5,1.5 0,2.5 0,2.5 6.5,1 16.5,1 23,0 0,0 1.5,-1 0,-2.5 0,0 0.5,-1.5 -1,-2.5 -0.5,-2.5 -0.5,-2 0.5,-3.5 1,-2 2.5,-2 2.5,-4 -8.5,-1.5 -18.5,-1.5 -27,0 z" }), p.jsx("path", { d: "M 11.5,30 C 15,29 30,29 33.5,30" }), p.jsx("path", { d: "m 12,33.5 c 6,-1 15,-1 21,0" }), p.jsx("circle", { cx: "6", cy: "12", r: "2" }), p.jsx("circle", { cx: "14", cy: "9", r: "2" }), p.jsx("circle", { cx: "22.5", cy: "8", r: "2" }), p.jsx("circle", { cx: "31", cy: "9", r: "2" }), p.jsx("circle", { cx: "39", cy: "12", r: "2" }), p.jsx("path", { d: "M 11,38.5 A 35,35 1 0 0 34,38.5", style: { fill: "none", stroke: "#000000", strokeLinecap: "butt" } }), p.jsxs("g", Object.assign({ style: { fill: "none", stroke: "#ffffff" } }, { children: [p.jsx("path", { d: "M 11,29 A 35,35 1 0 1 34,29" }), p.jsx("path", { d: "M 12.5,31.5 L 32.5,31.5" }), p.jsx("path", { d: "M 11.5,34.5 A 35,35 1 0 0 33.5,34.5" }), p.jsx("path", { d: "M 10.5,37.5 A 35,35 1 0 0 34.5,37.5" })] }))] })) })),
  bK: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "45", height: "45" }, { children: p.jsxs("g", Object.assign({ style: {
    fill: "none",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }, { children: [p.jsx("path", { d: "M 22.5,11.63 L 22.5,6", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" }, id: "path6570" }), p.jsx("path", { d: "M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25", style: {
    fill: "#000000",
    fillOpacity: "1",
    strokeLinecap: "butt",
    strokeLinejoin: "miter"
  } }), p.jsx("path", { d: "M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37", style: { fill: "#000000", stroke: "#000000" } }), p.jsx("path", { d: "M 20,8 L 25,8", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } }), p.jsx("path", { d: "M 32,29.5 C 32,29.5 40.5,25.5 38.03,19.85 C 34.15,14 25,18 22.5,24.5 L 22.5,26.6 L 22.5,24.5 C 20,18 10.85,14 6.97,19.85 C 4.5,25.5 13,29.5 13,29.5", style: { fill: "none", stroke: "#ffffff" } }), p.jsx("path", { d: "M 12.5,30 C 18,27 27,27 32.5,30 M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5 M 12.5,37 C 18,34 27,34 32.5,37", style: { fill: "none", stroke: "#ffffff" } })] })) }))
};
function _a(e, t, n) {
  const r = t / 8, o = e === "white" ? Lv : jv, i = e === "white" ? Rv : Mv, s = o[n[0]] * r + r / 2, l = i[parseInt(n[1], 10) - 1] * r + r / 2;
  return { x: s, y: l };
}
function af(e) {
  let t = !1;
  return Object.keys(Ei).forEach((n) => {
    e[n] !== Ei[n] && (t = !0);
  }), Object.keys(e).forEach((n) => {
    Ei[n] !== e[n] && (t = !0);
  }), t;
}
function bv(e, t) {
  const n = {
    removed: {},
    added: {}
  };
  return Object.keys(e).forEach((r) => {
    t[r] !== e[r] && (n.removed[r] = e[r]);
  }), Object.keys(t).forEach((r) => {
    e[r] !== t[r] && (n.added[r] = t[r]);
  }), n;
}
function uf(e) {
  return e === "start" ? Ei : typeof e == "string" ? Av(e) : e;
}
function Av(e) {
  if (!Fv(e))
    return {};
  e = e.replace(/ .+$/, "");
  const t = e.split("/"), n = {};
  let r = 8;
  for (let o = 0; o < 8; o++) {
    const i = t[o].split("");
    let s = 0;
    for (let l = 0; l < i.length; l++)
      if (i[l].search(/[1-8]/) !== -1) {
        const a = parseInt(i[l], 10);
        s = s + a;
      } else {
        const a = Io[s] + r;
        n[a] = $v(i[l]), s = s + 1;
      }
    r = r - 1;
  }
  return n;
}
function Fv(e) {
  e = e.replace(/ .+$/, ""), e = zv(e);
  const t = e.split("/");
  if (t.length !== 8)
    return !1;
  for (let n = 0; n < 8; n++)
    if (t[n].length !== 8 || t[n].search(/[^kqrnbpKQRNBP1]/) !== -1)
      return !1;
  return !0;
}
function zv(e) {
  return e.replace(/8/g, "11111111").replace(/7/g, "1111111").replace(/6/g, "111111").replace(/5/g, "11111").replace(/4/g, "1111").replace(/3/g, "111").replace(/2/g, "11");
}
function $v(e) {
  return e.toLowerCase() === e ? "b" + e.toUpperCase() : "w" + e.toUpperCase();
}
const Uv = (e, t = !0, n, r) => {
  const [o, i] = _.useState([]), [s, l] = _.useState([]), [a, u] = _.useState();
  _.useEffect(() => {
    Array.isArray(e) && (f(), i(
      //filter out arrows which starts and ends in the same square
      e == null ? void 0 : e.filter((m) => m[0] !== m[1])
    ));
  }, [e]), _.useEffect(() => {
    n == null || n(s);
  }, [s]);
  function f() {
    l([]), u(void 0);
  }
  const d = (m, S) => {
    t && u([m, S, r]);
  }, c = [...s, ...o];
  return {
    arrows: c,
    newArrow: a,
    clearArrows: f,
    drawNewArrow: d,
    setArrows: l,
    onArrowDrawEnd: (m, S) => {
      if (m === S || !t)
        return;
      let O;
      const g = [m, S, r];
      c.every(([y, C]) => !(y === m && C === S)) ? O = [...s, g] : O = s.filter(([y, C]) => !(y === m && C === S)), u(void 0), l(O);
    }
  };
}, Jh = _.createContext({}), Vt = () => _.useContext(Jh), Bv = _.forwardRef(({ allowDragOutsideBoard: e = !0, animationDuration: t = 300, areArrowsAllowed: n = !0, arePiecesDraggable: r = !0, arePremovesAllowed: o = !1, autoPromoteToQueen: i = !1, boardOrientation: s = "white", boardWidth: l, children: a, clearPremovesOnRightClick: u = !0, customArrows: f, customArrowColor: d = "rgb(255,170,0)", customBoardStyle: c, customNotationStyle: v, customDarkSquareStyle: m = { backgroundColor: "#B58863" }, customDropSquareStyle: S = {
  boxShadow: "inset 0 0 1px 6px rgba(255,255,255,0.75)"
}, customLightSquareStyle: O = { backgroundColor: "#F0D9B5" }, customPieces: g, customPremoveDarkSquareStyle: h = { backgroundColor: "#A42323" }, customPremoveLightSquareStyle: y = { backgroundColor: "#BD2828" }, customSquare: C = "div", customSquareStyles: P, dropOffBoardAction: D = "snapback", id: j = 0, isDraggablePiece: I = () => !0, getPositionObject: H = () => {
}, onArrowsChange: L = () => {
}, onDragOverSquare: G = () => {
}, onMouseOutSquare: F = () => {
}, onMouseOverSquare: A = () => {
}, onPieceClick: $ = () => {
}, onPieceDragBegin: ee = () => {
}, onPieceDragEnd: xe = () => {
}, onPieceDrop: fe = () => !0, onPieceDropOffBoard: R = () => {
}, onPromotionCheck: V = (Le, Ve, Un) => (Un === "wP" && Le[1] === "7" && Ve[1] === "8" || Un === "bP" && Le[1] === "2" && Ve[1] === "1") && Math.abs(Le.charCodeAt(0) - Ve.charCodeAt(0)) <= 1, onPromotionPieceSelect: Q = () => !0, onSparePieceDrop: ie = () => !0, onSquareClick: ue = () => {
}, onSquareRightClick: lt = () => {
}, position: Fe = "start", promotionDialogVariant: Ot = "default", promotionToSquare: ze = null, showBoardNotation: q = !0, showPromotionDialog: mt = !1, snapToCursor: Rt = !0 }, wn) => {
  const [Le, Ve] = _.useState(uf(Fe)), [Un, Es] = _.useState({ removed: {}, added: {} }), [Bn, Kt] = _.useState(void 0), [_s, Hn] = _.useState(mt && !i), [Os, Fo] = _.useState(null), [Ts, Ir] = _.useState(ze), [Lr, jr] = _.useState([]), Tt = _.useRef(Lr), [Rr, Cn] = _.useState(), [Ds, Ps] = _.useState(Object.assign(Object.assign({}, lf), g)), [Ns, Wn] = _.useState(!1), Vn = _.useRef(), [Kn, Qn] = _.useState(!1), [Is, Ls] = _.useState(null);
  _.useImperativeHandle(wn, () => ({
    clearPremoves(te = !0) {
      qn(te);
    }
  })), _.useEffect(() => {
    Ps(Object.assign(Object.assign({}, lf), g));
  }, [g]), _.useEffect(() => {
    Hn(mt), Ir(ze);
  }, [ze, mt]), _.useEffect(() => {
    var te, T, Ee;
    Ar();
    const J = uf(Fe), Se = bv(Le, J), Ze = ((te = Object.keys(Se.added)) === null || te === void 0 ? void 0 : te.length) <= 2 ? (Ee = (T = Object.entries(Se.added)) === null || T === void 0 ? void 0 : T[0]) === null || Ee === void 0 ? void 0 : Ee[1][0] : void 0;
    if (Kn)
      Ve(J), Qn(!1), o && br(Ze), Vn.current && clearTimeout(Vn.current);
    else if (Ns)
      Ve(J), Qn(!1), o && br(Ze);
    else {
      af(J) && Bn !== void 0 ? Kt(Ze) : af(J) ? Kt(void 0) : Kt("b"), Es(Se), Qn(!0);
      const Ke = setTimeout(() => {
        Ve(J), Qn(!1), o && br(Ze);
      }, t);
      Vn.current = Ke;
    }
    return Wn(!1), H(J), Mr(), () => {
      clearTimeout(Vn.current);
    };
  }, [Fe]);
  const { arrows: zo, newArrow: js, clearArrows: Mr, drawNewArrow: Rs, onArrowDrawEnd: Ms } = Uv(f, n, L, d);
  function bs(te, T, Ee, J) {
    if (te === T)
      return;
    if (Mr(), o && Kn || o && (Bn === Ee[0] || Tt.current.filter((Ze) => Ze.piece[0] === Ee[0]).length > 0)) {
      const Ze = [...Tt.current];
      Ze.push({ sourceSq: te, targetSq: T, piece: Ee }), Tt.current = Ze, jr([...Ze]), Ar();
      return;
    }
    if (!o && Kn)
      return;
    const Se = Object.assign({}, Le);
    Wn(!!J), Kt(Ee[0]), fe.length ? fe(te, T, Ee) || (qn(), Wn(!1)) : (delete Se[te], Se[T] = Ee, Ve(Se)), Ar(), H(Se);
  }
  function As(te) {
    const T = Object.assign({}, Le);
    delete T[te], Ve(T), H(T);
  }
  function br(te) {
    if (Tt.current.length === 0)
      return;
    const T = Tt.current[0];
    if (T.piece[0] !== void 0 && T.piece[0] !== te && fe.length)
      if (Kt(T.piece[0]), Wn(!0), fe(T.sourceSq, T.targetSq, T.piece)) {
        const J = [...Tt.current];
        J.shift(), Tt.current = J, jr([...J]);
      } else
        qn();
  }
  function Fs(te, T) {
    if (!ie(te, T))
      return;
    const J = Object.assign({}, Le);
    J[T] = te, Ve(J), H(J);
  }
  function qn(te = !0) {
    te && Kt(void 0), Tt.current = [], jr([]);
  }
  function Ar() {
    Fo(null), Ir(null), Hn(!1);
  }
  function zs(te) {
    Cn(te);
  }
  function k(te) {
    if (Rr) {
      if (Rr === te) {
        Cn(void 0), u && qn(!1), lt(te);
        return;
      }
    } else
      Cn(void 0);
  }
  function Qt() {
    Cn(void 0);
  }
  const Je = {
    allowDragOutsideBoard: e,
    animationDuration: t,
    arePiecesDraggable: r,
    arePremovesAllowed: o,
    arrows: zo,
    autoPromoteToQueen: i,
    boardOrientation: s,
    boardWidth: l,
    chessPieces: Ds,
    clearArrows: Mr,
    clearCurrentRightClickDown: Qt,
    currentPosition: Le,
    currentRightClickDown: Rr,
    customArrowColor: d,
    customBoardStyle: c,
    customDarkSquareStyle: m,
    customDropSquareStyle: S,
    customLightSquareStyle: O,
    customNotationStyle: v,
    customPremoveDarkSquareStyle: h,
    customPremoveLightSquareStyle: y,
    customSquare: C,
    customSquareStyles: P,
    deletePieceFromSquare: As,
    drawNewArrow: Rs,
    dropOffBoardAction: D,
    handleSetPosition: bs,
    handleSparePieceDrop: Fs,
    id: j,
    isDraggablePiece: I,
    isWaitingForAnimation: Kn,
    lastPieceColour: Bn,
    lastSquareDraggedOver: Is,
    newArrow: js,
    onArrowDrawEnd: Ms,
    onDragOverSquare: G,
    onMouseOutSquare: F,
    onMouseOverSquare: A,
    onPieceClick: $,
    onPieceDragBegin: ee,
    onPieceDragEnd: xe,
    onPieceDrop: fe,
    onPieceDropOffBoard: R,
    onPromotionCheck: V,
    onPromotionPieceSelect: Q,
    onRightClickDown: zs,
    onRightClickUp: k,
    onSparePieceDrop: ie,
    onSquareClick: ue,
    positionDifferences: Un,
    premoves: Lr,
    promoteFromSquare: Os,
    promoteToSquare: Ts,
    promotionDialogVariant: Ot,
    setLastSquareDraggedOver: Ls,
    setPromoteFromSquare: Fo,
    setPromoteToSquare: Ir,
    setShowPromoteDialog: Hn,
    showBoardNotation: q,
    showPromoteDialog: _s,
    snapToCursor: Rt
  };
  return p.jsx(Jh.Provider, Object.assign({ value: Je }, { children: a }));
});
function Hv({ row: e, col: t }) {
  const { boardOrientation: n, boardWidth: r, customDarkSquareStyle: o, customLightSquareStyle: i, customNotationStyle: s } = Vt(), l = i.backgroundColor, a = o.backgroundColor, u = t === 0, f = e === 7, d = u && f;
  function c() {
    return n === "white" ? 8 - e : e + 1;
  }
  function v() {
    return n === "black" ? Io[7 - t] : Io[t];
  }
  function m() {
    return p.jsxs(p.Fragment, { children: [p.jsx("div", Object.assign({ style: Object.assign(Object.assign({ zIndex: 3, position: "absolute" }, { color: l }), ff(r, s)) }, { children: c() })), p.jsx("div", Object.assign({ style: Object.assign(Object.assign({ zIndex: 3, position: "absolute" }, { color: l }), cf(r, s)) }, { children: v() }))] });
  }
  function S() {
    return p.jsx("div", Object.assign({ style: Object.assign(Object.assign({ userSelect: "none", zIndex: 3, position: "absolute" }, { color: t % 2 !== 0 ? a : l }), cf(r, s)) }, { children: v() }));
  }
  function O() {
    return p.jsx("div", Object.assign({ style: Object.assign(Object.assign({ userSelect: "none", zIndex: 3, position: "absolute" }, n === "black" ? { color: e % 2 === 0 ? a : l } : { color: e % 2 === 0 ? a : l }), ff(r, s)) }, { children: c() }));
  }
  return d ? m() : f ? S() : u ? O() : null;
}
const cf = (e, t) => Object.assign({ alignSelf: "flex-end", paddingLeft: e / 8 - e / 48, fontSize: e / 48 }, t), ff = (e, t) => Object.assign({ alignSelf: "flex-start", paddingRight: e / 8 - e / 48, fontSize: e / 48 }, t), Zh = _.createContext({
  dragDropManager: void 0
});
function at(e) {
  return "Minified Redux error #" + e + "; visit https://redux.js.org/Errors?code=" + e + " for the full message or use the non-minified dev environment for full errors. ";
}
var df = function() {
  return typeof Symbol == "function" && Symbol.observable || "@@observable";
}(), hf = function() {
  return Math.random().toString(36).substring(7).split("").join(".");
}, pf = {
  INIT: "@@redux/INIT" + hf(),
  REPLACE: "@@redux/REPLACE" + hf()
};
function Wv(e) {
  if (typeof e != "object" || e === null) return !1;
  for (var t = e; Object.getPrototypeOf(t) !== null; )
    t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t;
}
function ep(e, t, n) {
  var r;
  if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function")
    throw new Error(at(0));
  if (typeof t == "function" && typeof n > "u" && (n = t, t = void 0), typeof n < "u") {
    if (typeof n != "function")
      throw new Error(at(1));
    return n(ep)(e, t);
  }
  if (typeof e != "function")
    throw new Error(at(2));
  var o = e, i = t, s = [], l = s, a = !1;
  function u() {
    l === s && (l = s.slice());
  }
  function f() {
    if (a)
      throw new Error(at(3));
    return i;
  }
  function d(S) {
    if (typeof S != "function")
      throw new Error(at(4));
    if (a)
      throw new Error(at(5));
    var O = !0;
    return u(), l.push(S), function() {
      if (O) {
        if (a)
          throw new Error(at(6));
        O = !1, u();
        var h = l.indexOf(S);
        l.splice(h, 1), s = null;
      }
    };
  }
  function c(S) {
    if (!Wv(S))
      throw new Error(at(7));
    if (typeof S.type > "u")
      throw new Error(at(8));
    if (a)
      throw new Error(at(9));
    try {
      a = !0, i = o(i, S);
    } finally {
      a = !1;
    }
    for (var O = s = l, g = 0; g < O.length; g++) {
      var h = O[g];
      h();
    }
    return S;
  }
  function v(S) {
    if (typeof S != "function")
      throw new Error(at(10));
    o = S, c({
      type: pf.REPLACE
    });
  }
  function m() {
    var S, O = d;
    return S = {
      /**
       * The minimal observable subscription method.
       * @param {Object} observer Any object that can be used as an observer.
       * The observer object should have a `next` method.
       * @returns {subscription} An object with an `unsubscribe` method that can
       * be used to unsubscribe the observable from the store, and prevent further
       * emission of values from the observable.
       */
      subscribe: function(h) {
        if (typeof h != "object" || h === null)
          throw new Error(at(11));
        function y() {
          h.next && h.next(f());
        }
        y();
        var C = O(y);
        return {
          unsubscribe: C
        };
      }
    }, S[df] = function() {
      return this;
    }, S;
  }
  return c({
    type: pf.INIT
  }), r = {
    dispatch: c,
    subscribe: d,
    getState: f,
    replaceReducer: v
  }, r[df] = m, r;
}
function Y(e, t, ...n) {
  if (Vv() && t === void 0)
    throw new Error("invariant requires an error message argument");
  if (!e) {
    let r;
    if (t === void 0)
      r = new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
    else {
      let o = 0;
      r = new Error(t.replace(/%s/g, function() {
        return n[o++];
      })), r.name = "Invariant Violation";
    }
    throw r.framesToPop = 1, r;
  }
}
function Vv() {
  return typeof process < "u" && !0;
}
function Kv(e, t, n) {
  return t.split(".").reduce(
    (r, o) => r && r[o] ? r[o] : n || null,
    e
  );
}
function Qv(e, t) {
  return e.filter(
    (n) => n !== t
  );
}
function tp(e) {
  return typeof e == "object";
}
function qv(e, t) {
  const n = /* @__PURE__ */ new Map(), r = (i) => {
    n.set(i, n.has(i) ? n.get(i) + 1 : 1);
  };
  e.forEach(r), t.forEach(r);
  const o = [];
  return n.forEach((i, s) => {
    i === 1 && o.push(s);
  }), o;
}
function Gv(e, t) {
  return e.filter(
    (n) => t.indexOf(n) > -1
  );
}
const Ou = "dnd-core/INIT_COORDS", Ss = "dnd-core/BEGIN_DRAG", Tu = "dnd-core/PUBLISH_DRAG_SOURCE", ws = "dnd-core/HOVER", Cs = "dnd-core/DROP", ks = "dnd-core/END_DRAG";
function gf(e, t) {
  return {
    type: Ou,
    payload: {
      sourceClientOffset: t || null,
      clientOffset: e || null
    }
  };
}
const Yv = {
  type: Ou,
  payload: {
    clientOffset: null,
    sourceClientOffset: null
  }
};
function Xv(e) {
  return function(n = [], r = {
    publishSource: !0
  }) {
    const { publishSource: o = !0, clientOffset: i, getSourceClientOffset: s } = r, l = e.getMonitor(), a = e.getRegistry();
    e.dispatch(gf(i)), Jv(n, l, a);
    const u = t1(n, l);
    if (u == null) {
      e.dispatch(Yv);
      return;
    }
    let f = null;
    if (i) {
      if (!s)
        throw new Error("getSourceClientOffset must be defined");
      Zv(s), f = s(u);
    }
    e.dispatch(gf(i, f));
    const c = a.getSource(u).beginDrag(l, u);
    if (c == null)
      return;
    e1(c), a.pinSource(u);
    const v = a.getSourceType(u);
    return {
      type: Ss,
      payload: {
        itemType: v,
        item: c,
        sourceId: u,
        clientOffset: i || null,
        sourceClientOffset: f || null,
        isSourcePublic: !!o
      }
    };
  };
}
function Jv(e, t, n) {
  Y(!t.isDragging(), "Cannot call beginDrag while dragging."), e.forEach(function(r) {
    Y(n.getSource(r), "Expected sourceIds to be registered.");
  });
}
function Zv(e) {
  Y(typeof e == "function", "When clientOffset is provided, getSourceClientOffset must be a function.");
}
function e1(e) {
  Y(tp(e), "Item must be an object.");
}
function t1(e, t) {
  let n = null;
  for (let r = e.length - 1; r >= 0; r--)
    if (t.canDragSource(e[r])) {
      n = e[r];
      break;
    }
  return n;
}
function n1(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function r1(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {}, r = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(o) {
      return Object.getOwnPropertyDescriptor(n, o).enumerable;
    }))), r.forEach(function(o) {
      n1(e, o, n[o]);
    });
  }
  return e;
}
function o1(e) {
  return function(n = {}) {
    const r = e.getMonitor(), o = e.getRegistry();
    i1(r), a1(r).forEach((s, l) => {
      const a = s1(s, l, o, r), u = {
        type: Cs,
        payload: {
          dropResult: r1({}, n, a)
        }
      };
      e.dispatch(u);
    });
  };
}
function i1(e) {
  Y(e.isDragging(), "Cannot call drop while not dragging."), Y(!e.didDrop(), "Cannot call drop twice during one drag operation.");
}
function s1(e, t, n, r) {
  const o = n.getTarget(e);
  let i = o ? o.drop(r, e) : void 0;
  return l1(i), typeof i > "u" && (i = t === 0 ? {} : r.getDropResult()), i;
}
function l1(e) {
  Y(typeof e > "u" || tp(e), "Drop result must either be an object or undefined.");
}
function a1(e) {
  const t = e.getTargetIds().filter(e.canDropOnTarget, e);
  return t.reverse(), t;
}
function u1(e) {
  return function() {
    const n = e.getMonitor(), r = e.getRegistry();
    c1(n);
    const o = n.getSourceId();
    return o != null && (r.getSource(o, !0).endDrag(n, o), r.unpinSource()), {
      type: ks
    };
  };
}
function c1(e) {
  Y(e.isDragging(), "Cannot call endDrag while not dragging.");
}
function Oa(e, t) {
  return t === null ? e === null : Array.isArray(e) ? e.some(
    (n) => n === t
  ) : e === t;
}
function f1(e) {
  return function(n, { clientOffset: r } = {}) {
    d1(n);
    const o = n.slice(0), i = e.getMonitor(), s = e.getRegistry(), l = i.getItemType();
    return p1(o, s, l), h1(o, i, s), g1(o, i, s), {
      type: ws,
      payload: {
        targetIds: o,
        clientOffset: r || null
      }
    };
  };
}
function d1(e) {
  Y(Array.isArray(e), "Expected targetIds to be an array.");
}
function h1(e, t, n) {
  Y(t.isDragging(), "Cannot call hover while not dragging."), Y(!t.didDrop(), "Cannot call hover after drop.");
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    Y(e.lastIndexOf(o) === r, "Expected targetIds to be unique in the passed array.");
    const i = n.getTarget(o);
    Y(i, "Expected targetIds to be registered.");
  }
}
function p1(e, t, n) {
  for (let r = e.length - 1; r >= 0; r--) {
    const o = e[r], i = t.getTargetType(o);
    Oa(i, n) || e.splice(r, 1);
  }
}
function g1(e, t, n) {
  e.forEach(function(r) {
    n.getTarget(r).hover(t, r);
  });
}
function m1(e) {
  return function() {
    if (e.getMonitor().isDragging())
      return {
        type: Tu
      };
  };
}
function v1(e) {
  return {
    beginDrag: Xv(e),
    publishDragSource: m1(e),
    hover: f1(e),
    drop: o1(e),
    endDrag: u1(e)
  };
}
class y1 {
  receiveBackend(t) {
    this.backend = t;
  }
  getMonitor() {
    return this.monitor;
  }
  getBackend() {
    return this.backend;
  }
  getRegistry() {
    return this.monitor.registry;
  }
  getActions() {
    const t = this, { dispatch: n } = this.store;
    function r(i) {
      return (...s) => {
        const l = i.apply(t, s);
        typeof l < "u" && n(l);
      };
    }
    const o = v1(this);
    return Object.keys(o).reduce((i, s) => {
      const l = o[s];
      return i[s] = r(l), i;
    }, {});
  }
  dispatch(t) {
    this.store.dispatch(t);
  }
  constructor(t, n) {
    this.isSetUp = !1, this.handleRefCountChange = () => {
      const r = this.store.getState().refCount > 0;
      this.backend && (r && !this.isSetUp ? (this.backend.setup(), this.isSetUp = !0) : !r && this.isSetUp && (this.backend.teardown(), this.isSetUp = !1));
    }, this.store = t, this.monitor = n, t.subscribe(this.handleRefCountChange);
  }
}
function S1(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function np(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function w1(e) {
  const { clientOffset: t, initialClientOffset: n, initialSourceClientOffset: r } = e;
  return !t || !n || !r ? null : np(S1(t, r), n);
}
function C1(e) {
  const { clientOffset: t, initialClientOffset: n } = e;
  return !t || !n ? null : np(t, n);
}
const uo = [], Du = [];
uo.__IS_NONE__ = !0;
Du.__IS_ALL__ = !0;
function k1(e, t) {
  return e === uo ? !1 : e === Du || typeof t > "u" ? !0 : Gv(t, e).length > 0;
}
class x1 {
  subscribeToStateChange(t, n = {}) {
    const { handlerIds: r } = n;
    Y(typeof t == "function", "listener must be a function."), Y(typeof r > "u" || Array.isArray(r), "handlerIds, when specified, must be an array of strings.");
    let o = this.store.getState().stateId;
    const i = () => {
      const s = this.store.getState(), l = s.stateId;
      try {
        l === o || l === o + 1 && !k1(s.dirtyHandlerIds, r) || t();
      } finally {
        o = l;
      }
    };
    return this.store.subscribe(i);
  }
  subscribeToOffsetChange(t) {
    Y(typeof t == "function", "listener must be a function.");
    let n = this.store.getState().dragOffset;
    const r = () => {
      const o = this.store.getState().dragOffset;
      o !== n && (n = o, t());
    };
    return this.store.subscribe(r);
  }
  canDragSource(t) {
    if (!t)
      return !1;
    const n = this.registry.getSource(t);
    return Y(n, `Expected to find a valid source. sourceId=${t}`), this.isDragging() ? !1 : n.canDrag(this, t);
  }
  canDropOnTarget(t) {
    if (!t)
      return !1;
    const n = this.registry.getTarget(t);
    if (Y(n, `Expected to find a valid target. targetId=${t}`), !this.isDragging() || this.didDrop())
      return !1;
    const r = this.registry.getTargetType(t), o = this.getItemType();
    return Oa(r, o) && n.canDrop(this, t);
  }
  isDragging() {
    return !!this.getItemType();
  }
  isDraggingSource(t) {
    if (!t)
      return !1;
    const n = this.registry.getSource(t, !0);
    if (Y(n, `Expected to find a valid source. sourceId=${t}`), !this.isDragging() || !this.isSourcePublic())
      return !1;
    const r = this.registry.getSourceType(t), o = this.getItemType();
    return r !== o ? !1 : n.isDragging(this, t);
  }
  isOverTarget(t, n = {
    shallow: !1
  }) {
    if (!t)
      return !1;
    const { shallow: r } = n;
    if (!this.isDragging())
      return !1;
    const o = this.registry.getTargetType(t), i = this.getItemType();
    if (i && !Oa(o, i))
      return !1;
    const s = this.getTargetIds();
    if (!s.length)
      return !1;
    const l = s.indexOf(t);
    return r ? l === s.length - 1 : l > -1;
  }
  getItemType() {
    return this.store.getState().dragOperation.itemType;
  }
  getItem() {
    return this.store.getState().dragOperation.item;
  }
  getSourceId() {
    return this.store.getState().dragOperation.sourceId;
  }
  getTargetIds() {
    return this.store.getState().dragOperation.targetIds;
  }
  getDropResult() {
    return this.store.getState().dragOperation.dropResult;
  }
  didDrop() {
    return this.store.getState().dragOperation.didDrop;
  }
  isSourcePublic() {
    return !!this.store.getState().dragOperation.isSourcePublic;
  }
  getInitialClientOffset() {
    return this.store.getState().dragOffset.initialClientOffset;
  }
  getInitialSourceClientOffset() {
    return this.store.getState().dragOffset.initialSourceClientOffset;
  }
  getClientOffset() {
    return this.store.getState().dragOffset.clientOffset;
  }
  getSourceClientOffset() {
    return w1(this.store.getState().dragOffset);
  }
  getDifferenceFromInitialOffset() {
    return C1(this.store.getState().dragOffset);
  }
  constructor(t, n) {
    this.store = t, this.registry = n;
  }
}
const mf = typeof global < "u" ? global : self, rp = mf.MutationObserver || mf.WebKitMutationObserver;
function op(e) {
  return function() {
    const n = setTimeout(o, 0), r = setInterval(o, 50);
    function o() {
      clearTimeout(n), clearInterval(r), e();
    }
  };
}
function E1(e) {
  let t = 1;
  const n = new rp(e), r = document.createTextNode("");
  return n.observe(r, {
    characterData: !0
  }), function() {
    t = -t, r.data = t;
  };
}
const _1 = typeof rp == "function" ? (
  // reliably everywhere they are implemented.
  // They are implemented in all modern browsers.
  //
  // - Android 4-4.3
  // - Chrome 26-34
  // - Firefox 14-29
  // - Internet Explorer 11
  // - iPad Safari 6-7.1
  // - iPhone Safari 7-7.1
  // - Safari 6-7
  E1
) : (
  // task queue, are implemented in Internet Explorer 10, Safari 5.0-1, and Opera
  // 11-12, and in web workers in many engines.
  // Although message channels yield to any queued rendering and IO tasks, they
  // would be better than imposing the 4ms delay of timers.
  // However, they do not work reliably in Internet Explorer or Safari.
  // Internet Explorer 10 is the only browser that has setImmediate but does
  // not have MutationObservers.
  // Although setImmediate yields to the browser's renderer, it would be
  // preferrable to falling back to setTimeout since it does not have
  // the minimum 4ms penalty.
  // Unfortunately there appears to be a bug in Internet Explorer 10 Mobile (and
  // Desktop to a lesser extent) that renders both setImmediate and
  // MessageChannel useless for the purposes of ASAP.
  // https://github.com/kriskowal/q/issues/396
  // Timers are implemented universally.
  // We fall back to timers in workers in most engines, and in foreground
  // contexts in the following browsers.
  // However, note that even this simple case requires nuances to operate in a
  // broad spectrum of browsers.
  //
  // - Firefox 3-13
  // - Internet Explorer 6-9
  // - iPad Safari 4.3
  // - Lynx 2.8.7
  op
);
class O1 {
  // Use the fastest means possible to execute a task in its own turn, with
  // priority over other events including IO, animation, reflow, and redraw
  // events in browsers.
  //
  // An exception thrown by a task will permanently interrupt the processing of
  // subsequent tasks. The higher level `asap` function ensures that if an
  // exception is thrown by a task, that the task queue will continue flushing as
  // soon as possible, but if you use `rawAsap` directly, you are responsible to
  // either ensure that no exceptions are thrown from your task, or to manually
  // call `rawAsap.requestFlush` if an exception is thrown.
  enqueueTask(t) {
    const { queue: n, requestFlush: r } = this;
    n.length || (r(), this.flushing = !0), n[n.length] = t;
  }
  constructor() {
    this.queue = [], this.pendingErrors = [], this.flushing = !1, this.index = 0, this.capacity = 1024, this.flush = () => {
      const { queue: t } = this;
      for (; this.index < t.length; ) {
        const n = this.index;
        if (this.index++, t[n].call(), this.index > this.capacity) {
          for (let r = 0, o = t.length - this.index; r < o; r++)
            t[r] = t[r + this.index];
          t.length -= this.index, this.index = 0;
        }
      }
      t.length = 0, this.index = 0, this.flushing = !1;
    }, this.registerPendingError = (t) => {
      this.pendingErrors.push(t), this.requestErrorThrow();
    }, this.requestFlush = _1(this.flush), this.requestErrorThrow = op(() => {
      if (this.pendingErrors.length)
        throw this.pendingErrors.shift();
    });
  }
}
class T1 {
  call() {
    try {
      this.task && this.task();
    } catch (t) {
      this.onError(t);
    } finally {
      this.task = null, this.release(this);
    }
  }
  constructor(t, n) {
    this.onError = t, this.release = n, this.task = null;
  }
}
class D1 {
  create(t) {
    const n = this.freeTasks, r = n.length ? n.pop() : new T1(
      this.onError,
      (o) => n[n.length] = o
    );
    return r.task = t, r;
  }
  constructor(t) {
    this.onError = t, this.freeTasks = [];
  }
}
const ip = new O1(), P1 = new D1(ip.registerPendingError);
function N1(e) {
  ip.enqueueTask(P1.create(e));
}
const Pu = "dnd-core/ADD_SOURCE", Nu = "dnd-core/ADD_TARGET", Iu = "dnd-core/REMOVE_SOURCE", xs = "dnd-core/REMOVE_TARGET";
function I1(e) {
  return {
    type: Pu,
    payload: {
      sourceId: e
    }
  };
}
function L1(e) {
  return {
    type: Nu,
    payload: {
      targetId: e
    }
  };
}
function j1(e) {
  return {
    type: Iu,
    payload: {
      sourceId: e
    }
  };
}
function R1(e) {
  return {
    type: xs,
    payload: {
      targetId: e
    }
  };
}
function M1(e) {
  Y(typeof e.canDrag == "function", "Expected canDrag to be a function."), Y(typeof e.beginDrag == "function", "Expected beginDrag to be a function."), Y(typeof e.endDrag == "function", "Expected endDrag to be a function.");
}
function b1(e) {
  Y(typeof e.canDrop == "function", "Expected canDrop to be a function."), Y(typeof e.hover == "function", "Expected hover to be a function."), Y(typeof e.drop == "function", "Expected beginDrag to be a function.");
}
function Ta(e, t) {
  if (t && Array.isArray(e)) {
    e.forEach(
      (n) => Ta(n, !1)
    );
    return;
  }
  Y(typeof e == "string" || typeof e == "symbol", t ? "Type can only be a string, a symbol, or an array of either." : "Type can only be a string or a symbol.");
}
var ft;
(function(e) {
  e.SOURCE = "SOURCE", e.TARGET = "TARGET";
})(ft || (ft = {}));
let A1 = 0;
function F1() {
  return A1++;
}
function z1(e) {
  const t = F1().toString();
  switch (e) {
    case ft.SOURCE:
      return `S${t}`;
    case ft.TARGET:
      return `T${t}`;
    default:
      throw new Error(`Unknown Handler Role: ${e}`);
  }
}
function vf(e) {
  switch (e[0]) {
    case "S":
      return ft.SOURCE;
    case "T":
      return ft.TARGET;
    default:
      throw new Error(`Cannot parse handler ID: ${e}`);
  }
}
function yf(e, t) {
  const n = e.entries();
  let r = !1;
  do {
    const { done: o, value: [, i] } = n.next();
    if (i === t)
      return !0;
    r = !!o;
  } while (!r);
  return !1;
}
class $1 {
  addSource(t, n) {
    Ta(t), M1(n);
    const r = this.addHandler(ft.SOURCE, t, n);
    return this.store.dispatch(I1(r)), r;
  }
  addTarget(t, n) {
    Ta(t, !0), b1(n);
    const r = this.addHandler(ft.TARGET, t, n);
    return this.store.dispatch(L1(r)), r;
  }
  containsHandler(t) {
    return yf(this.dragSources, t) || yf(this.dropTargets, t);
  }
  getSource(t, n = !1) {
    return Y(this.isSourceId(t), "Expected a valid source ID."), n && t === this.pinnedSourceId ? this.pinnedSource : this.dragSources.get(t);
  }
  getTarget(t) {
    return Y(this.isTargetId(t), "Expected a valid target ID."), this.dropTargets.get(t);
  }
  getSourceType(t) {
    return Y(this.isSourceId(t), "Expected a valid source ID."), this.types.get(t);
  }
  getTargetType(t) {
    return Y(this.isTargetId(t), "Expected a valid target ID."), this.types.get(t);
  }
  isSourceId(t) {
    return vf(t) === ft.SOURCE;
  }
  isTargetId(t) {
    return vf(t) === ft.TARGET;
  }
  removeSource(t) {
    Y(this.getSource(t), "Expected an existing source."), this.store.dispatch(j1(t)), N1(() => {
      this.dragSources.delete(t), this.types.delete(t);
    });
  }
  removeTarget(t) {
    Y(this.getTarget(t), "Expected an existing target."), this.store.dispatch(R1(t)), this.dropTargets.delete(t), this.types.delete(t);
  }
  pinSource(t) {
    const n = this.getSource(t);
    Y(n, "Expected an existing source."), this.pinnedSourceId = t, this.pinnedSource = n;
  }
  unpinSource() {
    Y(this.pinnedSource, "No source is pinned at the time."), this.pinnedSourceId = null, this.pinnedSource = null;
  }
  addHandler(t, n, r) {
    const o = z1(t);
    return this.types.set(o, n), t === ft.SOURCE ? this.dragSources.set(o, r) : t === ft.TARGET && this.dropTargets.set(o, r), o;
  }
  constructor(t) {
    this.types = /* @__PURE__ */ new Map(), this.dragSources = /* @__PURE__ */ new Map(), this.dropTargets = /* @__PURE__ */ new Map(), this.pinnedSourceId = null, this.pinnedSource = null, this.store = t;
  }
}
const U1 = (e, t) => e === t;
function B1(e, t) {
  return !e && !t ? !0 : !e || !t ? !1 : e.x === t.x && e.y === t.y;
}
function H1(e, t, n = U1) {
  if (e.length !== t.length)
    return !1;
  for (let r = 0; r < e.length; ++r)
    if (!n(e[r], t[r]))
      return !1;
  return !0;
}
function W1(e = uo, t) {
  switch (t.type) {
    case ws:
      break;
    case Pu:
    case Nu:
    case xs:
    case Iu:
      return uo;
    case Ss:
    case Tu:
    case ks:
    case Cs:
    default:
      return Du;
  }
  const { targetIds: n = [], prevTargetIds: r = [] } = t.payload, o = qv(n, r);
  if (!(o.length > 0 || !H1(n, r)))
    return uo;
  const s = r[r.length - 1], l = n[n.length - 1];
  return s !== l && (s && o.push(s), l && o.push(l)), o;
}
function V1(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function K1(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {}, r = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(o) {
      return Object.getOwnPropertyDescriptor(n, o).enumerable;
    }))), r.forEach(function(o) {
      V1(e, o, n[o]);
    });
  }
  return e;
}
const Sf = {
  initialSourceClientOffset: null,
  initialClientOffset: null,
  clientOffset: null
};
function Q1(e = Sf, t) {
  const { payload: n } = t;
  switch (t.type) {
    case Ou:
    case Ss:
      return {
        initialSourceClientOffset: n.sourceClientOffset,
        initialClientOffset: n.clientOffset,
        clientOffset: n.clientOffset
      };
    case ws:
      return B1(e.clientOffset, n.clientOffset) ? e : K1({}, e, {
        clientOffset: n.clientOffset
      });
    case ks:
    case Cs:
      return Sf;
    default:
      return e;
  }
}
function q1(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function Yn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {}, r = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(o) {
      return Object.getOwnPropertyDescriptor(n, o).enumerable;
    }))), r.forEach(function(o) {
      q1(e, o, n[o]);
    });
  }
  return e;
}
const G1 = {
  itemType: null,
  item: null,
  sourceId: null,
  targetIds: [],
  dropResult: null,
  didDrop: !1,
  isSourcePublic: null
};
function Y1(e = G1, t) {
  const { payload: n } = t;
  switch (t.type) {
    case Ss:
      return Yn({}, e, {
        itemType: n.itemType,
        item: n.item,
        sourceId: n.sourceId,
        isSourcePublic: n.isSourcePublic,
        dropResult: null,
        didDrop: !1
      });
    case Tu:
      return Yn({}, e, {
        isSourcePublic: !0
      });
    case ws:
      return Yn({}, e, {
        targetIds: n.targetIds
      });
    case xs:
      return e.targetIds.indexOf(n.targetId) === -1 ? e : Yn({}, e, {
        targetIds: Qv(e.targetIds, n.targetId)
      });
    case Cs:
      return Yn({}, e, {
        dropResult: n.dropResult,
        didDrop: !0,
        targetIds: []
      });
    case ks:
      return Yn({}, e, {
        itemType: null,
        item: null,
        sourceId: null,
        dropResult: null,
        didDrop: !1,
        isSourcePublic: null,
        targetIds: []
      });
    default:
      return e;
  }
}
function X1(e = 0, t) {
  switch (t.type) {
    case Pu:
    case Nu:
      return e + 1;
    case Iu:
    case xs:
      return e - 1;
    default:
      return e;
  }
}
function J1(e = 0) {
  return e + 1;
}
function Z1(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function ey(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {}, r = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(o) {
      return Object.getOwnPropertyDescriptor(n, o).enumerable;
    }))), r.forEach(function(o) {
      Z1(e, o, n[o]);
    });
  }
  return e;
}
function ty(e = {}, t) {
  return {
    dirtyHandlerIds: W1(e.dirtyHandlerIds, {
      type: t.type,
      payload: ey({}, t.payload, {
        prevTargetIds: Kv(e, "dragOperation.targetIds", [])
      })
    }),
    dragOffset: Q1(e.dragOffset, t),
    refCount: X1(e.refCount, t),
    dragOperation: Y1(e.dragOperation, t),
    stateId: J1(e.stateId)
  };
}
function ny(e, t = void 0, n = {}, r = !1) {
  const o = ry(r), i = new x1(o, new $1(o)), s = new y1(o, i), l = e(s, t, n);
  return s.receiveBackend(l), s;
}
function ry(e) {
  const t = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION__;
  return ep(ty, e && t && t({
    name: "dnd-core",
    instanceId: "dnd-core"
  }));
}
function oy(e, t) {
  if (e == null) return {};
  var n = iy(e, t), r, o;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (o = 0; o < i.length; o++)
      r = i[o], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
  }
  return n;
}
function iy(e, t) {
  if (e == null) return {};
  var n = {}, r = Object.keys(e), o, i;
  for (i = 0; i < r.length; i++)
    o = r[i], !(t.indexOf(o) >= 0) && (n[o] = e[o]);
  return n;
}
let wf = 0;
const _i = Symbol.for("__REACT_DND_CONTEXT_INSTANCE__");
var sy = /* @__PURE__ */ _.memo(function(t) {
  var { children: n } = t, r = oy(t, [
    "children"
  ]);
  const [o, i] = ly(r);
  return _.useEffect(() => {
    if (i) {
      const s = sp();
      return ++wf, () => {
        --wf === 0 && (s[_i] = null);
      };
    }
  }, []), /* @__PURE__ */ p.jsx(Zh.Provider, {
    value: o,
    children: n
  });
});
function ly(e) {
  if ("manager" in e)
    return [
      {
        dragDropManager: e.manager
      },
      !1
    ];
  const t = ay(e.backend, e.context, e.options, e.debugMode), n = !e.context;
  return [
    t,
    n
  ];
}
function ay(e, t = sp(), n, r) {
  const o = t;
  return o[_i] || (o[_i] = {
    dragDropManager: ny(e, t, n, r)
  }), o[_i];
}
function sp() {
  return typeof global < "u" ? global : window;
}
var uy = function e(t, n) {
  if (t === n) return !0;
  if (t && n && typeof t == "object" && typeof n == "object") {
    if (t.constructor !== n.constructor) return !1;
    var r, o, i;
    if (Array.isArray(t)) {
      if (r = t.length, r != n.length) return !1;
      for (o = r; o-- !== 0; )
        if (!e(t[o], n[o])) return !1;
      return !0;
    }
    if (t.constructor === RegExp) return t.source === n.source && t.flags === n.flags;
    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === n.valueOf();
    if (t.toString !== Object.prototype.toString) return t.toString() === n.toString();
    if (i = Object.keys(t), r = i.length, r !== Object.keys(n).length) return !1;
    for (o = r; o-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(n, i[o])) return !1;
    for (o = r; o-- !== 0; ) {
      var s = i[o];
      if (!e(t[s], n[s])) return !1;
    }
    return !0;
  }
  return t !== t && n !== n;
};
const An = typeof window < "u" ? _.useLayoutEffect : _.useEffect;
function lp(e, t, n) {
  const [r, o] = _.useState(
    () => t(e)
  ), i = _.useCallback(() => {
    const s = t(e);
    uy(r, s) || (o(s), n && n());
  }, [
    r,
    e,
    n
  ]);
  return An(i), [
    r,
    i
  ];
}
function cy(e, t, n) {
  const [r, o] = lp(e, t, n);
  return An(function() {
    const s = e.getHandlerId();
    if (s != null)
      return e.subscribeToStateChange(o, {
        handlerIds: [
          s
        ]
      });
  }, [
    e,
    o
  ]), r;
}
function ap(e, t, n) {
  return cy(
    t,
    e || (() => ({})),
    () => n.reconnect()
  );
}
function up(e, t) {
  const n = [
    ...t || []
  ];
  return t == null && typeof e != "function" && n.push(e), _.useMemo(() => typeof e == "function" ? e() : e, n);
}
function fy(e) {
  return _.useMemo(
    () => e.hooks.dragSource(),
    [
      e
    ]
  );
}
function dy(e) {
  return _.useMemo(
    () => e.hooks.dragPreview(),
    [
      e
    ]
  );
}
let xl = !1, El = !1;
class hy {
  receiveHandlerId(t) {
    this.sourceId = t;
  }
  getHandlerId() {
    return this.sourceId;
  }
  canDrag() {
    Y(!xl, "You may not call monitor.canDrag() inside your canDrag() implementation. Read more: http://react-dnd.github.io/react-dnd/docs/api/drag-source-monitor");
    try {
      return xl = !0, this.internalMonitor.canDragSource(this.sourceId);
    } finally {
      xl = !1;
    }
  }
  isDragging() {
    if (!this.sourceId)
      return !1;
    Y(!El, "You may not call monitor.isDragging() inside your isDragging() implementation. Read more: http://react-dnd.github.io/react-dnd/docs/api/drag-source-monitor");
    try {
      return El = !0, this.internalMonitor.isDraggingSource(this.sourceId);
    } finally {
      El = !1;
    }
  }
  subscribeToStateChange(t, n) {
    return this.internalMonitor.subscribeToStateChange(t, n);
  }
  isDraggingSource(t) {
    return this.internalMonitor.isDraggingSource(t);
  }
  isOverTarget(t, n) {
    return this.internalMonitor.isOverTarget(t, n);
  }
  getTargetIds() {
    return this.internalMonitor.getTargetIds();
  }
  isSourcePublic() {
    return this.internalMonitor.isSourcePublic();
  }
  getSourceId() {
    return this.internalMonitor.getSourceId();
  }
  subscribeToOffsetChange(t) {
    return this.internalMonitor.subscribeToOffsetChange(t);
  }
  canDragSource(t) {
    return this.internalMonitor.canDragSource(t);
  }
  canDropOnTarget(t) {
    return this.internalMonitor.canDropOnTarget(t);
  }
  getItemType() {
    return this.internalMonitor.getItemType();
  }
  getItem() {
    return this.internalMonitor.getItem();
  }
  getDropResult() {
    return this.internalMonitor.getDropResult();
  }
  didDrop() {
    return this.internalMonitor.didDrop();
  }
  getInitialClientOffset() {
    return this.internalMonitor.getInitialClientOffset();
  }
  getInitialSourceClientOffset() {
    return this.internalMonitor.getInitialSourceClientOffset();
  }
  getSourceClientOffset() {
    return this.internalMonitor.getSourceClientOffset();
  }
  getClientOffset() {
    return this.internalMonitor.getClientOffset();
  }
  getDifferenceFromInitialOffset() {
    return this.internalMonitor.getDifferenceFromInitialOffset();
  }
  constructor(t) {
    this.sourceId = null, this.internalMonitor = t.getMonitor();
  }
}
let _l = !1;
class py {
  receiveHandlerId(t) {
    this.targetId = t;
  }
  getHandlerId() {
    return this.targetId;
  }
  subscribeToStateChange(t, n) {
    return this.internalMonitor.subscribeToStateChange(t, n);
  }
  canDrop() {
    if (!this.targetId)
      return !1;
    Y(!_l, "You may not call monitor.canDrop() inside your canDrop() implementation. Read more: http://react-dnd.github.io/react-dnd/docs/api/drop-target-monitor");
    try {
      return _l = !0, this.internalMonitor.canDropOnTarget(this.targetId);
    } finally {
      _l = !1;
    }
  }
  isOver(t) {
    return this.targetId ? this.internalMonitor.isOverTarget(this.targetId, t) : !1;
  }
  getItemType() {
    return this.internalMonitor.getItemType();
  }
  getItem() {
    return this.internalMonitor.getItem();
  }
  getDropResult() {
    return this.internalMonitor.getDropResult();
  }
  didDrop() {
    return this.internalMonitor.didDrop();
  }
  getInitialClientOffset() {
    return this.internalMonitor.getInitialClientOffset();
  }
  getInitialSourceClientOffset() {
    return this.internalMonitor.getInitialSourceClientOffset();
  }
  getSourceClientOffset() {
    return this.internalMonitor.getSourceClientOffset();
  }
  getClientOffset() {
    return this.internalMonitor.getClientOffset();
  }
  getDifferenceFromInitialOffset() {
    return this.internalMonitor.getDifferenceFromInitialOffset();
  }
  constructor(t) {
    this.targetId = null, this.internalMonitor = t.getMonitor();
  }
}
function gy(e, t, n) {
  const r = n.getRegistry(), o = r.addTarget(e, t);
  return [
    o,
    () => r.removeTarget(o)
  ];
}
function my(e, t, n) {
  const r = n.getRegistry(), o = r.addSource(e, t);
  return [
    o,
    () => r.removeSource(o)
  ];
}
function Da(e, t, n, r) {
  let o;
  if (o !== void 0)
    return !!o;
  if (e === t)
    return !0;
  if (typeof e != "object" || !e || typeof t != "object" || !t)
    return !1;
  const i = Object.keys(e), s = Object.keys(t);
  if (i.length !== s.length)
    return !1;
  const l = Object.prototype.hasOwnProperty.bind(t);
  for (let a = 0; a < i.length; a++) {
    const u = i[a];
    if (!l(u))
      return !1;
    const f = e[u], d = t[u];
    if (o = void 0, o === !1 || o === void 0 && f !== d)
      return !1;
  }
  return !0;
}
function Pa(e) {
  return (
    // eslint-disable-next-line no-prototype-builtins
    e !== null && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
  );
}
function vy(e) {
  if (typeof e.type == "string")
    return;
  const t = e.type.displayName || e.type.name || "the component";
  throw new Error(`Only native element nodes can now be passed to React DnD connectors.You can either wrap ${t} into a <div>, or turn it into a drag source or a drop target itself.`);
}
function yy(e) {
  return (t = null, n = null) => {
    if (!_.isValidElement(t)) {
      const i = t;
      return e(i, n), i;
    }
    const r = t;
    return vy(r), Sy(r, n ? (i) => e(i, n) : e);
  };
}
function cp(e) {
  const t = {};
  return Object.keys(e).forEach((n) => {
    const r = e[n];
    if (n.endsWith("Ref"))
      t[n] = e[n];
    else {
      const o = yy(r);
      t[n] = () => o;
    }
  }), t;
}
function Cf(e, t) {
  typeof e == "function" ? e(t) : e.current = t;
}
function Sy(e, t) {
  const n = e.ref;
  return Y(typeof n != "string", "Cannot connect React DnD to an element with an existing string ref. Please convert it to use a callback ref instead, or wrap it into a <span> or <div>. Read more: https://reactjs.org/docs/refs-and-the-dom.html#callback-refs"), n ? _.cloneElement(e, {
    ref: (r) => {
      Cf(n, r), Cf(t, r);
    }
  }) : _.cloneElement(e, {
    ref: t
  });
}
class wy {
  receiveHandlerId(t) {
    this.handlerId !== t && (this.handlerId = t, this.reconnect());
  }
  get connectTarget() {
    return this.dragSource;
  }
  get dragSourceOptions() {
    return this.dragSourceOptionsInternal;
  }
  set dragSourceOptions(t) {
    this.dragSourceOptionsInternal = t;
  }
  get dragPreviewOptions() {
    return this.dragPreviewOptionsInternal;
  }
  set dragPreviewOptions(t) {
    this.dragPreviewOptionsInternal = t;
  }
  reconnect() {
    const t = this.reconnectDragSource();
    this.reconnectDragPreview(t);
  }
  reconnectDragSource() {
    const t = this.dragSource, n = this.didHandlerIdChange() || this.didConnectedDragSourceChange() || this.didDragSourceOptionsChange();
    return n && this.disconnectDragSource(), this.handlerId ? t ? (n && (this.lastConnectedHandlerId = this.handlerId, this.lastConnectedDragSource = t, this.lastConnectedDragSourceOptions = this.dragSourceOptions, this.dragSourceUnsubscribe = this.backend.connectDragSource(this.handlerId, t, this.dragSourceOptions)), n) : (this.lastConnectedDragSource = t, n) : n;
  }
  reconnectDragPreview(t = !1) {
    const n = this.dragPreview, r = t || this.didHandlerIdChange() || this.didConnectedDragPreviewChange() || this.didDragPreviewOptionsChange();
    if (r && this.disconnectDragPreview(), !!this.handlerId) {
      if (!n) {
        this.lastConnectedDragPreview = n;
        return;
      }
      r && (this.lastConnectedHandlerId = this.handlerId, this.lastConnectedDragPreview = n, this.lastConnectedDragPreviewOptions = this.dragPreviewOptions, this.dragPreviewUnsubscribe = this.backend.connectDragPreview(this.handlerId, n, this.dragPreviewOptions));
    }
  }
  didHandlerIdChange() {
    return this.lastConnectedHandlerId !== this.handlerId;
  }
  didConnectedDragSourceChange() {
    return this.lastConnectedDragSource !== this.dragSource;
  }
  didConnectedDragPreviewChange() {
    return this.lastConnectedDragPreview !== this.dragPreview;
  }
  didDragSourceOptionsChange() {
    return !Da(this.lastConnectedDragSourceOptions, this.dragSourceOptions);
  }
  didDragPreviewOptionsChange() {
    return !Da(this.lastConnectedDragPreviewOptions, this.dragPreviewOptions);
  }
  disconnectDragSource() {
    this.dragSourceUnsubscribe && (this.dragSourceUnsubscribe(), this.dragSourceUnsubscribe = void 0);
  }
  disconnectDragPreview() {
    this.dragPreviewUnsubscribe && (this.dragPreviewUnsubscribe(), this.dragPreviewUnsubscribe = void 0, this.dragPreviewNode = null, this.dragPreviewRef = null);
  }
  get dragSource() {
    return this.dragSourceNode || this.dragSourceRef && this.dragSourceRef.current;
  }
  get dragPreview() {
    return this.dragPreviewNode || this.dragPreviewRef && this.dragPreviewRef.current;
  }
  clearDragSource() {
    this.dragSourceNode = null, this.dragSourceRef = null;
  }
  clearDragPreview() {
    this.dragPreviewNode = null, this.dragPreviewRef = null;
  }
  constructor(t) {
    this.hooks = cp({
      dragSource: (n, r) => {
        this.clearDragSource(), this.dragSourceOptions = r || null, Pa(n) ? this.dragSourceRef = n : this.dragSourceNode = n, this.reconnectDragSource();
      },
      dragPreview: (n, r) => {
        this.clearDragPreview(), this.dragPreviewOptions = r || null, Pa(n) ? this.dragPreviewRef = n : this.dragPreviewNode = n, this.reconnectDragPreview();
      }
    }), this.handlerId = null, this.dragSourceRef = null, this.dragSourceOptionsInternal = null, this.dragPreviewRef = null, this.dragPreviewOptionsInternal = null, this.lastConnectedHandlerId = null, this.lastConnectedDragSource = null, this.lastConnectedDragSourceOptions = null, this.lastConnectedDragPreview = null, this.lastConnectedDragPreviewOptions = null, this.backend = t;
  }
}
class Cy {
  get connectTarget() {
    return this.dropTarget;
  }
  reconnect() {
    const t = this.didHandlerIdChange() || this.didDropTargetChange() || this.didOptionsChange();
    t && this.disconnectDropTarget();
    const n = this.dropTarget;
    if (this.handlerId) {
      if (!n) {
        this.lastConnectedDropTarget = n;
        return;
      }
      t && (this.lastConnectedHandlerId = this.handlerId, this.lastConnectedDropTarget = n, this.lastConnectedDropTargetOptions = this.dropTargetOptions, this.unsubscribeDropTarget = this.backend.connectDropTarget(this.handlerId, n, this.dropTargetOptions));
    }
  }
  receiveHandlerId(t) {
    t !== this.handlerId && (this.handlerId = t, this.reconnect());
  }
  get dropTargetOptions() {
    return this.dropTargetOptionsInternal;
  }
  set dropTargetOptions(t) {
    this.dropTargetOptionsInternal = t;
  }
  didHandlerIdChange() {
    return this.lastConnectedHandlerId !== this.handlerId;
  }
  didDropTargetChange() {
    return this.lastConnectedDropTarget !== this.dropTarget;
  }
  didOptionsChange() {
    return !Da(this.lastConnectedDropTargetOptions, this.dropTargetOptions);
  }
  disconnectDropTarget() {
    this.unsubscribeDropTarget && (this.unsubscribeDropTarget(), this.unsubscribeDropTarget = void 0);
  }
  get dropTarget() {
    return this.dropTargetNode || this.dropTargetRef && this.dropTargetRef.current;
  }
  clearDropTarget() {
    this.dropTargetRef = null, this.dropTargetNode = null;
  }
  constructor(t) {
    this.hooks = cp({
      dropTarget: (n, r) => {
        this.clearDropTarget(), this.dropTargetOptions = r, Pa(n) ? this.dropTargetRef = n : this.dropTargetNode = n, this.reconnect();
      }
    }), this.handlerId = null, this.dropTargetRef = null, this.dropTargetOptionsInternal = null, this.lastConnectedHandlerId = null, this.lastConnectedDropTarget = null, this.lastConnectedDropTargetOptions = null, this.backend = t;
  }
}
function $n() {
  const { dragDropManager: e } = _.useContext(Zh);
  return Y(e != null, "Expected drag drop context"), e;
}
function ky(e, t) {
  const n = $n(), r = _.useMemo(
    () => new wy(n.getBackend()),
    [
      n
    ]
  );
  return An(() => (r.dragSourceOptions = e || null, r.reconnect(), () => r.disconnectDragSource()), [
    r,
    e
  ]), An(() => (r.dragPreviewOptions = t || null, r.reconnect(), () => r.disconnectDragPreview()), [
    r,
    t
  ]), r;
}
function xy() {
  const e = $n();
  return _.useMemo(
    () => new hy(e),
    [
      e
    ]
  );
}
class Ey {
  beginDrag() {
    const t = this.spec, n = this.monitor;
    let r = null;
    return typeof t.item == "object" ? r = t.item : typeof t.item == "function" ? r = t.item(n) : r = {}, r ?? null;
  }
  canDrag() {
    const t = this.spec, n = this.monitor;
    return typeof t.canDrag == "boolean" ? t.canDrag : typeof t.canDrag == "function" ? t.canDrag(n) : !0;
  }
  isDragging(t, n) {
    const r = this.spec, o = this.monitor, { isDragging: i } = r;
    return i ? i(o) : n === t.getSourceId();
  }
  endDrag() {
    const t = this.spec, n = this.monitor, r = this.connector, { end: o } = t;
    o && o(n.getItem(), n), r.reconnect();
  }
  constructor(t, n, r) {
    this.spec = t, this.monitor = n, this.connector = r;
  }
}
function _y(e, t, n) {
  const r = _.useMemo(
    () => new Ey(e, t, n),
    [
      t,
      n
    ]
  );
  return _.useEffect(() => {
    r.spec = e;
  }, [
    e
  ]), r;
}
function Oy(e) {
  return _.useMemo(() => {
    const t = e.type;
    return Y(t != null, "spec.type must be defined"), t;
  }, [
    e
  ]);
}
function Ty(e, t, n) {
  const r = $n(), o = _y(e, t, n), i = Oy(e);
  An(function() {
    if (i != null) {
      const [l, a] = my(i, o, r);
      return t.receiveHandlerId(l), n.receiveHandlerId(l), a;
    }
  }, [
    r,
    t,
    n,
    o,
    i
  ]);
}
function Dy(e, t) {
  const n = up(e, t);
  Y(!n.begin, "useDrag::spec.begin was deprecated in v14. Replace spec.begin() with spec.item(). (see more here - https://react-dnd.github.io/react-dnd/docs/api/use-drag)");
  const r = xy(), o = ky(n.options, n.previewOptions);
  return Ty(n, r, o), [
    ap(n.collect, r, o),
    fy(o),
    dy(o)
  ];
}
function Py(e) {
  const n = $n().getMonitor(), [r, o] = lp(n, e);
  return _.useEffect(
    () => n.subscribeToOffsetChange(o)
  ), _.useEffect(
    () => n.subscribeToStateChange(o)
  ), r;
}
function Ny(e) {
  return _.useMemo(
    () => e.hooks.dropTarget(),
    [
      e
    ]
  );
}
function Iy(e) {
  const t = $n(), n = _.useMemo(
    () => new Cy(t.getBackend()),
    [
      t
    ]
  );
  return An(() => (n.dropTargetOptions = e || null, n.reconnect(), () => n.disconnectDropTarget()), [
    e
  ]), n;
}
function Ly() {
  const e = $n();
  return _.useMemo(
    () => new py(e),
    [
      e
    ]
  );
}
function jy(e) {
  const { accept: t } = e;
  return _.useMemo(() => (Y(e.accept != null, "accept must be defined"), Array.isArray(t) ? t : [
    t
  ]), [
    t
  ]);
}
class Ry {
  canDrop() {
    const t = this.spec, n = this.monitor;
    return t.canDrop ? t.canDrop(n.getItem(), n) : !0;
  }
  hover() {
    const t = this.spec, n = this.monitor;
    t.hover && t.hover(n.getItem(), n);
  }
  drop() {
    const t = this.spec, n = this.monitor;
    if (t.drop)
      return t.drop(n.getItem(), n);
  }
  constructor(t, n) {
    this.spec = t, this.monitor = n;
  }
}
function My(e, t) {
  const n = _.useMemo(
    () => new Ry(e, t),
    [
      t
    ]
  );
  return _.useEffect(() => {
    n.spec = e;
  }, [
    e
  ]), n;
}
function by(e, t, n) {
  const r = $n(), o = My(e, t), i = jy(e);
  An(function() {
    const [l, a] = gy(i, o, r);
    return t.receiveHandlerId(l), n.receiveHandlerId(l), a;
  }, [
    r,
    t,
    o,
    n,
    i.map(
      (s) => s.toString()
    ).join("|")
  ]);
}
function Ay(e, t) {
  const n = up(e, t), r = Ly(), o = Iy(n.options);
  return by(n, r, o), [
    ap(n.collect, r, o),
    Ny(o)
  ];
}
function fp(e) {
  let t = null;
  return () => (t == null && (t = e()), t);
}
function Fy(e, t) {
  return e.filter(
    (n) => n !== t
  );
}
function zy(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (i) => n.add(i);
  e.forEach(r), t.forEach(r);
  const o = [];
  return n.forEach(
    (i) => o.push(i)
  ), o;
}
class $y {
  enter(t) {
    const n = this.entered.length, r = (o) => this.isNodeInDocument(o) && (!o.contains || o.contains(t));
    return this.entered = zy(this.entered.filter(r), [
      t
    ]), n === 0 && this.entered.length > 0;
  }
  leave(t) {
    const n = this.entered.length;
    return this.entered = Fy(this.entered.filter(this.isNodeInDocument), t), n > 0 && this.entered.length === 0;
  }
  reset() {
    this.entered = [];
  }
  constructor(t) {
    this.entered = [], this.isNodeInDocument = t;
  }
}
class Uy {
  initializeExposedProperties() {
    Object.keys(this.config.exposeProperties).forEach((t) => {
      Object.defineProperty(this.item, t, {
        configurable: !0,
        enumerable: !0,
        get() {
          return console.warn(`Browser doesn't allow reading "${t}" until the drop event.`), null;
        }
      });
    });
  }
  loadDataTransfer(t) {
    if (t) {
      const n = {};
      Object.keys(this.config.exposeProperties).forEach((r) => {
        const o = this.config.exposeProperties[r];
        o != null && (n[r] = {
          value: o(t, this.config.matchesTypes),
          configurable: !0,
          enumerable: !0
        });
      }), Object.defineProperties(this.item, n);
    }
  }
  canDrag() {
    return !0;
  }
  beginDrag() {
    return this.item;
  }
  isDragging(t, n) {
    return n === t.getSourceId();
  }
  endDrag() {
  }
  constructor(t) {
    this.config = t, this.item = {}, this.initializeExposedProperties();
  }
}
const dp = "__NATIVE_FILE__", hp = "__NATIVE_URL__", pp = "__NATIVE_TEXT__", gp = "__NATIVE_HTML__";
var kf = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  FILE: dp,
  HTML: gp,
  TEXT: pp,
  URL: hp
});
function Ol(e, t, n) {
  const r = t.reduce(
    (o, i) => o || e.getData(i),
    ""
  );
  return r ?? n;
}
const Na = {
  [dp]: {
    exposeProperties: {
      files: (e) => Array.prototype.slice.call(e.files),
      items: (e) => e.items,
      dataTransfer: (e) => e
    },
    matchesTypes: [
      "Files"
    ]
  },
  [gp]: {
    exposeProperties: {
      html: (e, t) => Ol(e, t, ""),
      dataTransfer: (e) => e
    },
    matchesTypes: [
      "Html",
      "text/html"
    ]
  },
  [hp]: {
    exposeProperties: {
      urls: (e, t) => Ol(e, t, "").split(`
`),
      dataTransfer: (e) => e
    },
    matchesTypes: [
      "Url",
      "text/uri-list"
    ]
  },
  [pp]: {
    exposeProperties: {
      text: (e, t) => Ol(e, t, ""),
      dataTransfer: (e) => e
    },
    matchesTypes: [
      "Text",
      "text/plain"
    ]
  }
};
function By(e, t) {
  const n = Na[e];
  if (!n)
    throw new Error(`native type ${e} has no configuration`);
  const r = new Uy(n);
  return r.loadDataTransfer(t), r;
}
function Tl(e) {
  if (!e)
    return null;
  const t = Array.prototype.slice.call(e.types || []);
  return Object.keys(Na).filter((n) => {
    const r = Na[n];
    return r != null && r.matchesTypes ? r.matchesTypes.some(
      (o) => t.indexOf(o) > -1
    ) : !1;
  })[0] || null;
}
const Hy = fp(
  () => /firefox/i.test(navigator.userAgent)
), mp = fp(
  () => !!window.safari
);
class xf {
  interpolate(t) {
    const { xs: n, ys: r, c1s: o, c2s: i, c3s: s } = this;
    let l = n.length - 1;
    if (t === n[l])
      return r[l];
    let a = 0, u = s.length - 1, f;
    for (; a <= u; ) {
      f = Math.floor(0.5 * (a + u));
      const v = n[f];
      if (v < t)
        a = f + 1;
      else if (v > t)
        u = f - 1;
      else
        return r[f];
    }
    l = Math.max(0, u);
    const d = t - n[l], c = d * d;
    return r[l] + o[l] * d + i[l] * c + s[l] * d * c;
  }
  constructor(t, n) {
    const { length: r } = t, o = [];
    for (let v = 0; v < r; v++)
      o.push(v);
    o.sort(
      (v, m) => t[v] < t[m] ? -1 : 1
    );
    const i = [], s = [];
    let l, a;
    for (let v = 0; v < r - 1; v++)
      l = t[v + 1] - t[v], a = n[v + 1] - n[v], i.push(l), s.push(a / l);
    const u = [
      s[0]
    ];
    for (let v = 0; v < i.length - 1; v++) {
      const m = s[v], S = s[v + 1];
      if (m * S <= 0)
        u.push(0);
      else {
        l = i[v];
        const O = i[v + 1], g = l + O;
        u.push(3 * g / ((g + O) / m + (g + l) / S));
      }
    }
    u.push(s[s.length - 1]);
    const f = [], d = [];
    let c;
    for (let v = 0; v < u.length - 1; v++) {
      c = s[v];
      const m = u[v], S = 1 / i[v], O = m + u[v + 1] - c - c;
      f.push((c - m - O) * S), d.push(O * S * S);
    }
    this.xs = t, this.ys = n, this.c1s = u, this.c2s = f, this.c3s = d;
  }
}
const Wy = 1;
function vp(e) {
  const t = e.nodeType === Wy ? e : e.parentElement;
  if (!t)
    return null;
  const { top: n, left: r } = t.getBoundingClientRect();
  return {
    x: r,
    y: n
  };
}
function ai(e) {
  return {
    x: e.clientX,
    y: e.clientY
  };
}
function Vy(e) {
  var t;
  return e.nodeName === "IMG" && (Hy() || !(!((t = document.documentElement) === null || t === void 0) && t.contains(e)));
}
function Ky(e, t, n, r) {
  let o = e ? t.width : n, i = e ? t.height : r;
  return mp() && e && (i /= window.devicePixelRatio, o /= window.devicePixelRatio), {
    dragPreviewWidth: o,
    dragPreviewHeight: i
  };
}
function Qy(e, t, n, r, o) {
  const i = Vy(t), l = vp(i ? e : t), a = {
    x: n.x - l.x,
    y: n.y - l.y
  }, { offsetWidth: u, offsetHeight: f } = e, { anchorX: d, anchorY: c } = r, { dragPreviewWidth: v, dragPreviewHeight: m } = Ky(i, t, u, f), S = () => {
    let D = new xf([
      0,
      0.5,
      1
    ], [
      // Dock to the top
      a.y,
      // Align at the center
      a.y / f * m,
      // Dock to the bottom
      a.y + m - f
    ]).interpolate(c);
    return mp() && i && (D += (window.devicePixelRatio - 1) * m), D;
  }, O = () => new xf([
    0,
    0.5,
    1
  ], [
    // Dock to the left
    a.x,
    // Align at the center
    a.x / u * v,
    // Dock to the right
    a.x + v - u
  ]).interpolate(d), { offsetX: g, offsetY: h } = o, y = g === 0 || g, C = h === 0 || h;
  return {
    x: y ? g : O(),
    y: C ? h : S()
  };
}
let qy = class {
  get window() {
    if (this.globalContext)
      return this.globalContext;
    if (typeof window < "u")
      return window;
  }
  get document() {
    var t;
    return !((t = this.globalContext) === null || t === void 0) && t.document ? this.globalContext.document : this.window ? this.window.document : void 0;
  }
  get rootElement() {
    var t;
    return ((t = this.optionsArgs) === null || t === void 0 ? void 0 : t.rootElement) || this.window;
  }
  constructor(t, n) {
    this.ownerDocument = null, this.globalContext = t, this.optionsArgs = n;
  }
};
function Gy(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function Ef(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {}, r = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(o) {
      return Object.getOwnPropertyDescriptor(n, o).enumerable;
    }))), r.forEach(function(o) {
      Gy(e, o, n[o]);
    });
  }
  return e;
}
class Yy {
  /**
  * Generate profiling statistics for the HTML5Backend.
  */
  profile() {
    var t, n;
    return {
      sourcePreviewNodes: this.sourcePreviewNodes.size,
      sourcePreviewNodeOptions: this.sourcePreviewNodeOptions.size,
      sourceNodeOptions: this.sourceNodeOptions.size,
      sourceNodes: this.sourceNodes.size,
      dragStartSourceIds: ((t = this.dragStartSourceIds) === null || t === void 0 ? void 0 : t.length) || 0,
      dropTargetIds: this.dropTargetIds.length,
      dragEnterTargetIds: this.dragEnterTargetIds.length,
      dragOverTargetIds: ((n = this.dragOverTargetIds) === null || n === void 0 ? void 0 : n.length) || 0
    };
  }
  // public for test
  get window() {
    return this.options.window;
  }
  get document() {
    return this.options.document;
  }
  /**
  * Get the root element to use for event subscriptions
  */
  get rootElement() {
    return this.options.rootElement;
  }
  setup() {
    const t = this.rootElement;
    if (t !== void 0) {
      if (t.__isReactDndBackendSetUp)
        throw new Error("Cannot have two HTML5 backends at the same time.");
      t.__isReactDndBackendSetUp = !0, this.addEventListeners(t);
    }
  }
  teardown() {
    const t = this.rootElement;
    if (t !== void 0 && (t.__isReactDndBackendSetUp = !1, this.removeEventListeners(this.rootElement), this.clearCurrentDragSourceNode(), this.asyncEndDragFrameId)) {
      var n;
      (n = this.window) === null || n === void 0 || n.cancelAnimationFrame(this.asyncEndDragFrameId);
    }
  }
  connectDragPreview(t, n, r) {
    return this.sourcePreviewNodeOptions.set(t, r), this.sourcePreviewNodes.set(t, n), () => {
      this.sourcePreviewNodes.delete(t), this.sourcePreviewNodeOptions.delete(t);
    };
  }
  connectDragSource(t, n, r) {
    this.sourceNodes.set(t, n), this.sourceNodeOptions.set(t, r);
    const o = (s) => this.handleDragStart(s, t), i = (s) => this.handleSelectStart(s);
    return n.setAttribute("draggable", "true"), n.addEventListener("dragstart", o), n.addEventListener("selectstart", i), () => {
      this.sourceNodes.delete(t), this.sourceNodeOptions.delete(t), n.removeEventListener("dragstart", o), n.removeEventListener("selectstart", i), n.setAttribute("draggable", "false");
    };
  }
  connectDropTarget(t, n) {
    const r = (s) => this.handleDragEnter(s, t), o = (s) => this.handleDragOver(s, t), i = (s) => this.handleDrop(s, t);
    return n.addEventListener("dragenter", r), n.addEventListener("dragover", o), n.addEventListener("drop", i), () => {
      n.removeEventListener("dragenter", r), n.removeEventListener("dragover", o), n.removeEventListener("drop", i);
    };
  }
  addEventListeners(t) {
    t.addEventListener && (t.addEventListener("dragstart", this.handleTopDragStart), t.addEventListener("dragstart", this.handleTopDragStartCapture, !0), t.addEventListener("dragend", this.handleTopDragEndCapture, !0), t.addEventListener("dragenter", this.handleTopDragEnter), t.addEventListener("dragenter", this.handleTopDragEnterCapture, !0), t.addEventListener("dragleave", this.handleTopDragLeaveCapture, !0), t.addEventListener("dragover", this.handleTopDragOver), t.addEventListener("dragover", this.handleTopDragOverCapture, !0), t.addEventListener("drop", this.handleTopDrop), t.addEventListener("drop", this.handleTopDropCapture, !0));
  }
  removeEventListeners(t) {
    t.removeEventListener && (t.removeEventListener("dragstart", this.handleTopDragStart), t.removeEventListener("dragstart", this.handleTopDragStartCapture, !0), t.removeEventListener("dragend", this.handleTopDragEndCapture, !0), t.removeEventListener("dragenter", this.handleTopDragEnter), t.removeEventListener("dragenter", this.handleTopDragEnterCapture, !0), t.removeEventListener("dragleave", this.handleTopDragLeaveCapture, !0), t.removeEventListener("dragover", this.handleTopDragOver), t.removeEventListener("dragover", this.handleTopDragOverCapture, !0), t.removeEventListener("drop", this.handleTopDrop), t.removeEventListener("drop", this.handleTopDropCapture, !0));
  }
  getCurrentSourceNodeOptions() {
    const t = this.monitor.getSourceId(), n = this.sourceNodeOptions.get(t);
    return Ef({
      dropEffect: this.altKeyPressed ? "copy" : "move"
    }, n || {});
  }
  getCurrentDropEffect() {
    return this.isDraggingNativeItem() ? "copy" : this.getCurrentSourceNodeOptions().dropEffect;
  }
  getCurrentSourcePreviewNodeOptions() {
    const t = this.monitor.getSourceId(), n = this.sourcePreviewNodeOptions.get(t);
    return Ef({
      anchorX: 0.5,
      anchorY: 0.5,
      captureDraggingState: !1
    }, n || {});
  }
  isDraggingNativeItem() {
    const t = this.monitor.getItemType();
    return Object.keys(kf).some(
      (n) => kf[n] === t
    );
  }
  beginDragNativeItem(t, n) {
    this.clearCurrentDragSourceNode(), this.currentNativeSource = By(t, n), this.currentNativeHandle = this.registry.addSource(t, this.currentNativeSource), this.actions.beginDrag([
      this.currentNativeHandle
    ]);
  }
  setCurrentDragSourceNode(t) {
    this.clearCurrentDragSourceNode(), this.currentDragSourceNode = t;
    const n = 1e3;
    this.mouseMoveTimeoutTimer = setTimeout(() => {
      var r;
      return (r = this.rootElement) === null || r === void 0 ? void 0 : r.addEventListener("mousemove", this.endDragIfSourceWasRemovedFromDOM, !0);
    }, n);
  }
  clearCurrentDragSourceNode() {
    if (this.currentDragSourceNode) {
      if (this.currentDragSourceNode = null, this.rootElement) {
        var t;
        (t = this.window) === null || t === void 0 || t.clearTimeout(this.mouseMoveTimeoutTimer || void 0), this.rootElement.removeEventListener("mousemove", this.endDragIfSourceWasRemovedFromDOM, !0);
      }
      return this.mouseMoveTimeoutTimer = null, !0;
    }
    return !1;
  }
  handleDragStart(t, n) {
    t.defaultPrevented || (this.dragStartSourceIds || (this.dragStartSourceIds = []), this.dragStartSourceIds.unshift(n));
  }
  handleDragEnter(t, n) {
    this.dragEnterTargetIds.unshift(n);
  }
  handleDragOver(t, n) {
    this.dragOverTargetIds === null && (this.dragOverTargetIds = []), this.dragOverTargetIds.unshift(n);
  }
  handleDrop(t, n) {
    this.dropTargetIds.unshift(n);
  }
  constructor(t, n, r) {
    this.sourcePreviewNodes = /* @__PURE__ */ new Map(), this.sourcePreviewNodeOptions = /* @__PURE__ */ new Map(), this.sourceNodes = /* @__PURE__ */ new Map(), this.sourceNodeOptions = /* @__PURE__ */ new Map(), this.dragStartSourceIds = null, this.dropTargetIds = [], this.dragEnterTargetIds = [], this.currentNativeSource = null, this.currentNativeHandle = null, this.currentDragSourceNode = null, this.altKeyPressed = !1, this.mouseMoveTimeoutTimer = null, this.asyncEndDragFrameId = null, this.dragOverTargetIds = null, this.lastClientOffset = null, this.hoverRafId = null, this.getSourceClientOffset = (o) => {
      const i = this.sourceNodes.get(o);
      return i && vp(i) || null;
    }, this.endDragNativeItem = () => {
      this.isDraggingNativeItem() && (this.actions.endDrag(), this.currentNativeHandle && this.registry.removeSource(this.currentNativeHandle), this.currentNativeHandle = null, this.currentNativeSource = null);
    }, this.isNodeInDocument = (o) => !!(o && this.document && this.document.body && this.document.body.contains(o)), this.endDragIfSourceWasRemovedFromDOM = () => {
      const o = this.currentDragSourceNode;
      o == null || this.isNodeInDocument(o) || (this.clearCurrentDragSourceNode() && this.monitor.isDragging() && this.actions.endDrag(), this.cancelHover());
    }, this.scheduleHover = (o) => {
      this.hoverRafId === null && typeof requestAnimationFrame < "u" && (this.hoverRafId = requestAnimationFrame(() => {
        this.monitor.isDragging() && this.actions.hover(o || [], {
          clientOffset: this.lastClientOffset
        }), this.hoverRafId = null;
      }));
    }, this.cancelHover = () => {
      this.hoverRafId !== null && typeof cancelAnimationFrame < "u" && (cancelAnimationFrame(this.hoverRafId), this.hoverRafId = null);
    }, this.handleTopDragStartCapture = () => {
      this.clearCurrentDragSourceNode(), this.dragStartSourceIds = [];
    }, this.handleTopDragStart = (o) => {
      if (o.defaultPrevented)
        return;
      const { dragStartSourceIds: i } = this;
      this.dragStartSourceIds = null;
      const s = ai(o);
      this.monitor.isDragging() && (this.actions.endDrag(), this.cancelHover()), this.actions.beginDrag(i || [], {
        publishSource: !1,
        getSourceClientOffset: this.getSourceClientOffset,
        clientOffset: s
      });
      const { dataTransfer: l } = o, a = Tl(l);
      if (this.monitor.isDragging()) {
        if (l && typeof l.setDragImage == "function") {
          const f = this.monitor.getSourceId(), d = this.sourceNodes.get(f), c = this.sourcePreviewNodes.get(f) || d;
          if (c) {
            const { anchorX: v, anchorY: m, offsetX: S, offsetY: O } = this.getCurrentSourcePreviewNodeOptions(), y = Qy(d, c, s, {
              anchorX: v,
              anchorY: m
            }, {
              offsetX: S,
              offsetY: O
            });
            l.setDragImage(c, y.x, y.y);
          }
        }
        try {
          l == null || l.setData("application/json", {});
        } catch {
        }
        this.setCurrentDragSourceNode(o.target);
        const { captureDraggingState: u } = this.getCurrentSourcePreviewNodeOptions();
        u ? this.actions.publishDragSource() : setTimeout(
          () => this.actions.publishDragSource(),
          0
        );
      } else if (a)
        this.beginDragNativeItem(a);
      else {
        if (l && !l.types && (o.target && !o.target.hasAttribute || !o.target.hasAttribute("draggable")))
          return;
        o.preventDefault();
      }
    }, this.handleTopDragEndCapture = () => {
      this.clearCurrentDragSourceNode() && this.monitor.isDragging() && this.actions.endDrag(), this.cancelHover();
    }, this.handleTopDragEnterCapture = (o) => {
      if (this.dragEnterTargetIds = [], this.isDraggingNativeItem()) {
        var i;
        (i = this.currentNativeSource) === null || i === void 0 || i.loadDataTransfer(o.dataTransfer);
      }
      if (!this.enterLeaveCounter.enter(o.target) || this.monitor.isDragging())
        return;
      const { dataTransfer: l } = o, a = Tl(l);
      a && this.beginDragNativeItem(a, l);
    }, this.handleTopDragEnter = (o) => {
      const { dragEnterTargetIds: i } = this;
      if (this.dragEnterTargetIds = [], !this.monitor.isDragging())
        return;
      this.altKeyPressed = o.altKey, i.length > 0 && this.actions.hover(i, {
        clientOffset: ai(o)
      }), i.some(
        (l) => this.monitor.canDropOnTarget(l)
      ) && (o.preventDefault(), o.dataTransfer && (o.dataTransfer.dropEffect = this.getCurrentDropEffect()));
    }, this.handleTopDragOverCapture = (o) => {
      if (this.dragOverTargetIds = [], this.isDraggingNativeItem()) {
        var i;
        (i = this.currentNativeSource) === null || i === void 0 || i.loadDataTransfer(o.dataTransfer);
      }
    }, this.handleTopDragOver = (o) => {
      const { dragOverTargetIds: i } = this;
      if (this.dragOverTargetIds = [], !this.monitor.isDragging()) {
        o.preventDefault(), o.dataTransfer && (o.dataTransfer.dropEffect = "none");
        return;
      }
      this.altKeyPressed = o.altKey, this.lastClientOffset = ai(o), this.scheduleHover(i), (i || []).some(
        (l) => this.monitor.canDropOnTarget(l)
      ) ? (o.preventDefault(), o.dataTransfer && (o.dataTransfer.dropEffect = this.getCurrentDropEffect())) : this.isDraggingNativeItem() ? o.preventDefault() : (o.preventDefault(), o.dataTransfer && (o.dataTransfer.dropEffect = "none"));
    }, this.handleTopDragLeaveCapture = (o) => {
      this.isDraggingNativeItem() && o.preventDefault(), this.enterLeaveCounter.leave(o.target) && (this.isDraggingNativeItem() && setTimeout(
        () => this.endDragNativeItem(),
        0
      ), this.cancelHover());
    }, this.handleTopDropCapture = (o) => {
      if (this.dropTargetIds = [], this.isDraggingNativeItem()) {
        var i;
        o.preventDefault(), (i = this.currentNativeSource) === null || i === void 0 || i.loadDataTransfer(o.dataTransfer);
      } else Tl(o.dataTransfer) && o.preventDefault();
      this.enterLeaveCounter.reset();
    }, this.handleTopDrop = (o) => {
      const { dropTargetIds: i } = this;
      this.dropTargetIds = [], this.actions.hover(i, {
        clientOffset: ai(o)
      }), this.actions.drop({
        dropEffect: this.getCurrentDropEffect()
      }), this.isDraggingNativeItem() ? this.endDragNativeItem() : this.monitor.isDragging() && this.actions.endDrag(), this.cancelHover();
    }, this.handleSelectStart = (o) => {
      const i = o.target;
      typeof i.dragDrop == "function" && (i.tagName === "INPUT" || i.tagName === "SELECT" || i.tagName === "TEXTAREA" || i.isContentEditable || (o.preventDefault(), i.dragDrop()));
    }, this.options = new qy(n, r), this.actions = t.getActions(), this.monitor = t.getMonitor(), this.registry = t.getRegistry(), this.enterLeaveCounter = new $y(this.isNodeInDocument);
  }
}
let ui;
function Xy() {
  return ui || (ui = new Image(), ui.src = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="), ui;
}
const Jy = function(t, n, r) {
  return new Yy(t, n, r);
};
function _f({ isPremovedPiece: e = !1, piece: t, square: n, squares: r }) {
  const { animationDuration: o, arePiecesDraggable: i, boardWidth: s, boardOrientation: l, chessPieces: a, currentPosition: u, deletePieceFromSquare: f, dropOffBoardAction: d, id: c, isDraggablePiece: v, isWaitingForAnimation: m, onPieceClick: S, onPieceDragBegin: O, onPieceDragEnd: g, onPieceDropOffBoard: h, onPromotionCheck: y, positionDifferences: C } = Vt(), [P, D] = _.useState({
    opacity: 1,
    zIndex: 5,
    touchAction: "none",
    cursor: i && v({ piece: t, sourceSquare: n }) ? "-webkit-grab" : "default"
  }), [{ canDrag: j, isDragging: I }, H, L] = Dy(() => ({
    type: "piece",
    item: () => (O(t, n), { piece: t, square: n, id: c }),
    end: (F, A) => {
      g(t, n), !A.didDrop() && (d === "trash" && f(n), h == null || h(n, t));
    },
    collect: (F) => ({
      canDrag: v({ piece: t, sourceSquare: n }),
      isDragging: !!F.isDragging()
    })
  }), [t, n, u, c]);
  L(Xy(), { captureDraggingState: !0 }), _.useEffect(() => {
    D((F) => Object.assign(Object.assign({}, F), { opacity: I ? 0 : 1 }));
  }, [I]), _.useEffect(() => {
    var F;
    const A = (F = C.removed) === null || F === void 0 ? void 0 : F[n];
    if (!C.added || !A)
      return;
    const $ = Object.entries(C.added).find(([ee, xe]) => xe === A || y(n, ee, A));
    if (m && A && $ && !e) {
      const ee = n, xe = $[0];
      if (ee && xe) {
        const fe = s / 8;
        D((R) => Object.assign(Object.assign({}, R), { transform: `translate(${(l === "black" ? -1 : 1) * (xe.charCodeAt(0) - ee.charCodeAt(0)) * fe}px, ${(l === "black" ? -1 : 1) * (Number(ee[1]) - Number(xe[1])) * fe}px)`, transition: `transform ${o}ms`, zIndex: 6 }));
      }
    }
  }, [C]), _.useEffect(() => {
    const { sourceSq: F } = G();
    F && D((A) => Object.assign(Object.assign({}, A), { transform: "translate(0px, 0px)", transition: "transform 0ms" }));
  }, [u]), _.useEffect(() => {
    D((F) => Object.assign(Object.assign({}, F), { cursor: i && v({ piece: t, sourceSquare: n }) ? "-webkit-grab" : "default" }));
  }, [n, u, i]);
  function G() {
    return { sourceSq: r[n] };
  }
  return p.jsx("div", Object.assign({ ref: i && j ? H : null, onClick: () => S(t, n), "data-piece": t, style: P }, { children: typeof a[t] == "function" ? a[t]({
    squareWidth: s / 8,
    isDragging: I,
    square: n
  }) : p.jsx("svg", Object.assign({ viewBox: "1 1 43 43", width: s / 8, height: s / 8, style: { display: "block" } }, { children: p.jsx("g", { children: a[t] }) })) }));
}
function Zy({ square: e, squareColor: t, setSquares: n, squareHasPremove: r, children: o }) {
  const i = _.useRef(null), { autoPromoteToQueen: s, boardWidth: l, boardOrientation: a, clearArrows: u, currentPosition: f, currentRightClickDown: d, customBoardStyle: c, customDarkSquareStyle: v, customDropSquareStyle: m, customLightSquareStyle: S, customPremoveDarkSquareStyle: O, customPremoveLightSquareStyle: g, customSquare: h, customSquareStyles: y, drawNewArrow: C, handleSetPosition: P, handleSparePieceDrop: D, isWaitingForAnimation: j, lastPieceColour: I, lastSquareDraggedOver: H, onArrowDrawEnd: L, onDragOverSquare: G, onMouseOutSquare: F, onMouseOverSquare: A, onPieceDrop: $, onPromotionCheck: ee, onRightClickDown: xe, onRightClickUp: fe, onSquareClick: R, setLastSquareDraggedOver: V, setPromoteFromSquare: Q, setPromoteToSquare: ie, setShowPromoteDialog: ue } = Vt(), [{ isOver: lt }, Fe] = Ay(() => ({
    accept: "piece",
    drop: Ot,
    collect: (q) => ({
      isOver: !!q.isOver()
    })
  }), [
    e,
    f,
    $,
    j,
    I
  ]);
  function Ot(q) {
    if (q.isSpare) {
      D(q.piece, e);
      return;
    }
    ee(q.square, e, q.piece) ? s ? P(q.square, e, q.piece[0] === "w" ? "wQ" : "bQ") : (Q(q.square), ie(e), ue(!0)) : P(q.square, e, q.piece, !0);
  }
  _.useEffect(() => {
    if (i.current) {
      const { x: q, y: mt } = i.current.getBoundingClientRect();
      n((Rt) => Object.assign(Object.assign({}, Rt), { [e]: { x: q, y: mt } }));
    }
  }, [l, a]);
  const ze = Object.assign(Object.assign(Object.assign(Object.assign({}, e2(e, a, c)), t === "black" ? v : S), r && (t === "black" ? O : g)), lt && m);
  return p.jsx("div", Object.assign({ ref: Fe, style: ze, "data-square-color": t, "data-square": e, onTouchMove: (q) => {
    var mt;
    const Rt = q.touches[0], wn = document.elementsFromPoint(Rt.clientX, Rt.clientY), Le = (mt = wn == null ? void 0 : wn.find((Ve) => Ve.getAttribute("data-square"))) === null || mt === void 0 ? void 0 : mt.getAttribute("data-square");
    Le && Le !== H && (V(Le), G(Le));
  }, onMouseOver: (q) => {
    q.buttons === 2 && d && C(d, e), !(q.relatedTarget && q.currentTarget.contains(q.relatedTarget)) && A(e);
  }, onMouseOut: (q) => {
    q.relatedTarget && q.currentTarget.contains(q.relatedTarget) || F(e);
  }, onMouseDown: (q) => {
    q.button === 2 && xe(e);
  }, onMouseUp: (q) => {
    q.button === 2 && (d && L(d, e), fe(e));
  }, onDragEnter: () => G(e), onClick: () => {
    const q = f[e];
    R(e, q), u();
  }, onContextMenu: (q) => {
    q.preventDefault();
  } }, { children: typeof h == "string" ? p.jsx(
    h,
    Object.assign({
      // Type is too complex to properly evaluate, so ignore this line.
      // @ts-ignore
      ref: i,
      style: Object.assign(Object.assign(Object.assign({}, Tf(l)), Of), !r && (y == null ? void 0 : y[e]))
    }, { children: o })
  ) : p.jsx(h, Object.assign({ ref: i, square: e, squareColor: t, style: Object.assign(Object.assign(Object.assign({}, Tf(l)), Of), !r && (y == null ? void 0 : y[e])) }, { children: o })) }));
}
const Of = {
  display: "flex",
  justifyContent: "center"
}, Tf = (e) => ({
  width: e / 8,
  height: e / 8
}), e2 = (e, t, n) => n != null && n.borderRadius ? e === "a1" ? t === "white" ? { borderBottomLeftRadius: n.borderRadius } : { borderTopRightRadius: n.borderRadius } : e === "a8" ? t === "white" ? { borderTopLeftRadius: n.borderRadius } : { borderBottomRightRadius: n.borderRadius } : e === "h1" ? t === "white" ? { borderBottomRightRadius: n.borderRadius } : { borderTopLeftRadius: n.borderRadius } : e === "h8" ? t === "white" ? { borderTopRightRadius: n.borderRadius } : { borderBottomLeftRadius: n.borderRadius } : {} : {};
function t2() {
  const [e, t] = _.useState({}), { arePremovesAllowed: n, boardOrientation: r, boardWidth: o, currentPosition: i, id: s, premoves: l, showBoardNotation: a } = Vt(), u = _.useMemo(() => {
    const f = [];
    return n ? (l.forEach((d, c) => {
      const { sourceSq: v, targetSq: m, piece: S } = d, O = f.find((g) => {
        var h;
        return g.piece === S && ((h = g.premovesRoute.at(-1)) === null || h === void 0 ? void 0 : h.targetSq) === v;
      });
      O ? O.premovesRoute.push({ sourceSq: v, targetSq: m, index: c }) : f.push({
        piece: S,
        // index is useful for scenarios where two or more pieces are targeting the same square
        premovesRoute: [{ sourceSq: v, targetSq: m, index: c }]
      });
    }), f) : [];
  }, [l]);
  return p.jsx("div", Object.assign({ "data-boardid": s }, { children: [...Array(8)].map((f, d) => p.jsx("div", Object.assign({ style: {
    display: "flex",
    flexWrap: "nowrap",
    width: o
  } }, { children: [...Array(8)].map((c, v) => {
    const m = r === "black" ? Io[7 - v] + (d + 1) : Io[v] + (8 - d), S = v % 2 === d % 2 ? "white" : "black", O = l.find((h) => h.sourceSq === m || h.targetSq === m), g = u.filter(({ premovesRoute: h }) => {
      var y;
      return ((y = h.at(-1)) === null || y === void 0 ? void 0 : y.targetSq) === m;
    }).sort((h, y) => {
      var C, P;
      return ((C = y.premovesRoute.at(-1)) === null || C === void 0 ? void 0 : C.index) - ((P = h.premovesRoute.at(-1)) === null || P === void 0 ? void 0 : P.index);
    }).at(0);
    return p.jsxs(Zy, Object.assign({ square: m, squareColor: S, setSquares: t, squareHasPremove: !!O }, { children: [!O && i[m] && p.jsx(_f, { piece: i[m], square: m, squares: e }), g && p.jsx(_f, { isPremovedPiece: !0, piece: g.piece, square: m, squares: e }), a && p.jsx(Hv, { row: d, col: v })] }), `${v}${d}`);
  }) }), d.toString())) }));
}
const n2 = () => {
  const { arrows: e, newArrow: t, boardOrientation: n, boardWidth: r, customArrowColor: o } = Vt(), i = [...e, t].filter(Boolean);
  return p.jsx("svg", Object.assign({ width: r, height: r, style: {
    position: "absolute",
    top: "0",
    left: "0",
    pointerEvents: "none",
    zIndex: "10"
  } }, { children: i.map((s, l) => {
    const [a, u, f] = s;
    if (a === u)
      return null;
    const d = _a(n, r, a), c = _a(n, r, u);
    let v = r / 32;
    const m = l === e.length;
    e.some((y) => y[0] !== a && y[1] === u) && !m && (v = r / 16);
    const S = c.x - d.x, O = c.y - d.y, g = Math.hypot(O, S), h = {
      x: d.x + S * (g - v) / g,
      y: d.y + O * (g - v) / g
    };
    return p.jsxs(_.Fragment, { children: [p.jsx("marker", Object.assign({ id: `arrowhead-${l}`, markerWidth: "2", markerHeight: "2.5", refX: "1.25", refY: "1.25", orient: "auto" }, { children: p.jsx("polygon", { points: "0.3 0, 2 1.25, 0.3 2.5", fill: f ?? o }) })), p.jsx("line", { x1: d.x, y1: d.y, x2: h.x, y2: h.y, opacity: m ? "0.5" : "0.65", stroke: f ?? o, strokeWidth: m ? 0.9 * r / 40 : r / 40, markerEnd: `url(#arrowhead-${l})` })] }, `${a}-${u}${m ? "-active" : ""}`);
  }) }));
};
function r2({ option: e }) {
  const [t, n] = _.useState(!1), { boardWidth: r, chessPieces: o, customDarkSquareStyle: i, customLightSquareStyle: s, handleSetPosition: l, onPromotionPieceSelect: a, promoteFromSquare: u, promoteToSquare: f, promotionDialogVariant: d } = Vt(), c = () => {
    switch (e[1]) {
      case "Q":
        return i.backgroundColor;
      case "R":
        return s.backgroundColor;
      case "N":
        return d === "default" ? s.backgroundColor : i.backgroundColor;
      case "B":
        return d === "default" ? i.backgroundColor : s.backgroundColor;
    }
  };
  return p.jsx("div", Object.assign({ onClick: () => {
    a(e, u ?? void 0, f ?? void 0) && l(u, f, e, !0);
  }, onMouseOver: () => n(!0), onMouseOut: () => n(!1), "data-piece": e, style: {
    cursor: "pointer",
    backgroundColor: t ? c() : `${c()}aa`,
    borderRadius: "4px",
    transition: "all 0.1s ease-out"
  } }, { children: typeof o[e] == "function" ? p.jsx("div", Object.assign({ style: {
    transition: "all 0.1s ease-out",
    transform: t ? "scale(1)" : "scale(0.85)"
  } }, { children: o[e]({
    squareWidth: r / 8,
    isDragging: !1
  }) })) : p.jsx("svg", Object.assign({ viewBox: "1 1 43 43", width: r / 8, height: r / 8, style: {
    transition: "all 0.1s ease-out",
    transform: t ? "scale(1)" : "scale(0.85)"
  } }, { children: p.jsx("g", { children: o[e] }) })) }));
}
function o2() {
  const { boardOrientation: e, boardWidth: t, promotionDialogVariant: n, promoteToSquare: r } = Vt(), o = (r == null ? void 0 : r[1]) === "1" ? "b" : "w", i = [
    `${o ?? "w"}Q`,
    `${o ?? "w"}R`,
    `${o ?? "w"}N`,
    `${o ?? "w"}B`
  ], s = {
    default: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      transform: `translate(${-t / 8}px, ${-t / 8}px)`
    },
    vertical: {
      transform: `translate(${-t / 16}px, ${-t / 16}px)`
    },
    modal: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      transform: `translate(0px, ${3 * t / 8}px)`,
      width: "100%",
      height: `${t / 4}px`,
      top: 0,
      backgroundColor: "white",
      left: 0
    }
  }, l = _a(e, t, r || "a8");
  return p.jsx("div", Object.assign({ style: Object.assign({ position: "absolute", top: `${l == null ? void 0 : l.y}px`, left: `${l == null ? void 0 : l.x}px`, zIndex: 1e3 }, s[n]), title: "Choose promotion piece" }, { children: i.map((a) => p.jsx(r2, { option: a }, a)) }));
}
const i2 = {
  whiteKing: p.jsx("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", version: "1.1", style: {
    shapeRendering: "geometricPrecision",
    textRendering: "geometricPrecision",
    imageRendering: "crisp-edges"
  }, viewBox: "0 0 4210 12970", x: "0px", y: "0px", fillRule: "evenodd", clipRule: "evenodd", width: "250", height: "250" }, { children: p.jsx("g", { children: p.jsx("path", { style: {
    fill: "black",
    fillRule: "nonzero"
  }, d: "M2105 0c169,0 286,160 249,315l200 0c-172,266 -231,479 -256,792 315,-24 530,-86 792,-255l0 897c-265,-171 -479,-231 -792,-256 18,234 75,495 185,682l339 0c233,0 369,269 225,456l545 0 -595 1916c130,94 158,275 59,402 465,0 416,568 51,568l-334 0 465 2867 332 0c250,0 381,306 199,485 162,63 273,220 273,399l0 633 168 0 0 475c-1403,0 -2807,0 -4210,0l0 -475 167 0 0 -633c0,-179 112,-336 274,-399 -181,-178 -52,-485 199,-485l332 0 465 -2867 -335 0c-353,0 -418,-568 51,-568 -98,-127 -70,-308 59,-402l-594 -1916c181,0 363,0 545,0 -144,-187 -9,-456 225,-456l339 0c110,-187 167,-448 185,-682 -315,25 -530,87 -793,256l0 -897c266,171 480,231 793,255 -25,-315 -87,-529 -256,-792l199 0c-36,-155 81,-315 250,-315zm-1994 10012l0 253 3988 0 0 -253c-1330,0 -2659,0 -3988,0zm484 -1060c-174,0 -316,142 -316,316l0 633 3652 0 0 -633c0,-174 -142,-316 -316,-316 -1007,0 -2013,0 -3020,0zm45 -457c-230,0 -225,345 0,345l2930 0c230,0 225,-345 0,-345 -977,0 -1953,0 -2930,0zm2020 -2978l-1111 0 -465 2867 2041 0 -465 -2867zm-1558 -456c-229,0 -224,345 0,345 669,0 1337,0 2005,0 230,0 225,-345 0,-345 -668,0 -1336,0 -2005,0zm1730 -457l-1454 0c-229,0 -224,345 0,345l1454 0c229,0 224,-345 0,-345zm-2064 -1862l544 1751c529,0 1057,0 1586,0l544 -1751c-892,0 -1783,0 -2674,0zm1085 -567l504 0c-126,-247 -163,-526 -177,-800 273,15 553,52 800,177l0 -504c-247,126 -527,163 -800,177 14,-273 51,-552 177,-799 -168,0 -336,0 -504,0 125,247 162,526 177,799 -274,-14 -553,-51 -800,-177l0 504c247,-125 527,-162 800,-177 -15,274 -52,553 -177,800zm969 111l-1434 0c-230,0 -225,345 0,345l1434 0c230,0 225,-345 0,-345zm-717 -2175c-105,0 -175,109 -133,204l266 0c42,-96 -30,-205 -133,-204z" }) }) }))
};
function s2({ children: e }) {
  try {
    return p.jsx(p.Fragment, { children: e });
  } catch (t) {
    return console.log(t), p.jsx(yp, { showError: !0 });
  }
}
function yp({ showError: e = !1 }) {
  return p.jsxs("div", Object.assign({ style: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column"
  } }, { children: [p.jsx("div", Object.assign({ style: {
    width: 250,
    height: 250,
    transform: "rotate(90deg)"
  } }, { children: i2.whiteKing })), e && p.jsx("h1", { children: "Something went wrong" })] }));
}
function l2() {
  const e = _.useRef(null), { boardWidth: t, clearCurrentRightClickDown: n, onPromotionPieceSelect: r, setShowPromoteDialog: o, showPromoteDialog: i, customBoardStyle: s } = Vt();
  return _.useEffect(() => {
    function l(a) {
      e.current && !e.current.contains(a.target) && n();
    }
    return document.addEventListener("mouseup", l), () => {
      document.removeEventListener("mouseup", l);
    };
  }, []), t ? p.jsx("div", Object.assign({ style: { perspective: "1000px" } }, { children: p.jsxs("div", Object.assign({ ref: e, style: Object.assign(Object.assign({ position: "relative" }, a2(t)), s) }, { children: [p.jsx(t2, {}), p.jsx(n2, {}), i && p.jsxs(p.Fragment, { children: [p.jsx("div", { onClick: () => {
    o(!1), r == null || r();
  }, style: {
    position: "absolute",
    top: "0",
    left: "0",
    zIndex: "100",
    backgroundColor: "rgba(22,21,18,.7)",
    width: t,
    height: t
  } }), p.jsx(o2, {})] })] })) })) : p.jsx(yp, {});
}
const a2 = (e) => ({
  cursor: "default",
  height: e,
  width: e
});
var hn;
(function(e) {
  e.mouse = "mouse", e.touch = "touch", e.keyboard = "keyboard";
})(hn || (hn = {}));
class u2 {
  get delay() {
    var t;
    return (t = this.args.delay) !== null && t !== void 0 ? t : 0;
  }
  get scrollAngleRanges() {
    return this.args.scrollAngleRanges;
  }
  get getDropTargetElementsAtPoint() {
    return this.args.getDropTargetElementsAtPoint;
  }
  get ignoreContextMenu() {
    var t;
    return (t = this.args.ignoreContextMenu) !== null && t !== void 0 ? t : !1;
  }
  get enableHoverOutsideTarget() {
    var t;
    return (t = this.args.enableHoverOutsideTarget) !== null && t !== void 0 ? t : !1;
  }
  get enableKeyboardEvents() {
    var t;
    return (t = this.args.enableKeyboardEvents) !== null && t !== void 0 ? t : !1;
  }
  get enableMouseEvents() {
    var t;
    return (t = this.args.enableMouseEvents) !== null && t !== void 0 ? t : !1;
  }
  get enableTouchEvents() {
    var t;
    return (t = this.args.enableTouchEvents) !== null && t !== void 0 ? t : !0;
  }
  get touchSlop() {
    return this.args.touchSlop || 0;
  }
  get delayTouchStart() {
    var t, n, r, o;
    return (o = (r = (t = this.args) === null || t === void 0 ? void 0 : t.delayTouchStart) !== null && r !== void 0 ? r : (n = this.args) === null || n === void 0 ? void 0 : n.delay) !== null && o !== void 0 ? o : 0;
  }
  get delayMouseStart() {
    var t, n, r, o;
    return (o = (r = (t = this.args) === null || t === void 0 ? void 0 : t.delayMouseStart) !== null && r !== void 0 ? r : (n = this.args) === null || n === void 0 ? void 0 : n.delay) !== null && o !== void 0 ? o : 0;
  }
  get window() {
    if (this.context && this.context.window)
      return this.context.window;
    if (typeof window < "u")
      return window;
  }
  get document() {
    var t;
    if (!((t = this.context) === null || t === void 0) && t.document)
      return this.context.document;
    if (this.window)
      return this.window.document;
  }
  get rootElement() {
    var t;
    return ((t = this.args) === null || t === void 0 ? void 0 : t.rootElement) || this.document;
  }
  constructor(t, n) {
    this.args = t, this.context = n;
  }
}
function c2(e, t, n, r) {
  return Math.sqrt(Math.pow(Math.abs(n - e), 2) + Math.pow(Math.abs(r - t), 2));
}
function f2(e, t, n, r, o) {
  if (!o)
    return !1;
  const i = Math.atan2(r - t, n - e) * 180 / Math.PI + 180;
  for (let s = 0; s < o.length; ++s) {
    const l = o[s];
    if (l && (l.start == null || i >= l.start) && (l.end == null || i <= l.end))
      return !0;
  }
  return !1;
}
const d2 = {
  Left: 1
}, h2 = {
  Left: 0
};
function Dl(e) {
  return e.button === void 0 || e.button === h2.Left;
}
function p2(e) {
  return e.buttons === void 0 || (e.buttons & d2.Left) === 0;
}
function Sp(e) {
  return !!e.targetTouches;
}
const g2 = 1;
function m2(e) {
  const t = e.nodeType === g2 ? e : e.parentElement;
  if (!t)
    return;
  const { top: n, left: r } = t.getBoundingClientRect();
  return {
    x: r,
    y: n
  };
}
function v2(e, t) {
  if (e.targetTouches.length === 1)
    return ts(e.targetTouches[0]);
  if (t && e.touches.length === 1 && e.touches[0].target === t.target)
    return ts(e.touches[0]);
}
function ts(e, t) {
  return Sp(e) ? v2(e, t) : {
    x: e.clientX,
    y: e.clientY
  };
}
const Df = (() => {
  let e = !1;
  try {
    addEventListener("test", () => {
    }, Object.defineProperty({}, "passive", {
      get() {
        return e = !0, !0;
      }
    }));
  } catch {
  }
  return e;
})(), qr = {
  [hn.mouse]: {
    start: "mousedown",
    move: "mousemove",
    end: "mouseup",
    contextmenu: "contextmenu"
  },
  [hn.touch]: {
    start: "touchstart",
    move: "touchmove",
    end: "touchend"
  },
  [hn.keyboard]: {
    keydown: "keydown"
  }
};
class co {
  /**
  * Generate profiling statistics for the HTML5Backend.
  */
  profile() {
    var t;
    return {
      sourceNodes: this.sourceNodes.size,
      sourcePreviewNodes: this.sourcePreviewNodes.size,
      sourcePreviewNodeOptions: this.sourcePreviewNodeOptions.size,
      targetNodes: this.targetNodes.size,
      dragOverTargetIds: ((t = this.dragOverTargetIds) === null || t === void 0 ? void 0 : t.length) || 0
    };
  }
  // public for test
  get document() {
    return this.options.document;
  }
  setup() {
    const t = this.options.rootElement;
    t && (Y(!co.isSetUp, "Cannot have two Touch backends at the same time."), co.isSetUp = !0, this.addEventListener(t, "start", this.getTopMoveStartHandler()), this.addEventListener(t, "start", this.handleTopMoveStartCapture, !0), this.addEventListener(t, "move", this.handleTopMove), this.addEventListener(t, "move", this.handleTopMoveCapture, !0), this.addEventListener(t, "end", this.handleTopMoveEndCapture, !0), this.options.enableMouseEvents && !this.options.ignoreContextMenu && this.addEventListener(t, "contextmenu", this.handleTopMoveEndCapture), this.options.enableKeyboardEvents && this.addEventListener(t, "keydown", this.handleCancelOnEscape, !0));
  }
  teardown() {
    const t = this.options.rootElement;
    t && (co.isSetUp = !1, this._mouseClientOffset = {}, this.removeEventListener(t, "start", this.handleTopMoveStartCapture, !0), this.removeEventListener(t, "start", this.handleTopMoveStart), this.removeEventListener(t, "move", this.handleTopMoveCapture, !0), this.removeEventListener(t, "move", this.handleTopMove), this.removeEventListener(t, "end", this.handleTopMoveEndCapture, !0), this.options.enableMouseEvents && !this.options.ignoreContextMenu && this.removeEventListener(t, "contextmenu", this.handleTopMoveEndCapture), this.options.enableKeyboardEvents && this.removeEventListener(t, "keydown", this.handleCancelOnEscape, !0), this.uninstallSourceNodeRemovalObserver());
  }
  addEventListener(t, n, r, o = !1) {
    const i = Df ? {
      capture: o,
      passive: !1
    } : o;
    this.listenerTypes.forEach(function(s) {
      const l = qr[s][n];
      l && t.addEventListener(l, r, i);
    });
  }
  removeEventListener(t, n, r, o = !1) {
    const i = Df ? {
      capture: o,
      passive: !1
    } : o;
    this.listenerTypes.forEach(function(s) {
      const l = qr[s][n];
      l && t.removeEventListener(l, r, i);
    });
  }
  connectDragSource(t, n) {
    const r = this.handleMoveStart.bind(this, t);
    return this.sourceNodes.set(t, n), this.addEventListener(n, "start", r), () => {
      this.sourceNodes.delete(t), this.removeEventListener(n, "start", r);
    };
  }
  connectDragPreview(t, n, r) {
    return this.sourcePreviewNodeOptions.set(t, r), this.sourcePreviewNodes.set(t, n), () => {
      this.sourcePreviewNodes.delete(t), this.sourcePreviewNodeOptions.delete(t);
    };
  }
  connectDropTarget(t, n) {
    const r = this.options.rootElement;
    if (!this.document || !r)
      return () => {
      };
    const o = (i) => {
      if (!this.document || !r || !this.monitor.isDragging())
        return;
      let s;
      switch (i.type) {
        case qr.mouse.move:
          s = {
            x: i.clientX,
            y: i.clientY
          };
          break;
        case qr.touch.move:
          var l, a;
          s = {
            x: ((l = i.touches[0]) === null || l === void 0 ? void 0 : l.clientX) || 0,
            y: ((a = i.touches[0]) === null || a === void 0 ? void 0 : a.clientY) || 0
          };
          break;
      }
      const u = s != null ? this.document.elementFromPoint(s.x, s.y) : void 0, f = u && n.contains(u);
      if (u === n || f)
        return this.handleMove(i, t);
    };
    return this.addEventListener(this.document.body, "move", o), this.targetNodes.set(t, n), () => {
      this.document && (this.targetNodes.delete(t), this.removeEventListener(this.document.body, "move", o));
    };
  }
  getTopMoveStartHandler() {
    return !this.options.delayTouchStart && !this.options.delayMouseStart ? this.handleTopMoveStart : this.handleTopMoveStartDelay;
  }
  installSourceNodeRemovalObserver(t) {
    this.uninstallSourceNodeRemovalObserver(), this.draggedSourceNode = t, this.draggedSourceNodeRemovalObserver = new MutationObserver(() => {
      t && !t.parentElement && (this.resurrectSourceNode(), this.uninstallSourceNodeRemovalObserver());
    }), !(!t || !t.parentElement) && this.draggedSourceNodeRemovalObserver.observe(t.parentElement, {
      childList: !0
    });
  }
  resurrectSourceNode() {
    this.document && this.draggedSourceNode && (this.draggedSourceNode.style.display = "none", this.draggedSourceNode.removeAttribute("data-reactid"), this.document.body.appendChild(this.draggedSourceNode));
  }
  uninstallSourceNodeRemovalObserver() {
    this.draggedSourceNodeRemovalObserver && this.draggedSourceNodeRemovalObserver.disconnect(), this.draggedSourceNodeRemovalObserver = void 0, this.draggedSourceNode = void 0;
  }
  constructor(t, n, r) {
    this.getSourceClientOffset = (o) => {
      const i = this.sourceNodes.get(o);
      return i && m2(i);
    }, this.handleTopMoveStartCapture = (o) => {
      Dl(o) && (this.moveStartSourceIds = []);
    }, this.handleMoveStart = (o) => {
      Array.isArray(this.moveStartSourceIds) && this.moveStartSourceIds.unshift(o);
    }, this.handleTopMoveStart = (o) => {
      if (!Dl(o))
        return;
      const i = ts(o);
      i && (Sp(o) && (this.lastTargetTouchFallback = o.targetTouches[0]), this._mouseClientOffset = i), this.waitingForDelay = !1;
    }, this.handleTopMoveStartDelay = (o) => {
      if (!Dl(o))
        return;
      const i = o.type === qr.touch.start ? this.options.delayTouchStart : this.options.delayMouseStart;
      this.timeout = setTimeout(this.handleTopMoveStart.bind(this, o), i), this.waitingForDelay = !0;
    }, this.handleTopMoveCapture = () => {
      this.dragOverTargetIds = [];
    }, this.handleMove = (o, i) => {
      this.dragOverTargetIds && this.dragOverTargetIds.unshift(i);
    }, this.handleTopMove = (o) => {
      if (this.timeout && clearTimeout(this.timeout), !this.document || this.waitingForDelay)
        return;
      const { moveStartSourceIds: i, dragOverTargetIds: s } = this, l = this.options.enableHoverOutsideTarget, a = ts(o, this.lastTargetTouchFallback);
      if (!a)
        return;
      if (this._isScrolling || !this.monitor.isDragging() && f2(this._mouseClientOffset.x || 0, this._mouseClientOffset.y || 0, a.x, a.y, this.options.scrollAngleRanges)) {
        this._isScrolling = !0;
        return;
      }
      if (!this.monitor.isDragging() && // eslint-disable-next-line no-prototype-builtins
      this._mouseClientOffset.hasOwnProperty("x") && i && c2(this._mouseClientOffset.x || 0, this._mouseClientOffset.y || 0, a.x, a.y) > (this.options.touchSlop ? this.options.touchSlop : 0) && (this.moveStartSourceIds = void 0, this.actions.beginDrag(i, {
        clientOffset: this._mouseClientOffset,
        getSourceClientOffset: this.getSourceClientOffset,
        publishSource: !1
      })), !this.monitor.isDragging())
        return;
      const u = this.sourceNodes.get(this.monitor.getSourceId());
      this.installSourceNodeRemovalObserver(u), this.actions.publishDragSource(), o.cancelable && o.preventDefault();
      const f = (s || []).map(
        (m) => this.targetNodes.get(m)
      ).filter(
        (m) => !!m
      ), d = this.options.getDropTargetElementsAtPoint ? this.options.getDropTargetElementsAtPoint(a.x, a.y, f) : this.document.elementsFromPoint(a.x, a.y), c = [];
      for (const m in d) {
        if (!d.hasOwnProperty(m))
          continue;
        let S = d[m];
        for (S != null && c.push(S); S; )
          S = S.parentElement, S && c.indexOf(S) === -1 && c.push(S);
      }
      const v = c.filter(
        (m) => f.indexOf(m) > -1
      ).map(
        (m) => this._getDropTargetId(m)
      ).filter(
        (m) => !!m
      ).filter(
        (m, S, O) => O.indexOf(m) === S
      );
      if (l)
        for (const m in this.targetNodes) {
          const S = this.targetNodes.get(m);
          if (u && S && S.contains(u) && v.indexOf(m) === -1) {
            v.unshift(m);
            break;
          }
        }
      v.reverse(), this.actions.hover(v, {
        clientOffset: a
      });
    }, this._getDropTargetId = (o) => {
      const i = this.targetNodes.keys();
      let s = i.next();
      for (; s.done === !1; ) {
        const l = s.value;
        if (o === this.targetNodes.get(l))
          return l;
        s = i.next();
      }
    }, this.handleTopMoveEndCapture = (o) => {
      if (this._isScrolling = !1, this.lastTargetTouchFallback = void 0, !!p2(o)) {
        if (!this.monitor.isDragging() || this.monitor.didDrop()) {
          this.moveStartSourceIds = void 0;
          return;
        }
        o.cancelable && o.preventDefault(), this._mouseClientOffset = {}, this.uninstallSourceNodeRemovalObserver(), this.actions.drop(), this.actions.endDrag();
      }
    }, this.handleCancelOnEscape = (o) => {
      o.key === "Escape" && this.monitor.isDragging() && (this._mouseClientOffset = {}, this.uninstallSourceNodeRemovalObserver(), this.actions.endDrag());
    }, this.options = new u2(r, n), this.actions = t.getActions(), this.monitor = t.getMonitor(), this.sourceNodes = /* @__PURE__ */ new Map(), this.sourcePreviewNodes = /* @__PURE__ */ new Map(), this.sourcePreviewNodeOptions = /* @__PURE__ */ new Map(), this.targetNodes = /* @__PURE__ */ new Map(), this.listenerTypes = [], this._mouseClientOffset = {}, this._isScrolling = !1, this.options.enableMouseEvents && this.listenerTypes.push(hn.mouse), this.options.enableTouchEvents && this.listenerTypes.push(hn.touch), this.options.enableKeyboardEvents && this.listenerTypes.push(hn.keyboard);
  }
}
const y2 = function(t, n = {}, r = {}) {
  return new co(t, n, r);
}, S2 = _.createContext({ isCustomDndProviderSet: !1 }), w2 = ({ children: e }) => p.jsx(p.Fragment, { children: e }), C2 = ({ customDndBackend: e, customDndBackendOptions: t, children: n }) => {
  const [r, o] = _.useState(), [i, s] = _.useState(!1), [l, a] = _.useState(!1), { isCustomDndProviderSet: u } = _.useContext(S2);
  _.useEffect(() => {
    a("ontouchstart" in window), s(!0), o(window);
  }, []);
  const f = u ? w2 : sy;
  return i ? r ? p.jsx(f, Object.assign({ backend: e || (l ? y2 : Jy), context: r, options: e ? t : void 0 }, { children: n })) : p.jsx(p.Fragment, { children: n }) : null;
};
function k2({ boardContainer: e }) {
  const { boardWidth: t, chessPieces: n, id: r, snapToCursor: o, allowDragOutsideBoard: i } = Vt(), s = Py((c) => ({
    item: c.getItem(),
    clientOffset: c.getClientOffset(),
    sourceClientOffset: c.getSourceClientOffset(),
    isDragging: c.isDragging()
  })), { isDragging: l, item: a, clientOffset: u, sourceClientOffset: f } = s, d = _.useCallback((c, v) => {
    if (!c || !v)
      return { display: "none" };
    let { x: m, y: S } = o ? c : v;
    const O = t / 8 / 2;
    if (o && (m -= O, S -= O), !i) {
      const { left: h, top: y } = e, C = h - O, P = y - O, D = h + t - O, j = y + t - O;
      m = Math.max(C, Math.min(m, D)), S = Math.max(P, Math.min(S, j));
    }
    const g = `translate(${m}px, ${S}px)`;
    return {
      transform: g,
      WebkitTransform: g,
      touchAction: "none"
    };
  }, [t, i, o, e]);
  return l && a.id === r ? p.jsx("div", Object.assign({ style: {
    position: "fixed",
    pointerEvents: "none",
    zIndex: 10,
    left: 0,
    top: 0
  } }, { children: p.jsx("div", Object.assign({ style: d(u, f) }, { children: typeof n[a.piece] == "function" ? n[a.piece]({
    squareWidth: t / 8,
    isDragging: !0
  }) : p.jsx("svg", Object.assign({ viewBox: "1 1 43 43", width: t / 8, height: t / 8 }, { children: p.jsx("g", { children: n[a.piece] }) })) })) })) : null;
}
const x2 = _.forwardRef((e, t) => {
  const { customDndBackend: n, customDndBackendOptions: r, onBoardWidthChange: o } = e, i = Iv(e, ["customDndBackend", "customDndBackendOptions", "onBoardWidthChange"]), [s, l] = _.useState(e.boardWidth), a = _.useRef(null), u = _.useRef(null), [f, d] = _.useState({
    left: 0,
    top: 0
  }), c = _.useMemo(() => {
    var v;
    return (v = a.current) === null || v === void 0 ? void 0 : v.getBoundingClientRect();
  }, [a.current]);
  return _.useEffect(() => {
    s && (o == null || o(s));
  }, [s]), _.useEffect(() => {
    d({
      left: c != null && c.left ? c == null ? void 0 : c.left : 0,
      top: c != null && c.top ? c == null ? void 0 : c.top : 0
    });
  }, [c]), _.useEffect(() => {
    var v;
    if (e.boardWidth === void 0 && (!((v = a.current) === null || v === void 0) && v.offsetWidth)) {
      const m = new ResizeObserver(() => {
        var S;
        l((S = a.current) === null || S === void 0 ? void 0 : S.offsetWidth);
      });
      return m.observe(a.current), () => {
        m.disconnect();
      };
    }
  }, [a.current]), p.jsx(s2, { children: p.jsxs("div", Object.assign({ ref: u, style: {
    display: "flex",
    flexDirection: "column",
    width: "100%"
  } }, { children: [p.jsx("div", { ref: a, style: { width: "100%" } }), p.jsx(C2, Object.assign({ customDndBackend: n, customDndBackendOptions: r }, { children: s && p.jsxs(Bv, Object.assign({ boardWidth: s }, i, { ref: t }, { children: [p.jsx(k2, { boardContainer: f }), p.jsx(l2, {})] })) }))] })) });
});
function E2({
  fen: e,
  onDrop: t,
  disabled: n,
  orientation: r
}) {
  return /* @__PURE__ */ p.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ p.jsx(
    x2,
    {
      position: e,
      onPieceDrop: t,
      boardWidth: 400,
      boardOrientation: r,
      arePiecesDraggable: !n,
      animationDuration: 200
    }
  ) });
}
function Nr(e) {
  const t = ef("#B58863", e), n = ef("#DC2626", e);
  return {
    mode: e,
    isDark: e === "dark",
    appBg: e === "dark" ? "#111827" : "#F8FAFC",
    cardBg: e === "dark" ? "#1F2937" : "#FFFFFF",
    cardSubtle: e === "dark" ? "#0F172A" : "#F1F5F9",
    border: e === "dark" ? "#374151" : "#CBD5E1",
    textPrimary: e === "dark" ? "#F8FAFC" : "#0F172A",
    textSecondary: e === "dark" ? "#94A3B8" : "#475569",
    textMuted: e === "dark" ? "#64748B" : "#94A3B8",
    accentSolid: t.solid,
    accentSurface: t.surface,
    accentBorder: t.border,
    accentText: t.contrastText,
    dangerSolid: n.solid,
    dangerSurface: n.surface,
    dangerText: n.contrastText
  };
}
function _2({
  status: e,
  isThinking: t,
  ratingChange: n
}) {
  const r = Pr();
  let i = Nr(r.mode).textSecondary;
  return e.includes("you win") ? i = "#16A34A" : e.includes("you lose") ? i = "#DC2626" : e.includes("Draw") || e.includes("Stalemate") ? i = "#CA8A04" : e.includes("Check!") && (i = "#D97706"), /* @__PURE__ */ p.jsxs("div", { className: "py-2 text-center text-lg font-medium", style: { color: i }, children: [
    t && /* @__PURE__ */ p.jsx("span", { className: "mr-2 inline-block h-2 w-2 animate-pulse rounded-full align-middle", style: { backgroundColor: "#D97706" } }),
    e,
    n != null && n !== 0 && /* @__PURE__ */ p.jsxs(
      "span",
      {
        className: "ml-2 text-base",
        style: { color: n > 0 ? "#16A34A" : "#DC2626" },
        children: [
          "(",
          n > 0 ? "+" : "",
          n,
          ")"
        ]
      }
    )
  ] });
}
function O2({
  rating: e,
  ratingChange: t
}) {
  const n = Pr(), r = Nr(n.mode);
  return /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
    /* @__PURE__ */ p.jsx("span", { style: { color: r.textSecondary }, children: "ELO" }),
    /* @__PURE__ */ p.jsx("span", { className: "font-bold", style: { color: r.textPrimary }, children: e }),
    t != null && t !== 0 && /* @__PURE__ */ p.jsxs(
      "span",
      {
        className: "font-medium",
        style: { color: t > 0 ? "#16A34A" : "#DC2626" },
        children: [
          t > 0 ? "+" : "",
          t
        ]
      }
    )
  ] });
}
function T2({ moves: e }) {
  const t = _.useRef(null), n = Pr(), r = Nr(n.mode);
  if (_.useEffect(() => {
    t.current && (t.current.scrollTop = t.current.scrollHeight);
  }, [e.length]), e.length === 0) return null;
  const o = [];
  for (let i = 0; i < e.length; i += 2)
    o.push([e[i], e[i + 1] ?? null]);
  return /* @__PURE__ */ p.jsx(
    "div",
    {
      ref: t,
      className: "w-full max-h-40 overflow-y-auto rounded-lg p-2 text-xs font-mono",
      style: {
        backgroundColor: r.cardBg,
        border: `1px solid ${r.border}`
      },
      children: o.map(([i, s], l) => /* @__PURE__ */ p.jsxs("div", { className: "flex gap-1 py-0.5", children: [
        /* @__PURE__ */ p.jsxs("span", { className: "w-6 text-right", style: { color: r.textMuted }, children: [
          l + 1,
          "."
        ] }),
        /* @__PURE__ */ p.jsx("span", { className: "w-16", style: { color: r.textPrimary }, children: i }),
        s && /* @__PURE__ */ p.jsx("span", { className: "w-16", style: { color: r.textSecondary }, children: s })
      ] }, l))
    }
  );
}
function D2({
  rating: e,
  stats: t,
  onStart: n
}) {
  const r = Pr(), o = Nr(r.mode);
  return /* @__PURE__ */ p.jsxs("div", { className: "flex flex-col items-center gap-6 py-8", children: [
    /* @__PURE__ */ p.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ p.jsx("div", { className: "text-5xl font-bold", style: { color: o.textPrimary }, children: e }),
      /* @__PURE__ */ p.jsx("div", { className: "mt-1 text-sm", style: { color: o.textSecondary }, children: "ELO Rating" })
    ] }),
    t && t.gamesPlayed > 0 && /* @__PURE__ */ p.jsxs("div", { className: "flex gap-4 text-sm", children: [
      /* @__PURE__ */ p.jsxs("span", { style: { color: "#16A34A" }, children: [
        t.wins,
        "W"
      ] }),
      /* @__PURE__ */ p.jsxs("span", { style: { color: "#DC2626" }, children: [
        t.losses,
        "L"
      ] }),
      /* @__PURE__ */ p.jsxs("span", { style: { color: "#CA8A04" }, children: [
        t.draws,
        "D"
      ] })
    ] }),
    /* @__PURE__ */ p.jsx("div", { className: "text-sm", style: { color: o.textSecondary }, children: "Choose your side" }),
    /* @__PURE__ */ p.jsxs("div", { className: "flex gap-4", children: [
      /* @__PURE__ */ p.jsxs(
        "button",
        {
          onClick: () => n("w"),
          className: "flex flex-col items-center gap-2 rounded-xl px-6 py-4 transition-colors",
          style: {
            backgroundColor: o.cardBg,
            border: `1px solid ${o.border}`,
            color: o.textPrimary
          },
          type: "button",
          children: [
            /* @__PURE__ */ p.jsx("span", { className: "text-3xl", children: "♔" }),
            /* @__PURE__ */ p.jsx("span", { className: "text-sm font-medium", children: "White" })
          ]
        }
      ),
      /* @__PURE__ */ p.jsxs(
        "button",
        {
          onClick: () => n("b"),
          className: "flex flex-col items-center gap-2 rounded-xl px-6 py-4 transition-colors",
          style: {
            backgroundColor: o.cardSubtle,
            border: `1px solid ${o.accentBorder}`,
            color: o.textPrimary
          },
          type: "button",
          children: [
            /* @__PURE__ */ p.jsx("span", { className: "text-3xl", children: "♚" }),
            /* @__PURE__ */ p.jsx("span", { className: "text-sm font-medium", children: "Black" })
          ]
        }
      )
    ] })
  ] });
}
function P2({ games: e, onClose: t }) {
  const n = Pr(), r = Nr(n.mode);
  return /* @__PURE__ */ p.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4", children: /* @__PURE__ */ p.jsxs(
    "div",
    {
      className: "flex max-h-[80vh] w-full max-w-md flex-col rounded-xl",
      style: {
        backgroundColor: r.cardBg,
        border: `1px solid ${r.border}`
      },
      children: [
        /* @__PURE__ */ p.jsxs(
          "div",
          {
            className: "flex items-center justify-between border-b p-4",
            style: { borderColor: r.border },
            children: [
              /* @__PURE__ */ p.jsx("h2", { className: "text-lg font-bold", style: { color: r.textPrimary }, children: "Game History" }),
              /* @__PURE__ */ p.jsx(
                "button",
                {
                  onClick: t,
                  className: "text-xl",
                  style: { color: r.textSecondary },
                  type: "button",
                  children: "×"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ p.jsxs("div", { className: "space-y-2 overflow-y-auto p-4", children: [
          e.length === 0 && /* @__PURE__ */ p.jsx("div", { className: "py-8 text-center", style: { color: r.textMuted }, children: "No games played yet" }),
          e.map((o) => {
            const i = o.ratingAfter - o.ratingBefore, s = o.result === "win" ? "W" : o.result === "loss" ? "L" : "D", l = o.result === "win" ? "#16A34A" : o.result === "loss" ? "#DC2626" : "#CA8A04";
            return /* @__PURE__ */ p.jsxs(
              "div",
              {
                className: "flex items-center gap-3 rounded-lg p-3",
                style: { backgroundColor: r.cardSubtle },
                children: [
                  /* @__PURE__ */ p.jsx(
                    "div",
                    {
                      className: "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white",
                      style: { backgroundColor: l },
                      children: s
                    }
                  ),
                  /* @__PURE__ */ p.jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ p.jsxs("div", { className: "text-sm", style: { color: r.textPrimary }, children: [
                      o.result === "win" ? "Victory" : o.result === "loss" ? "Defeat" : "Draw",
                      /* @__PURE__ */ p.jsxs("span", { className: "ml-2", style: { color: r.textMuted }, children: [
                        "as ",
                        o.playerColor === "w" ? "White" : "Black"
                      ] })
                    ] }),
                    /* @__PURE__ */ p.jsxs("div", { className: "text-xs", style: { color: r.textMuted }, children: [
                      o.moveCount,
                      " moves ·",
                      " ",
                      new Date(o.createdAt).toLocaleDateString()
                    ] })
                  ] }),
                  /* @__PURE__ */ p.jsxs(
                    "div",
                    {
                      className: "text-sm font-medium",
                      style: {
                        color: i > 0 ? "#16A34A" : i < 0 ? "#DC2626" : r.textSecondary
                      },
                      children: [
                        i > 0 ? "+" : "",
                        i
                      ]
                    }
                  )
                ]
              },
              o.id
            );
          })
        ] })
      ]
    }
  ) });
}
function N2({ runtime: e }) {
  const { ready: t, getBestMove: n } = rv(), r = _.useRef(!1), o = Pr(), i = Nr(o.mode), [s, l] = _.useState("loading"), [a, u] = _.useState(1200), [f, d] = _.useState(7), [c, v] = _.useState("w"), [m, S] = _.useState(null), [O, g] = _.useState(null), [h, y] = _.useState(!1), [C, P] = _.useState([]), D = _.useCallback(
    (A, $) => {
      e.fetch("/game", {
        method: "POST",
        json: { fen: A, moves: $, playerColor: c }
      }).catch(() => {
      });
    },
    [e, c]
  ), j = _.useCallback(
    (A, $, ee) => {
      const xe = Math.round((Date.now() - I.startTime) / 1e3);
      e.fetch("/game/complete", {
        method: "POST",
        json: {
          result: A,
          finalFen: I.fen,
          moves: $,
          moveCount: ee,
          playerColor: c,
          duration: xe
        }
      }).then((fe) => {
        fe != null && fe.data && (u(fe.data.ratingAfter), S(fe.data.ratingChange));
      }).catch(() => {
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, c]
  ), I = Nv({
    getBestMove: n,
    engineReady: t,
    aiDepth: f,
    playerColor: c,
    onFenChange: D,
    onGameOver: j
  });
  _.useEffect(() => {
    !t || r.current || (r.current = !0, e.fetch("/game").then((A) => {
      const $ = A == null ? void 0 : A.data;
      $ != null && $.game ? (u($.rating), d($.aiDepth), v($.game.playerColor), I.loadGame($.game.fen, $.game.moves || ""), l("playing")) : (u(($ == null ? void 0 : $.rating) ?? 1200), d(($ == null ? void 0 : $.aiDepth) ?? 7), H(), l("menu"));
    }).catch(() => {
      l("menu");
    }));
  }, [t]);
  const H = _.useCallback(() => {
    e.fetch("/stats").then((A) => {
      A != null && A.data && g(A.data);
    }).catch(() => {
    });
  }, [e]), L = _.useCallback(
    (A) => {
      v(A), S(null), e.fetch("/game/new", { method: "POST", json: { playerColor: A } }).then(($) => {
        const ee = $ == null ? void 0 : $.data;
        ee && (u(ee.rating), d(ee.aiDepth)), I.resetGame(A), l("playing"), A === "b" && setTimeout(() => I.triggerAiFirst(), 100);
      }).catch(() => {
        I.resetGame(A), l("playing");
      });
    },
    [e, I]
  ), G = _.useCallback(() => {
    e.fetch("/game", { method: "DELETE" }).catch(() => {
    }), H(), S(null), l("menu");
  }, [e, H]), F = _.useCallback(() => {
    e.fetch("/history").then((A) => {
      var $;
      P((($ = A == null ? void 0 : A.data) == null ? void 0 : $.games) ?? []), y(!0);
    }).catch(() => {
      y(!0);
    });
  }, [e]);
  return !t || s === "loading" ? /* @__PURE__ */ p.jsx(
    "div",
    {
      className: "flex min-h-full flex-col items-center justify-center py-12",
      style: { backgroundColor: i.appBg, color: i.textSecondary },
      children: /* @__PURE__ */ p.jsx("div", { children: "Loading engine..." })
    }
  ) : /* @__PURE__ */ p.jsxs(
    "div",
    {
      className: "flex min-h-full flex-col items-center px-4 py-4",
      style: { backgroundColor: i.appBg, color: i.textPrimary },
      children: [
        /* @__PURE__ */ p.jsxs("div", { className: "mb-2 flex w-full max-w-md items-center justify-between", children: [
          /* @__PURE__ */ p.jsx("h1", { className: "text-xl font-bold", children: "Chess" }),
          /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ p.jsx(O2, { rating: a, ratingChange: m }),
            /* @__PURE__ */ p.jsx(
              "button",
              {
                onClick: F,
                className: "text-xs transition-colors",
                style: { color: i.textSecondary },
                type: "button",
                children: "History"
              }
            )
          ] })
        ] }),
        s === "menu" && /* @__PURE__ */ p.jsx(
          D2,
          {
            rating: a,
            stats: O,
            onStart: L
          }
        ),
        s === "playing" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          /* @__PURE__ */ p.jsx(
            _2,
            {
              status: I.status,
              isThinking: I.isThinking,
              ratingChange: I.isGameOver ? m : null
            }
          ),
          /* @__PURE__ */ p.jsx(
            "div",
            {
              className: "my-3 rounded-2xl p-3",
              style: {
                backgroundColor: i.cardBg,
                border: `1px solid ${i.border}`,
                boxShadow: o.mode === "dark" ? "0 16px 40px rgba(15, 23, 42, 0.35)" : "0 16px 40px rgba(148, 163, 184, 0.2)"
              },
              children: /* @__PURE__ */ p.jsx(
                E2,
                {
                  fen: I.fen,
                  onDrop: I.onDrop,
                  disabled: I.isThinking || I.isGameOver,
                  orientation: c === "w" ? "white" : "black"
                }
              )
            }
          ),
          /* @__PURE__ */ p.jsx("div", { className: "mb-3 w-full max-w-md", children: /* @__PURE__ */ p.jsx(T2, { moves: I.moves }) }),
          /* @__PURE__ */ p.jsxs("div", { className: "flex gap-3", children: [
            !I.isGameOver && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
              /* @__PURE__ */ p.jsx(
                "button",
                {
                  onClick: I.undoMove,
                  disabled: I.isThinking || I.moves.length < 2,
                  className: "rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  style: {
                    backgroundColor: i.cardBg,
                    border: `1px solid ${i.border}`,
                    color: i.textPrimary
                  },
                  type: "button",
                  children: "Undo"
                }
              ),
              /* @__PURE__ */ p.jsx(
                "button",
                {
                  onClick: I.resign,
                  disabled: I.isThinking,
                  className: "rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40",
                  style: {
                    backgroundColor: i.dangerSurface,
                    border: `1px solid ${i.dangerSolid}`,
                    color: i.dangerText
                  },
                  type: "button",
                  children: "Resign"
                }
              )
            ] }),
            /* @__PURE__ */ p.jsx(
              "button",
              {
                onClick: G,
                className: "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                style: {
                  backgroundColor: i.accentSurface,
                  border: `1px solid ${i.accentBorder}`,
                  color: i.textPrimary
                },
                type: "button",
                children: "New Game"
              }
            )
          ] })
        ] }),
        h && /* @__PURE__ */ p.jsx(
          P2,
          {
            games: C,
            onClose: () => y(!1)
          }
        )
      ]
    }
  );
}
let Xn = null, Nt = null;
function j2(e, t) {
  Nt == null || Nt(), Nt = null, bm(t.theme), e.innerHTML = "";
  const n = document.createElement("div");
  e.appendChild(n);
  const r = Im(t);
  return Xn = Uh(n), Xn.render(/* @__PURE__ */ p.jsx(N2, { ctx: t, runtime: r })), Nt = () => {
    try {
      Xn == null || Xn.unmount();
    } finally {
      Xn = null, e.innerHTML = "";
    }
  }, Nt;
}
function R2() {
  Nt == null || Nt(), Nt = null;
}
export {
  j2 as mount,
  R2 as unmount
};
