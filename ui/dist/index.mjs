import { jsxs as b, Fragment as Ue, jsx as y } from "react/jsx-runtime";
import { useAppApi as Rt, useNotify as Et } from "@kirocrew/app-sdk";
import { PageHeader as Nt, Card as ce, CardTitle as de, Btn as X, Input as be, Toggle as It, Badge as We, StatCard as ke, MarkdownRenderer as jt } from "@kirocrew/app-sdk/ui";
import { useState as le, useRef as Zt, useMemo as Bt } from "react";
const yt = [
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
], Ve = {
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
}, Lt = {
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
}, Mt = {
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
}, qt = {
  gluten: ["gluten-free", "gluten free"],
  milk: ["dairy-free", "dairy free", "plant-based", "oat milk", "soy milk", "almond milk", "rice milk", "coconut milk", "coconut yogurt", "coconut cream"],
  eggs: ["egg-free", "egg free"],
  tree_nuts: ["nut-free", "nut free"],
  peanuts: ["nut-free", "nut free", "peanut-free"],
  soy: ["soy-free", "soy free"]
}, Dt = ["store-bought", "ready-made", "processed", "sauce", "mix", "seasoning", "topping", "filling", "spread", "snacks"];
function Te(n) {
  return n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
}
function xe(n, e) {
  const t = ` ${Te(n)} `, s = Te(e);
  return s ? t.includes(` ${s} `) : !1;
}
var w;
(function(n) {
  n.assertEqual = (r) => {
  };
  function e(r) {
  }
  n.assertIs = e;
  function t(r) {
    throw new Error();
  }
  n.assertNever = t, n.arrayToEnum = (r) => {
    const a = {};
    for (const i of r)
      a[i] = i;
    return a;
  }, n.getValidEnumValues = (r) => {
    const a = n.objectKeys(r).filter((o) => typeof r[r[o]] != "number"), i = {};
    for (const o of a)
      i[o] = r[o];
    return n.objectValues(i);
  }, n.objectValues = (r) => n.objectKeys(r).map(function(a) {
    return r[a];
  }), n.objectKeys = typeof Object.keys == "function" ? (r) => Object.keys(r) : (r) => {
    const a = [];
    for (const i in r)
      Object.prototype.hasOwnProperty.call(r, i) && a.push(i);
    return a;
  }, n.find = (r, a) => {
    for (const i of r)
      if (a(i))
        return i;
  }, n.isInteger = typeof Number.isInteger == "function" ? (r) => Number.isInteger(r) : (r) => typeof r == "number" && Number.isFinite(r) && Math.floor(r) === r;
  function s(r, a = " | ") {
    return r.map((i) => typeof i == "string" ? `'${i}'` : i).join(a);
  }
  n.joinValues = s, n.jsonStringifyReplacer = (r, a) => typeof a == "bigint" ? a.toString() : a;
})(w || (w = {}));
var Ge;
(function(n) {
  n.mergeShapes = (e, t) => ({
    ...e,
    ...t
    // second overwrites first
  });
})(Ge || (Ge = {}));
const f = w.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), V = (n) => {
  switch (typeof n) {
    case "undefined":
      return f.undefined;
    case "string":
      return f.string;
    case "number":
      return Number.isNaN(n) ? f.nan : f.number;
    case "boolean":
      return f.boolean;
    case "function":
      return f.function;
    case "bigint":
      return f.bigint;
    case "symbol":
      return f.symbol;
    case "object":
      return Array.isArray(n) ? f.array : n === null ? f.null : n.then && typeof n.then == "function" && n.catch && typeof n.catch == "function" ? f.promise : typeof Map < "u" && n instanceof Map ? f.map : typeof Set < "u" && n instanceof Set ? f.set : typeof Date < "u" && n instanceof Date ? f.date : f.object;
    default:
      return f.unknown;
  }
}, c = w.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class P extends Error {
  get errors() {
    return this.issues;
  }
  constructor(e) {
    super(), this.issues = [], this.addIssue = (s) => {
      this.issues = [...this.issues, s];
    }, this.addIssues = (s = []) => {
      this.issues = [...this.issues, ...s];
    };
    const t = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e;
  }
  format(e) {
    const t = e || function(a) {
      return a.message;
    }, s = { _errors: [] }, r = (a) => {
      for (const i of a.issues)
        if (i.code === "invalid_union")
          i.unionErrors.map(r);
        else if (i.code === "invalid_return_type")
          r(i.returnTypeError);
        else if (i.code === "invalid_arguments")
          r(i.argumentsError);
        else if (i.path.length === 0)
          s._errors.push(t(i));
        else {
          let o = s, d = 0;
          for (; d < i.path.length; ) {
            const m = i.path[d];
            d === i.path.length - 1 ? (o[m] = o[m] || { _errors: [] }, o[m]._errors.push(t(i))) : o[m] = o[m] || { _errors: [] }, o = o[m], d++;
          }
        }
    };
    return r(this), s;
  }
  static assert(e) {
    if (!(e instanceof P))
      throw new Error(`Not a ZodError: ${e}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, w.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(e = (t) => t.message) {
    const t = {}, s = [];
    for (const r of this.issues)
      if (r.path.length > 0) {
        const a = r.path[0];
        t[a] = t[a] || [], t[a].push(e(r));
      } else
        s.push(e(r));
    return { formErrors: s, fieldErrors: t };
  }
  get formErrors() {
    return this.flatten();
  }
}
P.create = (n) => new P(n);
const Be = (n, e) => {
  let t;
  switch (n.code) {
    case c.invalid_type:
      n.received === f.undefined ? t = "Required" : t = `Expected ${n.expected}, received ${n.received}`;
      break;
    case c.invalid_literal:
      t = `Invalid literal value, expected ${JSON.stringify(n.expected, w.jsonStringifyReplacer)}`;
      break;
    case c.unrecognized_keys:
      t = `Unrecognized key(s) in object: ${w.joinValues(n.keys, ", ")}`;
      break;
    case c.invalid_union:
      t = "Invalid input";
      break;
    case c.invalid_union_discriminator:
      t = `Invalid discriminator value. Expected ${w.joinValues(n.options)}`;
      break;
    case c.invalid_enum_value:
      t = `Invalid enum value. Expected ${w.joinValues(n.options)}, received '${n.received}'`;
      break;
    case c.invalid_arguments:
      t = "Invalid function arguments";
      break;
    case c.invalid_return_type:
      t = "Invalid function return type";
      break;
    case c.invalid_date:
      t = "Invalid date";
      break;
    case c.invalid_string:
      typeof n.validation == "object" ? "includes" in n.validation ? (t = `Invalid input: must include "${n.validation.includes}"`, typeof n.validation.position == "number" && (t = `${t} at one or more positions greater than or equal to ${n.validation.position}`)) : "startsWith" in n.validation ? t = `Invalid input: must start with "${n.validation.startsWith}"` : "endsWith" in n.validation ? t = `Invalid input: must end with "${n.validation.endsWith}"` : w.assertNever(n.validation) : n.validation !== "regex" ? t = `Invalid ${n.validation}` : t = "Invalid";
      break;
    case c.too_small:
      n.type === "array" ? t = `Array must contain ${n.exact ? "exactly" : n.inclusive ? "at least" : "more than"} ${n.minimum} element(s)` : n.type === "string" ? t = `String must contain ${n.exact ? "exactly" : n.inclusive ? "at least" : "over"} ${n.minimum} character(s)` : n.type === "number" ? t = `Number must be ${n.exact ? "exactly equal to " : n.inclusive ? "greater than or equal to " : "greater than "}${n.minimum}` : n.type === "bigint" ? t = `Number must be ${n.exact ? "exactly equal to " : n.inclusive ? "greater than or equal to " : "greater than "}${n.minimum}` : n.type === "date" ? t = `Date must be ${n.exact ? "exactly equal to " : n.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(n.minimum))}` : t = "Invalid input";
      break;
    case c.too_big:
      n.type === "array" ? t = `Array must contain ${n.exact ? "exactly" : n.inclusive ? "at most" : "less than"} ${n.maximum} element(s)` : n.type === "string" ? t = `String must contain ${n.exact ? "exactly" : n.inclusive ? "at most" : "under"} ${n.maximum} character(s)` : n.type === "number" ? t = `Number must be ${n.exact ? "exactly" : n.inclusive ? "less than or equal to" : "less than"} ${n.maximum}` : n.type === "bigint" ? t = `BigInt must be ${n.exact ? "exactly" : n.inclusive ? "less than or equal to" : "less than"} ${n.maximum}` : n.type === "date" ? t = `Date must be ${n.exact ? "exactly" : n.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(n.maximum))}` : t = "Invalid input";
      break;
    case c.custom:
      t = "Invalid input";
      break;
    case c.invalid_intersection_types:
      t = "Intersection results could not be merged";
      break;
    case c.not_multiple_of:
      t = `Number must be a multiple of ${n.multipleOf}`;
      break;
    case c.not_finite:
      t = "Number must be finite";
      break;
    default:
      t = e.defaultError, w.assertNever(n);
  }
  return { message: t };
};
let Pt = Be;
function zt() {
  return Pt;
}
const Vt = (n) => {
  const { data: e, path: t, errorMaps: s, issueData: r } = n, a = [...t, ...r.path || []], i = {
    ...r,
    path: a
  };
  if (r.message !== void 0)
    return {
      ...r,
      path: a,
      message: r.message
    };
  let o = "";
  const d = s.filter((m) => !!m).slice().reverse();
  for (const m of d)
    o = m(i, { data: e, defaultError: o }).message;
  return {
    ...r,
    path: a,
    message: o
  };
};
function l(n, e) {
  const t = zt(), s = Vt({
    issueData: e,
    data: n.data,
    path: n.path,
    errorMaps: [
      n.common.contextualErrorMap,
      // contextual error map is first priority
      n.schemaErrorMap,
      // then schema-bound map if available
      t,
      // then global override map
      t === Be ? void 0 : Be
      // then global default map
    ].filter((r) => !!r)
  });
  n.common.issues.push(s);
}
class E {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(e, t) {
    const s = [];
    for (const r of t) {
      if (r.status === "aborted")
        return v;
      r.status === "dirty" && e.dirty(), s.push(r.value);
    }
    return { status: e.value, value: s };
  }
  static async mergeObjectAsync(e, t) {
    const s = [];
    for (const r of t) {
      const a = await r.key, i = await r.value;
      s.push({
        key: a,
        value: i
      });
    }
    return E.mergeObjectSync(e, s);
  }
  static mergeObjectSync(e, t) {
    const s = {};
    for (const r of t) {
      const { key: a, value: i } = r;
      if (a.status === "aborted" || i.status === "aborted")
        return v;
      a.status === "dirty" && e.dirty(), i.status === "dirty" && e.dirty(), a.value !== "__proto__" && (typeof i.value < "u" || r.alwaysSet) && (s[a.value] = i.value);
    }
    return { status: e.value, value: s };
  }
}
const v = Object.freeze({
  status: "aborted"
}), ue = (n) => ({ status: "dirty", value: n }), B = (n) => ({ status: "valid", value: n }), Je = (n) => n.status === "aborted", Ye = (n) => n.status === "dirty", te = (n) => n.status === "valid", Oe = (n) => typeof Promise < "u" && n instanceof Promise;
var g;
(function(n) {
  n.errToObj = (e) => typeof e == "string" ? { message: e } : e || {}, n.toString = (e) => typeof e == "string" ? e : e == null ? void 0 : e.message;
})(g || (g = {}));
class U {
  constructor(e, t, s, r) {
    this._cachedPath = [], this.parent = e, this.data = t, this._path = s, this._key = r;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Qe = (n, e) => {
  if (te(e))
    return { success: !0, data: e.value };
  if (!n.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const t = new P(n.common.issues);
      return this._error = t, this._error;
    }
  };
};
function k(n) {
  if (!n)
    return {};
  const { errorMap: e, invalid_type_error: t, required_error: s, description: r } = n;
  if (e && (t || s))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e ? { errorMap: e, description: r } : { errorMap: (i, o) => {
    const { message: d } = n;
    return i.code === "invalid_enum_value" ? { message: d ?? o.defaultError } : typeof o.data > "u" ? { message: d ?? s ?? o.defaultError } : i.code !== "invalid_type" ? { message: o.defaultError } : { message: d ?? t ?? o.defaultError };
  }, description: r };
}
class x {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return V(e.data);
  }
  _getOrReturnCtx(e, t) {
    return t || {
      common: e.parent.common,
      data: e.data,
      parsedType: V(e.data),
      schemaErrorMap: this._def.errorMap,
      path: e.path,
      parent: e.parent
    };
  }
  _processInputParams(e) {
    return {
      status: new E(),
      ctx: {
        common: e.parent.common,
        data: e.data,
        parsedType: V(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    const t = this._parse(e);
    if (Oe(t))
      throw new Error("Synchronous parse encountered promise.");
    return t;
  }
  _parseAsync(e) {
    const t = this._parse(e);
    return Promise.resolve(t);
  }
  parse(e, t) {
    const s = this.safeParse(e, t);
    if (s.success)
      return s.data;
    throw s.error;
  }
  safeParse(e, t) {
    const s = {
      common: {
        issues: [],
        async: (t == null ? void 0 : t.async) ?? !1,
        contextualErrorMap: t == null ? void 0 : t.errorMap
      },
      path: (t == null ? void 0 : t.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: V(e)
    }, r = this._parseSync({ data: e, path: s.path, parent: s });
    return Qe(s, r);
  }
  "~validate"(e) {
    var s, r;
    const t = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: V(e)
    };
    if (!this["~standard"].async)
      try {
        const a = this._parseSync({ data: e, path: [], parent: t });
        return te(a) ? {
          value: a.value
        } : {
          issues: t.common.issues
        };
      } catch (a) {
        (r = (s = a == null ? void 0 : a.message) == null ? void 0 : s.toLowerCase()) != null && r.includes("encountered") && (this["~standard"].async = !0), t.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: e, path: [], parent: t }).then((a) => te(a) ? {
      value: a.value
    } : {
      issues: t.common.issues
    });
  }
  async parseAsync(e, t) {
    const s = await this.safeParseAsync(e, t);
    if (s.success)
      return s.data;
    throw s.error;
  }
  async safeParseAsync(e, t) {
    const s = {
      common: {
        issues: [],
        contextualErrorMap: t == null ? void 0 : t.errorMap,
        async: !0
      },
      path: (t == null ? void 0 : t.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: V(e)
    }, r = this._parse({ data: e, path: s.path, parent: s }), a = await (Oe(r) ? r : Promise.resolve(r));
    return Qe(s, a);
  }
  refine(e, t) {
    const s = (r) => typeof t == "string" || typeof t > "u" ? { message: t } : typeof t == "function" ? t(r) : t;
    return this._refinement((r, a) => {
      const i = e(r), o = () => a.addIssue({
        code: c.custom,
        ...s(r)
      });
      return typeof Promise < "u" && i instanceof Promise ? i.then((d) => d ? !0 : (o(), !1)) : i ? !0 : (o(), !1);
    });
  }
  refinement(e, t) {
    return this._refinement((s, r) => e(s) ? !0 : (r.addIssue(typeof t == "function" ? t(s, r) : t), !1));
  }
  _refinement(e) {
    return new re({
      schema: this,
      typeName: _.ZodEffects,
      effect: { type: "refinement", refinement: e }
    });
  }
  superRefine(e) {
    return this._refinement(e);
  }
  constructor(e) {
    this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (t) => this["~validate"](t)
    };
  }
  optional() {
    return H.create(this, this._def);
  }
  nullable() {
    return ae.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return M.create(this);
  }
  promise() {
    return Ne.create(this, this._def);
  }
  or(e) {
    return Re.create([this, e], this._def);
  }
  and(e) {
    return Ee.create(this, e, this._def);
  }
  transform(e) {
    return new re({
      ...k(this._def),
      schema: this,
      typeName: _.ZodEffects,
      effect: { type: "transform", transform: e }
    });
  }
  default(e) {
    const t = typeof e == "function" ? e : () => e;
    return new qe({
      ...k(this._def),
      innerType: this,
      defaultValue: t,
      typeName: _.ZodDefault
    });
  }
  brand() {
    return new mn({
      typeName: _.ZodBranded,
      type: this,
      ...k(this._def)
    });
  }
  catch(e) {
    const t = typeof e == "function" ? e : () => e;
    return new De({
      ...k(this._def),
      innerType: this,
      catchValue: t,
      typeName: _.ZodCatch
    });
  }
  describe(e) {
    const t = this.constructor;
    return new t({
      ...this._def,
      description: e
    });
  }
  pipe(e) {
    return Fe.create(this, e);
  }
  readonly() {
    return Pe.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const Ft = /^c[^\s-]{8,}$/i, Ht = /^[0-9a-z]+$/, Ut = /^[0-9A-HJKMNP-TV-Z]{26}$/i, Wt = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, Gt = /^[a-z0-9_-]{21}$/i, Jt = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, Yt = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, Qt = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, Xt = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Ie;
const Kt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, en = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, tn = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, nn = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, sn = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, rn = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, vt = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", an = new RegExp(`^${vt}$`);
function _t(n) {
  let e = "[0-5]\\d";
  n.precision ? e = `${e}\\.\\d{${n.precision}}` : n.precision == null && (e = `${e}(\\.\\d+)?`);
  const t = n.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`;
}
function on(n) {
  return new RegExp(`^${_t(n)}$`);
}
function cn(n) {
  let e = `${vt}T${_t(n)}`;
  const t = [];
  return t.push(n.local ? "Z?" : "Z"), n.offset && t.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${t.join("|")})`, new RegExp(`^${e}$`);
}
function dn(n, e) {
  return !!((e === "v4" || !e) && Kt.test(n) || (e === "v6" || !e) && tn.test(n));
}
function ln(n, e) {
  if (!Jt.test(n))
    return !1;
  try {
    const [t] = n.split(".");
    if (!t)
      return !1;
    const s = t.replace(/-/g, "+").replace(/_/g, "/").padEnd(t.length + (4 - t.length % 4) % 4, "="), r = JSON.parse(atob(s));
    return !(typeof r != "object" || r === null || "typ" in r && (r == null ? void 0 : r.typ) !== "JWT" || !r.alg || e && r.alg !== e);
  } catch {
    return !1;
  }
}
function un(n, e) {
  return !!((e === "v4" || !e) && en.test(n) || (e === "v6" || !e) && nn.test(n));
}
class F extends x {
  _parse(e) {
    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== f.string) {
      const a = this._getOrReturnCtx(e);
      return l(a, {
        code: c.invalid_type,
        expected: f.string,
        received: a.parsedType
      }), v;
    }
    const s = new E();
    let r;
    for (const a of this._def.checks)
      if (a.kind === "min")
        e.data.length < a.value && (r = this._getOrReturnCtx(e, r), l(r, {
          code: c.too_small,
          minimum: a.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: a.message
        }), s.dirty());
      else if (a.kind === "max")
        e.data.length > a.value && (r = this._getOrReturnCtx(e, r), l(r, {
          code: c.too_big,
          maximum: a.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: a.message
        }), s.dirty());
      else if (a.kind === "length") {
        const i = e.data.length > a.value, o = e.data.length < a.value;
        (i || o) && (r = this._getOrReturnCtx(e, r), i ? l(r, {
          code: c.too_big,
          maximum: a.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: a.message
        }) : o && l(r, {
          code: c.too_small,
          minimum: a.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: a.message
        }), s.dirty());
      } else if (a.kind === "email")
        Qt.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
          validation: "email",
          code: c.invalid_string,
          message: a.message
        }), s.dirty());
      else if (a.kind === "emoji")
        Ie || (Ie = new RegExp(Xt, "u")), Ie.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
          validation: "emoji",
          code: c.invalid_string,
          message: a.message
        }), s.dirty());
      else if (a.kind === "uuid")
        Wt.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
          validation: "uuid",
          code: c.invalid_string,
          message: a.message
        }), s.dirty());
      else if (a.kind === "nanoid")
        Gt.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
          validation: "nanoid",
          code: c.invalid_string,
          message: a.message
        }), s.dirty());
      else if (a.kind === "cuid")
        Ft.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
          validation: "cuid",
          code: c.invalid_string,
          message: a.message
        }), s.dirty());
      else if (a.kind === "cuid2")
        Ht.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
          validation: "cuid2",
          code: c.invalid_string,
          message: a.message
        }), s.dirty());
      else if (a.kind === "ulid")
        Ut.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
          validation: "ulid",
          code: c.invalid_string,
          message: a.message
        }), s.dirty());
      else if (a.kind === "url")
        try {
          new URL(e.data);
        } catch {
          r = this._getOrReturnCtx(e, r), l(r, {
            validation: "url",
            code: c.invalid_string,
            message: a.message
          }), s.dirty();
        }
      else a.kind === "regex" ? (a.regex.lastIndex = 0, a.regex.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
        validation: "regex",
        code: c.invalid_string,
        message: a.message
      }), s.dirty())) : a.kind === "trim" ? e.data = e.data.trim() : a.kind === "includes" ? e.data.includes(a.value, a.position) || (r = this._getOrReturnCtx(e, r), l(r, {
        code: c.invalid_string,
        validation: { includes: a.value, position: a.position },
        message: a.message
      }), s.dirty()) : a.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : a.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : a.kind === "startsWith" ? e.data.startsWith(a.value) || (r = this._getOrReturnCtx(e, r), l(r, {
        code: c.invalid_string,
        validation: { startsWith: a.value },
        message: a.message
      }), s.dirty()) : a.kind === "endsWith" ? e.data.endsWith(a.value) || (r = this._getOrReturnCtx(e, r), l(r, {
        code: c.invalid_string,
        validation: { endsWith: a.value },
        message: a.message
      }), s.dirty()) : a.kind === "datetime" ? cn(a).test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
        code: c.invalid_string,
        validation: "datetime",
        message: a.message
      }), s.dirty()) : a.kind === "date" ? an.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
        code: c.invalid_string,
        validation: "date",
        message: a.message
      }), s.dirty()) : a.kind === "time" ? on(a).test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
        code: c.invalid_string,
        validation: "time",
        message: a.message
      }), s.dirty()) : a.kind === "duration" ? Yt.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
        validation: "duration",
        code: c.invalid_string,
        message: a.message
      }), s.dirty()) : a.kind === "ip" ? dn(e.data, a.version) || (r = this._getOrReturnCtx(e, r), l(r, {
        validation: "ip",
        code: c.invalid_string,
        message: a.message
      }), s.dirty()) : a.kind === "jwt" ? ln(e.data, a.alg) || (r = this._getOrReturnCtx(e, r), l(r, {
        validation: "jwt",
        code: c.invalid_string,
        message: a.message
      }), s.dirty()) : a.kind === "cidr" ? un(e.data, a.version) || (r = this._getOrReturnCtx(e, r), l(r, {
        validation: "cidr",
        code: c.invalid_string,
        message: a.message
      }), s.dirty()) : a.kind === "base64" ? sn.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
        validation: "base64",
        code: c.invalid_string,
        message: a.message
      }), s.dirty()) : a.kind === "base64url" ? rn.test(e.data) || (r = this._getOrReturnCtx(e, r), l(r, {
        validation: "base64url",
        code: c.invalid_string,
        message: a.message
      }), s.dirty()) : w.assertNever(a);
    return { status: s.value, value: e.data };
  }
  _regex(e, t, s) {
    return this.refinement((r) => e.test(r), {
      validation: t,
      code: c.invalid_string,
      ...g.errToObj(s)
    });
  }
  _addCheck(e) {
    return new F({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  email(e) {
    return this._addCheck({ kind: "email", ...g.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: "url", ...g.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: "emoji", ...g.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: "uuid", ...g.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: "nanoid", ...g.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: "cuid", ...g.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: "cuid2", ...g.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: "ulid", ...g.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: "base64", ...g.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({
      kind: "base64url",
      ...g.errToObj(e)
    });
  }
  jwt(e) {
    return this._addCheck({ kind: "jwt", ...g.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: "ip", ...g.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: "cidr", ...g.errToObj(e) });
  }
  datetime(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: e
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof (e == null ? void 0 : e.precision) > "u" ? null : e == null ? void 0 : e.precision,
      offset: (e == null ? void 0 : e.offset) ?? !1,
      local: (e == null ? void 0 : e.local) ?? !1,
      ...g.errToObj(e == null ? void 0 : e.message)
    });
  }
  date(e) {
    return this._addCheck({ kind: "date", message: e });
  }
  time(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: e
    }) : this._addCheck({
      kind: "time",
      precision: typeof (e == null ? void 0 : e.precision) > "u" ? null : e == null ? void 0 : e.precision,
      ...g.errToObj(e == null ? void 0 : e.message)
    });
  }
  duration(e) {
    return this._addCheck({ kind: "duration", ...g.errToObj(e) });
  }
  regex(e, t) {
    return this._addCheck({
      kind: "regex",
      regex: e,
      ...g.errToObj(t)
    });
  }
  includes(e, t) {
    return this._addCheck({
      kind: "includes",
      value: e,
      position: t == null ? void 0 : t.position,
      ...g.errToObj(t == null ? void 0 : t.message)
    });
  }
  startsWith(e, t) {
    return this._addCheck({
      kind: "startsWith",
      value: e,
      ...g.errToObj(t)
    });
  }
  endsWith(e, t) {
    return this._addCheck({
      kind: "endsWith",
      value: e,
      ...g.errToObj(t)
    });
  }
  min(e, t) {
    return this._addCheck({
      kind: "min",
      value: e,
      ...g.errToObj(t)
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: "max",
      value: e,
      ...g.errToObj(t)
    });
  }
  length(e, t) {
    return this._addCheck({
      kind: "length",
      value: e,
      ...g.errToObj(t)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(e) {
    return this.min(1, g.errToObj(e));
  }
  trim() {
    return new F({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new F({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new F({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((e) => e.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((e) => e.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((e) => e.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((e) => e.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((e) => e.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((e) => e.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((e) => e.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((e) => e.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((e) => e.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((e) => e.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((e) => e.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((e) => e.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((e) => e.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((e) => e.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((e) => e.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((e) => e.kind === "base64url");
  }
  get minLength() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "min" && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxLength() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "max" && (e === null || t.value < e) && (e = t.value);
    return e;
  }
}
F.create = (n) => new F({
  checks: [],
  typeName: _.ZodString,
  coerce: (n == null ? void 0 : n.coerce) ?? !1,
  ...k(n)
});
function hn(n, e) {
  const t = (n.toString().split(".")[1] || "").length, s = (e.toString().split(".")[1] || "").length, r = t > s ? t : s, a = Number.parseInt(n.toFixed(r).replace(".", "")), i = Number.parseInt(e.toFixed(r).replace(".", ""));
  return a % i / 10 ** r;
}
class ne extends x {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(e) {
    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== f.number) {
      const a = this._getOrReturnCtx(e);
      return l(a, {
        code: c.invalid_type,
        expected: f.number,
        received: a.parsedType
      }), v;
    }
    let s;
    const r = new E();
    for (const a of this._def.checks)
      a.kind === "int" ? w.isInteger(e.data) || (s = this._getOrReturnCtx(e, s), l(s, {
        code: c.invalid_type,
        expected: "integer",
        received: "float",
        message: a.message
      }), r.dirty()) : a.kind === "min" ? (a.inclusive ? e.data < a.value : e.data <= a.value) && (s = this._getOrReturnCtx(e, s), l(s, {
        code: c.too_small,
        minimum: a.value,
        type: "number",
        inclusive: a.inclusive,
        exact: !1,
        message: a.message
      }), r.dirty()) : a.kind === "max" ? (a.inclusive ? e.data > a.value : e.data >= a.value) && (s = this._getOrReturnCtx(e, s), l(s, {
        code: c.too_big,
        maximum: a.value,
        type: "number",
        inclusive: a.inclusive,
        exact: !1,
        message: a.message
      }), r.dirty()) : a.kind === "multipleOf" ? hn(e.data, a.value) !== 0 && (s = this._getOrReturnCtx(e, s), l(s, {
        code: c.not_multiple_of,
        multipleOf: a.value,
        message: a.message
      }), r.dirty()) : a.kind === "finite" ? Number.isFinite(e.data) || (s = this._getOrReturnCtx(e, s), l(s, {
        code: c.not_finite,
        message: a.message
      }), r.dirty()) : w.assertNever(a);
    return { status: r.value, value: e.data };
  }
  gte(e, t) {
    return this.setLimit("min", e, !0, g.toString(t));
  }
  gt(e, t) {
    return this.setLimit("min", e, !1, g.toString(t));
  }
  lte(e, t) {
    return this.setLimit("max", e, !0, g.toString(t));
  }
  lt(e, t) {
    return this.setLimit("max", e, !1, g.toString(t));
  }
  setLimit(e, t, s, r) {
    return new ne({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: t,
          inclusive: s,
          message: g.toString(r)
        }
      ]
    });
  }
  _addCheck(e) {
    return new ne({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  int(e) {
    return this._addCheck({
      kind: "int",
      message: g.toString(e)
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: g.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: g.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: g.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: g.toString(e)
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: g.toString(t)
    });
  }
  finite(e) {
    return this._addCheck({
      kind: "finite",
      message: g.toString(e)
    });
  }
  safe(e) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: g.toString(e)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: g.toString(e)
    });
  }
  get minValue() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "min" && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "max" && (e === null || t.value < e) && (e = t.value);
    return e;
  }
  get isInt() {
    return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && w.isInteger(e.value));
  }
  get isFinite() {
    let e = null, t = null;
    for (const s of this._def.checks) {
      if (s.kind === "finite" || s.kind === "int" || s.kind === "multipleOf")
        return !0;
      s.kind === "min" ? (t === null || s.value > t) && (t = s.value) : s.kind === "max" && (e === null || s.value < e) && (e = s.value);
    }
    return Number.isFinite(t) && Number.isFinite(e);
  }
}
ne.create = (n) => new ne({
  checks: [],
  typeName: _.ZodNumber,
  coerce: (n == null ? void 0 : n.coerce) || !1,
  ...k(n)
});
class fe extends x {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(e) {
    if (this._def.coerce)
      try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
    if (this._getType(e) !== f.bigint)
      return this._getInvalidInput(e);
    let s;
    const r = new E();
    for (const a of this._def.checks)
      a.kind === "min" ? (a.inclusive ? e.data < a.value : e.data <= a.value) && (s = this._getOrReturnCtx(e, s), l(s, {
        code: c.too_small,
        type: "bigint",
        minimum: a.value,
        inclusive: a.inclusive,
        message: a.message
      }), r.dirty()) : a.kind === "max" ? (a.inclusive ? e.data > a.value : e.data >= a.value) && (s = this._getOrReturnCtx(e, s), l(s, {
        code: c.too_big,
        type: "bigint",
        maximum: a.value,
        inclusive: a.inclusive,
        message: a.message
      }), r.dirty()) : a.kind === "multipleOf" ? e.data % a.value !== BigInt(0) && (s = this._getOrReturnCtx(e, s), l(s, {
        code: c.not_multiple_of,
        multipleOf: a.value,
        message: a.message
      }), r.dirty()) : w.assertNever(a);
    return { status: r.value, value: e.data };
  }
  _getInvalidInput(e) {
    const t = this._getOrReturnCtx(e);
    return l(t, {
      code: c.invalid_type,
      expected: f.bigint,
      received: t.parsedType
    }), v;
  }
  gte(e, t) {
    return this.setLimit("min", e, !0, g.toString(t));
  }
  gt(e, t) {
    return this.setLimit("min", e, !1, g.toString(t));
  }
  lte(e, t) {
    return this.setLimit("max", e, !0, g.toString(t));
  }
  lt(e, t) {
    return this.setLimit("max", e, !1, g.toString(t));
  }
  setLimit(e, t, s, r) {
    return new fe({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: t,
          inclusive: s,
          message: g.toString(r)
        }
      ]
    });
  }
  _addCheck(e) {
    return new fe({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: g.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: g.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: g.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: g.toString(e)
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: g.toString(t)
    });
  }
  get minValue() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "min" && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "max" && (e === null || t.value < e) && (e = t.value);
    return e;
  }
}
fe.create = (n) => new fe({
  checks: [],
  typeName: _.ZodBigInt,
  coerce: (n == null ? void 0 : n.coerce) ?? !1,
  ...k(n)
});
class Le extends x {
  _parse(e) {
    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== f.boolean) {
      const s = this._getOrReturnCtx(e);
      return l(s, {
        code: c.invalid_type,
        expected: f.boolean,
        received: s.parsedType
      }), v;
    }
    return B(e.data);
  }
}
Le.create = (n) => new Le({
  typeName: _.ZodBoolean,
  coerce: (n == null ? void 0 : n.coerce) || !1,
  ...k(n)
});
class $e extends x {
  _parse(e) {
    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== f.date) {
      const a = this._getOrReturnCtx(e);
      return l(a, {
        code: c.invalid_type,
        expected: f.date,
        received: a.parsedType
      }), v;
    }
    if (Number.isNaN(e.data.getTime())) {
      const a = this._getOrReturnCtx(e);
      return l(a, {
        code: c.invalid_date
      }), v;
    }
    const s = new E();
    let r;
    for (const a of this._def.checks)
      a.kind === "min" ? e.data.getTime() < a.value && (r = this._getOrReturnCtx(e, r), l(r, {
        code: c.too_small,
        message: a.message,
        inclusive: !0,
        exact: !1,
        minimum: a.value,
        type: "date"
      }), s.dirty()) : a.kind === "max" ? e.data.getTime() > a.value && (r = this._getOrReturnCtx(e, r), l(r, {
        code: c.too_big,
        message: a.message,
        inclusive: !0,
        exact: !1,
        maximum: a.value,
        type: "date"
      }), s.dirty()) : w.assertNever(a);
    return {
      status: s.value,
      value: new Date(e.data.getTime())
    };
  }
  _addCheck(e) {
    return new $e({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  min(e, t) {
    return this._addCheck({
      kind: "min",
      value: e.getTime(),
      message: g.toString(t)
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: "max",
      value: e.getTime(),
      message: g.toString(t)
    });
  }
  get minDate() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "min" && (e === null || t.value > e) && (e = t.value);
    return e != null ? new Date(e) : null;
  }
  get maxDate() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "max" && (e === null || t.value < e) && (e = t.value);
    return e != null ? new Date(e) : null;
  }
}
$e.create = (n) => new $e({
  checks: [],
  coerce: (n == null ? void 0 : n.coerce) || !1,
  typeName: _.ZodDate,
  ...k(n)
});
class Xe extends x {
  _parse(e) {
    if (this._getType(e) !== f.symbol) {
      const s = this._getOrReturnCtx(e);
      return l(s, {
        code: c.invalid_type,
        expected: f.symbol,
        received: s.parsedType
      }), v;
    }
    return B(e.data);
  }
}
Xe.create = (n) => new Xe({
  typeName: _.ZodSymbol,
  ...k(n)
});
class Ke extends x {
  _parse(e) {
    if (this._getType(e) !== f.undefined) {
      const s = this._getOrReturnCtx(e);
      return l(s, {
        code: c.invalid_type,
        expected: f.undefined,
        received: s.parsedType
      }), v;
    }
    return B(e.data);
  }
}
Ke.create = (n) => new Ke({
  typeName: _.ZodUndefined,
  ...k(n)
});
class et extends x {
  _parse(e) {
    if (this._getType(e) !== f.null) {
      const s = this._getOrReturnCtx(e);
      return l(s, {
        code: c.invalid_type,
        expected: f.null,
        received: s.parsedType
      }), v;
    }
    return B(e.data);
  }
}
et.create = (n) => new et({
  typeName: _.ZodNull,
  ...k(n)
});
class tt extends x {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(e) {
    return B(e.data);
  }
}
tt.create = (n) => new tt({
  typeName: _.ZodAny,
  ...k(n)
});
class nt extends x {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(e) {
    return B(e.data);
  }
}
nt.create = (n) => new nt({
  typeName: _.ZodUnknown,
  ...k(n)
});
class W extends x {
  _parse(e) {
    const t = this._getOrReturnCtx(e);
    return l(t, {
      code: c.invalid_type,
      expected: f.never,
      received: t.parsedType
    }), v;
  }
}
W.create = (n) => new W({
  typeName: _.ZodNever,
  ...k(n)
});
class st extends x {
  _parse(e) {
    if (this._getType(e) !== f.undefined) {
      const s = this._getOrReturnCtx(e);
      return l(s, {
        code: c.invalid_type,
        expected: f.void,
        received: s.parsedType
      }), v;
    }
    return B(e.data);
  }
}
st.create = (n) => new st({
  typeName: _.ZodVoid,
  ...k(n)
});
class M extends x {
  _parse(e) {
    const { ctx: t, status: s } = this._processInputParams(e), r = this._def;
    if (t.parsedType !== f.array)
      return l(t, {
        code: c.invalid_type,
        expected: f.array,
        received: t.parsedType
      }), v;
    if (r.exactLength !== null) {
      const i = t.data.length > r.exactLength.value, o = t.data.length < r.exactLength.value;
      (i || o) && (l(t, {
        code: i ? c.too_big : c.too_small,
        minimum: o ? r.exactLength.value : void 0,
        maximum: i ? r.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: r.exactLength.message
      }), s.dirty());
    }
    if (r.minLength !== null && t.data.length < r.minLength.value && (l(t, {
      code: c.too_small,
      minimum: r.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: r.minLength.message
    }), s.dirty()), r.maxLength !== null && t.data.length > r.maxLength.value && (l(t, {
      code: c.too_big,
      maximum: r.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: r.maxLength.message
    }), s.dirty()), t.common.async)
      return Promise.all([...t.data].map((i, o) => r.type._parseAsync(new U(t, i, t.path, o)))).then((i) => E.mergeArray(s, i));
    const a = [...t.data].map((i, o) => r.type._parseSync(new U(t, i, t.path, o)));
    return E.mergeArray(s, a);
  }
  get element() {
    return this._def.type;
  }
  min(e, t) {
    return new M({
      ...this._def,
      minLength: { value: e, message: g.toString(t) }
    });
  }
  max(e, t) {
    return new M({
      ...this._def,
      maxLength: { value: e, message: g.toString(t) }
    });
  }
  length(e, t) {
    return new M({
      ...this._def,
      exactLength: { value: e, message: g.toString(t) }
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
M.create = (n, e) => new M({
  type: n,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: _.ZodArray,
  ...k(e)
});
function ee(n) {
  if (n instanceof S) {
    const e = {};
    for (const t in n.shape) {
      const s = n.shape[t];
      e[t] = H.create(ee(s));
    }
    return new S({
      ...n._def,
      shape: () => e
    });
  } else return n instanceof M ? new M({
    ...n._def,
    type: ee(n.element)
  }) : n instanceof H ? H.create(ee(n.unwrap())) : n instanceof ae ? ae.create(ee(n.unwrap())) : n instanceof Q ? Q.create(n.items.map((e) => ee(e))) : n;
}
class S extends x {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const e = this._def.shape(), t = w.objectKeys(e);
    return this._cached = { shape: e, keys: t }, this._cached;
  }
  _parse(e) {
    if (this._getType(e) !== f.object) {
      const m = this._getOrReturnCtx(e);
      return l(m, {
        code: c.invalid_type,
        expected: f.object,
        received: m.parsedType
      }), v;
    }
    const { status: s, ctx: r } = this._processInputParams(e), { shape: a, keys: i } = this._getCached(), o = [];
    if (!(this._def.catchall instanceof W && this._def.unknownKeys === "strip"))
      for (const m in r.data)
        i.includes(m) || o.push(m);
    const d = [];
    for (const m of i) {
      const u = a[m], C = r.data[m];
      d.push({
        key: { status: "valid", value: m },
        value: u._parse(new U(r, C, r.path, m)),
        alwaysSet: m in r.data
      });
    }
    if (this._def.catchall instanceof W) {
      const m = this._def.unknownKeys;
      if (m === "passthrough")
        for (const u of o)
          d.push({
            key: { status: "valid", value: u },
            value: { status: "valid", value: r.data[u] }
          });
      else if (m === "strict")
        o.length > 0 && (l(r, {
          code: c.unrecognized_keys,
          keys: o
        }), s.dirty());
      else if (m !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const m = this._def.catchall;
      for (const u of o) {
        const C = r.data[u];
        d.push({
          key: { status: "valid", value: u },
          value: m._parse(
            new U(r, C, r.path, u)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: u in r.data
        });
      }
    }
    return r.common.async ? Promise.resolve().then(async () => {
      const m = [];
      for (const u of d) {
        const C = await u.key, T = await u.value;
        m.push({
          key: C,
          value: T,
          alwaysSet: u.alwaysSet
        });
      }
      return m;
    }).then((m) => E.mergeObjectSync(s, m)) : E.mergeObjectSync(s, d);
  }
  get shape() {
    return this._def.shape();
  }
  strict(e) {
    return g.errToObj, new S({
      ...this._def,
      unknownKeys: "strict",
      ...e !== void 0 ? {
        errorMap: (t, s) => {
          var a, i;
          const r = ((i = (a = this._def).errorMap) == null ? void 0 : i.call(a, t, s).message) ?? s.defaultError;
          return t.code === "unrecognized_keys" ? {
            message: g.errToObj(e).message ?? r
          } : {
            message: r
          };
        }
      } : {}
    });
  }
  strip() {
    return new S({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new S({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(e) {
    return new S({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...e
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(e) {
    return new S({
      unknownKeys: e._def.unknownKeys,
      catchall: e._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...e._def.shape()
      }),
      typeName: _.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(e, t) {
    return this.augment({ [e]: t });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(e) {
    return new S({
      ...this._def,
      catchall: e
    });
  }
  pick(e) {
    const t = {};
    for (const s of w.objectKeys(e))
      e[s] && this.shape[s] && (t[s] = this.shape[s]);
    return new S({
      ...this._def,
      shape: () => t
    });
  }
  omit(e) {
    const t = {};
    for (const s of w.objectKeys(this.shape))
      e[s] || (t[s] = this.shape[s]);
    return new S({
      ...this._def,
      shape: () => t
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return ee(this);
  }
  partial(e) {
    const t = {};
    for (const s of w.objectKeys(this.shape)) {
      const r = this.shape[s];
      e && !e[s] ? t[s] = r : t[s] = r.optional();
    }
    return new S({
      ...this._def,
      shape: () => t
    });
  }
  required(e) {
    const t = {};
    for (const s of w.objectKeys(this.shape))
      if (e && !e[s])
        t[s] = this.shape[s];
      else {
        let a = this.shape[s];
        for (; a instanceof H; )
          a = a._def.innerType;
        t[s] = a;
      }
    return new S({
      ...this._def,
      shape: () => t
    });
  }
  keyof() {
    return bt(w.objectKeys(this.shape));
  }
}
S.create = (n, e) => new S({
  shape: () => n,
  unknownKeys: "strip",
  catchall: W.create(),
  typeName: _.ZodObject,
  ...k(e)
});
S.strictCreate = (n, e) => new S({
  shape: () => n,
  unknownKeys: "strict",
  catchall: W.create(),
  typeName: _.ZodObject,
  ...k(e)
});
S.lazycreate = (n, e) => new S({
  shape: n,
  unknownKeys: "strip",
  catchall: W.create(),
  typeName: _.ZodObject,
  ...k(e)
});
class Re extends x {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), s = this._def.options;
    function r(a) {
      for (const o of a)
        if (o.result.status === "valid")
          return o.result;
      for (const o of a)
        if (o.result.status === "dirty")
          return t.common.issues.push(...o.ctx.common.issues), o.result;
      const i = a.map((o) => new P(o.ctx.common.issues));
      return l(t, {
        code: c.invalid_union,
        unionErrors: i
      }), v;
    }
    if (t.common.async)
      return Promise.all(s.map(async (a) => {
        const i = {
          ...t,
          common: {
            ...t.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await a._parseAsync({
            data: t.data,
            path: t.path,
            parent: i
          }),
          ctx: i
        };
      })).then(r);
    {
      let a;
      const i = [];
      for (const d of s) {
        const m = {
          ...t,
          common: {
            ...t.common,
            issues: []
          },
          parent: null
        }, u = d._parseSync({
          data: t.data,
          path: t.path,
          parent: m
        });
        if (u.status === "valid")
          return u;
        u.status === "dirty" && !a && (a = { result: u, ctx: m }), m.common.issues.length && i.push(m.common.issues);
      }
      if (a)
        return t.common.issues.push(...a.ctx.common.issues), a.result;
      const o = i.map((d) => new P(d));
      return l(t, {
        code: c.invalid_union,
        unionErrors: o
      }), v;
    }
  }
  get options() {
    return this._def.options;
  }
}
Re.create = (n, e) => new Re({
  options: n,
  typeName: _.ZodUnion,
  ...k(e)
});
function Me(n, e) {
  const t = V(n), s = V(e);
  if (n === e)
    return { valid: !0, data: n };
  if (t === f.object && s === f.object) {
    const r = w.objectKeys(e), a = w.objectKeys(n).filter((o) => r.indexOf(o) !== -1), i = { ...n, ...e };
    for (const o of a) {
      const d = Me(n[o], e[o]);
      if (!d.valid)
        return { valid: !1 };
      i[o] = d.data;
    }
    return { valid: !0, data: i };
  } else if (t === f.array && s === f.array) {
    if (n.length !== e.length)
      return { valid: !1 };
    const r = [];
    for (let a = 0; a < n.length; a++) {
      const i = n[a], o = e[a], d = Me(i, o);
      if (!d.valid)
        return { valid: !1 };
      r.push(d.data);
    }
    return { valid: !0, data: r };
  } else return t === f.date && s === f.date && +n == +e ? { valid: !0, data: n } : { valid: !1 };
}
class Ee extends x {
  _parse(e) {
    const { status: t, ctx: s } = this._processInputParams(e), r = (a, i) => {
      if (Je(a) || Je(i))
        return v;
      const o = Me(a.value, i.value);
      return o.valid ? ((Ye(a) || Ye(i)) && t.dirty(), { status: t.value, value: o.data }) : (l(s, {
        code: c.invalid_intersection_types
      }), v);
    };
    return s.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: s.data,
        path: s.path,
        parent: s
      }),
      this._def.right._parseAsync({
        data: s.data,
        path: s.path,
        parent: s
      })
    ]).then(([a, i]) => r(a, i)) : r(this._def.left._parseSync({
      data: s.data,
      path: s.path,
      parent: s
    }), this._def.right._parseSync({
      data: s.data,
      path: s.path,
      parent: s
    }));
  }
}
Ee.create = (n, e, t) => new Ee({
  left: n,
  right: e,
  typeName: _.ZodIntersection,
  ...k(t)
});
class Q extends x {
  _parse(e) {
    const { status: t, ctx: s } = this._processInputParams(e);
    if (s.parsedType !== f.array)
      return l(s, {
        code: c.invalid_type,
        expected: f.array,
        received: s.parsedType
      }), v;
    if (s.data.length < this._def.items.length)
      return l(s, {
        code: c.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), v;
    !this._def.rest && s.data.length > this._def.items.length && (l(s, {
      code: c.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), t.dirty());
    const a = [...s.data].map((i, o) => {
      const d = this._def.items[o] || this._def.rest;
      return d ? d._parse(new U(s, i, s.path, o)) : null;
    }).filter((i) => !!i);
    return s.common.async ? Promise.all(a).then((i) => E.mergeArray(t, i)) : E.mergeArray(t, a);
  }
  get items() {
    return this._def.items;
  }
  rest(e) {
    return new Q({
      ...this._def,
      rest: e
    });
  }
}
Q.create = (n, e) => {
  if (!Array.isArray(n))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new Q({
    items: n,
    typeName: _.ZodTuple,
    rest: null,
    ...k(e)
  });
};
class rt extends x {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: t, ctx: s } = this._processInputParams(e);
    if (s.parsedType !== f.map)
      return l(s, {
        code: c.invalid_type,
        expected: f.map,
        received: s.parsedType
      }), v;
    const r = this._def.keyType, a = this._def.valueType, i = [...s.data.entries()].map(([o, d], m) => ({
      key: r._parse(new U(s, o, s.path, [m, "key"])),
      value: a._parse(new U(s, d, s.path, [m, "value"]))
    }));
    if (s.common.async) {
      const o = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const d of i) {
          const m = await d.key, u = await d.value;
          if (m.status === "aborted" || u.status === "aborted")
            return v;
          (m.status === "dirty" || u.status === "dirty") && t.dirty(), o.set(m.value, u.value);
        }
        return { status: t.value, value: o };
      });
    } else {
      const o = /* @__PURE__ */ new Map();
      for (const d of i) {
        const m = d.key, u = d.value;
        if (m.status === "aborted" || u.status === "aborted")
          return v;
        (m.status === "dirty" || u.status === "dirty") && t.dirty(), o.set(m.value, u.value);
      }
      return { status: t.value, value: o };
    }
  }
}
rt.create = (n, e, t) => new rt({
  valueType: e,
  keyType: n,
  typeName: _.ZodMap,
  ...k(t)
});
class ge extends x {
  _parse(e) {
    const { status: t, ctx: s } = this._processInputParams(e);
    if (s.parsedType !== f.set)
      return l(s, {
        code: c.invalid_type,
        expected: f.set,
        received: s.parsedType
      }), v;
    const r = this._def;
    r.minSize !== null && s.data.size < r.minSize.value && (l(s, {
      code: c.too_small,
      minimum: r.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: r.minSize.message
    }), t.dirty()), r.maxSize !== null && s.data.size > r.maxSize.value && (l(s, {
      code: c.too_big,
      maximum: r.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: r.maxSize.message
    }), t.dirty());
    const a = this._def.valueType;
    function i(d) {
      const m = /* @__PURE__ */ new Set();
      for (const u of d) {
        if (u.status === "aborted")
          return v;
        u.status === "dirty" && t.dirty(), m.add(u.value);
      }
      return { status: t.value, value: m };
    }
    const o = [...s.data.values()].map((d, m) => a._parse(new U(s, d, s.path, m)));
    return s.common.async ? Promise.all(o).then((d) => i(d)) : i(o);
  }
  min(e, t) {
    return new ge({
      ...this._def,
      minSize: { value: e, message: g.toString(t) }
    });
  }
  max(e, t) {
    return new ge({
      ...this._def,
      maxSize: { value: e, message: g.toString(t) }
    });
  }
  size(e, t) {
    return this.min(e, t).max(e, t);
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
ge.create = (n, e) => new ge({
  valueType: n,
  minSize: null,
  maxSize: null,
  typeName: _.ZodSet,
  ...k(e)
});
class at extends x {
  get schema() {
    return this._def.getter();
  }
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    return this._def.getter()._parse({ data: t.data, path: t.path, parent: t });
  }
}
at.create = (n, e) => new at({
  getter: n,
  typeName: _.ZodLazy,
  ...k(e)
});
class it extends x {
  _parse(e) {
    if (e.data !== this._def.value) {
      const t = this._getOrReturnCtx(e);
      return l(t, {
        received: t.data,
        code: c.invalid_literal,
        expected: this._def.value
      }), v;
    }
    return { status: "valid", value: e.data };
  }
  get value() {
    return this._def.value;
  }
}
it.create = (n, e) => new it({
  value: n,
  typeName: _.ZodLiteral,
  ...k(e)
});
function bt(n, e) {
  return new se({
    values: n,
    typeName: _.ZodEnum,
    ...k(e)
  });
}
class se extends x {
  _parse(e) {
    if (typeof e.data != "string") {
      const t = this._getOrReturnCtx(e), s = this._def.values;
      return l(t, {
        expected: w.joinValues(s),
        received: t.parsedType,
        code: c.invalid_type
      }), v;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
      const t = this._getOrReturnCtx(e), s = this._def.values;
      return l(t, {
        received: t.data,
        code: c.invalid_enum_value,
        options: s
      }), v;
    }
    return B(e.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const e = {};
    for (const t of this._def.values)
      e[t] = t;
    return e;
  }
  get Values() {
    const e = {};
    for (const t of this._def.values)
      e[t] = t;
    return e;
  }
  get Enum() {
    const e = {};
    for (const t of this._def.values)
      e[t] = t;
    return e;
  }
  extract(e, t = this._def) {
    return se.create(e, {
      ...this._def,
      ...t
    });
  }
  exclude(e, t = this._def) {
    return se.create(this.options.filter((s) => !e.includes(s)), {
      ...this._def,
      ...t
    });
  }
}
se.create = bt;
class ot extends x {
  _parse(e) {
    const t = w.getValidEnumValues(this._def.values), s = this._getOrReturnCtx(e);
    if (s.parsedType !== f.string && s.parsedType !== f.number) {
      const r = w.objectValues(t);
      return l(s, {
        expected: w.joinValues(r),
        received: s.parsedType,
        code: c.invalid_type
      }), v;
    }
    if (this._cache || (this._cache = new Set(w.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
      const r = w.objectValues(t);
      return l(s, {
        received: s.data,
        code: c.invalid_enum_value,
        options: r
      }), v;
    }
    return B(e.data);
  }
  get enum() {
    return this._def.values;
  }
}
ot.create = (n, e) => new ot({
  values: n,
  typeName: _.ZodNativeEnum,
  ...k(e)
});
class Ne extends x {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    if (t.parsedType !== f.promise && t.common.async === !1)
      return l(t, {
        code: c.invalid_type,
        expected: f.promise,
        received: t.parsedType
      }), v;
    const s = t.parsedType === f.promise ? t.data : Promise.resolve(t.data);
    return B(s.then((r) => this._def.type.parseAsync(r, {
      path: t.path,
      errorMap: t.common.contextualErrorMap
    })));
  }
}
Ne.create = (n, e) => new Ne({
  type: n,
  typeName: _.ZodPromise,
  ...k(e)
});
class re extends x {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === _.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(e) {
    const { status: t, ctx: s } = this._processInputParams(e), r = this._def.effect || null, a = {
      addIssue: (i) => {
        l(s, i), i.fatal ? t.abort() : t.dirty();
      },
      get path() {
        return s.path;
      }
    };
    if (a.addIssue = a.addIssue.bind(a), r.type === "preprocess") {
      const i = r.transform(s.data, a);
      if (s.common.async)
        return Promise.resolve(i).then(async (o) => {
          if (t.value === "aborted")
            return v;
          const d = await this._def.schema._parseAsync({
            data: o,
            path: s.path,
            parent: s
          });
          return d.status === "aborted" ? v : d.status === "dirty" || t.value === "dirty" ? ue(d.value) : d;
        });
      {
        if (t.value === "aborted")
          return v;
        const o = this._def.schema._parseSync({
          data: i,
          path: s.path,
          parent: s
        });
        return o.status === "aborted" ? v : o.status === "dirty" || t.value === "dirty" ? ue(o.value) : o;
      }
    }
    if (r.type === "refinement") {
      const i = (o) => {
        const d = r.refinement(o, a);
        if (s.common.async)
          return Promise.resolve(d);
        if (d instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return o;
      };
      if (s.common.async === !1) {
        const o = this._def.schema._parseSync({
          data: s.data,
          path: s.path,
          parent: s
        });
        return o.status === "aborted" ? v : (o.status === "dirty" && t.dirty(), i(o.value), { status: t.value, value: o.value });
      } else
        return this._def.schema._parseAsync({ data: s.data, path: s.path, parent: s }).then((o) => o.status === "aborted" ? v : (o.status === "dirty" && t.dirty(), i(o.value).then(() => ({ status: t.value, value: o.value }))));
    }
    if (r.type === "transform")
      if (s.common.async === !1) {
        const i = this._def.schema._parseSync({
          data: s.data,
          path: s.path,
          parent: s
        });
        if (!te(i))
          return v;
        const o = r.transform(i.value, a);
        if (o instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: t.value, value: o };
      } else
        return this._def.schema._parseAsync({ data: s.data, path: s.path, parent: s }).then((i) => te(i) ? Promise.resolve(r.transform(i.value, a)).then((o) => ({
          status: t.value,
          value: o
        })) : v);
    w.assertNever(r);
  }
}
re.create = (n, e, t) => new re({
  schema: n,
  typeName: _.ZodEffects,
  effect: e,
  ...k(t)
});
re.createWithPreprocess = (n, e, t) => new re({
  schema: e,
  effect: { type: "preprocess", transform: n },
  typeName: _.ZodEffects,
  ...k(t)
});
class H extends x {
  _parse(e) {
    return this._getType(e) === f.undefined ? B(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
H.create = (n, e) => new H({
  innerType: n,
  typeName: _.ZodOptional,
  ...k(e)
});
class ae extends x {
  _parse(e) {
    return this._getType(e) === f.null ? B(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ae.create = (n, e) => new ae({
  innerType: n,
  typeName: _.ZodNullable,
  ...k(e)
});
class qe extends x {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    let s = t.data;
    return t.parsedType === f.undefined && (s = this._def.defaultValue()), this._def.innerType._parse({
      data: s,
      path: t.path,
      parent: t
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
qe.create = (n, e) => new qe({
  innerType: n,
  typeName: _.ZodDefault,
  defaultValue: typeof e.default == "function" ? e.default : () => e.default,
  ...k(e)
});
class De extends x {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), s = {
      ...t,
      common: {
        ...t.common,
        issues: []
      }
    }, r = this._def.innerType._parse({
      data: s.data,
      path: s.path,
      parent: {
        ...s
      }
    });
    return Oe(r) ? r.then((a) => ({
      status: "valid",
      value: a.status === "valid" ? a.value : this._def.catchValue({
        get error() {
          return new P(s.common.issues);
        },
        input: s.data
      })
    })) : {
      status: "valid",
      value: r.status === "valid" ? r.value : this._def.catchValue({
        get error() {
          return new P(s.common.issues);
        },
        input: s.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
De.create = (n, e) => new De({
  innerType: n,
  typeName: _.ZodCatch,
  catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
  ...k(e)
});
class ct extends x {
  _parse(e) {
    if (this._getType(e) !== f.nan) {
      const s = this._getOrReturnCtx(e);
      return l(s, {
        code: c.invalid_type,
        expected: f.nan,
        received: s.parsedType
      }), v;
    }
    return { status: "valid", value: e.data };
  }
}
ct.create = (n) => new ct({
  typeName: _.ZodNaN,
  ...k(n)
});
class mn extends x {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), s = t.data;
    return this._def.type._parse({
      data: s,
      path: t.path,
      parent: t
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class Fe extends x {
  _parse(e) {
    const { status: t, ctx: s } = this._processInputParams(e);
    if (s.common.async)
      return (async () => {
        const a = await this._def.in._parseAsync({
          data: s.data,
          path: s.path,
          parent: s
        });
        return a.status === "aborted" ? v : a.status === "dirty" ? (t.dirty(), ue(a.value)) : this._def.out._parseAsync({
          data: a.value,
          path: s.path,
          parent: s
        });
      })();
    {
      const r = this._def.in._parseSync({
        data: s.data,
        path: s.path,
        parent: s
      });
      return r.status === "aborted" ? v : r.status === "dirty" ? (t.dirty(), {
        status: "dirty",
        value: r.value
      }) : this._def.out._parseSync({
        data: r.value,
        path: s.path,
        parent: s
      });
    }
  }
  static create(e, t) {
    return new Fe({
      in: e,
      out: t,
      typeName: _.ZodPipeline
    });
  }
}
class Pe extends x {
  _parse(e) {
    const t = this._def.innerType._parse(e), s = (r) => (te(r) && (r.value = Object.freeze(r.value)), r);
    return Oe(t) ? t.then((r) => s(r)) : s(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Pe.create = (n, e) => new Pe({
  innerType: n,
  typeName: _.ZodReadonly,
  ...k(e)
});
var _;
(function(n) {
  n.ZodString = "ZodString", n.ZodNumber = "ZodNumber", n.ZodNaN = "ZodNaN", n.ZodBigInt = "ZodBigInt", n.ZodBoolean = "ZodBoolean", n.ZodDate = "ZodDate", n.ZodSymbol = "ZodSymbol", n.ZodUndefined = "ZodUndefined", n.ZodNull = "ZodNull", n.ZodAny = "ZodAny", n.ZodUnknown = "ZodUnknown", n.ZodNever = "ZodNever", n.ZodVoid = "ZodVoid", n.ZodArray = "ZodArray", n.ZodObject = "ZodObject", n.ZodUnion = "ZodUnion", n.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", n.ZodIntersection = "ZodIntersection", n.ZodTuple = "ZodTuple", n.ZodRecord = "ZodRecord", n.ZodMap = "ZodMap", n.ZodSet = "ZodSet", n.ZodFunction = "ZodFunction", n.ZodLazy = "ZodLazy", n.ZodLiteral = "ZodLiteral", n.ZodEnum = "ZodEnum", n.ZodEffects = "ZodEffects", n.ZodNativeEnum = "ZodNativeEnum", n.ZodOptional = "ZodOptional", n.ZodNullable = "ZodNullable", n.ZodDefault = "ZodDefault", n.ZodCatch = "ZodCatch", n.ZodPromise = "ZodPromise", n.ZodBranded = "ZodBranded", n.ZodPipeline = "ZodPipeline", n.ZodReadonly = "ZodReadonly";
})(_ || (_ = {}));
const Z = F.create, me = ne.create, kt = Le.create;
W.create;
const pe = M.create, G = S.create;
Re.create;
Ee.create;
Q.create;
const q = se.create;
Ne.create;
H.create;
ae.create;
const j = (n) => ({
  allergenInfo: "provided",
  source: "catalog",
  ...n
}), dt = {
  christmas: [
    j({ id: "roast-root-veg", name: "Rosemary roasted root vegetables", servings: 10, course: "main", vegetarian: !0, ingredients: [
      { name: "potatoes", quantity: 1.5, unit: "kg" },
      { name: "carrots", quantity: 800, unit: "g" },
      { name: "parsnips", quantity: 600, unit: "g" },
      { name: "olive oil", quantity: 80, unit: "ml" },
      { name: "rosemary", quantity: 10, unit: "g" },
      { name: "garlic", quantity: 4, unit: "unit" }
    ] }),
    j({ id: "lentil-stew", name: "Winter lentil and mushroom stew", servings: 10, course: "main", vegetarian: !0, ingredients: [
      { name: "lentils", quantity: 800, unit: "g" },
      { name: "mushrooms", quantity: 600, unit: "g" },
      { name: "onions", quantity: 400, unit: "g" },
      { name: "carrots", quantity: 400, unit: "g" },
      { name: "store-bought vegetable stock", quantity: 2, unit: "l" },
      { name: "olive oil", quantity: 40, unit: "ml" }
    ] }),
    j({ id: "sprouts-cranberry", name: "Brussels sprouts with cranberries", servings: 10, course: "side", vegetarian: !0, ingredients: [
      { name: "brussels sprouts", quantity: 1, unit: "kg" },
      { name: "cranberries", quantity: 150, unit: "g" },
      { name: "olive oil", quantity: 40, unit: "ml" },
      { name: "walnuts", quantity: 120, unit: "g" }
    ] }),
    j({ id: "red-cabbage", name: "Braised red cabbage with apple", servings: 10, course: "side", vegetarian: !0, ingredients: [
      { name: "red cabbage", quantity: 1.2, unit: "kg" },
      { name: "apples", quantity: 500, unit: "g" },
      { name: "onions", quantity: 200, unit: "g" },
      { name: "cider vinegar", quantity: 60, unit: "ml" },
      { name: "sugar", quantity: 40, unit: "g" }
    ] }),
    j({ id: "gf-gingerbread", name: "Gluten-free gingerbread stars", servings: 20, course: "dessert", vegetarian: !0, ingredients: [
      { name: "gluten-free flour", quantity: 500, unit: "g" },
      { name: "sugar", quantity: 150, unit: "g" },
      { name: "butter", quantity: 150, unit: "g" },
      { name: "eggs", quantity: 2, unit: "unit" },
      { name: "cinnamon", quantity: 10, unit: "g" },
      { name: "maple syrup", quantity: 100, unit: "ml" }
    ] }),
    j({ id: "chocolate-pots", name: "Dark chocolate pots", servings: 10, course: "dessert", vegetarian: !0, ingredients: [
      { name: "dark chocolate", quantity: 300, unit: "g" },
      { name: "oat milk", quantity: 600, unit: "ml" },
      { name: "sugar", quantity: 60, unit: "g" }
    ] }),
    j({ id: "spiced-apple", name: "Hot spiced apple punch (alcohol-free)", servings: 10, course: "drink", vegetarian: !0, ingredients: [
      { name: "apple juice", quantity: 2.5, unit: "l" },
      { name: "oranges", quantity: 500, unit: "g" },
      { name: "cinnamon", quantity: 10, unit: "g" },
      { name: "spiced tea bags", quantity: 6, unit: "unit" }
    ] })
  ],
  halloween: [
    j({ id: "pumpkin-soup", name: "Roasted pumpkin soup", servings: 10, course: "starter", vegetarian: !0, ingredients: [
      { name: "pumpkin", quantity: 2, unit: "kg" },
      { name: "onions", quantity: 300, unit: "g" },
      { name: "store-bought vegetable stock", quantity: 1.5, unit: "l" },
      { name: "olive oil", quantity: 40, unit: "ml" },
      { name: "pumpkin seeds", quantity: 80, unit: "g" }
    ] }),
    j({ id: "ghost-tacos", name: "Ghost bean tacos", servings: 10, course: "main", vegetarian: !0, ingredients: [
      { name: "corn tortillas", quantity: 20, unit: "unit" },
      { name: "chickpeas", quantity: 800, unit: "g" },
      { name: "coconut yogurt", quantity: 300, unit: "g" },
      { name: "lemons", quantity: 2, unit: "unit" },
      { name: "olive oil", quantity: 30, unit: "ml" }
    ] }),
    j({ id: "witch-rice", name: "Black bean witch rice", servings: 10, course: "main", vegetarian: !0, ingredients: [
      { name: "rice", quantity: 800, unit: "g" },
      { name: "onions", quantity: 200, unit: "g" },
      { name: "olive oil", quantity: 40, unit: "ml" },
      { name: "garlic", quantity: 3, unit: "unit" }
    ] }),
    j({ id: "bat-cookies", name: "Chocolate bat cookies", servings: 20, course: "dessert", vegetarian: !0, ingredients: [
      { name: "flour", quantity: 400, unit: "g" },
      { name: "cocoa powder", quantity: 60, unit: "g" },
      { name: "butter", quantity: 200, unit: "g" },
      { name: "sugar", quantity: 150, unit: "g" },
      { name: "chocolate sprinkles", quantity: 40, unit: "g" }
    ] }),
    j({ id: "cauldron-punch", name: "Cauldron apple punch (alcohol-free)", servings: 10, course: "drink", vegetarian: !0, ingredients: [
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
function fn(n) {
  const e = dt[n];
  return e.length > 0 ? e : dt.christmas;
}
const xt = [
  "halloween",
  "christmas",
  "easter",
  "summer",
  "valentines",
  "carnival",
  "harvest",
  "birthday"
], Se = {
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
function gn(n) {
  return Se[n];
}
const wt = q(yt), pn = q(xt), yn = q(["g", "kg", "ml", "l", "unit"]), vn = G({
  theme: pn,
  title: Z().trim().min(3).max(120),
  guests: me().int().min(2).max(500),
  budget: G({
    amount: me().positive().max(1e5),
    currency: Z().regex(/^[A-Z]{3}$/)
  }),
  durationHours: me().min(1).max(24),
  vegetarianOptions: kt(),
  declaredAllergens: pe(wt).max(14),
  notes: Z().max(1e3).default("")
}), _n = G({
  name: Z().trim().min(1).max(80),
  quantity: me().nonnegative().max(1e5),
  unit: yn
}), Ct = G({
  id: Z().trim().min(1).max(80),
  name: Z().trim().min(1).max(120),
  servings: me().int().positive().max(500),
  course: q(["starter", "main", "side", "dessert", "drink"]),
  vegetarian: kt(),
  ingredients: pe(_n).max(40),
  /** Allergens the source states. Optional: the AI may omit them. */
  statedAllergens: pe(wt).optional(),
  /** "unknown" means the source could not state allergen information. */
  allergenInfo: q(["provided", "unknown"]).default("provided"),
  source: q(["catalog", "ai"])
}), bn = G({
  recipes: pe(Ct.omit({ source: !0 })).min(1).max(12)
}), St = [
  "NO_DECLARED_CONFLICT",
  "INFORMATION_MISSING",
  "POSSIBLE_CONFLICT",
  "DECLARED_CONFLICT"
], kn = q(St), xn = ["coordinator", "recipe-witch", "magic-shield", "event-ghost", "shopping-goblin", "seasonal-designer"], wn = ["Ready", "Waiting", "Running", "Completed", "Failed", "Cancelled", "Requires review"];
G({
  agent: q(xn),
  status: q(wn),
  summary: Z(),
  /** "crew" when a Crew agent answered, "deterministic" when local rules did. */
  source: q(["crew", "deterministic"]),
  startedAt: Z().optional(),
  finishedAt: Z().optional(),
  error: Z().optional()
});
const At = "BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified.";
function lt(n) {
  return St.indexOf(n);
}
function Cn(n, e) {
  const t = new Set(e), s = [];
  for (const u of n.statedAllergens ?? [])
    t.has(u) && s.push({ allergen: u, ingredient: "(stated by source)", kind: "stated" });
  for (const u of n.ingredients)
    for (const C of t)
      !(qt[C] ?? []).some((R) => xe(u.name, R)) && Lt[C].some((R) => xe(u.name, R)) ? s.push({ allergen: C, ingredient: u.name, kind: "contains" }) : Mt[C].some((R) => xe(u.name, R)) && s.push({ allergen: C, ingredient: u.name, kind: "may_contain" });
  const r = n.ingredients.filter((u) => Dt.some((C) => xe(u.name, C))).map((u) => u.name), a = s.some((u) => u.kind !== "may_contain"), i = s.some((u) => u.kind === "may_contain"), o = t.size > 0 && (n.allergenInfo === "unknown" || n.ingredients.length === 0 || r.length > 0);
  let d = "NO_DECLARED_CONFLICT", m = t.size === 0 ? "No allergens were declared for this event." : "No declared allergen found in the listed ingredients.";
  return o && (d = "INFORMATION_MISSING", m = n.ingredients.length === 0 ? "The recipe has no ingredient list." : r.length > 0 ? `Check the label of: ${ht(r).join(", ")}.` : "The source did not state allergen information."), i && (d = "POSSIBLE_CONFLICT", m = `May contain ${ut(s.filter((u) => u.kind === "may_contain"))}.`), a && (d = "DECLARED_CONFLICT", m = `Contains ${ut(s.filter((u) => u.kind !== "may_contain"))}.`), { recipeId: n.id, status: d, findings: s, missing: ht(r), reason: m };
}
function Sn(n, e, t) {
  return !e || lt(e) <= lt(n.status) ? n : {
    ...n,
    status: e,
    reason: `${n.reason} AI review raised this to ${e}${t ? `: ${t}` : "."}`
  };
}
function An(n, e) {
  return n.map((t) => Cn(t, e));
}
const ze = {
  DECLARED_CONFLICT: { label: "Declared conflict", icon: "⛔" },
  POSSIBLE_CONFLICT: { label: "Possible conflict", icon: "⚠️" },
  INFORMATION_MISSING: { label: "Information missing", icon: "❓" },
  NO_DECLARED_CONFLICT: { label: "No declared conflict", icon: "✅" }
};
function ut(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n) {
    const s = e.get(t.allergen) ?? /* @__PURE__ */ new Set();
    s.add(t.ingredient), e.set(t.allergen, s);
  }
  return [...e.entries()].map(([t, s]) => `${t.replace("_", " ")} (${[...s].join(", ")})`).join("; ");
}
function ht(n) {
  return [...new Set(n)];
}
function Tn(n, e) {
  const t = e / n.servings;
  return {
    ...n,
    servings: e,
    ingredients: n.ingredients.map((s) => ({ ...s, quantity: ie(s.quantity * t) }))
  };
}
const On = {
  g: { base: "g", factor: 1 },
  kg: { base: "g", factor: 1e3 },
  ml: { base: "ml", factor: 1 },
  l: { base: "ml", factor: 1e3 },
  unit: { base: "unit", factor: 1 }
};
function $n(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n)
    for (const s of t.ingredients) {
      const { base: r, factor: a } = On[s.unit], i = `${Te(s.name)}|${r}`, o = e.get(i) ?? { name: s.name.trim(), base: r, amount: 0, usedIn: /* @__PURE__ */ new Set() };
      o.amount += s.quantity * a, o.usedIn.add(t.name), e.set(i, o);
    }
  return [...e.values()].map((t) => {
    const { quantity: s, unit: r } = In(t.amount, t.base), a = Nn(t.name, t.amount, t.base);
    return { name: t.name, quantity: s, unit: r, usedIn: [...t.usedIn].sort(), estimatedCost: (a == null ? void 0 : a.cost) ?? null, priceSource: (a == null ? void 0 : a.source) ?? null };
  }).sort((t, s) => t.name.localeCompare(s.name));
}
function Rn(n, e, t) {
  const s = ie(n.reduce((r, a) => r + (a.estimatedCost ?? 0), 0));
  return {
    estimatedTotal: s,
    budget: e,
    currency: t,
    withinBudget: s <= e,
    unpriced: n.filter((r) => r.estimatedCost === null).map((r) => r.name),
    fallbackPriced: n.filter((r) => r.priceSource === "fallback").map((r) => r.name)
  };
}
const we = {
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
}, En = { g: 5 / 1e3, ml: 3 / 1e3, unit: 0.6 };
function Nn(n, e, t) {
  const s = Te(n);
  let r = we[s];
  if (!r || r.base !== t) {
    const a = Object.keys(we).filter((i) => we[i].base === t && ` ${s} `.includes(` ${i} `)).sort((i, o) => o.length - i.length)[0];
    r = a ? we[a] : void 0;
  }
  return r && r.base === t ? { cost: ie(r.perBase * e), source: "table" } : { cost: ie(En[t] * e), source: "fallback" };
}
function In(n, e) {
  return e === "g" && n >= 1e3 ? { quantity: mt(n / 1e3), unit: "kg" } : e === "ml" && n >= 1e3 ? { quantity: mt(n / 1e3), unit: "l" } : e === "unit" ? { quantity: Math.ceil(ie(n)), unit: "unit" } : { quantity: ie(n), unit: e };
}
function mt(n) {
  return Math.round(n * 1e3) / 1e3;
}
function ie(n) {
  return Math.round(n * 100) / 100;
}
const jn = {
  coordinator: "boohood-event-coordinator",
  "recipe-witch": "boohood-recipe-witch",
  "magic-shield": "boohood-magic-shield",
  "event-ghost": "boohood-event-ghost",
  "shopping-goblin": "boohood-shopping-goblin",
  "seasonal-designer": "boohood-seasonal-designer"
}, Ae = {
  coordinator: { label: "Event Coordinator", icon: "🧭", role: "Runs the crew and assembles the plan" },
  "recipe-witch": { label: "Recipe Witch", icon: "🧙", role: "Proposes the seasonal menu" },
  "magic-shield": { label: "Magic Shield", icon: "🛡️", role: "Checks every dish against declared allergens" },
  "event-ghost": { label: "Event Ghost", icon: "👻", role: "Plans the timeline and volunteer roles" },
  "shopping-goblin": { label: "Shopping Goblin", icon: "🛒", role: "Builds the shopping list and checks the budget" },
  "seasonal-designer": { label: "Seasonal Designer", icon: "🎨", role: "Writes the invitation and visual direction" }
}, he = ["coordinator", "recipe-witch", "magic-shield", "event-ghost", "shopping-goblin", "seasonal-designer"];
function ft(n) {
  const t = [...n.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map((a) => a[1]).reverse(), s = n.indexOf("{"), r = n.lastIndexOf("}");
  s >= 0 && r > s && t.push(n.slice(s, r + 1));
  for (const a of t)
    try {
      return JSON.parse(a.trim());
    } catch {
    }
}
function Zn(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of n) t.set(s.course, (t.get(s.course) ?? 0) + 1);
  return n.map((s) => Tn(s, Math.ceil(e / (t.get(s.course) ?? 1) * 1.1)));
}
function Bn(n, e) {
  const t = n.declaredAllergens.length ? n.declaredAllergens.map((s) => Ve[s]).join(", ") : "none declared";
  return [
    `Event: ${n.title}`,
    `Theme: ${e.brand} ${e.emoji} (${n.theme})`,
    `Guests: ${n.guests}`,
    `Budget: ${n.budget.amount} ${n.budget.currency}`,
    `Duration: ${n.durationHours} hours`,
    `Vegetarian options: ${n.vegetarianOptions ? "yes" : "no"}`,
    `Declared allergens: ${t}`,
    n.notes ? `Notes: ${n.notes}` : ""
  ].filter(Boolean).join(`
