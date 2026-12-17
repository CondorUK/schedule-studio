/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ee = globalThis, ue = ee.ShadowRoot && (ee.ShadyCSS === void 0 || ee.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, he = Symbol(), xe = /* @__PURE__ */ new WeakMap();
let Ue = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== he) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (ue && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = xe.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && xe.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Xe = (t) => new Ue(typeof t == "string" ? t : t + "", void 0, he), ge = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, n, o) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + t[o + 1], t[0]);
  return new Ue(s, t, he);
}, Qe = (t, e) => {
  if (ue) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), n = ee.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, t.appendChild(i);
  }
}, we = ue ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return Xe(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: et, defineProperty: tt, getOwnPropertyDescriptor: st, getOwnPropertyNames: it, getOwnPropertySymbols: nt, getPrototypeOf: at } = Object, C = globalThis, ke = C.trustedTypes, ot = ke ? ke.emptyScript : "", oe = C.reactiveElementPolyfillSupport, F = (t, e) => t, te = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? ot : null;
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
} }, be = (t, e) => !et(t, e), Se = { attribute: !0, type: String, converter: te, reflect: !1, useDefault: !1, hasChanged: be };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), C.litPropertyMetadata ?? (C.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let U = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = Se) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(e, i, s);
      n !== void 0 && tt(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: n, set: o } = st(this.prototype, e) ?? { get() {
      return this[s];
    }, set(a) {
      this[s] = a;
    } };
    return { get: n, set(a) {
      const d = n == null ? void 0 : n.call(this);
      o == null || o.call(this, a), this.requestUpdate(e, d, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Se;
  }
  static _$Ei() {
    if (this.hasOwnProperty(F("elementProperties"))) return;
    const e = at(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(F("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(F("properties"))) {
      const s = this.properties, i = [...it(s), ...nt(s)];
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
      for (const n of i) s.unshift(we(n));
    } else e !== void 0 && s.push(we(e));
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
    return Qe(e, this.constructor.elementStyles), e;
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
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const a = (((o = i.converter) == null ? void 0 : o.toAttribute) !== void 0 ? i.converter : te).toAttribute(s, i.type);
      this._$Em = e, a == null ? this.removeAttribute(n) : this.setAttribute(n, a), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var o, a;
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const d = i.getPropertyOptions(n), r = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((o = d.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? d.converter : te;
      this._$Em = n;
      const l = r.fromAttribute(s, d.type);
      this[n] = l ?? ((a = this._$Ej) == null ? void 0 : a.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, n = !1, o) {
    var a;
    if (e !== void 0) {
      const d = this.constructor;
      if (n === !1 && (o = this[e]), i ?? (i = d.getPropertyOptions(e)), !((i.hasChanged ?? be)(o, s) || i.useDefault && i.reflect && o === ((a = this._$Ej) == null ? void 0 : a.get(e)) && !this.hasAttribute(d._$Eu(e, i)))) return;
      this.C(e, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: i, reflect: n, wrapped: o }, a) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, a ?? s ?? this[e]), o !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (s = void 0), this._$AL.set(e, s)), n === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [o, a] of this._$Ep) this[o] = a;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [o, a] of n) {
        const { wrapped: d } = a, r = this[o];
        d !== !0 || this._$AL.has(o) || r === void 0 || this.C(o, void 0, a, r);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((n) => {
        var o;
        return (o = n.hostUpdate) == null ? void 0 : o.call(n);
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
U.elementStyles = [], U.shadowRootOptions = { mode: "open" }, U[F("elementProperties")] = /* @__PURE__ */ new Map(), U[F("finalized")] = /* @__PURE__ */ new Map(), oe == null || oe({ ReactiveElement: U }), (C.reactiveElementVersions ?? (C.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const B = globalThis, Me = (t) => t, se = B.trustedTypes, Ae = se ? se.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Le = "$lit$", A = `lit$${Math.random().toFixed(9).slice(2)}$`, je = "?" + A, rt = `<${je}>`, R = document, K = () => R.createComment(""), W = (t) => t === null || typeof t != "object" && typeof t != "function", fe = Array.isArray, lt = (t) => fe(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", re = `[ 	
\f\r]`, H = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ce = /-->/g, Pe = />/g, T = RegExp(`>|${re}(?:([^\\s"'>=/]+)(${re}*=${re}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ee = /'/g, Oe = /"/g, Ie = /^(?:script|style|textarea|title)$/i, ct = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), c = ct(1), L = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Te = /* @__PURE__ */ new WeakMap(), D = R.createTreeWalker(R, 129);
function He(t, e) {
  if (!fe(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ae !== void 0 ? Ae.createHTML(e) : e;
}
const dt = (t, e) => {
  const s = t.length - 1, i = [];
  let n, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = H;
  for (let d = 0; d < s; d++) {
    const r = t[d];
    let l, g, b = -1, h = 0;
    for (; h < r.length && (a.lastIndex = h, g = a.exec(r), g !== null); ) h = a.lastIndex, a === H ? g[1] === "!--" ? a = Ce : g[1] !== void 0 ? a = Pe : g[2] !== void 0 ? (Ie.test(g[2]) && (n = RegExp("</" + g[2], "g")), a = T) : g[3] !== void 0 && (a = T) : a === T ? g[0] === ">" ? (a = n ?? H, b = -1) : g[1] === void 0 ? b = -2 : (b = a.lastIndex - g[2].length, l = g[1], a = g[3] === void 0 ? T : g[3] === '"' ? Oe : Ee) : a === Oe || a === Ee ? a = T : a === Ce || a === Pe ? a = H : (a = T, n = void 0);
    const f = a === T && t[d + 1].startsWith("/>") ? " " : "";
    o += a === H ? r + rt : b >= 0 ? (i.push(l), r.slice(0, b) + Le + r.slice(b) + A + f) : r + A + (b === -2 ? d : f);
  }
  return [He(t, o + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class J {
  constructor({ strings: e, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let o = 0, a = 0;
    const d = e.length - 1, r = this.parts, [l, g] = dt(e, s);
    if (this.el = J.createElement(l, i), D.currentNode = this.el.content, s === 2 || s === 3) {
      const b = this.el.content.firstChild;
      b.replaceWith(...b.childNodes);
    }
    for (; (n = D.nextNode()) !== null && r.length < d; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const b of n.getAttributeNames()) if (b.endsWith(Le)) {
          const h = g[a++], f = n.getAttribute(b).split(A), p = /([.?@])?(.*)/.exec(h);
          r.push({ type: 1, index: o, name: p[2], strings: f, ctor: p[1] === "." ? ut : p[1] === "?" ? ht : p[1] === "@" ? gt : ie }), n.removeAttribute(b);
        } else b.startsWith(A) && (r.push({ type: 6, index: o }), n.removeAttribute(b));
        if (Ie.test(n.tagName)) {
          const b = n.textContent.split(A), h = b.length - 1;
          if (h > 0) {
            n.textContent = se ? se.emptyScript : "";
            for (let f = 0; f < h; f++) n.append(b[f], K()), D.nextNode(), r.push({ type: 2, index: ++o });
            n.append(b[h], K());
          }
        }
      } else if (n.nodeType === 8) if (n.data === je) r.push({ type: 2, index: o });
      else {
        let b = -1;
        for (; (b = n.data.indexOf(A, b + 1)) !== -1; ) r.push({ type: 7, index: o }), b += A.length - 1;
      }
      o++;
    }
  }
  static createElement(e, s) {
    const i = R.createElement("template");
    return i.innerHTML = e, i;
  }
}
function j(t, e, s = t, i) {
  var a, d;
  if (e === L) return e;
  let n = i !== void 0 ? (a = s._$Co) == null ? void 0 : a[i] : s._$Cl;
  const o = W(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== o && ((d = n == null ? void 0 : n._$AO) == null || d.call(n, !1), o === void 0 ? n = void 0 : (n = new o(t), n._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (e = j(t, n._$AS(t, e.values), n, i)), e;
}
class pt {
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? R).importNode(s, !0);
    D.currentNode = n;
    let o = D.nextNode(), a = 0, d = 0, r = i[0];
    for (; r !== void 0; ) {
      if (a === r.index) {
        let l;
        r.type === 2 ? l = new Y(o, o.nextSibling, this, e) : r.type === 1 ? l = new r.ctor(o, r.name, r.strings, this, e) : r.type === 6 && (l = new bt(o, this, e)), this._$AV.push(l), r = i[++d];
      }
      a !== (r == null ? void 0 : r.index) && (o = D.nextNode(), a++);
    }
    return D.currentNode = R, n;
  }
  p(e) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, s), s += i.strings.length - 2) : i._$AI(e[s])), s++;
  }
}
class Y {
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
    e = j(this, e, s), W(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== L && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : lt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && W(this._$AH) ? this._$AA.nextSibling.data = e : this.T(R.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var o;
    const { values: s, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = J.createElement(He(i.h, i.h[0]), this.options)), i);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === n) this._$AH.p(s);
    else {
      const a = new pt(n, this), d = a.u(this.options);
      a.p(s), this.T(d), this._$AH = a;
    }
  }
  _$AC(e) {
    let s = Te.get(e.strings);
    return s === void 0 && Te.set(e.strings, s = new J(e)), s;
  }
  k(e) {
    fe(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const o of e) n === s.length ? s.push(i = new Y(this.O(K()), this.O(K()), this, this.options)) : i = s[n], i._$AI(o), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const n = Me(e).nextSibling;
      Me(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class ie {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, i, n, o) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = n, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(e, s = this, i, n) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = j(this, e, s, 0), a = !W(e) || e !== this._$AH && e !== L, a && (this._$AH = e);
    else {
      const d = e;
      let r, l;
      for (e = o[0], r = 0; r < o.length - 1; r++) l = j(this, d[i + r], s, r), l === L && (l = this._$AH[r]), a || (a = !W(l) || l !== this._$AH[r]), l === u ? e = u : e !== u && (e += (l ?? "") + o[r + 1]), this._$AH[r] = l;
    }
    a && !n && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class ut extends ie {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class ht extends ie {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class gt extends ie {
  constructor(e, s, i, n, o) {
    super(e, s, i, n, o), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = j(this, e, s, 0) ?? u) === L) return;
    const i = this._$AH, n = e === u && i !== u || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, o = e !== u && (i === u || n);
    n && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class bt {
  constructor(e, s, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    j(this, e);
  }
}
const le = B.litHtmlPolyfillSupport;
le == null || le(J, Y), (B.litHtmlVersions ?? (B.litHtmlVersions = [])).push("3.3.3");
const ft = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const o = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new Y(e.insertBefore(K(), o), o, void 0, s ?? {});
  }
  return n._$AI(t), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const N = globalThis;
class z extends U {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ft(s, this.renderRoot, this.renderOptions);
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
    return L;
  }
}
var Re;
z._$litElement$ = !0, z.finalized = !0, (Re = N.litElementHydrateSupport) == null || Re.call(N, { LitElement: z });
const ce = N.litElementPolyfillSupport;
ce == null || ce({ LitElement: z });
(N.litElementVersions ?? (N.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const me = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const mt = { attribute: !0, type: String, converter: te, reflect: !1, hasChanged: be }, vt = (t = mt, e, s) => {
  const { kind: i, metadata: n } = s;
  let o = globalThis.litPropertyMetadata.get(n);
  if (o === void 0 && globalThis.litPropertyMetadata.set(n, o = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(s.name, t), i === "accessor") {
    const { name: a } = s;
    return { set(d) {
      const r = e.get.call(this);
      e.set.call(this, d), this.requestUpdate(a, r, t, !0, d);
    }, init(d) {
      return d !== void 0 && this.C(a, void 0, t, d), d;
    } };
  }
  if (i === "setter") {
    const { name: a } = s;
    return function(d) {
      const r = this[a];
      e.call(this, d), this.requestUpdate(a, r, t, !0, d);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function P(t) {
  return (e, s) => typeof s == "object" ? vt(t, e, s) : ((i, n, o) => {
    const a = n.hasOwnProperty(o);
    return n.constructor.createProperty(o, i), a ? Object.getOwnPropertyDescriptor(n, o) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function w(t) {
  return P({ ...t, state: !0, attribute: !1 });
}
var _t = Object.defineProperty, yt = Object.getOwnPropertyDescriptor, ve = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? yt(e, s) : e, o = t.length - 1, a; o >= 0; o--)
    (a = t[o]) && (n = (i ? a(e, s, n) : a(n)) || n);
  return i && n && _t(e, s, n), n;
};
let q = class extends z {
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
    return c`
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
q.styles = ge`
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
ve([
  P({ attribute: !1 })
], q.prototype, "hass", 2);
ve([
  P({ attribute: !1 })
], q.prototype, "config", 2);
q = ve([
  me("schedule-studio-card-editor")
], q);
function $t(t) {
  return t.domain === "switch" ? "Plug" : t.supports_color_temp ? "CT" : t.supports_color ? "Color" : t.is_dimmable ? "Dim" : "On/Off";
}
function Fe(t, e) {
  return e ? t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || (t.area_name ?? "").toLowerCase().includes(e) || (t.floor_name ?? "").toLowerCase().includes(e) : !0;
}
function xt(t, e, s, i) {
  const n = !t.available, o = t.available && t.state === "on", a = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", d = t.has_kelvin_bounds ? `${t.entity_id} · ${t.min_color_temp_kelvin}–${t.max_color_temp_kelvin} K` : t.entity_id;
  return c`
    <button
      type="button"
      class="dp-chip ${e ? "selected" : ""} ${n ? "offline" : ""}"
      ?disabled=${s}
      @click=${() => i(t.entity_id)}
      title=${d}
    >
      <span
        class="dp-state-dot ${n ? "offline" : o ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${a} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${t.name}</span>
      ${n ? c`<span class="dp-chip-tag offline">${e ? "Included · Offline" : "Offline · Tap to add"}</span>` : c`<span class="dp-chip-tag">${$t(t)}</span>`}
    </button>
  `;
}
function Be(t, e, s, i) {
  const n = t.map((a) => a.entity_id);
  if (n.length > 0 && n.every((a) => e.has(a))) {
    const a = new Set(n);
    i(s.filter((d) => !a.has(d)));
  } else {
    const a = [...s];
    for (const d of n)
      e.has(d) || a.push(d);
    i(a);
  }
}
function De(t, e, s, i, n, o) {
  const a = t.devices.filter((r) => Fe(r, e));
  if (a.length === 0) return u;
  const d = a.every((r) => s.has(r.entity_id));
  return c`
    <div class="dp-area">
      <div class="dp-area-hdr">
        <span>${t.name}</span>
        ${!n && a.length > 1 ? c`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => Be(a, s, i, o.onSetEntities)}
              >
                ${d ? "Clear" : "All"}
              </button>
            ` : u}
      </div>
      <div class="dp-grid">
        ${a.map(
    (r) => xt(r, s.has(r.entity_id), n, o.onToggleEntity)
  )}
      </div>
    </div>
  `;
}
function wt(t, e, s, i, n) {
  const o = s.trim().toLowerCase(), a = new Set(e), d = new Set(t.devices.devices.map((l) => l.entity_id)), r = e.filter((l) => !d.has(l));
  return c`
    <div class="ed-card">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${e.length})</span>
        </div>
        ${!i && e.length > 0 ? c`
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

      ${r.length > 0 ? c`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${r.map(
    (l) => c`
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

      ${t.devices.devices.length === 0 ? c`<div class="ss-empty">No lights or smart plugs discovered.</div>` : t.devices.grouping === "floor" ? t.devices.groups.map((l) => {
    const g = l.areas.flatMap((h) => h.devices).filter((h) => Fe(h, o));
    if (g.length === 0) return u;
    const b = g.every((h) => a.has(h.entity_id));
    return c`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${l.name}</span>
                    ${!i && g.length > 1 ? c`
                          <button
                            type="button"
                            class="ss-btn sm"
                            @click=${() => Be(g, a, e, n.onSetEntities)}
                          >
                            ${b ? "Clear Floor" : "All Floor"}
                          </button>
                        ` : u}
                  </div>
                  ${l.areas.map(
      (h) => De(h, o, a, e, i, n)
    )}
                </div>
              `;
  }) : t.devices.groups.map(
    (l) => De(l, o, a, e, i, n)
  )}
    </div>
  `;
}
const pe = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], kt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], St = [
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
function x(t) {
  if (!t) return null;
  const e = t.trim();
  if (!/^\d{1,2}:\d{2}$/.test(e)) return null;
  const [s, i] = e.split(":"), n = Number(s), o = Number(i);
  return n < 0 || n > 23 || o < 0 || o > 59 ? null : n * 60 + o;
}
function X(t) {
  const e = Math.max(0, Math.min(1439, Math.round(t))), s = String(Math.floor(e / 60)).padStart(2, "0"), i = String(e % 60).padStart(2, "0");
  return `${s}:${i}`;
}
function Ke(t) {
  return t.fade_type === "fast" || t.fade_duration <= 0 ? 0 : t.fade_duration;
}
function Ne(t) {
  return t <= 0 ? { fade_type: "fast", fade_duration: 0 } : { fade_type: "slow", fade_duration: t };
}
function _e(t, e) {
  return t <= 0 ? e != null ? `Instant (${e}s)` : "Instant" : t < 1 ? `${Math.round(t * 60)}s` : `${t} min`;
}
function V(t) {
  const e = Math.max(1500, Math.min(9e3, t));
  if (e <= 6500) {
    const o = (e - 1500) / 5e3, a = Math.round(255 - Math.max(0, o - 0.65) * 40), d = Math.round(120 + Math.min(1, o * 1.35) * 125), r = Math.round(35 + Math.pow(o, 1.35) * 220);
    return `${a}, ${d}, ${r}`;
  }
  const s = (e - 6500) / 2500, i = Math.round(241 - s * 70), n = Math.round(245 - s * 35);
  return `${i}, ${n}, 255`;
}
function We(t, e) {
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
function Mt(t, e, s) {
  const i = new Map(s.map((o) => [o.entity_id, o])), n = [];
  for (const o of e) {
    const a = i.get(o);
    !a || !(a.has_kelvin_bounds ?? a.supports_color_temp) || (t < a.min_color_temp_kelvin || t > a.max_color_temp_kelvin) && n.push(a);
  }
  return n;
}
function At(t, e) {
  const s = x(e.morning) ?? 300, i = x(e.afternoon) ?? 720, n = x(e.evening) ?? 960, o = x(e.night) ?? 1260, a = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const d of t) {
    const r = x(d.resolved_start_time ?? d.time) ?? 0;
    let l = "night";
    r >= s && r < i ? l = "morning" : r >= i && r < n ? l = "afternoon" : r >= n && r < o && (l = "evening"), a[l].items.push(d);
  }
  for (const d of Object.values(a))
    d.items.sort(
      (r, l) => (x(r.resolved_start_time ?? r.time) ?? 0) - (x(l.resolved_start_time ?? l.time) ?? 0)
    );
  return [a.morning, a.afternoon, a.evening, a.night].filter(
    (d) => d.items.length > 0
  );
}
function ye(t) {
  const [e, s, i] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, i || 1));
}
function Ct(t) {
  const e = t.getUTCFullYear(), s = String(t.getUTCMonth() + 1).padStart(2, "0"), i = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${s}-${i}`;
}
function Z(t) {
  if (!t || t.length < 10) return "";
  const e = ye(t);
  return `${e.getUTCDate()} ${St[e.getUTCMonth()]}`;
}
function Je(t, e) {
  const s = ye(t);
  return s.setUTCDate(s.getUTCDate() + e), Ct(s);
}
function $e(t) {
  return kt[ye(t).getUTCDay()];
}
function qe(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const i = Je(t, s);
    e.set($e(i), { iso: i, isToday: s === 0 });
  }
  return pe.map((s) => {
    const i = e.get(s.key) ?? { iso: t, isToday: !1 };
    return {
      ...s,
      iso: i.iso,
      isToday: i.isToday,
      shortDate: Z(i.iso)
    };
  });
}
function Pt(t, e, s) {
  const i = e == null ? void 0 : e[s];
  return i ? { sunrise: i.sunrise, sunset: i.sunset } : { sunrise: t.sunrise, sunset: t.sunset };
}
function de(t, e, s, i, n, o, a, d, r) {
  if (t === "time" || !r)
    return x(d ?? e);
  const l = x(t === "sunrise" ? r.sunrise : r.sunset);
  if (l === null) return x(d ?? e);
  const g = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let b = Math.max(0, Math.min(1439, l + g));
  const h = i ? x(n) : null, f = o ? x(a) : null;
  return h !== null && f !== null && h > f || (h !== null && b < h && (b = h), f !== null && b > f && (b = f)), b;
}
function Et(t, e, s, i, n) {
  const a = qe(s).find((p) => p.key === e), d = (a == null ? void 0 : a.iso) ?? s, r = Je(d, -1), l = $e(r), g = n == null ? void 0 : n[d], b = (n == null ? void 0 : n[r]) ?? g, h = /* @__PURE__ */ new Set();
  for (const p of i)
    p.days.includes(e) && (h.add(p.schedule_a_id), h.add(p.schedule_b_id));
  const f = [];
  for (const p of t) {
    if (!p.enabled) continue;
    const _ = de(
      p.trigger_type,
      p.time,
      p.sun_offset,
      p.has_earliest,
      p.earliest_time,
      p.has_latest,
      p.latest_time,
      p.resolved_start_time,
      g
    );
    if (_ === null) continue;
    const v = p.has_off_time && p.action === "on" ? de(
      p.off_trigger_type,
      p.off_time,
      p.off_sun_offset,
      p.off_has_earliest,
      p.off_earliest_time,
      p.off_has_latest,
      p.off_latest_time,
      p.resolved_off_time,
      g
    ) : null, k = v !== null && v < _, m = v !== null ? de(
      p.trigger_type,
      p.time,
      p.sun_offset,
      p.has_earliest,
      p.earliest_time,
      p.has_latest,
      p.latest_time,
      p.resolved_start_time,
      b
    ) : null, S = v !== null && m !== null && v < m, M = p.fade_type === "slow" ? Math.max(0, p.fade_duration) : 0, Ve = p.is_one_off ? p.one_off_date === d : p.days.includes(e), Ge = S && (p.is_one_off ? p.one_off_date === r : p.days.includes(l)), ne = p.is_one_off ? Z(p.one_off_date) : "", ae = h.has(p.id);
    if (Ge && v !== null && v > 0) {
      const E = v / 1440 * 100, I = M > 0 ? Math.min(E, M / 1440 * 100) : 0;
      f.push({
        key: `${p.id}_tail`,
        schedule: p,
        leftPct: 0,
        widthPct: E,
        fadeInPct: 0,
        fadeOutPct: I,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: ae,
        oneOffLabel: ne,
        timeRangeLabel: `00:00 → ${X(v)}`
      });
    }
    if (Ve) {
      const E = _ / 1440 * 100;
      if (v !== null) {
        const I = k ? 1440 : Math.max(_ + 15, v), O = Math.max(1.2, (I - _) / 1440 * 100), Ye = M > 0 ? Math.min(O, M / 1440 * 100) : 0, Ze = !k && M > 0 ? Math.min(O, M / 1440 * 100) : 0;
        f.push({
          key: `${p.id}_head`,
          schedule: p,
          leftPct: E,
          widthPct: Math.min(100 - E, O),
          fadeInPct: Ye,
          fadeOutPct: Ze,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: ae,
          oneOffLabel: ne,
          timeRangeLabel: `${X(_)} → ${X(v)}${k ? " (+1d)" : ""}`
        });
      } else {
        const I = Math.max(20, M), O = Math.min(100 - E, I / 1440 * 100);
        f.push({
          key: `${p.id}_pt`,
          schedule: p,
          leftPct: E,
          widthPct: O,
          fadeInPct: p.action === "on" && M > 0 ? O : 0,
          fadeOutPct: p.action === "off" && M > 0 ? O : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: ae,
          oneOffLabel: ne,
          timeRangeLabel: `${X(_)}${M > 0 ? ` (${_e(M)} fade)` : ""}`
        });
      }
    }
  }
  return f.sort((p, _) => p.leftPct - _.leftPct || p.schedule.name.localeCompare(_.schedule.name)), f;
}
function Q(t, e) {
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
const Ot = [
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
function Tt(t, e) {
  if (!e) return !0;
  for (const s of Ot)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function Dt(t) {
  const {
    skip_date: e,
    skip_mode: s,
    resolved_start_time: i,
    resolved_off_time: n,
    clamp_warning: o,
    next_run: a,
    next_run_leg: d,
    skip_active: r,
    ...l
  } = t;
  return { ...l, name: t.name.trim() || "Untitled Schedule" };
}
function Nt(t) {
  const e = t.resolved_start_time ?? t.time, s = t.resolved_off_time ?? t.off_time;
  return t.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : t.has_off_time && t.action === "on" && s ? `Skipping will suppress the next Start (${e}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${e}.`;
}
const zt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Rt(t) {
  const e = t.is_one_off ? t.one_off_date ? `One-Off (${Z(t.one_off_date)})` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days selected" : `${t.days.length} days/wk`, s = (a, d, r) => a === "time" ? d || "--:--" : `${a === "sunrise" ? "Sunrise" : "Sunset"}${r === 0 ? "" : r > 0 ? `+${r}m` : `${r}m`}`, i = s(t.trigger_type, t.time, t.sun_offset), n = t.action === "on" && t.has_off_time ? `${i} → ${s(t.off_trigger_type, t.off_time, t.off_sun_offset)}` : i, o = `${t.entities.length} device${t.entities.length === 1 ? "" : "s"}`;
  return `${e} · ${n} · ${o}`;
}
function ze(t, e) {
  const s = t.prefix === "off", i = t.allowSun || t.triggerType !== "time", n = (r, l, g) => e({ [s ? l : r]: g }), o = t.hasEarliest ? x(t.earliestTime) : null, a = t.hasLatest ? x(t.latestTime) : null, d = o !== null && a !== null && o > a;
  return c`
    ${i ? c`
          <div class="ss-seg equal">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([r, l, g]) => c`
                <button
                  type="button"
                  class="ss-seg-btn ${t.triggerType === r ? "active amber" : ""}"
                  ?disabled=${t.readonly}
                  @click=${() => n("trigger_type", "off_trigger_type", r)}
                >
                  <ha-icon icon=${g}></ha-icon>
                  <span>${l}</span>
                </button>
              `
  )}
          </div>
        ` : u}

    ${t.triggerType === "time" ? c`
          <div class="ed-field">
            <label>${s ? "Auto-Off Time" : "Start Time"}</label>
            <input
              class="ed-input"
              type="time"
              .value=${t.time}
              ?disabled=${t.readonly}
              @change=${(r) => n("time", "off_time", r.target.value)}
            />
          </div>
        ` : c`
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
              @input=${(r) => n("sun_offset", "off_sun_offset", Number(r.target.value))}
            />
          </div>

          <div class="ed-two-col">
            <div class="ed-field">
              <label class="st-toggle-row">
                <span>Not Before</span>
                <input
                  type="checkbox"
                  class="ss-switch"
                  .checked=${t.hasEarliest}
                  ?disabled=${t.readonly}
                  @change=${(r) => {
    const l = r.target.checked;
    t.prefix === "start" ? e({
      has_earliest: l,
      ...l ? { earliest_time: t.earliestTime || "16:00" } : {}
    }) : e({
      off_has_earliest: l,
      ...l ? { off_earliest_time: t.earliestTime || "16:00" } : {}
    });
  }}
                />
              </label>
              ${t.hasEarliest ? c`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${t.earliestTime || "16:00"}
                      ?disabled=${t.readonly}
                      @change=${(r) => n(
    "earliest_time",
    "off_earliest_time",
    r.target.value || "16:00"
  )}
                    />
                  ` : u}
            </div>

            <div class="ed-field">
              <label class="st-toggle-row">
                <span>Not After</span>
                <input
                  type="checkbox"
                  class="ss-switch"
                  .checked=${t.hasLatest}
                  ?disabled=${t.readonly}
                  @change=${(r) => {
    const l = r.target.checked;
    t.prefix === "start" ? e({
      has_latest: l,
      ...l ? { latest_time: t.latestTime || "20:30" } : {}
    }) : e({
      off_has_latest: l,
      ...l ? { off_latest_time: t.latestTime || "20:30" } : {}
    });
  }}
                />
              </label>
              ${t.hasLatest ? c`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${t.latestTime || "20:30"}
                      ?disabled=${t.readonly}
                      @change=${(r) => n(
    "latest_time",
    "off_latest_time",
    r.target.value || "20:30"
  )}
                    />
                  ` : u}
            </div>
          </div>

          ${d ? c`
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
function Ut(t, e, s, i, n) {
  const o = !t.permissions.can_edit, a = Tt(e, s), d = !!(s && e.id), r = e.action === "off" ? "129, 140, 248" : V(e.color_temp || 3e3), l = Ke(e), g = _e(l, t.settings.default_transition), b = (h) => {
    const f = pe.map((p) => p.key).filter(
      (p) => p === h ? !e.days.includes(h) : e.days.includes(p)
    );
    n.onPatchDraft({ days: f });
  };
  return c`
    ${o ? c`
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
          <div class="ed-card-hdr">
            <div class="ed-card-title">
              <ha-icon icon="mdi:tune"></ha-icon>
              <span>Basics</span>
            </div>
            <label class="ed-inline" style="gap:8px; font-size:0.82rem; cursor:pointer;">
              <span class="ed-row-label">Enabled</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${e.enabled}
                ?disabled=${o}
                @change=${(h) => n.onPatchDraft({ enabled: h.target.checked })}
              />
            </label>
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
              @input=${(h) => n.onPatchDraft({ name: h.target.value })}
            />
          </div>

          <div class="ss-seg equal">
            <button
              type="button"
              class="ss-seg-btn ${e.action === "on" ? "active green" : ""}"
              ?disabled=${o}
              @click=${() => n.onPatchDraft({ action: "on" })}
            >
              <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
              <span>Turn On</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${e.action === "off" ? "active amber" : ""}"
              ?disabled=${o}
              @click=${() => n.onPatchDraft({ action: "off", has_off_time: !1 })}
            >
              <ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>
              <span>Turn Off</span>
            </button>
          </div>

          ${d && !o ? c`
                <div class="ss-chip-row ed-divider">
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    ?disabled=${a}
                    title=${a ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => n.onPreview(e.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${e.has_off_time && e.action === "on" ? c`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${a}
                          title=${a ? "Save changes to preview" : "Run Auto-Off leg now"}
                          @click=${() => n.onPreview(e.id, "off")}
                        >
                          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                          <span>Preview Off</span>
                        </button>
                      ` : u}
                  <button
                    type="button"
                    class="ss-btn ghost sm"
                    @click=${() => n.onDuplicate(e.id)}
                  >
                    <ha-icon icon="mdi:content-copy"></ha-icon>
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    class="ss-btn danger sm"
                    style="margin-left:auto;"
                    @click=${() => n.onDelete(e.id)}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon>
                    <span>Delete</span>
                  </button>
                </div>
                ${a ? c`<div class="sc-meta">Save changes before previewing.</div>` : u}
              ` : u}
        </div>

        <!-- Card 2: Timing & Repeat -->
        <div class="ed-card">
          <div class="ed-card-title">
            <ha-icon icon="mdi:clock-time-four-outline"></ha-icon>
            <span>Timing &amp; Repeat</span>
          </div>

          <div class="ss-seg equal">
            <button
              type="button"
              class="ss-seg-btn ${e.is_one_off ? "" : "active"}"
              ?disabled=${o}
              @click=${() => n.onPatchDraft({ is_one_off: !1 })}
            >
              <ha-icon icon="mdi:repeat"></ha-icon>
              <span>Recurring</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${e.is_one_off ? "active amber" : ""}"
              ?disabled=${o}
              @click=${() => n.onPatchDraft({
    is_one_off: !0,
    one_off_date: e.one_off_date || t.sun_times.date
  })}
            >
              <ha-icon icon="mdi:calendar-today"></ha-icon>
              <span>One-Off</span>
            </button>
          </div>

          ${e.is_one_off ? c`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${e.one_off_date || t.sun_times.date}
                    ?disabled=${o}
                    @change=${(h) => n.onPatchDraft({
    one_off_date: h.target.value || t.sun_times.date
  })}
                  />
                </div>
              ` : c`
                <div class="ed-field">
                  <label>Days</label>
                  <div class="ed-days">
                    ${pe.map(
    (h) => c`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(h.key) ? "active" : ""}"
                          ?disabled=${o}
                          aria-label=${h.label}
                          @click=${() => b(h.key)}
                        >
                          ${h.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${ze(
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
    n.onPatchDraft
  )}

          ${e.action === "on" ? c`
                <div class="ed-divider">
                  <label class="st-toggle-row">
                    <span class="ed-row-label" style="font-weight:600; color:var(--primary-text-color);">
                      Paired Auto-Off
                    </span>
                    <input
                      type="checkbox"
                      class="ss-switch"
                      .checked=${e.has_off_time}
                      ?disabled=${o}
                      @change=${(h) => n.onPatchDraft({
    has_off_time: h.target.checked,
    off_time: e.off_time || "22:30"
  })}
                    />
                  </label>
                  ${e.has_off_time ? c`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${ze(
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

          ${(() => {
    const h = l <= 0 ? 0 : Math.max(1, Math.round(l));
    return c`
              <div class="ed-field">
                <div class="ed-inline">
                  <label>Fade</label>
                  <strong class="ss-tabular">${g}</strong>
                </div>
                <div class="ss-seg equal">
                  ${[
      [0, "Instant"],
      [0.25, "15s"],
      [0.5, "30s"],
      [5, "5m"],
      [15, "15m"],
      [60, "60m"]
    ].map(
      ([f, p]) => c`
                      <button
                        type="button"
                        class="ss-seg-btn ${l === f ? f === 0 ? "active" : "active amber" : ""}"
                        ?disabled=${o}
                        @click=${() => n.onPatchDraft(Ne(f))}
                      >
                        <span>${p}</span>
                      </button>
                    `
    )}
                </div>
                <input
                  class="ss-range"
                  type="range"
                  min="0"
                  max="60"
                  step="1"
                  .value=${String(h)}
                  ?disabled=${o}
                  @input=${(f) => n.onPatchDraft(Ne(Number(f.target.value)))}
                />
              </div>
            `;
  })()}

          ${e.action === "on" ? c`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong class="ss-tabular">${e.brightness}%</strong>
                  </div>
                  <div
                    class="ss-glow-slider ${o ? "disabled" : ""}"
                    style="--glow-rgb: ${r};"
                  >
                    <div class="ss-glow-fill" style="width:${e.brightness}%;"></div>
                    <div class="ss-glow-overlay">
                      <span
                        class="ss-glow-overlay-left"
                        style="color:${e.brightness > 32 ? "#141821" : "var(--primary-text-color)"};"
                      >
                        <ha-icon icon="mdi:brightness-6"></ha-icon>
                        <span>Brightness</span>
                      </span>
                      <span
                        style="color:${e.brightness > 82 ? "#141821" : "var(--primary-text-color)"};"
                      >
                        ${e.brightness}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      step="1"
                      aria-label="Target Brightness"
                      .value=${String(e.brightness)}
                      ?disabled=${o}
                      @input=${(h) => n.onPatchDraft({ brightness: Number(h.target.value) })}
                    />
                  </div>
                </div>

                ${(() => {
    const h = We(
      t.settings,
      t.devices.kelvin_range
    ), f = Math.min(h.min, e.color_temp), p = Math.max(h.max, e.color_temp), _ = Mt(
      e.color_temp,
      e.entities,
      t.devices.devices
    );
    return c`
                    <div class="ed-field">
                      <div class="ed-inline">
                        <label>
                          Colour Temperature
                          <span class="sc-meta">
                            (${h.min}–${h.max} K · ${h.isOverride ? "Override" : "Auto"})
                          </span>
                        </label>
                        <strong class="ss-tabular">
                          <span
                            class="ss-k-dot"
                            style="background:rgb(${r});box-shadow:0 0 8px rgba(${r}, 0.6);"
                          ></span
                          >${e.color_temp} K
                        </strong>
                      </div>
                      <div class="ss-seg equal">
                        ${zt.map((v) => {
      const k = t.settings.presets[v.key], m = e.color_preset === v.key && e.color_temp === k;
      return c`
                            <button
                              type="button"
                              class="ss-seg-btn ${m ? "active amber" : ""}"
                              ?disabled=${o}
                              @click=${() => n.onPatchDraft({ color_preset: v.key, color_temp: k })}
                            >
                              <span>${v.label}</span>
                            </button>
                          `;
    })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(f)}
                        max=${String(p)}
                        step="50"
                        .value=${String(e.color_temp)}
                        ?disabled=${o}
                        @input=${(v) => n.onPatchDraft({
      color_preset: "custom",
      color_temp: Number(v.target.value)
    })}
                      />
                      ${_.length > 0 ? c`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${_.map(
      (v) => `${v.name} (${v.min_color_temp_kelvin}–${v.max_color_temp_kelvin} K)`
    ).join(", ")}
                            </div>
                          ` : u}
                    </div>
                  `;
  })()}

                <label class="st-toggle-row">
                  <span class="ed-row-label">Include already-on lights (glide smoothly)</span>
                  <input
                    type="checkbox"
                    class="ss-switch"
                    .checked=${e.include_already_on}
                    ?disabled=${o}
                    @change=${(h) => n.onPatchDraft({ include_already_on: h.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Live Lighting Preview + Floor/Area Device Picker -->
      <div class="ed-col">
        <div class="ed-preview-card" style="--glow-rgb: ${r};">
          <div
            class="ed-preview-orb ${e.action === "off" ? "off" : ""}"
            style=${e.action === "on" ? `opacity:${(0.28 + e.brightness / 100 * 0.72).toFixed(2)}; box-shadow:0 0 ${Math.round(e.brightness * 0.34)}px rgba(${r}, ${(0.25 + e.brightness / 100 * 0.5).toFixed(2)});` : ""}
          >
            <ha-icon
              icon=${e.action === "off" ? "mdi:lightbulb-off-outline" : "mdi:lightbulb-on"}
            ></ha-icon>
          </div>
          <div class="ed-preview-body">
            <div class="ed-preview-kicker">Live Schedule Preview</div>
            <div class="ed-preview-spec">
              ${e.action === "off" ? `Turn Off · ${g}` : `${e.brightness}% · ${e.color_temp} K · ${g}`}
            </div>
            <div class="ed-preview-sub">${Rt(e)}</div>
          </div>
        </div>

        ${wt(t, e.entities, i, o, {
    onSearch: n.onDeviceSearch,
    onToggleEntity: (h) => {
      const f = e.entities.includes(h);
      n.onPatchDraft({
        entities: f ? e.entities.filter((p) => p !== h) : [...e.entities, h]
      });
    },
    onSetEntities: (h) => n.onPatchDraft({ entities: h })
  })}
      </div>
    </div>

    <div class="ed-actions">
      <span class="sc-meta">
        ${a ? "Unsaved changes" : d ? e.name || "Editing schedule" : "New schedule"}
      </span>
      <div class="ed-actions-btns">
        <button type="button" class="ss-btn" @click=${n.onCancel}>Cancel</button>
        ${o ? u : c`
              <button type="button" class="ss-btn primary" @click=${n.onSave}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>${d ? "Save Changes" : "Create Schedule"}</span>
              </button>
            `}
      </div>
    </div>
  `;
}
function Lt(t) {
  const e = t.resolved_start_time ?? t.time;
  let s = e;
  if (t.trigger_type === "sunrise" || t.trigger_type === "sunset") {
    const i = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", n = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${i}${n} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function jt(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${Z(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function It(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), i = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${i}`;
}
function Ht(t, e, s) {
  var d;
  const i = At(t.schedules, t.settings.buckets), n = t.schedules.filter((r) => r.enabled).length, o = new Set(
    t.active_fades.map((r) => r.schedule_id).filter((r) => !!r)
  ), a = ((d = t.next_run) == null ? void 0 : d.schedule_id) ?? null;
  return c`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${n} active · ${t.schedules.length} total
        ${t.next_run ? c` · Next: <strong>${t.next_run.schedule_name}</strong>` : u}
      </div>
      ${t.permissions.can_edit ? c`
            <button class="ss-btn primary" @click=${s.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          ` : u}
    </div>

    ${i.length === 0 ? c`
          <div class="ss-empty">
            No schedules yet.
            ${t.permissions.can_edit ? c`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : u}
          </div>
        ` : i.map(
    (r) => c`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr ${r.key}">
                <ha-icon icon=${r.icon}></ha-icon>
                <span>${r.label}</span>
              </div>
              <div class="sc-list">
                ${r.items.map((l) => {
      const g = l.action === "off" ? "129, 140, 248" : V(l.color_temp || 3e3), b = l.enabled ? `--row-rgb: ${g};` : "", h = l.action === "off" ? "mdi:lightbulb-off-outline" : l.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", f = l.enabled && !l.is_one_off, p = l.enabled && o.has(l.id), _ = l.enabled && a === l.id, v = Ke(l), k = v <= 0 ? "Instant" : `${_e(v, t.settings.default_transition)} fade`, m = l.action === "off" ? "Turn Off" : `${l.brightness}% · ${l.color_temp}K`;
      return c`
                    <div class="sc-row ${l.enabled ? "enabled" : "disabled"}" style=${b}>
                      <button class="sc-row-body" @click=${() => s.onEditSchedule(l)}>
                        <span class="sc-icon-badge" aria-hidden="true">
                          <ha-icon icon=${h}></ha-icon>
                        </span>

                        <div class="sc-row-text">
                          <div class="sc-row-title-line">
                            <span class="sc-row-name">${l.name}</span>
                            ${p ? c`<span class="sc-pill"><span class="sc-live-dot"></span>Fading</span>` : _ ? c`<span class="sc-pill green">Next up</span>` : u}
                          </div>
                          <div class="sc-row-sub">
                            <span class="sc-row-time">${Lt(l)}</span>
                            <span>· ${jt(l)}</span>
                            <span>· ${l.entities.length} device${l.entities.length === 1 ? "" : "s"}</span>
                            ${l.skip_active ? c`<span class="sc-pill amber">Skipped ${Z(l.skip_date)}</span>` : u}
                            ${l.clamp_warning ? c`<span class="sc-pill amber">Clamp warning</span>` : u}
                          </div>
                        </div>

                        <div class="sc-specs" aria-hidden="true">
                          <span class="sc-spec-pill">${m}</span>
                          <span class="sc-spec-pill muted">${k}</span>
                        </div>
                      </button>

                      <div class="sc-row-controls">
                        ${f ? c`
                              <button
                                class="sc-skip-btn ${l.skip_active ? "active" : ""}"
                                title=${l.skip_active ? "Clear skip" : "Skip next run"}
                                aria-label=${`${l.skip_active ? "Clear skip for" : "Skip next run of"} ${l.name}`}
                                @click=${(S) => {
        S.stopPropagation(), l.skip_active ? s.onClearSkip(l) : s.onRequestSkip(l);
      }}
                              >
                                <ha-icon
                                  icon=${l.skip_active ? "mdi:calendar-check" : "mdi:skip-next-circle-outline"}
                                ></ha-icon>
                                ${l.skip_active ? c`<span>Undo</span>` : u}
                              </button>
                            ` : u}

                        <input
                          type="checkbox"
                          class="ss-switch"
                          .checked=${l.enabled}
                          title=${l.enabled ? "Disable schedule" : "Enable schedule"}
                          aria-label=${`${l.enabled ? "Disable" : "Enable"} ${l.name}`}
                          @click=${(S) => S.stopPropagation()}
                          @change=${() => s.onToggleEnabled(l)}
                        />
                      </div>
                    </div>
                  `;
    })}
              </div>
            </div>
          `
  )}

    ${t.deleted_schedules.length > 0 ? c`
          <div class="sc-drawer">
            <button
              class="sc-drawer-hdr"
              aria-expanded=${e.deletedOpen}
              @click=${s.onToggleDeletedDrawer}
            >
              <span>Deleted Automations (${t.deleted_schedules.length})</span>
              <ha-icon icon=${e.deletedOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
            ${e.deletedOpen ? c`
                  <div class="sc-drawer-body">
                    ${t.permissions.can_admin_actions ? c`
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
    (r) => c`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${r.name}</strong>
                            <div class="sc-meta">${r.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${t.permissions.can_edit ? c`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => s.onRestoreDeleted(r.id)}
                                  >
                                    Restore
                                  </button>
                                ` : u}
                            ${t.permissions.can_admin_actions ? c`
                                  <button
                                    class="ss-btn danger sm"
                                    @click=${() => s.onPurgeDeleted(r.id)}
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
      ${e.logOpen ? c`
            <div class="sc-drawer-body">
              ${t.run_log.length === 0 ? c`<div class="sc-meta">No runs logged yet.</div>` : t.run_log.slice(0, 20).map(
    (r) => c`
                      <div class="sc-drawer-row">
                        <div>
                          <strong>${r.schedule_name}</strong>
                          <span class="sc-meta"> · ${r.leg}/${r.action}</span>
                          ${r.shadow ? c`<span class="sc-pill amber">Shadow</span>` : u}
                          ${r.skipped ? c`<span class="sc-pill">Skipped</span>` : u}
                        </div>
                        <span class="sc-meta">${It(r.timestamp)}</span>
                      </div>
                    `
  )}
            </div>
          ` : u}
    </div>
  `;
}
const Ft = [
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" }
], Bt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Kt(t) {
  return t.color_temp_kelvin ? ` · ${t.color_temp_kelvin} K` : t.white ? " · White" : t.rgbww_color || t.rgbw_color || t.rgb_color || t.xy_color || t.hs_color ? " · Color" : "";
}
function Wt(t, e, s) {
  const i = !t.permissions.can_admin_actions, n = Object.entries(t.rescue_lamps), o = (a) => {
    var l;
    const d = a.target, r = (l = d.files) == null ? void 0 : l[0];
    d.value = "", r && r.text().then((g) => {
      const b = JSON.parse(g);
      if (!b || typeof b != "object" || !Array.isArray(b.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(b);
    }).catch(() => s.onError("Could not parse JSON backup file."));
  };
  return c`
    <div class="st-grid">
      ${i ? c`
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
          ${Ft.map(
    (a) => c`
              <div class="ed-field">
                <label>${a.label}</label>
                <input
                  class="ed-input"
                  type="time"
                  .value=${e.buckets[a.key]}
                  ?disabled=${i}
                  @change=${(d) => s.onPatchBucket(a.key, d.target.value)}
                />
              </div>
            `
  )}
        </div>
      </div>

      <!-- 4 Rainbow Kelvin Preset Sliders & Dynamic Range -->
      ${(() => {
    const a = t.devices.kelvin_range, d = We(e, a), r = !!e.kelvin_range_override, l = (a == null ? void 0 : a.full_min) ?? 2e3, g = (a == null ? void 0 : a.full_max) ?? 6500, b = (a == null ? void 0 : a.workable_min) ?? 2e3, h = (a == null ? void 0 : a.workable_max) ?? 6500, f = l < b || g > h;
    return c`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>Colour Temperature Range &amp; Presets</span>
            </div>

            <div class="sc-meta">
              ${a != null && a.detected ? a.has_disjoint_ranges ? c`Detected across ${a.light_count} light${a.light_count === 1 ? "" : "s"}:
                      installed lights have non-overlapping Kelvin bounds, so the full
                      <strong>${l}–${g} K</strong> span is shown and each bulb clamps
                      safely to its own limits.` : c`Detected across ${a.light_count} light${a.light_count === 1 ? "" : "s"}:
                      workable range <strong>${b}–${h} K</strong> (supported
                      natively by all)${f ? c` · full hardware span <strong>${l}–${g} K</strong>` : u}.` : c`No tunable-white lights detected yet — using default
                    <strong>2000–6500 K</strong>.`}
            </div>

            <label class="st-toggle-row">
              <span class="ed-row-label">Override Kelvin range</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${r}
                ?disabled=${i}
                @change=${(p) => {
      const _ = p.target.checked;
      s.onPatchSettings({
        kelvin_range_override: _,
        ..._ ? {
          kelvin_min: e.kelvin_min ?? l,
          kelvin_max: e.kelvin_max ?? g
        } : {}
      });
    }}
              />
            </label>

            ${r ? c`
                  <div class="ed-two-col">
                    <div class="ed-field">
                      <label>Min Kelvin (K)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1000"
                        max="9900"
                        step="1"
                        .value=${String(e.kelvin_min ?? l)}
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
                        .value=${String(e.kelvin_max ?? g)}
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

            ${Bt.map((p) => {
      const _ = e.presets[p.key], v = Math.min(d.min, _), k = Math.max(d.max, _);
      return c`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>${p.label}</label>
                    <strong class="ss-tabular">
                      <span
                        class="ss-k-dot"
                        style="background:rgb(${V(_)});box-shadow:0 0 8px rgba(${V(_)}, 0.55);"
                      ></span
                      >${_} K
                    </strong>
                  </div>
                  <input
                    class="ss-kelvin-slider"
                    type="range"
                    min=${String(v)}
                    max=${String(k)}
                    step="50"
                    .value=${String(_)}
                    ?disabled=${i}
                    @input=${(m) => s.onPatchPreset(p.key, Number(m.target.value))}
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
            <label>Instant Transition</label>
            <select
              class="ed-select"
              .value=${String(Math.max(0, Math.min(2, e.default_transition)))}
              ?disabled=${i}
              @change=${(a) => s.onPatchSettings({
    default_transition: Number(a.target.value)
  })}
            >
              <option value="0" ?selected=${e.default_transition === 0}>0s — Immediate</option>
              <option value="1" ?selected=${e.default_transition === 1}>1s — Soft (Recommended)</option>
              <option value="2" ?selected=${e.default_transition === 2}>2s — Gentle</option>
            </select>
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
              @change=${(a) => s.onPatchSettings({
    fade_step_seconds: Number(a.target.value)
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
              @change=${(a) => s.onPatchSettings({
    fade_override_tolerance_pct: Number(a.target.value)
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
              @change=${(a) => s.onPatchSettings({
    rescue_off_dwell_seconds: Number(a.target.value)
  })}
            />
          </div>
        </div>

        <label class="st-toggle-row">
          <span class="ed-row-label">Enable Sunrise / Sunset triggers in Editor</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.enable_sun_triggers}
            ?disabled=${i}
            @change=${(a) => s.onPatchSettings({ enable_sun_triggers: a.target.checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Include all switches (not only outlet smart plugs)</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.include_all_switches}
            ?disabled=${i}
            @change=${(a) => s.onPatchSettings({ include_all_switches: a.target.checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.fade_rescue_enabled}
            ?disabled=${i}
            @change=${(a) => s.onPatchSettings({ fade_rescue_enabled: a.target.checked })}
          />
        </label>

        ${i ? u : c`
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
    const a = new Set(t.devices.hidden_devices.map((l) => l.entity_id)), d = t.settings.hidden_entities.filter(
      (l) => !a.has(l)
    ), r = t.devices.hidden_devices.length + d.length;
    return c`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:eye-off-outline"></ha-icon>
              <span>Hidden Devices (${r})</span>
            </div>

            ${!i && t.devices.devices.length > 0 ? c`
                  <div class="ed-field">
                    <label>Hide a device from the Device Picker</label>
                    <select
                      class="ed-select"
                      @change=${(l) => {
      const g = l.target;
      g.value && (s.onHideEntity(g.value), g.value = "");
    }}
                    >
                      <option value="">Select a device to hide…</option>
                      ${t.devices.devices.map(
      (l) => c`<option value=${l.entity_id}>${l.name} (${l.entity_id})</option>`
    )}
                    </select>
                  </div>
                ` : u}

            ${r === 0 ? c`<div class="sc-meta">No hidden devices.</div>` : c`
                  <div class="dp-grid">
                    ${t.devices.hidden_devices.map(
      (l) => c`
                        <button
                          type="button"
                          class="dp-chip"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(l.entity_id)}
                          title="Click to restore to Device Picker"
                        >
                          <span>${l.name}</span>
                          <span class="dp-chip-tag">Unhide</span>
                        </button>
                      `
    )}
                    ${d.map(
      (l) => c`
                        <button
                          type="button"
                          class="dp-chip offline"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(l)}
                          title="Click to remove from hidden list"
                        >
                          <span>${l}</span>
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
            <span>Fade-Out Rescue Lamps (${n.length})</span>
          </div>
          ${!i && n.length > 0 ? c`
                <button type="button" class="ss-btn danger sm" @click=${() => s.onClearRescue()}>
                  Clear All
                </button>
              ` : u}
        </div>
        ${n.length === 0 ? c`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>` : n.map(
    ([a, d]) => c`
                <div class="sc-drawer-row">
                  <div>
                    <strong>${a}</strong>
                    <span class="sc-meta">
                      · ${d.brightness_pct}%${Kt(d)}
                    </span>
                  </div>
                  ${i ? u : c`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => s.onClearRescue(a)}
                        >
                          Clear
                        </button>
                      `}
                </div>
              `
  )}
      </div>

      <!-- Admin JSON Backup & Restore -->
      ${i ? u : c`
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
const Jt = ge`
  :host {
    display: block;
    color: var(--primary-text-color);
    font-family: var(--paper-font-body1_-_font-family, inherit);
    box-sizing: border-box;
    --ss-pad: 16px;
    --ss-gap: 14px;
    --ss-radius: 16px;
    --ss-amber-rgb: var(--rgb-amber-color, 255, 152, 0);
    --ss-primary-rgb: var(--rgb-primary-color, 14, 165, 233);
    --ss-green-rgb: var(--rgb-green-color, 16, 185, 129);
    --ss-red-rgb: var(--rgb-red-color, 239, 68, 68);
    --ss-blue-rgb: var(--rgb-blue-color, 33, 150, 243);
    --ss-indigo-rgb: 129, 140, 248;
    --ss-surface: color-mix(in srgb, var(--card-background-color) 58%, var(--secondary-background-color));
    --ss-surface-soft: color-mix(in srgb, var(--card-background-color) 76%, var(--secondary-background-color));
    --ss-track: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    --ss-border: color-mix(in srgb, var(--divider-color) 55%, transparent);
    --ss-shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.08);
    --ss-shadow-md: 0 4px 16px rgba(0, 0, 0, 0.12);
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
    overflow: clip;
  }

  .ss-tabular {
    font-variant-numeric: tabular-nums;
  }

  /* Header & Segmented Navigation Tabs */
  .ss-accent-bar {
    height: 3px;
    width: 100%;
    background: linear-gradient(90deg, #ff8c24 0%, #ffd275 42%, #7dd3fc 76%, #0ea5e9 100%);
  }
  .ss-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 14px var(--ss-pad) 10px;
    background:
      radial-gradient(circle at 12% 0%, rgba(255, 158, 44, 0.11), transparent 46%),
      radial-gradient(circle at 88% 0%, rgba(56, 189, 248, 0.09), transparent 46%);
  }
  .ss-brand-mark {
    flex-shrink: 0;
    border-radius: 9px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
  }
  .ss-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.16rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    min-width: 0;
  }
  .ss-title span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ss-tabs-wrap {
    padding: 0 var(--ss-pad) 12px;
  }
  .ss-tabs {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 14px;
    background: var(--ss-track);
    overflow-x: auto;
  }
  .ss-tab {
    flex: 1 1 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 10px;
    border: 0;
    border-radius: 10px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.16s, color 0.16s, box-shadow 0.16s, transform 0.12s;
  }
  .ss-tab:active {
    transform: scale(0.97);
  }
  .ss-tab:hover:not(.active) {
    color: var(--primary-text-color);
  }
  .ss-tab ha-icon {
    --mdc-icon-size: 18px;
  }
  .ss-tab.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
  }
  .ss-tab.active ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }

  /* Banners & Toast */
  .ss-banners {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 2px var(--ss-pad) 6px;
  }
  .ss-banner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 13px;
    border-radius: 12px;
    font-size: 0.84rem;
    line-height: 1.38;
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
    background: rgba(var(--ss-amber-rgb), 0.16);
    border: 1px solid rgba(var(--ss-amber-rgb), 0.36);
  }
  .ss-banner.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-banner.blue {
    background: rgba(var(--ss-blue-rgb), 0.16);
    border: 1px solid rgba(var(--ss-blue-rgb), 0.36);
  }
  .ss-banner.blue ha-icon {
    color: rgb(var(--ss-blue-rgb));
  }
  .ss-banner.error {
    background: rgba(var(--ss-red-rgb), 0.16);
    border: 1px solid rgba(var(--ss-red-rgb), 0.36);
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
    padding: 4px var(--ss-pad) var(--ss-pad);
  }

  /* Animated iOS / HA Pill Toggle Switch (accessible native checkbox) */
  .ss-switch {
    -webkit-appearance: none;
    appearance: none;
    position: relative;
    width: 44px;
    height: 26px;
    margin: 0;
    border-radius: 999px;
    background: color-mix(in srgb, var(--secondary-text-color) 28%, transparent);
    border: 0;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.18s ease, box-shadow 0.18s ease, opacity 0.15s ease;
  }
  .ss-switch::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 20px;
    height: 20px;
    border-radius: 999px;
    background: #ffffff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
    transition: transform 0.2s cubic-bezier(0.34, 1.35, 0.64, 1);
  }
  .ss-switch:checked {
    background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%);
    box-shadow: 0 2px 8px rgba(14, 165, 233, 0.32);
  }
  .ss-switch:checked::after {
    transform: translateX(18px);
  }
  .ss-switch:focus-visible {
    outline: 2px solid rgb(var(--ss-primary-rgb));
    outline-offset: 2px;
  }
  .ss-switch:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  /* Shared Tactile Buttons */
  .ss-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 15px;
    border-radius: 999px;
    border: 0;
    background: var(--ss-track);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: transform 0.12s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.16s, background 0.16s, filter 0.16s;
  }
  .ss-btn:hover:not(:disabled) {
    filter: brightness(1.06);
  }
  .ss-btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  .ss-btn ha-icon {
    --mdc-icon-size: 17px;
  }
  .ss-btn.primary {
    background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%);
    color: #ffffff;
    box-shadow: 0 4px 14px rgba(14, 165, 233, 0.34);
  }
  .ss-btn.primary ha-icon {
    color: #ffffff;
  }
  .ss-btn.tonal {
    background: rgba(var(--ss-primary-rgb), 0.14);
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-btn.tonal ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-btn.ghost {
    background: transparent;
    color: var(--secondary-text-color);
  }
  .ss-btn.ghost:hover:not(:disabled) {
    background: var(--ss-track);
    color: var(--primary-text-color);
  }
  .ss-btn.danger {
    background: rgba(var(--ss-red-rgb), 0.13);
    color: rgb(var(--ss-red-rgb));
  }
  .ss-btn.danger ha-icon {
    color: rgb(var(--ss-red-rgb));
  }
  .ss-btn.amber {
    background: rgba(var(--ss-amber-rgb), 0.18);
    color: var(--primary-text-color);
  }
  .ss-btn.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-btn.sm {
    padding: 6px 12px;
    font-size: 0.78rem;
  }
  .ss-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    box-shadow: none;
  }

  /* Unified Segmented Controls */
  .ss-seg {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 4px;
    border-radius: 12px;
    background: var(--ss-track);
  }
  .ss-seg.equal {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
  }
  .ss-seg-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 7px 11px;
    border: 0;
    border-radius: 9px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.81rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    min-width: 0;
    transition: background 0.16s, color 0.16s, box-shadow 0.16s, transform 0.12s;
  }
  .ss-seg-btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  .ss-seg-btn:hover:not(.active):not(:disabled) {
    color: var(--primary-text-color);
  }
  .ss-seg-btn ha-icon {
    --mdc-icon-size: 16px;
  }
  .ss-seg-btn.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  }
  .ss-seg-btn.active ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-seg-btn.active.green {
    color: rgb(var(--ss-green-rgb));
  }
  .ss-seg-btn.active.green ha-icon {
    color: rgb(var(--ss-green-rgb));
  }
  .ss-seg-btn.active.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-seg-btn:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  .ss-chip-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  /* Schedules Tab */
  .sc-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }
  .sc-meta {
    font-size: 0.81rem;
    color: var(--secondary-text-color);
  }
  .sc-bucket {
    margin-bottom: 16px;
  }
  .sc-bucket-hdr {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.73rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--secondary-text-color);
    margin: 0 0 8px 4px;
  }
  .sc-bucket-hdr ha-icon {
    --mdc-icon-size: 15px;
  }
  .sc-bucket-hdr.morning {
    color: #f59e0b;
  }
  .sc-bucket-hdr.afternoon {
    color: #0ea5e9;
  }
  .sc-bucket-hdr.evening {
    color: #f97316;
  }
  .sc-bucket-hdr.night {
    color: #818cf8;
  }
  .sc-list {
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .sc-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 14px;
    border-radius: var(--ss-radius);
    border: 1px solid var(--ss-border);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    transition: transform 0.14s ease, box-shadow 0.16s ease, opacity 0.16s ease, border-color 0.16s ease;
  }
  .sc-row.enabled {
    background:
      linear-gradient(100deg, rgba(var(--row-rgb), 0.15) 0%, transparent 46%),
      var(--ss-surface-soft);
  }
  .sc-row.enabled:hover {
    transform: translateY(-1px);
    box-shadow: 0 5px 16px rgba(var(--row-rgb), 0.14);
    border-color: rgba(var(--row-rgb), 0.35);
  }
  :host([compact]) .sc-row {
    padding: 8px 10px;
  }
  .sc-row.disabled {
    opacity: 0.56;
  }
  .sc-icon-badge {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: var(--ss-track);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--secondary-text-color);
    transition: box-shadow 0.16s, background 0.16s;
  }
  .sc-row.enabled .sc-icon-badge {
    background: radial-gradient(
      circle at 35% 30%,
      rgba(var(--row-rgb), 0.44),
      rgba(var(--row-rgb), 0.2)
    );
    color: color-mix(in srgb, rgb(var(--row-rgb)) 72%, var(--primary-text-color));
    box-shadow: 0 0 16px rgba(var(--row-rgb), 0.3);
  }
  .sc-icon-badge ha-icon {
    --mdc-icon-size: 21px;
  }
  .sc-row-body {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    text-align: left;
    background: transparent;
    border: 0;
    padding: 0;
    color: inherit;
    font: inherit;
  }
  .sc-row-text {
    flex: 1;
    min-width: 0;
  }
  .sc-row-title-line {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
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
    font-variant-numeric: tabular-nums;
  }
  .sc-row-time {
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .sc-specs {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .sc-spec-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 600;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    white-space: nowrap;
  }
  .sc-spec-pill.muted {
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  .sc-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 0.71rem;
    font-weight: 600;
    background: rgba(var(--ss-primary-rgb), 0.15);
    color: rgb(var(--ss-primary-rgb));
    white-space: nowrap;
  }
  .sc-pill.green {
    background: rgba(var(--ss-green-rgb), 0.16);
    color: rgb(var(--ss-green-rgb));
  }
  .sc-pill.amber {
    background: rgba(var(--ss-amber-rgb), 0.2);
    color: color-mix(in srgb, rgb(var(--ss-amber-rgb)) 82%, var(--primary-text-color));
  }
  @keyframes ssPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.82); }
  }
  .sc-live-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgb(var(--ss-primary-rgb));
    animation: ssPulse 1.8s ease-in-out infinite;
  }
  .sc-row-controls {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .sc-skip-btn {
    height: 34px;
    min-width: 34px;
    padding: 0 8px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border-radius: 999px;
    border: 0;
    background: var(--card-background-color);
    color: var(--secondary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    font: inherit;
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.12s, background 0.15s, color 0.15s;
  }
  .sc-skip-btn:hover {
    color: var(--primary-text-color);
  }
  .sc-skip-btn:active {
    transform: scale(0.95);
  }
  .sc-skip-btn ha-icon {
    --mdc-icon-size: 17px;
  }
  .sc-skip-btn.active {
    background: rgba(var(--ss-amber-rgb), 0.22);
    color: color-mix(in srgb, rgb(var(--ss-amber-rgb)) 82%, var(--primary-text-color));
  }

  .sc-drawer {
    margin-top: 12px;
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    overflow: hidden;
    box-shadow: var(--ss-shadow-sm);
  }
  .sc-drawer-hdr {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 14px;
    background: var(--ss-surface-soft);
    border: 0;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
  }
  .sc-drawer-body {
    padding: 10px 14px;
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
    border-bottom: 1px solid var(--ss-border);
  }
  .sc-drawer-row:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  /* Timeline Tab */
  .tl-days {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 4px;
    padding: 4px;
    border-radius: 14px;
    background: var(--ss-track);
    margin-bottom: 12px;
  }
  .tl-day-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 7px 2px;
    border-radius: 10px;
    border: 0;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    min-width: 0;
    transition: background 0.15s, color 0.15s, box-shadow 0.15s, transform 0.12s;
  }
  .tl-day-btn:active {
    transform: scale(0.96);
  }
  .tl-day-btn small {
    font-size: 0.66rem;
    font-weight: 400;
    opacity: 0.85;
  }
  .tl-day-btn.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  }
  .tl-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    font-size: 0.78rem;
    color: var(--secondary-text-color);
    margin-bottom: 8px;
    font-variant-numeric: tabular-nums;
  }
  .tl-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .tl-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .tl-dot.sunrise {
    background: #fb923c;
    box-shadow: 0 0 6px rgba(251, 146, 60, 0.7);
  }
  .tl-dot.sunset {
    background: #f97316;
    box-shadow: 0 0 6px rgba(249, 115, 22, 0.7);
  }
  .tl-dot.now {
    background: rgb(var(--ss-red-rgb));
    box-shadow: 0 0 6px rgba(var(--ss-red-rgb), 0.7);
  }
  .tl-board {
    position: relative;
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    padding: 36px 10px 12px;
    overflow: hidden;
  }
  .tl-sky-ribbon {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    opacity: 0.94;
  }
  .tl-ruler {
    position: absolute;
    top: 11px;
    left: 10px;
    right: 10px;
    display: flex;
    justify-content: space-between;
    font-size: 0.7rem;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
    pointer-events: none;
  }
  .tl-marker {
    position: absolute;
    top: 30px;
    bottom: 0;
    width: 1px;
    border-left: 1px dashed rgba(var(--ss-amber-rgb), 0.75);
    pointer-events: none;
  }
  .tl-marker.sunrise {
    border-left-color: rgba(251, 146, 60, 0.8);
  }
  .tl-marker.sunset {
    border-left-color: rgba(249, 115, 22, 0.8);
  }
  .tl-marker.now {
    border-left: 2px solid rgb(var(--ss-red-rgb));
  }
  .tl-lanes {
    display: flex;
    flex-direction: column;
    gap: 10px;
    position: relative;
    z-index: 1;
  }
  .tl-lane {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .tl-lane-hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;
  }
  .tl-track {
    position: relative;
    height: 24px;
    border-radius: 999px;
    background: var(--card-background-color);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }
  .tl-bar {
    position: absolute;
    top: 2px;
    bottom: 2px;
    border-radius: 999px;
    border: 1px solid rgba(var(--ss-primary-rgb), 0.6);
    background: rgba(var(--ss-primary-rgb), 0.24);
    cursor: pointer;
    padding: 0;
    transition: filter 0.14s;
  }
  .tl-bar:hover {
    filter: brightness(1.12);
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
    grid-template-columns: minmax(0, 1.25fr) minmax(270px, 0.95fr);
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
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ed-card-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .ed-card-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.92rem;
    font-weight: 700;
  }
  .ed-card-title ha-icon {
    --mdc-icon-size: 17px;
    color: rgb(var(--ss-primary-rgb));
    background: rgba(var(--ss-primary-rgb), 0.14);
    padding: 5px;
    border-radius: 9px;
  }
  .ed-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ed-field label,
  .ed-row-label {
    font-size: 0.79rem;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .ed-input,
  .ed-select {
    width: 100%;
    padding: 9px 12px;
    border-radius: 12px;
    border: 1px solid var(--ss-border);
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.88rem;
    font-variant-numeric: tabular-nums;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .ed-input:focus,
  .ed-select:focus {
    outline: none;
    border-color: rgba(var(--ss-primary-rgb), 0.65);
    box-shadow: 0 0 0 3px rgba(var(--ss-primary-rgb), 0.14);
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
    gap: 10px;
  }
  .ed-divider {
    padding-top: 10px;
    border-top: 1px solid var(--ss-border);
  }

  /* Circular Weekday Pills — Single Row down to 390px */
  .ed-days {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }
  .ed-day-pill {
    width: 100%;
    max-width: 40px;
    height: 38px;
    margin: 0 auto;
    border-radius: 999px;
    border: 0;
    background: var(--ss-track);
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
    padding: 0;
    min-width: 0;
    transition: background 0.15s, color 0.15s, box-shadow 0.15s, transform 0.12s;
  }
  .ed-day-pill:active:not(:disabled) {
    transform: scale(0.93);
  }
  .ed-day-pill.active {
    background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%);
    color: #ffffff;
    box-shadow: 0 2px 8px rgba(14, 165, 233, 0.32);
  }
  .ed-day-pill:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  /* Live Lighting Preview Card (Editor right column) */
  .ed-preview-card {
    border-radius: var(--ss-radius);
    border: 1px solid rgba(var(--glow-rgb), 0.28);
    background:
      radial-gradient(circle at 18% 22%, rgba(var(--glow-rgb), 0.22), transparent 68%),
      var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    padding: 15px;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .ed-preview-orb {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle at 35% 30%, #ffffff 0%, rgb(var(--glow-rgb)) 72%);
    color: #1a1205;
    transition: opacity 0.14s, box-shadow 0.14s;
  }
  .ed-preview-orb.off {
    background: var(--ss-track);
    color: var(--secondary-text-color);
    box-shadow: none !important;
  }
  .ed-preview-orb ha-icon {
    --mdc-icon-size: 24px;
  }
  .ed-preview-body {
    min-width: 0;
    flex: 1;
  }
  .ed-preview-kicker {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--secondary-text-color);
  }
  .ed-preview-spec {
    font-size: 0.92rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    margin-top: 2px;
  }
  .ed-preview-sub {
    font-size: 0.79rem;
    color: var(--secondary-text-color);
    margin-top: 2px;
    line-height: 1.35;
  }

  /* Tactile Sliders: Chunky Glow Brightness, Styled Range & Rainbow Kelvin */
  .ss-glow-slider {
    position: relative;
    height: 40px;
    border-radius: 14px;
    background: var(--ss-track);
    overflow: hidden;
    cursor: ew-resize;
    user-select: none;
    touch-action: none;
  }
  .ss-glow-slider.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .ss-glow-fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: linear-gradient(90deg, rgba(var(--glow-rgb), 0.5) 0%, rgba(var(--glow-rgb), 0.92) 100%);
    box-shadow: 0 0 18px rgba(var(--glow-rgb), 0.3);
    pointer-events: none;
    transition: width 50ms linear;
  }
  .ss-glow-overlay {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    pointer-events: none;
    font-size: 0.82rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .ss-glow-overlay-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .ss-glow-overlay-left ha-icon {
    --mdc-icon-size: 16px;
  }
  .ss-glow-slider input[type="range"] {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    margin: 0;
    cursor: ew-resize;
  }

  .ss-range {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 8px;
    border-radius: 999px;
    background: var(--ss-track);
    outline: none;
    cursor: pointer;
  }
  .ss-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #ffffff;
    border: 2.5px solid rgb(var(--ss-primary-rgb));
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    cursor: pointer;
  }
  .ss-range::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #ffffff;
    border: 2.5px solid rgb(var(--ss-primary-rgb));
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    cursor: pointer;
  }
  .ss-kelvin-slider {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 11px;
    border-radius: 999px;
    background: linear-gradient(90deg, #ff8c3b 0%, #ffd28a 35%, #fff5e6 65%, #cfe5ff 100%);
    outline: none;
    cursor: pointer;
  }
  .ss-kelvin-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #ffffff;
    border: 2.5px solid #141821;
    box-shadow: 0 2px 7px rgba(0, 0, 0, 0.3);
    cursor: pointer;
  }
  .ss-kelvin-slider::-moz-range-thumb {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #ffffff;
    border: 2.5px solid #141821;
    box-shadow: 0 2px 7px rgba(0, 0, 0, 0.3);
    cursor: pointer;
  }
  .ss-k-dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    vertical-align: middle;
    margin-right: 4px;
  }

  /* Sticky Frosted Editor Action Bar */
  .ed-actions {
    position: sticky;
    bottom: 0;
    z-index: 5;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin: 14px calc(var(--ss-pad) * -1) calc(var(--ss-pad) * -1);
    padding: 12px var(--ss-pad);
    background: color-mix(in srgb, var(--card-background-color) 86%, transparent);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-top: 1px solid var(--ss-border);
  }
  .ed-actions-btns {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
  }

  /* Device Picker Tiles */
  .dp-floor {
    margin-top: 6px;
  }
  .dp-floor-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.76rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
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
    margin-bottom: 6px;
  }
  .dp-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }
  .dp-chip {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    padding: 7px 11px;
    border-radius: 12px;
    border: 1px solid var(--ss-border);
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 500;
    cursor: pointer;
    max-width: 100%;
    text-align: left;
    overflow-wrap: anywhere;
    transition: background 0.15s, border-color 0.15s, transform 0.12s;
  }
  .dp-chip:active:not(:disabled) {
    transform: scale(0.97);
  }
  .dp-chip.selected {
    background: rgba(var(--ss-primary-rgb), 0.15);
    border-color: rgba(var(--ss-primary-rgb), 0.52);
  }
  .dp-chip.offline {
    border-style: dashed;
  }
  .dp-state-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
  }
  .dp-state-dot.on {
    background: rgb(var(--ss-green-rgb));
    box-shadow: 0 0 6px rgba(var(--ss-green-rgb), 0.55);
  }
  .dp-state-dot.offline {
    background: rgb(var(--ss-amber-rgb));
  }
  .dp-chip-tag {
    font-size: 0.68rem;
    font-weight: 600;
    padding: 2px 6px;
    border-radius: 999px;
    background: var(--ss-track);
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
  .st-toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 4px 0;
    cursor: pointer;
  }

  /* Modal */
  .ss-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.52);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 999;
  }
  .ss-modal {
    width: 100%;
    max-width: 400px;
    border-radius: 18px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    border: 1px solid var(--ss-border);
    box-shadow: var(--ss-shadow-md);
    padding: 18px;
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

  @media (max-width: 640px) {
    .sc-specs {
      display: none;
    }
    .sc-row {
      padding: 10px 11px;
      gap: 10px;
    }
    .sc-row-controls {
      gap: 7px;
    }
  }
`;
function qt(t, e, s, i) {
  const n = qe(t.sun_times.date), o = n.find((m) => m.key === e), a = (o == null ? void 0 : o.iso) ?? t.sun_times.date, d = Pt(t.sun_times, t.sun_times_by_date, a), r = Et(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts,
    t.sun_times_by_date
  ), l = x(d.sunrise), g = x(d.sunset), b = l !== null ? l / 1440 * 100 : null, h = g !== null ? g / 1440 * 100 : null, f = b ?? 29, p = h ?? 75, _ = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, f - 6).toFixed(1)}%, #fb923c ${f.toFixed(1)}%, #38bdf8 ${Math.min(p - 4, f + 9).toFixed(1)}%, #38bdf8 ${Math.max(f + 4, p - 9).toFixed(1)}%, #f97316 ${p.toFixed(1)}%, #312e81 ${Math.min(100, p + 6).toFixed(1)}%, #1e1b4b 100%);`, v = /* @__PURE__ */ new Date(), k = o != null && o.isToday ? (v.getHours() * 60 + v.getMinutes()) / 1440 * 100 : null;
  return c`
    <div class="tl-days">
      ${n.map(
    (m) => c`
          <button
            class="tl-day-btn ${m.key === e ? "active" : ""}"
            @click=${() => s(m.key)}
          >
            <span>${m.label}</span>
            <small>${m.isToday ? "Today" : m.shortDate}</small>
          </button>
        `
  )}
    </div>

    <div class="tl-legend">
      <span class="tl-legend-item"><i class="tl-dot sunrise"></i>Sunrise ${d.sunrise}</span>
      <span class="tl-legend-item"><i class="tl-dot sunset"></i>Sunset ${d.sunset}</span>
      ${k !== null ? c`<span class="tl-legend-item"><i class="tl-dot now"></i>Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-sky-ribbon" style=${_} aria-hidden="true"></div>
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${b !== null ? c`<div class="tl-marker sunrise" style="left:${b}%" title="Sunrise ${d.sunrise}"></div>` : u}
      ${h !== null ? c`<div class="tl-marker sunset" style="left:${h}%" title="Sunset ${d.sunset}"></div>` : u}
      ${k !== null ? c`<div class="tl-marker now" style="left:${k}%" title="Now"></div>` : u}

      ${r.length === 0 ? c`<div class="ss-empty">No enabled schedules on ${(o == null ? void 0 : o.label) ?? e}.</div>` : c`
            <div class="tl-lanes">
              ${r.map((m) => {
    const S = m.schedule.action === "off" ? "129, 140, 248" : V(m.schedule.color_temp || 3e3), M = `left:${m.leftPct}%; width:${m.widthPct}%; background:rgba(${S}, 0.36); border-color:rgba(${S}, 0.85); box-shadow: 0 0 8px rgba(${S}, 0.22);`;
    return c`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${m.schedule.name}</strong>
                        ${m.oneOffLabel ? c` <span class="sc-pill">${m.oneOffLabel}</span>` : u}
                        ${m.isOvernightTail ? c` <span class="sc-meta">(overnight)</span>` : u}
                        ${m.hasConflict ? c` <span class="sc-pill amber">Conflict</span>` : u}
                      </span>
                      <span class="sc-meta">${m.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${m.hasConflict ? "conflict" : ""}"
                        style=${M}
                        title="${m.schedule.name}: ${m.timeRangeLabel} — tap to edit"
                        @click=${() => i(m.schedule)}
                      >
                        ${m.fadeInPct > 0 ? c`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, m.fadeInPct / Math.max(m.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${S}, 0.05), rgba(${S}, 0.55));"
                            ></span>` : u}
                        ${m.fadeOutPct > 0 ? c`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, m.fadeOutPct / Math.max(m.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${S}, 0.55), rgba(${S}, 0.05));"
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
var Vt = Object.defineProperty, Gt = Object.getOwnPropertyDescriptor, y = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Gt(e, s) : e, o = t.length - 1, a; o >= 0; o--)
    (a = t[o]) && (n = (i ? a(e, s, n) : a(n)) || n);
  return i && n && Vt(e, s, n), n;
};
let $ = class extends z {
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
        const n = await t.subscribeMessage(
          (o) => {
            const a = this._studio === null;
            this._studio = o, a && (this._selectedDay = $e(o.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(o.settings));
          },
          { type: "schedule_studio/subscribe" }
        );
        if (!this.isConnected || ((s = this.hass) == null ? void 0 : s.connection) !== t) {
          n();
          return;
        }
        this._unsub = n, this._subscribedConn = t;
      } catch (n) {
        this.isConnected && this._showToast("error", `Failed to connect to Schedule Studio: ${this._errText(n)}`);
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
    this._studio && (this._draft = Q(this._studio.settings, this._studio.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._tab = "editor");
  }
  _openEditSchedule(t) {
    this._draft = structuredClone(t), this._editingSavedId = t.id, this._deviceSearch = "", this._tab = "editor";
  }
  async _saveDraft() {
    const t = this._draft ?? (this._studio ? Q(this._studio.settings, this._studio.sun_times.date) : null);
    if (!t) return;
    const e = Dt(t), s = await this._send({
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
    var n;
    const t = await this._send({
      type: "schedule_studio/export_json"
    });
    if (!t) return;
    const e = new Blob([JSON.stringify(t.backup, null, 2)], { type: "application/json" }), s = URL.createObjectURL(e), i = document.createElement("a");
    i.href = s, i.download = `schedule-studio-backup-${((n = this._studio) == null ? void 0 : n.sun_times.date) ?? "export"}.json`, i.click(), window.setTimeout(() => URL.revokeObjectURL(s), 1e3);
  }
  _renderHeaderBanners(t) {
    return c`
      <div class="ss-banners">
        ${t.options.shadow_mode ? c`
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

        ${t.conflicts.length > 0 ? c`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <div>
                    <strong>
                      ${t.conflicts.length} schedule conflict${t.conflicts.length === 1 ? "" : "s"} detected
                    </strong>
                    ${this._conflictsOpen ? c`
                          <ul class="ss-conflict-list">
                            ${t.conflicts.map((e) => c`<li>${e.message}</li>`)}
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

        ${t.active_fades.length > 0 ? c`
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
                ${t.permissions.can_edit ? c`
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

        ${this._toast ? c`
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
      return c`
        <div class="ss-modal-backdrop" @click=${() => this._skipModal = null}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(e) => e.stopPropagation()}>
            <h3>Skip Next Run?</h3>
            <p><strong>${t.name}</strong> — ${Nt(t)}</p>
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
      return c`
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
      return c`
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
      return c`
        <div class="ss-modal-backdrop" @click=${() => this._purgeModal = null}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(i) => i.stopPropagation()}>
            <h3>${t ? "Permanently Purge Schedule?" : "Permanently Purge All Deleted?"}</h3>
            <p>
              ${t ? c`This will permanently delete <strong>${e || t}</strong>. This cannot be undone.` : c`This will permanently delete all ${s} deleted schedule${s === 1 ? "" : "s"}. This cannot be undone.`}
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
    ], i = t && (this._draft ?? Q(t.settings, t.sun_times.date)), n = t && this._editingSavedId ? t.schedules.find((o) => o.id === this._editingSavedId) ?? null : null;
    return c`
      <ha-card>
        <div class="ss-accent-bar" aria-hidden="true"></div>
        <div class="ss-header">
          <div class="ss-title">
            <svg class="ss-brand-mark" viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
              <defs>
                <linearGradient id="ss-arc" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stop-color="#ff8c24" />
                  <stop offset="50%" stop-color="#ffe6a3" />
                  <stop offset="100%" stop-color="#38bdf8" />
                </linearGradient>
                <linearGradient id="ss-bulb" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stop-color="#fff4c4" />
                  <stop offset="100%" stop-color="#ff9f2e" />
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="15" fill="#131c2e" />
              <path
                d="M17.5 47 A21 21 0 1 1 46.5 47"
                fill="none"
                stroke="url(#ss-arc)"
                stroke-width="3.6"
                stroke-linecap="round"
              />
              <path
                d="M32 17 C24.5 17 20 22.3 20 28.8 C20 33.4 22.8 36.6 25 39.2 C26.2 40.6 26.6 42.2 26.8 44 H37.2 C37.4 42.2 37.8 40.6 39 39.2 C41.2 36.6 44 33.4 44 28.8 C44 22.3 39.5 17 32 17 Z"
                fill="url(#ss-bulb)"
              />
              <path
                d="M32 23 V31 L37.5 34"
                fill="none"
                stroke="#131c2e"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <rect x="27.2" y="46.4" width="9.6" height="3.2" rx="1.6" fill="#cbd5e1" />
              <rect x="29" y="51" width="6" height="2.6" rx="1.3" fill="#94a3b8" />
            </svg>
            <span>${this.config.title || "Schedule Studio"}</span>
          </div>
        </div>

        <div class="ss-tabs-wrap">
          <div class="ss-tabs" role="tablist">
            ${s.map(
      (o) => c`
                <button
                  type="button"
                  role="tab"
                  aria-selected=${this._tab === o.id}
                  class="ss-tab ${this._tab === o.id ? "active" : ""}"
                  @click=${() => {
        o.id === "editor" && !this._draft && t && (this._draft = Q(t.settings, t.sun_times.date), this._editingSavedId = null), o.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._tab = o.id;
      }}
                >
                  <ha-icon icon=${o.icon}></ha-icon>
                  <span>${o.label}</span>
                </button>
              `
    )}
          </div>
        </div>

        ${t ? this._renderHeaderBanners(t) : u}

        <div class="ss-body">
          ${t ? this._tab === "timeline" ? qt(
      t,
      this._selectedDay,
      (o) => {
        this._selectedDay = o;
      },
      (o) => this._openEditSchedule(o)
    ) : this._tab === "editor" && i ? Ut(t, i, n, this._deviceSearch, {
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
        const a = await this._send({
          type: "schedule_studio/duplicate_schedule",
          schedule_id: o
        });
        a && (this._openEditSchedule(a.schedule), this._showToast("info", `Duplicated "${a.schedule.name}".`));
      },
      onPreview: (o, a) => {
        t.options.shadow_mode ? this._previewModal = { scheduleId: o, leg: a } : this._executePreview(o, a);
      },
      onDelete: async (o) => {
        await this._send({
          type: "schedule_studio/soft_delete_schedule",
          schedule_id: o
        }) && (this._draft = null, this._editingSavedId = null, this._tab = "schedules", this._showToast("info", "Moved schedule to Deleted Automations."));
      }
    }) : this._tab === "settings" && !e ? Wt(
      t,
      this._settingsDraft ?? structuredClone(t.settings),
      {
        onPatchSettings: (o) => {
          const a = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = { ...a, ...o };
        },
        onPatchBucket: (o, a) => {
          const d = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...d,
            buckets: { ...d.buckets, [o]: a }
          };
        },
        onPatchPreset: (o, a) => {
          const d = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...d,
            presets: { ...d.presets, [o]: a }
          };
        },
        onSaveSettings: async () => {
          const o = this._settingsDraft ?? structuredClone(t.settings), a = await this._send({
            type: "schedule_studio/update_settings",
            settings: o
          });
          a && (this._settingsDraft = structuredClone(a.settings), this._showToast("info", "Settings saved."));
        },
        onHideEntity: async (o) => {
          const a = Array.from(
            /* @__PURE__ */ new Set([...t.settings.hidden_entities, o])
          ), d = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: a }
          });
          d && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...d.settings.hidden_entities]
          });
        },
        onUnhideEntity: async (o) => {
          const a = t.settings.hidden_entities.filter((r) => r !== o), d = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: a }
          });
          d && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...d.settings.hidden_entities]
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
    ) : Ht(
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
          const a = o ? t.deleted_schedules.find((d) => d.id === o) : void 0;
          this._purgeModal = {
            id: o,
            name: a == null ? void 0 : a.name,
            count: t.deleted_schedules.length
          };
        }
      }
    ) : c`<div class="ss-empty">Connecting to Schedule Studio…</div>`}
        </div>
      </ha-card>
      ${this._renderModals()}
    `;
  }
};
$.styles = Jt;
y([
  P({ attribute: !1 })
], $.prototype, "hass", 2);
y([
  P({ attribute: !1 })
], $.prototype, "config", 2);
y([
  P({ type: Boolean, reflect: !0 })
], $.prototype, "compact", 2);
y([
  w()
], $.prototype, "_studio", 2);
y([
  w()
], $.prototype, "_tab", 2);
y([
  w()
], $.prototype, "_selectedDay", 2);
y([
  w()
], $.prototype, "_draft", 2);
y([
  w()
], $.prototype, "_editingSavedId", 2);
y([
  w()
], $.prototype, "_deviceSearch", 2);
y([
  w()
], $.prototype, "_settingsDraft", 2);
y([
  w()
], $.prototype, "_deletedOpen", 2);
y([
  w()
], $.prototype, "_logOpen", 2);
y([
  w()
], $.prototype, "_conflictsOpen", 2);
y([
  w()
], $.prototype, "_toast", 2);
y([
  w()
], $.prototype, "_skipModal", 2);
y([
  w()
], $.prototype, "_previewModal", 2);
y([
  w()
], $.prototype, "_importModal", 2);
y([
  w()
], $.prototype, "_purgeModal", 2);
$ = y([
  me("schedule-studio-card")
], $);
let G = class extends z {
  constructor() {
    super(...arguments), this.narrow = !1;
  }
  render() {
    return c`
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
G.styles = ge`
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
y([
  P({ attribute: !1 })
], G.prototype, "hass", 2);
y([
  P({ type: Boolean })
], G.prototype, "narrow", 2);
G = y([
  me("schedule-studio-panel")
], G);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  $ as ScheduleStudioCard,
  G as ScheduleStudioPanel
};
