import { jsxs as $, Fragment as Nt, jsx as k } from "react/jsx-runtime";
import { useAppApi as Er, useNotify as Ir } from "@kirocrew/app-sdk";
import { PageHeader as Ar, Card as be, CardTitle as ye, Btn as ce, Input as Ce, Toggle as Cr, Badge as jt, StatCard as Pe, MarkdownRenderer as Pr } from "@kirocrew/app-sdk/ui";
import { useState as ve, useRef as Zr, useMemo as Tr } from "react";
const On = [
  "gluten",
  "crustaceans",
  "eggs",
  "fish",
  "peanuts",
  "soy",
  "milk",
  "tree_nuts",
  "celery",
  "mustard",
  "sesame",
  "sulphites",
  "lupin",
  "molluscs"
], _t = {
  gluten: "Gluten",
  crustaceans: "Crustaceans",
  eggs: "Eggs",
  fish: "Fish",
  peanuts: "Peanuts",
  soy: "Soy",
  milk: "Milk",
  tree_nuts: "Tree nuts",
  celery: "Celery",
  mustard: "Mustard",
  sesame: "Sesame",
  sulphites: "Sulphites",
  lupin: "Lupin",
  molluscs: "Molluscs"
}, Nr = {
  gluten: ["wheat", "flour", "bread", "breadcrumbs", "pasta", "barley", "rye", "spelt", "couscous", "semolina", "bulgur", "pastry", "puff pastry", "gingerbread", "biscuit", "biscuits", "cracker", "crackers", "noodles", "seitan", "malt", "beer", "croutons", "panettone", "tortilla", "stuffing"],
  crustaceans: ["shrimp", "prawn", "prawns", "crab", "lobster", "crayfish", "langoustine"],
  eggs: ["egg", "eggs", "mayonnaise", "meringue", "aioli", "custard", "eggnog"],
  fish: ["fish", "salmon", "tuna", "cod", "anchovy", "anchovies", "sardine", "sardines", "hake", "trout", "fish sauce"],
  peanuts: ["peanut", "peanuts", "peanut butter", "groundnut"],
  soy: ["soy", "soya", "tofu", "tempeh", "edamame", "miso", "soy sauce", "tamari"],
  milk: ["milk", "butter", "cream", "cheese", "yogurt", "yoghurt", "mozzarella", "parmesan", "feta", "ricotta", "mascarpone", "ghee", "whey", "buttermilk", "creme fraiche", "cream cheese", "eggnog"],
  tree_nuts: ["almond", "almonds", "walnut", "walnuts", "hazelnut", "hazelnuts", "cashew", "cashews", "pistachio", "pistachios", "pecan", "pecans", "macadamia", "brazil nut", "chestnut", "chestnuts", "marzipan", "praline", "pine nuts", "pesto", "nougat", "turron"],
  celery: ["celery", "celeriac", "celery salt"],
  mustard: ["mustard", "dijon"],
  sesame: ["sesame", "tahini", "hummus"],
  sulphites: ["wine", "mulled wine", "dried apricots", "vinegar", "cider"],
  lupin: ["lupin", "lupini"],
  molluscs: ["mussel", "mussels", "clam", "clams", "squid", "octopus", "oyster", "oysters", "scallop", "scallops"]
}, jr = {
  gluten: ["oats", "stock", "broth", "gravy", "soy sauce", "chocolate", "sprinkles", "sausage", "sausages", "spice mix"],
  crustaceans: ["seafood mix", "paella mix"],
  eggs: ["fresh pasta", "cake mix", "brioche"],
  fish: ["worcestershire sauce", "caesar dressing"],
  peanuts: ["chocolate", "granola", "trail mix", "satay"],
  soy: ["chocolate", "vegetable oil", "veggie burger", "sausages"],
  milk: ["chocolate", "brioche", "cake mix", "pesto"],
  tree_nuts: ["chocolate", "granola", "trail mix", "muesli", "cookies", "cake mix", "ice cream"],
  celery: ["stock", "broth", "gravy", "spice mix"],
  mustard: ["dressing", "vinaigrette", "spice mix", "curry powder"],
  sesame: ["bread", "crackers", "bagel"],
  sulphites: ["sausages", "dried fruit", "pickles"],
  lupin: ["flour"],
  molluscs: ["seafood mix", "oyster sauce"]
}, Rr = {
  gluten: ["gluten-free", "gluten free"],
  milk: ["dairy-free", "dairy free", "plant-based", "oat milk", "soy milk", "almond milk", "rice milk", "coconut milk", "coconut yogurt", "coconut cream"],
  eggs: ["egg-free", "egg free"],
  tree_nuts: ["nut-free", "nut free"],
  peanuts: ["nut-free", "nut free", "peanut-free"],
  soy: ["soy-free", "soy free"]
}, Dr = ["store-bought", "ready-made", "processed", "sauce", "mix", "seasoning", "topping", "filling", "spread", "snacks"];
function qe(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
}
function Ze(e, t) {
  const n = ` ${qe(e)} `, r = qe(t);
  return r ? n.includes(` ${r} `) : !1;
}
function lt(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, o]) => t.indexOf(+r) === -1).map(([r, o]) => o);
}
function Rt(e, t = "|") {
  return e.map((n) => Zn(n)).join(t);
}
function dt(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
class Fr {
  constructor(t) {
    this._getter = t, this._value = void 0;
  }
  get value() {
    const t = this._getter;
    return t !== void 0 && (this._value = t(), this._getter = void 0), this._value;
  }
}
function wt(e) {
  return new Fr(e);
}
function Mr(e) {
  return e == null;
}
function kt(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Lr(e, t) {
  const n = e / t, r = Math.round(n), o = 4 * Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < o ? 0 : n - r;
}
function se(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function En(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t != null && t.get ? t.get.raw : t == null ? void 0 : t.value;
}
function K(e) {
  return En(e._zod.def) ?? e._zod.def.shape;
}
function In(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      const r = n();
      return se(this, t, r), r;
    },
    enumerable: !0,
    configurable: !0
  });
}
function An(e, t, n) {
  t in e ? se(e, t, n) : e[t] = n;
}
function ie(e, t, n, r) {
  const o = K(t);
  for (const i of n) {
    const s = Object.getOwnPropertyDescriptor(o, i);
    s.enumerable && (s.get ? In(e, i, () => {
      const c = t._zod.def.shape[i];
      return r ? r(c, i) : c;
    }) : An(e, i, r ? r(s.value, i) : s.value));
  }
}
function xr(e, t) {
  for (const n of Reflect.ownKeys(t)) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? In(e, n, () => t[n]) : An(e, n, r.value));
  }
}
function L(...e) {
  const t = {};
  for (const n of e) {
    const r = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, r);
  }
  return Object.defineProperties({}, t);
}
function Br(e) {
  return JSON.stringify(e);
}
function Ur(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const Cn = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Je(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const qr = /* @__PURE__ */ wt(() => {
  var e;
  if (G.jitless || typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) != null && e.includes("Cloudflare")))
    return !1;
  try {
    const t = Function;
    return new t(""), !0;
  } catch {
    return !1;
  }
});
function Ee(e) {
  if (Je(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  const n = t.prototype;
  return !(Je(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function Pn(e) {
  return Ee(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
const Jr = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Ye(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function ee(e, t, n) {
  const r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n != null && n.parent) && (r._zod.parent = e), r;
}
function w(e) {
  const t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if ((t == null ? void 0 : t.message) !== void 0) {
    if ((t == null ? void 0 : t.error) !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function Zn(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Wr(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
const Tn = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Gr = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Hr(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return ie(i, e, Xe(e, t)), ee(e, L(n, { shape: i, checks: [] }));
}
function Xe(e, t) {
  var o;
  const n = K(e), r = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!((o = Object.getOwnPropertyDescriptor(n, i)) != null && o.enumerable))
      throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && r.push(i);
  }
  return r;
}
function Kr(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(Xe(e, t)), s = {};
  return ie(s, e, Reflect.ownKeys(K(e)).filter((c) => !i.has(c))), ee(e, L(n, { shape: s, checks: [] }));
}
function Vr(e, t) {
  if (!Ee(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const o = K(e);
    for (const i of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(o, i) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return ee(e, L(e._zod.def, { shape: Nn(e, t) }));
}
function Nn(e, t) {
  const n = {};
  return ie(n, e, Reflect.ownKeys(K(e))), xr(n, t), n;
}
function Yr(e, t) {
  if (!Ee(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  return ee(e, L(e._zod.def, { shape: Nn(e, t) }));
}
function Xr(e, t) {
  var o, i;
  if (!((o = t == null ? void 0 : t._zod) != null && o.def))
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if ((i = e._zod.def.checks) != null && i.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const n = {};
  ie(n, e, Reflect.ownKeys(K(e))), ie(n, t, Reflect.ownKeys(K(t)));
  const r = L(e._zod.def, {
    shape: n,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  });
  return ee(e, r);
}
function Dt(e, t, n, r = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0)
    throw new Error(`.${r}() cannot be used on object schemas containing refinements`);
  const c = n ? new Set(Xe(t, n)) : void 0, a = {};
  return ie(a, t, Reflect.ownKeys(K(t)), e && ((d, u) => c && !c.has(u) ? d : new e({ type: "optional", innerType: d }))), ee(t, L(t._zod.def, { shape: a, checks: [] }));
}
function Qr(e, t, n) {
  const r = n ? new Set(Xe(t, n)) : void 0, o = {};
  return ie(o, t, Reflect.ownKeys(K(t)), (i, s) => (
    // overwrite with non-optional
    r && !r.has(s) ? i : new e({ type: "nonoptional", innerType: i })
  )), ee(t, L(t._zod.def, { shape: o }));
}
function H(e, t = 0) {
  var n;
  if (e.aborted === !0)
    return !0;
  for (let r = t; r < e.issues.length; r++)
    if (((n = e.issues[r]) == null ? void 0 : n.continue) !== !0)
      return !0;
  return !1;
}
function eo(e, t = 0) {
  var n;
  if (e.aborted === !0)
    return !0;
  for (let r = t; r < e.issues.length; r++)
    if (((n = e.issues[r]) == null ? void 0 : n.continue) === !1)
      return !0;
  return !1;
}
function jn(e, t) {
  return t.map((n) => {
    var r;
    return (r = n).path ?? (r.path = []), n.path.unshift(e), n;
  });
}
function _e(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.message;
}
function Ft(e) {
  const t = [];
  for (const n of e ?? []) {
    const r = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(r.check))
      break;
    const o = r.maximum ?? r.length ?? r.size;
    o >= 0 && t.push([o, n]);
  }
  return t;
}
function ft(e, t, n) {
  var r;
  for (let o = t; o < e.length; o++)
    (r = e[o]).schema ?? (r.schema = n);
}
function pe(e, t, n) {
  var a, d, u, l, f, p, m, b, y, _;
  var r;
  const o = (d = (a = e.inst) == null ? void 0 : a._zod) == null ? void 0 : d.traits;
  o != null && o.has("$ZodType") && (o.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
  const i = e.schema !== e.inst ? (l = (u = e.schema) == null ? void 0 : u._zod.def) == null ? void 0 : l.error : void 0, s = e.message ? e.message : _e((m = (p = (f = e.inst) == null ? void 0 : f._zod.def) == null ? void 0 : p.error) == null ? void 0 : m.call(p, e)) ?? _e(i == null ? void 0 : i(e)) ?? _e((b = t == null ? void 0 : t.error) == null ? void 0 : b.call(t, e)) ?? _e((y = n.customError) == null ? void 0 : y.call(n, e)) ?? _e((_ = n.localeError) == null ? void 0 : _.call(n, e)) ?? "Invalid input", c = {};
  for (const z of Object.keys(e))
    z === "inst" || z === "schema" || z === "continue" || z === "input" || z === "__proto__" || (c[z] = e[z]);
  return c.path ?? (c.path = []), c.message = s, t != null && t.reportInput && (c.input = e.input), c;
}
const to = /[\uD800-\uDBFF]/;
function $t(e) {
  const t = e.length;
  if (!to.test(e))
    return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) === 55296 && (e.charCodeAt(r + 1) & 64512) === 56320 && (n--, r++);
  return n;
}
function zt(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function no(e) {
  const t = typeof e;
  switch (t) {
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "object": {
      if (e === null)
        return "null";
      if (Array.isArray(e))
        return "array";
      const n = e;
      if (n && Object.getPrototypeOf(n) !== Object.prototype && "constructor" in n && n.constructor)
        return n.constructor.name;
    }
  }
  return t;
}
function Ie(...e) {
  const [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
function ro(e, t) {
  for (const n in t) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.get ? Object.defineProperty(e, n, { ...r, enumerable: !1 }) : oo(e, n, r.value);
  }
}
function X(e, t, n, r = !0) {
  return Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: r, value: n }), n;
}
function Rn(e, t, n) {
  return X(e, t, n, !1);
}
function Dn(e, t) {
  for (const n in e) {
    const r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return X(this, n, r(this));
      },
      set(o) {
        X(this, n, o);
      }
    });
  }
  return t;
}
function oo(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : X(this, t, n.bind(this));
    },
    set(r) {
      X(this, t, r);
    }
  });
}
function io(e, t) {
  const n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
let tt, Y = !1;
const so = {
  configurable: !0,
  get() {
    Y = !0;
  }
};
function O(e, t, n) {
  const r = Object.getPrototypeOf(e._zod);
  if (t in r && tt !== e._zod) {
    tt = void 0;
    return;
  }
  tt = e._zod, Object.defineProperty(r, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, so);
      const o = Y;
      Y = !1;
      try {
        const i = n(this);
        return Y ? delete this[t] : Object.defineProperty(this, t, { configurable: !0, writable: !0, value: i }), Y = Y || o, i;
      } catch (i) {
        throw delete this[t], Y = Y || o, i;
      }
    },
    set(o) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: o });
    }
  });
}
function ao(e, t, n, r) {
  const o = io(e, t);
  o && Object.defineProperty(o, t, {
    configurable: !0,
    get() {
      const i = { configurable: !0, writable: !0, enumerable: r, value: void 0 };
      return Object.defineProperty(this, t, i), i.value = n(this), Object.defineProperty(this, t, i), i.value;
    },
    set(i) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, enumerable: r, value: i });
    }
  });
}
const co = "~constantCatch";
function uo(e) {
  const t = () => e;
  return t[co] = !0, t;
}
var Mt;
const nt = { value: void 0, enumerable: !1 };
let Lt = "captureStackTrace" in Error ? Error : null;
function lo(e) {
  const t = Lt;
  if (t) {
    const n = t.stackTraceLimit;
    if (typeof n == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Lt = null, new e();
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = n;
      }
    }
  }
  return new e();
}
function h(e, t, n, r) {
  const o = {};
  function i(f) {
    this.def = f, this.constr = l, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = o;
  const s = n, c = s && /* @__PURE__ */ new WeakSet();
  function a(f, p) {
    if (f._zod) {
      if (f._zod.traits.has(e))
        return;
    } else {
      nt.value = new i(p);
      try {
        Object.defineProperty(f, "_zod", nt);
      } finally {
        nt.value = void 0;
      }
    }
    if (f._zod.traits.add(e), t(f, p), c) {
      const b = Object.getPrototypeOf(f), y = f._zod.constr.prototype;
      let _ = b;
      for (; _ && _ !== y; )
        _ = Object.getPrototypeOf(_);
      const z = _ ?? b;
      c.has(z) || (c.add(z), ro(z, s));
    }
    const m = l.prototype;
    for (const b in m)
      Object.prototype.hasOwnProperty.call(m, b) && (b in f || (f[b] = m[b].bind(f)));
  }
  const d = (r == null ? void 0 : r.Parent) ?? Object;
  class u extends d {
  }
  Object.defineProperty(u, "name", { value: e });
  function l(f) {
    var y;
    const p = r != null && r.Parent ? lo(u) : this;
    a(p, f);
    const m = p._zod.deferred;
    if (m) {
      for (const _ of m)
        _();
      p._zod.deferred = void 0;
    }
    const b = (y = globalThis.__zod_globalConfig) == null ? void 0 : y.postProcessor;
    return b && b(p), p;
  }
  return Object.defineProperty(l, "init", { value: a }), Object.defineProperty(l, Symbol.hasInstance, {
    value: (f) => {
      var p, m;
      return r != null && r.Parent && f instanceof r.Parent ? !0 : (m = (p = f == null ? void 0 : f._zod) == null ? void 0 : p.traits) == null ? void 0 : m.has(e);
    }
  }), Object.defineProperty(l, "name", { value: e }), l;
}
class oe extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class Fn extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
(Mt = globalThis).__zod_globalConfig ?? (Mt.__zod_globalConfig = {});
const G = globalThis.__zod_globalConfig;
function te(e) {
  return e && Object.assign(G, e), G;
}
function fo() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, dt, 2)), e.message;
}
function ho(e) {
  this._zod.message = e;
}
const po = {
  get: fo,
  set: ho,
  enumerable: !0,
  configurable: !0
}, rt = { value: void 0, enumerable: !1 }, xt = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), mo = (e, t) => {
  e.name = "$ZodError", rt.value = t, Object.defineProperty(e, "issues", rt), rt.value = void 0, Object.defineProperty(e, "message", po);
  const n = Object.getPrototypeOf(e);
  xt.has(n) || (xt.add(n), Object.defineProperty(n, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      const r = () => this.message;
      return Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 });
    }
  }));
}, go = h("$ZodError", mo);
function bo(e, t, n) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, { value: n(), writable: !0, enumerable: !0, configurable: !0 }) : e[t] = n()), e[t];
}
function yo(e, t = (n) => n.message) {
  const n = {}, r = [];
  for (const o of e.issues)
    o.path.length > 0 ? bo(n, o.path[0], () => []).push(t(o)) : r.push(t(o));
  return { formErrors: r, fieldErrors: n };
}
function vo(e, t = (n) => n.message) {
  const n = { _errors: [] }, r = (o, i = []) => {
    for (const s of o.issues)
      if (s.code === "invalid_union" && s.errors.length)
        s.errors.map((c) => r({ issues: c }, [...i, ...s.path]));
      else if (s.code === "invalid_key")
        r({ issues: s.issues }, [...i, ...s.path]);
      else if (s.code === "invalid_element")
        r({ issues: s.issues }, [...i, ...s.path]);
      else {
        const c = [...i, ...s.path];
        if (c.length === 0)
          n._errors.push(t(s));
        else {
          let a = n, d = 0;
          for (; d < c.length; ) {
            const u = c[d], l = d === c.length - 1;
            if (u === "_errors") {
              l && a._errors.push(t(s)), d++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(a, u) || Object.defineProperty(a, u, {
              value: { _errors: [] },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            const f = a[u];
            l && f._errors.push(t(s)), a = f, d++;
          }
        }
      }
  };
  return r(e), n;
}
function Qe(e, t) {
  return { callee: (t == null ? void 0 : t.callee) ?? e, Err: t == null ? void 0 : t.Err };
}
const St = (e) => {
  const t = (n, r, o, i) => {
    const s = o ? { ...o, async: !1 } : { async: !1 }, c = n._zod.run({ value: r, issues: [] }, s);
    if (c instanceof Promise)
      throw new oe();
    if (c.issues.length) {
      const a = new ((i == null ? void 0 : i.Err) ?? e)(c.issues.map((d) => pe(d, s, te())));
      throw Cn(a, (i == null ? void 0 : i.callee) ?? t), a;
    }
    return c.value;
  };
  return t;
}, Ot = (e) => {
  const t = async (n, r, o, i) => {
    const s = o ? { ...o, async: !0 } : { async: !0 };
    let c = n._zod.run({ value: r, issues: [] }, s);
    if (c instanceof Promise && (c = await c), c.issues.length) {
      const a = new ((i == null ? void 0 : i.Err) ?? e)(c.issues.map((d) => pe(d, s, te())));
      throw Cn(a, (i == null ? void 0 : i.callee) ?? t), a;
    }
    return c.value;
  };
  return t;
}, Et = (e) => (t, n, r) => {
  const o = r ? { ...r, async: !1 } : { async: !1 }, i = t._zod.run({ value: n, issues: [] }, o);
  if (i instanceof Promise)
    throw new oe();
  return i.issues.length ? Mn(e, i.issues, o) : { success: !0, data: i.value };
};
function Mn(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return r || (r = new e(t.map((o) => pe(o, n, te()))), t = void 0, n = void 0), r;
    },
    set error(o) {
      r = o, t = void 0, n = void 0;
    }
  };
}
const It = (e) => async (t, n, r) => {
  const o = r ? { ...r, async: !0 } : { async: !0 };
  let i = t._zod.run({ value: n, issues: [] }, o);
  return i instanceof Promise && (i = await i), i.issues.length ? Mn(e, i.issues, o) : { success: !0, data: i.value };
}, _o = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), wo = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), ko = ((e, t, n) => {
  const r = e._zod.bag.validator;
  if (r !== void 0) {
    if (r(t) !== _o)
      return !0;
    if (r.definite === !0 && n === void 0)
      return !1;
  }
  return $o(e, t, n);
});
function $o(e, t, n) {
  const r = n ? { ...n, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, o = e._zod.bag.fallbackRun;
  let i;
  if (o ? (r[wo] = !0, i = o({ value: t, issues: [] }, r)) : i = e._zod.run({ value: t, issues: [] }, r), i instanceof Promise)
    throw new oe();
  return i.issues.length === 0;
}
const zo = async (e, t, n) => {
  const r = n ? { ...n, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 };
  let o = e._zod.run({ value: t, issues: [] }, r);
  return o instanceof Promise && (o = await o), o.issues.length === 0;
}, So = (e) => {
  const t = St(e), n = (r, o, i, s) => {
    const c = i ? { ...i, direction: "backward" } : { direction: "backward" };
    return t(r, o, c, Qe(n, s));
  };
  return n;
}, Oo = (e) => {
  const t = St(e), n = (r, o, i, s) => t(r, o, i, Qe(n, s));
  return n;
}, Eo = (e) => {
  const t = Ot(e), n = async (r, o, i, s) => {
    const c = i ? { ...i, direction: "backward" } : { direction: "backward" };
    return await t(r, o, c, Qe(n, s));
  };
  return n;
}, Io = (e) => {
  const t = Ot(e), n = async (r, o, i, s) => await t(r, o, i, Qe(n, s));
  return n;
}, Ao = (e) => (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Et(e)(t, n, o);
}, Co = (e) => (t, n, r) => Et(e)(t, n, r), Po = (e) => async (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return It(e)(t, n, o);
}, Zo = (e) => async (t, n, r) => It(e)(t, n, r), To = /^[cC][0-9a-z]{6,}$/, No = /^[0-9a-z]+$/, jo = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Ro = /^[0-9a-vA-V]{20}$/, Do = /^[A-Za-z0-9]{27}$/, Fo = /^[a-zA-Z0-9_-]{21}$/;
function Mo(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
const Lo = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, xo = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Bt = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Bo = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Uo = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function qo() {
  return new RegExp(Uo, "u");
}
const Jo = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Wo = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Go = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Ho = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ko = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Vo = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Yo = /^https?$/, Xo = /^\+[1-9]\d{6,14}$/, Ln = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Qo(e) {
  return new RegExp(`^${e}$`);
}
const ei = /* @__PURE__ */ Qo(Ln);
function ht(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ti(e) {
  return new RegExp(`^${ht(e)}$`);
}
function ni(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const n = `${ht({ precision: e.precision, seconds: !0 })}(?:${t.join("|")})`, r = e.local ? `${n}|${ht({ precision: e.precision })}` : n;
  return new RegExp(`^${Ln}T(?:${r})$`);
}
const ri = /^[\s\S]{0,}$/, oi = /^-?\d+(?:\.\d+)?$/, ii = /^(?:true|false)$/i, si = /^[^A-Z]*$/, ai = /^[^a-z]*$/, M = /* @__PURE__ */ h("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), At = (e) => {
  const t = e.value;
  return !Mr(t) && t.length !== void 0;
}, We = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, xn = /* @__PURE__ */ h("$ZodCheckLessThan", (e, t) => {
  M.init(e, t);
  const n = We[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
      origin: We[typeof r.value] ?? n,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Bn = /* @__PURE__ */ h("$ZodCheckGreaterThan", (e, t) => {
  M.init(e, t);
  const n = We[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
      origin: We[typeof r.value] ?? n,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), ci = /* @__PURE__ */ h("$ZodCheckMultipleOf", (e, t) => {
  M.init(e, t), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      t.value !== BigInt(0) && n.value % t.value === BigInt(0)
    ) : Lr(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ui = /* @__PURE__ */ h("$ZodCheckNumberFormat", (e, t) => {
  var s;
  M.init(e, t), t.format = t.format || "float64";
  const n = (s = t.format) == null ? void 0 : s.includes("int"), r = n ? "int" : "number", [o, i] = Tn[t.format];
  e._zod.check = (c) => {
    const a = c.value;
    if (n) {
      if (!Number.isInteger(a)) {
        c.issues.push({
          expected: r,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: a,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(a)) {
        a > 0 ? c.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        }) : c.issues.push({
          input: a,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        });
        return;
      }
    }
    a < o && c.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > i && c.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), li = /* @__PURE__ */ h("$ZodCheckMaxLength", (e, t) => {
  var n;
  M.init(e, t), (n = e._zod.def).when ?? (n.when = At), e._zod.check = (r) => {
    const o = r.value, i = o.length;
    if ((typeof o == "string" && i > t.maximum ? $t(o) : i) <= t.maximum)
      return;
    const c = zt(o);
    r.issues.push({
      origin: c,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), di = /* @__PURE__ */ h("$ZodCheckMinLength", (e, t) => {
  var n;
  M.init(e, t), (n = e._zod.def).when ?? (n.when = At), e._zod.check = (r) => {
    const o = r.value, i = o.length;
    if ((typeof o == "string" && i >= t.minimum && i < t.minimum * 2 ? $t(o) : i) >= t.minimum)
      return;
    const c = zt(o);
    r.issues.push({
      origin: c,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), fi = /* @__PURE__ */ h("$ZodCheckLengthEquals", (e, t) => {
  var n;
  M.init(e, t), (n = e._zod.def).when ?? (n.when = At), e._zod.check = (r) => {
    const o = r.value, i = o.length, s = typeof o == "string" && i >= t.length && i <= t.length * 2 ? $t(o) : i;
    if (s === t.length)
      return;
    const c = zt(o), a = s > t.length;
    r.issues.push({
      origin: c,
      ...a ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), et = /* @__PURE__ */ h("$ZodCheckStringFormat", (e, t) => {
  var n, r;
  M.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (o) => {
    t.pattern.lastIndex = 0, !t.pattern.test(o.value) && o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: o.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (r = e._zod).check ?? (r.check = () => {
  });
}), hi = /* @__PURE__ */ h("$ZodCheckRegex", (e, t) => {
  et.init(e, t), e._zod.check = (n) => {
    t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: n.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), pi = /* @__PURE__ */ h("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = si), et.init(e, t);
}), mi = /* @__PURE__ */ h("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = ai), et.init(e, t);
}), gi = /* @__PURE__ */ h("$ZodCheckIncludes", (e, t) => {
  M.init(e, t);
  const n = Ye(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n);
  t.pattern = r, e._zod.check = (o) => {
    o.value.includes(t.includes, t.position) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: o.value,
      inst: e,
      continue: !t.abort
    });
  };
}), bi = /* @__PURE__ */ h("$ZodCheckStartsWith", (e, t) => {
  M.init(e, t);
  const n = new RegExp(`^${Ye(t.prefix)}.*`);
  t.pattern ?? (t.pattern = n), e._zod.check = (r) => {
    r.value.startsWith(t.prefix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), yi = /* @__PURE__ */ h("$ZodCheckEndsWith", (e, t) => {
  M.init(e, t);
  const n = new RegExp(`.*${Ye(t.suffix)}$`);
  t.pattern ?? (t.pattern = n), e._zod.check = (r) => {
    r.value.endsWith(t.suffix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), vi = /* @__PURE__ */ h("$ZodCheckOverwrite", (e, t) => {
  M.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class _i {
  constructor(t = [], n = {}) {
    this.content = [], this.indent = 0, this.args = t, this.closed = n;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(t) {
    this.indent += 1;
    try {
      t(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    const r = t.split(`
`).filter((s) => s), o = Math.min(...r.map((s) => s.length - s.trimStart().length)), i = r.map((s) => s.slice(o)).map((s) => " ".repeat(this.indent * 2) + s);
    for (const s of i)
      this.content.push(s);
  }
  compile() {
    const t = Function, n = (this == null ? void 0 : this.content) ?? [""];
    return new t(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed));
  }
}
const wi = {
  major: 4,
  minor: 6,
  patch: 7
}, Z = /* @__PURE__ */ h("$ZodType", (e, t) => {
  var i;
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = wi;
  const r = e._zod.def.checks, o = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r != null && r.length ? [...r] : [];
  for (const s of o)
    for (const c of s._zod.onattach)
      c(e);
  if (o.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), (i = e._zod.deferred) == null || i.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (a, d, u) => {
      if (a.memo)
        return a;
      let l = H(a), f;
      for (const p of d) {
        if (p._zod.def.when) {
          if (eo(a) || !p._zod.def.when(a))
            continue;
        } else if (l)
          continue;
        const m = a.issues.length, b = p._zod.check(a);
        if (b instanceof Promise && (u == null ? void 0 : u.async) === !1)
          throw new oe();
        if (f || b instanceof Promise)
          f = (f ?? Promise.resolve()).then(async () => {
            await b, a.issues.length !== m && (ft(a.issues, m, e), l || (l = H(a, m)));
          });
        else {
          if (a.issues.length === m)
            continue;
          ft(a.issues, m, e), l || (l = H(a, m));
        }
      }
      return f ? f.then(() => a) : a;
    }, c = (a, d, u) => {
      if (H(a))
        return a.aborted = !0, a;
      const l = s(d, o, u);
      if (l instanceof Promise) {
        if (u.async === !1)
          throw new oe();
        return l.then((f) => e._zod.parse(f, u));
      }
      return e._zod.parse(l, u);
    };
    e._zod.run = (a, d) => {
      if (d.skipChecks)
        return e._zod.parse(a, d);
      if (d.direction === "backward") {
        const l = e._zod.parse({ value: a.value, issues: [] }, { ...d, skipChecks: !0 });
        return l instanceof Promise ? l.then((f) => c(f, a, d)) : c(l, a, d);
      }
      const u = e._zod.parse(a, d);
      if (u instanceof Promise) {
        if (d.async === !1)
          throw new oe();
        return u.then((l) => s(l, o, d));
      }
      return s(u, o, d);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return Rn(this, "~standard", qn(this));
  },
  set "~standard"(e) {
    X(this, "~standard", e);
  }
}), Un = (e, t) => e.issues.length ? { issues: e.issues.map((n) => pe(n, t, te())) } : { value: e.value };
async function ki(e, t) {
  const n = { async: !0 };
  return Un(await e._zod.run({ value: t, issues: [] }, n), n);
}
function qn(e) {
  return {
    validate: (t) => {
      const n = { async: !1 };
      try {
        const r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise))
          return Un(r, n);
      } catch {
      }
      return ki(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
const Ct = /* @__PURE__ */ h("$ZodString", (e, t) => {
  Z.init(e, t), e._zod.pattern = t.pattern ?? ri, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = String(n.value);
      } catch {
      }
    return typeof n.value == "string" || n.issues.push({
      expected: "string",
      code: "invalid_type",
      input: n.value,
      inst: e
    }), n;
  };
}), A = /* @__PURE__ */ h("$ZodStringFormat", (e, t) => {
  et.init(e, t), Ct.init(e, t);
}), $i = /* @__PURE__ */ h("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = xo), A.init(e, t);
}), zi = /* @__PURE__ */ h("$ZodUUID", (e, t) => {
  if (t.version) {
    const r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (r === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = Bt(r));
  } else
    t.pattern ?? (t.pattern = Bt());
  A.init(e, t);
}), Si = /* @__PURE__ */ h("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Bo), A.init(e, t);
}), Jn = 1, Ge = 2;
function Wn(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function Oi(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Wn(e) || Ge : Ei(e, t);
}
function Ei(e, t) {
  var n;
  if (!t.normalize && ((n = t.protocol) == null ? void 0 : n.source) === Yo.source && !/^https?:\/\//i.test(e))
    return Jn;
  try {
    if (typeof URL < "u") {
      const r = URL;
      if (typeof r.parse == "function")
        return r.parse(e) ?? Ge;
    }
    return new URL(e);
  } catch {
    return Ge;
  }
}
const Ii = /[\t\n\r]/g;
function Ut(e) {
  return e.replace(Ii, "");
}
function Ai(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function Ci(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
const Pi = /* @__PURE__ */ h("$ZodURL", (e, t) => {
  A.init(e, t), e._zod.check = (n) => {
    try {
      const r = n.value.trim(), o = Oi(r, t);
      if (o === Jn) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === Ge) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === !0) {
        n.value = Ut(r);
        return;
      }
      t.hostname && !Ai(o, t.hostname) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !Ci(o, t.protocol) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), n.value = t.normalize ? o.href : Ut(r);
      return;
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "url",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), Zi = /* @__PURE__ */ h("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = qo()), A.init(e, t);
}), Ti = /* @__PURE__ */ h("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
    throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Fo : Mo(t.length)), A.init(e, t);
}), Ni = /* @__PURE__ */ h("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = To), A.init(e, t);
}), ji = /* @__PURE__ */ h("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = No), A.init(e, t);
}), Ri = /* @__PURE__ */ h("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = jo), A.init(e, t);
}), Di = /* @__PURE__ */ h("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Ro), A.init(e, t);
}), Fi = /* @__PURE__ */ h("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Do), A.init(e, t);
}), Mi = /* @__PURE__ */ h("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = ni(t)), A.init(e, t);
}), Li = /* @__PURE__ */ h("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = ei), A.init(e, t);
}), xi = /* @__PURE__ */ h("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = ti(t)), A.init(e, t);
}), Bi = /* @__PURE__ */ h("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Lo), A.init(e, t);
}), Ui = /* @__PURE__ */ h("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Jo), A.init(e, t);
}), qi = /^[0-9a-fA-F:.]+$/;
function Gn(e) {
  return qi.test(e) ? Wn(`http://[${e}]`) : !1;
}
const Ji = /* @__PURE__ */ h("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Wo), A.init(e, t), e._zod.check = (n) => {
    Gn(n.value) || n.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Wi = /* @__PURE__ */ h("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Go), A.init(e, t);
});
function Gi(e) {
  const t = e.split("/");
  if (t.length !== 2)
    return !1;
  const [n, r] = t;
  if (!r)
    return !1;
  const o = Number(r);
  return `${o}` !== r || o < 0 || o > 128 ? !1 : Gn(n);
}
const Hi = /* @__PURE__ */ h("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Ho), A.init(e, t), e._zod.check = (n) => {
    Gi(n.value) || n.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function Hn(e) {
  if (e === "")
    return !0;
  if (/\s/.test(e) || e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const Kn = /^[0-9a-zA-Z+/]*={0,2}$/, Ki = /* @__PURE__ */ h("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Kn), A.init(e, t), e._zod.check = (n) => {
    Hn(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Pt = /^[A-Za-z0-9_-]*$/;
function Vi(e) {
  if (!Pt.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return Hn(n);
}
const Yi = /* @__PURE__ */ h("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Pt), A.init(e, t), e._zod.check = (n) => {
    Vi(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Xi = /* @__PURE__ */ h("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Xo), A.init(e, t);
});
function Qi(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3)
      return !1;
    const [r] = n;
    if (!r)
      return !1;
    const o = JSON.parse(atob(r));
    return !("typ" in o && (o == null ? void 0 : o.typ) !== "JWT" || !o.alg || t && (!("alg" in o) || o.alg !== t));
  } catch {
    return !1;
  }
}
const es = /* @__PURE__ */ h("$ZodJWT", (e, t) => {
  A.init(e, t), e._zod.check = (n) => {
    Qi(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Vn = /* @__PURE__ */ h("$ZodNumber", (e, t) => {
  Z.init(e, t), e._zod.pattern = oi, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    const o = n.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
      return n;
    const i = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : String(o) : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...i ? { received: i } : {}
    }), n;
  };
}), ts = /* @__PURE__ */ h("$ZodNumberFormat", (e, t) => {
  ui.init(e, t), Vn.init(e, t);
}), ns = /* @__PURE__ */ h("$ZodBoolean", (e, t) => {
  Z.init(e, t), e._zod.pattern = ii, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = !!n.value;
      } catch {
      }
    const o = n.value;
    return typeof o == "boolean" || n.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: o,
      inst: e
    }), n;
  };
}), rs = /* @__PURE__ */ h("$ZodUnknown", (e, t) => {
  Z.init(e, t), e._zod.parse = (n) => n;
}), os = /* @__PURE__ */ h("$ZodNever", (e, t) => {
  Z.init(e, t), e._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function is(e, t) {
  const n = Ft(e._zod.def.checks);
  if (!n.length)
    return;
  const r = Math.min(...n.map((i) => i[0])), o = e._zod.parse;
  e._zod.parse = (i, s) => {
    const c = t(i.value);
    if (c > r && !(s != null && s.skipChecks) && (s == null ? void 0 : s.direction) !== "backward") {
      for (const [a, d] of Ft(e._zod.def.checks))
        if (c > a && d._zod.def.when(i)) {
          const u = i.issues.length;
          return d._zod.check(i), i.issues[u].continue = !1, ft(i.issues, u, e), i;
        }
    }
    return o(i, s);
  };
}
const ss = (e) => Array.isArray(e) ? e.length : -1;
function qt(e, t, n) {
  e.issues.length && t.issues.push(...jn(n, e.issues)), t.value[n] = e.value;
}
const as = /* @__PURE__ */ h("$ZodArray", (e, t) => {
  Z.init(e, t);
  const n = G.memoizer;
  n == null || n.attach(e), e._zod.parse = (r, o) => {
    const i = r.value;
    if (!Array.isArray(i))
      return r.issues.push({
        expected: "array",
        code: "invalid_type",
        input: i,
        inst: e
      }), r;
    r.value = n ? n.alloc(e, r, Array(i.length), o) : Array(i.length);
    const s = [], c = o == null ? void 0 : o.abortEarly;
    for (let a = 0; a < i.length; a++) {
      const d = i[a], u = t.element._zod.run({
        value: d,
        issues: []
      }, o);
      if (u instanceof Promise)
        s.push(u.then((l) => qt(l, r, a)));
      else if (qt(u, r, a), c && u.issues.length !== 0 && H(u))
        break;
    }
    return s.length ? Promise.all(s).then(() => r) : r;
  }, is(e, ss);
});
function He(e, t, n, r, o, i) {
  const s = n in r, c = i === "optional";
  if (!(!s && c && o === "optional")) {
    if (e.issues.length) {
      if (o !== void 0 && c && !s)
        return;
      t.issues.push(...jn(n, e.issues));
    }
    if (!s && o === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [n]
      });
      return;
    }
    e.value === void 0 ? (s || o === "defaulted" && !c) && (t.value[n] = void 0) : t.value[n] = e.value;
  }
}
const cs = [];
function Yn(e) {
  var s, c, a, d;
  const t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : cs, o = r.length ? [...t, ...r] : t;
  for (const u of o)
    if (!((d = (a = (c = (s = e.shape) == null ? void 0 : s[u]) == null ? void 0 : c._zod) == null ? void 0 : a.traits) != null && d.has("$ZodType")))
      throw new Error(`Invalid element at key "${String(u)}": expected a Zod schema`);
  const i = Wr(e.shape);
  return {
    ...e,
    allKeys: o,
    symbolKeys: r,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(i)
  };
}
function Xn(e, t, n, r, o, i, s) {
  const c = [], a = o.keySet, d = o.catchall._zod, u = d.def.type, l = d.optin, f = d.optout;
  let p = 0;
  for (const m in t) {
    if (s && n.issues.length !== p) {
      if (H(n, p))
        break;
      p = n.issues.length;
    }
    if (a.has(m))
      continue;
    if (m === "__proto__") {
      u === "never" && c.push(m);
      continue;
    }
    if (u === "never") {
      c.push(m);
      continue;
    }
    const b = d.run({ value: t[m], issues: [] }, r);
    b instanceof Promise ? e.push(b.then((y) => He(y, n, m, t, l, f))) : He(b, n, m, t, l, f);
  }
  return c.length && n.issues.push({
    code: "unrecognized_keys",
    keys: c,
    input: t,
    inst: i,
    // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
    continue: !0
  }), e.length ? Promise.all(e).then(() => n) : n;
}
const us = /* @__PURE__ */ h("$ZodObject", (e, t) => {
  Z.init(e, t);
  const n = Object.getOwnPropertyDescriptor(t, "shape"), r = n != null && n.get ? n.get.raw : t.shape ?? {};
  if (r) {
    const d = () => {
      const u = { ...r };
      return Object.defineProperty(t, "shape", { value: u }), d.raw = u, u;
    };
    d.raw = r, Object.defineProperty(t, "shape", { get: d });
  }
  const o = wt(() => Yn(t));
  O(e, "propValues", (d) => {
    const u = d.def.shape, l = {};
    for (const f in u) {
      const p = u[f]._zod;
      if (p.values) {
        Object.prototype.hasOwnProperty.call(l, f) || se(l, f, /* @__PURE__ */ new Set());
        for (const m of p.values)
          l[f].add(m);
        p.optin !== void 0 && l[f].add(void 0);
      }
    }
    return l;
  });
  const i = Je, s = t.catchall;
  let c;
  const a = G.memoizer;
  a == null || a.attach(e), e._zod.parse = (d, u) => {
    c ?? (c = o.value);
    const l = d.value;
    if (!i(l))
      return d.issues.push({
        expected: "object",
        code: "invalid_type",
        input: l,
        inst: e
      }), d;
    d.value = a ? a.alloc(e, d, {}, u) : {};
    const f = [], p = c.shape, m = u == null ? void 0 : u.abortEarly;
    let b = d.issues.length;
    for (const y of c.allKeys) {
      if (m && d.issues.length !== b) {
        if (H(d, b))
          break;
        b = d.issues.length;
      }
      if (y === "__proto__")
        continue;
      const _ = p[y], z = _._zod.optin, g = _._zod.optout, S = _._zod.run({ value: l[y], issues: [] }, u);
      S instanceof Promise ? f.push(S.then((N) => He(N, d, y, l, z, g))) : He(S, d, y, l, z, g);
    }
    return s ? Xn(f, l, d, u, o.value, e, m === !0) : f.length ? Promise.all(f).then(() => d) : d;
  };
}), ls = /* @__PURE__ */ h("$ZodObjectJIT", (e, t) => {
  us.init(e, t);
  const n = e._zod.parse, r = wt(() => Yn(t)), o = G.memoizer, i = (p) => {
    var N, ne;
    const m = r.value, b = m.symbolKeys, y = new _i(["payload", "ctx"], { shape: p, inst: e, memo: o, syms: b }), _ = (I) => `shape[${I}]._zod.run({ value: input[${I}], issues: [] }, ctx)`, z = (I, E) => `
          let ${I}_ab = false;
          for (let i = 0; i < ${I}.issues.length; i++) {
            const iss = ${I}.issues[i];
            iss.path = iss.path ? [${E}, ...iss.path] : [${E}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${I}_ab = true;
          }
          if (${I}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    y.write("const input = payload.value;");
    const g = /* @__PURE__ */ Object.create(null);
    let S = 0;
    for (const I of m.allKeys)
      g[I] = `key_${S++}`;
    y.write(o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const I of m.allKeys) {
      if (I === "__proto__")
        continue;
      const E = g[I], x = typeof I == "symbol" ? `syms[${b.indexOf(I)}]` : Br(I), ae = `${x} in input`, V = p[I], v = (N = V == null ? void 0 : V._zod) == null ? void 0 : N.optin, R = v !== void 0, P = ((ne = V == null ? void 0 : V._zod) == null ? void 0 : ne.optout) === "optional";
      if (y.write(`const ${E} = ${_(x)};`), R && P) {
        const re = v === "optional" ? `${E}_present` : `${E}.value !== undefined || ${E}_present`;
        y.write(`
        const ${E}_present = ${ae};
        if (!${E}.issues.length || ${E}_present) {
          if (${E}.issues.length) {${z(E, x)}
          }

          if (${re}) {
            newResult[${x}] = ${E}.value;
          }
        }

      `);
      } else R ? (y.write(`
        if (${E}.issues.length) {${z(E, x)}
        }
      `), v === "defaulted" ? y.write(`newResult[${x}] = ${E}.value;`) : y.write(`
        if (${E}.value !== undefined || ${ae}) {
          newResult[${x}] = ${E}.value;
        }
      `)) : y.write(`
        const ${E}_present = ${ae};
        if (${E}.issues.length) {${z(E, x)}
        }
        if (!${E}_present && !${E}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${x}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${E}_present) {
          newResult[${x}] = ${E}.value;
        }

      `);
    }
    return y.write("payload.value = newResult;"), y.write("return payload;"), y.compile();
  };
  let s;
  const c = Je, a = !G.jitless, u = a && qr.value, l = t.catchall;
  let f;
  e._zod.parse = (p, m) => {
    f ?? (f = r.value);
    const b = p.value;
    return c(b) ? a && u && (m == null ? void 0 : m.async) === !1 && m.jitless !== !0 ? (s || (s = i(t.shape)), p = s(p, m), l ? Xn([], b, p, m, f, e, (m == null ? void 0 : m.abortEarly) === !0) : p) : n(p, m) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: b,
      inst: e
    }), p);
  };
});
function Jt(e, t, n, r) {
  for (const i of e)
    if (i.issues.length === 0)
      return t.value = i.value, t;
  const o = e.filter((i) => !H(i));
  return o.length === 1 ? (t.value = o[0].value, o[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((i) => i.issues.map((s) => pe(s, r, te())))
  }), t);
}
const ds = /* @__PURE__ */ h("$ZodUnion", (e, t) => {
  Z.init(e, t), O(e, "optin", (r) => r.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : r.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0), O(e, "optout", (r) => r.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), O(e, "values", (r) => {
    if (r.def.options.every((o) => o._zod.values))
      return new Set(r.def.options.flatMap((o) => Array.from(o._zod.values)));
  }), O(e, "pattern", (r) => {
    if (r.def.options.every((o) => o._zod.pattern)) {
      const o = r.def.options.map((i) => i._zod.pattern);
      return new RegExp(`^(${o.map((i) => kt(i.source)).join("|")})$`);
    }
  });
  const n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, o) => {
    if (n)
      return n(r, o);
    let i = !1;
    const s = [];
    for (const c of t.options) {
      const a = c._zod.run({
        value: r.value,
        issues: []
      }, o);
      if (a instanceof Promise)
        s.push(a), i = !0;
      else {
        if (a.issues.length === 0)
          return a;
        s.push(a);
      }
    }
    return i ? Promise.all(s).then((c) => Jt(c, r, e, o)) : Jt(s, r, e, o);
  };
}), fs = /* @__PURE__ */ h("$ZodIntersection", (e, t) => {
  Z.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value, i = t.left._zod.run({ value: o, issues: [] }, r), s = t.right._zod.run({ value: o, issues: [] }, r);
    return i instanceof Promise || s instanceof Promise ? Promise.all([i, s]).then(([a, d]) => Wt(n, a, d)) : Wt(n, i, s);
  };
});
function pt(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (Ee(e) && Ee(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter((i) => n.indexOf(i) !== -1), o = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(o, "__proto__") && delete o.__proto__;
    for (const i of r) {
      if (i === "__proto__")
        continue;
      const s = pt(e[i], t[i]);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [i, ...s.mergeErrorPath]
        };
      o[i] = s.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < e.length; r++) {
      const o = e[r], i = t[r], s = pt(o, i);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...s.mergeErrorPath]
        };
      n.push(s.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Wt(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  let o;
  const i = /* @__PURE__ */ new Map(), s = (d, u) => {
    var f, p;
    let l;
    if (d.code === "unrecognized_keys" && !((f = d.path) != null && f.length))
      o ?? (o = d), l = d.keys;
    else if (d.code === "invalid_key" && d.origin === "record" && ((p = d.path) == null ? void 0 : p.length) === 1) {
      const m = String(d.path[0]);
      i.has(m) || i.set(m, d), l = [m];
    } else
      return !1;
    for (const m of l)
      r.has(m) || r.set(m, {}), r.get(m)[u] = !0;
    return !0;
  };
  for (const d of t.issues)
    s(d, "l") || e.issues.push(d);
  for (const d of n.issues)
    s(d, "r") || e.issues.push(d);
  const c = [...r].filter(([, d]) => d.l && d.r).map(([d]) => d);
  if (c.length) {
    const d = o ? c.filter((u) => o.keys.includes(u)) : [];
    d.length && e.issues.push({ ...o, keys: d });
    for (const u of c)
      !d.includes(u) && i.has(u) && e.issues.push(i.get(u));
  }
  const a = pt(t.value, n.value);
  if (!a.valid) {
    if (H(e))
      return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(a.mergeErrorPath)}`);
  }
  return e.value = a.data, e;
}
const hs = /* @__PURE__ */ h("$ZodEnum", (e, t) => {
  Z.init(e, t);
  const n = lt(t.entries), r = new Set(n);
  e._zod.values = r, O(e, "pattern", (o) => {
    const i = lt(o.def.entries).filter((s) => Jr.has(typeof s));
    return new RegExp(i.length ? `^(${i.map((s) => Ye(s.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (o, i) => {
    const s = o.value;
    return r.has(s) || o.issues.push({
      code: "invalid_value",
      values: n,
      input: s,
      inst: e
    }), o;
  };
}), ps = /* @__PURE__ */ h("$ZodTransform", (e, t) => {
  var n;
  Z.init(e, t), e._zod.optin = "optional", (n = G.memoizer) == null || n.guard(e), e._zod.parse = (r, o) => {
    if (o.direction === "backward")
      throw new Fn(e.constructor.name);
    const i = t.transform(r.value, r);
    if (o.async)
      return (i instanceof Promise ? i : Promise.resolve(i)).then((c) => (r.value = c, r));
    if (i instanceof Promise)
      throw new oe();
    return r.value = i, r;
  };
});
function Gt(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
const Qn = /* @__PURE__ */ h("$ZodOptional", (e, t) => {
  Z.init(e, t), O(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", O(e, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? /* @__PURE__ */ new Set([...r, void 0]) : void 0;
  }), O(e, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${kt(r.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => {
    if (n.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted")
        return n;
      const o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
      return o instanceof Promise ? o.then((i) => Gt(n, i)) : Gt(n, o);
    }
    return t.innerType._zod.run(n, r);
  };
}), ms = /* @__PURE__ */ h("$ZodExactOptional", (e, t) => {
  Qn.init(e, t), O(e, "values", (n) => n.def.innerType._zod.values), O(e, "pattern", (n) => n.def.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r);
}), gs = /* @__PURE__ */ h("$ZodNullable", (e, t) => {
  Z.init(e, t), O(e, "optin", (n) => n.def.innerType._zod.optin), O(e, "optout", (n) => n.def.innerType._zod.optout), O(e, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${kt(r.source)}|null)$`) : void 0;
  }), O(e, "values", (n) => n.def.innerType._zod.values ? /* @__PURE__ */ new Set([...n.def.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), bs = /* @__PURE__ */ h("$ZodDefault", (e, t) => {
  Z.init(e, t), e._zod.optin = "defaulted", O(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => Ht(i, t)) : Ht(o, t);
  };
});
function Ht(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const ys = /* @__PURE__ */ h("$ZodPrefault", (e, t) => {
  Z.init(e, t), e._zod.optin = "defaulted", O(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), vs = /* @__PURE__ */ h("$ZodNonOptional", (e, t) => {
  Z.init(e, t), O(e, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? new Set([...r].filter((o) => o !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => Kt(i, e)) : Kt(o, e);
  };
});
function Kt(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Vt(e, t, n, r) {
  return t.issues.length ? (e.value = n.catchValue({
    ...t,
    value: e.value,
    error: {
      issues: t.issues.map((o) => pe(o, r, te()))
    },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
const _s = /* @__PURE__ */ h("$ZodCatch", (e, t) => {
  Z.init(e, t), O(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), O(e, "optout", (n) => n.def.innerType._zod.optout), O(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
    return o instanceof Promise ? o.then((i) => Vt(n, i, t, r)) : Vt(n, o, t, r);
  };
}), ws = /* @__PURE__ */ h("$ZodPipe", (e, t) => {
  Z.init(e, t), O(e, "values", (n) => n.def.in._zod.values), O(e, "optin", (n) => n.def.in._zod.optin), O(e, "optout", (n) => n.def.out._zod.optout), O(e, "propValues", (n) => n.def.in._zod.propValues), e._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      const i = t.out._zod.run(n, r);
      return i instanceof Promise ? i.then((s) => Te(s, t.in, r)) : Te(i, t.in, r);
    }
    const o = t.in._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => Te(i, t.out, r)) : Te(o, t.out, r);
  };
});
function Te(e, t, n) {
  return e.issues.some((r) => r.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues }, n);
}
const ks = /* @__PURE__ */ h("$ZodReadonly", (e, t) => {
  Z.init(e, t), O(e, "propValues", (n) => n.def.innerType._zod.propValues), O(e, "values", (n) => n.def.innerType._zod.values), O(e, "optin", (n) => {
    var r, o;
    return (o = (r = n.def.innerType) == null ? void 0 : r._zod) == null ? void 0 : o.optin;
  }), O(e, "optout", (n) => {
    var r, o;
    return (o = (r = n.def.innerType) == null ? void 0 : r._zod) == null ? void 0 : o.optout;
  }), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then(Yt) : Yt(o);
  };
});
function Yt(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
const $s = /* @__PURE__ */ h("$ZodCustom", (e, t) => {
  M.init(e, t), Z.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    const r = n.value, o = t.fn(r);
    if (o instanceof Promise)
      return o.then((i) => Xt(i, n, r, e));
    Xt(o, n, r, e);
  };
});
function Xt(e, t, n, r) {
  if (!e) {
    const o = {
      code: "custom",
      input: n,
      inst: r,
      // incorporates params.error into issue reporting
      path: [...r._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !r._zod.def.abort
      // params: inst._zod.def.params,
    };
    r._zod.def.params && (o.params = r._zod.def.params), t.issues.push(Ie(o));
  }
}
class zs extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}
const mt = "~memo", Qt = [];
function er(e) {
  return e !== null && typeof e == "object";
}
function ot(e) {
  return e.map((t) => t.path ? { ...t, path: t.path.slice() } : { ...t });
}
const tr = /* @__PURE__ */ new WeakMap(), we = 0, Le = 1, ze = 2;
function xe(e, t, n) {
  const r = tr.get(e);
  if (r !== void 0)
    return r ? ze : we;
  if (t.has(e))
    return ze;
  t.add(e);
  let o = we;
  const i = (u) => {
    if (o !== ze && (u != null && u._zod)) {
      const l = xe(u, t);
      l > o && (o = l);
    }
  }, s = (u, l) => {
    var p;
    let f = we;
    for (const m of Reflect.ownKeys(u)) {
      const b = Object.getOwnPropertyDescriptor(u, m);
      if (!b.enumerable)
        continue;
      const y = b.get ? Le : (p = b.value) != null && p._zod ? xe(b.value, t) : we;
      y > f && (f = y);
    }
    return f;
  }, c = (u) => {
    u > o && (o = u);
  }, a = e._zod.def;
  switch (a.type) {
    case "object": {
      const u = En(a);
      c(u ? s(u) : Le), i(a.catchall);
      break;
    }
    case "array":
      i(a.element);
      break;
    case "tuple":
      for (const u of a.items)
        i(u);
      i(a.rest);
      break;
    case "record":
    case "map":
      i(a.keyType), i(a.valueType);
      break;
    case "set":
      i(a.valueType);
      break;
    case "union":
      for (const u of a.options)
        i(u);
      break;
    case "intersection":
      i(a.left), i(a.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      i(a.innerType);
      break;
    case "pipe":
      i(a.in), i(a.out);
      break;
    case "function":
      i(a.input), i(a.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      const u = a._cachedInner ?? void 0;
      c(u ? xe(u, t) : Le);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (const u in a) {
        const l = Object.getOwnPropertyDescriptor(a, u);
        if (!l || l.get)
          continue;
        const f = l.value;
        if (!(!f || typeof f != "object")) {
          if (f._zod)
            i(f);
          else if (Array.isArray(f))
            for (const p of f)
              i(p);
        }
      }
  }
  return t.delete(e), Ss(e, o);
}
function Ss(e, t) {
  return t !== Le && tr.set(e, t === ze), t;
}
function Os(e, t) {
  let n = e.buckets.get(t);
  return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
let Ne;
const je = [], Es = {
  alloc(e, t, n) {
    const r = Ne;
    if (!r)
      return n;
    Ne = void 0;
    const o = { value: n, issues: null };
    return r.set(t.value, o), je.push(o), n;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const n = e._zod.parse, r = (o, i) => {
        if (i.direction !== "backward" && As(i, o.value))
          throw new zs();
        return n(o, i);
      };
      e._zod.parse = r, e._zod.run === n && (e._zod.run = r);
    });
  },
  attach(e) {
    var t;
    let n, r = !1, o, i;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const s = e._zod.parse, c = (a, d) => {
        if (n === void 0) {
          const _ = xe(e, /* @__PURE__ */ new Set());
          if (_ === we)
            return e._zod.parse = s, e._zod.run === c && (e._zod.run = s), s(a, d);
          _ === ze || r ? n = !0 : r = !0;
        }
        const u = a.value;
        if (!er(u))
          return s(a, d);
        let l = d[mt];
        l || (l = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, d[mt] = l);
        let f;
        o === d ? f = i : (f = Os(l, e), o = d, i = f);
        const p = f.get(u);
        if (p)
          return a.value = p.value, p.issues ? p.issues.length && a.issues.push(...ot(p.issues)) : (a.memo = !0, l.backEdges ?? (l.backEdges = /* @__PURE__ */ new WeakSet()), l.backEdges.add(p.value)), a;
        Ne = f;
        const m = je.length, b = s(a, d);
        Ne = void 0;
        const y = je.length > m ? je.pop() : void 0;
        return b instanceof Promise ? b.then((_) => (y && (y.issues = _.issues.length ? ot(_.issues) : Qt), _)) : (y && (y.issues = b.issues.length ? ot(b.issues) : Qt), b);
      };
      e._zod.parse = c, e._zod.run === s && (e._zod.run = c);
    });
  }
};
function Is() {
  return Es;
}
function As(e, t) {
  var r;
  const n = (r = e[mt]) == null ? void 0 : r.backEdges;
  return n !== void 0 && er(t) && n.has(t);
}
const Cs = () => {
  const e = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function t(i) {
    return e[i] ?? null;
  }
  const n = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, r = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function o(i, s) {
    return i === "number" && typeof s == "number" && !Number.isFinite(s) ? String(s) : r[i] ?? i;
  }
  return (i) => {
    switch (i.code) {
      case "invalid_type": {
        const s = o(i.expected), c = no(i.input), a = o(c, i.input);
        return `Invalid input: expected ${s}, received ${a}`;
      }
      case "invalid_value":
        return i.values.length === 1 ? `Invalid input: expected ${Zn(i.values[0])}` : `Invalid option: expected one of ${Rt(i.values, "|")}`;
      case "too_big": {
        const s = i.exact ? "exactly " : i.inclusive ? "<=" : "<", c = t(i.origin);
        return c ? `Too big: expected ${i.origin ?? "value"} to have ${s}${i.maximum.toString()} ${c.unit ?? "elements"}` : `Too big: expected ${i.origin ?? "value"} to be ${s}${i.maximum.toString()}`;
      }
      case "too_small": {
        const s = i.exact ? "exactly " : i.inclusive ? ">=" : ">", c = t(i.origin);
        return c ? `Too small: expected ${i.origin} to have ${s}${i.minimum.toString()} ${c.unit}` : `Too small: expected ${i.origin} to be ${s}${i.minimum.toString()}`;
      }
      case "invalid_format": {
        const s = i;
        return s.format === "starts_with" ? `Invalid string: must start with "${s.prefix}"` : s.format === "ends_with" ? `Invalid string: must end with "${s.suffix}"` : s.format === "includes" ? `Invalid string: must include "${s.includes}"` : s.format === "regex" ? `Invalid string: must match pattern ${s.pattern}` : `Invalid ${n[s.format] ?? i.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${i.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${i.keys.length > 1 ? "s" : ""}: ${Rt(i.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${i.origin}`;
      case "invalid_union":
        return i.options && Array.isArray(i.options) && i.options.length > 0 ? `Invalid discriminator value. Expected ${i.options.map((c) => `'${c}'`).join(" | ")}` : i.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${i.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function Ps() {
  return {
    localeError: Cs()
  };
}
var en;
class Zs {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...n) {
    const r = n[0];
    return this._map.set(t, r), r && typeof r == "object" && "id" in r && this._idmap.set(r.id, t), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const n = this._map.get(t);
    return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(t), this;
  }
  get(t) {
    const n = t._zod.parent;
    if (n) {
      const r = { ...this.get(n) ?? {} };
      delete r.id;
      const o = { ...r, ...this._map.get(t) };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function Ts() {
  return new Zs();
}
(en = globalThis).__zod_globalRegistry ?? (en.__zod_globalRegistry = Ts());
const ke = globalThis.__zod_globalRegistry;
function nr(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function Ns(e, t) {
  return new e(nr({ type: "string", ...w(t) }));
}
// @__NO_SIDE_EFFECTS__
function js(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Rs(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ds(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fs(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ms(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ls(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xs(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Bs(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Us(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qs(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Js(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ws(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gs(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hs(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ks(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vs(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ys(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xs(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qs(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ea(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ta(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function na(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ra(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function oa(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ia(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sa(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function aa(e, t) {
  return new e(nr({ type: "number", checks: [], ...w(t) }));
}
// @__NO_SIDE_EFFECTS__
function ca(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ua(e, t) {
  return new e({
    type: "boolean",
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function la(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function da(e, t) {
  return new e({
    type: "never",
    ...w(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tn(e, t) {
  return new xn({
    check: "less_than",
    ...w(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function it(e, t) {
  return new xn({
    check: "less_than",
    ...w(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function nn(e, t) {
  return new Bn({
    check: "greater_than",
    ...w(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function st(e, t) {
  return new Bn({
    check: "greater_than",
    ...w(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function rn(e, t) {
  return new ci({
    check: "multiple_of",
    ...w(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function rr(e, t) {
  return new li({
    check: "max_length",
    ...w(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ke(e, t) {
  return new di({
    check: "min_length",
    ...w(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function or(e, t) {
  return new fi({
    check: "length_equals",
    ...w(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function fa(e, t) {
  return new hi({
    check: "string_format",
    format: "regex",
    ...w(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function ha(e) {
  return new pi({
    check: "string_format",
    format: "lowercase",
    ...w(e)
  });
}
// @__NO_SIDE_EFFECTS__
function pa(e) {
  return new mi({
    check: "string_format",
    format: "uppercase",
    ...w(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ma(e, t) {
  return new gi({
    check: "string_format",
    format: "includes",
    ...w(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function ga(e, t) {
  return new bi({
    check: "string_format",
    format: "starts_with",
    ...w(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ba(e, t) {
  return new yi({
    check: "string_format",
    format: "ends_with",
    ...w(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function me(e) {
  return new vi({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function ya(e) {
  return /* @__PURE__ */ me((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function va() {
  return /* @__PURE__ */ me((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function _a() {
  return /* @__PURE__ */ me((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function wa() {
  return /* @__PURE__ */ me((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ka() {
  return /* @__PURE__ */ me((e) => Ur(e));
}
// @__NO_SIDE_EFFECTS__
function $a(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...w(n)
  });
}
// @__NO_SIDE_EFFECTS__
function za(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...w(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Sa(e, t) {
  const n = /* @__PURE__ */ Oa((r) => (r.addIssue = (o) => {
    if (typeof o == "string")
      r.issues.push(Ie(o, r.value, n._zod.def));
    else {
      const i = o;
      i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), "input" in i || (i.input = r.value), i.inst ?? (i.inst = n), i.continue ?? (i.continue = !n._zod.def.abort), r.issues.push(Ie(i));
    }
  }, e(r.value, r)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function Oa(e, t) {
  const n = new M({
    check: "custom",
    ...w(t)
  });
  return n._zod.check = e, n;
}
function Se(e, ...t) {
  for (const n of t)
    for (const r of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, r) && se(e, r, n[r]);
  return e;
}
function ir(e) {
  let t = (e == null ? void 0 : e.target) ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: (e == null ? void 0 : e.metadata) ?? ke,
    target: t,
    unrepresentable: (e == null ? void 0 : e.unrepresentable) ?? "throw",
    override: (e == null ? void 0 : e.override) ?? (() => {
    }),
    io: (e == null ? void 0 : e.io) ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: (e == null ? void 0 : e.cycles) ?? "ref",
    reused: (e == null ? void 0 : e.reused) ?? "inline",
    intersections: [],
    deferred: [],
    external: (e == null ? void 0 : e.external) ?? void 0
  };
}
function ge(e, t, n, r, o) {
  const i = typeof t.unrepresentable == "function" ? t.unrepresentable({ zodSchema: e, path: r.path, message: o }) : t.unrepresentable;
  if (i === "any")
    return !1;
  if (i === void 0 || i === "throw")
    throw new Error(o);
  return Object.assign(n, i), !0;
}
function j(e, t, n = { path: [], schemaPath: [] }) {
  var u, l;
  var r;
  const o = e._zod.def, i = t.seen.get(e);
  if (i)
    return i.count++, n.schemaPath.includes(e) && (i.cycle = n.path), i.schema;
  const s = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, s), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  const c = (l = (u = e._zod).toJSONSchema) == null ? void 0 : l.call(u);
  if (c)
    s.schema = c;
  else {
    const f = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema)
      e._zod.processJSONSchema(t, s.schema, f);
    else {
      const m = s.schema, b = t.processors[o.type];
      if (!b)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);
      b(e, t, m, f);
    }
    const p = e._zod.parent;
    p && (s.ref || (s.ref = p), j(p, t, f), t.seen.get(p).isParent = !0);
  }
  const a = t.metadataRegistry.get(e);
  return a && Se(s.schema, a), t.io === "input" && D(e) && (delete s.schema.examples, delete s.schema.default), t.io === "input" && "_prefault" in s.schema && ((r = s.schema).default ?? (r.default = s.schema._prefault)), delete s.schema._prefault, t.seen.get(e).schema;
}
function on(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function sr(e, t) {
  var s, c, a, d;
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external)
    return;
  const r = /* @__PURE__ */ new Map();
  for (const u of e.seen.entries()) {
    const l = (s = e.metadataRegistry.get(u[0])) == null ? void 0 : s.id;
    if (l) {
      const f = r.get(l);
      if (f && f !== u[0])
        throw new Error(`Duplicate schema id "${l}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      r.set(l, u[0]);
    }
  }
  const o = (u) => {
    var b;
    const l = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const y = (b = e.external.registry.get(u[0])) == null ? void 0 : b.id, _ = e.external.uri ?? ((g) => g);
      if (y)
        return { ref: _(y) };
      const z = u[1].defId ?? u[1].schema.id ?? `schema${e.counter++}`;
      return u[1].defId = z, { defId: z, ref: `${_("__shared")}#/${l}/${on(z)}` };
    }
    const f = "#", p = `${f}/${l}/`;
    if (u[1] === n && !u[1].schema.id)
      return { ref: f };
    const m = u[1].schema.id ?? `__schema${e.counter++}`;
    return { defId: m, ref: p + on(m) };
  }, i = (u) => {
    if (u[1].schema.$ref)
      return;
    const l = u[1], { ref: f, defId: p } = o(u);
    l.def = { ...l.schema }, p && (l.defId = p);
    const m = l.schema;
    for (const b in m)
      delete m[b];
    m.$ref = f;
  };
  if (e.cycles === "throw")
    for (const u of e.seen.entries()) {
      const l = u[1];
      if (l.cycle)
        throw new Error(`Cycle detected: #/${(c = l.cycle) == null ? void 0 : c.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const u of e.seen.entries()) {
    const l = u[1];
    if (t === u[0]) {
      i(u);
      continue;
    }
    if (e.external) {
      const p = (a = e.external.registry.get(u[0])) == null ? void 0 : a.id;
      if (t !== u[0] && p) {
        i(u);
        continue;
      }
    }
    if ((d = e.metadataRegistry.get(u[0])) == null ? void 0 : d.id) {
      i(u);
      continue;
    }
    if (l.cycle) {
      i(u);
      continue;
    }
    l.count > 1 && e.reused === "ref" && i(u);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function ar(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0)
    return;
  const n = [];
  for (const r of t) {
    if (!r || typeof r != "object")
      return;
    ar(r);
    const o = Object.keys(r);
    if (o.length !== 1 || o[0] !== "type")
      return;
    const i = r.type;
    for (const s of Array.isArray(i) ? i : [i]) {
      if (typeof s != "string")
        return;
      n.includes(s) || n.push(s);
    }
  }
  delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
const cr = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), sn = ["oneOf", "anyOf"];
function an(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function gt(e) {
  var i;
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object")
      return null;
    for (const c in s)
      if (!cr.has(c))
        return null;
    t.push(s);
  }
  const n = {}, r = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const c in s.properties) {
      if (Object.prototype.hasOwnProperty.call(n, c))
        continue;
      const a = [];
      for (const u of t) {
        const l = ((i = u.properties) == null ? void 0 : i[c]) ?? an(u);
        l != null && (a.some((f) => JSON.stringify(f) === JSON.stringify(l)) || a.push(l));
      }
      const d = a.length === 1 ? a[0] : gt(a) ?? { allOf: a };
      se(n, c, d);
    }
    for (const c of s.required ?? [])
      r.add(c);
  }
  const o = { type: "object", properties: n };
  if (r.size && (o.required = [...r]), t.every((s) => s.additionalProperties === !1))
    o.additionalProperties = !1;
  else {
    const s = [];
    for (const c of t) {
      const a = an(c);
      a && !s.some((d) => JSON.stringify(d) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? o.additionalProperties = s[0] : s.length > 1 && (o.additionalProperties = { allOf: s });
  }
  return o;
}
function Ea(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2)
    return;
  for (const o of cr)
    if (o in e)
      return;
  const n = t.filter((o) => sn.some((i) => Array.isArray(o[i])));
  let r = null;
  if (!n.length)
    r = gt(t);
  else {
    const o = n[0], i = sn.find((a) => Array.isArray(o[a]));
    if (Object.keys(o).length !== 1)
      return;
    const s = t.filter((a) => a !== o), c = o[i].map((a) => gt([...s, a]));
    if (c.some((a) => !a))
      return;
    r = { [i]: c };
  }
  r && (delete e.allOf, Se(e, r));
}
function ur(e, t) {
  var c, a, d, u;
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const r = (l) => {
    const f = e.seen.get(l);
    if (f.ref === null)
      return;
    const p = f.def ?? f.schema, m = { ...p }, b = f.ref;
    if (f.ref = null, b) {
      r(b);
      const _ = e.seen.get(b), z = _.schema;
      if (z.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (p.allOf = p.allOf ?? [], p.allOf.push(z)) : Se(p, z), Se(p, m), l._zod.parent === b)
        for (const S in p)
          S === "$ref" || S === "allOf" || S in m || delete p[S];
      if (z.$ref && _.def)
        for (const S in p)
          S === "$ref" || S === "allOf" || S in _.def && JSON.stringify(p[S]) === JSON.stringify(_.def[S]) && delete p[S];
    }
    const y = l._zod.parent;
    if (y && y !== b) {
      r(y);
      const _ = e.seen.get(y);
      if (_ != null && _.schema.$ref && (p.$ref = _.schema.$ref, _.def))
        for (const z in p)
          z === "$ref" || z === "allOf" || z in _.def && JSON.stringify(p[z]) === JSON.stringify(_.def[z]) && delete p[z];
    }
    e.override({
      zodSchema: l,
      jsonSchema: p,
      path: f.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const l of [...e.seen.entries()].reverse())
      r(l[0]);
    if (e.target !== "openapi-3.0")
      for (const l of e.seen.entries())
        ar(l[1].def ?? l[1].schema);
    for (const l of e.deferred)
      l();
    if (e.intersections.length) {
      const l = /* @__PURE__ */ new Map();
      for (const f of e.seen.values())
        for (const p of [f.schema, f.def]) {
          const m = p == null ? void 0 : p.allOf;
          if (!Array.isArray(m))
            continue;
          const b = l.get(m);
          b ? b.push(p) : l.set(m, [p]);
        }
      for (const f of e.intersections)
        for (const p of l.get(f) ?? [])
          Ea(p);
    }
  }
  const o = {};
  if (e.target === "draft-2020-12" ? o.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? o.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? o.$schema = "http://json-schema.org/draft-04/schema#" : e.target, (c = e.external) != null && c.uri) {
    const l = (a = e.external.registry.get(t)) == null ? void 0 : a.id;
    if (!l)
      throw new Error("Schema is missing an `id` property");
    o.$id = e.external.uri(l);
  }
  Se(o, n.defId ? n.schema : n.def ?? n.schema);
  const i = (d = e.metadataRegistry.get(t)) == null ? void 0 : d.id;
  i !== void 0 && o.id === i && delete o.id;
  const s = ((u = e.external) == null ? void 0 : u.defs) ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (const l of e.seen.entries()) {
      const f = l[1];
      f.def && f.defId && (f.def.id === f.defId && delete f.def.id, se(s, f.defId, f.def));
    }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(s).length > 0 && (e.target === "draft-2020-12" ? o.$defs = s : o.definitions = s);
  try {
    const l = JSON.parse(JSON.stringify(o));
    return Object.defineProperty(l, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: Ve(t, "input", e.processors),
          output: Ve(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), l;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function D(e, t) {
  const n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  const r = e._zod.def;
  if (r.type === "transform")
    return !0;
  if (r.type === "array")
    return D(r.element, n);
  if (r.type === "set")
    return D(r.valueType, n);
  if (r.type === "lazy")
    return D(r.getter(), n);
  if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch")
    return D(r.innerType, n);
  if (r.type === "intersection")
    return D(r.left, n) || D(r.right, n);
  if (r.type === "record" || r.type === "map")
    return D(r.keyType, n) || D(r.valueType, n);
  if (r.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : D(r.in, n) || D(r.out, n);
  if (r.type === "object") {
    for (const o in r.shape)
      if (D(r.shape[o], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (const o of r.options)
      if (D(o, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (const o of r.items)
      if (D(o, n))
        return !0;
    return !!(r.rest && D(r.rest, n));
  }
  return !1;
}
const Ia = (e, t = {}) => (n) => {
  const r = ir({ ...n, processors: t });
  return j(e, r), sr(r, e), ur(r, e);
}, Ve = (e, t, n = {}) => (r) => {
  const { libraryOptions: o, target: i } = r ?? {}, s = ir({ ...o ?? {}, target: i, io: t, processors: n });
  return j(e, s), sr(s, e), ur(s, e);
}, le = (e, t, n) => {
  (e[t] === void 0 || n > e[t]) && (e[t] = n);
}, de = (e, t, n) => {
  (e[t] === void 0 || n < e[t]) && (e[t] = n);
}, cn = (e, t) => {
  le(e, "minimum", t), de(e, "maximum", t);
}, lr = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, dr = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, fr = (e, t) => {
  e.mime = e.mime ? e.mime.filter((n) => t.includes(n)) : [...t];
}, hr = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, un = (e, t) => le(e, "minimum", t.minimum), ln = (e, t) => de(e, "maximum", t.maximum), dn = (e) => (t, n) => {
  hr(t, n.format);
  const [r, o] = e[n.format];
  le(t, "minimum", r), de(t, "maximum", o);
}, at = {
  greater_than: (e, t) => le(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => de(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => lr(e, t.value),
  number_format: dn(Tn),
  bigint_format: dn(Gr),
  min_length: un,
  max_length: ln,
  length_equals: (e, t) => cn(e, t.length),
  min_size: un,
  max_size: ln,
  size_equals: (e, t) => cn(e, t.size),
  string_format: (e, t) => {
    hr(e, t.format), t.pattern && dr(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => fr(e, t.mime)
};
function W(e) {
  var i;
  const t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
  for (const s of r)
    (i = at[s._zod.def.check]) == null || i.call(at, t, s._zod.def);
  const o = e._zod.bag;
  o.minimum !== void 0 && le(t, "minimum", o.minimum), o.exclusiveMinimum !== void 0 && le(t, "exclusiveMinimum", o.exclusiveMinimum), o.maximum !== void 0 && de(t, "maximum", o.maximum), o.exclusiveMaximum !== void 0 && de(t, "exclusiveMaximum", o.exclusiveMaximum), o.multipleOf !== void 0 && lr(t, o.multipleOf), o.format !== void 0 && (t.format ?? (t.format = o.format), o.format.includes("int") && (t.isInt = !0)), o.mime && fr(t, o.mime);
  for (const s of o.patterns ?? [])
    dr(t, s);
  return t;
}
const Aa = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, Ca = /* @__PURE__ */ new Map([
  [Kn, Ko],
  [Pt, Vo]
]), Pa = (e) => Ca.get(e) ?? e, Za = (e, t, n, r) => {
  const o = n;
  o.type = "string";
  const { minimum: i, maximum: s, format: c, patterns: a, contentEncoding: d, laxFormat: u } = W(e);
  if (typeof i == "number" && (o.minLength = i), typeof s == "number" && (o.maxLength = s), c && (o.format = Aa[c] ?? c, o.format === "" && delete o.format, (c === "time" || u) && delete o.format), d && (o.contentEncoding = d), a && a.size > 0) {
    const l = [...a].map(Pa);
    l.length === 1 ? o.pattern = l[0].source : l.length > 1 && (o.allOf = [
      ...l.map((f) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: f.source
      }))
    ]);
  }
}, Ta = (e, t, n, r) => {
  const o = n, { minimum: i, maximum: s, multipleOf: c, exclusiveMaximum: a, exclusiveMinimum: d, isInt: u } = W(e);
  o.type = u ? "integer" : "number";
  const l = typeof d == "number" && d >= (i ?? Number.NEGATIVE_INFINITY), f = typeof a == "number" && a <= (s ?? Number.POSITIVE_INFINITY), p = t.target === "draft-04" || t.target === "openapi-3.0";
  if (l ? p ? (o.minimum = d, o.exclusiveMinimum = !0) : o.exclusiveMinimum = d : typeof i == "number" && (o.minimum = i), f ? p ? (o.maximum = a, o.exclusiveMaximum = !0) : o.exclusiveMaximum = a : typeof s == "number" && (o.maximum = s), c) {
    const m = /* @__PURE__ */ new Set();
    for (const _ of c)
      Number.isFinite(_) && _ !== 0 ? m.add(Math.abs(_)) : ge(e, t, o, r, `A multipleOf divisor of ${_} cannot be represented in JSON Schema`);
    const [b, ...y] = m;
    b !== void 0 && (o.multipleOf = b), y.length && (o.allOf = [...o.allOf ?? [], ...y.map((_) => ({ multipleOf: _ }))]);
  }
}, Na = (e, t, n, r) => {
  n.type = "boolean";
}, ja = (e, t, n, r) => {
  n.not = {};
}, Ra = (e, t, n, r) => {
}, Da = (e, t, n, r) => {
  const o = e._zod.def, i = lt(o.entries);
  if (i.length === 0) {
    n.not = {};
    return;
  }
  i.every((s) => typeof s == "number") && (n.type = "number"), i.every((s) => typeof s == "string") && (n.type = "string"), n.enum = i;
}, Fa = (e, t, n, r) => {
  ge(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, Ma = (e, t, n, r) => {
  ge(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, La = (e, t, n, r) => {
  const o = n, i = e._zod.def, { minimum: s, maximum: c } = W(e);
  typeof s == "number" && (o.minItems = s), typeof c == "number" && (o.maxItems = c), o.type = "array", o.items = j(i.element, t, {
    ...r,
    path: [...r.path, "items"]
  });
};
function bt(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? bt(t.out) : t.type === "catch" ? bt(t.innerType) : e._zod.optin;
}
const xa = (e, t, n, r) => {
  var d;
  const o = n, i = e._zod.def, s = i.shape;
  if (Object.getOwnPropertySymbols(s).length && ge(e, t, o, r, "Symbol keys cannot be represented in JSON Schema"))
    return;
  o.type = "object", o.properties = {};
  for (const u in s)
    se(o.properties, u, j(s[u], t, {
      ...r,
      path: [...r.path, "properties", u]
    }));
  const a = [];
  for (const u of Object.keys(s)) {
    const l = i.shape[u];
    (t.io === "input" ? bt(l) === void 0 : l._zod.optout === void 0) && a.push(u);
  }
  a.length > 0 && (o.required = a), ((d = i.catchall) == null ? void 0 : d._zod.def.type) === "never" ? o.additionalProperties = !1 : i.catchall ? i.catchall && (o.additionalProperties = j(i.catchall, t, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : t.io === "output" && (o.additionalProperties = !1);
}, Ba = (e, t, n, r) => {
  const o = e._zod.def, i = o.inclusive === !1, s = o.options.map((c, a) => j(c, t, {
    ...r,
    path: [...r.path, i ? "oneOf" : "anyOf", a]
  }));
  i ? n.oneOf = s : n.anyOf = s;
}, Ua = (e, t, n, r) => {
  const o = e._zod.def, i = j(o.left, t, {
    ...r,
    path: [...r.path, "allOf", 0]
  }), s = j(o.right, t, {
    ...r,
    path: [...r.path, "allOf", 1]
  }), c = (d) => "allOf" in d && Object.keys(d).length === 1, a = [
    ...c(i) ? i.allOf : [i],
    ...c(s) ? s.allOf : [s]
  ];
  n.allOf = a, t.intersections.push(a);
}, qa = (e, t, n, r) => {
  const o = e._zod.def, i = j(o.innerType, t, r), s = t.seen.get(e);
  t.target === "openapi-3.0" ? (s.ref = o.innerType, n.nullable = !0) : n.anyOf = [i, { type: "null" }];
}, Ja = (e, t, n, r) => {
  const o = e._zod.def;
  j(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType;
}, Zt = Symbol();
function pr(e, t, n, r, o) {
  let i = !1;
  const s = JSON.stringify(e, (c, a) => typeof a != "bigint" ? a : (i = !0, null));
  return i ? (ge(t, n, r, o, "BigInt defaults cannot be represented in JSON Schema"), Zt) : JSON.parse(s);
}
const Wa = (e, t, n, r) => {
  const o = e._zod.def;
  j(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType;
  const s = pr(o.defaultValue, e, t, n, r);
  s !== Zt && (n.default = s);
}, Ga = (e, t, n, r) => {
  const o = e._zod.def;
  j(o.innerType, t, r);
  const i = t.seen.get(e);
  if (i.ref = o.innerType, t.io !== "input")
    return;
  const s = pr(o.defaultValue, e, t, n, r);
  s !== Zt && (n._prefault = s);
}, Ha = (e, t, n, r) => {
  const o = e._zod.def;
  j(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType;
  let s;
  try {
    s = o.catchValue(void 0);
  } catch {
    ge(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  n.default = s;
}, Ka = (e, t, n, r) => {
  const o = e._zod.def, i = o.in._zod.traits.has("$ZodTransform"), s = t.io === "input" ? i ? o.out : o.in : o.out;
  j(s, t, r);
  const c = t.seen.get(e);
  c.ref = s;
}, Va = (e, t, n, r) => {
  const o = e._zod.def;
  j(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType, n.readOnly = !0;
}, mr = (e, t, n, r) => {
  const o = e._zod.def;
  j(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType;
}, fn = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Re(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      const r = n(this);
      return Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 });
    }
  });
}
const Ya = (e, t) => {
  go.init(e, t), e.name = "ZodError";
  const n = Object.getPrototypeOf(e);
  fn.has(n) || (fn.add(n), Re(n, "format", (r) => (o) => vo(r, o)), Re(n, "flatten", (r) => (o) => yo(r, o)), Re(n, "addIssue", (r) => (o) => {
    r.issues.push(o), r.message = JSON.stringify(r.issues, dt, 2);
  }), Re(n, "addIssues", (r) => (o) => {
    r.issues.push(...o), r.message = JSON.stringify(r.issues, dt, 2);
  }), Object.defineProperty(n, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, q = /* @__PURE__ */ h("ZodError", Ya, void 0, {
  Parent: Error
}), Xa = /* @__PURE__ */ St(q), Qa = /* @__PURE__ */ Ot(q), ec = /* @__PURE__ */ Et(q), tc = /* @__PURE__ */ It(q), nc = /* @__PURE__ */ So(q), rc = /* @__PURE__ */ Oo(q), oc = /* @__PURE__ */ Eo(q), ic = /* @__PURE__ */ Io(q), sc = /* @__PURE__ */ Ao(q), ac = /* @__PURE__ */ Co(q), cc = /* @__PURE__ */ Po(q), uc = /* @__PURE__ */ Zo(q);
function lc() {
  G.localeError || te(Ps());
}
function Tt() {
  G.memoizer || te({ memoizer: Is() });
}
const T = /* @__PURE__ */ h("ZodType", (e, t) => (lc(), Z.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(L(t, {
      checks: [
        ...t.checks ?? [],
        ...e.map((n) => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)
      ]
    }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return ee(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(su(e, t));
  },
  superRefine(e, t) {
    return this.check(au(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ me(e));
  },
  optional() {
    return mn(this);
  },
  exactOptional() {
    return Gc(this);
  },
  nullable() {
    return gn(this);
  },
  nullish() {
    return mn(gn(this));
  },
  nonoptional(e) {
    return Qc(this, e);
  },
  array() {
    return fe(this);
  },
  or(e) {
    return Bc([this, e]);
  },
  and(e) {
    return qc(this, e);
  },
  transform(e) {
    return bn(this, Wc(e));
  },
  default(e) {
    return Vc(this, e);
  },
  prefault(e) {
    return Xc(this, e);
  },
  catch(e) {
    return tu(this, e);
  },
  pipe(e) {
    return bn(this, e);
  },
  readonly() {
    return ou(this);
  },
  describe(e) {
    const t = this.clone();
    return ke.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0)
      return ke.get(this);
    const t = this.clone();
    return ke.add(t, e[0]), t;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(e, ...t) {
    return t.length === 0 ? e(this) : e(this, ...t);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return Rn(this, "~standard", {
      ...qn(this),
      jsonSchema: {
        input: Ve(this, "input"),
        output: Ve(this, "output")
      }
    });
  },
  set "~standard"(e) {
    X(this, "~standard", e);
  },
  parse: function e(t, n) {
    return Xa(this, t, n, { callee: e });
  },
  parseAsync: async function e(t, n) {
    return await Qa(this, t, n, { callee: e });
  },
  safeParse(e, t) {
    return ec(this, e, t);
  },
  async safeParseAsync(e, t) {
    return tc(this, e, t);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this == null ? void 0 : this.safeParseAsync;
  },
  set spa(e) {
    X(this, "spa", e);
  },
  validate(e, t) {
    return ko(this, e, t);
  },
  validateAsync(e, t) {
    return zo(this, e, t);
  },
  encode: function e(t, n) {
    return nc(this, t, n, { callee: e });
  },
  decode: function e(t, n) {
    return rc(this, t, n, { callee: e });
  },
  encodeAsync: async function e(t, n) {
    return await oc(this, t, n, { callee: e });
  },
  decodeAsync: async function e(t, n) {
    return await ic(this, t, n, { callee: e });
  },
  safeEncode(e, t) {
    return sc(this, e, t);
  },
  safeDecode(e, t) {
    return ac(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return cc(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return uc(this, e, t);
  },
  toJSONSchema(e) {
    return Ia(this, {})(e);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    var e;
    return (e = ke.get(this)) == null ? void 0 : e.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), gr = /* @__PURE__ */ h(
  "_ZodString",
  (e, t) => {
    Ct.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Za(e, n, r);
  },
  /* @__PURE__ */ Dn({
    format: (e) => W(e).format ?? null,
    minLength: (e) => W(e).minimum ?? null,
    maxLength: (e) => W(e).maximum ?? null
  }, {
    regex(...e) {
      return this.check(/* @__PURE__ */ fa(...e));
    },
    includes(...e) {
      return this.check(/* @__PURE__ */ ma(...e));
    },
    startsWith(...e) {
      return this.check(/* @__PURE__ */ ga(...e));
    },
    endsWith(...e) {
      return this.check(/* @__PURE__ */ ba(...e));
    },
    min(...e) {
      return this.check(/* @__PURE__ */ Ke(...e));
    },
    max(...e) {
      return this.check(/* @__PURE__ */ rr(...e));
    },
    length(...e) {
      return this.check(/* @__PURE__ */ or(...e));
    },
    nonempty(...e) {
      return this.check(/* @__PURE__ */ Ke(1, ...e));
    },
    lowercase(e) {
      return this.check(/* @__PURE__ */ ha(e));
    },
    uppercase(e) {
      return this.check(/* @__PURE__ */ pa(e));
    },
    trim() {
      return this.check(/* @__PURE__ */ va());
    },
    normalize(...e) {
      return this.check(/* @__PURE__ */ ya(...e));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ _a());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ wa());
    },
    slugify() {
      return this.check(/* @__PURE__ */ ka());
    }
  })
), dc = /* @__PURE__ */ h("ZodString", (e, t) => {
  Ct.init(e, t), gr.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ js(gc, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ xs(yc, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ na(Tc, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ Bs(vc, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ Rs(bc, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ Ds(De, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ Fs(De, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ Ms(De, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ Ls(De, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ Us(_c, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ qs(wc, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ Js(kc, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ Ws($c, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Qs(Cc, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ ea(Pc, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Gs(zc, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ Hs(Sc, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ Ks(Oc, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ Vs(Ec, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ Ys(Ic, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Xs(Ac, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ ta(Zc, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ ra(fc, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ oa(hc, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ ia(pc, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ sa(mc, e));
  }
});
function U(e) {
  return /* @__PURE__ */ Ns(dc, e);
}
const C = /* @__PURE__ */ h("ZodStringFormat", (e, t) => {
  A.init(e, t), gr.init(e, t);
}), fc = /* @__PURE__ */ h("ZodISODateTime", (e, t) => {
  Mi.init(e, t), C.init(e, t);
}), hc = /* @__PURE__ */ h("ZodISODate", (e, t) => {
  Li.init(e, t), C.init(e, t);
}), pc = /* @__PURE__ */ h("ZodISOTime", (e, t) => {
  xi.init(e, t), C.init(e, t);
}), mc = /* @__PURE__ */ h("ZodISODuration", (e, t) => {
  Bi.init(e, t), C.init(e, t);
}), gc = /* @__PURE__ */ h("ZodEmail", (e, t) => {
  Si.init(e, t), C.init(e, t);
}), bc = /* @__PURE__ */ h("ZodGUID", (e, t) => {
  $i.init(e, t), C.init(e, t);
}), De = /* @__PURE__ */ h("ZodUUID", (e, t) => {
  zi.init(e, t), C.init(e, t);
}), yc = /* @__PURE__ */ h("ZodURL", (e, t) => {
  Pi.init(e, t), C.init(e, t);
}), vc = /* @__PURE__ */ h("ZodEmoji", (e, t) => {
  Zi.init(e, t), C.init(e, t);
}), _c = /* @__PURE__ */ h("ZodNanoID", (e, t) => {
  Ti.init(e, t), C.init(e, t);
}), wc = /* @__PURE__ */ h("ZodCUID", (e, t) => {
  Ni.init(e, t), C.init(e, t);
}), kc = /* @__PURE__ */ h("ZodCUID2", (e, t) => {
  ji.init(e, t), C.init(e, t);
}), $c = /* @__PURE__ */ h("ZodULID", (e, t) => {
  Ri.init(e, t), C.init(e, t);
}), zc = /* @__PURE__ */ h("ZodXID", (e, t) => {
  Di.init(e, t), C.init(e, t);
}), Sc = /* @__PURE__ */ h("ZodKSUID", (e, t) => {
  Fi.init(e, t), C.init(e, t);
}), Oc = /* @__PURE__ */ h("ZodIPv4", (e, t) => {
  Ui.init(e, t), C.init(e, t);
}), Ec = /* @__PURE__ */ h("ZodIPv6", (e, t) => {
  Ji.init(e, t), C.init(e, t);
}), Ic = /* @__PURE__ */ h("ZodCIDRv4", (e, t) => {
  Wi.init(e, t), C.init(e, t);
}), Ac = /* @__PURE__ */ h("ZodCIDRv6", (e, t) => {
  Hi.init(e, t), C.init(e, t);
}), Cc = /* @__PURE__ */ h("ZodBase64", (e, t) => {
  Ki.init(e, t), C.init(e, t);
}), Pc = /* @__PURE__ */ h("ZodBase64URL", (e, t) => {
  Yi.init(e, t), C.init(e, t);
}), Zc = /* @__PURE__ */ h("ZodE164", (e, t) => {
  Xi.init(e, t), C.init(e, t);
}), Tc = /* @__PURE__ */ h("ZodJWT", (e, t) => {
  es.init(e, t), C.init(e, t);
}), br = /* @__PURE__ */ h(
  "ZodNumber",
  (e, t) => {
    Vn.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ta(e, n, r, o), e.isFinite = !0;
  },
  /* @__PURE__ */ Dn({
    minValue: (e) => {
      const { minimum: t, exclusiveMinimum: n } = W(e);
      return Math.max(t ?? Number.NEGATIVE_INFINITY, n ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (e) => {
      const { maximum: t, exclusiveMaximum: n } = W(e);
      return Math.min(t ?? Number.POSITIVE_INFINITY, n ?? Number.POSITIVE_INFINITY);
    },
    isInt: (e) => {
      const { isInt: t, multipleOf: n } = W(e);
      return !!t || !!(n != null && n.some(Number.isSafeInteger));
    },
    format: (e) => W(e).format ?? null
  }, {
    gt(e, t) {
      return this.check(/* @__PURE__ */ nn(e, t));
    },
    gte(e, t) {
      return this.check(/* @__PURE__ */ st(e, t));
    },
    min(e, t) {
      return this.check(/* @__PURE__ */ st(e, t));
    },
    lt(e, t) {
      return this.check(/* @__PURE__ */ tn(e, t));
    },
    lte(e, t) {
      return this.check(/* @__PURE__ */ it(e, t));
    },
    max(e, t) {
      return this.check(/* @__PURE__ */ it(e, t));
    },
    int(e) {
      return this.check(hn(e));
    },
    safe(e) {
      return this.check(hn(e));
    },
    positive(e) {
      return this.check(/* @__PURE__ */ nn(0, e));
    },
    nonnegative(e) {
      return this.check(/* @__PURE__ */ st(0, e));
    },
    negative(e) {
      return this.check(/* @__PURE__ */ tn(0, e));
    },
    nonpositive(e) {
      return this.check(/* @__PURE__ */ it(0, e));
    },
    multipleOf(e, t) {
      return this.check(/* @__PURE__ */ rn(e, t));
    },
    step(e, t) {
      return this.check(/* @__PURE__ */ rn(e, t));
    },
    finite() {
      return this;
    }
  })
);
function Oe(e) {
  return /* @__PURE__ */ aa(br, e);
}
const Nc = /* @__PURE__ */ h("ZodNumberFormat", (e, t) => {
  ts.init(e, t), br.init(e, t);
});
function hn(e) {
  return /* @__PURE__ */ ca(Nc, e);
}
const jc = /* @__PURE__ */ h("ZodBoolean", (e, t) => {
  ns.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Na(e, n, r);
});
function yr(e) {
  return /* @__PURE__ */ ua(jc, e);
}
const Rc = /* @__PURE__ */ h("ZodUnknown", (e, t) => {
  rs.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ra();
});
function pn() {
  return /* @__PURE__ */ la(Rc);
}
const Dc = /* @__PURE__ */ h("ZodNever", (e, t) => {
  os.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => ja(e, n, r);
});
function Fc(e) {
  return /* @__PURE__ */ da(Dc, e);
}
const Mc = /* @__PURE__ */ h("ZodArray", (e, t) => {
  Tt(), as.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => La(e, n, r, o), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ Ke(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ Ke(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ rr(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ or(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function fe(e, t) {
  return /* @__PURE__ */ $a(Mc, e, t);
}
const Lc = /* @__PURE__ */ h("ZodObject", (e, t) => {
  Tt(), ls.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => xa(e, n, r, o), ao(e, "shape", (n) => n._zod.def.shape, !1);
}, {
  keyof() {
    return J(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(L(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(L(this._zod.def, { catchall: pn() }));
  },
  loose() {
    return this.clone(L(this._zod.def, { catchall: pn() }));
  },
  strict() {
    return this.clone(L(this._zod.def, { catchall: Fc() }));
  },
  strip() {
    return this.clone(L(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Vr(this, e);
  },
  safeExtend(e) {
    return Yr(this, e);
  },
  merge(e) {
    return Xr(this, e);
  },
  pick(e) {
    return Hr(this, e);
  },
  omit(e) {
    return Kr(this, e);
  },
  partial(...e) {
    return Dt(vr, this, e[0]);
  },
  exactPartial(...e) {
    return Dt(_r, this, e[0], "exactPartial");
  },
  required(...e) {
    return Qr(wr, this, e[0]);
  }
});
function Q(e, t) {
  const n = {
    type: "object",
    shape: e ?? {},
    ...w(t)
  };
  return new Lc(n);
}
const xc = /* @__PURE__ */ h("ZodUnion", (e, t) => {
  ds.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ba(e, n, r, o), e.options = t.options;
});
function Bc(e, t) {
  return new xc({
    type: "union",
    options: e,
    ...w(t)
  });
}
const Uc = /* @__PURE__ */ h("ZodIntersection", (e, t) => {
  fs.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ua(e, n, r, o);
});
function qc(e, t) {
  return new Uc({
    type: "intersection",
    left: e,
    right: t
  });
}
const yt = /* @__PURE__ */ h("ZodEnum", (e, t) => {
  hs.init(e, t), T.init(e, t), e._zod.processJSONSchema = (r, o, i) => Da(e, r, o), e.enum = t.entries, e.options = [...e._zod.values];
  const n = new Set(Object.keys(t.entries));
  e.extract = (r, o) => {
    const i = {};
    for (const s of r)
      if (n.has(s))
        i[s] = t.entries[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new yt({
      ...t,
      checks: [],
      ...w(o),
      entries: i
    });
  }, e.exclude = (r, o) => {
    const i = { ...t.entries };
    for (const s of r)
      if (n.has(s))
        delete i[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new yt({
      ...t,
      checks: [],
      ...w(o),
      entries: i
    });
  };
});
function J(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new yt({
    type: "enum",
    entries: n,
    ...w(t)
  });
}
const Jc = /* @__PURE__ */ h("ZodTransform", (e, t) => {
  Tt(), ps.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ma(e, n, r, o), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new Fn(e.constructor.name);
    n.addIssue = (i) => {
      if (typeof i == "string")
        n.issues.push(Ie(i, n.value, t));
      else {
        const s = i;
        s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = e), n.issues.push(Ie(s));
      }
    };
    const o = t.transform(n.value, n);
    return o instanceof Promise ? o.then((i) => (n.value = i, n)) : (n.value = o, n);
  };
});
function Wc(e) {
  return new Jc({
    type: "transform",
    transform: e
  });
}
const vr = /* @__PURE__ */ h("ZodOptional", (e, t) => {
  Qn.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => mr(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function mn(e) {
  return new vr({
    type: "optional",
    innerType: e
  });
}
const _r = /* @__PURE__ */ h("ZodExactOptional", (e, t) => {
  ms.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => mr(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Gc(e) {
  return new _r({
    type: "optional",
    innerType: e
  });
}
const Hc = /* @__PURE__ */ h("ZodNullable", (e, t) => {
  gs.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => qa(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function gn(e) {
  return new Hc({
    type: "nullable",
    innerType: e
  });
}
const Kc = /* @__PURE__ */ h("ZodDefault", (e, t) => {
  bs.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Wa(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Vc(e, t) {
  return new Kc({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Pn(t);
    }
  });
}
const Yc = /* @__PURE__ */ h("ZodPrefault", (e, t) => {
  ys.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ga(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Xc(e, t) {
  return new Yc({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Pn(t);
    }
  });
}
const wr = /* @__PURE__ */ h("ZodNonOptional", (e, t) => {
  vs.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ja(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Qc(e, t) {
  return new wr({
    type: "nonoptional",
    innerType: e,
    ...w(t)
  });
}
const eu = /* @__PURE__ */ h("ZodCatch", (e, t) => {
  _s.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ha(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function tu(e, t) {
  return new eu({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : uo(t)
  });
}
const nu = /* @__PURE__ */ h("ZodPipe", (e, t) => {
  ws.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ka(e, n, r, o), e.in = t.in, e.out = t.out;
});
function bn(e, t) {
  return new nu({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const ru = /* @__PURE__ */ h("ZodReadonly", (e, t) => {
  ks.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Va(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function ou(e) {
  return new ru({
    type: "readonly",
    innerType: e
  });
}
const iu = /* @__PURE__ */ h("ZodCustom", (e, t) => {
  $s.init(e, t), T.init(e, t), e._zod.processJSONSchema = (n, r, o) => Fa(e, n, r, o);
});
function su(e, t = {}) {
  return /* @__PURE__ */ za(iu, e, t);
}
function au(e, t) {
  return /* @__PURE__ */ Sa(e, t);
}
const B = (e) => ({
  allergenInfo: "provided",
  source: "catalog",
  ...e
}), yn = {
  christmas: [
    B({ id: "roast-root-veg", name: "Rosemary roasted root vegetables", servings: 10, course: "main", vegetarian: !0, ingredients: [
      { name: "potatoes", quantity: 1.5, unit: "kg" },
      { name: "carrots", quantity: 800, unit: "g" },
      { name: "parsnips", quantity: 600, unit: "g" },
      { name: "olive oil", quantity: 80, unit: "ml" },
      { name: "rosemary", quantity: 10, unit: "g" },
      { name: "garlic", quantity: 4, unit: "unit" }
    ] }),
    B({ id: "lentil-stew", name: "Winter lentil and mushroom stew", servings: 10, course: "main", vegetarian: !0, ingredients: [
      { name: "lentils", quantity: 800, unit: "g" },
      { name: "mushrooms", quantity: 600, unit: "g" },
      { name: "onions", quantity: 400, unit: "g" },
      { name: "carrots", quantity: 400, unit: "g" },
      { name: "store-bought vegetable stock", quantity: 2, unit: "l" },
      { name: "olive oil", quantity: 40, unit: "ml" }
    ] }),
    B({ id: "sprouts-cranberry", name: "Brussels sprouts with cranberries", servings: 10, course: "side", vegetarian: !0, ingredients: [
      { name: "brussels sprouts", quantity: 1, unit: "kg" },
      { name: "cranberries", quantity: 150, unit: "g" },
      { name: "olive oil", quantity: 40, unit: "ml" },
      { name: "walnuts", quantity: 120, unit: "g" }
    ] }),
    B({ id: "red-cabbage", name: "Braised red cabbage with apple", servings: 10, course: "side", vegetarian: !0, ingredients: [
      { name: "red cabbage", quantity: 1.2, unit: "kg" },
      { name: "apples", quantity: 500, unit: "g" },
      { name: "onions", quantity: 200, unit: "g" },
      { name: "cider vinegar", quantity: 60, unit: "ml" },
      { name: "sugar", quantity: 40, unit: "g" }
    ] }),
    B({ id: "gf-gingerbread", name: "Gluten-free gingerbread stars", servings: 20, course: "dessert", vegetarian: !0, ingredients: [
      { name: "gluten-free flour", quantity: 500, unit: "g" },
      { name: "sugar", quantity: 150, unit: "g" },
      { name: "butter", quantity: 150, unit: "g" },
      { name: "eggs", quantity: 2, unit: "unit" },
      { name: "cinnamon", quantity: 10, unit: "g" },
      { name: "maple syrup", quantity: 100, unit: "ml" }
    ] }),
    B({ id: "chocolate-pots", name: "Dark chocolate pots", servings: 10, course: "dessert", vegetarian: !0, ingredients: [
      { name: "dark chocolate", quantity: 300, unit: "g" },
      { name: "oat milk", quantity: 600, unit: "ml" },
      { name: "sugar", quantity: 60, unit: "g" }
    ] }),
    B({ id: "spiced-apple", name: "Hot spiced apple punch (alcohol-free)", servings: 10, course: "drink", vegetarian: !0, ingredients: [
      { name: "apple juice", quantity: 2.5, unit: "l" },
      { name: "oranges", quantity: 500, unit: "g" },
      { name: "cinnamon", quantity: 10, unit: "g" },
      { name: "spiced tea bags", quantity: 6, unit: "unit" }
    ] })
  ],
  halloween: [
    B({ id: "pumpkin-soup", name: "Roasted pumpkin soup", servings: 10, course: "starter", vegetarian: !0, ingredients: [
      { name: "pumpkin", quantity: 2, unit: "kg" },
      { name: "onions", quantity: 300, unit: "g" },
      { name: "store-bought vegetable stock", quantity: 1.5, unit: "l" },
      { name: "olive oil", quantity: 40, unit: "ml" },
      { name: "pumpkin seeds", quantity: 80, unit: "g" }
    ] }),
    B({ id: "ghost-tacos", name: "Ghost bean tacos", servings: 10, course: "main", vegetarian: !0, ingredients: [
      { name: "corn tortillas", quantity: 20, unit: "unit" },
      { name: "chickpeas", quantity: 800, unit: "g" },
      { name: "coconut yogurt", quantity: 300, unit: "g" },
      { name: "lemons", quantity: 2, unit: "unit" },
      { name: "olive oil", quantity: 30, unit: "ml" }
    ] }),
    B({ id: "witch-rice", name: "Black bean witch rice", servings: 10, course: "main", vegetarian: !0, ingredients: [
      { name: "rice", quantity: 800, unit: "g" },
      { name: "onions", quantity: 200, unit: "g" },
      { name: "olive oil", quantity: 40, unit: "ml" },
      { name: "garlic", quantity: 3, unit: "unit" }
    ] }),
    B({ id: "bat-cookies", name: "Chocolate bat cookies", servings: 20, course: "dessert", vegetarian: !0, ingredients: [
      { name: "flour", quantity: 400, unit: "g" },
      { name: "cocoa powder", quantity: 60, unit: "g" },
      { name: "butter", quantity: 200, unit: "g" },
      { name: "sugar", quantity: 150, unit: "g" },
      { name: "chocolate sprinkles", quantity: 40, unit: "g" }
    ] }),
    B({ id: "cauldron-punch", name: "Cauldron apple punch (alcohol-free)", servings: 10, course: "drink", vegetarian: !0, ingredients: [
      { name: "apple juice", quantity: 2.5, unit: "l" },
      { name: "oranges", quantity: 400, unit: "g" },
      { name: "cinnamon", quantity: 8, unit: "g" }
    ] })
  ],
  easter: [],
  summer: [],
  valentines: [],
  carnival: [],
  harvest: [],
  birthday: []
};
function cu(e) {
  const t = yn[e];
  return t.length > 0 ? t : yn.christmas;
}
const kr = [
  "halloween",
  "christmas",
  "easter",
  "summer",
  "valentines",
  "carnival",
  "harvest",
  "birthday"
], Be = {
  halloween: {
    id: "halloween",
    brand: "BooHood",
    emoji: "🎃",
    tagline: "Spooky treats for the whole street",
    palette: { primary: "#f97316", secondary: "#7c3aed", surface: "#1c1917" },
    decorations: ["Carved pumpkins at the entrance", "Paper bats on the fences", "Battery lanterns along the path"],
    activities: ["Costume parade", "Pumpkin carving table", "Trick-or-treat route map"],
    menuHints: ["pumpkin", "autumn spices", "finger food", "warm drinks"]
  },
  christmas: {
    id: "christmas",
    brand: "HollyHood",
    emoji: "🎄",
    tagline: "Warm lights, shared tables",
    palette: { primary: "#b91c1c", secondary: "#15803d", surface: "#fefce8" },
    decorations: ["String lights on the shared tree", "Paper snowflakes", "Candle-free table lanterns"],
    activities: ["Carol sing-along", "Card-making corner for kids", "Neighbour gift swap"],
    menuHints: ["roasted vegetables", "winter soups", "spiced drinks", "shareable desserts"]
  },
  easter: {
    id: "easter",
    brand: "BunnyHood",
    emoji: "🐰",
    tagline: "Spring picnic for every neighbour",
    palette: { primary: "#db2777", secondary: "#65a30d", surface: "#fdf4ff" },
    decorations: ["Painted egg garlands", "Spring flower jars", "Pastel bunting"],
    activities: ["Egg hunt in the courtyard", "Egg painting table", "Seed planting for kids"],
    menuHints: ["spring vegetables", "picnic food", "light desserts"]
  },
  summer: {
    id: "summer",
    brand: "FiestaHood",
    emoji: "☀️",
    tagline: "Street party under the sun",
    palette: { primary: "#ea580c", secondary: "#0891b2", surface: "#fffbeb" },
    decorations: ["Paper lanterns", "Shade canopies", "Colourful bunting"],
    activities: ["Water games for kids", "Neighbourhood playlist", "Sunset group photo"],
    menuHints: ["cold salads", "grill", "fresh fruit", "iced drinks"]
  },
  valentines: {
    id: "valentines",
    brand: "LoveHood",
    emoji: "💌",
    tagline: "Kindness notes for the block",
    palette: { primary: "#e11d48", secondary: "#f472b6", surface: "#fff1f2" },
    decorations: ["Heart garlands", "Kindness-note wall", "Warm table lights"],
    activities: ["Write a note to a neighbour", "Friendship bracelet table", "Shared dessert table"],
    menuHints: ["desserts", "small bites", "warm drinks"]
  },
  carnival: {
    id: "carnival",
    brand: "CarnivalHood",
    emoji: "🎭",
    tagline: "Masks, music and street colour",
    palette: { primary: "#9333ea", secondary: "#facc15", surface: "#faf5ff" },
    decorations: ["Mask display board", "Confetti-free streamers", "Colourful flags"],
    activities: ["Mask-making workshop", "Mini parade", "Music corner"],
    menuHints: ["street food", "fried snacks", "sweet pastries"]
  },
  harvest: {
    id: "harvest",
    brand: "HarvestHood",
    emoji: "🌾",
    tagline: "Celebrate the season’s bounty",
    palette: { primary: "#a16207", secondary: "#c2410c", surface: "#fefce8" },
    decorations: ["Wheat bundles", "Produce crates as centrepieces", "Autumn leaf garlands"],
    activities: ["Seed and produce swap", "Apple bobbing", "Long shared table"],
    menuHints: ["seasonal produce", "bakes", "stews", "cider"]
  },
  birthday: {
    id: "birthday",
    brand: "PartyHood",
    emoji: "🎂",
    tagline: "One street, one big birthday",
    palette: { primary: "#2563eb", secondary: "#f59e0b", surface: "#eff6ff" },
    decorations: ["Balloon arch", "Name banner", "Photo wall"],
    activities: ["Group song", "Games for kids", "Memory jar"],
    menuHints: ["cake", "party snacks", "sandwiches", "fruit punch"]
  }
};
function uu(e) {
  return Be[e];
}
const $r = J(On), lu = J(kr), du = J(["g", "kg", "ml", "l", "unit"]), fu = Q({
  theme: lu,
  title: U().trim().min(3).max(120),
  guests: Oe().int().min(2).max(500),
  budget: Q({
    amount: Oe().positive().max(1e5),
    currency: U().regex(/^[A-Z]{3}$/)
  }),
  durationHours: Oe().min(1).max(24),
  vegetarianOptions: yr(),
  declaredAllergens: fe($r).max(14),
  notes: U().max(1e3).default("")
}), hu = Q({
  name: U().trim().min(1).max(80),
  quantity: Oe().nonnegative().max(1e5),
  unit: du
}), zr = Q({
  id: U().trim().min(1).max(80),
  name: U().trim().min(1).max(120),
  servings: Oe().int().positive().max(500),
  course: J(["starter", "main", "side", "dessert", "drink"]),
  vegetarian: yr(),
  ingredients: fe(hu).max(40),
  /** Allergens the source states. Optional: the AI may omit them. */
  statedAllergens: fe($r).optional(),
  /** "unknown" means the source could not state allergen information. */
  allergenInfo: J(["provided", "unknown"]).default("provided"),
  source: J(["catalog", "ai"])
}), pu = Q({
  recipes: fe(zr.omit({ source: !0 })).min(1).max(12)
}), Sr = [
  "NO_DECLARED_CONFLICT",
  "INFORMATION_MISSING",
  "POSSIBLE_CONFLICT",
  "DECLARED_CONFLICT"
], mu = J(Sr), gu = ["coordinator", "recipe-witch", "magic-shield", "event-ghost", "shopping-goblin", "seasonal-designer"], bu = ["Ready", "Waiting", "Running", "Completed", "Failed", "Cancelled", "Requires review"];
Q({
  agent: J(gu),
  status: J(bu),
  summary: U(),
  /** "crew" when a Crew agent answered, "deterministic" when local rules did. */
  source: J(["crew", "deterministic"]),
  startedAt: U().optional(),
  finishedAt: U().optional(),
  error: U().optional()
});
const Or = "BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified.";
function vn(e) {
  return Sr.indexOf(e);
}
function yu(e, t) {
  const n = new Set(t), r = [];
  for (const u of e.statedAllergens ?? [])
    n.has(u) && r.push({ allergen: u, ingredient: "(stated by source)", kind: "stated" });
  for (const u of e.ingredients)
    for (const l of n)
      !(Rr[l] ?? []).some((p) => Ze(u.name, p)) && Nr[l].some((p) => Ze(u.name, p)) ? r.push({ allergen: l, ingredient: u.name, kind: "contains" }) : jr[l].some((p) => Ze(u.name, p)) && r.push({ allergen: l, ingredient: u.name, kind: "may_contain" });
  const o = e.ingredients.filter((u) => Dr.some((l) => Ze(u.name, l))).map((u) => u.name), i = r.some((u) => u.kind !== "may_contain"), s = r.some((u) => u.kind === "may_contain"), c = n.size > 0 && (e.allergenInfo === "unknown" || e.ingredients.length === 0 || o.length > 0);
  let a = "NO_DECLARED_CONFLICT", d = n.size === 0 ? "No allergens were declared for this event." : "No declared allergen found in the listed ingredients.";
  return c && (a = "INFORMATION_MISSING", d = e.ingredients.length === 0 ? "The recipe has no ingredient list." : o.length > 0 ? `Check the label of: ${wn(o).join(", ")}.` : "The source did not state allergen information."), s && (a = "POSSIBLE_CONFLICT", d = `May contain ${_n(r.filter((u) => u.kind === "may_contain"))}.`), i && (a = "DECLARED_CONFLICT", d = `Contains ${_n(r.filter((u) => u.kind !== "may_contain"))}.`), { recipeId: e.id, status: a, findings: r, missing: wn(o), reason: d };
}
function vu(e, t, n) {
  return !t || vn(t) <= vn(e.status) ? e : {
    ...e,
    status: t,
    reason: `${e.reason} AI review raised this to ${t}${n ? `: ${n}` : "."}`
  };
}
function _u(e, t) {
  return e.map((n) => yu(n, t));
}
const vt = {
  DECLARED_CONFLICT: { label: "Declared conflict", icon: "⛔" },
  POSSIBLE_CONFLICT: { label: "Possible conflict", icon: "⚠️" },
  INFORMATION_MISSING: { label: "Information missing", icon: "❓" },
  NO_DECLARED_CONFLICT: { label: "No declared conflict", icon: "✅" }
};
function _n(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = t.get(n.allergen) ?? /* @__PURE__ */ new Set();
    r.add(n.ingredient), t.set(n.allergen, r);
  }
  return [...t.entries()].map(([n, r]) => `${n.replace("_", " ")} (${[...r].join(", ")})`).join("; ");
}
function wn(e) {
  return [...new Set(e)];
}
function wu(e, t) {
  const n = t / e.servings;
  return {
    ...e,
    servings: t,
    ingredients: e.ingredients.map((r) => ({ ...r, quantity: he(r.quantity * n) }))
  };
}
const ku = {
  g: { base: "g", factor: 1 },
  kg: { base: "g", factor: 1e3 },
  ml: { base: "ml", factor: 1 },
  l: { base: "ml", factor: 1e3 },
  unit: { base: "unit", factor: 1 }
};
function $u(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of n.ingredients) {
      const { base: o, factor: i } = ku[r.unit], s = `${qe(r.name)}|${o}`, c = t.get(s) ?? { name: r.name.trim(), base: o, amount: 0, usedIn: /* @__PURE__ */ new Set() };
      c.amount += r.quantity * i, c.usedIn.add(n.name), t.set(s, c);
    }
  return [...t.values()].map((n) => {
    const { quantity: r, unit: o } = Eu(n.amount, n.base), i = Ou(n.name, n.amount, n.base);
    return { name: n.name, quantity: r, unit: o, usedIn: [...n.usedIn].sort(), estimatedCost: (i == null ? void 0 : i.cost) ?? null, priceSource: (i == null ? void 0 : i.source) ?? null };
  }).sort((n, r) => n.name.localeCompare(r.name));
}
function zu(e, t, n) {
  const r = he(e.reduce((o, i) => o + (i.estimatedCost ?? 0), 0));
  return {
    estimatedTotal: r,
    budget: t,
    currency: n,
    withinBudget: r <= t,
    unpriced: e.filter((o) => o.estimatedCost === null).map((o) => o.name),
    fallbackPriced: e.filter((o) => o.priceSource === "fallback").map((o) => o.name)
  };
}
const Fe = {
  potatoes: { base: "g", perBase: 1.5 / 1e3 },
  carrots: { base: "g", perBase: 1.4 / 1e3 },
  onions: { base: "g", perBase: 1.6 / 1e3 },
  pumpkin: { base: "g", perBase: 2.2 / 1e3 },
  "butternut squash": { base: "g", perBase: 2.4 / 1e3 },
  "brussels sprouts": { base: "g", perBase: 4 / 1e3 },
  parsnips: { base: "g", perBase: 3 / 1e3 },
  mushrooms: { base: "g", perBase: 6 / 1e3 },
  lentils: { base: "g", perBase: 3 / 1e3 },
  rice: { base: "g", perBase: 2 / 1e3 },
  "gluten-free flour": { base: "g", perBase: 4 / 1e3 },
  flour: { base: "g", perBase: 1 / 1e3 },
  sugar: { base: "g", perBase: 1.2 / 1e3 },
  "olive oil": { base: "ml", perBase: 9 / 1e3 },
  "vegetable stock": { base: "ml", perBase: 2 / 1e3 },
  "oat milk": { base: "ml", perBase: 2 / 1e3 },
  "apple juice": { base: "ml", perBase: 1.8 / 1e3 },
  apples: { base: "g", perBase: 2.5 / 1e3 },
  oranges: { base: "g", perBase: 2 / 1e3 },
  cranberries: { base: "g", perBase: 12 / 1e3 },
  chickpeas: { base: "g", perBase: 3 / 1e3 },
  "cocoa powder": { base: "g", perBase: 12 / 1e3 },
  "dark chocolate": { base: "g", perBase: 14 / 1e3 },
  cinnamon: { base: "g", perBase: 30 / 1e3 },
  garlic: { base: "unit", perBase: 0.4 },
  lemons: { base: "unit", perBase: 0.4 },
  "corn tortillas": { base: "unit", perBase: 0.15 },
  eggs: { base: "unit", perBase: 0.3 },
  "spiced tea bags": { base: "unit", perBase: 0.2 },
  rosemary: { base: "g", perBase: 25 / 1e3 },
  "maple syrup": { base: "ml", perBase: 20 / 1e3 },
  "coconut yogurt": { base: "g", perBase: 8 / 1e3 },
  butter: { base: "g", perBase: 10 / 1e3 },
  walnuts: { base: "g", perBase: 20 / 1e3 },
  "pumpkin seeds": { base: "g", perBase: 15 / 1e3 },
  "red cabbage": { base: "g", perBase: 2 / 1e3 }
}, Su = { g: 5 / 1e3, ml: 3 / 1e3, unit: 0.6 };
function Ou(e, t, n) {
  const r = qe(e);
  let o = Fe[r];
  if (!o || o.base !== n) {
    const i = Object.keys(Fe).filter((s) => Fe[s].base === n && ` ${r} `.includes(` ${s} `)).sort((s, c) => c.length - s.length)[0];
    o = i ? Fe[i] : void 0;
  }
  return o && o.base === n ? { cost: he(o.perBase * t), source: "table" } : { cost: he(Su[n] * t), source: "fallback" };
}
function Eu(e, t) {
  return t === "g" && e >= 1e3 ? { quantity: kn(e / 1e3), unit: "kg" } : t === "ml" && e >= 1e3 ? { quantity: kn(e / 1e3), unit: "l" } : t === "unit" ? { quantity: Math.ceil(he(e)), unit: "unit" } : { quantity: he(e), unit: t };
}
function kn(e) {
  return Math.round(e * 1e3) / 1e3;
}
function he(e) {
  return Math.round(e * 100) / 100;
}
const Iu = {
  coordinator: "boohood-event-coordinator",
  "recipe-witch": "boohood-recipe-witch",
  "magic-shield": "boohood-magic-shield",
  "event-ghost": "boohood-event-ghost",
  "shopping-goblin": "boohood-shopping-goblin",
  "seasonal-designer": "boohood-seasonal-designer"
}, Ue = {
  coordinator: { label: "Event Coordinator", icon: "🧭", role: "Runs the crew and assembles the plan" },
  "recipe-witch": { label: "Recipe Witch", icon: "🧙", role: "Proposes the seasonal menu" },
  "magic-shield": { label: "Magic Shield", icon: "🛡️", role: "Checks every dish against declared allergens" },
  "event-ghost": { label: "Event Ghost", icon: "👻", role: "Plans the timeline and volunteer roles" },
  "shopping-goblin": { label: "Shopping Goblin", icon: "🛒", role: "Builds the shopping list and checks the budget" },
  "seasonal-designer": { label: "Seasonal Designer", icon: "🎨", role: "Writes the invitation and visual direction" }
}, $e = ["coordinator", "recipe-witch", "magic-shield", "event-ghost", "shopping-goblin", "seasonal-designer"];
function $n(e) {
  const n = [...e.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map((i) => i[1]).reverse(), r = e.indexOf("{"), o = e.lastIndexOf("}");
  r >= 0 && o > r && n.push(e.slice(r, o + 1));
  for (const i of n)
    try {
      return JSON.parse(i.trim());
    } catch {
    }
}
function Au(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e) n.set(r.course, (n.get(r.course) ?? 0) + 1);
  return e.map((r) => wu(r, Math.ceil(t / (n.get(r.course) ?? 1) * 1.1)));
}
function Cu(e, t) {
  const n = e.declaredAllergens.length ? e.declaredAllergens.map((r) => _t[r]).join(", ") : "none declared";
  return [
    `Event: ${e.title}`,
    `Theme: ${t.brand} ${t.emoji} (${e.theme})`,
    `Guests: ${e.guests}`,
    `Budget: ${e.budget.amount} ${e.budget.currency}`,
    `Duration: ${e.durationHours} hours`,
    `Vegetarian options: ${e.vegetarianOptions ? "yes" : "no"}`,
    `Declared allergens: ${n}`,
    e.notes ? `Notes: ${e.notes}` : ""
  ].filter(Boolean).join(`
`);
}
const Pu = Q({
  reviews: fe(Q({ recipeId: U(), status: mu, note: U().optional() }))
});
async function Zu(e, t, n = () => {
}, r) {
  const o = fu.parse(e), i = uu(o.theme), s = Cu(o, i), c = new Map(
    $e.map((v) => [v, { agent: v, status: v === "coordinator" ? "Running" : "Waiting", summary: "", source: "crew" }])
  ), a = {}, d = () => n($e.map((v) => ({ ...c.get(v) }))), u = (v, R) => {
    c.set(v, { ...c.get(v), ...R }), d();
  }, l = () => (/* @__PURE__ */ new Date()).toISOString();
  async function f(v, R) {
    if (r != null && r.aborted) {
      u(v, { status: "Cancelled", summary: "Cancelled before start." });
      return;
    }
    u(v, { status: "Running", startedAt: l() });
    try {
      const P = await t(v, R, r);
      return a[v] = P, P;
    } catch (P) {
      const re = r == null ? void 0 : r.aborted, Ae = (P == null ? void 0 : P.name) === "ApprovalRequiredError";
      u(v, {
        status: re ? "Cancelled" : Ae ? "Requires review" : "Failed",
        finishedAt: l(),
        error: re ? void 0 : String((P == null ? void 0 : P.message) ?? P)
      });
      return;
    }
  }
  d();
  let p = "crew", m;
  const b = await f("recipe-witch", `${s}

Propose the menu now. Return the JSON block exactly as specified.`);
  if (b !== void 0) {
    const v = pu.safeParse($n(b));
    v.success ? (m = v.data.recipes.map((R) => zr.parse({ ...R, source: "ai" })), u("recipe-witch", { status: "Completed", finishedAt: l(), summary: `${m.length} dishes proposed.` })) : u("recipe-witch", { status: "Requires review", finishedAt: l(), summary: "The reply had no valid menu JSON. Using the synthetic catalog." });
  }
  m || (p = "catalog", m = cu(o.theme), b === void 0 && u("recipe-witch", { summary: "Agent unavailable. Using the synthetic catalog.", source: "deterministic" }));
  const y = Au(m, o.guests);
  let _ = _u(y, o.declaredAllergens);
  const z = [
    s,
    "",
    "Menu with ingredients and the deterministic verdicts (you may keep or raise a status, never lower it):",
    "```json",
    JSON.stringify(y.map((v, R) => ({ id: v.id, name: v.name, ingredients: v.ingredients.map((P) => P.name), deterministic: _[R].status })), null, 1),
    "```"
  ].join(`
`), g = await f("magic-shield", z);
  if (g !== void 0) {
    const v = Pu.safeParse($n(g));
    if (v.success) {
      const R = new Map(v.data.reviews.map((P) => [P.recipeId, P]));
      _ = _.map((P) => {
        var re, Ae;
        return vu(P, (re = R.get(P.recipeId)) == null ? void 0 : re.status, (Ae = R.get(P.recipeId)) == null ? void 0 : Ae.note);
      });
    }
  }
  const S = _.filter((v) => v.status !== "NO_DECLARED_CONFLICT").length, N = c.get("magic-shield").status === "Running" ? S > 0 ? "Requires review" : "Completed" : c.get("magic-shield").status;
  u("magic-shield", {
    status: N,
    finishedAt: l(),
    summary: `${_.length} dishes checked deterministically, ${S} need attention.`,
    source: g === void 0 ? "deterministic" : "crew"
  });
  const ne = $u(y), I = zu(ne, o.budget.amount, o.budget.currency), E = y.map((v, R) => `- ${v.name} (${v.course}, serves ${v.servings}): ${_[R].status}`).join(`
`), x = ne.map((v) => `- ${v.name}: ${v.quantity} ${v.unit}${v.estimatedCost !== null ? ` (~${v.estimatedCost} ${o.budget.currency})` : ""}`).join(`
`);
  await Promise.all([
    f("event-ghost", `${s}

Menu:
${E}

Plan the timeline, roles, decorations and the allergen-label task.`).then((v) => {
      v !== void 0 && u("event-ghost", { status: "Completed", finishedAt: l(), summary: "Timeline and roles ready." });
    }),
    f("shopping-goblin", `${s}

Consolidated list (deterministic):
${x}

Estimated total: ${I.estimatedTotal} ${I.currency} of ${I.budget}. Group by aisle, check the budget and suggest allergen-safe swaps if needed.`).then((v) => {
      v !== void 0 && u("shopping-goblin", { status: I.withinBudget ? "Completed" : "Requires review", finishedAt: l(), summary: `${ne.length} items, ~${I.estimatedTotal} ${I.currency}.` });
    }),
    f("seasonal-designer", `${s}

Write the invitation and the visual direction for ${i.brand}.`).then((v) => {
      v !== void 0 && u("seasonal-designer", { status: "Completed", finishedAt: l(), summary: "Invitation ready." });
    })
  ]);
  const ae = $e.filter((v) => v !== "coordinator").map((v) => c.get(v).status), V = r != null && r.aborted ? "Cancelled" : ae.every((v) => v === "Failed" || v === "Cancelled") ? "Failed" : ae.some((v) => v !== "Completed") ? "Requires review" : "Completed";
  return u("coordinator", {
    status: V,
    finishedAt: l(),
    source: "deterministic",
    summary: `Plan for ${o.guests} guests assembled. ${S} dish(es) flagged by Magic Shield.`
  }), {
    request: o,
    theme: i,
    recipes: y,
    verdicts: _,
    shopping: ne,
    budget: I,
    agents: $e.map((v) => c.get(v)),
    narratives: a,
    menuSource: p,
    disclaimer: Or,
    generatedAt: l()
  };
}
function Tu(e) {
  var r;
  const t = e, n = (t == null ? void 0 : t.messages) ?? (t == null ? void 0 : t.history) ?? ((r = t == null ? void 0 : t.slot) == null ? void 0 : r.messages) ?? [];
  for (let o = n.length - 1; o >= 0; o--) {
    const i = n[o];
    if (i.role === "assistant" || i.role === "agent") {
      const s = typeof i.content == "string" ? i.content : typeof i.text == "string" ? i.text : Nu(i.content);
      if (s && s.trim()) return s;
    }
  }
}
function Nu(e) {
  return Array.isArray(e) ? e.map((t) => typeof t == "string" ? t : typeof (t == null ? void 0 : t.text) == "string" ? t.text : "").join("") : "";
}
class ju extends Error {
  constructor(t) {
    super(`Waiting for a tool approval in Crew session "${t}". Open it from Chat to approve or reject.`), this.session = t, this.name = "ApprovalRequiredError";
  }
}
function Ru(e) {
  var n;
  const t = e;
  return !!((t == null ? void 0 : t.pending_approval) ?? ((n = t == null ? void 0 : t.slot) == null ? void 0 : n.pending_approval));
}
function Du(e) {
  var n;
  const t = e;
  return !!((t == null ? void 0 : t.running) ?? ((n = t == null ? void 0 : t.slot) == null ? void 0 : n.running) ?? (t == null ? void 0 : t.busy) ?? (t == null ? void 0 : t.status) === "running");
}
const Fu = (e, t) => new Promise((n, r) => {
  const o = setTimeout(n, e);
  t == null || t.addEventListener("abort", () => {
    clearTimeout(o), r(new DOMException("Cancelled", "AbortError"));
  });
});
function Mu(e, t, n = 6 * 6e4, r = 2e4) {
  return async (o, i, s) => {
    const c = await e.post("/api/chat/slots", {
      name: `boohood-${t}-${o}`,
      agent: Iu[o],
      title: `BooHood Event Crew · ${o}`
    }), a = String(c.key ?? c.name ?? c.slot ?? c.id ?? "");
    if (!a) throw new Error("Crew did not return a session key.");
    await (await e.raw("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slot: a, message: i }),
      signal: s
    })).text().catch(() => "");
    const u = Date.now() + n;
    let l = null;
    for (; ; ) {
      const f = await e.get(`/api/chat/slots/${encodeURIComponent(a)}`), p = Tu(f);
      if (!Du(f) && p) return p;
      if (Ru(f)) {
        if (l ?? (l = Date.now()), Date.now() - l > r) throw new ju(a);
      } else
        l = null;
      if (Date.now() > u) throw new Error(`${o} timed out.`);
      await Fu(2e3, s);
    }
  };
}
function Lu(e) {
  return JSON.stringify(e, null, 2);
}
function xu(e) {
  const { request: t, theme: n } = e, r = t.declaredAllergens.map((i) => _t[i]).join(", ") || "none declared", o = [
    `# ${n.emoji} ${t.title}`,
    "",
    `**${n.brand}** · ${t.guests} guests · ${t.durationHours} h · budget ${t.budget.amount} ${t.budget.currency}`,
    "",
    `Declared allergens: ${r}. Vegetarian options: ${t.vegetarianOptions ? "yes" : "no"}.`,
    "",
    `> ${e.disclaimer}`,
    "",
    "## Crew",
    "",
    "| Agent | Status | Source | Summary |",
    "|---|---|---|---|",
    ...e.agents.map((i) => `| ${Ue[i.agent].label} | ${i.status} | ${i.source} | ${Me(i.summary || i.error || "")} |`),
    "",
    `## Menu and Magic Shield (${e.menuSource === "crew" ? "proposed by the Recipe Witch" : "synthetic catalog"})`,
    "",
    "| Dish | Course | Serves | Status | Reason |",
    "|---|---|---|---|---|",
    ...e.recipes.map((i, s) => {
      const c = e.verdicts[s];
      return `| ${Me(i.name)}${i.vegetarian ? " (V)" : ""} | ${i.course} | ${i.servings} | ${vt[c.status].icon} ${c.status} | ${Me(c.reason)} |`;
    }),
    "",
    "## Shopping list",
    "",
    "| Item | Quantity | Est. cost |",
    "|---|---|---|",
    ...e.shopping.map((i) => `| ${Me(i.name)} | ${i.quantity} ${i.unit} | ${i.estimatedCost === null ? "n/a" : `${i.estimatedCost} ${t.budget.currency}`} |`),
    "",
    `Estimated total: **${e.budget.estimatedTotal} ${e.budget.currency}** of ${e.budget.budget} (${e.budget.withinBudget ? "within budget" : "over budget"}). Prices are synthetic estimates${e.budget.fallbackPriced.length ? `; generic price used for: ${e.budget.fallbackPriced.join(", ")}` : ""}${e.budget.unpriced.length ? `; unpriced: ${e.budget.unpriced.join(", ")}` : ""}.`,
    ""
  ];
  for (const [i, s] of [["event-ghost", "Timeline and roles"], ["shopping-goblin", "Shopping Goblin notes"], ["seasonal-designer", "Invitation"], ["magic-shield", "Magic Shield review notes"]]) {
    const c = e.narratives[i];
    c && o.push(`## ${s}`, "", c.trim(), "");
  }
  return o.push("---", "", `Generated by BooHood Event Crew on ${e.generatedAt}.`, ""), o.join(`
`);
}
function Me(e) {
  return e.replace(/\|/g, "\\|").replace(/\n/g, " ");
}
const ct = {
  christmas: {
    theme: "christmas",
    title: "Christmas Neighbourhood Celebration",
    guests: 30,
    budget: { amount: 250, currency: "EUR" },
    durationHours: 4,
    vegetarianOptions: !0,
    declaredAllergens: ["gluten", "tree_nuts"],
    notes: "Courtyard of the building, families with children."
  },
  halloween: {
    theme: "halloween",
    title: "Halloween Street Party",
    guests: 40,
    budget: { amount: 200, currency: "EUR" },
    durationHours: 3,
    vegetarianOptions: !0,
    declaredAllergens: ["gluten", "milk", "peanuts"],
    notes: "Costume parade at 18:00."
  }
}, Bu = {
  Ready: "muted",
  Waiting: "muted",
  Running: "aim",
  Completed: "ok",
  Failed: "err",
  Cancelled: "muted",
  "Requires review": "warn"
}, Uu = {
  Ready: "○",
  Waiting: "⏳",
  Running: "▶",
  Completed: "✓",
  Failed: "✕",
  Cancelled: "⊘",
  "Requires review": "!"
}, qu = {
  DECLARED_CONFLICT: "err",
  POSSIBLE_CONFLICT: "warn",
  INFORMATION_MISSING: "warn",
  NO_DECLARED_CONFLICT: "ok"
}, ut = (e) => ({ display: "grid", gap: 12, gridTemplateColumns: `repeat(auto-fit, minmax(${e}px, 1fr))` }), ue = { display: "flex", flexDirection: "column", gap: 4, fontSize: 13 }, zn = { width: "100%", borderCollapse: "collapse", fontSize: 13 }, F = { textAlign: "left", padding: "6px 8px", borderBottom: "1px solid var(--border, rgba(127,127,127,.25))", verticalAlign: "top" };
function Ju() {
  return $e.map((e) => ({ agent: e, status: "Ready", summary: "", source: "crew" }));
}
function Sn(e, t, n) {
  const r = URL.createObjectURL(new Blob([n], { type: t })), o = document.createElement("a");
  o.href = r, o.download = e, o.click(), setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
function Vu() {
  const e = Er(), t = Ir(), [n, r] = ve(ct.christmas), [o, i] = ve(Ju), [s, c] = ve(null), [a, d] = ve(!1), [u, l] = ve(null), f = Zr(null), p = Be[n.theme], m = Tr(() => s ? xu(s) : "", [s]), b = (g) => r((S) => ({ ...S, ...g })), y = (g) => b({ declaredAllergens: n.declaredAllergens.includes(g) ? n.declaredAllergens.filter((S) => S !== g) : [...n.declaredAllergens, g] });
  async function _() {
    l(null), c(null), d(!0);
    const g = new AbortController();
    f.current = g;
    try {
      const S = Date.now().toString(36), N = await Zu(n, Mu(e, S), i, g.signal);
      c(N), t(`${N.theme.brand} plan ready`, { type: "success" });
    } catch (S) {
      const N = S instanceof Error ? S.message : String(S);
      l(N), t("The crew could not finish the plan", { type: "error" });
    } finally {
      d(!1), f.current = null;
    }
  }
  const z = n.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "event";
  return /* @__PURE__ */ $(Nt, { children: [
    /* @__PURE__ */ k("style", { children: "@media (prefers-reduced-motion: reduce){.bh-crew *{animation:none!important;transition:none!important}}" }),
    /* @__PURE__ */ k(
      Ar,
      {
        title: /* @__PURE__ */ $("span", { children: [
          p.emoji,
          " BooHood Event Crew"
        ] }),
        subtitle: "AI-powered community celebrations. One crew. Endless possibilities."
      }
    ),
    /* @__PURE__ */ $("div", { className: "bh-crew px-6 pb-8 overflow-y-auto flex-1 min-h-0", style: { display: "grid", gap: 16, alignContent: "start", gridAutoRows: "max-content" }, children: [
      /* @__PURE__ */ $("p", { role: "note", style: { fontSize: 13, margin: 0, padding: "8px 12px", borderLeft: "4px solid currentColor" }, children: [
        /* @__PURE__ */ k("strong", { children: "Dietary awareness only." }),
        " ",
        Or
      ] }),
      /* @__PURE__ */ $(be, { children: [
        /* @__PURE__ */ k(ye, { children: "1. Describe the celebration" }),
        /* @__PURE__ */ $("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }, children: [
          /* @__PURE__ */ k(ce, { onClick: () => r(ct.christmas), disabled: a, children: "🎄 Christmas demo" }),
          /* @__PURE__ */ k(ce, { onClick: () => r(ct.halloween), disabled: a, children: "🎃 Halloween demo" })
        ] }),
        /* @__PURE__ */ $("div", { style: ut(180), children: [
          /* @__PURE__ */ $("label", { style: ue, children: [
            "Theme",
            /* @__PURE__ */ k("select", { value: n.theme, onChange: (g) => b({ theme: g.target.value }), disabled: a, style: { padding: 6 }, children: kr.map((g) => /* @__PURE__ */ $("option", { value: g, children: [
              Be[g].emoji,
              " ",
              Be[g].brand,
              " (",
              g,
              ")"
            ] }, g)) })
          ] }),
          /* @__PURE__ */ $("label", { style: ue, children: [
            "Event name",
            /* @__PURE__ */ k(Ce, { value: n.title, onChange: (g) => b({ title: g.target.value }), disabled: a, maxLength: 120 })
          ] }),
          /* @__PURE__ */ $("label", { style: ue, children: [
            "Guests",
            /* @__PURE__ */ k(Ce, { type: "number", min: 2, max: 500, value: n.guests, onChange: (g) => b({ guests: Number(g.target.value) }), disabled: a })
          ] }),
          /* @__PURE__ */ $("label", { style: ue, children: [
            "Budget (",
            n.budget.currency,
            ")",
            /* @__PURE__ */ k(Ce, { type: "number", min: 1, value: n.budget.amount, onChange: (g) => b({ budget: { ...n.budget, amount: Number(g.target.value) } }), disabled: a })
          ] }),
          /* @__PURE__ */ $("label", { style: ue, children: [
            "Duration (hours)",
            /* @__PURE__ */ k(Ce, { type: "number", min: 1, max: 24, value: n.durationHours, onChange: (g) => b({ durationHours: Number(g.target.value) }), disabled: a })
          ] }),
          /* @__PURE__ */ $("div", { style: ue, children: [
            "Vegetarian options",
            /* @__PURE__ */ k(Cr, { checked: n.vegetarianOptions, onChange: (g) => b({ vegetarianOptions: g }), disabled: a, label: "Vegetarian options" })
          ] })
        ] }),
        /* @__PURE__ */ $("fieldset", { style: { border: 0, padding: 0, marginTop: 12 }, disabled: a, children: [
          /* @__PURE__ */ k("legend", { style: { fontSize: 13, marginBottom: 6 }, children: "Declared allergens (from neighbours, no names)" }),
          /* @__PURE__ */ k("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: On.map((g) => /* @__PURE__ */ $("label", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, minHeight: 32 }, children: [
            /* @__PURE__ */ k("input", { type: "checkbox", checked: n.declaredAllergens.includes(g), onChange: () => y(g) }),
            _t[g]
          ] }, g)) })
        ] }),
        /* @__PURE__ */ $("div", { style: { display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ k(ce, { primary: !0, busy: a, onClick: _, children: "👻 Assemble my Crew" }),
          a && /* @__PURE__ */ k(ce, { danger: !0, onClick: () => {
            var g;
            return (g = f.current) == null ? void 0 : g.abort();
          }, children: "Cancel" })
        ] }),
        u && /* @__PURE__ */ $("p", { role: "alert", style: { marginTop: 8 }, children: [
          "✕ ",
          u
        ] })
      ] }),
      /* @__PURE__ */ $(be, { children: [
        /* @__PURE__ */ k(ye, { children: "2. Your crew" }),
        /* @__PURE__ */ k("div", { style: ut(220), "aria-live": "polite", children: o.map((g) => /* @__PURE__ */ $("div", { style: { border: "1px solid var(--border, rgba(127,127,127,.3))", borderRadius: 10, padding: 12 }, children: [
          /* @__PURE__ */ $("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ $("strong", { children: [
              Ue[g.agent].icon,
              " ",
              Ue[g.agent].label
            ] }),
            /* @__PURE__ */ $(jt, { variant: Bu[g.status], children: [
              Uu[g.status],
              " ",
              g.status
            ] })
          ] }),
          /* @__PURE__ */ k("div", { style: { fontSize: 12, opacity: 0.8, marginTop: 4 }, children: Ue[g.agent].role }),
          (g.summary || g.error) && /* @__PURE__ */ k("div", { style: { fontSize: 13, marginTop: 6 }, children: g.error ? `Error: ${g.error}` : g.summary }),
          g.source === "deterministic" && g.status !== "Ready" && /* @__PURE__ */ k("div", { style: { fontSize: 11, marginTop: 4 }, children: "Local rules" })
        ] }, g.agent)) })
      ] }),
      s && /* @__PURE__ */ $(Nt, { children: [
        /* @__PURE__ */ $("div", { style: ut(150), children: [
          /* @__PURE__ */ k(Pe, { label: "Guests", value: s.request.guests }),
          /* @__PURE__ */ k(Pe, { label: "Dishes", value: s.recipes.length }),
          /* @__PURE__ */ k(Pe, { label: "Flagged dishes", value: s.verdicts.filter((g) => g.status !== "NO_DECLARED_CONFLICT").length }),
          /* @__PURE__ */ k(Pe, { label: `Estimate (${s.budget.currency})`, value: `${s.budget.estimatedTotal} / ${s.budget.budget}`, accent: !0 })
        ] }),
        /* @__PURE__ */ $(be, { children: [
          /* @__PURE__ */ k(ye, { children: "3. Menu and Magic Shield" }),
          /* @__PURE__ */ $("p", { style: { fontSize: 12, marginTop: 0 }, children: [
            "Menu source: ",
            s.menuSource === "crew" ? "Recipe Witch agent" : "synthetic catalog (agent unavailable)",
            ". Statuses come from deterministic rules; an AI review can only raise them."
          ] }),
          /* @__PURE__ */ k("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ $("table", { style: zn, children: [
            /* @__PURE__ */ k("thead", { children: /* @__PURE__ */ $("tr", { children: [
              /* @__PURE__ */ k("th", { style: F, children: "Dish" }),
              /* @__PURE__ */ k("th", { style: F, children: "Serves" }),
              /* @__PURE__ */ k("th", { style: F, children: "Magic Shield" }),
              /* @__PURE__ */ k("th", { style: F, children: "Reason" })
            ] }) }),
            /* @__PURE__ */ k("tbody", { children: s.recipes.map((g, S) => {
              const N = s.verdicts[S];
              return /* @__PURE__ */ $("tr", { children: [
                /* @__PURE__ */ $("td", { style: F, children: [
                  g.name,
                  g.vegetarian ? " (V)" : "",
                  /* @__PURE__ */ k("div", { style: { fontSize: 11, opacity: 0.8 }, children: g.course })
                ] }),
                /* @__PURE__ */ k("td", { style: F, children: g.servings }),
                /* @__PURE__ */ k("td", { style: F, children: /* @__PURE__ */ $(jt, { variant: qu[N.status], title: N.status, children: [
                  vt[N.status].icon,
                  " ",
                  vt[N.status].label
                ] }) }),
                /* @__PURE__ */ k("td", { style: F, children: N.reason })
              ] }, g.id);
            }) })
          ] }) })
        ] }),
        /* @__PURE__ */ $(be, { children: [
          /* @__PURE__ */ k(ye, { children: "4. Shopping list" }),
          /* @__PURE__ */ $("p", { style: { fontSize: 13, marginTop: 0 }, children: [
            s.budget.withinBudget ? "✓ Within budget" : "! Over budget",
            ": about ",
            s.budget.estimatedTotal,
            " ",
            s.budget.currency,
            " of ",
            s.budget.budget,
            ". Prices are synthetic estimates",
            s.budget.fallbackPriced.length ? `; ${s.budget.fallbackPriced.length} item(s) use a generic per-kg, per-litre or per-unit price` : "",
            "."
          ] }),
          /* @__PURE__ */ k("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ $("table", { style: zn, children: [
            /* @__PURE__ */ k("thead", { children: /* @__PURE__ */ $("tr", { children: [
              /* @__PURE__ */ k("th", { style: F, children: "Item" }),
              /* @__PURE__ */ k("th", { style: F, children: "Quantity" }),
              /* @__PURE__ */ k("th", { style: F, children: "Estimate" })
            ] }) }),
            /* @__PURE__ */ k("tbody", { children: s.shopping.map((g) => /* @__PURE__ */ $("tr", { children: [
              /* @__PURE__ */ k("td", { style: F, children: g.name }),
              /* @__PURE__ */ $("td", { style: F, children: [
                g.quantity,
                " ",
                g.unit
              ] }),
              /* @__PURE__ */ k("td", { style: F, children: g.estimatedCost === null ? "n/a" : `${g.estimatedCost} ${s.budget.currency}` })
            ] }, g.name + g.unit)) })
          ] }) })
        ] }),
        /* @__PURE__ */ $(be, { children: [
          /* @__PURE__ */ k(ye, { children: "5. Full plan" }),
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ k(ce, { onClick: () => Sn(`${z}.md`, "text/markdown", m), children: "⬇ Export Markdown" }),
            /* @__PURE__ */ k(ce, { onClick: () => Sn(`${z}.json`, "application/json", Lu(s)), children: "⬇ Export JSON" })
          ] }),
          /* @__PURE__ */ k(Pr, { content: m })
        ] })
      ] })
    ] })
  ] });
}
export {
  Vu as default
};