`);
}
const Ln = G({
  reviews: pe(G({ recipeId: Z(), status: kn, note: Z().optional() }))
});
async function Mn(n, e, t = () => {
}, s) {
  const r = vn.parse(n), a = gn(r.theme), i = Bn(r, a), o = new Map(
    he.map((p) => [p, { agent: p, status: p === "coordinator" ? "Running" : "Waiting", summary: "", source: "crew" }])
  ), d = {}, m = () => t(he.map((p) => ({ ...o.get(p) }))), u = (p, I) => {
    o.set(p, { ...o.get(p), ...I }), m();
  }, C = () => (/* @__PURE__ */ new Date()).toISOString();
  async function T(p, I) {
    if (s != null && s.aborted) {
      u(p, { status: "Cancelled", summary: "Cancelled before start." });
      return;
    }
    u(p, { status: "Running", startedAt: C() });
    try {
      const A = await e(p, I, s);
      return d[p] = A, A;
    } catch (A) {
      const oe = s == null ? void 0 : s.aborted, _e = (A == null ? void 0 : A.name) === "ApprovalRequiredError";
      u(p, {
        status: oe ? "Cancelled" : _e ? "Requires review" : "Failed",
        finishedAt: C(),
        error: oe ? void 0 : String((A == null ? void 0 : A.message) ?? A)
      });
      return;
    }
  }
  m();
  let R = "crew", z;
  const L = await T("recipe-witch", `${i}

