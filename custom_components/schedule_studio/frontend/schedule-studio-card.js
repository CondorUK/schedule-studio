/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Z = globalThis, ce = Z.ShadowRoot && (Z.ShadyCSS === void 0 || Z.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, pe = Symbol(), ve = /* @__PURE__ */ new WeakMap();
let Te = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== pe) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (ce && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = ve.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && ve.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ge = (t) => new Te(typeof t == "string" ? t : t + "", void 0, pe), ue = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, a, o) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + t[o + 1], t[0]);
  return new Te(s, t, pe);
}, Ze = (t, e) => {
  if (ce) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), a = Z.litNonce;
    a !== void 0 && i.setAttribute("nonce", a), i.textContent = s.cssText, t.appendChild(i);
  }
}, $e = ce ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return Ge(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Xe, defineProperty: Qe, getOwnPropertyDescriptor: et, getOwnPropertyNames: tt, getOwnPropertySymbols: st, getPrototypeOf: it } = Object, S = globalThis, ye = S.trustedTypes, nt = ye ? ye.emptyScript : "", ne = S.reactiveElementPolyfillSupport, H = (t, e) => t, X = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? nt : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let s = t;
  switch (e) {
    case Boolean:
      s = t !== null;
      break;
    case Number:
      s = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(t);
      } catch {
        s = null;
      }
  }
  return s;
} }, he = (t, e) => !Xe(t, e), xe = { attribute: !0, type: String, converter: X, reflect: !1, useDefault: !1, hasChanged: he };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), S.litPropertyMetadata ?? (S.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let R = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = xe) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), a = this.getPropertyDescriptor(e, i, s);
      a !== void 0 && Qe(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: a, set: o } = et(this.prototype, e) ?? { get() {
      return this[s];
    }, set(n) {
      this[s] = n;
    } };
    return { get: a, set(n) {
      const c = a == null ? void 0 : a.call(this);
      o == null || o.call(this, n), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? xe;
  }
  static _$Ei() {
    if (this.hasOwnProperty(H("elementProperties"))) return;
    const e = it(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(H("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(H("properties"))) {
      const s = this.properties, i = [...tt(s), ...st(s)];
      for (const a of i) this.createProperty(a, s[a]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const s = litPropertyMetadata.get(e);
      if (s !== void 0) for (const [i, a] of s) this.elementProperties.set(i, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, i] of this.elementProperties) {
      const a = this._$Eu(s, i);
      a !== void 0 && this._$Eh.set(a, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const s = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const a of i) s.unshift($e(a));
    } else e !== void 0 && s.push($e(e));
    return s;
  }
  static _$Eu(e, s) {
    const i = s.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((s) => this.enableUpdating = s), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((s) => s(this));
  }
  addController(e) {
    var s;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((s = e.hostConnected) == null || s.call(e));
  }
  removeController(e) {
    var s;
    (s = this._$EO) == null || s.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const i of s.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ze(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((s) => {
      var i;
      return (i = s.hostConnected) == null ? void 0 : i.call(s);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var i;
      return (i = s.hostDisconnected) == null ? void 0 : i.call(s);
    });
  }
  attributeChangedCallback(e, s, i) {
    this._$AK(e, i);
  }
  _$ET(e, s) {
    var o;
    const i = this.constructor.elementProperties.get(e), a = this.constructor._$Eu(e, i);
    if (a !== void 0 && i.reflect === !0) {
      const n = (((o = i.converter) == null ? void 0 : o.toAttribute) !== void 0 ? i.converter : X).toAttribute(s, i.type);
      this._$Em = e, n == null ? this.removeAttribute(a) : this.setAttribute(a, n), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var o, n;
    const i = this.constructor, a = i._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const c = i.getPropertyOptions(a), d = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((o = c.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? c.converter : X;
      this._$Em = a;
      const r = d.fromAttribute(s, c.type);
      this[a] = r ?? ((n = this._$Ej) == null ? void 0 : n.get(a)) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, a = !1, o) {
    var n;
    if (e !== void 0) {
      const c = this.constructor;
      if (a === !1 && (o = this[e]), i ?? (i = c.getPropertyOptions(e)), !((i.hasChanged ?? he)(o, s) || i.useDefault && i.reflect && o === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(c._$Eu(e, i)))) return;
      this.C(e, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: i, reflect: a, wrapped: o }, n) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, n ?? s ?? this[e]), o !== !0 || n !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (s = void 0), this._$AL.set(e, s)), a === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [o, n] of this._$Ep) this[o] = n;
        this._$Ep = void 0;
      }
      const a = this.constructor.elementProperties;
      if (a.size > 0) for (const [o, n] of a) {
        const { wrapped: c } = n, d = this[o];
        c !== !0 || this._$AL.has(o) || d === void 0 || this.C(o, void 0, n, d);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((a) => {
        var o;
        return (o = a.hostUpdate) == null ? void 0 : o.call(a);
      }), this.update(s)) : this._$EM();
    } catch (a) {
      throw e = !1, this._$EM(), a;
    }
    e && this._$AE(s);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var s;
    (s = this._$EO) == null || s.forEach((i) => {
      var a;
      return (a = i.hostUpdated) == null ? void 0 : a.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((s) => this._$ET(s, this[s]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
R.elementStyles = [], R.shadowRootOptions = { mode: "open" }, R[H("elementProperties")] = /* @__PURE__ */ new Map(), R[H("finalized")] = /* @__PURE__ */ new Map(), ne == null || ne({ ReactiveElement: R }), (S.reactiveElementVersions ?? (S.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const I = globalThis, we = (t) => t, Q = I.trustedTypes, ke = Q ? Q.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Ne = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, Re = "?" + k, at = `<${Re}>`, N = document, F = () => N.createComment(""), B = (t) => t === null || typeof t != "object" && typeof t != "function", ge = Array.isArray, ot = (t) => ge(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ae = `[ 	
\f\r]`, j = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Se = /-->/g, Ae = />/g, E = RegExp(`>|${ae}(?:([^\\s"'>=/]+)(${ae}*=${ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Me = /'/g, Pe = /"/g, Ue = /^(?:script|style|textarea|title)$/i, rt = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), l = rt(1), U = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Ce = /* @__PURE__ */ new WeakMap(), O = N.createTreeWalker(N, 129);
function ze(t, e) {
  if (!ge(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ke !== void 0 ? ke.createHTML(e) : e;
}
const lt = (t, e) => {
  const s = t.length - 1, i = [];
  let a, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = j;
  for (let c = 0; c < s; c++) {
    const d = t[c];
    let r, h, g = -1, m = 0;
    for (; m < d.length && (n.lastIndex = m, h = n.exec(d), h !== null); ) m = n.lastIndex, n === j ? h[1] === "!--" ? n = Se : h[1] !== void 0 ? n = Ae : h[2] !== void 0 ? (Ue.test(h[2]) && (a = RegExp("</" + h[2], "g")), n = E) : h[3] !== void 0 && (n = E) : n === E ? h[0] === ">" ? (n = a ?? j, g = -1) : h[1] === void 0 ? g = -2 : (g = n.lastIndex - h[2].length, r = h[1], n = h[3] === void 0 ? E : h[3] === '"' ? Pe : Me) : n === Pe || n === Me ? n = E : n === Se || n === Ae ? n = j : (n = E, a = void 0);
    const b = n === E && t[c + 1].startsWith("/>") ? " " : "";
    o += n === j ? d + at : g >= 0 ? (i.push(r), d.slice(0, g) + Ne + d.slice(g) + k + b) : d + k + (g === -2 ? c : b);
  }
  return [ze(t, o + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class K {
  constructor({ strings: e, _$litType$: s }, i) {
    let a;
    this.parts = [];
    let o = 0, n = 0;
    const c = e.length - 1, d = this.parts, [r, h] = lt(e, s);
    if (this.el = K.createElement(r, i), O.currentNode = this.el.content, s === 2 || s === 3) {
      const g = this.el.content.firstChild;
      g.replaceWith(...g.childNodes);
    }
    for (; (a = O.nextNode()) !== null && d.length < c; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const g of a.getAttributeNames()) if (g.endsWith(Ne)) {
          const m = h[n++], b = a.getAttribute(g).split(k), p = /([.?@])?(.*)/.exec(m);
          d.push({ type: 1, index: o, name: p[2], strings: b, ctor: p[1] === "." ? ct : p[1] === "?" ? pt : p[1] === "@" ? ut : ee }), a.removeAttribute(g);
        } else g.startsWith(k) && (d.push({ type: 6, index: o }), a.removeAttribute(g));
        if (Ue.test(a.tagName)) {
          const g = a.textContent.split(k), m = g.length - 1;
          if (m > 0) {
            a.textContent = Q ? Q.emptyScript : "";
            for (let b = 0; b < m; b++) a.append(g[b], F()), O.nextNode(), d.push({ type: 2, index: ++o });
            a.append(g[m], F());
          }
        }
      } else if (a.nodeType === 8) if (a.data === Re) d.push({ type: 2, index: o });
      else {
        let g = -1;
        for (; (g = a.data.indexOf(k, g + 1)) !== -1; ) d.push({ type: 7, index: o }), g += k.length - 1;
      }
      o++;
    }
  }
  static createElement(e, s) {
    const i = N.createElement("template");
    return i.innerHTML = e, i;
  }
}
function z(t, e, s = t, i) {
  var n, c;
  if (e === U) return e;
  let a = i !== void 0 ? (n = s._$Co) == null ? void 0 : n[i] : s._$Cl;
  const o = B(e) ? void 0 : e._$litDirective$;
  return (a == null ? void 0 : a.constructor) !== o && ((c = a == null ? void 0 : a._$AO) == null || c.call(a, !1), o === void 0 ? a = void 0 : (a = new o(t), a._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = a : s._$Cl = a), a !== void 0 && (e = z(t, a._$AS(t, e.values), a, i)), e;
}
class dt {
  constructor(e, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: s }, parts: i } = this._$AD, a = ((e == null ? void 0 : e.creationScope) ?? N).importNode(s, !0);
    O.currentNode = a;
    let o = O.nextNode(), n = 0, c = 0, d = i[0];
    for (; d !== void 0; ) {
      if (n === d.index) {
        let r;
        d.type === 2 ? r = new V(o, o.nextSibling, this, e) : d.type === 1 ? r = new d.ctor(o, d.name, d.strings, this, e) : d.type === 6 && (r = new ht(o, this, e)), this._$AV.push(r), d = i[++c];
      }
      n !== (d == null ? void 0 : d.index) && (o = O.nextNode(), n++);
    }
    return O.currentNode = N, a;
  }
  p(e) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, s), s += i.strings.length - 2) : i._$AI(e[s])), s++;
  }
}
class V {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, s, i, a) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = i, this.options = a, this._$Cv = (a == null ? void 0 : a.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = s.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, s = this) {
    e = z(this, e, s), B(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== U && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ot(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && B(this._$AH) ? this._$AA.nextSibling.data = e : this.T(N.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var o;
    const { values: s, _$litType$: i } = e, a = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = K.createElement(ze(i.h, i.h[0]), this.options)), i);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === a) this._$AH.p(s);
    else {
      const n = new dt(a, this), c = n.u(this.options);
      n.p(s), this.T(c), this._$AH = n;
    }
  }
  _$AC(e) {
    let s = Ce.get(e.strings);
    return s === void 0 && Ce.set(e.strings, s = new K(e)), s;
  }
  k(e) {
    ge(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, a = 0;
    for (const o of e) a === s.length ? s.push(i = new V(this.O(F()), this.O(F()), this, this.options)) : i = s[a], i._$AI(o), a++;
    a < s.length && (this._$AR(i && i._$AB.nextSibling, a), s.length = a);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const a = we(e).nextSibling;
      we(e).remove(), e = a;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class ee {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, i, a, o) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = a, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(e, s = this, i, a) {
    const o = this.strings;
    let n = !1;
    if (o === void 0) e = z(this, e, s, 0), n = !B(e) || e !== this._$AH && e !== U, n && (this._$AH = e);
    else {
      const c = e;
      let d, r;
      for (e = o[0], d = 0; d < o.length - 1; d++) r = z(this, c[i + d], s, d), r === U && (r = this._$AH[d]), n || (n = !B(r) || r !== this._$AH[d]), r === u ? e = u : e !== u && (e += (r ?? "") + o[d + 1]), this._$AH[d] = r;
    }
    n && !a && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class ct extends ee {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class pt extends ee {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class ut extends ee {
  constructor(e, s, i, a, o) {
    super(e, s, i, a, o), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = z(this, e, s, 0) ?? u) === U) return;
    const i = this._$AH, a = e === u && i !== u || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, o = e !== u && (i === u || a);
    a && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ht {
  constructor(e, s, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    z(this, e);
  }
}
const oe = I.litHtmlPolyfillSupport;
oe == null || oe(K, V), (I.litHtmlVersions ?? (I.litHtmlVersions = [])).push("3.3.3");
const gt = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let a = i._$litPart$;
  if (a === void 0) {
    const o = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = a = new V(e.insertBefore(F(), o), o, void 0, s ?? {});
  }
  return a._$AI(t), a;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const D = globalThis;
class T extends R {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var s;
    const e = super.createRenderRoot();
    return (s = this.renderOptions).renderBefore ?? (s.renderBefore = e.firstChild), e;
  }
  update(e) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = gt(s, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return U;
  }
}
var De;
T._$litElement$ = !0, T.finalized = !0, (De = D.litElementHydrateSupport) == null || De.call(D, { LitElement: T });
const re = D.litElementPolyfillSupport;
re == null || re({ LitElement: T });
(D.litElementVersions ?? (D.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const fe = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ft = { attribute: !0, type: String, converter: X, reflect: !1, hasChanged: he }, mt = (t = ft, e, s) => {
  const { kind: i, metadata: a } = s;
  let o = globalThis.litPropertyMetadata.get(a);
  if (o === void 0 && globalThis.litPropertyMetadata.set(a, o = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(s.name, t), i === "accessor") {
    const { name: n } = s;
    return { set(c) {
      const d = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(n, d, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(n, void 0, t, c), c;
    } };
  }
  if (i === "setter") {
    const { name: n } = s;
    return function(c) {
      const d = this[n];
      e.call(this, c), this.requestUpdate(n, d, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function A(t) {
  return (e, s) => typeof s == "object" ? mt(t, e, s) : ((i, a, o) => {
    const n = a.hasOwnProperty(o);
    return a.constructor.createProperty(o, i), n ? Object.getOwnPropertyDescriptor(a, o) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function x(t) {
  return A({ ...t, state: !0, attribute: !1 });
}
var bt = Object.defineProperty, _t = Object.getOwnPropertyDescriptor, me = (t, e, s, i) => {
  for (var a = i > 1 ? void 0 : i ? _t(e, s) : e, o = t.length - 1, n; o >= 0; o--)
    (n = t[o]) && (a = (i ? n(e, s, a) : n(a)) || a);
  return i && a && bt(e, s, a), a;
};
let J = class extends T {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:schedule-studio-card"
    };
  }
  setConfig(t) {
    this.config = { ...t };
  }
  _update(t) {
    const e = { ...this.config, ...t };
    this.config = e, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    return l`
      <div class="form">
        <div class="field">
          <label for="ss-ed-title">Card Title</label>
          <input
            id="ss-ed-title"
            type="text"
            .value=${this.config.title ?? "Schedule Studio"}
            @input=${(t) => this._update({ title: t.target.value })}
          />
        </div>
        <div class="field">
          <label for="ss-ed-tab">Default Tab</label>
          <select
            id="ss-ed-tab"
            .value=${this.config.default_tab ?? "schedules"}
            @change=${(t) => this._update({ default_tab: t.target.value })}
          >
            <option value="schedules">Schedules</option>
            <option value="timeline">Timeline</option>
            <option value="editor">Editor</option>
            <option value="settings">Settings</option>
          </select>
        </div>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!this.config.hide_settings}
            @change=${(t) => this._update({ hide_settings: t.target.checked })}
          />
          <span>Hide Settings tab</span>
        </label>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!this.config.compact}
            @change=${(t) => this._update({ compact: t.target.checked })}
          />
          <span>Compact spacing</span>
        </label>
      </div>
    `;
  }
};
J.styles = ue`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    .form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 0;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    label {
      font-size: 0.82rem;
      color: var(--secondary-text-color);
    }
    input[type="text"],
    select {
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font: inherit;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.88rem;
      color: var(--primary-text-color);
      cursor: pointer;
    }
  `;
me([
  A({ attribute: !1 })
], J.prototype, "hass", 2);
me([
  A({ attribute: !1 })
], J.prototype, "config", 2);
J = me([
  fe("schedule-studio-card-editor")
], J);
function vt(t) {
  return t.domain === "switch" ? "Plug" : t.supports_color_temp ? "CT" : t.supports_color ? "Color" : t.is_dimmable ? "Dim" : "On/Off";
}
function Le(t, e) {
  return e ? t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || (t.area_name ?? "").toLowerCase().includes(e) || (t.floor_name ?? "").toLowerCase().includes(e) : !0;
}
function $t(t, e, s, i) {
  const a = !t.available, o = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", n = t.has_kelvin_bounds ? `${t.entity_id} · ${t.min_color_temp_kelvin}–${t.max_color_temp_kelvin} K` : t.entity_id;
  return l`
    <button
      type="button"
      class="dp-chip ${e ? "selected" : ""} ${a ? "offline" : ""}"
      ?disabled=${s}
      @click=${() => i(t.entity_id)}
      title=${n}
    >
      <ha-icon icon=${o} style="--mdc-icon-size:16px;"></ha-icon>
      <span>${t.name}</span>
      ${a ? l`<span class="dp-chip-tag offline">${e ? "Included · Offline" : "Offline · Tap to add"}</span>` : l`<span class="dp-chip-tag">${vt(t)}</span>`}
    </button>
  `;
}
function je(t, e, s, i) {
  const a = t.map((n) => n.entity_id);
  if (a.length > 0 && a.every((n) => e.has(n))) {
    const n = new Set(a);
    i(s.filter((c) => !n.has(c)));
  } else {
    const n = [...s];
    for (const c of a)
      e.has(c) || n.push(c);
    i(n);
  }
}
function Ee(t, e, s, i, a, o) {
  const n = t.devices.filter((d) => Le(d, e));
  if (n.length === 0) return u;
  const c = n.every((d) => s.has(d.entity_id));
  return l`
    <div class="dp-area">
      <div class="dp-area-hdr">
        <span>${t.name}</span>
        ${!a && n.length > 1 ? l`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => je(n, s, i, o.onSetEntities)}
              >
                ${c ? "Clear" : "All"}
              </button>
            ` : u}
      </div>
      <div class="dp-grid">
        ${n.map(
    (d) => $t(d, s.has(d.entity_id), a, o.onToggleEntity)
  )}
      </div>
    </div>
  `;
}
function yt(t, e, s, i, a) {
  const o = s.trim().toLowerCase(), n = new Set(e), c = new Set(t.devices.devices.map((r) => r.entity_id)), d = e.filter((r) => !c.has(r));
  return l`
    <div class="ed-card">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${e.length})</span>
        </div>
        ${!i && e.length > 0 ? l`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => a.onSetEntities([])}
              >
                Clear All
              </button>
            ` : u}
      </div>

      <input
        class="ed-input"
        type="search"
        placeholder="Search lights, plugs, rooms…"
        .value=${s}
        @input=${(r) => a.onSearch(r.target.value)}
      />

      ${d.length > 0 ? l`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${d.map(
    (r) => l`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${i}
                      @click=${() => a.onToggleEntity(r)}
                      title="Click to remove from schedule"
                    >
                      <ha-icon icon="mdi:help-circle-outline" style="--mdc-icon-size:16px;"></ha-icon>
                      <span>${r}</span>
                      <span class="dp-chip-tag offline">Included · Hidden/Missing</span>
                    </button>
                  `
  )}
              </div>
            </div>
          ` : u}

      ${t.devices.devices.length === 0 ? l`<div class="ss-empty">No lights or smart plugs discovered.</div>` : t.devices.grouping === "floor" ? t.devices.groups.map((r) => {
    const h = r.areas.flatMap((m) => m.devices).filter((m) => Le(m, o));
    if (h.length === 0) return u;
    const g = h.every((m) => n.has(m.entity_id));
    return l`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${r.name}</span>
                    ${!i && h.length > 1 ? l`
                          <button
                            type="button"
                            class="ss-btn sm"
                            @click=${() => je(h, n, e, a.onSetEntities)}
                          >
                            ${g ? "Clear Floor" : "All Floor"}
                          </button>
                        ` : u}
                  </div>
                  ${r.areas.map(
      (m) => Ee(m, o, n, e, i, a)
    )}
                </div>
              `;
  }) : t.devices.groups.map(
    (r) => Ee(r, o, n, e, i, a)
  )}
    </div>
  `;
}
const de = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], xt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], wt = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function y(t) {
  if (!t) return null;
  const e = t.trim();
  if (!/^\d{1,2}:\d{2}$/.test(e)) return null;
  const [s, i] = e.split(":"), a = Number(s), o = Number(i);
  return a < 0 || a > 23 || o < 0 || o > 59 ? null : a * 60 + o;
}
function Y(t) {
  const e = Math.max(0, Math.min(1439, Math.round(t))), s = String(Math.floor(e / 60)).padStart(2, "0"), i = String(e % 60).padStart(2, "0");
  return `${s}:${i}`;
}
function He(t) {
  return t > 0 && t < 1 ? `${Math.round(t * 60)}s` : `${t} min`;
}
function Ie(t) {
  const e = Math.max(1500, Math.min(9e3, t));
  if (e <= 6500) {
    const o = (e - 1500) / 5e3, n = Math.round(255 - Math.max(0, o - 0.65) * 40), c = Math.round(120 + Math.min(1, o * 1.35) * 125), d = Math.round(35 + Math.pow(o, 1.35) * 220);
    return `${n}, ${c}, ${d}`;
  }
  const s = (e - 6500) / 2500, i = Math.round(241 - s * 70), a = Math.round(245 - s * 35);
  return `${i}, ${a}, 255`;
}
function Fe(t, e) {
  return t.kelvin_range_override && typeof t.kelvin_min == "number" && typeof t.kelvin_max == "number" && t.kelvin_min < t.kelvin_max ? {
    min: Math.max(1e3, Math.min(9900, Math.round(t.kelvin_min))),
    max: Math.max(1100, Math.min(1e4, Math.round(t.kelvin_max))),
    isOverride: !0
  } : e && e.workable_min < e.workable_max ? {
    min: e.workable_min,
    max: e.workable_max,
    isOverride: !1
  } : { min: 2e3, max: 6500, isOverride: !1 };
}
function kt(t, e, s) {
  const i = new Map(s.map((o) => [o.entity_id, o])), a = [];
  for (const o of e) {
    const n = i.get(o);
    !n || !(n.has_kelvin_bounds ?? n.supports_color_temp) || (t < n.min_color_temp_kelvin || t > n.max_color_temp_kelvin) && a.push(n);
  }
  return a;
}
function St(t, e) {
  const s = y(e.morning) ?? 300, i = y(e.afternoon) ?? 720, a = y(e.evening) ?? 960, o = y(e.night) ?? 1260, n = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const c of t) {
    const d = y(c.resolved_start_time ?? c.time) ?? 0;
    let r = "night";
    d >= s && d < i ? r = "morning" : d >= i && d < a ? r = "afternoon" : d >= a && d < o && (r = "evening"), n[r].items.push(c);
  }
  for (const c of Object.values(n))
    c.items.sort(
      (d, r) => (y(d.resolved_start_time ?? d.time) ?? 0) - (y(r.resolved_start_time ?? r.time) ?? 0)
    );
  return [n.morning, n.afternoon, n.evening, n.night].filter(
    (c) => c.items.length > 0
  );
}
function be(t) {
  const [e, s, i] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, i || 1));
}
function At(t) {
  const e = t.getUTCFullYear(), s = String(t.getUTCMonth() + 1).padStart(2, "0"), i = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${s}-${i}`;
}
function te(t) {
  if (!t || t.length < 10) return "";
  const e = be(t);
  return `${e.getUTCDate()} ${wt[e.getUTCMonth()]}`;
}
function Be(t, e) {
  const s = be(t);
  return s.setUTCDate(s.getUTCDate() + e), At(s);
}
function _e(t) {
  return xt[be(t).getUTCDay()];
}
function Ke(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const i = Be(t, s);
    e.set(_e(i), { iso: i, isToday: s === 0 });
  }
  return de.map((s) => {
    const i = e.get(s.key) ?? { iso: t, isToday: !1 };
    return {
      ...s,
      iso: i.iso,
      isToday: i.isToday,
      shortDate: te(i.iso)
    };
  });
}
function Mt(t, e, s) {
  const i = e == null ? void 0 : e[s];
  return i ? { sunrise: i.sunrise, sunset: i.sunset } : { sunrise: t.sunrise, sunset: t.sunset };
}
function le(t, e, s, i, a, o, n, c, d) {
  if (t === "time" || !d)
    return y(c ?? e);
  const r = y(t === "sunrise" ? d.sunrise : d.sunset);
  if (r === null) return y(c ?? e);
  const h = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let g = Math.max(0, Math.min(1439, r + h));
  const m = i ? y(a) : null, b = o ? y(n) : null;
  return m !== null && b !== null && m > b || (m !== null && g < m && (g = m), b !== null && g > b && (g = b)), g;
}
function Pt(t, e, s, i, a) {
  const n = Ke(s).find((p) => p.key === e), c = (n == null ? void 0 : n.iso) ?? s, d = Be(c, -1), r = _e(d), h = a == null ? void 0 : a[c], g = (a == null ? void 0 : a[d]) ?? h, m = /* @__PURE__ */ new Set();
  for (const p of i)
    p.days.includes(e) && (m.add(p.schedule_a_id), m.add(p.schedule_b_id));
  const b = [];
  for (const p of t) {
    if (!p.enabled) continue;
    const f = le(
      p.trigger_type,
      p.time,
      p.sun_offset,
      p.has_earliest,
      p.earliest_time,
      p.has_latest,
      p.latest_time,
      p.resolved_start_time,
      h
    );
    if (f === null) continue;
    const v = p.has_off_time && p.action === "on" ? le(
      p.off_trigger_type,
      p.off_time,
      p.off_sun_offset,
      p.off_has_earliest,
      p.off_earliest_time,
      p.off_has_latest,
      p.off_latest_time,
      p.resolved_off_time,
      h
    ) : null, M = v !== null && v < f, q = v !== null ? le(
      p.trigger_type,
      p.time,
      p.sun_offset,
      p.has_earliest,
      p.earliest_time,
      p.has_latest,
      p.latest_time,
      p.resolved_start_time,
      g
    ) : null, Je = v !== null && q !== null && v < q, w = p.fade_type === "slow" ? Math.max(0, p.fade_duration) : 0, We = p.is_one_off ? p.one_off_date === c : p.days.includes(e), Ve = Je && (p.is_one_off ? p.one_off_date === d : p.days.includes(r)), se = p.is_one_off ? te(p.one_off_date) : "", ie = m.has(p.id);
    if (Ve && v !== null && v > 0) {
      const P = v / 1440 * 100, L = w > 0 ? Math.min(P, w / 1440 * 100) : 0;
      b.push({
        key: `${p.id}_tail`,
        schedule: p,
        leftPct: 0,
        widthPct: P,
        fadeInPct: 0,
        fadeOutPct: L,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: ie,
        oneOffLabel: se,
        timeRangeLabel: `00:00 → ${Y(v)}`
      });
    }
    if (We) {
      const P = f / 1440 * 100;
      if (v !== null) {
        const L = M ? 1440 : Math.max(f + 15, v), C = Math.max(1.2, (L - f) / 1440 * 100), qe = w > 0 ? Math.min(C, w / 1440 * 100) : 0, Ye = !M && w > 0 ? Math.min(C, w / 1440 * 100) : 0;
        b.push({
          key: `${p.id}_head`,
          schedule: p,
          leftPct: P,
          widthPct: Math.min(100 - P, C),
          fadeInPct: qe,
          fadeOutPct: Ye,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: ie,
          oneOffLabel: se,
          timeRangeLabel: `${Y(f)} → ${Y(v)}${M ? " (+1d)" : ""}`
        });
      } else {
        const L = Math.max(20, w), C = Math.min(100 - P, L / 1440 * 100);
        b.push({
          key: `${p.id}_pt`,
          schedule: p,
          leftPct: P,
          widthPct: C,
          fadeInPct: p.action === "on" && w > 0 ? C : 0,
          fadeOutPct: p.action === "off" && w > 0 ? C : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: ie,
          oneOffLabel: se,
          timeRangeLabel: `${Y(f)}${w > 0 ? ` (${He(w)} fade)` : ""}`
        });
      }
    }
  }
  return b.sort((p, f) => p.leftPct - f.leftPct || p.schedule.name.localeCompare(f.schedule.name)), b;
}
function G(t, e) {
  return {
    id: "",
    name: "",
    enabled: !0,
    is_one_off: !1,
    one_off_date: e,
    skip_date: "",
    skip_mode: "",
    trigger_type: "time",
    time: "18:00",
    sun_offset: 0,
    has_earliest: !1,
    earliest_time: "16:00",
    has_latest: !1,
    latest_time: "20:30",
    has_off_time: !1,
    off_trigger_type: "time",
    off_time: "22:30",
    off_sun_offset: 0,
    off_has_earliest: !1,
    off_earliest_time: "",
    off_has_latest: !1,
    off_latest_time: "",
    days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
    action: "on",
    fade_type: "slow",
    fade_duration: 5,
    brightness: 75,
    color_preset: "warm",
    color_temp: t.presets.warm ?? 3e3,
    include_already_on: !0,
    entities: []
  };
}
const Ct = [
  "name",
  "enabled",
  "is_one_off",
  "one_off_date",
  "trigger_type",
  "time",
  "sun_offset",
  "has_earliest",
  "earliest_time",
  "has_latest",
  "latest_time",
  "has_off_time",
  "off_trigger_type",
  "off_time",
  "off_sun_offset",
  "off_has_earliest",
  "off_earliest_time",
  "off_has_latest",
  "off_latest_time",
  "days",
  "action",
  "fade_type",
  "fade_duration",
  "brightness",
  "color_preset",
  "color_temp",
  "include_already_on",
  "entities"
];
function Et(t, e) {
  if (!e) return !0;
  for (const s of Ct)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function Ot(t) {
  const {
    skip_date: e,
    skip_mode: s,
    resolved_start_time: i,
    resolved_off_time: a,
    clamp_warning: o,
    next_run: n,
    next_run_leg: c,
    skip_active: d,
    ...r
  } = t;
  return { ...r, name: t.name.trim() || "Untitled Schedule" };
}
function Dt(t) {
  const e = t.resolved_start_time ?? t.time, s = t.resolved_off_time ?? t.off_time;
  return t.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : t.has_off_time && t.action === "on" && s ? `Skipping will suppress the next Start (${e}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${e}.`;
}
const Tt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Oe(t, e) {
  const s = t.prefix === "off", i = t.allowSun || t.triggerType !== "time", a = (d, r, h) => e({ [s ? r : d]: h }), o = t.hasEarliest ? y(t.earliestTime) : null, n = t.hasLatest ? y(t.latestTime) : null, c = o !== null && n !== null && o > n;
  return l`
    ${i ? l`
          <div class="ss-chip-row">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([d, r, h]) => l`
                <button
                  type="button"
                  class="ss-chip ${t.triggerType === d ? "active amber" : ""}"
                  ?disabled=${t.readonly}
                  @click=${() => a("trigger_type", "off_trigger_type", d)}
                >
                  <ha-icon icon=${h}></ha-icon>
                  <span>${r}</span>
                </button>
              `
  )}
          </div>
        ` : u}

    ${t.triggerType === "time" ? l`
          <div class="ed-field">
            <label>${s ? "Auto-Off Time" : "Start Time"}</label>
            <input
              class="ed-input"
              type="time"
              .value=${t.time}
              ?disabled=${t.readonly}
              @change=${(d) => a("time", "off_time", d.target.value)}
            />
          </div>
        ` : l`
          <div class="ed-field">
            <div class="ed-inline">
              <label>Offset from ${t.triggerType}</label>
              <strong>${t.sunOffset > 0 ? `+${t.sunOffset}` : t.sunOffset} min</strong>
            </div>
            <input
              class="ss-range"
              type="range"
              min="-180"
              max="180"
              step="5"
              .value=${String(t.sunOffset)}
              ?disabled=${t.readonly}
              @input=${(d) => a("sun_offset", "off_sun_offset", Number(d.target.value))}
            />
          </div>

          <div class="ed-two-col">
            <div class="ed-field">
              <label class="ed-inline">
                <span>Not Before</span>
                <input
                  type="checkbox"
                  .checked=${t.hasEarliest}
                  ?disabled=${t.readonly}
                  @change=${(d) => {
    const r = d.target.checked;
    t.prefix === "start" ? e({
      has_earliest: r,
      ...r ? { earliest_time: t.earliestTime || "16:00" } : {}
    }) : e({
      off_has_earliest: r,
      ...r ? { off_earliest_time: t.earliestTime || "16:00" } : {}
    });
  }}
                />
              </label>
              ${t.hasEarliest ? l`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${t.earliestTime || "16:00"}
                      ?disabled=${t.readonly}
                      @change=${(d) => a(
    "earliest_time",
    "off_earliest_time",
    d.target.value || "16:00"
  )}
                    />
                  ` : u}
            </div>

            <div class="ed-field">
              <label class="ed-inline">
                <span>Not After</span>
                <input
                  type="checkbox"
                  .checked=${t.hasLatest}
                  ?disabled=${t.readonly}
                  @change=${(d) => {
    const r = d.target.checked;
    t.prefix === "start" ? e({
      has_latest: r,
      ...r ? { latest_time: t.latestTime || "20:30" } : {}
    }) : e({
      off_has_latest: r,
      ...r ? { off_latest_time: t.latestTime || "20:30" } : {}
    });
  }}
                />
              </label>
              ${t.hasLatest ? l`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${t.latestTime || "20:30"}
                      ?disabled=${t.readonly}
                      @change=${(d) => a(
    "latest_time",
    "off_latest_time",
    d.target.value || "20:30"
  )}
                    />
                  ` : u}
            </div>
          </div>

          ${c ? l`
                <div class="ss-banner amber">
                  <div class="ss-banner-main">
                    <ha-icon icon="mdi:alert-outline"></ha-icon>
                    <span>Not Before is later than Not After — both clamps will be ignored until fixed.</span>
                  </div>
                </div>
              ` : u}
        `}
  `;
}
function Nt(t, e, s, i, a) {
  const o = !t.permissions.can_edit, n = Et(e, s), c = !!(s && e.id), d = (r) => {
    const h = de.map((g) => g.key).filter(
      (g) => g === r ? !e.days.includes(r) : e.days.includes(g)
    );
    a.onPatchDraft({ days: h });
  };
  return l`
    ${o ? l`
          <div class="ss-banner amber" style="margin-bottom:12px;">
            <div class="ss-banner-main">
              <ha-icon icon="mdi:lock-outline"></ha-icon>
              <span>Your household role only permits viewing, toggling, and skipping schedules.</span>
            </div>
          </div>
        ` : u}

    <div class="ed-grid">
      <div class="ed-col">
        <!-- Card 1: Basics -->
        <div class="ed-card">
          <div class="ed-card-title">
            <ha-icon icon="mdi:tune"></ha-icon>
            <span>Basics</span>
          </div>

          <div class="ed-field">
            <label for="ss-name">Schedule Name</label>
            <input
              id="ss-name"
              class="ed-input"
              type="text"
              placeholder="e.g. Evening On — Living Room"
              .value=${e.name}
              ?disabled=${o}
              @input=${(r) => a.onPatchDraft({ name: r.target.value })}
            />
          </div>

          <div class="ed-inline">
            <div class="ss-chip-row">
              <button
                type="button"
                class="ss-chip ${e.action === "on" ? "active green" : ""}"
                ?disabled=${o}
                @click=${() => a.onPatchDraft({ action: "on" })}
              >
                <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
                <span>Turn On</span>
              </button>
              <button
                type="button"
                class="ss-chip ${e.action === "off" ? "active amber" : ""}"
                ?disabled=${o}
                @click=${() => a.onPatchDraft({ action: "off", has_off_time: !1 })}
              >
                <ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>
                <span>Turn Off</span>
              </button>
            </div>
            <label class="ed-inline" style="gap:6px; font-size:0.84rem; cursor:pointer;">
              <input
                type="checkbox"
                .checked=${e.enabled}
                ?disabled=${o}
                @change=${(r) => a.onPatchDraft({ enabled: r.target.checked })}
              />
              <span>Enabled</span>
            </label>
          </div>

          ${c && !o ? l`
                <div class="ss-chip-row" style="padding-top:4px; border-top:1px solid var(--divider-color);">
                  <button
                    type="button"
                    class="ss-btn sm"
                    ?disabled=${n}
                    title=${n ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => a.onPreview(e.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${e.has_off_time && e.action === "on" ? l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${n}
                          title=${n ? "Save changes to preview" : "Run Auto-Off leg now"}
                          @click=${() => a.onPreview(e.id, "off")}
                        >
                          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                          <span>Preview Off</span>
                        </button>
                      ` : u}
                  <button
                    type="button"
                    class="ss-btn sm"
                    @click=${() => a.onDuplicate(e.id)}
                  >
                    <ha-icon icon="mdi:content-copy"></ha-icon>
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    class="ss-btn danger sm"
                    @click=${() => a.onDelete(e.id)}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon>
                    <span>Delete</span>
                  </button>
                </div>
                ${n ? l`<div class="sc-meta">Save changes before previewing.</div>` : u}
              ` : u}
        </div>

        <!-- Card 2: Timing & Repeat -->
        <div class="ed-card">
          <div class="ed-card-title">
            <ha-icon icon="mdi:clock-time-four-outline"></ha-icon>
            <span>Timing &amp; Repeat</span>
          </div>

          <div class="ss-chip-row">
            <button
              type="button"
              class="ss-chip ${e.is_one_off ? "" : "active"}"
              ?disabled=${o}
              @click=${() => a.onPatchDraft({ is_one_off: !1 })}
            >
              <ha-icon icon="mdi:repeat"></ha-icon>
              <span>Recurring</span>
            </button>
            <button
              type="button"
              class="ss-chip ${e.is_one_off ? "active amber" : ""}"
              ?disabled=${o}
              @click=${() => a.onPatchDraft({
    is_one_off: !0,
    one_off_date: e.one_off_date || t.sun_times.date
  })}
            >
              <ha-icon icon="mdi:calendar-today"></ha-icon>
              <span>One-Off</span>
            </button>
          </div>

          ${e.is_one_off ? l`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${e.one_off_date || t.sun_times.date}
                    ?disabled=${o}
                    @change=${(r) => a.onPatchDraft({
    one_off_date: r.target.value || t.sun_times.date
  })}
                  />
                </div>
              ` : l`
                <div class="ed-field">
                  <label>Days</label>
                  <div class="ed-days">
                    ${de.map(
    (r) => l`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(r.key) ? "active" : ""}"
                          ?disabled=${o}
                          aria-label=${r.label}
                          @click=${() => d(r.key)}
                        >
                          ${r.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${Oe(
    {
      prefix: "start",
      triggerType: e.trigger_type,
      time: e.time,
      sunOffset: e.sun_offset,
      hasEarliest: e.has_earliest,
      earliestTime: e.earliest_time,
      hasLatest: e.has_latest,
      latestTime: e.latest_time,
      allowSun: t.settings.enable_sun_triggers,
      readonly: o
    },
    a.onPatchDraft
  )}

          ${e.action === "on" ? l`
                <div style="padding-top:8px; border-top:1px solid var(--divider-color);">
                  <label class="ed-inline" style="cursor:pointer;">
                    <span class="ed-row-label" style="font-weight:600; color:var(--primary-text-color);">
                      Paired Auto-Off
                    </span>
                    <input
                      type="checkbox"
                      .checked=${e.has_off_time}
                      ?disabled=${o}
                      @change=${(r) => a.onPatchDraft({
    has_off_time: r.target.checked,
    off_time: e.off_time || "22:30"
  })}
                    />
                  </label>
                  ${e.has_off_time ? l`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${Oe(
    {
      prefix: "off",
      triggerType: e.off_trigger_type,
      time: e.off_time,
      sunOffset: e.off_sun_offset,
      hasEarliest: e.off_has_earliest,
      earliestTime: e.off_earliest_time,
      hasLatest: e.off_has_latest,
      latestTime: e.off_latest_time,
      allowSun: t.settings.enable_sun_triggers,
      readonly: o
    },
    a.onPatchDraft
  )}
                        </div>
                      ` : u}
                </div>
              ` : u}
        </div>

        <!-- Card 3: Lighting & Fade -->
        <div class="ed-card">
          <div class="ed-card-title">
            <ha-icon icon="mdi:brightness-6"></ha-icon>
            <span>Lighting &amp; Fade</span>
          </div>

          <div class="ss-chip-row">
            <button
              type="button"
              class="ss-chip ${e.fade_type === "fast" ? "active" : ""}"
              ?disabled=${o}
              @click=${() => a.onPatchDraft({ fade_type: "fast", fade_duration: 0 })}
            >
              <ha-icon icon="mdi:flash-outline"></ha-icon>
              <span>Instant</span>
            </button>
            <button
              type="button"
              class="ss-chip ${e.fade_type === "slow" ? "active amber" : ""}"
              ?disabled=${o}
              @click=${() => a.onPatchDraft({
    fade_type: "slow",
    fade_duration: e.fade_duration >= 0.25 ? e.fade_duration : 5
  })}
            >
              <ha-icon icon="mdi:chart-bell-curve-cumulative"></ha-icon>
              <span>Smooth Fade</span>
            </button>
          </div>

          ${e.fade_type === "slow" ? l`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>Fade Duration</label>
                    <strong>${He(e.fade_duration)}</strong>
                  </div>
                  <div class="ss-chip-row">
                    ${[
    [0.25, "15s"],
    [0.5, "30s"],
    [5, "5m"],
    [15, "15m"],
    [60, "60m"]
  ].map(
    ([r, h]) => l`
                        <button
                          type="button"
                          class="ss-chip ${e.fade_duration === r ? "active amber" : ""}"
                          ?disabled=${o}
                          @click=${() => a.onPatchDraft({ fade_duration: r })}
                        >
                          <span>${h}</span>
                        </button>
                      `
  )}
                  </div>
                  <input
                    class="ss-range"
                    type="range"
                    min="1"
                    max="60"
                    step="1"
                    .value=${String(Math.max(1, Math.round(e.fade_duration)))}
                    ?disabled=${o}
                    @input=${(r) => a.onPatchDraft({ fade_duration: Number(r.target.value) })}
                  />
                </div>
              ` : u}

          ${e.action === "on" ? l`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong>${e.brightness}%</strong>
                  </div>
                  <input
                    class="ss-range"
                    type="range"
                    min="1"
                    max="100"
                    step="1"
                    .value=${String(e.brightness)}
                    ?disabled=${o}
                    @input=${(r) => a.onPatchDraft({ brightness: Number(r.target.value) })}
                  />
                </div>

                ${(() => {
    const r = Fe(
      t.settings,
      t.devices.kelvin_range
    ), h = Math.min(r.min, e.color_temp), g = Math.max(r.max, e.color_temp), m = kt(
      e.color_temp,
      e.entities,
      t.devices.devices
    );
    return l`
                    <div class="ed-field">
                      <div class="ed-inline">
                        <label>
                          Colour Temperature
                          <span class="sc-meta">
                            (${r.min}–${r.max} K · ${r.isOverride ? "Override" : "Auto"})
                          </span>
                        </label>
                        <strong>${e.color_temp} K</strong>
                      </div>
                      <div class="ss-chip-row">
                        ${Tt.map((b) => {
      const p = t.settings.presets[b.key], f = e.color_preset === b.key && e.color_temp === p;
      return l`
                            <button
                              type="button"
                              class="ss-chip ${f ? "active amber" : ""}"
                              ?disabled=${o}
                              @click=${() => a.onPatchDraft({ color_preset: b.key, color_temp: p })}
                            >
                              <span>${b.label}</span>
                            </button>
                          `;
    })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(h)}
                        max=${String(g)}
                        step="50"
                        .value=${String(e.color_temp)}
                        ?disabled=${o}
                        @input=${(b) => a.onPatchDraft({
      color_preset: "custom",
      color_temp: Number(b.target.value)
    })}
                      />
                      ${m.length > 0 ? l`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${m.map(
      (b) => `${b.name} (${b.min_color_temp_kelvin}–${b.max_color_temp_kelvin} K)`
    ).join(", ")}
                            </div>
                          ` : u}
                    </div>
                  `;
  })()}

                <label class="ed-inline" style="cursor:pointer;">
                  <span class="ed-row-label">Include already-on lights (glide smoothly)</span>
                  <input
                    type="checkbox"
                    .checked=${e.include_already_on}
                    ?disabled=${o}
                    @change=${(r) => a.onPatchDraft({ include_already_on: r.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Floor/Area Device Picker -->
      <div class="ed-col">
        ${yt(t, e.entities, i, o, {
    onSearch: a.onDeviceSearch,
    onToggleEntity: (r) => {
      const h = e.entities.includes(r);
      a.onPatchDraft({
        entities: h ? e.entities.filter((g) => g !== r) : [...e.entities, r]
      });
    },
    onSetEntities: (r) => a.onPatchDraft({ entities: r })
  })}
      </div>
    </div>

    <div class="ed-actions">
      <button type="button" class="ss-btn" @click=${a.onCancel}>Cancel</button>
      ${o ? u : l`
            <button type="button" class="ss-btn primary" @click=${a.onSave}>
              <ha-icon icon="mdi:content-save-outline"></ha-icon>
              <span>${c ? "Save Changes" : "Create Schedule"}</span>
            </button>
          `}
    </div>
  `;
}
function Rt(t) {
  const e = t.resolved_start_time ?? t.time;
  let s = e;
  if (t.trigger_type === "sunrise" || t.trigger_type === "sunset") {
    const i = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", a = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${i}${a} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function Ut(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${te(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function zt(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), i = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${i}`;
}
function Lt(t, e, s) {
  const i = St(t.schedules, t.settings.buckets), a = t.schedules.filter((o) => o.enabled).length;
  return l`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${a} active · ${t.schedules.length} total
        ${t.next_run ? l` · Next: <strong>${t.next_run.schedule_name}</strong>` : u}
      </div>
      ${t.permissions.can_edit ? l`
            <button class="ss-btn primary" @click=${s.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          ` : u}
    </div>

    ${i.length === 0 ? l`
          <div class="ss-empty">
            No schedules yet.
            ${t.permissions.can_edit ? l`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : u}
          </div>
        ` : i.map(
    (o) => l`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr">
                <ha-icon icon=${o.icon}></ha-icon>
                <span>${o.label}</span>
              </div>
              <div class="sc-list">
                ${o.items.map((n) => {
      const c = n.action === "off" ? "144, 164, 174" : Ie(n.color_temp || 3e3), d = n.enabled ? `background: rgba(${c}, 0.24); border-color: rgba(${c}, 0.65);` : "", r = n.action === "off" ? "mdi:lightbulb-off-outline" : n.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", h = n.enabled && !n.is_one_off;
      return l`
                    <div class="sc-row ${n.enabled ? "" : "disabled"}">
                      <button
                        class="sc-icon-btn"
                        style=${d}
                        title=${n.enabled ? "Disable schedule" : "Enable schedule"}
                        aria-label=${`${n.enabled ? "Disable" : "Enable"} ${n.name}`}
                        @click=${(g) => {
        g.stopPropagation(), s.onToggleEnabled(n);
      }}
                      >
                        <ha-icon icon=${r}></ha-icon>
                      </button>

                      <button class="sc-row-body" @click=${() => s.onEditSchedule(n)}>
                        <div class="sc-row-name">${n.name}</div>
                        <div class="sc-row-sub">
                          <span>${Rt(n)}</span>
                          <span>· ${Ut(n)}</span>
                          <span>· ${n.entities.length} device${n.entities.length === 1 ? "" : "s"}</span>
                          ${n.skip_active ? l`<span class="sc-pill amber">Skipped ${te(n.skip_date)}</span>` : u}
                          ${n.clamp_warning ? l`<span class="sc-pill amber">Clamp warning</span>` : u}
                        </div>
                      </button>

                      ${h ? l`
                            <button
                              class="sc-skip-btn ${n.skip_active ? "active" : ""}"
                              title=${n.skip_active ? "Clear skip" : "Skip next run"}
                              aria-label=${`${n.skip_active ? "Clear skip for" : "Skip next run of"} ${n.name}`}
                              @click=${() => n.skip_active ? s.onClearSkip(n) : s.onRequestSkip(n)}
                            >
                              <ha-icon
                                icon=${n.skip_active ? "mdi:calendar-check" : "mdi:skip-next-circle-outline"}
                              ></ha-icon>
                              <span>${n.skip_active ? "Undo" : "Skip"}</span>
                            </button>
                          ` : u}
                    </div>
                  `;
    })}
              </div>
            </div>
          `
  )}

    ${t.deleted_schedules.length > 0 ? l`
          <div class="sc-drawer">
            <button
              class="sc-drawer-hdr"
              aria-expanded=${e.deletedOpen}
              @click=${s.onToggleDeletedDrawer}
            >
              <span>Deleted Automations (${t.deleted_schedules.length})</span>
              <ha-icon icon=${e.deletedOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
            ${e.deletedOpen ? l`
                  <div class="sc-drawer-body">
                    ${t.permissions.can_admin_actions ? l`
                          <div style="display:flex; justify-content:flex-end;">
                            <button
                              class="ss-btn danger sm"
                              @click=${() => s.onPurgeDeleted()}
                            >
                              <ha-icon icon="mdi:delete-sweep"></ha-icon>
                              <span>Purge All</span>
                            </button>
                          </div>
                        ` : u}
                    ${t.deleted_schedules.map(
    (o) => l`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${o.name}</strong>
                            <div class="sc-meta">${o.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${t.permissions.can_edit ? l`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => s.onRestoreDeleted(o.id)}
                                  >
                                    Restore
                                  </button>
                                ` : u}
                            ${t.permissions.can_admin_actions ? l`
                                  <button
                                    class="ss-btn danger sm"
                                    @click=${() => s.onPurgeDeleted(o.id)}
                                  >
                                    Purge
                                  </button>
                                ` : u}
                          </div>
                        </div>
                      `
  )}
                  </div>
                ` : u}
          </div>
        ` : u}

    <div class="sc-drawer">
      <button class="sc-drawer-hdr" aria-expanded=${e.logOpen} @click=${s.onToggleLogDrawer}>
        <span>Recent Run Log (${t.run_log.length})</span>
        <ha-icon icon=${e.logOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
      </button>
      ${e.logOpen ? l`
            <div class="sc-drawer-body">
              ${t.run_log.length === 0 ? l`<div class="sc-meta">No runs logged yet.</div>` : t.run_log.slice(0, 20).map(
    (o) => l`
                      <div class="sc-drawer-row">
                        <div>
                          <strong>${o.schedule_name}</strong>
                          <span class="sc-meta"> · ${o.leg}/${o.action}</span>
                          ${o.shadow ? l`<span class="sc-pill amber">Shadow</span>` : u}
                          ${o.skipped ? l`<span class="sc-pill">Skipped</span>` : u}
                        </div>
                        <span class="sc-meta">${zt(o.timestamp)}</span>
                      </div>
                    `
  )}
            </div>
          ` : u}
    </div>
  `;
}
const jt = [
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" }
], Ht = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function It(t) {
  return t.color_temp_kelvin ? ` · ${t.color_temp_kelvin} K` : t.white ? " · White" : t.rgbww_color || t.rgbw_color || t.rgb_color || t.xy_color || t.hs_color ? " · Color" : "";
}
function Ft(t, e, s) {
  const i = !t.permissions.can_admin_actions, a = Object.entries(t.rescue_lamps), o = (n) => {
    var r;
    const c = n.target, d = (r = c.files) == null ? void 0 : r[0];
    c.value = "", d && d.text().then((h) => {
      const g = JSON.parse(h);
      if (!g || typeof g != "object" || !Array.isArray(g.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(g);
    }).catch(() => s.onError("Could not parse JSON backup file."));
  };
  return l`
    <div class="st-grid">
      ${i ? l`
            <div class="ss-banner amber">
              <div class="ss-banner-main">
                <ha-icon icon="mdi:shield-lock-outline"></ha-icon>
                <span>Global settings, rescue clearing, and JSON backup/restore are Admin-only.</span>
              </div>
            </div>
          ` : u}

      <!-- Time-of-Day Buckets -->
      <div class="ed-card">
        <div class="ed-card-title">
          <ha-icon icon="mdi:weather-sunset"></ha-icon>
          <span>Time-of-Day Buckets</span>
        </div>
        <div class="ed-two-col">
          ${jt.map(
    (n) => l`
              <div class="ed-field">
                <label>${n.label}</label>
                <input
                  class="ed-input"
                  type="time"
                  .value=${e.buckets[n.key]}
                  ?disabled=${i}
                  @change=${(c) => s.onPatchBucket(n.key, c.target.value)}
                />
              </div>
            `
  )}
        </div>
      </div>

      <!-- 4 Rainbow Kelvin Preset Sliders & Dynamic Range -->
      ${(() => {
    const n = t.devices.kelvin_range, c = Fe(e, n), d = !!e.kelvin_range_override, r = (n == null ? void 0 : n.full_min) ?? 2e3, h = (n == null ? void 0 : n.full_max) ?? 6500, g = (n == null ? void 0 : n.workable_min) ?? 2e3, m = (n == null ? void 0 : n.workable_max) ?? 6500, b = r < g || h > m;
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>Colour Temperature Range &amp; Presets</span>
            </div>

            <div class="sc-meta">
              ${n != null && n.detected ? n.has_disjoint_ranges ? l`Detected across ${n.light_count} light${n.light_count === 1 ? "" : "s"}:
                      installed lights have non-overlapping Kelvin bounds, so the full
                      <strong>${r}–${h} K</strong> span is shown and each bulb clamps
                      safely to its own limits.` : l`Detected across ${n.light_count} light${n.light_count === 1 ? "" : "s"}:
                      workable range <strong>${g}–${m} K</strong> (supported
                      natively by all)${b ? l` · full hardware span <strong>${r}–${h} K</strong>` : u}.` : l`No tunable-white lights detected yet — using default
                    <strong>2000–6500 K</strong>.`}
            </div>

            <label class="ed-inline" style="cursor:pointer;">
              <span class="ed-row-label">Override Kelvin range</span>
              <input
                type="checkbox"
                .checked=${d}
                ?disabled=${i}
                @change=${(p) => {
      const f = p.target.checked;
      s.onPatchSettings({
        kelvin_range_override: f,
        ...f ? {
          kelvin_min: e.kelvin_min ?? r,
          kelvin_max: e.kelvin_max ?? h
        } : {}
      });
    }}
              />
            </label>

            ${d ? l`
                  <div class="ed-two-col">
                    <div class="ed-field">
                      <label>Min Kelvin (K)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1000"
                        max="9900"
                        step="1"
                        .value=${String(e.kelvin_min ?? r)}
                        ?disabled=${i}
                        @change=${(p) => s.onPatchSettings({
      kelvin_min: Number(p.target.value)
    })}
                      />
                    </div>
                    <div class="ed-field">
                      <label>Max Kelvin (K)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1100"
                        max="10000"
                        step="1"
                        .value=${String(e.kelvin_max ?? h)}
                        ?disabled=${i}
                        @change=${(p) => s.onPatchSettings({
      kelvin_max: Number(p.target.value)
    })}
                      />
                    </div>
                  </div>
                  <div class="sc-meta">
                    Overriding unlocks wider ranges (e.g. LIFX 1500–9000 K). Any bulb on a schedule
                    with a narrower native range is automatically clamped to its closest supported
                    Kelvin at runtime.
                  </div>
                ` : u}

            ${Ht.map((p) => {
      const f = e.presets[p.key], v = Math.min(c.min, f), M = Math.max(c.max, f);
      return l`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>${p.label}</label>
                    <strong>${f} K</strong>
                  </div>
                  <input
                    class="ss-kelvin-slider"
                    type="range"
                    min=${String(v)}
                    max=${String(M)}
                    step="50"
                    .value=${String(f)}
                    ?disabled=${i}
                    @input=${(q) => s.onPatchPreset(p.key, Number(q.target.value))}
                  />
                </div>
              `;
    })}
          </div>
        `;
  })()}

      <!-- Lighting, Fade & Discovery Defaults -->
      <div class="ed-card">
        <div class="ed-card-title">
          <ha-icon icon="mdi:cog-outline"></ha-icon>
          <span>Lighting, Fade &amp; Discovery Defaults</span>
        </div>

        <div class="ed-two-col">
          <div class="ed-field">
            <label>Default Transition (s)</label>
            <input
              class="ed-input"
              type="number"
              min="0"
              max="60"
              .value=${String(e.default_transition)}
              ?disabled=${i}
              @change=${(n) => s.onPatchSettings({
    default_transition: Number(n.target.value)
  })}
            />
          </div>
          <div class="ed-field">
            <label>Fade Step Interval (s)</label>
            <input
              class="ed-input"
              type="number"
              min="1"
              max="60"
              .value=${String(e.fade_step_seconds)}
              ?disabled=${i}
              @change=${(n) => s.onPatchSettings({
    fade_step_seconds: Number(n.target.value)
  })}
            />
          </div>
          <div class="ed-field">
            <label>Override Tolerance (%)</label>
            <input
              class="ed-input"
              type="number"
              min="1"
              max="100"
              .value=${String(e.fade_override_tolerance_pct)}
              ?disabled=${i}
              @change=${(n) => s.onPatchSettings({
    fade_override_tolerance_pct: Number(n.target.value)
  })}
            />
          </div>
          <div class="ed-field">
            <label>Rescue Off-Dwell (s)</label>
            <input
              class="ed-input"
              type="number"
              min="0"
              max="60"
              .value=${String(e.rescue_off_dwell_seconds)}
              ?disabled=${i}
              @change=${(n) => s.onPatchSettings({
    rescue_off_dwell_seconds: Number(n.target.value)
  })}
            />
          </div>
        </div>

        <label class="ed-inline" style="cursor:pointer;">
          <span class="ed-row-label">Enable Sunrise / Sunset triggers in Editor</span>
          <input
            type="checkbox"
            .checked=${e.enable_sun_triggers}
            ?disabled=${i}
            @change=${(n) => s.onPatchSettings({ enable_sun_triggers: n.target.checked })}
          />
        </label>
        <label class="ed-inline" style="cursor:pointer;">
          <span class="ed-row-label">Include all switches (not only outlet smart plugs)</span>
          <input
            type="checkbox"
            .checked=${e.include_all_switches}
            ?disabled=${i}
            @change=${(n) => s.onPatchSettings({ include_all_switches: n.target.checked })}
          />
        </label>
        <label class="ed-inline" style="cursor:pointer;">
          <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
          <input
            type="checkbox"
            .checked=${e.fade_rescue_enabled}
            ?disabled=${i}
            @change=${(n) => s.onPatchSettings({ fade_rescue_enabled: n.target.checked })}
          />
        </label>

        ${i ? u : l`
              <div style="display:flex; justify-content:flex-end;">
                <button type="button" class="ss-btn primary" @click=${s.onSaveSettings}>
                  <ha-icon icon="mdi:content-save-outline"></ha-icon>
                  <span>Save Settings</span>
                </button>
              </div>
            `}
      </div>

      <!-- Hidden Devices Opt-Out -->
      ${(() => {
    const n = new Set(t.devices.hidden_devices.map((r) => r.entity_id)), c = t.settings.hidden_entities.filter(
      (r) => !n.has(r)
    ), d = t.devices.hidden_devices.length + c.length;
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:eye-off-outline"></ha-icon>
              <span>Hidden Devices (${d})</span>
            </div>

            ${!i && t.devices.devices.length > 0 ? l`
                  <div class="ed-field">
                    <label>Hide a device from the Device Picker</label>
                    <select
                      class="ed-select"
                      @change=${(r) => {
      const h = r.target;
      h.value && (s.onHideEntity(h.value), h.value = "");
    }}
                    >
                      <option value="">Select a device to hide…</option>
                      ${t.devices.devices.map(
      (r) => l`<option value=${r.entity_id}>${r.name} (${r.entity_id})</option>`
    )}
                    </select>
                  </div>
                ` : u}

            ${d === 0 ? l`<div class="sc-meta">No hidden devices.</div>` : l`
                  <div class="dp-grid">
                    ${t.devices.hidden_devices.map(
      (r) => l`
                        <button
                          type="button"
                          class="dp-chip"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(r.entity_id)}
                          title="Click to restore to Device Picker"
                        >
                          <span>${r.name}</span>
                          <span class="dp-chip-tag">Unhide</span>
                        </button>
                      `
    )}
                    ${c.map(
      (r) => l`
                        <button
                          type="button"
                          class="dp-chip offline"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(r)}
                          title="Click to remove from hidden list"
                        >
                          <span>${r}</span>
                          <span class="dp-chip-tag">Unhide</span>
                        </button>
                      `
    )}
                  </div>
                `}
          </div>
        `;
  })()}

      <!-- Fade-Out Brightness Rescue -->
      <div class="ed-card">
        <div class="ed-inline">
          <div class="ed-card-title">
            <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
            <span>Fade-Out Rescue Lamps (${a.length})</span>
          </div>
          ${!i && a.length > 0 ? l`
                <button type="button" class="ss-btn danger sm" @click=${() => s.onClearRescue()}>
                  Clear All
                </button>
              ` : u}
        </div>
        ${a.length === 0 ? l`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>` : a.map(
    ([n, c]) => l`
                <div class="sc-drawer-row">
                  <div>
                    <strong>${n}</strong>
                    <span class="sc-meta">
                      · ${c.brightness_pct}%${It(c)}
                    </span>
                  </div>
                  ${i ? u : l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => s.onClearRescue(n)}
                        >
                          Clear
                        </button>
                      `}
                </div>
              `
  )}
      </div>

      <!-- Admin JSON Backup & Restore -->
      ${i ? u : l`
            <div class="ed-card">
              <div class="ed-card-title">
                <ha-icon icon="mdi:database-export-outline"></ha-icon>
                <span>Backup &amp; Portability</span>
              </div>
              <div class="ss-chip-row">
                <button type="button" class="ss-btn primary" @click=${s.onExportJson}>
                  <ha-icon icon="mdi:download"></ha-icon>
                  <span>Export JSON</span>
                </button>
                <label class="ss-btn" style="cursor:pointer;">
                  <ha-icon icon="mdi:upload"></ha-icon>
                  <span>Import JSON</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    style="display:none;"
                    @change=${o}
                  />
                </label>
              </div>
            </div>
          `}
    </div>
  `;
}
const Bt = ue`
  :host {
    display: block;
    color: var(--primary-text-color);
    font-family: var(--paper-font-body1_-_font-family, inherit);
    box-sizing: border-box;
    --ss-pad: 16px;
    --ss-gap: 12px;
    --ss-radius: 12px;
    --ss-amber-rgb: var(--rgb-amber-color, 255, 152, 0);
    --ss-primary-rgb: var(--rgb-primary-color, 3, 169, 244);
    --ss-green-rgb: var(--rgb-green-color, 76, 175, 80);
    --ss-red-rgb: var(--rgb-red-color, 244, 67, 54);
    --ss-blue-rgb: var(--rgb-blue-color, 33, 150, 243);
  }
  :host([compact]) {
    --ss-pad: 10px;
    --ss-gap: 8px;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  ha-card {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    overflow: hidden;
  }

  /* Header & Tabs */
  .ss-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: var(--ss-pad) var(--ss-pad) 10px;
  }
  .ss-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 1.15rem;
    font-weight: 600;
    min-width: 0;
  }
  .ss-title span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ss-tabs {
    display: flex;
    gap: 4px;
    padding: 0 var(--ss-pad) 10px;
    border-bottom: 1px solid var(--divider-color);
    overflow-x: auto;
  }
  .ss-tab {
    flex: 1 1 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 10px;
    border: 1px solid transparent;
    border-radius: 10px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.86rem;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
  }
  .ss-tab ha-icon {
    --mdc-icon-size: 18px;
  }
  .ss-tab.active {
    background: rgba(var(--ss-primary-rgb), 0.2);
    border-color: rgba(var(--ss-primary-rgb), 0.58);
    color: var(--primary-text-color);
  }

  /* Banners & Toast */
  .ss-banners {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 8px var(--ss-pad) 0;
  }
  .ss-banner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 10px;
    font-size: 0.85rem;
    line-height: 1.35;
  }
  .ss-banner-main {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    min-width: 0;
    flex: 1;
  }
  .ss-banner ha-icon {
    --mdc-icon-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .ss-banner.amber {
    background: rgba(var(--ss-amber-rgb), 0.2);
    border: 1px solid rgba(var(--ss-amber-rgb), 0.58);
  }
  .ss-banner.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-banner.blue {
    background: rgba(var(--ss-blue-rgb), 0.2);
    border: 1px solid rgba(var(--ss-blue-rgb), 0.58);
  }
  .ss-banner.blue ha-icon {
    color: rgb(var(--ss-blue-rgb));
  }
  .ss-banner.error {
    background: rgba(var(--ss-red-rgb), 0.2);
    border: 1px solid rgba(var(--ss-red-rgb), 0.58);
  }
  .ss-banner.error ha-icon {
    color: rgb(var(--ss-red-rgb));
  }
  .ss-conflict-list {
    margin: 6px 0 0;
    padding-left: 16px;
    font-size: 0.8rem;
  }

  .ss-body {
    padding: var(--ss-pad);
  }

  /* Shared Buttons & Chips */
  .ss-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 7px 13px;
    border-radius: 10px;
    border: 1px solid var(--divider-color);
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
  }
  .ss-btn ha-icon {
    --mdc-icon-size: 17px;
  }
  .ss-btn.primary {
    background: rgba(var(--ss-primary-rgb), 0.2);
    border-color: rgba(var(--ss-primary-rgb), 0.58);
  }
  .ss-btn.primary ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-btn.danger {
    background: rgba(var(--ss-red-rgb), 0.16);
    border-color: rgba(var(--ss-red-rgb), 0.52);
  }
  .ss-btn.danger ha-icon {
    color: rgb(var(--ss-red-rgb));
  }
  .ss-btn.amber {
    background: rgba(var(--ss-amber-rgb), 0.2);
    border-color: rgba(var(--ss-amber-rgb), 0.58);
  }
  .ss-btn.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-btn.sm {
    padding: 5px 10px;
    font-size: 0.78rem;
  }
  .ss-btn:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  .ss-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .ss-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: 10px;
    border: 1px solid var(--divider-color);
    background: var(--secondary-background-color);
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.83rem;
    font-weight: 500;
    cursor: pointer;
  }
  .ss-chip ha-icon {
    --mdc-icon-size: 16px;
  }
  .ss-chip.active {
    background: rgba(var(--ss-primary-rgb), 0.2);
    border-color: rgba(var(--ss-primary-rgb), 0.58);
    color: var(--primary-text-color);
  }
  .ss-chip.active ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-chip.active.amber {
    background: rgba(var(--ss-amber-rgb), 0.2);
    border-color: rgba(var(--ss-amber-rgb), 0.58);
  }
  .ss-chip.active.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-chip.active.green {
    background: rgba(var(--ss-green-rgb), 0.2);
    border-color: rgba(var(--ss-green-rgb), 0.58);
  }
  .ss-chip.active.green ha-icon {
    color: rgb(var(--ss-green-rgb));
  }
  .ss-chip:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Schedules Tab */
  .sc-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 12px;
  }
  .sc-meta {
    font-size: 0.82rem;
    color: var(--secondary-text-color);
  }
  .sc-bucket {
    margin-bottom: 14px;
  }
  .sc-bucket-hdr {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.78rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--secondary-text-color);
    margin: 0 0 6px 2px;
  }
  .sc-bucket-hdr ha-icon {
    --mdc-icon-size: 15px;
  }
  .sc-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .sc-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border-radius: var(--ss-radius);
    border: 1px solid var(--divider-color);
    background: var(--secondary-background-color);
    transition: border-color 0.15s, opacity 0.15s;
  }
  :host([compact]) .sc-row {
    padding: 7px 8px;
  }
  .sc-row.disabled {
    opacity: 0.56;
  }
  .sc-icon-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid var(--divider-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    cursor: pointer;
    color: var(--primary-text-color);
  }
  .sc-icon-btn ha-icon {
    --mdc-icon-size: 20px;
  }
  .sc-row-body {
    flex: 1;
    min-width: 0;
    cursor: pointer;
    text-align: left;
    background: transparent;
    border: 0;
    padding: 0;
    color: inherit;
    font: inherit;
  }
  .sc-row-name {
    font-size: 0.94rem;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sc-row-sub {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin-top: 3px;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .sc-pill {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 1px 7px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 600;
    background: rgba(var(--ss-primary-rgb), 0.16);
    color: var(--primary-text-color);
  }
  .sc-pill.amber {
    background: rgba(var(--ss-amber-rgb), 0.22);
    border: 1px solid rgba(var(--ss-amber-rgb), 0.5);
  }
  .sc-skip-btn {
    width: 48px;
    height: 40px;
    flex-shrink: 0;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color);
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.66rem;
    font-weight: 600;
    cursor: pointer;
    padding: 2px;
  }
  .sc-skip-btn ha-icon {
    --mdc-icon-size: 16px;
  }
  .sc-skip-btn.active {
    background: rgba(var(--ss-amber-rgb), 0.2);
    border-color: rgba(var(--ss-amber-rgb), 0.58);
    color: var(--primary-text-color);
  }
  .sc-drawer {
    margin-top: 12px;
    border: 1px solid var(--divider-color);
    border-radius: var(--ss-radius);
    overflow: hidden;
  }
  .sc-drawer-hdr {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
    background: var(--secondary-background-color);
    border: 0;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
  }
  .sc-drawer-body {
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: var(--card-background-color);
  }
  .sc-drawer-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.82rem;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--divider-color);
  }
  .sc-drawer-row:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  /* Timeline Tab */
  .tl-days {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 5px;
    margin-bottom: 12px;
  }
  .tl-day-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 6px 2px;
    border-radius: 10px;
    border: 1px solid var(--divider-color);
    background: var(--secondary-background-color);
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    min-width: 0;
  }
  .tl-day-btn small {
    font-size: 0.66rem;
    font-weight: 400;
    opacity: 0.85;
  }
  .tl-day-btn.active {
    background: rgba(var(--ss-primary-rgb), 0.2);
    border-color: rgba(var(--ss-primary-rgb), 0.58);
    color: var(--primary-text-color);
  }
  .tl-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 0.76rem;
    color: var(--secondary-text-color);
    margin-bottom: 8px;
  }
  .tl-board {
    position: relative;
    border: 1px solid var(--divider-color);
    border-radius: var(--ss-radius);
    background: var(--secondary-background-color);
    padding: 26px 8px 10px;
    overflow: hidden;
  }
  .tl-ruler {
    position: absolute;
    top: 4px;
    left: 8px;
    right: 8px;
    display: flex;
    justify-content: space-between;
    font-size: 0.7rem;
    color: var(--secondary-text-color);
    pointer-events: none;
  }
  .tl-marker {
    position: absolute;
    top: 22px;
    bottom: 0;
    width: 1px;
    border-left: 1px dashed rgba(var(--ss-amber-rgb), 0.7);
    pointer-events: none;
  }
  .tl-marker.now {
    border-left: 2px solid rgb(var(--ss-red-rgb));
  }
  .tl-lanes {
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
    z-index: 1;
  }
  .tl-lane {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .tl-lane-hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    font-size: 0.78rem;
  }
  .tl-track {
    position: relative;
    height: 22px;
    border-radius: 7px;
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    overflow: hidden;
  }
  .tl-bar {
    position: absolute;
    top: 2px;
    bottom: 2px;
    border-radius: 5px;
    border: 1px solid rgba(var(--ss-primary-rgb), 0.6);
    background: rgba(var(--ss-primary-rgb), 0.24);
    cursor: pointer;
    padding: 0;
  }
  .tl-bar.conflict {
    border: 2px solid rgb(var(--ss-amber-rgb));
  }
  .tl-fade-cap {
    position: absolute;
    top: 0;
    bottom: 0;
    pointer-events: none;
  }

  /* Editor Tab */
  .ed-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(260px, 0.95fr);
    gap: var(--ss-gap);
    align-items: start;
  }
  .ed-col {
    display: flex;
    flex-direction: column;
    gap: var(--ss-gap);
    min-width: 0;
  }
  .ed-card {
    border: 1px solid var(--divider-color);
    border-radius: var(--ss-radius);
    background: var(--secondary-background-color);
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ed-card-title {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.88rem;
    font-weight: 600;
  }
  .ed-card-title ha-icon {
    --mdc-icon-size: 18px;
    color: var(--primary-color);
  }
  .ed-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .ed-field label,
  .ed-row-label {
    font-size: 0.78rem;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .ed-input,
  .ed-select {
    width: 100%;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.88rem;
  }
  .ed-inline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .ed-two-col {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  /* Single-row M T W T F S S down to 390px */
  .ed-days {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 4px;
  }
  .ed-day-pill {
    height: 34px;
    border-radius: 9px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color);
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    padding: 0;
    min-width: 0;
  }
  .ed-day-pill.active {
    background: rgba(var(--ss-primary-rgb), 0.2);
    border-color: rgba(var(--ss-primary-rgb), 0.58);
    color: var(--primary-text-color);
  }

  /* Sliders including Rainbow Kelvin Slider */
  .ss-range {
    width: 100%;
    accent-color: var(--primary-color);
    cursor: pointer;
  }
  .ss-kelvin-slider {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 10px;
    border-radius: 999px;
    background: linear-gradient(90deg, #ff8c3b 0%, #ffd28a 35%, #fff5e6 65%, #cfe5ff 100%);
    outline: none;
    cursor: pointer;
  }
  .ss-kelvin-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--card-background-color);
    border: 2px solid var(--primary-text-color);
    cursor: pointer;
  }
  .ss-kelvin-slider::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--card-background-color);
    border: 2px solid var(--primary-text-color);
    cursor: pointer;
  }
  .ed-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--divider-color);
  }

  /* Device Picker */
  .dp-floor {
    margin-top: 8px;
  }
  .dp-floor-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--secondary-text-color);
    margin-bottom: 6px;
  }
  .dp-area {
    margin: 0 0 8px;
  }
  .dp-area-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--secondary-text-color);
    margin-bottom: 5px;
  }
  .dp-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .dp-chip {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    padding: 6px 10px;
    border-radius: 10px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.8rem;
    cursor: pointer;
    max-width: 100%;
    text-align: left;
    overflow-wrap: anywhere;
  }
  .dp-chip.selected {
    background: rgba(var(--ss-primary-rgb), 0.2);
    border-color: rgba(var(--ss-primary-rgb), 0.58);
  }
  .dp-chip.offline {
    border-style: dashed;
  }
  .dp-chip-tag {
    font-size: 0.68rem;
    padding: 1px 5px;
    border-radius: 6px;
    background: var(--secondary-background-color);
    color: var(--secondary-text-color);
  }
  .dp-chip-tag.offline {
    background: rgba(var(--ss-amber-rgb), 0.2);
    color: var(--primary-text-color);
  }

  /* Settings Tab */
  .st-grid {
    display: flex;
    flex-direction: column;
    gap: var(--ss-gap);
  }

  /* Modal */
  .ss-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 999;
  }
  .ss-modal {
    width: 100%;
    max-width: 400px;
    border-radius: 14px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    border: 1px solid var(--divider-color);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ss-modal h3 {
    margin: 0;
    font-size: 1rem;
  }
  .ss-modal p {
    margin: 0;
    font-size: 0.88rem;
    color: var(--secondary-text-color);
    line-height: 1.45;
  }
  .ss-modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
  .ss-empty {
    text-align: center;
    padding: 24px 12px;
    color: var(--secondary-text-color);
    font-size: 0.88rem;
  }

  @media (max-width: 760px) {
    .ed-grid {
      grid-template-columns: 1fr;
    }
    .ss-tab {
      padding: 7px 6px;
      font-size: 0.8rem;
    }
    .ss-tab ha-icon {
      --mdc-icon-size: 16px;
    }
  }
`;
function Kt(t, e, s, i) {
  const a = Ke(t.sun_times.date), o = a.find((f) => f.key === e), n = (o == null ? void 0 : o.iso) ?? t.sun_times.date, c = Mt(t.sun_times, t.sun_times_by_date, n), d = Pt(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts,
    t.sun_times_by_date
  ), r = y(c.sunrise), h = y(c.sunset), g = r !== null ? r / 1440 * 100 : null, m = h !== null ? h / 1440 * 100 : null, b = /* @__PURE__ */ new Date(), p = o != null && o.isToday ? (b.getHours() * 60 + b.getMinutes()) / 1440 * 100 : null;
  return l`
    <div class="tl-days">
      ${a.map(
    (f) => l`
          <button
            class="tl-day-btn ${f.key === e ? "active" : ""}"
            @click=${() => s(f.key)}
          >
            <span>${f.label}</span>
            <small>${f.isToday ? "Today" : f.shortDate}</small>
          </button>
        `
  )}
    </div>

    <div class="tl-legend">
      <span>Sunrise ${c.sunrise}</span>
      <span>Sunset ${c.sunset}</span>
      ${p !== null ? l`<span>Red line = Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${g !== null ? l`<div class="tl-marker" style="left:${g}%" title="Sunrise ${c.sunrise}"></div>` : u}
      ${m !== null ? l`<div class="tl-marker" style="left:${m}%" title="Sunset ${c.sunset}"></div>` : u}
      ${p !== null ? l`<div class="tl-marker now" style="left:${p}%" title="Now"></div>` : u}

      ${d.length === 0 ? l`<div class="ss-empty">No enabled schedules on ${(o == null ? void 0 : o.label) ?? e}.</div>` : l`
            <div class="tl-lanes">
              ${d.map((f) => {
    const v = f.schedule.action === "off" ? "144, 164, 174" : Ie(f.schedule.color_temp || 3e3), M = `left:${f.leftPct}%; width:${f.widthPct}%; background:rgba(${v}, 0.28); border-color:rgba(${v}, 0.72);`;
    return l`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${f.schedule.name}</strong>
                        ${f.oneOffLabel ? l` <span class="sc-pill">${f.oneOffLabel}</span>` : u}
                        ${f.isOvernightTail ? l` <span class="sc-meta">(overnight)</span>` : u}
                        ${f.hasConflict ? l` <span class="sc-pill amber">Conflict</span>` : u}
                      </span>
                      <span class="sc-meta">${f.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${f.hasConflict ? "conflict" : ""}"
                        style=${M}
                        title="${f.schedule.name}: ${f.timeRangeLabel} — tap to edit"
                        @click=${() => i(f.schedule)}
                      >
                        ${f.fadeInPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, f.fadeInPct / Math.max(f.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${v}, 0.05), rgba(${v}, 0.55));"
                            ></span>` : u}
                        ${f.fadeOutPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, f.fadeOutPct / Math.max(f.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${v}, 0.55), rgba(${v}, 0.05));"
                            ></span>` : u}
                      </button>
                    </div>
                  </div>
                `;
  })}
            </div>
          `}
    </div>
  `;
}
var Jt = Object.defineProperty, Wt = Object.getOwnPropertyDescriptor, _ = (t, e, s, i) => {
  for (var a = i > 1 ? void 0 : i ? Wt(e, s) : e, o = t.length - 1, n; o >= 0; o--)
    (n = t[o]) && (a = (i ? n(e, s, a) : n(a)) || a);
  return i && a && Jt(e, s, a), a;
};
let $ = class extends T {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:schedule-studio-card"
    }, this.compact = !1, this._studio = null, this._tab = "schedules", this._selectedDay = "mon", this._draft = null, this._editingSavedId = null, this._deviceSearch = "", this._settingsDraft = null, this._deletedOpen = !1, this._logOpen = !1, this._conflictsOpen = !1, this._toast = null, this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null, this._unsub = null, this._subscribedConn = null, this._subscribing = !1, this._hasInitialTab = !1, this._handleKeyDown = (t) => {
      t.key === "Escape" && (this._skipModal || this._previewModal || this._importModal || this._purgeModal) && (this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null);
    };
  }
  static getConfigElement() {
    return document.createElement("schedule-studio-card-editor");
  }
  static getStubConfig() {
    return {
      type: "custom:schedule-studio-card",
      title: "Schedule Studio",
      default_tab: "schedules",
      hide_settings: !1,
      compact: !1
    };
  }
  setConfig(t) {
    const e = ["schedules", "timeline", "editor", "settings"];
    this.config = { ...t }, this.compact = !!t.compact;
    const s = t.default_tab && e.includes(t.default_tab) ? t.default_tab : void 0;
    s && (!this._hasInitialTab || s !== this._lastDefaultTab) ? (this._tab = t.hide_settings && s === "settings" ? "schedules" : s, this._lastDefaultTab = s, this._hasInitialTab = !0) : this._hasInitialTab || (this._hasInitialTab = !0), t.hide_settings && this._tab === "settings" && (this._tab = "schedules");
  }
  getCardSize() {
    return this.compact ? 5 : 8;
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this._handleKeyDown), this._ensureSubscribed();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("keydown", this._handleKeyDown), this._teardownSub();
  }
  updated() {
    var t;
    (t = this.hass) != null && t.connection && this._subscribedConn !== this.hass.connection && !this._subscribing && this._ensureSubscribed();
  }
  _teardownSub() {
    this._unsub && (this._unsub(), this._unsub = null), this._subscribedConn = null;
  }
  async _ensureSubscribed() {
    var e, s, i;
    const t = (e = this.hass) == null ? void 0 : e.connection;
    if (!(!t || this._subscribing || this._subscribedConn === t)) {
      this._teardownSub(), this._subscribing = !0;
      try {
        const a = await t.subscribeMessage(
          (o) => {
            const n = this._studio === null;
            this._studio = o, n && (this._selectedDay = _e(o.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(o.settings));
          },
          { type: "schedule_studio/subscribe" }
        );
        if (!this.isConnected || ((s = this.hass) == null ? void 0 : s.connection) !== t) {
          a();
          return;
        }
        this._unsub = a, this._subscribedConn = t;
      } catch (a) {
        this.isConnected && this._showToast("error", `Failed to connect to Schedule Studio: ${this._errText(a)}`);
      } finally {
        this._subscribing = !1, this.isConnected && ((i = this.hass) != null && i.connection) && this._subscribedConn !== this.hass.connection && this._ensureSubscribed();
      }
    }
  }
  _errText(t) {
    return t && typeof t == "object" && "message" in t ? String(t.message) : String(t);
  }
  _showToast(t, e) {
    this._toast = { kind: t, text: e };
  }
  async _send(t) {
    var e;
    if (!((e = this.hass) != null && e.connection)) return null;
    try {
      return await this.hass.connection.sendMessagePromise(t);
    } catch (s) {
      return this._showToast("error", this._errText(s)), null;
    }
  }
  _openNewSchedule() {
    this._studio && (this._draft = G(this._studio.settings, this._studio.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._tab = "editor");
  }
  _openEditSchedule(t) {
    this._draft = structuredClone(t), this._editingSavedId = t.id, this._deviceSearch = "", this._tab = "editor";
  }
  async _saveDraft() {
    const t = this._draft ?? (this._studio ? G(this._studio.settings, this._studio.sun_times.date) : null);
    if (!t) return;
    const e = Ot(t), s = await this._send({
      type: "schedule_studio/upsert_schedule",
      schedule: e
    });
    s && (this._draft = null, this._editingSavedId = null, this._tab = "schedules", this._showToast("info", `Saved "${s.schedule.name}".`));
  }
  async _executePreview(t, e) {
    await this._send({
      type: "schedule_studio/run_schedule",
      schedule_id: t,
      leg: e,
      force_preview: !0
    }) && this._showToast("info", `Preview triggered (${e} leg).`);
  }
  async _exportJson() {
    var a;
    const t = await this._send({
      type: "schedule_studio/export_json"
    });
    if (!t) return;
    const e = new Blob([JSON.stringify(t.backup, null, 2)], { type: "application/json" }), s = URL.createObjectURL(e), i = document.createElement("a");
    i.href = s, i.download = `schedule-studio-backup-${((a = this._studio) == null ? void 0 : a.sun_times.date) ?? "export"}.json`, i.click(), window.setTimeout(() => URL.revokeObjectURL(s), 1e3);
  }
  _renderHeaderBanners(t) {
    return l`
      <div class="ss-banners">
        ${t.options.shadow_mode ? l`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:ghost-outline"></ha-icon>
                  <div>
                    <strong>Shadow / Dry-Run Mode is active.</strong>
                    Scheduled runs are logged without controlling physical devices.
                  </div>
                </div>
              </div>
            ` : u}

        ${t.conflicts.length > 0 ? l`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <div>
                    <strong>
                      ${t.conflicts.length} schedule conflict${t.conflicts.length === 1 ? "" : "s"} detected
                    </strong>
                    ${this._conflictsOpen ? l`
                          <ul class="ss-conflict-list">
                            ${t.conflicts.map((e) => l`<li>${e.message}</li>`)}
                          </ul>
                        ` : u}
                  </div>
                </div>
                <button
                  type="button"
                  class="ss-btn amber sm"
                  @click=${() => {
      this._conflictsOpen = !this._conflictsOpen;
    }}
                >
                  ${this._conflictsOpen ? "Hide" : "Details"}
                </button>
              </div>
            ` : u}

        ${t.active_fades.length > 0 ? l`
              <div class="ss-banner blue">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:chart-bell-curve-cumulative"></ha-icon>
                  <div>
                    <strong>
                      ${t.active_fades.length} active smooth fade${t.active_fades.length === 1 ? "" : "s"}
                    </strong>
                    (${t.active_fades.map((e) => `${e.direction.toUpperCase()} · ${e.entities.length} lamp${e.entities.length === 1 ? "" : "s"}`).join(", ")})
                  </div>
                </div>
                ${t.permissions.can_edit ? l`
                      <button
                        type="button"
                        class="ss-btn danger sm"
                        @click=${() => this._send({ type: "schedule_studio/cancel_fade" })}
                      >
                        Cancel
                      </button>
                    ` : u}
              </div>
            ` : u}

        ${this._toast ? l`
              <div class="ss-banner ${this._toast.kind === "error" ? "error" : "blue"}">
                <div class="ss-banner-main">
                  <ha-icon
                    icon=${this._toast.kind === "error" ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}
                  ></ha-icon>
                  <span>${this._toast.text}</span>
                </div>
                <button
                  type="button"
                  class="ss-btn sm"
                  @click=${() => {
      this._toast = null;
    }}
                >
                  Dismiss
                </button>
              </div>
            ` : u}
      </div>
    `;
  }
  _renderModals() {
    if (this._skipModal) {
      const t = this._skipModal;
      return l`
        <div class="ss-modal-backdrop" @click=${() => this._skipModal = null}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(e) => e.stopPropagation()}>
            <h3>Skip Next Run?</h3>
            <p><strong>${t.name}</strong> — ${Dt(t)}</p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => this._skipModal = null}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn amber"
                @click=${async () => {
        this._skipModal = null, await this._send({ type: "schedule_studio/skip_next", schedule_id: t.id });
      }}
              >
                Confirm Skip
              </button>
            </div>
          </div>
        </div>
      `;
    }
    if (this._previewModal) {
      const { scheduleId: t, leg: e } = this._previewModal;
      return l`
        <div class="ss-modal-backdrop" @click=${() => this._previewModal = null}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(s) => s.stopPropagation()}>
            <h3>Preview While Shadow Mode Is Active?</h3>
            <p>
              Shadow Mode is currently on. Previewing will bypass Shadow Mode and control the
              selected physical lights immediately.
            </p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => this._previewModal = null}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn amber"
                @click=${async () => {
        this._previewModal = null, await this._executePreview(t, e);
      }}
              >
                Run Preview Now
              </button>
            </div>
          </div>
        </div>
      `;
    }
    if (this._importModal) {
      const t = this._importModal, e = Array.isArray(t.schedules) ? t.schedules.length : 0;
      return l`
        <div class="ss-modal-backdrop" @click=${() => this._importModal = null}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(s) => s.stopPropagation()}>
            <h3>Import Schedule Studio Backup?</h3>
            <p>
              This will replace current schedules and settings with the imported backup
              (${e} schedule${e === 1 ? "" : "s"}).
            </p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => this._importModal = null}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn danger"
                @click=${async () => {
        this._importModal = null;
        const s = await this._send({
          type: "schedule_studio/import_json",
          backup: t
        });
        s && (this._settingsDraft = this._studio ? structuredClone(this._studio.settings) : null, this._showToast("info", `Imported ${s.imported_count} schedules.`));
      }}
              >
                Replace &amp; Import
              </button>
            </div>
          </div>
        </div>
      `;
    }
    if (this._purgeModal) {
      const { id: t, name: e, count: s } = this._purgeModal;
      return l`
        <div class="ss-modal-backdrop" @click=${() => this._purgeModal = null}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(i) => i.stopPropagation()}>
            <h3>${t ? "Permanently Purge Schedule?" : "Permanently Purge All Deleted?"}</h3>
            <p>
              ${t ? l`This will permanently delete <strong>${e || t}</strong>. This cannot be undone.` : l`This will permanently delete all ${s} deleted schedule${s === 1 ? "" : "s"}. This cannot be undone.`}
            </p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => this._purgeModal = null}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn danger"
                @click=${async () => {
        this._purgeModal = null;
        const i = await this._send(
          t ? { type: "schedule_studio/purge_deleted", schedule_id: t } : { type: "schedule_studio/purge_deleted" }
        );
        i && this._showToast(
          "info",
          `Permanently purged ${i.purged} schedule${i.purged === 1 ? "" : "s"}.`
        );
      }}
              >
                Purge Permanently
              </button>
            </div>
          </div>
        </div>
      `;
    }
    return u;
  }
  render() {
    const t = this._studio, e = !!this.config.hide_settings, s = [
      { id: "schedules", label: "Schedules", icon: "mdi:format-list-bulleted" },
      { id: "timeline", label: "Timeline", icon: "mdi:chart-timeline" },
      { id: "editor", label: "Editor", icon: "mdi:pencil-outline" },
      ...e ? [] : [{ id: "settings", label: "Settings", icon: "mdi:cog-outline" }]
    ], i = t && (this._draft ?? G(t.settings, t.sun_times.date)), a = t && this._editingSavedId ? t.schedules.find((o) => o.id === this._editingSavedId) ?? null : null;
    return l`
      <ha-card>
        <div class="ss-header">
          <div class="ss-title">
            <ha-icon icon="mdi:calendar-clock"></ha-icon>
            <span>${this.config.title || "Schedule Studio"}</span>
          </div>
        </div>

        <div class="ss-tabs" role="tablist">
          ${s.map(
      (o) => l`
              <button
                type="button"
                role="tab"
                aria-selected=${this._tab === o.id}
                class="ss-tab ${this._tab === o.id ? "active" : ""}"
                @click=${() => {
        o.id === "editor" && !this._draft && t && (this._draft = G(t.settings, t.sun_times.date), this._editingSavedId = null), o.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._tab = o.id;
      }}
              >
                <ha-icon icon=${o.icon}></ha-icon>
                <span>${o.label}</span>
              </button>
            `
    )}
        </div>

        ${t ? this._renderHeaderBanners(t) : u}

        <div class="ss-body">
          ${t ? this._tab === "timeline" ? Kt(
      t,
      this._selectedDay,
      (o) => {
        this._selectedDay = o;
      },
      (o) => this._openEditSchedule(o)
    ) : this._tab === "editor" && i ? Nt(t, i, a, this._deviceSearch, {
      onPatchDraft: (o) => {
        this._draft = { ...i, ...o };
      },
      onDeviceSearch: (o) => {
        this._deviceSearch = o;
      },
      onSave: () => void this._saveDraft(),
      onCancel: () => {
        this._draft = null, this._editingSavedId = null, this._tab = "schedules";
      },
      onDuplicate: async (o) => {
        const n = await this._send({
          type: "schedule_studio/duplicate_schedule",
          schedule_id: o
        });
        n && (this._openEditSchedule(n.schedule), this._showToast("info", `Duplicated "${n.schedule.name}".`));
      },
      onPreview: (o, n) => {
        t.options.shadow_mode ? this._previewModal = { scheduleId: o, leg: n } : this._executePreview(o, n);
      },
      onDelete: async (o) => {
        await this._send({
          type: "schedule_studio/soft_delete_schedule",
          schedule_id: o
        }) && (this._draft = null, this._editingSavedId = null, this._tab = "schedules", this._showToast("info", "Moved schedule to Deleted Automations."));
      }
    }) : this._tab === "settings" && !e ? Ft(
      t,
      this._settingsDraft ?? structuredClone(t.settings),
      {
        onPatchSettings: (o) => {
          const n = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = { ...n, ...o };
        },
        onPatchBucket: (o, n) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            buckets: { ...c.buckets, [o]: n }
          };
        },
        onPatchPreset: (o, n) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            presets: { ...c.presets, [o]: n }
          };
        },
        onSaveSettings: async () => {
          const o = this._settingsDraft ?? structuredClone(t.settings), n = await this._send({
            type: "schedule_studio/update_settings",
            settings: o
          });
          n && (this._settingsDraft = structuredClone(n.settings), this._showToast("info", "Settings saved."));
        },
        onHideEntity: async (o) => {
          const n = Array.from(
            /* @__PURE__ */ new Set([...t.settings.hidden_entities, o])
          ), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: n }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
          });
        },
        onUnhideEntity: async (o) => {
          const n = t.settings.hidden_entities.filter((d) => d !== o), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: n }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
          });
        },
        onClearRescue: (o) => void this._send(
          o ? { type: "schedule_studio/clear_rescue", entity_id: o } : { type: "schedule_studio/clear_rescue" }
        ),
        onExportJson: () => void this._exportJson(),
        onImportJson: (o) => {
          this._importModal = o;
        },
        onError: (o) => this._showToast("error", o)
      }
    ) : Lt(
      t,
      { deletedOpen: this._deletedOpen, logOpen: this._logOpen },
      {
        onNewSchedule: () => this._openNewSchedule(),
        onEditSchedule: (o) => this._openEditSchedule(o),
        onToggleEnabled: (o) => void this._send({
          type: "schedule_studio/set_enabled",
          schedule_id: o.id,
          enabled: !o.enabled
        }),
        onRequestSkip: (o) => {
          this._skipModal = o;
        },
        onClearSkip: (o) => void this._send({
          type: "schedule_studio/clear_skip",
          schedule_id: o.id
        }),
        onToggleDeletedDrawer: () => {
          this._deletedOpen = !this._deletedOpen;
        },
        onToggleLogDrawer: () => {
          this._logOpen = !this._logOpen;
        },
        onRestoreDeleted: (o) => void this._send({
          type: "schedule_studio/restore_schedule",
          schedule_id: o
        }),
        onPurgeDeleted: (o) => {
          const n = o ? t.deleted_schedules.find((c) => c.id === o) : void 0;
          this._purgeModal = {
            id: o,
            name: n == null ? void 0 : n.name,
            count: t.deleted_schedules.length
          };
        }
      }
    ) : l`<div class="ss-empty">Connecting to Schedule Studio…</div>`}
        </div>
      </ha-card>
      ${this._renderModals()}
    `;
  }
};
$.styles = Bt;
_([
  A({ attribute: !1 })
], $.prototype, "hass", 2);
_([
  A({ attribute: !1 })
], $.prototype, "config", 2);
_([
  A({ type: Boolean, reflect: !0 })
], $.prototype, "compact", 2);
_([
  x()
], $.prototype, "_studio", 2);
_([
  x()
], $.prototype, "_tab", 2);
_([
  x()
], $.prototype, "_selectedDay", 2);
_([
  x()
], $.prototype, "_draft", 2);
_([
  x()
], $.prototype, "_editingSavedId", 2);
_([
  x()
], $.prototype, "_deviceSearch", 2);
_([
  x()
], $.prototype, "_settingsDraft", 2);
_([
  x()
], $.prototype, "_deletedOpen", 2);
_([
  x()
], $.prototype, "_logOpen", 2);
_([
  x()
], $.prototype, "_conflictsOpen", 2);
_([
  x()
], $.prototype, "_toast", 2);
_([
  x()
], $.prototype, "_skipModal", 2);
_([
  x()
], $.prototype, "_previewModal", 2);
_([
  x()
], $.prototype, "_importModal", 2);
_([
  x()
], $.prototype, "_purgeModal", 2);
$ = _([
  fe("schedule-studio-card")
], $);
let W = class extends T {
  constructor() {
    super(...arguments), this.narrow = !1;
  }
  render() {
    return l`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <span>Schedule Studio</span>
      </div>
      <div class="content">
        <schedule-studio-card .hass=${this.hass}></schedule-studio-card>
      </div>
    `;
  }
};
W.styles = ue`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
    }
    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 56px;
      padding: 0 16px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
      font-size: 20px;
      font-weight: 500;
    }
    .content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 16px;
    }
    @media (max-width: 760px) {
      .content {
        padding: 8px;
      }
    }
  `;
_([
  A({ attribute: !1 })
], W.prototype, "hass", 2);
_([
  A({ type: Boolean })
], W.prototype, "narrow", 2);
W = _([
  fe("schedule-studio-panel")
], W);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  $ as ScheduleStudioCard,
  W as ScheduleStudioPanel
};
