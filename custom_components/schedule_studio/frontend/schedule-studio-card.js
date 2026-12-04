/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const V = globalThis, ne = V.ShadowRoot && (V.ShadyCSS === void 0 || V.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ae = Symbol(), he = /* @__PURE__ */ new WeakMap();
let Pe = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== ae) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (ne && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = he.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && he.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Be = (t) => new Pe(typeof t == "string" ? t : t + "", void 0, ae), oe = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, n, a) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + t[a + 1], t[0]);
  return new Pe(s, t, ae);
}, Fe = (t, e) => {
  if (ne) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), n = V.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, t.appendChild(i);
  }
}, ge = ne ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return Be(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Je, defineProperty: We, getOwnPropertyDescriptor: Ve, getOwnPropertyNames: Ke, getOwnPropertySymbols: qe, getPrototypeOf: Ye } = Object, w = globalThis, fe = w.trustedTypes, Ge = fe ? fe.emptyScript : "", X = w.reactiveElementPolyfillSupport, U = (t, e) => t, K = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Ge : null;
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
} }, re = (t, e) => !Je(t, e), be = { attribute: !0, type: String, converter: K, reflect: !1, useDefault: !1, hasChanged: re };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), w.litPropertyMetadata ?? (w.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let T = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = be) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(e, i, s);
      n !== void 0 && We(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: n, set: a } = Ve(this.prototype, e) ?? { get() {
      return this[s];
    }, set(o) {
      this[s] = o;
    } };
    return { get: n, set(o) {
      const d = n == null ? void 0 : n.call(this);
      a == null || a.call(this, o), this.requestUpdate(e, d, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? be;
  }
  static _$Ei() {
    if (this.hasOwnProperty(U("elementProperties"))) return;
    const e = Ye(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(U("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(U("properties"))) {
      const s = this.properties, i = [...Ke(s), ...qe(s)];
      for (const n of i) this.createProperty(n, s[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const s = litPropertyMetadata.get(e);
      if (s !== void 0) for (const [i, n] of s) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, i] of this.elementProperties) {
      const n = this._$Eu(s, i);
      n !== void 0 && this._$Eh.set(n, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const s = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const n of i) s.unshift(ge(n));
    } else e !== void 0 && s.push(ge(e));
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
    return Fe(e, this.constructor.elementStyles), e;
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
    var a;
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const o = (((a = i.converter) == null ? void 0 : a.toAttribute) !== void 0 ? i.converter : K).toAttribute(s, i.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var a, o;
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const d = i.getPropertyOptions(n), c = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((a = d.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? d.converter : K;
      this._$Em = n;
      const l = c.fromAttribute(s, d.type);
      this[n] = l ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, n = !1, a) {
    var o;
    if (e !== void 0) {
      const d = this.constructor;
      if (n === !1 && (a = this[e]), i ?? (i = d.getPropertyOptions(e)), !((i.hasChanged ?? re)(a, s) || i.useDefault && i.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(d._$Eu(e, i)))) return;
      this.C(e, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: i, reflect: n, wrapped: a }, o) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, o ?? s ?? this[e]), a !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (s = void 0), this._$AL.set(e, s)), n === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [a, o] of this._$Ep) this[a] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [a, o] of n) {
        const { wrapped: d } = o, c = this[a];
        d !== !0 || this._$AL.has(a) || c === void 0 || this.C(a, void 0, o, c);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((n) => {
        var a;
        return (a = n.hostUpdate) == null ? void 0 : a.call(n);
      }), this.update(s)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(s);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var s;
    (s = this._$EO) == null || s.forEach((i) => {
      var n;
      return (n = i.hostUpdated) == null ? void 0 : n.call(i);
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
T.elementStyles = [], T.shadowRootOptions = { mode: "open" }, T[U("elementProperties")] = /* @__PURE__ */ new Map(), T[U("finalized")] = /* @__PURE__ */ new Map(), X == null || X({ ReactiveElement: T }), (w.reactiveElementVersions ?? (w.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const I = globalThis, me = (t) => t, q = I.trustedTypes, ve = q ? q.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Ce = "$lit$", x = `lit$${Math.random().toFixed(9).slice(2)}$`, Ee = "?" + x, Ze = `<${Ee}>`, O = document, j = () => O.createComment(""), L = (t) => t === null || typeof t != "object" && typeof t != "function", le = Array.isArray, Qe = (t) => le(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ee = `[ 	
\f\r]`, z = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _e = /-->/g, ye = />/g, P = RegExp(`>|${ee}(?:([^\\s"'>=/]+)(${ee}*=${ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), $e = /'/g, xe = /"/g, De = /^(?:script|style|textarea|title)$/i, Xe = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), r = Xe(1), M = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), we = /* @__PURE__ */ new WeakMap(), C = O.createTreeWalker(O, 129);
function Oe(t, e) {
  if (!le(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ve !== void 0 ? ve.createHTML(e) : e;
}
const et = (t, e) => {
  const s = t.length - 1, i = [];
  let n, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = z;
  for (let d = 0; d < s; d++) {
    const c = t[d];
    let l, g, p = -1, f = 0;
    for (; f < c.length && (o.lastIndex = f, g = o.exec(c), g !== null); ) f = o.lastIndex, o === z ? g[1] === "!--" ? o = _e : g[1] !== void 0 ? o = ye : g[2] !== void 0 ? (De.test(g[2]) && (n = RegExp("</" + g[2], "g")), o = P) : g[3] !== void 0 && (o = P) : o === P ? g[0] === ">" ? (o = n ?? z, p = -1) : g[1] === void 0 ? p = -2 : (p = o.lastIndex - g[2].length, l = g[1], o = g[3] === void 0 ? P : g[3] === '"' ? xe : $e) : o === xe || o === $e ? o = P : o === _e || o === ye ? o = z : (o = P, n = void 0);
    const h = o === P && t[d + 1].startsWith("/>") ? " " : "";
    a += o === z ? c + Ze : p >= 0 ? (i.push(l), c.slice(0, p) + Ce + c.slice(p) + x + h) : c + x + (p === -2 ? d : h);
  }
  return [Oe(t, a + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class H {
  constructor({ strings: e, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let a = 0, o = 0;
    const d = e.length - 1, c = this.parts, [l, g] = et(e, s);
    if (this.el = H.createElement(l, i), C.currentNode = this.el.content, s === 2 || s === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (n = C.nextNode()) !== null && c.length < d; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const p of n.getAttributeNames()) if (p.endsWith(Ce)) {
          const f = g[o++], h = n.getAttribute(p).split(x), v = /([.?@])?(.*)/.exec(f);
          c.push({ type: 1, index: a, name: v[2], strings: h, ctor: v[1] === "." ? st : v[1] === "?" ? it : v[1] === "@" ? nt : Y }), n.removeAttribute(p);
        } else p.startsWith(x) && (c.push({ type: 6, index: a }), n.removeAttribute(p));
        if (De.test(n.tagName)) {
          const p = n.textContent.split(x), f = p.length - 1;
          if (f > 0) {
            n.textContent = q ? q.emptyScript : "";
            for (let h = 0; h < f; h++) n.append(p[h], j()), C.nextNode(), c.push({ type: 2, index: ++a });
            n.append(p[f], j());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Ee) c.push({ type: 2, index: a });
      else {
        let p = -1;
        for (; (p = n.data.indexOf(x, p + 1)) !== -1; ) c.push({ type: 7, index: a }), p += x.length - 1;
      }
      a++;
    }
  }
  static createElement(e, s) {
    const i = O.createElement("template");
    return i.innerHTML = e, i;
  }
}
function N(t, e, s = t, i) {
  var o, d;
  if (e === M) return e;
  let n = i !== void 0 ? (o = s._$Co) == null ? void 0 : o[i] : s._$Cl;
  const a = L(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((d = n == null ? void 0 : n._$AO) == null || d.call(n, !1), a === void 0 ? n = void 0 : (n = new a(t), n._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (e = N(t, n._$AS(t, e.values), n, i)), e;
}
class tt {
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? O).importNode(s, !0);
    C.currentNode = n;
    let a = C.nextNode(), o = 0, d = 0, c = i[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let l;
        c.type === 2 ? l = new J(a, a.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(a, c.name, c.strings, this, e) : c.type === 6 && (l = new at(a, this, e)), this._$AV.push(l), c = i[++d];
      }
      o !== (c == null ? void 0 : c.index) && (a = C.nextNode(), o++);
    }
    return C.currentNode = O, n;
  }
  p(e) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, s), s += i.strings.length - 2) : i._$AI(e[s])), s++;
  }
}
class J {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, s, i, n) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    e = N(this, e, s), L(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== M && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Qe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && L(this._$AH) ? this._$AA.nextSibling.data = e : this.T(O.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var a;
    const { values: s, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = H.createElement(Oe(i.h, i.h[0]), this.options)), i);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(s);
    else {
      const o = new tt(n, this), d = o.u(this.options);
      o.p(s), this.T(d), this._$AH = o;
    }
  }
  _$AC(e) {
    let s = we.get(e.strings);
    return s === void 0 && we.set(e.strings, s = new H(e)), s;
  }
  k(e) {
    le(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const a of e) n === s.length ? s.push(i = new J(this.O(j()), this.O(j()), this, this.options)) : i = s[n], i._$AI(a), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const n = me(e).nextSibling;
      me(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class Y {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, i, n, a) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = n, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(e, s = this, i, n) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = N(this, e, s, 0), o = !L(e) || e !== this._$AH && e !== M, o && (this._$AH = e);
    else {
      const d = e;
      let c, l;
      for (e = a[0], c = 0; c < a.length - 1; c++) l = N(this, d[i + c], s, c), l === M && (l = this._$AH[c]), o || (o = !L(l) || l !== this._$AH[c]), l === u ? e = u : e !== u && (e += (l ?? "") + a[c + 1]), this._$AH[c] = l;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class st extends Y {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class it extends Y {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class nt extends Y {
  constructor(e, s, i, n, a) {
    super(e, s, i, n, a), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = N(this, e, s, 0) ?? u) === M) return;
    const i = this._$AH, n = e === u && i !== u || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, a = e !== u && (i === u || n);
    n && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class at {
  constructor(e, s, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    N(this, e);
  }
}
const te = I.litHtmlPolyfillSupport;
te == null || te(H, J), (I.litHtmlVersions ?? (I.litHtmlVersions = [])).push("3.3.3");
const ot = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const a = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new J(e.insertBefore(j(), a), a, void 0, s ?? {});
  }
  return n._$AI(t), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const E = globalThis;
class D extends T {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ot(s, this.renderRoot, this.renderOptions);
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
    return M;
  }
}
var Ae;
D._$litElement$ = !0, D.finalized = !0, (Ae = E.litElementHydrateSupport) == null || Ae.call(E, { LitElement: D });
const se = E.litElementPolyfillSupport;
se == null || se({ LitElement: D });
(E.litElementVersions ?? (E.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ce = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const rt = { attribute: !0, type: String, converter: K, reflect: !1, hasChanged: re }, lt = (t = rt, e, s) => {
  const { kind: i, metadata: n } = s;
  let a = globalThis.litPropertyMetadata.get(n);
  if (a === void 0 && globalThis.litPropertyMetadata.set(n, a = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), a.set(s.name, t), i === "accessor") {
    const { name: o } = s;
    return { set(d) {
      const c = e.get.call(this);
      e.set.call(this, d), this.requestUpdate(o, c, t, !0, d);
    }, init(d) {
      return d !== void 0 && this.C(o, void 0, t, d), d;
    } };
  }
  if (i === "setter") {
    const { name: o } = s;
    return function(d) {
      const c = this[o];
      e.call(this, d), this.requestUpdate(o, c, t, !0, d);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function k(t) {
  return (e, s) => typeof s == "object" ? lt(t, e, s) : ((i, n, a) => {
    const o = n.hasOwnProperty(a);
    return n.constructor.createProperty(a, i), o ? Object.getOwnPropertyDescriptor(n, a) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function _(t) {
  return k({ ...t, state: !0, attribute: !1 });
}
var ct = Object.defineProperty, dt = Object.getOwnPropertyDescriptor, de = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? dt(e, s) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && ct(e, s, n), n;
};
let B = class extends D {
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
    return r`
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
B.styles = oe`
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
de([
  k({ attribute: !1 })
], B.prototype, "hass", 2);
de([
  k({ attribute: !1 })
], B.prototype, "config", 2);
B = de([
  ce("schedule-studio-card-editor")
], B);
function pt(t) {
  return t.domain === "switch" ? "Plug" : t.supports_color_temp ? "CT" : t.is_dimmable ? "Dim" : "On/Off";
}
function Te(t, e) {
  return e ? t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || (t.area_name ?? "").toLowerCase().includes(e) || (t.floor_name ?? "").toLowerCase().includes(e) : !0;
}
function ut(t, e, s, i) {
  const n = !t.available, a = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline";
  return r`
    <button
      type="button"
      class="dp-chip ${e ? "selected" : ""} ${n ? "offline" : ""}"
      ?disabled=${s}
      @click=${() => i(t.entity_id)}
      title=${t.entity_id}
    >
      <ha-icon icon=${a} style="--mdc-icon-size:16px;"></ha-icon>
      <span>${t.name}</span>
      ${n ? r`<span class="dp-chip-tag offline">${e ? "Included · Offline" : "Offline · Tap to add"}</span>` : r`<span class="dp-chip-tag">${pt(t)}</span>`}
    </button>
  `;
}
function Me(t, e, s, i) {
  const n = t.map((o) => o.entity_id);
  if (n.length > 0 && n.every((o) => e.has(o))) {
    const o = new Set(n);
    i(s.filter((d) => !o.has(d)));
  } else {
    const o = [...s];
    for (const d of n)
      e.has(d) || o.push(d);
    i(o);
  }
}
function ke(t, e, s, i, n, a) {
  const o = t.devices.filter((c) => Te(c, e));
  if (o.length === 0) return u;
  const d = o.every((c) => s.has(c.entity_id));
  return r`
    <div class="dp-area">
      <div class="dp-area-hdr">
        <span>${t.name}</span>
        ${!n && o.length > 1 ? r`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => Me(o, s, i, a.onSetEntities)}
              >
                ${d ? "Clear" : "All"}
              </button>
            ` : u}
      </div>
      <div class="dp-grid">
        ${o.map(
    (c) => ut(c, s.has(c.entity_id), n, a.onToggleEntity)
  )}
      </div>
    </div>
  `;
}
function ht(t, e, s, i, n) {
  const a = s.trim().toLowerCase(), o = new Set(e), d = new Set(t.devices.devices.map((l) => l.entity_id)), c = e.filter((l) => !d.has(l));
  return r`
    <div class="ed-card">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${e.length})</span>
        </div>
        ${!i && e.length > 0 ? r`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => n.onSetEntities([])}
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
        @input=${(l) => n.onSearch(l.target.value)}
      />

      ${c.length > 0 ? r`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${c.map(
    (l) => r`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${i}
                      @click=${() => n.onToggleEntity(l)}
                      title="Click to remove from schedule"
                    >
                      <ha-icon icon="mdi:help-circle-outline" style="--mdc-icon-size:16px;"></ha-icon>
                      <span>${l}</span>
                      <span class="dp-chip-tag offline">Included · Hidden/Missing</span>
                    </button>
                  `
  )}
              </div>
            </div>
          ` : u}

      ${t.devices.devices.length === 0 ? r`<div class="ss-empty">No lights or smart plugs discovered.</div>` : t.devices.grouping === "floor" ? t.devices.groups.map((l) => {
    const g = l.areas.flatMap((f) => f.devices).filter((f) => Te(f, a));
    if (g.length === 0) return u;
    const p = g.every((f) => o.has(f.entity_id));
    return r`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${l.name}</span>
                    ${!i && g.length > 1 ? r`
                          <button
                            type="button"
                            class="ss-btn sm"
                            @click=${() => Me(g, o, e, n.onSetEntities)}
                          >
                            ${p ? "Clear Floor" : "All Floor"}
                          </button>
                        ` : u}
                  </div>
                  ${l.areas.map(
      (f) => ke(f, a, o, e, i, n)
    )}
                </div>
              `;
  }) : t.devices.groups.map(
    (l) => ke(l, a, o, e, i, n)
  )}
    </div>
  `;
}
const Ne = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], gt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], ft = [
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
function $(t) {
  if (!t) return null;
  const e = t.trim().split(":");
  if (e.length !== 2) return null;
  const s = Number(e[0]), i = Number(e[1]);
  return !Number.isInteger(s) || !Number.isInteger(i) || s < 0 || s > 23 || i < 0 || i > 59 ? null : s * 60 + i;
}
function W(t) {
  const e = Math.max(0, Math.min(1439, Math.round(t))), s = String(Math.floor(e / 60)).padStart(2, "0"), i = String(e % 60).padStart(2, "0");
  return `${s}:${i}`;
}
function Re(t) {
  const s = (Math.max(2e3, Math.min(6500, t)) - 2e3) / 4500, i = Math.round(255 - Math.max(0, s - 0.55) * 90), n = Math.round(140 + Math.min(1, s * 1.4) * 98), a = Math.round(55 + Math.pow(s, 1.35) * 200);
  return `${i}, ${n}, ${a}`;
}
function bt(t, e) {
  const s = $(e.morning) ?? 300, i = $(e.afternoon) ?? 720, n = $(e.evening) ?? 960, a = $(e.night) ?? 1260, o = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const d of t) {
    const c = $(d.resolved_start_time ?? d.time) ?? 0;
    let l = "night";
    c >= s && c < i ? l = "morning" : c >= i && c < n ? l = "afternoon" : c >= n && c < a && (l = "evening"), o[l].items.push(d);
  }
  for (const d of Object.values(o))
    d.items.sort(
      (c, l) => ($(c.resolved_start_time ?? c.time) ?? 0) - ($(l.resolved_start_time ?? l.time) ?? 0)
    );
  return [o.morning, o.afternoon, o.evening, o.night].filter(
    (d) => d.items.length > 0
  );
}
function pe(t) {
  const [e, s, i] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, i || 1));
}
function mt(t) {
  const e = t.getUTCFullYear(), s = String(t.getUTCMonth() + 1).padStart(2, "0"), i = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${s}-${i}`;
}
function G(t) {
  if (!t || t.length < 10) return "";
  const e = pe(t);
  return `${e.getUTCDate()} ${ft[e.getUTCMonth()]}`;
}
function ze(t, e) {
  const s = pe(t);
  return s.setUTCDate(s.getUTCDate() + e), mt(s);
}
function ue(t) {
  return gt[pe(t).getUTCDay()];
}
function Ue(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const i = ze(t, s);
    e.set(ue(i), { iso: i, isToday: s === 0 });
  }
  return Ne.map((s) => {
    const i = e.get(s.key) ?? { iso: t, isToday: !1 };
    return {
      ...s,
      iso: i.iso,
      isToday: i.isToday,
      shortDate: G(i.iso)
    };
  });
}
function vt(t, e, s, i) {
  const a = Ue(s).find((p) => p.key === e), o = (a == null ? void 0 : a.iso) ?? s, d = ze(o, -1), c = ue(d), l = /* @__PURE__ */ new Set();
  for (const p of i)
    p.days.includes(e) && (l.add(p.schedule_a_id), l.add(p.schedule_b_id));
  const g = [];
  for (const p of t) {
    if (!p.enabled) continue;
    const f = $(p.resolved_start_time ?? p.time);
    if (f === null) continue;
    const h = p.has_off_time && p.action === "on" ? $(p.resolved_off_time ?? p.off_time) : null, v = h !== null && h < f, y = p.fade_type === "slow" ? Math.max(0, p.fade_duration) : 0, Ie = p.is_one_off ? p.one_off_date === o : p.days.includes(e), je = v && (p.is_one_off ? p.one_off_date === d : p.days.includes(c)), Z = p.is_one_off ? G(p.one_off_date) : "", Q = l.has(p.id);
    if (je && h !== null && h > 0) {
      const S = h / 1440 * 100, R = y > 0 ? Math.min(S, y / 1440 * 100) : 0;
      g.push({
        key: `${p.id}_tail`,
        schedule: p,
        leftPct: 0,
        widthPct: S,
        fadeInPct: 0,
        fadeOutPct: R,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: Q,
        oneOffLabel: Z,
        timeRangeLabel: `00:00 → ${W(h)}`
      });
    }
    if (Ie) {
      const S = f / 1440 * 100;
      if (h !== null) {
        const R = v ? 1440 : Math.max(f + 15, h), A = Math.max(1.2, (R - f) / 1440 * 100), Le = y > 0 ? Math.min(A, y / 1440 * 100) : 0, He = !v && y > 0 ? Math.min(A, y / 1440 * 100) : 0;
        g.push({
          key: `${p.id}_head`,
          schedule: p,
          leftPct: S,
          widthPct: Math.min(100 - S, A),
          fadeInPct: Le,
          fadeOutPct: He,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: Q,
          oneOffLabel: Z,
          timeRangeLabel: `${W(f)} → ${W(h)}${v ? " (+1d)" : ""}`
        });
      } else {
        const R = Math.max(20, y), A = Math.min(100 - S, R / 1440 * 100);
        g.push({
          key: `${p.id}_pt`,
          schedule: p,
          leftPct: S,
          widthPct: A,
          fadeInPct: p.action === "on" && y > 0 ? A : 0,
          fadeOutPct: p.action === "off" && y > 0 ? A : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: Q,
          oneOffLabel: Z,
          timeRangeLabel: `${W(f)}${y > 0 ? ` (${y}m fade)` : ""}`
        });
      }
    }
  }
  return g.sort((p, f) => p.leftPct - f.leftPct || p.schedule.name.localeCompare(f.schedule.name)), g;
}
function ie(t, e) {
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
const _t = [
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
function yt(t, e) {
  if (!e) return !0;
  for (const s of _t)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function $t(t) {
  return t.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off (${t.resolved_off_time ?? t.off_time}).` : t.has_off_time && t.action === "on" ? `Skipping will suppress the next Start (${t.resolved_start_time ?? t.time}) and its paired Auto-Off (${t.resolved_off_time ?? t.off_time}).` : `Skipping will suppress the next scheduled run at ${t.resolved_start_time ?? t.time}.`;
}
const xt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Se(t, e) {
  const s = t.prefix === "off", i = t.allowSun || t.triggerType !== "time", n = (c, l, g) => e({ [s ? l : c]: g }), a = t.hasEarliest ? $(t.earliestTime) : null, o = t.hasLatest ? $(t.latestTime) : null, d = a !== null && o !== null && a > o;
  return r`
    ${i ? r`
          <div class="ss-chip-row">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([c, l, g]) => r`
                <button
                  type="button"
                  class="ss-chip ${t.triggerType === c ? "active amber" : ""}"
                  ?disabled=${t.readonly}
                  @click=${() => n("trigger_type", "off_trigger_type", c)}
                >
                  <ha-icon icon=${g}></ha-icon>
                  <span>${l}</span>
                </button>
              `
  )}
          </div>
        ` : u}

    ${t.triggerType === "time" ? r`
          <div class="ed-field">
            <label>${s ? "Auto-Off Time" : "Start Time"}</label>
            <input
              class="ed-input"
              type="time"
              .value=${t.time}
              ?disabled=${t.readonly}
              @change=${(c) => n("time", "off_time", c.target.value)}
            />
          </div>
        ` : r`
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
              @input=${(c) => n("sun_offset", "off_sun_offset", Number(c.target.value))}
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
                  @change=${(c) => n("has_earliest", "off_has_earliest", c.target.checked)}
                />
              </label>
              ${t.hasEarliest ? r`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${t.earliestTime || "16:00"}
                      ?disabled=${t.readonly}
                      @change=${(c) => n("earliest_time", "off_earliest_time", c.target.value)}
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
                  @change=${(c) => n("has_latest", "off_has_latest", c.target.checked)}
                />
              </label>
              ${t.hasLatest ? r`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${t.latestTime || "20:30"}
                      ?disabled=${t.readonly}
                      @change=${(c) => n("latest_time", "off_latest_time", c.target.value)}
                    />
                  ` : u}
            </div>
          </div>

          ${d ? r`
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
function wt(t, e, s, i, n) {
  const a = !t.permissions.can_edit, o = yt(e, s), d = !!(s && e.id), c = (l) => {
    const g = e.days.includes(l) ? e.days.filter((p) => p !== l) : [...e.days, l];
    n.onPatchDraft({ days: g });
  };
  return r`
    ${a ? r`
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
              ?disabled=${a}
              @input=${(l) => n.onPatchDraft({ name: l.target.value })}
            />
          </div>

          <div class="ed-inline">
            <div class="ss-chip-row">
              <button
                type="button"
                class="ss-chip ${e.action === "on" ? "active green" : ""}"
                ?disabled=${a}
                @click=${() => n.onPatchDraft({ action: "on" })}
              >
                <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
                <span>Turn On</span>
              </button>
              <button
                type="button"
                class="ss-chip ${e.action === "off" ? "active amber" : ""}"
                ?disabled=${a}
                @click=${() => n.onPatchDraft({ action: "off", has_off_time: !1 })}
              >
                <ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>
                <span>Turn Off</span>
              </button>
            </div>
            <label class="ed-inline" style="gap:6px; font-size:0.84rem; cursor:pointer;">
              <input
                type="checkbox"
                .checked=${e.enabled}
                ?disabled=${a}
                @change=${(l) => n.onPatchDraft({ enabled: l.target.checked })}
              />
              <span>Enabled</span>
            </label>
          </div>

          ${d && !a ? r`
                <div class="ss-chip-row" style="padding-top:4px; border-top:1px solid var(--divider-color);">
                  <button
                    type="button"
                    class="ss-btn sm"
                    ?disabled=${o}
                    title=${o ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => n.onPreview(e.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${e.has_off_time && e.action === "on" ? r`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${o}
                          title=${o ? "Save changes to preview" : "Run Auto-Off leg now"}
                          @click=${() => n.onPreview(e.id, "off")}
                        >
                          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                          <span>Preview Off</span>
                        </button>
                      ` : u}
                  <button
                    type="button"
                    class="ss-btn sm"
                    @click=${() => n.onDuplicate(e.id)}
                  >
                    <ha-icon icon="mdi:content-copy"></ha-icon>
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    class="ss-btn danger sm"
                    @click=${() => n.onDelete(e.id)}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon>
                    <span>Delete</span>
                  </button>
                </div>
                ${o ? r`<div class="sc-meta">Save changes before previewing.</div>` : u}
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
              ?disabled=${a}
              @click=${() => n.onPatchDraft({ is_one_off: !1 })}
            >
              <ha-icon icon="mdi:repeat"></ha-icon>
              <span>Recurring</span>
            </button>
            <button
              type="button"
              class="ss-chip ${e.is_one_off ? "active amber" : ""}"
              ?disabled=${a}
              @click=${() => n.onPatchDraft({
    is_one_off: !0,
    one_off_date: e.one_off_date || t.sun_times.date
  })}
            >
              <ha-icon icon="mdi:calendar-today"></ha-icon>
              <span>One-Off</span>
            </button>
          </div>

          ${e.is_one_off ? r`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${e.one_off_date || t.sun_times.date}
                    ?disabled=${a}
                    @change=${(l) => n.onPatchDraft({ one_off_date: l.target.value })}
                  />
                </div>
              ` : r`
                <div class="ed-field">
                  <label>Days</label>
                  <div class="ed-days">
                    ${Ne.map(
    (l) => r`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(l.key) ? "active" : ""}"
                          ?disabled=${a}
                          aria-label=${l.label}
                          @click=${() => c(l.key)}
                        >
                          ${l.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${Se(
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
      readonly: a
    },
    n.onPatchDraft
  )}

          ${e.action === "on" ? r`
                <div style="padding-top:8px; border-top:1px solid var(--divider-color);">
                  <label class="ed-inline" style="cursor:pointer;">
                    <span class="ed-row-label" style="font-weight:600; color:var(--primary-text-color);">
                      Paired Auto-Off
                    </span>
                    <input
                      type="checkbox"
                      .checked=${e.has_off_time}
                      ?disabled=${a}
                      @change=${(l) => n.onPatchDraft({
    has_off_time: l.target.checked,
    off_time: e.off_time || "22:30"
  })}
                    />
                  </label>
                  ${e.has_off_time ? r`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${Se(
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
      readonly: a
    },
    n.onPatchDraft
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
              ?disabled=${a}
              @click=${() => n.onPatchDraft({ fade_type: "fast", fade_duration: 0 })}
            >
              <ha-icon icon="mdi:flash-outline"></ha-icon>
              <span>Instant</span>
            </button>
            <button
              type="button"
              class="ss-chip ${e.fade_type === "slow" ? "active amber" : ""}"
              ?disabled=${a}
              @click=${() => n.onPatchDraft({
    fade_type: "slow",
    fade_duration: Math.max(1, e.fade_duration || 5)
  })}
            >
              <ha-icon icon="mdi:chart-bell-curve-cumulative"></ha-icon>
              <span>Smooth Fade</span>
            </button>
          </div>

          ${e.fade_type === "slow" ? r`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>Fade Duration</label>
                    <strong>${e.fade_duration} min</strong>
                  </div>
                  <input
                    class="ss-range"
                    type="range"
                    min="1"
                    max="30"
                    step="1"
                    .value=${String(e.fade_duration)}
                    ?disabled=${a}
                    @input=${(l) => n.onPatchDraft({ fade_duration: Number(l.target.value) })}
                  />
                </div>
              ` : u}

          ${e.action === "on" ? r`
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
                    ?disabled=${a}
                    @input=${(l) => n.onPatchDraft({ brightness: Number(l.target.value) })}
                  />
                </div>

                <div class="ed-field">
                  <div class="ed-inline">
                    <label>Colour Temperature</label>
                    <strong>${e.color_temp} K</strong>
                  </div>
                  <div class="ss-chip-row">
                    ${xt.map((l) => {
    const g = t.settings.presets[l.key], p = e.color_preset === l.key && e.color_temp === g;
    return r`
                        <button
                          type="button"
                          class="ss-chip ${p ? "active amber" : ""}"
                          ?disabled=${a}
                          @click=${() => n.onPatchDraft({ color_preset: l.key, color_temp: g })}
                        >
                          <span>${l.label}</span>
                        </button>
                      `;
  })}
                  </div>
                  <input
                    class="ss-kelvin-slider"
                    type="range"
                    min="2000"
                    max="6500"
                    step="50"
                    .value=${String(e.color_temp)}
                    ?disabled=${a}
                    @input=${(l) => n.onPatchDraft({
    color_preset: "custom",
    color_temp: Number(l.target.value)
  })}
                  />
                </div>

                <label class="ed-inline" style="cursor:pointer;">
                  <span class="ed-row-label">Include already-on lights (glide smoothly)</span>
                  <input
                    type="checkbox"
                    .checked=${e.include_already_on}
                    ?disabled=${a}
                    @change=${(l) => n.onPatchDraft({ include_already_on: l.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Floor/Area Device Picker -->
      <div class="ed-col">
        ${ht(t, e.entities, i, a, {
    onSearch: n.onDeviceSearch,
    onToggleEntity: (l) => {
      const g = e.entities.includes(l);
      n.onPatchDraft({
        entities: g ? e.entities.filter((p) => p !== l) : [...e.entities, l]
      });
    },
    onSetEntities: (l) => n.onPatchDraft({ entities: l })
  })}
      </div>
    </div>

    <div class="ed-actions">
      <button type="button" class="ss-btn" @click=${n.onCancel}>Cancel</button>
      ${a ? u : r`
            <button type="button" class="ss-btn primary" @click=${n.onSave}>
              <ha-icon icon="mdi:content-save-outline"></ha-icon>
              <span>${d ? "Save Changes" : "Create Schedule"}</span>
            </button>
          `}
    </div>
  `;
}
function kt(t) {
  const e = t.resolved_start_time ?? t.time;
  let s = e;
  if (t.trigger_type === "sunrise" || t.trigger_type === "sunset") {
    const i = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", n = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${i}${n} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function St(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${G(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function At(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), i = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${i}`;
}
function Pt(t, e, s) {
  const i = bt(t.schedules, t.settings.buckets), n = t.schedules.filter((a) => a.enabled).length;
  return r`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${n} active · ${t.schedules.length} total
        ${t.next_run ? r` · Next: <strong>${t.next_run.schedule_name}</strong>` : u}
      </div>
      ${t.permissions.can_edit ? r`
            <button class="ss-btn primary" @click=${s.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          ` : u}
    </div>

    ${i.length === 0 ? r`
          <div class="ss-empty">
            No schedules yet.
            ${t.permissions.can_edit ? r`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : u}
          </div>
        ` : i.map(
    (a) => r`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr">
                <ha-icon icon=${a.icon}></ha-icon>
                <span>${a.label}</span>
              </div>
              <div class="sc-list">
                ${a.items.map((o) => {
      const d = o.action === "off" ? "144, 164, 174" : Re(o.color_temp || 3e3), c = o.enabled ? `background: rgba(${d}, 0.24); border-color: rgba(${d}, 0.65);` : "", l = o.action === "off" ? "mdi:lightbulb-off-outline" : o.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", g = o.enabled && !o.is_one_off;
      return r`
                    <div class="sc-row ${o.enabled ? "" : "disabled"}">
                      <button
                        class="sc-icon-btn"
                        style=${c}
                        title=${o.enabled ? "Disable schedule" : "Enable schedule"}
                        aria-label=${`${o.enabled ? "Disable" : "Enable"} ${o.name}`}
                        @click=${(p) => {
        p.stopPropagation(), s.onToggleEnabled(o);
      }}
                      >
                        <ha-icon icon=${l}></ha-icon>
                      </button>

                      <button class="sc-row-body" @click=${() => s.onEditSchedule(o)}>
                        <div class="sc-row-name">${o.name}</div>
                        <div class="sc-row-sub">
                          <span>${kt(o)}</span>
                          <span>· ${St(o)}</span>
                          <span>· ${o.entities.length} device${o.entities.length === 1 ? "" : "s"}</span>
                          ${o.skip_active ? r`<span class="sc-pill amber">Skipped ${G(o.skip_date)}</span>` : u}
                          ${o.clamp_warning ? r`<span class="sc-pill amber">Clamp warning</span>` : u}
                        </div>
                      </button>

                      ${g ? r`
                            <button
                              class="sc-skip-btn ${o.skip_active ? "active" : ""}"
                              title=${o.skip_active ? "Clear skip" : "Skip next run"}
                              @click=${() => o.skip_active ? s.onClearSkip(o) : s.onRequestSkip(o)}
                            >
                              <ha-icon
                                icon=${o.skip_active ? "mdi:calendar-check" : "mdi:skip-next-circle-outline"}
                              ></ha-icon>
                              <span>${o.skip_active ? "Undo" : "Skip"}</span>
                            </button>
                          ` : u}
                    </div>
                  `;
    })}
              </div>
            </div>
          `
  )}

    ${t.deleted_schedules.length > 0 ? r`
          <div class="sc-drawer">
            <button class="sc-drawer-hdr" @click=${s.onToggleDeletedDrawer}>
              <span>Deleted Automations (${t.deleted_schedules.length})</span>
              <ha-icon icon=${e.deletedOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
            ${e.deletedOpen ? r`
                  <div class="sc-drawer-body">
                    ${t.permissions.can_admin_actions ? r`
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
    (a) => r`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${a.name}</strong>
                            <div class="sc-meta">${a.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${t.permissions.can_edit ? r`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => s.onRestoreDeleted(a.id)}
                                  >
                                    Restore
                                  </button>
                                ` : u}
                            ${t.permissions.can_admin_actions ? r`
                                  <button
                                    class="ss-btn danger sm"
                                    @click=${() => s.onPurgeDeleted(a.id)}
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
      <button class="sc-drawer-hdr" @click=${s.onToggleLogDrawer}>
        <span>Recent Run Log (${t.run_log.length})</span>
        <ha-icon icon=${e.logOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
      </button>
      ${e.logOpen ? r`
            <div class="sc-drawer-body">
              ${t.run_log.length === 0 ? r`<div class="sc-meta">No runs logged yet.</div>` : t.run_log.slice(0, 20).map(
    (a) => r`
                      <div class="sc-drawer-row">
                        <div>
                          <strong>${a.schedule_name}</strong>
                          <span class="sc-meta"> · ${a.leg}/${a.action}</span>
                          ${a.shadow ? r`<span class="sc-pill amber">Shadow</span>` : u}
                          ${a.skipped ? r`<span class="sc-pill">Skipped</span>` : u}
                        </div>
                        <span class="sc-meta">${At(a.timestamp)}</span>
                      </div>
                    `
  )}
            </div>
          ` : u}
    </div>
  `;
}
const Ct = [
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" }
], Et = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Dt(t, e, s) {
  const i = !t.permissions.can_admin_actions, n = Object.entries(t.rescue_lamps), a = (o) => {
    var l;
    const d = o.target, c = (l = d.files) == null ? void 0 : l[0];
    d.value = "", c && c.text().then((g) => {
      const p = JSON.parse(g);
      if (!p || typeof p != "object" || !Array.isArray(p.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(p);
    }).catch(() => s.onError("Could not parse JSON backup file."));
  };
  return r`
    <div class="st-grid">
      ${i ? r`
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
          ${Ct.map(
    (o) => r`
              <div class="ed-field">
                <label>${o.label}</label>
                <input
                  class="ed-input"
                  type="time"
                  .value=${e.buckets[o.key]}
                  ?disabled=${i}
                  @change=${(d) => s.onPatchBucket(o.key, d.target.value)}
                />
              </div>
            `
  )}
        </div>
      </div>

      <!-- 4 Rainbow Kelvin Preset Sliders -->
      <div class="ed-card">
        <div class="ed-card-title">
          <ha-icon icon="mdi:palette-outline"></ha-icon>
          <span>Colour Temperature Presets</span>
        </div>
        ${Et.map(
    (o) => r`
            <div class="ed-field">
              <div class="ed-inline">
                <label>${o.label}</label>
                <strong>${e.presets[o.key]} K</strong>
              </div>
              <input
                class="ss-kelvin-slider"
                type="range"
                min="2000"
                max="6500"
                step="50"
                .value=${String(e.presets[o.key])}
                ?disabled=${i}
                @input=${(d) => s.onPatchPreset(o.key, Number(d.target.value))}
              />
            </div>
          `
  )}
      </div>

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
              @change=${(o) => s.onPatchSettings({
    default_transition: Number(o.target.value)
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
              @change=${(o) => s.onPatchSettings({
    fade_step_seconds: Number(o.target.value)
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
              @change=${(o) => s.onPatchSettings({
    fade_override_tolerance_pct: Number(o.target.value)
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
              @change=${(o) => s.onPatchSettings({
    rescue_off_dwell_seconds: Number(o.target.value)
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
            @change=${(o) => s.onPatchSettings({ enable_sun_triggers: o.target.checked })}
          />
        </label>
        <label class="ed-inline" style="cursor:pointer;">
          <span class="ed-row-label">Include all switches (not only outlet smart plugs)</span>
          <input
            type="checkbox"
            .checked=${e.include_all_switches}
            ?disabled=${i}
            @change=${(o) => s.onPatchSettings({ include_all_switches: o.target.checked })}
          />
        </label>
        <label class="ed-inline" style="cursor:pointer;">
          <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
          <input
            type="checkbox"
            .checked=${e.fade_rescue_enabled}
            ?disabled=${i}
            @change=${(o) => s.onPatchSettings({ fade_rescue_enabled: o.target.checked })}
          />
        </label>

        ${i ? u : r`
              <div style="display:flex; justify-content:flex-end;">
                <button type="button" class="ss-btn primary" @click=${s.onSaveSettings}>
                  <ha-icon icon="mdi:content-save-outline"></ha-icon>
                  <span>Save Settings</span>
                </button>
              </div>
            `}
      </div>

      <!-- Hidden Devices Opt-Out -->
      <div class="ed-card">
        <div class="ed-card-title">
          <ha-icon icon="mdi:eye-off-outline"></ha-icon>
          <span>Hidden Devices (${t.devices.hidden_devices.length})</span>
        </div>

        ${!i && t.devices.devices.length > 0 ? r`
              <div class="ed-field">
                <label>Hide a device from the Device Picker</label>
                <select
                  class="ed-select"
                  @change=${(o) => {
    const d = o.target;
    d.value && (s.onHideEntity(d.value), d.value = "");
  }}
                >
                  <option value="">Select a device to hide…</option>
                  ${t.devices.devices.map(
    (o) => r`<option value=${o.entity_id}>${o.name} (${o.entity_id})</option>`
  )}
                </select>
              </div>
            ` : u}

        ${t.devices.hidden_devices.length === 0 ? r`<div class="sc-meta">No hidden devices.</div>` : r`
              <div class="dp-grid">
                ${t.devices.hidden_devices.map(
    (o) => r`
                    <button
                      type="button"
                      class="dp-chip"
                      ?disabled=${i}
                      @click=${() => s.onUnhideEntity(o.entity_id)}
                      title="Click to restore to Device Picker"
                    >
                      <span>${o.name}</span>
                      <span class="dp-chip-tag">Unhide</span>
                    </button>
                  `
  )}
              </div>
            `}
      </div>

      <!-- Fade-Out Brightness Rescue -->
      <div class="ed-card">
        <div class="ed-inline">
          <div class="ed-card-title">
            <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
            <span>Fade-Out Rescue Lamps (${n.length})</span>
          </div>
          ${!i && n.length > 0 ? r`
                <button type="button" class="ss-btn danger sm" @click=${() => s.onClearRescue()}>
                  Clear All
                </button>
              ` : u}
        </div>
        ${n.length === 0 ? r`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>` : n.map(
    ([o, d]) => r`
                <div class="sc-drawer-row">
                  <div>
                    <strong>${o}</strong>
                    <span class="sc-meta">
                      · ${d.brightness_pct}%${d.color_temp_kelvin ? ` · ${d.color_temp_kelvin} K` : ""}
                    </span>
                  </div>
                  ${i ? u : r`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => s.onClearRescue(o)}
                        >
                          Clear
                        </button>
                      `}
                </div>
              `
  )}
      </div>

      <!-- Admin JSON Backup & Restore -->
      ${i ? u : r`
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
                    @change=${a}
                  />
                </label>
              </div>
            </div>
          `}
    </div>
  `;
}
const Ot = oe`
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
function Tt(t, e, s, i) {
  const n = Ue(t.sun_times.date), a = n.find((h) => h.key === e), o = vt(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts
  ), d = $(t.sun_times.sunrise), c = $(t.sun_times.sunset), l = d !== null ? d / 1440 * 100 : null, g = c !== null ? c / 1440 * 100 : null, p = /* @__PURE__ */ new Date(), f = a != null && a.isToday ? (p.getHours() * 60 + p.getMinutes()) / 1440 * 100 : null;
  return r`
    <div class="tl-days">
      ${n.map(
    (h) => r`
          <button
            class="tl-day-btn ${h.key === e ? "active" : ""}"
            @click=${() => s(h.key)}
          >
            <span>${h.label}</span>
            <small>${h.isToday ? "Today" : h.shortDate}</small>
          </button>
        `
  )}
    </div>

    <div class="tl-legend">
      <span>Sunrise ${t.sun_times.sunrise}</span>
      <span>Sunset ${t.sun_times.sunset}</span>
      ${f !== null ? r`<span>Red line = Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${l !== null ? r`<div class="tl-marker" style="left:${l}%" title="Sunrise ${t.sun_times.sunrise}"></div>` : u}
      ${g !== null ? r`<div class="tl-marker" style="left:${g}%" title="Sunset ${t.sun_times.sunset}"></div>` : u}
      ${f !== null ? r`<div class="tl-marker now" style="left:${f}%" title="Now"></div>` : u}

      ${o.length === 0 ? r`<div class="ss-empty">No enabled schedules on ${(a == null ? void 0 : a.label) ?? e}.</div>` : r`
            <div class="tl-lanes">
              ${o.map((h) => {
    const v = h.schedule.action === "off" ? "144, 164, 174" : Re(h.schedule.color_temp || 3e3), y = `left:${h.leftPct}%; width:${h.widthPct}%; background:rgba(${v}, 0.28); border-color:rgba(${v}, 0.72);`;
    return r`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${h.schedule.name}</strong>
                        ${h.oneOffLabel ? r` <span class="sc-pill">${h.oneOffLabel}</span>` : u}
                        ${h.isOvernightTail ? r` <span class="sc-meta">(overnight)</span>` : u}
                        ${h.hasConflict ? r` <span class="sc-pill amber">Conflict</span>` : u}
                      </span>
                      <span class="sc-meta">${h.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${h.hasConflict ? "conflict" : ""}"
                        style=${y}
                        title="${h.schedule.name}: ${h.timeRangeLabel} — tap to edit"
                        @click=${() => i(h.schedule)}
                      >
                        ${h.fadeInPct > 0 ? r`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, h.fadeInPct / Math.max(h.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${v}, 0.05), rgba(${v}, 0.55));"
                            ></span>` : u}
                        ${h.fadeOutPct > 0 ? r`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, h.fadeOutPct / Math.max(h.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${v}, 0.55), rgba(${v}, 0.05));"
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
var Mt = Object.defineProperty, Nt = Object.getOwnPropertyDescriptor, b = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Nt(e, s) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Mt(e, s, n), n;
};
let m = class extends D {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:schedule-studio-card"
    }, this.compact = !1, this._studio = null, this._tab = "schedules", this._selectedDay = "mon", this._draft = null, this._editingSavedId = null, this._deviceSearch = "", this._settingsDraft = null, this._deletedOpen = !1, this._logOpen = !1, this._conflictsOpen = !1, this._toast = null, this._skipModal = null, this._previewModal = null, this._importModal = null, this._unsub = null, this._subscribedConn = null, this._subscribing = !1;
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
    this.config = { ...t }, this.compact = !!t.compact, t.default_tab && !(t.hide_settings && t.default_tab === "settings") && (this._tab = t.default_tab);
  }
  getCardSize() {
    return this.compact ? 5 : 8;
  }
  connectedCallback() {
    super.connectedCallback(), this._ensureSubscribed();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._teardownSub();
  }
  updated() {
    var t;
    (t = this.hass) != null && t.connection && this._subscribedConn !== this.hass.connection && !this._subscribing && this._ensureSubscribed();
  }
  _teardownSub() {
    this._unsub && (this._unsub(), this._unsub = null), this._subscribedConn = null;
  }
  async _ensureSubscribed() {
    var e;
    const t = (e = this.hass) == null ? void 0 : e.connection;
    if (!(!t || this._subscribing || this._subscribedConn === t)) {
      this._teardownSub(), this._subscribing = !0;
      try {
        this._unsub = await t.subscribeMessage(
          (s) => {
            const i = this._studio === null;
            this._studio = s, i && (this._selectedDay = ue(s.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(s.settings));
          },
          { type: "schedule_studio/subscribe" }
        ), this._subscribedConn = t;
      } catch (s) {
        this._showToast("error", `Failed to connect to Schedule Studio: ${this._errText(s)}`);
      } finally {
        this._subscribing = !1;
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
    this._studio && (this._draft = ie(this._studio.settings, this._studio.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._tab = "editor");
  }
  _openEditSchedule(t) {
    this._draft = structuredClone(t), this._editingSavedId = t.id, this._deviceSearch = "", this._tab = "editor";
  }
  async _saveDraft() {
    if (!this._draft) return;
    const t = { ...this._draft, name: this._draft.name.trim() || "Untitled Schedule" }, e = await this._send({
      type: "schedule_studio/upsert_schedule",
      schedule: t
    });
    e && (this._draft = null, this._editingSavedId = null, this._tab = "schedules", this._showToast("info", `Saved "${e.schedule.name}".`));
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
    var n;
    const t = await this._send({
      type: "schedule_studio/export_json"
    });
    if (!t) return;
    const e = new Blob([JSON.stringify(t.backup, null, 2)], { type: "application/json" }), s = URL.createObjectURL(e), i = document.createElement("a");
    i.href = s, i.download = `schedule-studio-backup-${((n = this._studio) == null ? void 0 : n.sun_times.date) ?? "export"}.json`, i.click(), URL.revokeObjectURL(s);
  }
  _renderHeaderBanners(t) {
    return r`
      <div class="ss-banners">
        ${t.options.shadow_mode ? r`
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

        ${t.conflicts.length > 0 ? r`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <div>
                    <strong>
                      ${t.conflicts.length} schedule conflict${t.conflicts.length === 1 ? "" : "s"} detected
                    </strong>
                    ${this._conflictsOpen ? r`
                          <ul class="ss-conflict-list">
                            ${t.conflicts.map((e) => r`<li>${e.message}</li>`)}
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

        ${t.active_fades.length > 0 ? r`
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
                ${t.permissions.can_edit ? r`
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

        ${this._toast ? r`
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
      return r`
        <div class="ss-modal-backdrop" @click=${() => this._skipModal = null}>
          <div class="ss-modal" @click=${(e) => e.stopPropagation()}>
            <h3>Skip Next Run?</h3>
            <p><strong>${t.name}</strong> — ${$t(t)}</p>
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
      return r`
        <div class="ss-modal-backdrop" @click=${() => this._previewModal = null}>
          <div class="ss-modal" @click=${(s) => s.stopPropagation()}>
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
      return r`
        <div class="ss-modal-backdrop" @click=${() => this._importModal = null}>
          <div class="ss-modal" @click=${(s) => s.stopPropagation()}>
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
        s && (this._settingsDraft = null, this._showToast("info", `Imported ${s.imported_count} schedules.`));
      }}
              >
                Replace &amp; Import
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
    ], i = t && (this._draft ?? ie(t.settings, t.sun_times.date)), n = t && this._editingSavedId ? t.schedules.find((a) => a.id === this._editingSavedId) ?? null : null;
    return r`
      <ha-card>
        <div class="ss-header">
          <div class="ss-title">
            <ha-icon icon="mdi:calendar-clock"></ha-icon>
            <span>${this.config.title || "Schedule Studio"}</span>
          </div>
        </div>

        <div class="ss-tabs" role="tablist">
          ${s.map(
      (a) => r`
              <button
                type="button"
                role="tab"
                aria-selected=${this._tab === a.id}
                class="ss-tab ${this._tab === a.id ? "active" : ""}"
                @click=${() => {
        a.id === "editor" && !this._draft && t && (this._draft = ie(t.settings, t.sun_times.date), this._editingSavedId = null), a.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._tab = a.id;
      }}
              >
                <ha-icon icon=${a.icon}></ha-icon>
                <span>${a.label}</span>
              </button>
            `
    )}
        </div>

        ${t ? this._renderHeaderBanners(t) : u}

        <div class="ss-body">
          ${t ? this._tab === "schedules" ? Pt(
      t,
      { deletedOpen: this._deletedOpen, logOpen: this._logOpen },
      {
        onNewSchedule: () => this._openNewSchedule(),
        onEditSchedule: (a) => this._openEditSchedule(a),
        onToggleEnabled: (a) => void this._send({
          type: "schedule_studio/set_enabled",
          schedule_id: a.id,
          enabled: !a.enabled
        }),
        onRequestSkip: (a) => {
          this._skipModal = a;
        },
        onClearSkip: (a) => void this._send({
          type: "schedule_studio/clear_skip",
          schedule_id: a.id
        }),
        onToggleDeletedDrawer: () => {
          this._deletedOpen = !this._deletedOpen;
        },
        onToggleLogDrawer: () => {
          this._logOpen = !this._logOpen;
        },
        onRestoreDeleted: (a) => void this._send({
          type: "schedule_studio/restore_schedule",
          schedule_id: a
        }),
        onPurgeDeleted: (a) => void this._send(
          a ? { type: "schedule_studio/purge_deleted", schedule_id: a } : { type: "schedule_studio/purge_deleted" }
        )
      }
    ) : this._tab === "timeline" ? Tt(
      t,
      this._selectedDay,
      (a) => {
        this._selectedDay = a;
      },
      (a) => this._openEditSchedule(a)
    ) : this._tab === "editor" && i ? wt(t, i, n, this._deviceSearch, {
      onPatchDraft: (a) => {
        this._draft = { ...i, ...a };
      },
      onDeviceSearch: (a) => {
        this._deviceSearch = a;
      },
      onSave: () => void this._saveDraft(),
      onCancel: () => {
        this._draft = null, this._editingSavedId = null, this._tab = "schedules";
      },
      onDuplicate: async (a) => {
        const o = await this._send({
          type: "schedule_studio/duplicate_schedule",
          schedule_id: a
        });
        o && this._openEditSchedule(o.schedule);
      },
      onPreview: (a, o) => {
        t.options.shadow_mode ? this._previewModal = { scheduleId: a, leg: o } : this._executePreview(a, o);
      },
      onDelete: async (a) => {
        await this._send({
          type: "schedule_studio/soft_delete_schedule",
          schedule_id: a
        }) && (this._draft = null, this._editingSavedId = null, this._tab = "schedules");
      }
    }) : Dt(
      t,
      this._settingsDraft ?? structuredClone(t.settings),
      {
        onPatchSettings: (a) => {
          const o = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = { ...o, ...a };
        },
        onPatchBucket: (a, o) => {
          const d = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...d,
            buckets: { ...d.buckets, [a]: o }
          };
        },
        onPatchPreset: (a, o) => {
          const d = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...d,
            presets: { ...d.presets, [a]: o }
          };
        },
        onSaveSettings: async () => {
          if (!this._settingsDraft) return;
          await this._send({
            type: "schedule_studio/update_settings",
            settings: this._settingsDraft
          }) && this._showToast("info", "Settings saved.");
        },
        onHideEntity: async (a) => {
          const o = Array.from(
            /* @__PURE__ */ new Set([...t.settings.hidden_entities, a])
          );
          await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: o }
          }), this._settingsDraft = null;
        },
        onUnhideEntity: async (a) => {
          const o = t.settings.hidden_entities.filter((d) => d !== a);
          await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: o }
          }), this._settingsDraft = null;
        },
        onClearRescue: (a) => void this._send(
          a ? { type: "schedule_studio/clear_rescue", entity_id: a } : { type: "schedule_studio/clear_rescue" }
        ),
        onExportJson: () => void this._exportJson(),
        onImportJson: (a) => {
          this._importModal = a;
        },
        onError: (a) => this._showToast("error", a)
      }
    ) : r`<div class="ss-empty">Connecting to Schedule Studio…</div>`}
        </div>
      </ha-card>
      ${this._renderModals()}
    `;
  }
};
m.styles = Ot;
b([
  k({ attribute: !1 })
], m.prototype, "hass", 2);
b([
  k({ attribute: !1 })
], m.prototype, "config", 2);
b([
  k({ type: Boolean, reflect: !0 })
], m.prototype, "compact", 2);
b([
  _()
], m.prototype, "_studio", 2);
b([
  _()
], m.prototype, "_tab", 2);
b([
  _()
], m.prototype, "_selectedDay", 2);
b([
  _()
], m.prototype, "_draft", 2);
b([
  _()
], m.prototype, "_editingSavedId", 2);
b([
  _()
], m.prototype, "_deviceSearch", 2);
b([
  _()
], m.prototype, "_settingsDraft", 2);
b([
  _()
], m.prototype, "_deletedOpen", 2);
b([
  _()
], m.prototype, "_logOpen", 2);
b([
  _()
], m.prototype, "_conflictsOpen", 2);
b([
  _()
], m.prototype, "_toast", 2);
b([
  _()
], m.prototype, "_skipModal", 2);
b([
  _()
], m.prototype, "_previewModal", 2);
b([
  _()
], m.prototype, "_importModal", 2);
m = b([
  ce("schedule-studio-card")
], m);
let F = class extends D {
  constructor() {
    super(...arguments), this.narrow = !1;
  }
  render() {
    return r`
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
F.styles = oe`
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
b([
  k({ attribute: !1 })
], F.prototype, "hass", 2);
b([
  k({ type: Boolean })
], F.prototype, "narrow", 2);
F = b([
  ce("schedule-studio-panel")
], F);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  m as ScheduleStudioCard,
  F as ScheduleStudioPanel
};