Propose the menu now. Return the JSON block exactly as specified.`);
  if (L !== void 0) {
    const p = bn.safeParse(ft(L));
    p.success ? (z = p.data.recipes.map((I) => Ct.parse({ ...I, source: "ai" })), u("recipe-witch", { status: "Completed", finishedAt: C(), summary: `${z.length} dishes proposed.` })) : u("recipe-witch", { status: "Requires review", finishedAt: C(), summary: "The reply had no valid menu JSON. Using the synthetic catalog." });
  }
  z || (R = "catalog", z = fn(r.theme), L === void 0 && u("recipe-witch", { summary: "Agent unavailable. Using the synthetic catalog.", source: "deterministic" }));
  const J = Zn(z, r.guests);
  let D = An(J, r.declaredAllergens);
  const ye = [
    i,
    "",
    "Menu with ingredients and the deterministic verdicts (you may keep or raise a status, never lower it):",
    "```json",
    JSON.stringify(J.map((p, I) => ({ id: p.id, name: p.name, ingredients: p.ingredients.map((A) => A.name), deterministic: D[I].status })), null, 1),
    "```"
  ].join(`
`), h = await T("magic-shield", ye);
  if (h !== void 0) {
    const p = Ln.safeParse(ft(h));
    if (p.success) {
      const I = new Map(p.data.reviews.map((A) => [A.recipeId, A]));
      D = D.map((A) => {
        var oe, _e;
        return Sn(A, (oe = I.get(A.recipeId)) == null ? void 0 : oe.status, (_e = I.get(A.recipeId)) == null ? void 0 : _e.note);
      });
    }
  }
  const O = D.filter((p) => p.status !== "NO_DECLARED_CONFLICT").length, N = o.get("magic-shield").status === "Running" ? O > 0 ? "Requires review" : "Completed" : o.get("magic-shield").status;
  u("magic-shield", {
    status: N,
    finishedAt: C(),
    summary: `${D.length} dishes checked deterministically, ${O} need attention.`,
    source: h === void 0 ? "deterministic" : "crew"
  });
  const ve = $n(J), Y = Rn(ve, r.budget.amount, r.budget.currency), Tt = J.map((p, I) => `- ${p.name} (${p.course}, serves ${p.servings}): ${D[I].status}`).join(`
`), Ot = ve.map((p) => `- ${p.name}: ${p.quantity} ${p.unit}${p.estimatedCost !== null ? ` (~${p.estimatedCost} ${r.budget.currency})` : ""}`).join(`
`);
  await Promise.all([
    T("event-ghost", `${i}

Menu:
${Tt}

Plan the timeline, roles, decorations and the allergen-label task.`).then((p) => {
      p !== void 0 && u("event-ghost", { status: "Completed", finishedAt: C(), summary: "Timeline and roles ready." });
    }),
    T("shopping-goblin", `${i}

Consolidated list (deterministic):
${Ot}

Estimated total: ${Y.estimatedTotal} ${Y.currency} of ${Y.budget}. Group by aisle, check the budget and suggest allergen-safe swaps if needed.`).then((p) => {
      p !== void 0 && u("shopping-goblin", { status: Y.withinBudget ? "Completed" : "Requires review", finishedAt: C(), summary: `${ve.length} items, ~${Y.estimatedTotal} ${Y.currency}.` });
    }),
    T("seasonal-designer", `${i}

Write the invitation and the visual direction for ${a.brand}.`).then((p) => {
      p !== void 0 && u("seasonal-designer", { status: "Completed", finishedAt: C(), summary: "Invitation ready." });
    })
  ]);
  const He = he.filter((p) => p !== "coordinator").map((p) => o.get(p).status), $t = s != null && s.aborted ? "Cancelled" : He.every((p) => p === "Failed" || p === "Cancelled") ? "Failed" : He.some((p) => p !== "Completed") ? "Requires review" : "Completed";
  return u("coordinator", {
    status: $t,
    finishedAt: C(),
    source: "deterministic",
    summary: `Plan for ${r.guests} guests assembled. ${O} dish(es) flagged by Magic Shield.`
  }), {
    request: r,
    theme: a,
    recipes: J,
    verdicts: D,
    shopping: ve,
    budget: Y,
    agents: he.map((p) => o.get(p)),
    narratives: d,
    menuSource: R,
    disclaimer: At,
    generatedAt: C()
  };
}
function qn(n) {
  var s;
  const e = n, t = (e == null ? void 0 : e.messages) ?? (e == null ? void 0 : e.history) ?? ((s = e == null ? void 0 : e.slot) == null ? void 0 : s.messages) ?? [];
  for (let r = t.length - 1; r >= 0; r--) {
    const a = t[r];
    if (a.role === "assistant" || a.role === "agent") {
      const i = typeof a.content == "string" ? a.content : typeof a.text == "string" ? a.text : Dn(a.content);
      if (i && i.trim()) return i;
    }
  }
}
function Dn(n) {
  return Array.isArray(n) ? n.map((e) => typeof e == "string" ? e : typeof (e == null ? void 0 : e.text) == "string" ? e.text : "").join("") : "";
}
class Pn extends Error {
  constructor(e) {
    super(`Waiting for a tool approval in Crew session "${e}". Open it from Chat to approve or reject.`), this.session = e, this.name = "ApprovalRequiredError";
  }
}
function zn(n) {
  var t;
  const e = n;
  return !!((e == null ? void 0 : e.pending_approval) ?? ((t = e == null ? void 0 : e.slot) == null ? void 0 : t.pending_approval));
}
function Vn(n) {
  var t;
  const e = n;
  return !!((e == null ? void 0 : e.running) ?? ((t = e == null ? void 0 : e.slot) == null ? void 0 : t.running) ?? (e == null ? void 0 : e.busy) ?? (e == null ? void 0 : e.status) === "running");
}
const Fn = (n, e) => new Promise((t, s) => {
  const r = setTimeout(t, n);
  e == null || e.addEventListener("abort", () => {
    clearTimeout(r), s(new DOMException("Cancelled", "AbortError"));
  });
});
function Hn(n, e, t = 6 * 6e4, s = 2e4) {
  return async (r, a, i) => {
    const o = await n.post("/api/chat/slots", {
      name: `boohood-${e}-${r}`,
      agent: jn[r],
      title: `BooHood Event Crew · ${r}`
    }), d = String(o.key ?? o.name ?? o.slot ?? o.id ?? "");
    if (!d) throw new Error("Crew did not return a session key.");
    await (await n.raw("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slot: d, message: a }),
      signal: i
    })).text().catch(() => "");
    const u = Date.now() + t;
    let C = null;
    for (; ; ) {
      const T = await n.get(`/api/chat/slots/${encodeURIComponent(d)}`), R = qn(T);
      if (!Vn(T) && R) return R;
      if (zn(T)) {
        if (C ?? (C = Date.now()), Date.now() - C > s) throw new Pn(d);
      } else
        C = null;
      if (Date.now() > u) throw new Error(`${r} timed out.`);
      await Fn(2e3, i);
    }
  };
}
function Un(n) {
  return JSON.stringify(n, null, 2);
}
function Wn(n) {
  const { request: e, theme: t } = n, s = e.declaredAllergens.map((a) => Ve[a]).join(", ") || "none declared", r = [
    `# ${t.emoji} ${e.title}`,
    "",
    `**${t.brand}** · ${e.guests} guests · ${e.durationHours} h · budget ${e.budget.amount} ${e.budget.currency}`,
    "",
    `Declared allergens: ${s}. Vegetarian options: ${e.vegetarianOptions ? "yes" : "no"}.`,
    "",
    `> ${n.disclaimer}`,
    "",
    "## Crew",
    "",
    "| Agent | Status | Source | Summary |",
    "|---|---|---|---|",
    ...n.agents.map((a) => `| ${Ae[a.agent].label} | ${a.status} | ${a.source} | ${Ce(a.summary || a.error || "")} |`),
    "",
    `## Menu and Magic Shield (${n.menuSource === "crew" ? "proposed by the Recipe Witch" : "synthetic catalog"})`,
    "",
    "| Dish | Course | Serves | Status | Reason |",
    "|---|---|---|---|---|",
    ...n.recipes.map((a, i) => {
      const o = n.verdicts[i];
      return `| ${Ce(a.name)}${a.vegetarian ? " (V)" : ""} | ${a.course} | ${a.servings} | ${ze[o.status].icon} ${o.status} | ${Ce(o.reason)} |`;
    }),
    "",
    "## Shopping list",
    "",
    "| Item | Quantity | Est. cost |",
    "|---|---|---|",
    ...n.shopping.map((a) => `| ${Ce(a.name)} | ${a.quantity} ${a.unit} | ${a.estimatedCost === null ? "n/a" : `${a.estimatedCost} ${e.budget.currency}`} |`),
    "",
    `Estimated total: **${n.budget.estimatedTotal} ${n.budget.currency}** of ${n.budget.budget} (${n.budget.withinBudget ? "within budget" : "over budget"}). Prices are synthetic estimates${n.budget.fallbackPriced.length ? `; generic price used for: ${n.budget.fallbackPriced.join(", ")}` : ""}${n.budget.unpriced.length ? `; unpriced: ${n.budget.unpriced.join(", ")}` : ""}.`,
    ""
  ];
  for (const [a, i] of [["event-ghost", "Timeline and roles"], ["shopping-goblin", "Shopping Goblin notes"], ["seasonal-designer", "Invitation"], ["magic-shield", "Magic Shield review notes"]]) {
    const o = n.narratives[a];
    o && r.push(`## ${i}`, "", o.trim(), "");
  }
  return r.push("---", "", `Generated by BooHood Event Crew on ${n.generatedAt}.`, ""), r.join(`
`);
}
function Ce(n) {
  return n.replace(/\|/g, "\\|").replace(/\n/g, " ");
}
const je = {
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
}, Gn = {
  Ready: "muted",
  Waiting: "muted",
  Running: "aim",
  Completed: "ok",
  Failed: "err",
  Cancelled: "muted",
  "Requires review": "warn"
}, Jn = {
  Ready: "○",
  Waiting: "⏳",
  Running: "▶",
  Completed: "✓",
  Failed: "✕",
  Cancelled: "⊘",
  "Requires review": "!"
}, Yn = {
  DECLARED_CONFLICT: "err",
  POSSIBLE_CONFLICT: "warn",
  INFORMATION_MISSING: "warn",
  NO_DECLARED_CONFLICT: "ok"
}, Ze = (n) => ({ display: "grid", gap: 12, gridTemplateColumns: `repeat(auto-fit, minmax(${n}px, 1fr))` }), K = { display: "flex", flexDirection: "column", gap: 4, fontSize: 13 }, gt = { width: "100%", borderCollapse: "collapse", fontSize: 13 }, $ = { textAlign: "left", padding: "6px 8px", borderBottom: "1px solid var(--border, rgba(127,127,127,.25))", verticalAlign: "top" };
function Qn() {
  return he.map((n) => ({ agent: n, status: "Ready", summary: "", source: "crew" }));
}
function pt(n, e, t) {
  const s = URL.createObjectURL(new Blob([t], { type: e })), r = document.createElement("a");
  r.href = s, r.download = n, r.click(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
function ns() {
  const n = Rt(), e = Et(), [t, s] = le(je.christmas), [r, a] = le(Qn), [i, o] = le(null), [d, m] = le(!1), [u, C] = le(null), T = Zt(null), R = Se[t.theme], z = Bt(() => i ? Wn(i) : "", [i]), L = (h) => s((O) => ({ ...O, ...h })), J = (h) => L({ declaredAllergens: t.declaredAllergens.includes(h) ? t.declaredAllergens.filter((O) => O !== h) : [...t.declaredAllergens, h] });
  async function D() {
    C(null), o(null), m(!0);
    const h = new AbortController();
    T.current = h;
    try {
      const O = Date.now().toString(36), N = await Mn(t, Hn(n, O), a, h.signal);
      o(N), e(`${N.theme.brand} plan ready`, { type: "success" });
    } catch (O) {
      const N = O instanceof Error ? O.message : String(O);
      C(N), e("The crew could not finish the plan", { type: "error" });
    } finally {
      m(!1), T.current = null;
    }
  }
  const ye = t.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "event";
  return /* @__PURE__ */ b(Ue, { children: [
    /* @__PURE__ */ y("style", { children: "@media (prefers-reduced-motion: reduce){.bh-crew *{animation:none!important;transition:none!important}}" }),
    /* @__PURE__ */ y(
      Nt,
      {
        title: /* @__PURE__ */ b("span", { children: [
          R.emoji,
          " BooHood Event Crew"
        ] }),
        subtitle: "AI-powered community celebrations. One crew. Endless possibilities."
      }
    ),
    /* @__PURE__ */ b("div", { className: "bh-crew px-6 pb-8 overflow-y-auto flex-1 min-h-0", style: { display: "grid", gap: 16, alignContent: "start", gridAutoRows: "max-content" }, children: [
      /* @__PURE__ */ b("p", { role: "note", style: { fontSize: 13, margin: 0, padding: "8px 12px", borderLeft: "4px solid currentColor" }, children: [
        /* @__PURE__ */ y("strong", { children: "Dietary awareness only." }),
        " ",
        At
      ] }),
      /* @__PURE__ */ b(ce, { children: [
        /* @__PURE__ */ y(de, { children: "1. Describe the celebration" }),
        /* @__PURE__ */ b("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }, children: [
          /* @__PURE__ */ y(X, { onClick: () => s(je.christmas), disabled: d, children: "🎄 Christmas demo" }),
          /* @__PURE__ */ y(X, { onClick: () => s(je.halloween), disabled: d, children: "🎃 Halloween demo" })
        ] }),
        /* @__PURE__ */ b("div", { style: Ze(180), children: [
          /* @__PURE__ */ b("label", { style: K, children: [
            "Theme",
            /* @__PURE__ */ y("select", { value: t.theme, onChange: (h) => L({ theme: h.target.value }), disabled: d, style: { padding: 6 }, children: xt.map((h) => /* @__PURE__ */ b("option", { value: h, children: [
              Se[h].emoji,
              " ",
              Se[h].brand,
              " (",
              h,
              ")"
            ] }, h)) })
          ] }),
          /* @__PURE__ */ b("label", { style: K, children: [
            "Event name",
            /* @__PURE__ */ y(be, { value: t.title, onChange: (h) => L({ title: h.target.value }), disabled: d, maxLength: 120 })
          ] }),
          /* @__PURE__ */ b("label", { style: K, children: [
            "Guests",
            /* @__PURE__ */ y(be, { type: "number", min: 2, max: 500, value: t.guests, onChange: (h) => L({ guests: Number(h.target.value) }), disabled: d })
          ] }),
          /* @__PURE__ */ b("label", { style: K, children: [
            "Budget (",
            t.budget.currency,
            ")",
            /* @__PURE__ */ y(be, { type: "number", min: 1, value: t.budget.amount, onChange: (h) => L({ budget: { ...t.budget, amount: Number(h.target.value) } }), disabled: d })
          ] }),
          /* @__PURE__ */ b("label", { style: K, children: [
            "Duration (hours)",
            /* @__PURE__ */ y(be, { type: "number", min: 1, max: 24, value: t.durationHours, onChange: (h) => L({ durationHours: Number(h.target.value) }), disabled: d })
          ] }),
          /* @__PURE__ */ b("div", { style: K, children: [
            "Vegetarian options",
            /* @__PURE__ */ y(It, { checked: t.vegetarianOptions, onChange: (h) => L({ vegetarianOptions: h }), disabled: d, label: "Vegetarian options" })
          ] })
        ] }),
        /* @__PURE__ */ b("fieldset", { style: { border: 0, padding: 0, marginTop: 12 }, disabled: d, children: [
          /* @__PURE__ */ y("legend", { style: { fontSize: 13, marginBottom: 6 }, children: "Declared allergens (from neighbours, no names)" }),
          /* @__PURE__ */ y("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: yt.map((h) => /* @__PURE__ */ b("label", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, minHeight: 32 }, children: [
            /* @__PURE__ */ y("input", { type: "checkbox", checked: t.declaredAllergens.includes(h), onChange: () => J(h) }),
            Ve[h]
          ] }, h)) })
        ] }),
        /* @__PURE__ */ b("div", { style: { display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ y(X, { primary: !0, busy: d, onClick: D, children: "👻 Assemble my Crew" }),
          d && /* @__PURE__ */ y(X, { danger: !0, onClick: () => {
            var h;
            return (h = T.current) == null ? void 0 : h.abort();
          }, children: "Cancel" })
        ] }),
        u && /* @__PURE__ */ b("p", { role: "alert", style: { marginTop: 8 }, children: [
          "✕ ",
          u
        ] })
      ] }),
      /* @__PURE__ */ b(ce, { children: [
        /* @__PURE__ */ y(de, { children: "2. Your crew" }),
        /* @__PURE__ */ y("div", { style: Ze(220), "aria-live": "polite", children: r.map((h) => /* @__PURE__ */ b("div", { style: { border: "1px solid var(--border, rgba(127,127,127,.3))", borderRadius: 10, padding: 12 }, children: [
          /* @__PURE__ */ b("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ b("strong", { children: [
              Ae[h.agent].icon,
              " ",
              Ae[h.agent].label
            ] }),
            /* @__PURE__ */ b(We, { variant: Gn[h.status], children: [
              Jn[h.status],
              " ",
              h.status
            ] })
          ] }),
          /* @__PURE__ */ y("div", { style: { fontSize: 12, opacity: 0.8, marginTop: 4 }, children: Ae[h.agent].role }),
          (h.summary || h.error) && /* @__PURE__ */ y("div", { style: { fontSize: 13, marginTop: 6 }, children: h.error ? `Error: ${h.error}` : h.summary }),
          h.source === "deterministic" && h.status !== "Ready" && /* @__PURE__ */ y("div", { style: { fontSize: 11, marginTop: 4 }, children: "Local rules" })
        ] }, h.agent)) })
      ] }),
      i && /* @__PURE__ */ b(Ue, { children: [
        /* @__PURE__ */ b("div", { style: Ze(150), children: [
          /* @__PURE__ */ y(ke, { label: "Guests", value: i.request.guests }),
          /* @__PURE__ */ y(ke, { label: "Dishes", value: i.recipes.length }),
          /* @__PURE__ */ y(ke, { label: "Flagged dishes", value: i.verdicts.filter((h) => h.status !== "NO_DECLARED_CONFLICT").length }),
          /* @__PURE__ */ y(ke, { label: `Estimate (${i.budget.currency})`, value: `${i.budget.estimatedTotal} / ${i.budget.budget}`, accent: !0 })
        ] }),
        /* @__PURE__ */ b(ce, { children: [
          /* @__PURE__ */ y(de, { children: "3. Menu and Magic Shield" }),
          /* @__PURE__ */ b("p", { style: { fontSize: 12, marginTop: 0 }, children: [
            "Menu source: ",
            i.menuSource === "crew" ? "Recipe Witch agent" : "synthetic catalog (agent unavailable)",
            ". Statuses come from deterministic rules; an AI review can only raise them."
          ] }),
          /* @__PURE__ */ y("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ b("table", { style: gt, children: [
            /* @__PURE__ */ y("thead", { children: /* @__PURE__ */ b("tr", { children: [
              /* @__PURE__ */ y("th", { style: $, children: "Dish" }),
              /* @__PURE__ */ y("th", { style: $, children: "Serves" }),
              /* @__PURE__ */ y("th", { style: $, children: "Magic Shield" }),
              /* @__PURE__ */ y("th", { style: $, children: "Reason" })
            ] }) }),
            /* @__PURE__ */ y("tbody", { children: i.recipes.map((h, O) => {
              const N = i.verdicts[O];
              return /* @__PURE__ */ b("tr", { children: [
                /* @__PURE__ */ b("td", { style: $, children: [
                  h.name,
                  h.vegetarian ? " (V)" : "",
                  /* @__PURE__ */ y("div", { style: { fontSize: 11, opacity: 0.8 }, children: h.course })
                ] }),
                /* @__PURE__ */ y("td", { style: $, children: h.servings }),
                /* @__PURE__ */ y("td", { style: $, children: /* @__PURE__ */ b(We, { variant: Yn[N.status], title: N.status, children: [
                  ze[N.status].icon,
                  " ",
                  ze[N.status].label
                ] }) }),
                /* @__PURE__ */ y("td", { style: $, children: N.reason })
              ] }, h.id);
            }) })
          ] }) })
        ] }),
        /* @__PURE__ */ b(ce, { children: [
          /* @__PURE__ */ y(de, { children: "4. Shopping list" }),
          /* @__PURE__ */ b("p", { style: { fontSize: 13, marginTop: 0 }, children: [
            i.budget.withinBudget ? "✓ Within budget" : "! Over budget",
            ": about ",
            i.budget.estimatedTotal,
            " ",
            i.budget.currency,
            " of ",
            i.budget.budget,
            ". Prices are synthetic estimates",
            i.budget.fallbackPriced.length ? `; ${i.budget.fallbackPriced.length} item(s) use a generic per-kg, per-litre or per-unit price` : "",
            "."
          ] }),
          /* @__PURE__ */ y("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ b("table", { style: gt, children: [
            /* @__PURE__ */ y("thead", { children: /* @__PURE__ */ b("tr", { children: [
              /* @__PURE__ */ y("th", { style: $, children: "Item" }),
              /* @__PURE__ */ y("th", { style: $, children: "Quantity" }),
              /* @__PURE__ */ y("th", { style: $, children: "Estimate" })
            ] }) }),
            /* @__PURE__ */ y("tbody", { children: i.shopping.map((h) => /* @__PURE__ */ b("tr", { children: [
              /* @__PURE__ */ y("td", { style: $, children: h.name }),
              /* @__PURE__ */ b("td", { style: $, children: [
                h.quantity,
                " ",
                h.unit
              ] }),
              /* @__PURE__ */ y("td", { style: $, children: h.estimatedCost === null ? "n/a" : `${h.estimatedCost} ${i.budget.currency}` })
            ] }, h.name + h.unit)) })
          ] }) })
        ] }),
        /* @__PURE__ */ b(ce, { children: [
          /* @__PURE__ */ y(de, { children: "5. Full plan" }),
          /* @__PURE__ */ b("div", { style: { display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ y(X, { onClick: () => pt(`${ye}.md`, "text/markdown", z), children: "⬇ Export Markdown" }),
            /* @__PURE__ */ y(X, { onClick: () => pt(`${ye}.json`, "application/json", Un(i)), children: "⬇ Export JSON" })
          ] }),
          /* @__PURE__ */ y(jt, { content: z })
        ] })
      ] })
    ] })
  ] });
}
export {
  ns as default
};
