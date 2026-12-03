import { useAppApi as e, useNotify as t } from "@kirocrew/app-sdk";
import { Badge as n, Btn as r, Card as i, CardTitle as a, Input as o, MarkdownRenderer as s, PageHeader as c, StatCard as l, Toggle as u } from "@kirocrew/app-sdk/ui";
import { useMemo as d, useRef as f, useState as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
// src/lib/allergens.ts
var _ = [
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
], ee = {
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
}, te = {
	gluten: /* @__PURE__ */ "wheat.flour.bread.breadcrumbs.pasta.barley.rye.spelt.couscous.semolina.bulgur.pastry.puff pastry.gingerbread.biscuit.biscuits.cracker.crackers.noodles.seitan.malt.beer.croutons.panettone.tortilla.stuffing".split("."),
	crustaceans: [
		"shrimp",
		"prawn",
		"prawns",
		"crab",
		"lobster",
		"crayfish",
		"langoustine"
	],
	eggs: [
		"egg",
		"eggs",
		"mayonnaise",
		"meringue",
		"aioli",
		"custard",
		"eggnog"
	],
	fish: [
		"fish",
		"salmon",
		"tuna",
		"cod",
		"anchovy",
		"anchovies",
		"sardine",
		"sardines",
		"hake",
		"trout",
		"fish sauce"
	],
	peanuts: [
		"peanut",
		"peanuts",
		"peanut butter",
		"groundnut"
	],
	soy: [
		"soy",
		"soya",
		"tofu",
		"tempeh",
		"edamame",
		"miso",
		"soy sauce",
		"tamari"
	],
	milk: [
		"milk",
		"butter",
		"cream",
		"cheese",
		"yogurt",
		"yoghurt",
		"mozzarella",
		"parmesan",
		"feta",
		"ricotta",
		"mascarpone",
		"ghee",
		"whey",
		"buttermilk",
		"creme fraiche",
		"cream cheese",
		"eggnog"
	],
	tree_nuts: [
		"almond",
		"almonds",
		"walnut",
		"walnuts",
		"hazelnut",
		"hazelnuts",
		"cashew",
		"cashews",
		"pistachio",
		"pistachios",
		"pecan",
		"pecans",
		"macadamia",
		"brazil nut",
		"chestnut",
		"chestnuts",
		"marzipan",
		"praline",
		"pine nuts",
		"pesto",
		"nougat",
		"turron"
	],
	celery: [
		"celery",
		"celeriac",
		"celery salt"
	],
	mustard: ["mustard", "dijon"],
	sesame: [
		"sesame",
		"tahini",
		"hummus"
	],
	sulphites: [
		"wine",
		"mulled wine",
		"dried apricots",
		"vinegar",
		"cider"
	],
	lupin: ["lupin", "lupini"],
	molluscs: [
		"mussel",
		"mussels",
		"clam",
		"clams",
		"squid",
		"octopus",
		"oyster",
		"oysters",
		"scallop",
		"scallops"
	]
}, v = {
	gluten: [
		"oats",
		"stock",
		"broth",
		"gravy",
		"soy sauce",
		"chocolate",
		"sprinkles",
		"sausage",
		"sausages",
		"spice mix"
	],
	crustaceans: ["seafood mix", "paella mix"],
	eggs: [
		"fresh pasta",
		"cake mix",
		"brioche"
	],
	fish: ["worcestershire sauce", "caesar dressing"],
	peanuts: [
		"chocolate",
		"granola",
		"trail mix",
		"satay"
	],
	soy: [
		"chocolate",
		"vegetable oil",
		"veggie burger",
		"sausages"
	],
	milk: [
		"chocolate",
		"brioche",
		"cake mix",
		"pesto"
	],
	tree_nuts: [
		"chocolate",
		"granola",
		"trail mix",
		"muesli",
		"cookies",
		"cake mix",
		"ice cream"
	],
	celery: [
		"stock",
		"broth",
		"gravy",
		"spice mix"
	],
	mustard: [
		"dressing",
		"vinaigrette",
		"spice mix",
		"curry powder"
	],
	sesame: [
		"bread",
		"crackers",
		"bagel"
	],
	sulphites: [
		"sausages",
		"dried fruit",
		"pickles"
	],
	lupin: ["flour"],
	molluscs: ["seafood mix", "oyster sauce"]
}, y = {
	gluten: ["gluten-free", "gluten free"],
	milk: [
		"dairy-free",
		"dairy free",
		"plant-based",
		"oat milk",
		"soy milk",
		"almond milk",
		"rice milk",
		"coconut milk",
		"coconut yogurt",
		"coconut cream"
	],
	eggs: ["egg-free", "egg free"],
	tree_nuts: ["nut-free", "nut free"],
	peanuts: [
		"nut-free",
		"nut free",
		"peanut-free"
	],
	soy: ["soy-free", "soy free"]
}, ne = [
	"store-bought",
	"ready-made",
	"processed",
	"sauce",
	"mix",
	"seasoning",
	"topping",
	"filling",
	"spread",
	"snacks"
];
function re(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
}
function b(e, t) {
	let n = ` ${re(e)} `, r = re(t);
	return r ? n.includes(` ${r} `) : !1;
}
// node_modules/zod/v4/core/util.js
function x(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function ie(e, t = "|") {
	return e.map((e) => xe(e)).join(t);
}
function S(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var ae = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function oe(e) {
	return new ae(e);
}
function se(e) {
	return e == null;
}
function C(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function ce(e, t) {
	let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
	return Math.abs(n - r) < i ? 0 : n - r;
}
function w(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function T(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function E(e) {
	return T(e._zod.def) ?? e._zod.def.shape;
}
function le(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return w(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function ue(e, t, n) {
	t in e ? w(e, t, n) : e[t] = n;
}
function D(e, t, n, r) {
	let i = E(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? le(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : ue(e, a, r ? r(n.value, a) : n.value));
	}
}
function de(e, t) {
	for (let n of Reflect.ownKeys(t)) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.enumerable && (r.get ? le(e, n, () => t[n]) : ue(e, n, r.value));
	}
}
function O(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function fe(e) {
	return JSON.stringify(e);
}
function pe(e) {
	return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var me = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function he(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var ge = /* @__PURE__*/ oe(() => {
	if (I.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function _e(e) {
	if (he(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return he(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function ve(e) {
	return _e(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var ye = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function be(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function k(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function A(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function xe(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Se(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Ce = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, we = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function Te(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
	let i = {};
	return D(i, e, Ee(e, t)), k(e, O(n, {
		shape: i,
		checks: []
	}));
}
function Ee(e, t) {
	let n = E(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function De(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
	let i = new Set(Ee(e, t)), a = {};
	return D(a, e, Reflect.ownKeys(E(e)).filter((e) => !i.has(e))), k(e, O(n, {
		shape: a,
		checks: []
	}));
}
function Oe(e, t) {
	if (!_e(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) {
		let n = E(e);
		for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return k(e, O(e._zod.def, { shape: ke(e, t) }));
}
function ke(e, t) {
	let n = {};
	return D(n, e, Reflect.ownKeys(E(e))), de(n, t), n;
}
function Ae(e, t) {
	if (!_e(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return k(e, O(e._zod.def, { shape: ke(e, t) }));
}
function je(e, t) {
	if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	let n = {};
	return D(n, e, Reflect.ownKeys(E(e))), D(n, t, Reflect.ownKeys(E(t))), k(e, O(e._zod.def, {
		shape: n,
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: t._zod.def.checks ?? []
	}));
}
function Me(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(Ee(t, n)) : void 0, o = {};
	return D(o, t, Reflect.ownKeys(E(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), k(t, O(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function Ne(e, t, n) {
	let r = n ? new Set(Ee(t, n)) : void 0, i = {};
	return D(i, t, Reflect.ownKeys(E(t)), (t, n) => r && !r.has(n) ? t : new e({
		type: "nonoptional",
		innerType: t
	})), k(t, O(t._zod.def, { shape: i }));
}
function j(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function Pe(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function Fe(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function Ie(e) {
	return typeof e == "string" ? e : e?.message;
}
function Le(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = n._zod.def;
		if (!/_(length|size)$|_equals$/.test(e.check)) break;
		let r = e.maximum ?? e.length ?? e.size;
		r >= 0 && t.push([r, n]);
	}
	return t;
}
function Re(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function ze(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : Ie(e.inst?._zod.def?.error?.(e)) ?? Ie(a?.(e)) ?? Ie(t?.error?.(e)) ?? Ie(n.customError?.(e)) ?? Ie(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var Be = /[\uD800-\uDBFF]/;
function Ve(e) {
	let t = e.length;
	if (!Be.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function He(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Ue(e) {
	let t = typeof e;
	switch (t) {
		case "number": return Number.isNaN(e) ? "nan" : "number";
		case "object": {
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			let t = e;
			if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor) return t.constructor.name;
		}
	}
	return t;
}
function We(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function Ge(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : Je(e, n, r.value);
	}
}
function M(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function Ke(e, t, n) {
	return M(e, t, n, !1);
}
/* @__NO_SIDE_EFFECTS__ */
function qe(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return M(this, n, r(this));
			},
			set(e) {
				M(this, n, e);
			}
		});
	}
	return t;
}
function Je(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : M(this, t, n.bind(this));
		},
		set(e) {
			M(this, t, e);
		}
	});
}
function Ye(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var Xe, Ze = !1, Qe = {
	configurable: !0,
	get() {
		Ze = !0;
	}
};
function N(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && Xe !== e._zod ? Xe = void 0 : (Xe = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, Qe);
			let e = Ze;
			Ze = !1;
			try {
				let r = n(this);
				return Ze ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), Ze ||= e, r;
			} catch (n) {
				throw delete this[t], Ze ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function $e(e, t, n, r) {
	let i = Ye(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
var et = "~constantCatch";
function tt(e) {
	let t = () => e;
	return t[et] = !0, t;
}
// node_modules/zod/v4/core/core.js
var nt, rt = {
	value: void 0,
	enumerable: !1
}, it = "captureStackTrace" in Error ? Error : null;
function at(e) {
	let t = it;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return it = null, new e();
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
/* @__NO_SIDE_EFFECTS__ */
function P(e, t, n, r) {
	let i = {};
	function a(e) {
		this.def = e, this.constr = d, this.traits = /* @__PURE__ */ new Set();
	}
	a.prototype = i;
	let o = n, s = o && /* @__PURE__ */ new WeakSet();
	function c(n, r) {
		if (!n._zod) {
			rt.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", rt);
			} finally {
				rt.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), Ge(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? at(u) : this;
		c(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var F = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, ot = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(nt = globalThis).__zod_globalConfig ?? (nt.__zod_globalConfig = {});
var I = globalThis.__zod_globalConfig;
function L(e) {
	return e && Object.assign(I, e), I;
}
// node_modules/zod/v4/core/errors.js
function st() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, S, 2), e.message;
}
function ct(e) {
	this._zod.message = e;
}
var lt = {
	get: st,
	set: ct,
	enumerable: !0,
	configurable: !0
}, ut = {
	value: void 0,
	enumerable: !1
}, dt = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), ft = /* @__PURE__ */ P("$ZodError", (e, t) => {
	e.name = "$ZodError", ut.value = t, Object.defineProperty(e, "issues", ut), ut.value = void 0, Object.defineProperty(e, "message", lt);
	let n = Object.getPrototypeOf(e);
	dt.has(n) || (dt.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
});
function pt(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function mt(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? pt(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function ht(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e, i = []) => {
		for (let a of e.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
		else if (a.code === "invalid_key") r({ issues: a.issues }, [...i, ...a.path]);
		else if (a.code === "invalid_element") r({ issues: a.issues }, [...i, ...a.path]);
		else {
			let e = [...i, ...a.path];
			if (e.length === 0) n._errors.push(t(a));
			else {
				let r = n, i = 0;
				for (; i < e.length;) {
					let n = e[i], o = i === e.length - 1;
					if (n === "_errors") {
						o && r._errors.push(t(a)), i++;
						continue;
					}
					Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
						value: { _errors: [] },
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
					let s = r[n];
					o && s._errors.push(t(a)), r = s, i++;
				}
			}
		}
	};
	return r(e), n;
}
// node_modules/zod/v4/core/parse.js
function gt(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var _t = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new F();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => ze(e, o, L())));
			throw me(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, vt = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => ze(e, o, L())));
			throw me(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, yt = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new F();
	return a.issues.length ? bt(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function bt(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => ze(e, n, L()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var xt = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? bt(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, St = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), Ct = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), wt = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== St) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return Tt(e, t, n);
});
function Tt(e, t, n) {
	let r = n ? {
		...n,
		async: !1,
		abortEarly: !0
	} : {
		async: !1,
		abortEarly: !0
	}, i = e._zod.bag.fallbackRun, a;
	if (i ? (r[Ct] = !0, a = i({
		value: t,
		issues: []
	}, r)) : a = e._zod.run({
		value: t,
		issues: []
	}, r), a instanceof Promise) throw new F();
	return a.issues.length === 0;
}
var Et = async (e, t, n) => {
	let r = n ? {
		...n,
		async: !0,
		abortEarly: !0
	} : {
		async: !0,
		abortEarly: !0
	}, i = e._zod.run({
		value: t,
		issues: []
	}, r);
	return i instanceof Promise && (i = await i), i.issues.length === 0;
}, Dt = (e) => {
	let t = _t(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, gt(n, a));
	};
	return n;
}, Ot = (e) => {
	let t = _t(e), n = (e, r, i, a) => t(e, r, i, gt(n, a));
	return n;
}, kt = (e) => {
	let t = vt(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, gt(n, a));
	};
	return n;
}, At = (e) => {
	let t = vt(e), n = async (e, r, i, a) => await t(e, r, i, gt(n, a));
	return n;
}, jt = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return yt(e)(t, n, i);
}, Mt = (e) => (t, n, r) => yt(e)(t, n, r), Nt = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return xt(e)(t, n, i);
}, Pt = (e) => async (t, n, r) => xt(e)(t, n, r), Ft = /^[cC][0-9a-z]{6,}$/, It = /^[0-9a-z]+$/, Lt = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Rt = /^[0-9a-vA-V]{20}$/, zt = /^[A-Za-z0-9]{27}$/, Bt = /^[a-zA-Z0-9_-]{21}$/;
function Vt(e) {
	return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Ht = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Ut = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Wt = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Gt = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Kt = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function qt() {
	return new RegExp(Kt, "u");
}
var Jt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Yt = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Xt = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Zt = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Qt = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, $t = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, en = /^https?$/, tn = /^\+[1-9]\d{6,14}$/, nn = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function rn(e) {
	return RegExp(`^${e}$`);
}
var an = /*@__PURE__*/ rn(nn);
function on(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function sn(e) {
	return RegExp(`^${on(e)}$`);
}
function cn(e) {
	let t = ["Z"];
	e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let n = `${on({
		precision: e.precision,
		seconds: !0
	})}(?:${t.join("|")})`, r = e.local ? `${n}|${on({ precision: e.precision })}` : n;
	return RegExp(`^${nn}T(?:${r})$`);
}
var ln = /^[\s\S]{0,}$/, un = /^-?\d+(?:\.\d+)?$/, dn = /^(?:true|false)$/i, fn = /^[^A-Z]*$/, pn = /^[^a-z]*$/, R = /*@__PURE__*/ P("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), mn = (e) => {
	let t = e.value;
	return !se(t) && t.length !== void 0;
}, hn = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, gn = /*@__PURE__*/ P("$ZodCheckLessThan", (e, t) => {
	R.init(e, t);
	let n = hn[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: hn[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), _n = /*@__PURE__*/ P("$ZodCheckGreaterThan", (e, t) => {
	R.init(e, t);
	let n = hn[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: hn[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), vn = /*@__PURE__*/ P("$ZodCheckMultipleOf", (e, t) => {
	R.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : ce(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), yn = /*@__PURE__*/ P("$ZodCheckNumberFormat", (e, t) => {
	R.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = Ce[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), bn = /*@__PURE__*/ P("$ZodCheckMaxLength", (e, t) => {
	var n;
	R.init(e, t), (n = e._zod.def).when ?? (n.when = mn), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? Ve(r) : i) <= t.maximum) return;
		let a = He(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), xn = /*@__PURE__*/ P("$ZodCheckMinLength", (e, t) => {
	var n;
	R.init(e, t), (n = e._zod.def).when ?? (n.when = mn), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? Ve(r) : i) >= t.minimum) return;
		let a = He(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), Sn = /*@__PURE__*/ P("$ZodCheckLengthEquals", (e, t) => {
	var n;
	R.init(e, t), (n = e._zod.def).when ?? (n.when = mn), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? Ve(r) : i;
		if (a === t.length) return;
		let o = He(r), s = a > t.length;
		n.issues.push({
			origin: o,
			...s ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Cn = /*@__PURE__*/ P("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	R.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), wn = /*@__PURE__*/ P("$ZodCheckRegex", (e, t) => {
	Cn.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), Tn = /*@__PURE__*/ P("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= fn, Cn.init(e, t);
}), En = /*@__PURE__*/ P("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= pn, Cn.init(e, t);
}), Dn = /*@__PURE__*/ P("$ZodCheckIncludes", (e, t) => {
	R.init(e, t);
	let n = be(t.includes);
	t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), On = /*@__PURE__*/ P("$ZodCheckStartsWith", (e, t) => {
	R.init(e, t);
	let n = RegExp(`^${be(t.prefix)}.*`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), kn = /*@__PURE__*/ P("$ZodCheckEndsWith", (e, t) => {
	R.init(e, t);
	let n = RegExp(`.*${be(t.suffix)}$`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), An = /*@__PURE__*/ P("$ZodCheckOverwrite", (e, t) => {
	R.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), jn = class {
	constructor(e = [], t = {}) {
		this.content = [], this.indent = 0, this.args = e, this.closed = t;
	}
	indented(e) {
		this.indent += 1;
		try {
			e(this);
		} finally {
			--this.indent;
		}
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.content ?? [""];
		return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(...Object.values(this.closed));
	}
}, Mn = {
	major: 4,
	minor: 6,
	patch: 7
}, z = /*@__PURE__*/ P("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Mn;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = j(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (Pe(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new F();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (Re(t.issues, n, e), i ||= j(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					Re(t.issues, n, e), i ||= j(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (j(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new F();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new F();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return Ke(this, "~standard", Fn(this));
	},
	set "~standard"(e) {
		M(this, "~standard", e);
	}
}), Nn = (e, t) => e.issues.length ? { issues: e.issues.map((e) => ze(e, t, L())) } : { value: e.value };
async function Pn(e, t) {
	let n = { async: !0 };
	return Nn(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function Fn(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return Nn(r, n);
			} catch {}
			return Pn(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var In = /*@__PURE__*/ P("$ZodString", (e, t) => {
	z.init(e, t), e._zod.pattern = t.pattern ?? ln, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), B = /*@__PURE__*/ P("$ZodStringFormat", (e, t) => {
	Cn.init(e, t), In.init(e, t);
}), Ln = /*@__PURE__*/ P("$ZodGUID", (e, t) => {
	t.pattern ??= Ut, B.init(e, t);
}), Rn = /*@__PURE__*/ P("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= Wt(e);
	} else t.pattern ??= Wt();
	B.init(e, t);
}), zn = /*@__PURE__*/ P("$ZodEmail", (e, t) => {
	t.pattern ??= Gt, B.init(e, t);
});
function Bn(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function Vn(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Bn(e) || 2 : Hn(e, t);
}
function Hn(e, t) {
	if (!t.normalize && t.protocol?.source === en.source && !/^https?:\/\//i.test(e)) return 1;
	try {
		if (typeof URL < "u") {
			let t = URL;
			if (typeof t.parse == "function") return t.parse(e) ?? 2;
		}
		return new URL(e);
	} catch {
		return 2;
	}
}
var Un = /[\t\n\r]/g;
function Wn(e) {
	return e.replace(Un, "");
}
function Gn(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function Kn(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var qn = /*@__PURE__*/ P("$ZodURL", (e, t) => {
	B.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = Vn(r, t);
			if (i === 1) {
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
			if (i === 2) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === !0) {
				n.value = Wn(r);
				return;
			}
			t.hostname && !Gn(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !Kn(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : Wn(r);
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
}), Jn = /*@__PURE__*/ P("$ZodEmoji", (e, t) => {
	t.pattern ??= qt(), B.init(e, t);
}), Yn = /*@__PURE__*/ P("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? Bt : Vt(t.length), B.init(e, t);
}), Xn = /*@__PURE__*/ P("$ZodCUID", (e, t) => {
	t.pattern ??= Ft, B.init(e, t);
}), Zn = /*@__PURE__*/ P("$ZodCUID2", (e, t) => {
	t.pattern ??= It, B.init(e, t);
}), Qn = /*@__PURE__*/ P("$ZodULID", (e, t) => {
	t.pattern ??= Lt, B.init(e, t);
}), $n = /*@__PURE__*/ P("$ZodXID", (e, t) => {
	t.pattern ??= Rt, B.init(e, t);
}), er = /*@__PURE__*/ P("$ZodKSUID", (e, t) => {
	t.pattern ??= zt, B.init(e, t);
}), tr = /*@__PURE__*/ P("$ZodISODateTime", (e, t) => {
	t.pattern ??= cn(t), B.init(e, t);
}), nr = /*@__PURE__*/ P("$ZodISODate", (e, t) => {
	t.pattern ??= an, B.init(e, t);
}), rr = /*@__PURE__*/ P("$ZodISOTime", (e, t) => {
	t.pattern ??= sn(t), B.init(e, t);
}), ir = /*@__PURE__*/ P("$ZodISODuration", (e, t) => {
	t.pattern ??= Ht, B.init(e, t);
}), ar = /*@__PURE__*/ P("$ZodIPv4", (e, t) => {
	t.pattern ??= Jt, B.init(e, t);
}), or = /^[0-9a-fA-F:.]+$/;
function sr(e) {
	return or.test(e) ? Bn(`http://[${e}]`) : !1;
}
var cr = /*@__PURE__*/ P("$ZodIPv6", (e, t) => {
	t.pattern ??= Yt, B.init(e, t), e._zod.check = (n) => {
		sr(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), lr = /*@__PURE__*/ P("$ZodCIDRv4", (e, t) => {
	t.pattern ??= Xt, B.init(e, t);
});
function ur(e) {
	let t = e.split("/");
	if (t.length !== 2) return !1;
	let [n, r] = t;
	if (!r) return !1;
	let i = Number(r);
	return `${i}` !== r || i < 0 || i > 128 ? !1 : sr(n);
}
var dr = /*@__PURE__*/ P("$ZodCIDRv6", (e, t) => {
	t.pattern ??= Zt, B.init(e, t), e._zod.check = (n) => {
		ur(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function fr(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var pr = /^[0-9a-zA-Z+/]*={0,2}$/, mr = /*@__PURE__*/ P("$ZodBase64", (e, t) => {
	t.pattern ??= pr, B.init(e, t), e._zod.check = (n) => {
		fr(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), hr = /^[A-Za-z0-9_-]*$/;
function gr(e) {
	if (!hr.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return fr(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var _r = /*@__PURE__*/ P("$ZodBase64URL", (e, t) => {
	t.pattern ??= hr, B.init(e, t), e._zod.check = (n) => {
		gr(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), vr = /*@__PURE__*/ P("$ZodE164", (e, t) => {
	t.pattern ??= tn, B.init(e, t);
});
function yr(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var br = /*@__PURE__*/ P("$ZodJWT", (e, t) => {
	B.init(e, t), e._zod.check = (n) => {
		yr(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), xr = /*@__PURE__*/ P("$ZodNumber", (e, t) => {
	z.init(e, t), e._zod.pattern = un, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), Sr = /*@__PURE__*/ P("$ZodNumberFormat", (e, t) => {
	yn.init(e, t), xr.init(e, t);
}), Cr = /*@__PURE__*/ P("$ZodBoolean", (e, t) => {
	z.init(e, t), e._zod.pattern = dn, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), wr = /*@__PURE__*/ P("$ZodUnknown", (e, t) => {
	z.init(e, t), e._zod.parse = (e) => e;
}), Tr = /*@__PURE__*/ P("$ZodNever", (e, t) => {
	z.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function Er(e, t) {
	let n = Le(e._zod.def.checks);
	if (!n.length) return;
	let r = Math.min(...n.map((e) => e[0])), i = e._zod.parse;
	e._zod.parse = (n, a) => {
		let o = t(n.value);
		if (o > r && !a?.skipChecks && a?.direction !== "backward") {
			for (let [t, r] of Le(e._zod.def.checks)) if (o > t && r._zod.def.when(n)) {
				let t = n.issues.length;
				return r._zod.check(n), n.issues[t].continue = !1, Re(n.issues, t, e), n;
			}
		}
		return i(n, a);
	};
}
var Dr = (e) => Array.isArray(e) ? e.length : -1;
function Or(e, t, n) {
	e.issues.length && t.issues.push(...Fe(n, e.issues)), t.value[n] = e.value;
}
var kr = /*@__PURE__*/ P("$ZodArray", (e, t) => {
	z.init(e, t);
	let n = I.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => Or(t, r, e)));
			else if (Or(c, r, e), s && c.issues.length !== 0 && j(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	}, Er(e, Dr);
});
function Ar(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...Fe(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var jr = [];
function Mr(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : jr, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = Se(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function Nr(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (j(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => Ar(e, n, i, t, d, f))) : Ar(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var Pr = /*@__PURE__*/ P("$ZodObject", (e, t) => {
	z.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = oe(() => Mr(t));
	N(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || w(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = he, o = t.catchall, s, c = I.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (j(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => Ar(n, t, e, r, a, o))) : Ar(s, t, e, r, a, o);
		}
		return o ? Nr(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), Fr = /*@__PURE__*/ P("$ZodObjectJIT", (e, t) => {
	Pr.init(e, t);
	let n = e._zod.parse, r = oe(() => Mr(t)), i = I.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new jn(["payload", "ctx"], {
			shape: t,
			inst: e,
			memo: i,
			syms: a
		}), s = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		o.write("const input = payload.value;");
		let l = Object.create(null), u = 0;
		for (let e of n.allKeys) l[e] = `key_${u++}`;
		o.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
		for (let e of n.allKeys) {
			if (e === "__proto__") continue;
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : fe(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, p = u?._zod?.optout === "optional";
			if (o.write(`const ${n} = ${s(r)};`), f && p) {
				let e = d === "optional" ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
				o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
			} else f ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `), d === "defaulted" ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
		}
		return o.write("payload.value = newResult;"), o.write("return payload;"), o.compile();
	}, o, s = he, c = !I.jitless, l = c && ge.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let p = i.value;
		return s(p) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? Nr([], p, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), i);
	};
});
function Ir(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !j(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => ze(e, r, L())))
	}), t);
}
var Lr = /*@__PURE__*/ P("$ZodUnion", (e, t) => {
	z.init(e, t), N(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), N(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), N(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), N(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => C(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1 ? t.options[0]._zod.run : null;
	e._zod.parse = (r, i) => {
		if (n) return n(r, i);
		let a = !1, o = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: r.value,
				issues: []
			}, i);
			if (t instanceof Promise) o.push(t), a = !0;
			else {
				if (t.issues.length === 0) return t;
				o.push(t);
			}
		}
		return a ? Promise.all(o).then((t) => Ir(t, r, e, i)) : Ir(o, r, e, i);
	};
}), Rr = /*@__PURE__*/ P("$ZodIntersection", (e, t) => {
	z.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => Br(e, t, n)) : Br(e, i, a);
	};
});
function zr(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (_e(e) && _e(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = zr(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = zr(e[r], t[r]);
			if (!i.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...i.mergeErrorPath]
			};
			n.push(i.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function Br(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n;
		if (e.code === "unrecognized_keys" && !e.path?.length) i ??= e, n = e.keys;
		else if (e.code === "invalid_key" && e.origin === "record" && e.path?.length === 1) {
			let t = String(e.path[0]);
			a.has(t) || a.set(t, e), n = [t];
		} else return !1;
		for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
		return !0;
	};
	for (let n of t.issues) o(n, "l") || e.issues.push(n);
	for (let t of n.issues) o(t, "r") || e.issues.push(t);
	let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
	if (s.length) {
		let t = i ? s.filter((e) => i.keys.includes(e)) : [];
		t.length && e.issues.push({
			...i,
			keys: t
		});
		for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
	}
	let c = zr(t.value, n.value);
	if (!c.valid) {
		if (j(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var Vr = /*@__PURE__*/ P("$ZodEnum", (e, t) => {
	z.init(e, t);
	let n = x(t.entries), r = new Set(n);
	e._zod.values = r, N(e, "pattern", (e) => {
		let t = x(e.def.entries).filter((e) => ye.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => be(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), Hr = /*@__PURE__*/ P("$ZodTransform", (e, t) => {
	z.init(e, t), e._zod.optin = "optional", I.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new ot(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new F();
		return n.value = i, n;
	};
});
function Ur(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var Wr = /*@__PURE__*/ P("$ZodOptional", (e, t) => {
	z.init(e, t), N(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", N(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), N(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${C(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => Ur(e, t)) : Ur(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), Gr = /*@__PURE__*/ P("$ZodExactOptional", (e, t) => {
	Wr.init(e, t), N(e, "values", (e) => e.def.innerType._zod.values), N(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), Kr = /*@__PURE__*/ P("$ZodNullable", (e, t) => {
	z.init(e, t), N(e, "optin", (e) => e.def.innerType._zod.optin), N(e, "optout", (e) => e.def.innerType._zod.optout), N(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${C(t.source)}|null)$`) : void 0;
	}), N(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), qr = /*@__PURE__*/ P("$ZodDefault", (e, t) => {
	z.init(e, t), e._zod.optin = "defaulted", N(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Jr(e, t)) : Jr(r, t);
	};
});
function Jr(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Yr = /*@__PURE__*/ P("$ZodPrefault", (e, t) => {
	z.init(e, t), e._zod.optin = "defaulted", N(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), Xr = /*@__PURE__*/ P("$ZodNonOptional", (e, t) => {
	z.init(e, t), N(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => Zr(t, e)) : Zr(i, e);
	};
});
function Zr(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function Qr(e, t, n, r) {
	return t.issues.length ? (e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => ze(e, r, L())) },
		input: e.value
	}), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var $r = /*@__PURE__*/ P("$ZodCatch", (e, t) => {
	z.init(e, t), N(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), N(e, "optout", (e) => e.def.innerType._zod.optout), N(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => Qr(e, r, t, n)) : Qr(e, r, t, n);
	};
}), ei = /*@__PURE__*/ P("$ZodPipe", (e, t) => {
	z.init(e, t), N(e, "values", (e) => e.def.in._zod.values), N(e, "optin", (e) => e.def.in._zod.optin), N(e, "optout", (e) => e.def.out._zod.optout), N(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => ti(e, t.in, n)) : ti(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => ti(e, t.out, n)) : ti(r, t.out, n);
	};
});
function ti(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var ni = /*@__PURE__*/ P("$ZodReadonly", (e, t) => {
	z.init(e, t), N(e, "propValues", (e) => e.def.innerType._zod.propValues), N(e, "values", (e) => e.def.innerType._zod.values), N(e, "optin", (e) => e.def.innerType?._zod?.optin), N(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(ri) : ri(r);
	};
});
function ri(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var ii = /*@__PURE__*/ P("$ZodCustom", (e, t) => {
	R.init(e, t), z.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => ai(t, n, r, e));
		ai(i, n, r, e);
	};
});
function ai(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(We(e));
	}
}
// node_modules/zod/v4/core/memoizer.js
var oi = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, si = "~memo", ci = [];
function li(e) {
	return typeof e == "object" && !!e;
}
function ui(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var di = /*@__PURE__*/ new WeakMap(), fi = 0, pi = 1, mi = 2;
function hi(e, t, n) {
	let r = di.get(e);
	if (r !== void 0) return r ? mi : fi;
	if (t.has(e)) return mi;
	t.add(e);
	let i = fi, a = (e) => {
		if (i !== mi && e?._zod) {
			let r = hi(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = fi;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? pi : o.value?._zod ? hi(o.value, t, n) : fi;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = T(c);
			s(e ? o(e, !0) : pi), a(c.catchall);
			break;
		}
		case "array":
			a(c.element);
			break;
		case "tuple":
			for (let e of c.items) a(e);
			a(c.rest);
			break;
		case "record":
		case "map":
			a(c.keyType), a(c.valueType);
			break;
		case "set":
			a(c.valueType);
			break;
		case "union":
			for (let e of c.options) a(e);
			break;
		case "intersection":
			a(c.left), a(c.right);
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
			a(c.innerType);
			break;
		case "pipe":
			a(c.in), a(c.out);
			break;
		case "function":
			a(c.input), a(c.output);
			break;
		case "lazy": {
			let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
			s(r ? hi(r, t, !1) : pi);
			break;
		}
		case "template_literal":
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
		case "custom": break;
		default: for (let e in c) {
			let t = Object.getOwnPropertyDescriptor(c, e);
			if (!t || t.get) continue;
			let n = t.value;
			if (n && typeof n == "object") {
				if (n._zod) a(n);
				else if (Array.isArray(n)) for (let e of n) a(e);
			}
		}
	}
	return t.delete(e), gi(e, i);
}
function gi(e, t) {
	return t !== pi && di.set(e, t === mi), t;
}
function _i(e, t) {
	let n = e.buckets.get(t);
	return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var vi, yi = [], bi = {
	alloc(e, t, n) {
		let r = vi;
		if (!r) return n;
		vi = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), yi.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && Si(n, e.value)) throw new oi();
				return t(e, n);
			};
			e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
		});
	},
	attach(e) {
		var t;
		let n, r = !1, i, a;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, o = (s, c) => {
				if (n === void 0) {
					let i = hi(e, /* @__PURE__ */ new Set(), !1);
					if (i === fi) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === mi || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!li(l)) return t(s, c);
				let u = c[si];
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[si] = u);
				let d;
				i === c ? d = a : (d = _i(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...ui(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				vi = d;
				let p = yi.length, m = t(s, c);
				vi = void 0;
				let h = yi.length > p ? yi.pop() : void 0;
				return m instanceof Promise ? m.then((e) => (h && (h.issues = e.issues.length ? ui(e.issues) : ci), e)) : (h && (h.issues = m.issues.length ? ui(m.issues) : ci), m);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
};
function xi() {
	return bi;
}
function Si(e, t) {
	let n = e[si]?.backEdges;
	return n !== void 0 && li(t) && n.has(t);
}
// node_modules/zod/v4/locales/en.js
var Ci = () => {
	let e = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function t(t) {
		return e[t] ?? null;
	}
	let n = {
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
	}, r = { nan: "NaN" };
	function i(e, t) {
		return e === "number" && typeof t == "number" && !Number.isFinite(t) ? String(t) : r[e] ?? e;
	}
	return (e) => {
		switch (e.code) {
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(Ue(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${xe(e.values[0])}` : `Invalid option: expected one of ${ie(e.values, "|")}`;
			case "too_big": {
				let n = e.exact ? "exactly " : e.inclusive ? "<=" : "<", r = t(e.origin);
				return r ? `Too big: expected ${e.origin ?? "value"} to have ${n}${e.maximum.toString()} ${r.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${n}${e.maximum.toString()}`;
			}
			case "too_small": {
				let n = e.exact ? "exactly " : e.inclusive ? ">=" : ">", r = t(e.origin);
				return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
			}
			case "invalid_format": {
				let t = e;
				return t.format === "starts_with" ? `Invalid string: must start with "${t.prefix}"` : t.format === "ends_with" ? `Invalid string: must end with "${t.suffix}"` : t.format === "includes" ? `Invalid string: must include "${t.includes}"` : t.format === "regex" ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${n[t.format] ?? e.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${e.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${ie(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
};
function wi() {
	return { localeError: Ci() };
}
// node_modules/zod/v4/core/registries.js
var Ti, Ei = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function Di() {
	return new Ei();
}
(Ti = globalThis).__zod_globalRegistry ?? (Ti.__zod_globalRegistry = Di());
var Oi = globalThis.__zod_globalRegistry;
// node_modules/zod/v4/core/api.js
function ki(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function Ai(e, t) {
	return new e(ki({
		type: "string",
		...A(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function ji(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Mi(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ni(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Pi(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Fi(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ii(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Li(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ri(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function zi(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Bi(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Vi(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Hi(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ui(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Wi(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Gi(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ki(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function qi(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ji(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Yi(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Xi(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Zi(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Qi(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function $i(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ea(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ta(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function na(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ra(e, t) {
	return new e(ki({
		type: "number",
		checks: [],
		...A(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function ia(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function aa(e, t) {
	return new e({
		type: "boolean",
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function oa(e) {
	return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function sa(e, t) {
	return new e({
		type: "never",
		...A(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ca(e, t) {
	return new gn({
		check: "less_than",
		...A(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function la(e, t) {
	return new gn({
		check: "less_than",
		...A(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function ua(e, t) {
	return new _n({
		check: "greater_than",
		...A(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function da(e, t) {
	return new _n({
		check: "greater_than",
		...A(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function fa(e, t) {
	return new vn({
		check: "multiple_of",
		...A(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function pa(e, t) {
	return new bn({
		check: "max_length",
		...A(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function ma(e, t) {
	return new xn({
		check: "min_length",
		...A(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function ha(e, t) {
	return new Sn({
		check: "length_equals",
		...A(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function ga(e, t) {
	return new wn({
		check: "string_format",
		format: "regex",
		...A(t),
		pattern: e
	});
}
// @__NO_SIDE_EFFECTS__
function _a(e) {
	return new Tn({
		check: "string_format",
		format: "lowercase",
		...A(e)
	});
}
// @__NO_SIDE_EFFECTS__
function va(e) {
	return new En({
		check: "string_format",
		format: "uppercase",
		...A(e)
	});
}
// @__NO_SIDE_EFFECTS__
function ya(e, t) {
	return new Dn({
		check: "string_format",
		format: "includes",
		...A(t),
		includes: e
	});
}
// @__NO_SIDE_EFFECTS__
function ba(e, t) {
	return new On({
		check: "string_format",
		format: "starts_with",
		...A(t),
		prefix: e
	});
}
// @__NO_SIDE_EFFECTS__
function xa(e, t) {
	return new kn({
		check: "string_format",
		format: "ends_with",
		...A(t),
		suffix: e
	});
}
// @__NO_SIDE_EFFECTS__
function V(e) {
	return new An({
		check: "overwrite",
		tx: e
	});
}
// @__NO_SIDE_EFFECTS__
function Sa(e) {
	return /* @__PURE__ */ V((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function Ca() {
	return /* @__PURE__ */ V((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function wa() {
	return /* @__PURE__ */ V((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Ta() {
	return /* @__PURE__ */ V((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Ea() {
	return /* @__PURE__ */ V((e) => pe(e));
}
// @__NO_SIDE_EFFECTS__
function Da(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...A(n)
	});
}
// @__NO_SIDE_EFFECTS__
function Oa(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...A(n)
	});
}
// @__NO_SIDE_EFFECTS__
function ka(e, t) {
	let n = /* @__PURE__ */ Aa((t) => (t.addIssue = (e) => {
		if (typeof e == "string") t.issues.push(We(e, t.value, n._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(We(r));
		}
	}, e(t.value, t)), t);
	return n;
}
// @__NO_SIDE_EFFECTS__
function Aa(e, t) {
	let n = new R({
		check: "custom",
		...A(t)
	});
	return n._zod.check = e, n;
}
// node_modules/zod/v4/core/to-json-schema.js
function ja(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && w(e, t, n[t]);
	return e;
}
function Ma(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? Oi,
		target: t,
		unrepresentable: e?.unrepresentable ?? "throw",
		override: e?.override ?? (() => {}),
		io: e?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: e?.cycles ?? "ref",
		reused: e?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: e?.external ?? void 0
	};
}
function H(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function U(e, t, n = {
	path: [],
	schemaPath: []
}) {
	var r;
	let i = e._zod.def, a = t.seen.get(e);
	if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
	let o = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: n.path
	};
	t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
	let s = e._zod.toJSONSchema?.();
	if (s) o.schema = s;
	else {
		let r = {
			...n,
			schemaPath: [...n.schemaPath, e],
			path: n.path
		};
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
		else {
			let n = o.schema, a = t.processors[i.type];
			if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
			a(e, t, n, r);
		}
		let a = e._zod.parent;
		a && (o.ref ||= a, U(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && ja(o.schema, c), t.io === "input" && W(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function Na(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Pa(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.seen.entries()) {
		let n = e.metadataRegistry.get(t[0])?.id;
		if (n) {
			let e = r.get(n);
			if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			r.set(n, t[0]);
		}
	}
	let i = (t) => {
		let r = e.target === "draft-2020-12" ? "$defs" : "definitions";
		if (e.external) {
			let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e) => e);
			if (n) return { ref: i(n) };
			let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
			return t[1].defId = a, {
				defId: a,
				ref: `${i("__shared")}#/${r}/${Na(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + Na(a)
		};
	}, a = (e) => {
		if (e[1].schema.$ref) return;
		let t = e[1], { ref: n, defId: r } = i(e);
		t.def = { ...t.schema }, r && (t.defId = r);
		let a = t.schema;
		for (let e in a) delete a[e];
		a.$ref = n;
	};
	if (e.cycles === "throw") for (let t of e.seen.entries()) {
		let e = t[1];
		if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (let n of e.seen.entries()) {
		let r = n[1];
		if (t === n[0]) a(n);
		else {
			if (e.external) {
				let r = e.external.registry.get(n[0])?.id;
				if (t !== n[0] && r) {
					a(n);
					continue;
				}
			}
			(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === "ref") && a(n);
		}
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function Fa(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		Fa(e);
		let t = Object.keys(e);
		if (t.length !== 1 || t[0] !== "type") return;
		let r = e.type;
		for (let e of Array.isArray(r) ? r : [r]) {
			if (typeof e != "string") return;
			n.includes(e) || n.push(e);
		}
	}
	delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var Ia = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), La = ["oneOf", "anyOf"];
function Ra(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function za(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!Ia.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? Ra(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			w(n, r, e.length === 1 ? e[0] : za(e) ?? { allOf: e });
		}
		for (let t of e.required ?? []) r.add(t);
	}
	let i = {
		type: "object",
		properties: n
	};
	if (r.size && (i.required = [...r]), t.every((e) => e.additionalProperties === !1)) i.additionalProperties = !1;
	else {
		let e = [];
		for (let n of t) {
			let t = Ra(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function Ba(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of Ia) if (t in e) return;
	let n = t.filter((e) => La.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = za(t);
	else {
		let e = n[0], i = La.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => za([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, ja(e, r));
}
function Va(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : ja(i, s), ja(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
			if (s.$ref && n.def) for (let e in i) e !== "$ref" && e !== "allOf" && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
		}
		let s = t._zod.parent;
		if (s && s !== o) {
			r(s);
			let t = e.seen.get(s);
			if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) e !== "$ref" && e !== "allOf" && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
		}
		e.override({
			zodSchema: t,
			jsonSchema: i,
			path: n.path ?? []
		});
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (let t of [...e.seen.entries()].reverse()) r(t[0]);
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) Fa(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) Ba(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	ja(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, w(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: Ua(t, "input", e.processors),
					output: Ua(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function W(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return W(r.element, n);
	if (r.type === "set") return W(r.valueType, n);
	if (r.type === "lazy") return W(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return W(r.innerType, n);
	if (r.type === "intersection") return W(r.left, n) || W(r.right, n);
	if (r.type === "record" || r.type === "map") return W(r.keyType, n) || W(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : W(r.in, n) || W(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (W(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (W(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (W(e, n)) return !0;
		return !!(r.rest && W(r.rest, n));
	}
	return !1;
}
var Ha = (e, t = {}) => (n) => {
	let r = Ma({
		...n,
		processors: t
	});
	return U(e, r), Pa(r, e), Va(r, e);
}, Ua = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = Ma({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return U(e, o), Pa(o, e), Va(o, e);
}, Wa = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, Ga = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, Ka = (e, t) => {
	Wa(e, "minimum", t), Ga(e, "maximum", t);
}, qa = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Ja = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, Ya = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, Xa = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, Za = (e, t) => Wa(e, "minimum", t.minimum), Qa = (e, t) => Ga(e, "maximum", t.maximum), $a = (e) => (t, n) => {
	Xa(t, n.format);
	let [r, i] = e[n.format];
	Wa(t, "minimum", r), Ga(t, "maximum", i);
}, eo = {
	greater_than: (e, t) => Wa(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => Ga(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => qa(e, t.value),
	number_format: $a(Ce),
	bigint_format: $a(we),
	min_length: Za,
	max_length: Qa,
	length_equals: (e, t) => Ka(e, t.length),
	min_size: Za,
	max_size: Qa,
	size_equals: (e, t) => Ka(e, t.size),
	string_format: (e, t) => {
		Xa(e, t.format), t.pattern && Ja(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => Ya(e, t.mime)
};
function G(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) eo[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && Wa(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Wa(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Ga(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Ga(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && qa(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && Ya(t, i.mime);
	for (let e of i.patterns ?? []) Ja(t, e);
	return t;
}
var to = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, no = /* @__PURE__ */ new Map([[pr, Qt], [hr, $t]]), ro = (e) => no.get(e) ?? e, io = (e, t, n, r) => {
	let i = n;
	i.type = "string";
	let { minimum: a, maximum: o, format: s, patterns: c, contentEncoding: l, laxFormat: u } = G(e);
	if (typeof a == "number" && (i.minLength = a), typeof o == "number" && (i.maxLength = o), s && (i.format = to[s] ?? s, i.format === "" && delete i.format, (s === "time" || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
		let e = [...c].map(ro);
		e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, ao = (e, t, n, r) => {
	let i = n, { minimum: a, maximum: o, multipleOf: s, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = G(e);
	i.type = u ? "integer" : "number";
	let d = typeof l == "number" && l >= (a ?? -1e400), f = typeof c == "number" && c <= (o ?? 1e400), p = t.target === "draft-04" || t.target === "openapi-3.0";
	if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == "number" && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), s) {
		let n = /* @__PURE__ */ new Set();
		for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : H(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...o] = n;
		a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map((e) => ({ multipleOf: e }))]);
	}
}, oo = (e, t, n, r) => {
	n.type = "boolean";
}, so = (e, t, n, r) => {
	n.not = {};
}, co = (e, t, n, r) => {
	let i = x(e._zod.def.entries);
	i.length === 0 ? n.not = {} : (i.every((e) => typeof e == "number") && (n.type = "number"), i.every((e) => typeof e == "string") && (n.type = "string"), n.enum = i);
}, lo = (e, t, n, r) => {
	H(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, uo = (e, t, n, r) => {
	H(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, fo = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = G(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = U(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function po(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? po(t.out) : t.type === "catch" ? po(t.innerType) : e._zod.optin;
}
var mo = (e, t, n, r) => {
	let i = n, a = e._zod.def, o = a.shape;
	if (Object.getOwnPropertySymbols(o).length && H(e, t, i, r, "Symbol keys cannot be represented in JSON Schema")) return;
	i.type = "object", i.properties = {};
	for (let e in o) w(i.properties, e, U(o[e], t, {
		...r,
		path: [
			...r.path,
			"properties",
			e
		]
	}));
	let s = [];
	for (let e of Object.keys(o)) {
		let n = a.shape[e];
		(t.io === "input" ? po(n) === void 0 : n._zod.optout === void 0) && s.push(e);
	}
	s.length > 0 && (i.required = s), a.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = U(a.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (i.additionalProperties = !1);
}, ho = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => U(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, go = (e, t, n, r) => {
	let i = e._zod.def, a = U(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = U(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
}, _o = (e, t, n, r) => {
	let i = e._zod.def, a = U(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, vo = (e, t, n, r) => {
	let i = e._zod.def;
	U(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, yo = Symbol();
function bo(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (H(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), yo) : JSON.parse(o);
}
var xo = (e, t, n, r) => {
	let i = e._zod.def;
	U(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = bo(i.defaultValue, e, t, n, r);
	o !== yo && (n.default = o);
}, So = (e, t, n, r) => {
	let i = e._zod.def;
	U(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = bo(i.defaultValue, e, t, n, r);
	o !== yo && (n._prefault = o);
}, Co = (e, t, n, r) => {
	let i = e._zod.def;
	U(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o;
	try {
		o = i.catchValue(void 0);
	} catch {
		H(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, wo = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	U(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, To = (e, t, n, r) => {
	let i = e._zod.def;
	U(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, Eo = (e, t, n, r) => {
	let i = e._zod.def;
	U(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, Do = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Oo(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = n(this);
			return Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	});
}
var K = /*@__PURE__*/ P("ZodError", (e, t) => {
	ft.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	Do.has(n) || (Do.add(n), Oo(n, "format", (e) => (t) => ht(e, t)), Oo(n, "flatten", (e) => (t) => mt(e, t)), Oo(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, S, 2);
	}), Oo(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, S, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), ko = /* @__PURE__ */ _t(K), Ao = /* @__PURE__ */ vt(K), jo = /* @__PURE__ */ yt(K), Mo = /* @__PURE__ */ xt(K), No = /* @__PURE__ */ Dt(K), Po = /* @__PURE__ */ Ot(K), Fo = /* @__PURE__ */ kt(K), Io = /* @__PURE__ */ At(K), Lo = /* @__PURE__ */ jt(K), Ro = /* @__PURE__ */ Mt(K), zo = /* @__PURE__ */ Nt(K), Bo = /* @__PURE__ */ Pt(K);
// node_modules/zod/v4/classic/schemas.js
function Vo() {
	I.localeError || L(wi());
}
function Ho() {
	I.memoizer || L({ memoizer: xi() });
}
var q = /*@__PURE__*/ P("ZodType", (e, t) => (Vo(), z.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone(O(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return k(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check($s(e, t));
	},
	superRefine(e, t) {
		return this.check(ec(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ V(e));
	},
	optional() {
		return Fs(this);
	},
	exactOptional() {
		return Ls(this);
	},
	nullable() {
		return zs(this);
	},
	nullish() {
		return Fs(zs(this));
	},
	nonoptional(e) {
		return Gs(this, e);
	},
	array() {
		return Ts(this);
	},
	or(e) {
		return Os([this, e]);
	},
	and(e) {
		return As(this, e);
	},
	transform(e) {
		return Ys(this, Ns(e));
	},
	default(e) {
		return Vs(this, e);
	},
	prefault(e) {
		return Us(this, e);
	},
	catch(e) {
		return qs(this, e);
	},
	pipe(e) {
		return Ys(this, e);
	},
	readonly() {
		return Zs(this);
	},
	describe(e) {
		let t = this.clone();
		return Oi.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return Oi.get(this);
		let t = this.clone();
		return Oi.add(t, e[0]), t;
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
	get "~standard"() {
		return Ke(this, "~standard", {
			...Fn(this),
			jsonSchema: {
				input: Ua(this, "input"),
				output: Ua(this, "output")
			}
		});
	},
	set "~standard"(e) {
		M(this, "~standard", e);
	},
	parse: function e(t, n) {
		return ko(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await Ao(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return jo(this, e, t);
	},
	async safeParseAsync(e, t) {
		return Mo(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		M(this, "spa", e);
	},
	validate(e, t) {
		return wt(this, e, t);
	},
	validateAsync(e, t) {
		return Et(this, e, t);
	},
	encode: function e(t, n) {
		return No(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return Po(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await Fo(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await Io(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return Lo(this, e, t);
	},
	safeDecode(e, t) {
		return Ro(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return zo(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return Bo(this, e, t);
	},
	toJSONSchema(e) {
		return Ha(this, {})(e);
	},
	get description() {
		return Oi.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), Uo = /*@__PURE__*/ P("_ZodString", (e, t) => {
	In.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => io(e, t, n, r);
}, /*@__PURE__*/ qe({
	format: (e) => G(e).format ?? null,
	minLength: (e) => G(e).minimum ?? null,
	maxLength: (e) => G(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ ga(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ ya(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ ba(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ xa(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ ma(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ pa(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ ha(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ ma(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ _a(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ va(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ Ca());
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ Sa(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ wa());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ Ta());
	},
	slugify() {
		return this.check(/* @__PURE__ */ Ea());
	}
})), Wo = /*@__PURE__*/ P("ZodString", (e, t) => {
	In.init(e, t), Uo.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ ji(Yo, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ Li(Qo, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ Qi(ps, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ Ri($o, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ Mi(Xo, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ Ni(Zo, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ Pi(Zo, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ Fi(Zo, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ Ii(Zo, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ zi(es, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ Bi(ts, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ Vi(ns, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ Hi(rs, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ Yi(us, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ Xi(ds, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ Ui(is, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ Wi(as, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ Gi(os, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ Ki(ss, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ qi(cs, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ Ji(ls, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ Zi(fs, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ $i(Go, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ ea(Ko, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ ta(qo, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ na(Jo, e));
	}
});
function J(e) {
	return /* @__PURE__ */ Ai(Wo, e);
}
var Y = /*@__PURE__*/ P("ZodStringFormat", (e, t) => {
	B.init(e, t), Uo.init(e, t);
}), Go = /*@__PURE__*/ P("ZodISODateTime", (e, t) => {
	tr.init(e, t), Y.init(e, t);
}), Ko = /*@__PURE__*/ P("ZodISODate", (e, t) => {
	nr.init(e, t), Y.init(e, t);
}), qo = /*@__PURE__*/ P("ZodISOTime", (e, t) => {
	rr.init(e, t), Y.init(e, t);
}), Jo = /*@__PURE__*/ P("ZodISODuration", (e, t) => {
	ir.init(e, t), Y.init(e, t);
}), Yo = /*@__PURE__*/ P("ZodEmail", (e, t) => {
	zn.init(e, t), Y.init(e, t);
}), Xo = /*@__PURE__*/ P("ZodGUID", (e, t) => {
	Ln.init(e, t), Y.init(e, t);
}), Zo = /*@__PURE__*/ P("ZodUUID", (e, t) => {
	Rn.init(e, t), Y.init(e, t);
}), Qo = /*@__PURE__*/ P("ZodURL", (e, t) => {
	qn.init(e, t), Y.init(e, t);
}), $o = /*@__PURE__*/ P("ZodEmoji", (e, t) => {
	Jn.init(e, t), Y.init(e, t);
}), es = /*@__PURE__*/ P("ZodNanoID", (e, t) => {
	Yn.init(e, t), Y.init(e, t);
}), ts = /*@__PURE__*/ P("ZodCUID", (e, t) => {
	Xn.init(e, t), Y.init(e, t);
}), ns = /*@__PURE__*/ P("ZodCUID2", (e, t) => {
	Zn.init(e, t), Y.init(e, t);
}), rs = /*@__PURE__*/ P("ZodULID", (e, t) => {
	Qn.init(e, t), Y.init(e, t);
}), is = /*@__PURE__*/ P("ZodXID", (e, t) => {
	$n.init(e, t), Y.init(e, t);
}), as = /*@__PURE__*/ P("ZodKSUID", (e, t) => {
	er.init(e, t), Y.init(e, t);
}), os = /*@__PURE__*/ P("ZodIPv4", (e, t) => {
	ar.init(e, t), Y.init(e, t);
}), ss = /*@__PURE__*/ P("ZodIPv6", (e, t) => {
	cr.init(e, t), Y.init(e, t);
}), cs = /*@__PURE__*/ P("ZodCIDRv4", (e, t) => {
	lr.init(e, t), Y.init(e, t);
}), ls = /*@__PURE__*/ P("ZodCIDRv6", (e, t) => {
	dr.init(e, t), Y.init(e, t);
}), us = /*@__PURE__*/ P("ZodBase64", (e, t) => {
	mr.init(e, t), Y.init(e, t);
}), ds = /*@__PURE__*/ P("ZodBase64URL", (e, t) => {
	_r.init(e, t), Y.init(e, t);
}), fs = /*@__PURE__*/ P("ZodE164", (e, t) => {
	vr.init(e, t), Y.init(e, t);
}), ps = /*@__PURE__*/ P("ZodJWT", (e, t) => {
	br.init(e, t), Y.init(e, t);
}), ms = /*@__PURE__*/ P("ZodNumber", (e, t) => {
	xr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => ao(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ qe({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = G(e);
		return Math.max(t ?? -1e400, n ?? -1e400);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = G(e);
		return Math.min(t ?? 1e400, n ?? 1e400);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = G(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => G(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ ua(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ da(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ da(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ ca(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ la(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ la(e, t));
	},
	int(e) {
		return this.check(_s(e));
	},
	safe(e) {
		return this.check(_s(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ ua(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ da(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ ca(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ la(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ fa(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ fa(e, t));
	},
	finite() {
		return this;
	}
}));
function hs(e) {
	return /* @__PURE__ */ ra(ms, e);
}
var gs = /*@__PURE__*/ P("ZodNumberFormat", (e, t) => {
	Sr.init(e, t), ms.init(e, t);
});
function _s(e) {
	return /* @__PURE__ */ ia(gs, e);
}
var vs = /*@__PURE__*/ P("ZodBoolean", (e, t) => {
	Cr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => oo(e, t, n, r);
});
function ys(e) {
	return /* @__PURE__ */ aa(vs, e);
}
var bs = /*@__PURE__*/ P("ZodUnknown", (e, t) => {
	wr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function xs() {
	return /* @__PURE__ */ oa(bs);
}
var Ss = /*@__PURE__*/ P("ZodNever", (e, t) => {
	Tr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => so(e, t, n, r);
});
function Cs(e) {
	return /* @__PURE__ */ sa(Ss, e);
}
var ws = /*@__PURE__*/ P("ZodArray", (e, t) => {
	Ho(), kr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => fo(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ ma(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ ma(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ pa(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ ha(e, t));
	},
	unwrap() {
		return this.element;
	}
});
function Ts(e, t) {
	return /* @__PURE__ */ Da(ws, e, t);
}
var Es = /*@__PURE__*/ P("ZodObject", (e, t) => {
	Ho(), Fr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => mo(e, t, n, r), $e(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return Z(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone(O(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone(O(this._zod.def, { catchall: xs() }));
	},
	loose() {
		return this.clone(O(this._zod.def, { catchall: xs() }));
	},
	strict() {
		return this.clone(O(this._zod.def, { catchall: Cs() }));
	},
	strip() {
		return this.clone(O(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return Oe(this, e);
	},
	safeExtend(e) {
		return Ae(this, e);
	},
	merge(e) {
		return je(this, e);
	},
	pick(e) {
		return Te(this, e);
	},
	omit(e) {
		return De(this, e);
	},
	partial(...e) {
		return Me(Ps, this, e[0]);
	},
	exactPartial(...e) {
		return Me(Is, this, e[0], "exactPartial");
	},
	required(...e) {
		return Ne(Ws, this, e[0]);
	}
});
function X(e, t) {
	return new Es({
		type: "object",
		shape: e ?? {},
		...A(t)
	});
}
var Ds = /*@__PURE__*/ P("ZodUnion", (e, t) => {
	Lr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => ho(e, t, n, r), e.options = t.options;
});
function Os(e, t) {
	return new Ds({
		type: "union",
		options: e,
		...A(t)
	});
}
var ks = /*@__PURE__*/ P("ZodIntersection", (e, t) => {
	Rr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => go(e, t, n, r);
});
function As(e, t) {
	return new ks({
		type: "intersection",
		left: e,
		right: t
	});
}
var js = /*@__PURE__*/ P("ZodEnum", (e, t) => {
	Vr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => co(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new js({
			...t,
			checks: [],
			...A(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new js({
			...t,
			checks: [],
			...A(r),
			entries: i
		});
	};
});
function Z(e, t) {
	return new js({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...A(t)
	});
}
var Ms = /*@__PURE__*/ P("ZodTransform", (e, t) => {
	Ho(), Hr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => uo(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new ot(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(We(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", "input" in t || (t.input = n.value), t.inst ??= e, n.issues.push(We(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function Ns(e) {
	return new Ms({
		type: "transform",
		transform: e
	});
}
var Ps = /*@__PURE__*/ P("ZodOptional", (e, t) => {
	Wr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => Eo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Fs(e) {
	return new Ps({
		type: "optional",
		innerType: e
	});
}
var Is = /*@__PURE__*/ P("ZodExactOptional", (e, t) => {
	Gr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => Eo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Ls(e) {
	return new Is({
		type: "optional",
		innerType: e
	});
}
var Rs = /*@__PURE__*/ P("ZodNullable", (e, t) => {
	Kr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => _o(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function zs(e) {
	return new Rs({
		type: "nullable",
		innerType: e
	});
}
var Bs = /*@__PURE__*/ P("ZodDefault", (e, t) => {
	qr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => xo(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Vs(e, t) {
	return new Bs({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : ve(t);
		}
	});
}
var Hs = /*@__PURE__*/ P("ZodPrefault", (e, t) => {
	Yr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => So(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Us(e, t) {
	return new Hs({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : ve(t);
		}
	});
}
var Ws = /*@__PURE__*/ P("ZodNonOptional", (e, t) => {
	Xr.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => vo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Gs(e, t) {
	return new Ws({
		type: "nonoptional",
		innerType: e,
		...A(t)
	});
}
var Ks = /*@__PURE__*/ P("ZodCatch", (e, t) => {
	$r.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => Co(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function qs(e, t) {
	return new Ks({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : tt(t)
	});
}
var Js = /*@__PURE__*/ P("ZodPipe", (e, t) => {
	ei.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => wo(e, t, n, r), e.in = t.in, e.out = t.out;
});
function Ys(e, t) {
	return new Js({
		type: "pipe",
		in: e,
		out: t
	});
}
var Xs = /*@__PURE__*/ P("ZodReadonly", (e, t) => {
	ni.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => To(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Zs(e) {
	return new Xs({
		type: "readonly",
		innerType: e
	});
}
var Qs = /*@__PURE__*/ P("ZodCustom", (e, t) => {
	ii.init(e, t), q.init(e, t), e._zod.processJSONSchema = (t, n, r) => lo(e, t, n, r);
});
function $s(e, t = {}) {
	return /* @__PURE__ */ Oa(Qs, e, t);
}
function ec(e, t) {
	return /* @__PURE__ */ ka(e, t);
}
// src/lib/catalog.ts
var Q = (e) => ({
	allergenInfo: "provided",
	source: "catalog",
	...e
}), tc = {
	christmas: [
		Q({
			id: "roast-root-veg",
			name: "Rosemary roasted root vegetables",
			servings: 10,
			course: "main",
			vegetarian: !0,
			ingredients: [
				{
					name: "potatoes",
					quantity: 1.5,
					unit: "kg"
				},
				{
					name: "carrots",
					quantity: 800,
					unit: "g"
				},
				{
					name: "parsnips",
					quantity: 600,
					unit: "g"
				},
				{
					name: "olive oil",
					quantity: 80,
					unit: "ml"
				},
				{
					name: "rosemary",
					quantity: 10,
					unit: "g"
				},
				{
					name: "garlic",
					quantity: 4,
					unit: "unit"
				}
			]
		}),
		Q({
			id: "lentil-stew",
			name: "Winter lentil and mushroom stew",
			servings: 10,
			course: "main",
			vegetarian: !0,
			ingredients: [
				{
					name: "lentils",
					quantity: 800,
					unit: "g"
				},
				{
					name: "mushrooms",
					quantity: 600,
					unit: "g"
				},
				{
					name: "onions",
					quantity: 400,
					unit: "g"
				},
				{
					name: "carrots",
					quantity: 400,
					unit: "g"
				},
				{
					name: "store-bought vegetable stock",
					quantity: 2,
					unit: "l"
				},
				{
					name: "olive oil",
					quantity: 40,
					unit: "ml"
				}
			]
		}),
		Q({
			id: "sprouts-cranberry",
			name: "Brussels sprouts with cranberries",
			servings: 10,
			course: "side",
			vegetarian: !0,
			ingredients: [
				{
					name: "brussels sprouts",
					quantity: 1,
					unit: "kg"
				},
				{
					name: "cranberries",
					quantity: 150,
					unit: "g"
				},
				{
					name: "olive oil",
					quantity: 40,
					unit: "ml"
				},
				{
					name: "walnuts",
					quantity: 120,
					unit: "g"
				}
			]
		}),
		Q({
			id: "red-cabbage",
			name: "Braised red cabbage with apple",
			servings: 10,
			course: "side",
			vegetarian: !0,
			ingredients: [
				{
					name: "red cabbage",
					quantity: 1.2,
					unit: "kg"
				},
				{
					name: "apples",
					quantity: 500,
					unit: "g"
				},
				{
					name: "onions",
					quantity: 200,
					unit: "g"
				},
				{
					name: "cider vinegar",
					quantity: 60,
					unit: "ml"
				},
				{
					name: "sugar",
					quantity: 40,
					unit: "g"
				}
			]
		}),
		Q({
			id: "gf-gingerbread",
			name: "Gluten-free gingerbread stars",
			servings: 20,
			course: "dessert",
			vegetarian: !0,
			ingredients: [
				{
					name: "gluten-free flour",
					quantity: 500,
					unit: "g"
				},
				{
					name: "sugar",
					quantity: 150,
					unit: "g"
				},
				{
					name: "butter",
					quantity: 150,
					unit: "g"
				},
				{
					name: "eggs",
					quantity: 2,
					unit: "unit"
				},
				{
					name: "cinnamon",
					quantity: 10,
					unit: "g"
				},
				{
					name: "maple syrup",
					quantity: 100,
					unit: "ml"
				}
			]
		}),
		Q({
			id: "chocolate-pots",
			name: "Dark chocolate pots",
			servings: 10,
			course: "dessert",
			vegetarian: !0,
			ingredients: [
				{
					name: "dark chocolate",
					quantity: 300,
					unit: "g"
				},
				{
					name: "oat milk",
					quantity: 600,
					unit: "ml"
				},
				{
					name: "sugar",
					quantity: 60,
					unit: "g"
				}
			]
		}),
		Q({
			id: "spiced-apple",
			name: "Hot spiced apple punch (alcohol-free)",
			servings: 10,
			course: "drink",
			vegetarian: !0,
			ingredients: [
				{
					name: "apple juice",
					quantity: 2.5,
					unit: "l"
				},
				{
					name: "oranges",
					quantity: 500,
					unit: "g"
				},
				{
					name: "cinnamon",
					quantity: 10,
					unit: "g"
				},
				{
					name: "spiced tea bags",
					quantity: 6,
					unit: "unit"
				}
			]
		})
	],
	halloween: [
		Q({
			id: "pumpkin-soup",
			name: "Roasted pumpkin soup",
			servings: 10,
			course: "starter",
			vegetarian: !0,
			ingredients: [
				{
					name: "pumpkin",
					quantity: 2,
					unit: "kg"
				},
				{
					name: "onions",
					quantity: 300,
					unit: "g"
				},
				{
					name: "store-bought vegetable stock",
					quantity: 1.5,
					unit: "l"
				},
				{
					name: "olive oil",
					quantity: 40,
					unit: "ml"
				},
				{
					name: "pumpkin seeds",
					quantity: 80,
					unit: "g"
				}
			]
		}),
		Q({
			id: "ghost-tacos",
			name: "Ghost bean tacos",
			servings: 10,
			course: "main",
			vegetarian: !0,
			ingredients: [
				{
					name: "corn tortillas",
					quantity: 20,
					unit: "unit"
				},
				{
					name: "chickpeas",
					quantity: 800,
					unit: "g"
				},
				{
					name: "coconut yogurt",
					quantity: 300,
					unit: "g"
				},
				{
					name: "lemons",
					quantity: 2,
					unit: "unit"
				},
				{
					name: "olive oil",
					quantity: 30,
					unit: "ml"
				}
			]
		}),
		Q({
			id: "witch-rice",
			name: "Black bean witch rice",
			servings: 10,
			course: "main",
			vegetarian: !0,
			ingredients: [
				{
					name: "rice",
					quantity: 800,
					unit: "g"
				},
				{
					name: "onions",
					quantity: 200,
					unit: "g"
				},
				{
					name: "olive oil",
					quantity: 40,
					unit: "ml"
				},
				{
					name: "garlic",
					quantity: 3,
					unit: "unit"
				}
			]
		}),
		Q({
			id: "bat-cookies",
			name: "Chocolate bat cookies",
			servings: 20,
			course: "dessert",
			vegetarian: !0,
			ingredients: [
				{
					name: "flour",
					quantity: 400,
					unit: "g"
				},
				{
					name: "cocoa powder",
					quantity: 60,
					unit: "g"
				},
				{
					name: "butter",
					quantity: 200,
					unit: "g"
				},
				{
					name: "sugar",
					quantity: 150,
					unit: "g"
				},
				{
					name: "chocolate sprinkles",
					quantity: 40,
					unit: "g"
				}
			]
		}),
		Q({
			id: "cauldron-punch",
			name: "Cauldron apple punch (alcohol-free)",
			servings: 10,
			course: "drink",
			vegetarian: !0,
			ingredients: [
				{
					name: "apple juice",
					quantity: 2.5,
					unit: "l"
				},
				{
					name: "oranges",
					quantity: 400,
					unit: "g"
				},
				{
					name: "cinnamon",
					quantity: 8,
					unit: "g"
				}
			]
		})
	],
	easter: [],
	summer: [],
	valentines: [],
	carnival: [],
	harvest: [],
	birthday: []
};
function nc(e) {
	let t = tc[e];
	return t.length > 0 ? t : tc.christmas;
}
// src/lib/themes.ts
var rc = [
	"halloween",
	"christmas",
	"easter",
	"summer",
	"valentines",
	"carnival",
	"harvest",
	"birthday"
], ic = {
	halloween: {
		id: "halloween",
		brand: "BooHood",
		emoji: "🎃",
		tagline: "Spooky treats for the whole street",
		palette: {
			primary: "#f97316",
			secondary: "#7c3aed",
			surface: "#1c1917"
		},
		decorations: [
			"Carved pumpkins at the entrance",
			"Paper bats on the fences",
			"Battery lanterns along the path"
		],
		activities: [
			"Costume parade",
			"Pumpkin carving table",
			"Trick-or-treat route map"
		],
		menuHints: [
			"pumpkin",
			"autumn spices",
			"finger food",
			"warm drinks"
		]
	},
	christmas: {
		id: "christmas",
		brand: "HollyHood",
		emoji: "🎄",
		tagline: "Warm lights, shared tables",
		palette: {
			primary: "#b91c1c",
			secondary: "#15803d",
			surface: "#fefce8"
		},
		decorations: [
			"String lights on the shared tree",
			"Paper snowflakes",
			"Candle-free table lanterns"
		],
		activities: [
			"Carol sing-along",
			"Card-making corner for kids",
			"Neighbour gift swap"
		],
		menuHints: [
			"roasted vegetables",
			"winter soups",
			"spiced drinks",
			"shareable desserts"
		]
	},
	easter: {
		id: "easter",
		brand: "BunnyHood",
		emoji: "🐰",
		tagline: "Spring picnic for every neighbour",
		palette: {
			primary: "#db2777",
			secondary: "#65a30d",
			surface: "#fdf4ff"
		},
		decorations: [
			"Painted egg garlands",
			"Spring flower jars",
			"Pastel bunting"
		],
		activities: [
			"Egg hunt in the courtyard",
			"Egg painting table",
			"Seed planting for kids"
		],
		menuHints: [
			"spring vegetables",
			"picnic food",
			"light desserts"
		]
	},
	summer: {
		id: "summer",
		brand: "FiestaHood",
		emoji: "☀️",
		tagline: "Street party under the sun",
		palette: {
			primary: "#ea580c",
			secondary: "#0891b2",
			surface: "#fffbeb"
		},
		decorations: [
			"Paper lanterns",
			"Shade canopies",
			"Colourful bunting"
		],
		activities: [
			"Water games for kids",
			"Neighbourhood playlist",
			"Sunset group photo"
		],
		menuHints: [
			"cold salads",
			"grill",
			"fresh fruit",
			"iced drinks"
		]
	},
	valentines: {
		id: "valentines",
		brand: "LoveHood",
		emoji: "💌",
		tagline: "Kindness notes for the block",
		palette: {
			primary: "#e11d48",
			secondary: "#f472b6",
			surface: "#fff1f2"
		},
		decorations: [
			"Heart garlands",
			"Kindness-note wall",
			"Warm table lights"
		],
		activities: [
			"Write a note to a neighbour",
			"Friendship bracelet table",
			"Shared dessert table"
		],
		menuHints: [
			"desserts",
			"small bites",
			"warm drinks"
		]
	},
	carnival: {
		id: "carnival",
		brand: "CarnivalHood",
		emoji: "🎭",
		tagline: "Masks, music and street colour",
		palette: {
			primary: "#9333ea",
			secondary: "#facc15",
			surface: "#faf5ff"
		},
		decorations: [
			"Mask display board",
			"Confetti-free streamers",
			"Colourful flags"
		],
		activities: [
			"Mask-making workshop",
			"Mini parade",
			"Music corner"
		],
		menuHints: [
			"street food",
			"fried snacks",
			"sweet pastries"
		]
	},
	harvest: {
		id: "harvest",
		brand: "HarvestHood",
		emoji: "🌾",
		tagline: "Celebrate the season’s bounty",
		palette: {
			primary: "#a16207",
			secondary: "#c2410c",
			surface: "#fefce8"
		},
		decorations: [
			"Wheat bundles",
			"Produce crates as centrepieces",
			"Autumn leaf garlands"
		],
		activities: [
			"Seed and produce swap",
			"Apple bobbing",
			"Long shared table"
		],
		menuHints: [
			"seasonal produce",
			"bakes",
			"stews",
			"cider"
		]
	},
	birthday: {
		id: "birthday",
		brand: "PartyHood",
		emoji: "🎂",
		tagline: "One street, one big birthday",
		palette: {
			primary: "#2563eb",
			secondary: "#f59e0b",
			surface: "#eff6ff"
		},
		decorations: [
			"Balloon arch",
			"Name banner",
			"Photo wall"
		],
		activities: [
			"Group song",
			"Games for kids",
			"Memory jar"
		],
		menuHints: [
			"cake",
			"party snacks",
			"sandwiches",
			"fruit punch"
		]
	}
};
function ac(e) {
	return ic[e];
}
// src/lib/schemas.ts
var oc = Z(_), sc = Z(rc), cc = Z([
	"g",
	"kg",
	"ml",
	"l",
	"unit"
]), lc = X({
	theme: sc,
	title: J().trim().min(3).max(120),
	guests: hs().int().min(2).max(500),
	budget: X({
		amount: hs().positive().max(1e5),
		currency: J().regex(/^[A-Z]{3}$/)
	}),
	durationHours: hs().min(1).max(24),
	vegetarianOptions: ys(),
	declaredAllergens: Ts(oc).max(14),
	notes: J().max(1e3).default("")
}), uc = X({
	name: J().trim().min(1).max(80),
	quantity: hs().nonnegative().max(1e5),
	unit: cc
}), dc = X({
	id: J().trim().min(1).max(80),
	name: J().trim().min(1).max(120),
	servings: hs().int().positive().max(500),
	course: Z([
		"starter",
		"main",
		"side",
		"dessert",
		"drink"
	]),
	vegetarian: ys(),
	ingredients: Ts(uc).max(40),
	statedAllergens: Ts(oc).optional(),
	allergenInfo: Z(["provided", "unknown"]).default("provided"),
	source: Z(["catalog", "ai"])
}), fc = X({ recipes: Ts(dc.omit({ source: !0 })).min(1).max(12) }), pc = [
	"NO_DECLARED_CONFLICT",
	"INFORMATION_MISSING",
	"POSSIBLE_CONFLICT",
	"DECLARED_CONFLICT"
], mc = Z(pc);
X({
	agent: Z([
		"coordinator",
		"recipe-witch",
		"magic-shield",
		"event-ghost",
		"shopping-goblin",
		"seasonal-designer"
	]),
	status: Z([
		"Ready",
		"Waiting",
		"Running",
		"Completed",
		"Failed",
		"Cancelled",
		"Requires review"
	]),
	summary: J(),
	source: Z(["crew", "deterministic"]),
	startedAt: J().optional(),
	finishedAt: J().optional(),
	error: J().optional()
});
// src/lib/magicShield.ts
var hc = "BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified.";
function gc(e) {
	return pc.indexOf(e);
}
function _c(e, t) {
	let n = new Set(t), r = [];
	for (let t of e.statedAllergens ?? []) n.has(t) && r.push({
		allergen: t,
		ingredient: "(stated by source)",
		kind: "stated"
	});
	for (let t of e.ingredients) for (let e of n) !(y[e] ?? []).some((e) => b(t.name, e)) && te[e].some((e) => b(t.name, e)) ? r.push({
		allergen: e,
		ingredient: t.name,
		kind: "contains"
	}) : v[e].some((e) => b(t.name, e)) && r.push({
		allergen: e,
		ingredient: t.name,
		kind: "may_contain"
	});
	let i = e.ingredients.filter((e) => ne.some((t) => b(e.name, t))).map((e) => e.name), a = r.some((e) => e.kind !== "may_contain"), o = r.some((e) => e.kind === "may_contain"), s = n.size > 0 && (e.allergenInfo === "unknown" || e.ingredients.length === 0 || i.length > 0), c = "NO_DECLARED_CONFLICT", l = n.size === 0 ? "No allergens were declared for this event." : "No declared allergen found in the listed ingredients.";
	return s && (c = "INFORMATION_MISSING", l = e.ingredients.length === 0 ? "The recipe has no ingredient list." : i.length > 0 ? `Check the label of: ${Sc(i).join(", ")}.` : "The source did not state allergen information."), o && (c = "POSSIBLE_CONFLICT", l = `May contain ${xc(r.filter((e) => e.kind === "may_contain"))}.`), a && (c = "DECLARED_CONFLICT", l = `Contains ${xc(r.filter((e) => e.kind !== "may_contain"))}.`), {
		recipeId: e.id,
		status: c,
		findings: r,
		missing: Sc(i),
		reason: l
	};
}
function vc(e, t, n) {
	return !t || gc(t) <= gc(e.status) ? e : {
		...e,
		status: t,
		reason: `${e.reason} AI review raised this to ${t}${n ? `: ${n}` : "."}`
	};
}
function yc(e, t) {
	return e.map((e) => _c(e, t));
}
var bc = {
	DECLARED_CONFLICT: {
		label: "Declared conflict",
		icon: "⛔"
	},
	POSSIBLE_CONFLICT: {
		label: "Possible conflict",
		icon: "⚠️"
	},
	INFORMATION_MISSING: {
		label: "Information missing",
		icon: "❓"
	},
	NO_DECLARED_CONFLICT: {
		label: "No declared conflict",
		icon: "✅"
	}
};
function xc(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.allergen) ?? /* @__PURE__ */ new Set();
		e.add(n.ingredient), t.set(n.allergen, e);
	}
	return [...t.entries()].map(([e, t]) => `${e.replace("_", " ")} (${[...t].join(", ")})`).join("; ");
}
function Sc(e) {
	return [...new Set(e)];
}
// src/lib/shopping.ts
function Cc(e, t) {
	let n = t / e.servings;
	return {
		...e,
		servings: t,
		ingredients: e.ingredients.map((e) => ({
			...e,
			quantity: Mc(e.quantity * n)
		}))
	};
}
var wc = {
	g: {
		base: "g",
		factor: 1
	},
	kg: {
		base: "g",
		factor: 1e3
	},
	ml: {
		base: "ml",
		factor: 1
	},
	l: {
		base: "ml",
		factor: 1e3
	},
	unit: {
		base: "unit",
		factor: 1
	}
};
function Tc(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) for (let e of n.ingredients) {
		let { base: r, factor: i } = wc[e.unit], a = `${re(e.name)}|${r}`, o = t.get(a) ?? {
			name: e.name.trim(),
			base: r,
			amount: 0,
			usedIn: /* @__PURE__ */ new Set()
		};
		o.amount += e.quantity * i, o.usedIn.add(n.name), t.set(a, o);
	}
	return [...t.values()].map((e) => {
		let { quantity: t, unit: n } = Ac(e.amount, e.base), r = kc(e.name, e.amount, e.base);
		return {
			name: e.name,
			quantity: t,
			unit: n,
			usedIn: [...e.usedIn].sort(),
			estimatedCost: r?.cost ?? null,
			priceSource: r?.source ?? null
		};
	}).sort((e, t) => e.name.localeCompare(t.name));
}
function Ec(e, t, n) {
	let r = Mc(e.reduce((e, t) => e + (t.estimatedCost ?? 0), 0));
	return {
		estimatedTotal: r,
		budget: t,
		currency: n,
		withinBudget: r <= t,
		unpriced: e.filter((e) => e.estimatedCost === null).map((e) => e.name),
		fallbackPriced: e.filter((e) => e.priceSource === "fallback").map((e) => e.name)
	};
}
var Dc = {
	potatoes: {
		base: "g",
		perBase: .0015
	},
	carrots: {
		base: "g",
		perBase: .0014
	},
	onions: {
		base: "g",
		perBase: .0016
	},
	pumpkin: {
		base: "g",
		perBase: .0022
	},
	"butternut squash": {
		base: "g",
		perBase: .0024
	},
	"brussels sprouts": {
		base: "g",
		perBase: .004
	},
	parsnips: {
		base: "g",
		perBase: .003
	},
	mushrooms: {
		base: "g",
		perBase: .006
	},
	lentils: {
		base: "g",
		perBase: .003
	},
	rice: {
		base: "g",
		perBase: .002
	},
	"gluten-free flour": {
		base: "g",
		perBase: .004
	},
	flour: {
		base: "g",
		perBase: .001
	},
	sugar: {
		base: "g",
		perBase: .0012
	},
	"olive oil": {
		base: "ml",
		perBase: .009
	},
	"vegetable stock": {
		base: "ml",
		perBase: .002
	},
	"oat milk": {
		base: "ml",
		perBase: .002
	},
	"apple juice": {
		base: "ml",
		perBase: .0018
	},
	apples: {
		base: "g",
		perBase: .0025
	},
	oranges: {
		base: "g",
		perBase: .002
	},
	cranberries: {
		base: "g",
		perBase: .012
	},
	chickpeas: {
		base: "g",
		perBase: .003
	},
	"cocoa powder": {
		base: "g",
		perBase: .012
	},
	"dark chocolate": {
		base: "g",
		perBase: .014
	},
	cinnamon: {
		base: "g",
		perBase: .03
	},
	garlic: {
		base: "unit",
		perBase: .4
	},
	lemons: {
		base: "unit",
		perBase: .4
	},
	"corn tortillas": {
		base: "unit",
		perBase: .15
	},
	eggs: {
		base: "unit",
		perBase: .3
	},
	"spiced tea bags": {
		base: "unit",
		perBase: .2
	},
	rosemary: {
		base: "g",
		perBase: .025
	},
	"maple syrup": {
		base: "ml",
		perBase: .02
	},
	"coconut yogurt": {
		base: "g",
		perBase: .008
	},
	butter: {
		base: "g",
		perBase: .01
	},
	walnuts: {
		base: "g",
		perBase: .02
	},
	"pumpkin seeds": {
		base: "g",
		perBase: .015
	},
	"red cabbage": {
		base: "g",
		perBase: .002
	}
}, Oc = {
	g: .005,
	ml: .003,
	unit: .6
};
function kc(e, t, n) {
	let r = re(e), i = Dc[r];
	if (!i || i.base !== n) {
		let e = Object.keys(Dc).filter((e) => Dc[e].base === n && ` ${r} `.includes(` ${e} `)).sort((e, t) => t.length - e.length)[0];
		i = e ? Dc[e] : void 0;
	}
	return i && i.base === n ? {
		cost: Mc(i.perBase * t),
		source: "table"
	} : {
		cost: Mc(Oc[n] * t),
		source: "fallback"
	};
}
function Ac(e, t) {
	return t === "g" && e >= 1e3 ? {
		quantity: jc(e / 1e3),
		unit: "kg"
	} : t === "ml" && e >= 1e3 ? {
		quantity: jc(e / 1e3),
		unit: "l"
	} : t === "unit" ? {
		quantity: Math.ceil(Mc(e)),
		unit: "unit"
	} : {
		quantity: Mc(e),
		unit: t
	};
}
function jc(e) {
	return Math.round(e * 1e3) / 1e3;
}
function Mc(e) {
	return Math.round(e * 100) / 100;
}
// src/lib/crew.ts
var Nc = {
	coordinator: "boohood-event-coordinator",
	"recipe-witch": "boohood-recipe-witch",
	"magic-shield": "boohood-magic-shield",
	"event-ghost": "boohood-event-ghost",
	"shopping-goblin": "boohood-shopping-goblin",
	"seasonal-designer": "boohood-seasonal-designer"
}, Pc = {
	coordinator: {
		label: "Event Coordinator",
		icon: "🧭",
		role: "Runs the crew and assembles the plan"
	},
	"recipe-witch": {
		label: "Recipe Witch",
		icon: "🧙",
		role: "Proposes the seasonal menu"
	},
	"magic-shield": {
		label: "Magic Shield",
		icon: "🛡️",
		role: "Checks every dish against declared allergens"
	},
	"event-ghost": {
		label: "Event Ghost",
		icon: "👻",
		role: "Plans the timeline and volunteer roles"
	},
	"shopping-goblin": {
		label: "Shopping Goblin",
		icon: "🛒",
		role: "Builds the shopping list and checks the budget"
	},
	"seasonal-designer": {
		label: "Seasonal Designer",
		icon: "🎨",
		role: "Writes the invitation and visual direction"
	}
}, Fc = [
	"coordinator",
	"recipe-witch",
	"magic-shield",
	"event-ghost",
	"shopping-goblin",
	"seasonal-designer"
];
function Ic(e) {
	let t = [...e.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map((e) => e[1]).reverse(), n = e.indexOf("{"), r = e.lastIndexOf("}");
	n >= 0 && r > n && t.push(e.slice(n, r + 1));
	for (let e of t) try {
		return JSON.parse(e.trim());
	} catch {}
}
function Lc(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t.course, (n.get(t.course) ?? 0) + 1);
	return e.map((e) => Cc(e, Math.ceil(t / (n.get(e.course) ?? 1) * 1.1)));
}
function Rc(e, t) {
	let n = e.declaredAllergens.length ? e.declaredAllergens.map((e) => ee[e]).join(", ") : "none declared";
	return [
		`Event: ${e.title}`,
		`Theme: ${t.brand} ${t.emoji} (${e.theme})`,
		`Guests: ${e.guests}`,
		`Budget: ${e.budget.amount} ${e.budget.currency}`,
		`Duration: ${e.durationHours} hours`,
		`Vegetarian options: ${e.vegetarianOptions ? "yes" : "no"}`,
		`Declared allergens: ${n}`,
		e.notes ? `Notes: ${e.notes}` : ""
	].filter(Boolean).join("\n");
}
var zc = X({ reviews: Ts(X({
	recipeId: J(),
	status: mc,
	note: J().optional()
})) });
async function Bc(e, t, n = () => {}, r) {
	let i = lc.parse(e), a = ac(i.theme), o = Rc(i, a), s = new Map(Fc.map((e) => [e, {
		agent: e,
		status: e === "coordinator" ? "Running" : "Waiting",
		summary: "",
		source: "crew"
	}])), c = {}, l = () => n(Fc.map((e) => ({ ...s.get(e) }))), u = (e, t) => {
		s.set(e, {
			...s.get(e),
			...t
		}), l();
	}, d = () => (/* @__PURE__ */ new Date()).toISOString();
	async function f(e, n) {
		if (r?.aborted) u(e, {
			status: "Cancelled",
			summary: "Cancelled before start."
		});
		else {
			u(e, {
				status: "Running",
				startedAt: d()
			});
			try {
				let i = await t(e, n, r);
				return c[e] = i, i;
			} catch (t) {
				let n = r?.aborted, i = t?.name === "ApprovalRequiredError";
				u(e, {
					status: n ? "Cancelled" : i ? "Requires review" : "Failed",
					finishedAt: d(),
					error: n ? void 0 : String(t?.message ?? t)
				});
				return;
			}
		}
	}
	l();
	let p = "crew", m, h = await f("recipe-witch", `${o}\n\nPropose the menu now. Return the JSON block exactly as specified.`);
	if (h !== void 0) {
		let e = fc.safeParse(Ic(h));
		e.success ? (m = e.data.recipes.map((e) => dc.parse({
			...e,
			source: "ai"
		})), u("recipe-witch", {
			status: "Completed",
			finishedAt: d(),
			summary: `${m.length} dishes proposed.`
		})) : u("recipe-witch", {
			status: "Requires review",
			finishedAt: d(),
			summary: "The reply had no valid menu JSON. Using the synthetic catalog."
		});
	}
	m || (p = "catalog", m = nc(i.theme), h === void 0 && u("recipe-witch", {
		summary: "Agent unavailable. Using the synthetic catalog.",
		source: "deterministic"
	}));
	let g = Lc(m, i.guests), _ = yc(g, i.declaredAllergens), ee = await f("magic-shield", [
		o,
		"",
		"Menu with ingredients and the deterministic verdicts (you may keep or raise a status, never lower it):",
		"```json",
		JSON.stringify(g.map((e, t) => ({
			id: e.id,
			name: e.name,
			ingredients: e.ingredients.map((e) => e.name),
			deterministic: _[t].status
		})), null, 1),
		"```"
	].join("\n"));
	if (ee !== void 0) {
		let e = zc.safeParse(Ic(ee));
		if (e.success) {
			let t = new Map(e.data.reviews.map((e) => [e.recipeId, e]));
			_ = _.map((e) => vc(e, t.get(e.recipeId)?.status, t.get(e.recipeId)?.note));
		}
	}
	let te = _.filter((e) => e.status !== "NO_DECLARED_CONFLICT").length;
	u("magic-shield", {
		status: s.get("magic-shield").status === "Running" ? te > 0 ? "Requires review" : "Completed" : s.get("magic-shield").status,
		finishedAt: d(),
		summary: `${_.length} dishes checked deterministically, ${te} need attention.`,
		source: ee === void 0 ? "deterministic" : "crew"
	});
	let v = Tc(g), y = Ec(v, i.budget.amount, i.budget.currency), ne = g.map((e, t) => `- ${e.name} (${e.course}, serves ${e.servings}): ${_[t].status}`).join("\n"), re = v.map((e) => `- ${e.name}: ${e.quantity} ${e.unit}${e.estimatedCost === null ? "" : ` (~${e.estimatedCost} ${i.budget.currency})`}`).join("\n");
	await Promise.all([
		f("event-ghost", `${o}\n\nMenu:\n${ne}\n\nPlan the timeline, roles, decorations and the allergen-label task.`).then((e) => {
			e !== void 0 && u("event-ghost", {
				status: "Completed",
				finishedAt: d(),
				summary: "Timeline and roles ready."
			});
		}),
		f("shopping-goblin", `${o}\n\nConsolidated list (deterministic):\n${re}\n\nEstimated total: ${y.estimatedTotal} ${y.currency} of ${y.budget}. Group by aisle, check the budget and suggest allergen-safe swaps if needed.`).then((e) => {
			e !== void 0 && u("shopping-goblin", {
				status: y.withinBudget ? "Completed" : "Requires review",
				finishedAt: d(),
				summary: `${v.length} items, ~${y.estimatedTotal} ${y.currency}.`
			});
		}),
		f("seasonal-designer", `${o}\n\nWrite the invitation and the visual direction for ${a.brand}.`).then((e) => {
			e !== void 0 && u("seasonal-designer", {
				status: "Completed",
				finishedAt: d(),
				summary: "Invitation ready."
			});
		})
	]);
	let b = Fc.filter((e) => e !== "coordinator").map((e) => s.get(e).status);
	return u("coordinator", {
		status: r?.aborted ? "Cancelled" : b.every((e) => e === "Failed" || e === "Cancelled") ? "Failed" : b.some((e) => e !== "Completed") ? "Requires review" : "Completed",
		finishedAt: d(),
		source: "deterministic",
		summary: `Plan for ${i.guests} guests assembled. ${te} dish(es) flagged by Magic Shield.`
	}), {
		request: i,
		theme: a,
		recipes: g,
		verdicts: _,
		shopping: v,
		budget: y,
		agents: Fc.map((e) => s.get(e)),
		narratives: c,
		menuSource: p,
		disclaimer: hc,
		generatedAt: d()
	};
}
// src/lib/crewRunner.ts
function Vc(e) {
	let t = e, n = t?.messages ?? t?.history ?? t?.slot?.messages ?? [];
	for (let e = n.length - 1; e >= 0; e--) {
		let t = n[e];
		if (t.role === "assistant" || t.role === "agent") {
			let e = typeof t.content == "string" ? t.content : typeof t.text == "string" ? t.text : Hc(t.content);
			if (e && e.trim()) return e;
		}
	}
}
function Hc(e) {
	return Array.isArray(e) ? e.map((e) => typeof e == "string" ? e : typeof e?.text == "string" ? e.text : "").join("") : "";
}
var Uc = class extends Error {
	session;
	constructor(e) {
		super(`Waiting for a tool approval in Crew session "${e}". Open it from Chat to approve or reject.`), this.session = e, this.name = "ApprovalRequiredError";
	}
};
function Wc(e) {
	let t = e;
	return !!(t?.pending_approval ?? t?.slot?.pending_approval);
}
function Gc(e) {
	let t = e;
	return !!(t?.running ?? t?.slot?.running ?? t?.busy ?? t?.status === "running");
}
var Kc = (e, t) => new Promise((n, r) => {
	let i = setTimeout(n, e);
	t?.addEventListener("abort", () => {
		clearTimeout(i), r(new DOMException("Cancelled", "AbortError"));
	});
});
function qc(e, t, n = 36e4, r = 2e4) {
	return async (i, a, o) => {
		let s = await e.post("/api/chat/slots", {
			name: `boohood-${t}-${i}`,
			agent: Nc[i],
			title: `BooHood Event Crew · ${i}`
		}), c = String(s.key ?? s.name ?? s.slot ?? s.id ?? "");
		if (!c) throw Error("Crew did not return a session key.");
		await (await e.raw("/api/chat", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				slot: c,
				message: a
			}),
			signal: o
		})).text().catch(() => "");
		let l = Date.now() + n, u = null;
		for (;;) {
			let t = await e.get(`/api/chat/slots/${encodeURIComponent(c)}`), n = Vc(t);
			if (!Gc(t) && n) return n;
			if (Wc(t)) {
				if (u ??= Date.now(), Date.now() - u > r) throw new Uc(c);
			} else u = null;
			if (Date.now() > l) throw Error(`${i} timed out.`);
			await Kc(2e3, o);
		}
	};
}
// src/lib/export.ts
function Jc(e) {
	return JSON.stringify(e, null, 2);
}
function Yc(e) {
	let { request: t, theme: n } = e, r = t.declaredAllergens.map((e) => ee[e]).join(", ") || "none declared", i = [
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
		...e.agents.map((e) => `| ${Pc[e.agent].label} | ${e.status} | ${e.source} | ${Xc(e.summary || e.error || "")} |`),
		"",
		`## Menu and Magic Shield (${e.menuSource === "crew" ? "proposed by the Recipe Witch" : "synthetic catalog"})`,
		"",
		"| Dish | Course | Serves | Status | Reason |",
		"|---|---|---|---|---|",
		...e.recipes.map((t, n) => {
			let r = e.verdicts[n];
			return `| ${Xc(t.name)}${t.vegetarian ? " (V)" : ""} | ${t.course} | ${t.servings} | ${bc[r.status].icon} ${r.status} | ${Xc(r.reason)} |`;
		}),
		"",
		"## Shopping list",
		"",
		"| Item | Quantity | Est. cost |",
		"|---|---|---|",
		...e.shopping.map((e) => `| ${Xc(e.name)} | ${e.quantity} ${e.unit} | ${e.estimatedCost === null ? "n/a" : `${e.estimatedCost} ${t.budget.currency}`} |`),
		"",
		`Estimated total: **${e.budget.estimatedTotal} ${e.budget.currency}** of ${e.budget.budget} (${e.budget.withinBudget ? "within budget" : "over budget"}). Prices are synthetic estimates${e.budget.fallbackPriced.length ? `; generic price used for: ${e.budget.fallbackPriced.join(", ")}` : ""}${e.budget.unpriced.length ? `; unpriced: ${e.budget.unpriced.join(", ")}` : ""}.`,
		""
	];
	for (let [t, n] of [
		["event-ghost", "Timeline and roles"],
		["shopping-goblin", "Shopping Goblin notes"],
		["seasonal-designer", "Invitation"],
		["magic-shield", "Magic Shield review notes"]
	]) {
		let r = e.narratives[t];
		r && i.push(`## ${n}`, "", r.trim(), "");
	}
	return i.push("---", "", `Generated by BooHood Event Crew on ${e.generatedAt}.`, ""), i.join("\n");
}
function Xc(e) {
	return e.replace(/\|/g, "\\|").replace(/\n/g, " ");
}
// src/lib/presets.ts
var Zc = {
	christmas: {
		theme: "christmas",
		title: "Christmas Neighbourhood Celebration",
		guests: 30,
		budget: {
			amount: 250,
			currency: "EUR"
		},
		durationHours: 4,
		vegetarianOptions: !0,
		declaredAllergens: ["gluten", "tree_nuts"],
		notes: "Courtyard of the building, families with children."
	},
	halloween: {
		theme: "halloween",
		title: "Halloween Street Party",
		guests: 40,
		budget: {
			amount: 200,
			currency: "EUR"
		},
		durationHours: 3,
		vegetarianOptions: !0,
		declaredAllergens: [
			"gluten",
			"milk",
			"peanuts"
		],
		notes: "Costume parade at 18:00."
	}
}, Qc = {
	Ready: "muted",
	Waiting: "muted",
	Running: "aim",
	Completed: "ok",
	Failed: "err",
	Cancelled: "muted",
	"Requires review": "warn"
}, $c = {
	Ready: "○",
	Waiting: "⏳",
	Running: "▶",
	Completed: "✓",
	Failed: "✕",
	Cancelled: "⊘",
	"Requires review": "!"
}, el = {
	DECLARED_CONFLICT: "err",
	POSSIBLE_CONFLICT: "warn",
	INFORMATION_MISSING: "warn",
	NO_DECLARED_CONFLICT: "ok"
}, tl = (e) => ({
	display: "grid",
	gap: 12,
	gridTemplateColumns: `repeat(auto-fit, minmax(${e}px, 1fr))`
}), nl = {
	display: "flex",
	flexDirection: "column",
	gap: 4,
	fontSize: 13
}, rl = {
	width: "100%",
	borderCollapse: "collapse",
	fontSize: 13
}, $ = {
	textAlign: "left",
	padding: "6px 8px",
	borderBottom: "1px solid var(--border, rgba(127,127,127,.25))",
	verticalAlign: "top"
};
function il() {
	return Fc.map((e) => ({
		agent: e,
		status: "Ready",
		summary: "",
		source: "crew"
	}));
}
function al(e, t, n) {
	let r = URL.createObjectURL(new Blob([n], { type: t })), i = document.createElement("a");
	i.href = r, i.download = e, i.click(), setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
function ol() {
	let te = e(), v = t(), [y, ne] = p(Zc.christmas), [re, b] = p(il), [x, ie] = p(null), [S, ae] = p(!1), [oe, se] = p(null), C = f(null), ce = ic[y.theme], w = d(() => x ? Yc(x) : "", [x]), T = (e) => ne((t) => ({
		...t,
		...e
	})), E = (e) => T({ declaredAllergens: y.declaredAllergens.includes(e) ? y.declaredAllergens.filter((t) => t !== e) : [...y.declaredAllergens, e] });
	async function le() {
		se(null), ie(null), ae(!0);
		let e = new AbortController();
		C.current = e;
		try {
			let t = Date.now().toString(36), n = await Bc(y, qc(te, t), b, e.signal);
			ie(n), v(`${n.theme.brand} plan ready`, { type: "success" });
		} catch (e) {
			let t = e instanceof Error ? e.message : String(e);
			se(t), v("The crew could not finish the plan", { type: "error" });
		} finally {
			ae(!1), C.current = null;
		}
	}
	let ue = y.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "event";
	return /* @__PURE__ */ g(m, { children: [
		/* @__PURE__ */ h("style", { children: "@media (prefers-reduced-motion: reduce){.bh-crew *{animation:none!important;transition:none!important}}" }),
		/* @__PURE__ */ h(c, {
			title: /* @__PURE__ */ g("span", { children: [ce.emoji, " BooHood Event Crew"] }),
			subtitle: "AI-powered community celebrations. One crew. Endless possibilities."
		}),
		/* @__PURE__ */ g("div", {
			className: "bh-crew px-6 pb-8 overflow-y-auto flex-1 min-h-0",
			style: {
				display: "grid",
				gap: 16,
				alignContent: "start",
				gridAutoRows: "max-content"
			},
			children: [
				/* @__PURE__ */ g("p", {
					role: "note",
					style: {
						fontSize: 13,
						margin: 0,
						padding: "8px 12px",
						borderLeft: "4px solid currentColor"
					},
					children: [
						/* @__PURE__ */ h("strong", { children: "Dietary awareness only." }),
						" ",
						hc
					]
				}),
				/* @__PURE__ */ g(i, { children: [
					/* @__PURE__ */ h(a, { children: "1. Describe the celebration" }),
					/* @__PURE__ */ g("div", {
						style: {
							display: "flex",
							gap: 8,
							flexWrap: "wrap",
							marginBottom: 12
						},
						children: [/* @__PURE__ */ h(r, {
							onClick: () => ne(Zc.christmas),
							disabled: S,
							children: "🎄 Christmas demo"
						}), /* @__PURE__ */ h(r, {
							onClick: () => ne(Zc.halloween),
							disabled: S,
							children: "🎃 Halloween demo"
						})]
					}),
					/* @__PURE__ */ g("div", {
						style: tl(180),
						children: [
							/* @__PURE__ */ g("label", {
								style: nl,
								children: ["Theme", /* @__PURE__ */ h("select", {
									value: y.theme,
									onChange: (e) => T({ theme: e.target.value }),
									disabled: S,
									style: { padding: 6 },
									children: rc.map((e) => /* @__PURE__ */ g("option", {
										value: e,
										children: [
											ic[e].emoji,
											" ",
											ic[e].brand,
											" (",
											e,
											")"
										]
									}, e))
								})]
							}),
							/* @__PURE__ */ g("label", {
								style: nl,
								children: ["Event name", /* @__PURE__ */ h(o, {
									value: y.title,
									onChange: (e) => T({ title: e.target.value }),
									disabled: S,
									maxLength: 120
								})]
							}),
							/* @__PURE__ */ g("label", {
								style: nl,
								children: ["Guests", /* @__PURE__ */ h(o, {
									type: "number",
									min: 2,
									max: 500,
									value: y.guests,
									onChange: (e) => T({ guests: Number(e.target.value) }),
									disabled: S
								})]
							}),
							/* @__PURE__ */ g("label", {
								style: nl,
								children: [
									"Budget (",
									y.budget.currency,
									")",
									/* @__PURE__ */ h(o, {
										type: "number",
										min: 1,
										value: y.budget.amount,
										onChange: (e) => T({ budget: {
											...y.budget,
											amount: Number(e.target.value)
										} }),
										disabled: S
									})
								]
							}),
							/* @__PURE__ */ g("label", {
								style: nl,
								children: ["Duration (hours)", /* @__PURE__ */ h(o, {
									type: "number",
									min: 1,
									max: 24,
									value: y.durationHours,
									onChange: (e) => T({ durationHours: Number(e.target.value) }),
									disabled: S
								})]
							}),
							/* @__PURE__ */ g("div", {
								style: nl,
								children: ["Vegetarian options", /* @__PURE__ */ h(u, {
									checked: y.vegetarianOptions,
									onChange: (e) => T({ vegetarianOptions: e }),
									disabled: S,
									label: "Vegetarian options"
								})]
							})
						]
					}),
					/* @__PURE__ */ g("fieldset", {
						style: {
							border: 0,
							padding: 0,
							marginTop: 12
						},
						disabled: S,
						children: [/* @__PURE__ */ h("legend", {
							style: {
								fontSize: 13,
								marginBottom: 6
							},
							children: "Declared allergens (from neighbours, no names)"
						}), /* @__PURE__ */ h("div", {
							style: {
								display: "flex",
								flexWrap: "wrap",
								gap: 8
							},
							children: _.map((e) => /* @__PURE__ */ g("label", {
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: 6,
									fontSize: 13,
									minHeight: 32
								},
								children: [/* @__PURE__ */ h("input", {
									type: "checkbox",
									checked: y.declaredAllergens.includes(e),
									onChange: () => E(e)
								}), ee[e]]
							}, e))
						})]
					}),
					/* @__PURE__ */ g("div", {
						style: {
							display: "flex",
							gap: 8,
							marginTop: 16,
							flexWrap: "wrap"
						},
						children: [/* @__PURE__ */ h(r, {
							primary: !0,
							busy: S,
							onClick: le,
							children: "👻 Assemble my Crew"
						}), S && /* @__PURE__ */ h(r, {
							danger: !0,
							onClick: () => C.current?.abort(),
							children: "Cancel"
						})]
					}),
					oe && /* @__PURE__ */ g("p", {
						role: "alert",
						style: { marginTop: 8 },
						children: ["✕ ", oe]
					})
				] }),
				/* @__PURE__ */ g(i, { children: [/* @__PURE__ */ h(a, { children: "2. Your crew" }), /* @__PURE__ */ h("div", {
					style: tl(220),
					"aria-live": "polite",
					children: re.map((e) => /* @__PURE__ */ g("div", {
						style: {
							border: "1px solid var(--border, rgba(127,127,127,.3))",
							borderRadius: 10,
							padding: 12
						},
						children: [
							/* @__PURE__ */ g("div", {
								style: {
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
									gap: 8
								},
								children: [/* @__PURE__ */ g("strong", { children: [
									Pc[e.agent].icon,
									" ",
									Pc[e.agent].label
								] }), /* @__PURE__ */ g(n, {
									variant: Qc[e.status],
									children: [
										$c[e.status],
										" ",
										e.status
									]
								})]
							}),
							/* @__PURE__ */ h("div", {
								style: {
									fontSize: 12,
									opacity: .8,
									marginTop: 4
								},
								children: Pc[e.agent].role
							}),
							(e.summary || e.error) && /* @__PURE__ */ h("div", {
								style: {
									fontSize: 13,
									marginTop: 6
								},
								children: e.error ? `Error: ${e.error}` : e.summary
							}),
							e.source === "deterministic" && e.status !== "Ready" && /* @__PURE__ */ h("div", {
								style: {
									fontSize: 11,
									marginTop: 4
								},
								children: "Local rules"
							})
						]
					}, e.agent))
				})] }),
				x && /* @__PURE__ */ g(m, { children: [
					/* @__PURE__ */ g("div", {
						style: tl(150),
						children: [
							/* @__PURE__ */ h(l, {
								label: "Guests",
								value: x.request.guests
							}),
							/* @__PURE__ */ h(l, {
								label: "Dishes",
								value: x.recipes.length
							}),
							/* @__PURE__ */ h(l, {
								label: "Flagged dishes",
								value: x.verdicts.filter((e) => e.status !== "NO_DECLARED_CONFLICT").length
							}),
							/* @__PURE__ */ h(l, {
								label: `Estimate (${x.budget.currency})`,
								value: `${x.budget.estimatedTotal} / ${x.budget.budget}`,
								accent: !0
							})
						]
					}),
					/* @__PURE__ */ g(i, { children: [
						/* @__PURE__ */ h(a, { children: "3. Menu and Magic Shield" }),
						/* @__PURE__ */ g("p", {
							style: {
								fontSize: 12,
								marginTop: 0
							},
							children: [
								"Menu source: ",
								x.menuSource === "crew" ? "Recipe Witch agent" : "synthetic catalog (agent unavailable)",
								". Statuses come from deterministic rules; an AI review can only raise them."
							]
						}),
						/* @__PURE__ */ h("div", {
							style: { overflowX: "auto" },
							children: /* @__PURE__ */ g("table", {
								style: rl,
								children: [/* @__PURE__ */ h("thead", { children: /* @__PURE__ */ g("tr", { children: [
									/* @__PURE__ */ h("th", {
										style: $,
										children: "Dish"
									}),
									/* @__PURE__ */ h("th", {
										style: $,
										children: "Serves"
									}),
									/* @__PURE__ */ h("th", {
										style: $,
										children: "Magic Shield"
									}),
									/* @__PURE__ */ h("th", {
										style: $,
										children: "Reason"
									})
								] }) }), /* @__PURE__ */ h("tbody", { children: x.recipes.map((e, t) => {
									let r = x.verdicts[t];
									return /* @__PURE__ */ g("tr", { children: [
										/* @__PURE__ */ g("td", {
											style: $,
											children: [
												e.name,
												e.vegetarian ? " (V)" : "",
												/* @__PURE__ */ h("div", {
													style: {
														fontSize: 11,
														opacity: .8
													},
													children: e.course
												})
											]
										}),
										/* @__PURE__ */ h("td", {
											style: $,
											children: e.servings
										}),
										/* @__PURE__ */ h("td", {
											style: $,
											children: /* @__PURE__ */ g(n, {
												variant: el[r.status],
												title: r.status,
												children: [
													bc[r.status].icon,
													" ",
													bc[r.status].label
												]
											})
										}),
										/* @__PURE__ */ h("td", {
											style: $,
											children: r.reason
										})
									] }, e.id);
								}) })]
							})
						})
					] }),
					/* @__PURE__ */ g(i, { children: [
						/* @__PURE__ */ h(a, { children: "4. Shopping list" }),
						/* @__PURE__ */ g("p", {
							style: {
								fontSize: 13,
								marginTop: 0
							},
							children: [
								x.budget.withinBudget ? "✓ Within budget" : "! Over budget",
								": about ",
								x.budget.estimatedTotal,
								" ",
								x.budget.currency,
								" of ",
								x.budget.budget,
								". Prices are synthetic estimates",
								x.budget.fallbackPriced.length ? `; ${x.budget.fallbackPriced.length} item(s) use a generic per-kg, per-litre or per-unit price` : "",
								"."
							]
						}),
						/* @__PURE__ */ h("div", {
							style: { overflowX: "auto" },
							children: /* @__PURE__ */ g("table", {
								style: rl,
								children: [/* @__PURE__ */ h("thead", { children: /* @__PURE__ */ g("tr", { children: [
									/* @__PURE__ */ h("th", {
										style: $,
										children: "Item"
									}),
									/* @__PURE__ */ h("th", {
										style: $,
										children: "Quantity"
									}),
									/* @__PURE__ */ h("th", {
										style: $,
										children: "Estimate"
									})
								] }) }), /* @__PURE__ */ h("tbody", { children: x.shopping.map((e) => /* @__PURE__ */ g("tr", { children: [
									/* @__PURE__ */ h("td", {
										style: $,
										children: e.name
									}),
									/* @__PURE__ */ g("td", {
										style: $,
										children: [
											e.quantity,
											" ",
											e.unit
										]
									}),
									/* @__PURE__ */ h("td", {
										style: $,
										children: e.estimatedCost === null ? "n/a" : `${e.estimatedCost} ${x.budget.currency}`
									})
								] }, e.name + e.unit)) })]
							})
						})
					] }),
					/* @__PURE__ */ g(i, { children: [
						/* @__PURE__ */ h(a, { children: "5. Full plan" }),
						/* @__PURE__ */ g("div", {
							style: {
								display: "flex",
								gap: 8,
								marginBottom: 12,
								flexWrap: "wrap"
							},
							children: [/* @__PURE__ */ h(r, {
								onClick: () => al(`${ue}.md`, "text/markdown", w),
								children: "⬇ Export Markdown"
							}), /* @__PURE__ */ h(r, {
								onClick: () => al(`${ue}.json`, "application/json", Jc(x)),
								children: "⬇ Export JSON"
							})]
						}),
						/* @__PURE__ */ h(s, { content: w })
					] })
				] })
			]
		})
	] });
}
export { ol as default };
