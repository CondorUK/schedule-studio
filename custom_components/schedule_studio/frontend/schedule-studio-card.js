/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const V = globalThis, ae = V.ShadowRoot && (V.ShadyCSS === void 0 || V.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, oe = Symbol(), ge = /* @__PURE__ */ new WeakMap();
let Ce = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== oe) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (ae && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = ge.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && ge.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Be = (t) => new Ce(typeof t == "string" ? t : t + "", void 0, oe), re = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, n, a) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + t[a + 1], t[0]);
  return new Ce(s, t, oe);
}, Fe = (t, e) => {
  if (ae) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), n = V.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, t.appendChild(i);
  }
}, fe = ae ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return Be(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Je, defineProperty: We, getOwnPropertyDescriptor: Ke, getOwnPropertyNames: Ve, getOwnPropertySymbols: qe, getPrototypeOf: Ye } = Object, w = globalThis, be = w.trustedTypes, Ge = be ? be.emptyScript : "", ee = w.reactiveElementPolyfillSupport, z = (t, e) => t, q = { toAttribute(t, e) {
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
} }, le = (t, e) => !Je(t, e), me = { attribute: !0, type: String, converter: q, reflect: !1, useDefault: !1, hasChanged: le };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), w.litPropertyMetadata ?? (w.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let O = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = me) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(e, i, s);
      n !== void 0 && We(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: n, set: a } = Ke(this.prototype, e) ?? { get() {
      return this[s];
    }, set(o) {
      this[s] = o;
    } };
    return { get: n, set(o) {
      const c = n == null ? void 0 : n.call(this);
      a == null || a.call(this, o), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? me;
  }
  static _$Ei() {
    if (this.hasOwnProperty(z("elementProperties"))) return;
    const e = Ye(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(z("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(z("properties"))) {
      const s = this.properties, i = [...Ve(s), ...qe(s)];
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
      for (const n of i) s.unshift(fe(n));
    } else e !== void 0 && s.push(fe(e));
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
      const o = (((a = i.converter) == null ? void 0 : a.toAttribute) !== void 0 ? i.converter : q).toAttribute(s, i.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var a, o;
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const c = i.getPropertyOptions(n), d = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((a = c.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? c.converter : q;
      this._$Em = n;
      const r = d.fromAttribute(s, c.type);
      this[n] = r ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, n = !1, a) {
    var o;
    if (e !== void 0) {
      const c = this.constructor;
      if (n === !1 && (a = this[e]), i ?? (i = c.getPropertyOptions(e)), !((i.hasChanged ?? le)(a, s) || i.useDefault && i.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(c._$Eu(e, i)))) return;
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
        const { wrapped: c } = o, d = this[a];
        c !== !0 || this._$AL.has(a) || d === void 0 || this.C(a, void 0, o, d);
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
O.elementStyles = [], O.shadowRootOptions = { mode: "open" }, O[z("elementProperties")] = /* @__PURE__ */ new Map(), O[z("finalized")] = /* @__PURE__ */ new Map(), ee == null || ee({ ReactiveElement: O }), (w.reactiveElementVersions ?? (w.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const I = globalThis, _e = (t) => t, Y = I.trustedTypes, ve = Y ? Y.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Te = "$lit$", x = `lit$${Math.random().toFixed(9).slice(2)}$`, De = "?" + x, Ze = `<${De}>`, E = document, L = () => E.createComment(""), H = (t) => t === null || typeof t != "object" && typeof t != "function", de = Array.isArray, Qe = (t) => de(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", te = `[ 	
\f\r]`, U = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ye = /-->/g, $e = />/g, P = RegExp(`>|${te}(?:([^\\s"'>=/]+)(${te}*=${te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), xe = /'/g, we = /"/g, Ee = /^(?:script|style|textarea|title)$/i, Xe = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), l = Xe(1), M = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), ke = /* @__PURE__ */ new WeakMap(), C = E.createTreeWalker(E, 129);
function Oe(t, e) {
  if (!de(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ve !== void 0 ? ve.createHTML(e) : e;
}
const et = (t, e) => {
  const s = t.length - 1, i = [];
  let n, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = U;
  for (let c = 0; c < s; c++) {
    const d = t[c];
    let r, h, p = -1, f = 0;
    for (; f < d.length && (o.lastIndex = f, h = o.exec(d), h !== null); ) f = o.lastIndex, o === U ? h[1] === "!--" ? o = ye : h[1] !== void 0 ? o = $e : h[2] !== void 0 ? (Ee.test(h[2]) && (n = RegExp("</" + h[2], "g")), o = P) : h[3] !== void 0 && (o = P) : o === P ? h[0] === ">" ? (o = n ?? U, p = -1) : h[1] === void 0 ? p = -2 : (p = o.lastIndex - h[2].length, r = h[1], o = h[3] === void 0 ? P : h[3] === '"' ? we : xe) : o === we || o === xe ? o = P : o === ye || o === $e ? o = U : (o = P, n = void 0);
    const g = o === P && t[c + 1].startsWith("/>") ? " " : "";
    a += o === U ? d + Ze : p >= 0 ? (i.push(r), d.slice(0, p) + Te + d.slice(p) + x + g) : d + x + (p === -2 ? c : g);
  }
  return [Oe(t, a + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class j {
  constructor({ strings: e, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let a = 0, o = 0;
    const c = e.length - 1, d = this.parts, [r, h] = et(e, s);
    if (this.el = j.createElement(r, i), C.currentNode = this.el.content, s === 2 || s === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (n = C.nextNode()) !== null && d.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const p of n.getAttributeNames()) if (p.endsWith(Te)) {
          const f = h[o++], g = n.getAttribute(p).split(x), _ = /([.?@])?(.*)/.exec(f);
          d.push({ type: 1, index: a, name: _[2], strings: g, ctor: _[1] === "." ? st : _[1] === "?" ? it : _[1] === "@" ? nt : G }), n.removeAttribute(p);
        } else p.startsWith(x) && (d.push({ type: 6, index: a }), n.removeAttribute(p));
        if (Ee.test(n.tagName)) {
          const p = n.textContent.split(x), f = p.length - 1;
          if (f > 0) {
            n.textContent = Y ? Y.emptyScript : "";
            for (let g = 0; g < f; g++) n.append(p[g], L()), C.nextNode(), d.push({ type: 2, index: ++a });
            n.append(p[f], L());
          }
        }
      } else if (n.nodeType === 8) if (n.data === De) d.push({ type: 2, index: a });
      else {
        let p = -1;
        for (; (p = n.data.indexOf(x, p + 1)) !== -1; ) d.push({ type: 7, index: a }), p += x.length - 1;
      }
      a++;
    }
  }
  static createElement(e, s) {
    const i = E.createElement("template");
    return i.innerHTML = e, i;
  }
}
function N(t, e, s = t, i) {
  var o, c;
  if (e === M) return e;
  let n = i !== void 0 ? (o = s._$Co) == null ? void 0 : o[i] : s._$Cl;
  const a = H(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((c = n == null ? void 0 : n._$AO) == null || c.call(n, !1), a === void 0 ? n = void 0 : (n = new a(t), n._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (e = N(t, n._$AS(t, e.values), n, i)), e;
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? E).importNode(s, !0);
    C.currentNode = n;
    let a = C.nextNode(), o = 0, c = 0, d = i[0];
    for (; d !== void 0; ) {
      if (o === d.index) {
        let r;
        d.type === 2 ? r = new J(a, a.nextSibling, this, e) : d.type === 1 ? r = new d.ctor(a, d.name, d.strings, this, e) : d.type === 6 && (r = new at(a, this, e)), this._$AV.push(r), d = i[++c];
      }
      o !== (d == null ? void 0 : d.index) && (a = C.nextNode(), o++);
    }
    return C.currentNode = E, n;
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
    e = N(this, e, s), H(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== M && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Qe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && H(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var a;
    const { values: s, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = j.createElement(Oe(i.h, i.h[0]), this.options)), i);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(s);
    else {
      const o = new tt(n, this), c = o.u(this.options);
      o.p(s), this.T(c), this._$AH = o;
    }
  }
  _$AC(e) {
    let s = ke.get(e.strings);
    return s === void 0 && ke.set(e.strings, s = new j(e)), s;
  }
  k(e) {
    de(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const a of e) n === s.length ? s.push(i = new J(this.O(L()), this.O(L()), this, this.options)) : i = s[n], i._$AI(a), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const n = _e(e).nextSibling;
      _e(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class G {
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
    if (a === void 0) e = N(this, e, s, 0), o = !H(e) || e !== this._$AH && e !== M, o && (this._$AH = e);
    else {
      const c = e;
      let d, r;
      for (e = a[0], d = 0; d < a.length - 1; d++) r = N(this, c[i + d], s, d), r === M && (r = this._$AH[d]), o || (o = !H(r) || r !== this._$AH[d]), r === u ? e = u : e !== u && (e += (r ?? "") + a[d + 1]), this._$AH[d] = r;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class st extends G {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class it extends G {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class nt extends G {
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
const se = I.litHtmlPolyfillSupport;
se == null || se(j, J), (I.litHtmlVersions ?? (I.litHtmlVersions = [])).push("3.3.3");
const ot = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const a = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new J(e.insertBefore(L(), a), a, void 0, s ?? {});
  }
  return n._$AI(t), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const T = globalThis;
class D extends O {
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
var Pe;
D._$litElement$ = !0, D.finalized = !0, (Pe = T.litElementHydrateSupport) == null || Pe.call(T, { LitElement: D });
const ie = T.litElementPolyfillSupport;
ie == null || ie({ LitElement: D });
(T.litElementVersions ?? (T.litElementVersions = [])).push("4.2.2");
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
const rt = { attribute: !0, type: String, converter: q, reflect: !1, hasChanged: le }, lt = (t = rt, e, s) => {
  const { kind: i, metadata: n } = s;
  let a = globalThis.litPropertyMetadata.get(n);
  if (a === void 0 && globalThis.litPropertyMetadata.set(n, a = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), a.set(s.name, t), i === "accessor") {
    const { name: o } = s;
    return { set(c) {
      const d = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(o, d, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(o, void 0, t, c), c;
    } };
  }
  if (i === "setter") {
    const { name: o } = s;
    return function(c) {
      const d = this[o];
      e.call(this, c), this.requestUpdate(o, d, t, !0, c);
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
function v(t) {
  return k({ ...t, state: !0, attribute: !1 });
}
var dt = Object.defineProperty, ct = Object.getOwnPropertyDescriptor, pe = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? ct(e, s) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && dt(e, s, n), n;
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
B.styles = re`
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
pe([
  k({ attribute: !1 })
], B.prototype, "hass", 2);
pe([
  k({ attribute: !1 })
], B.prototype, "config", 2);
B = pe([
  ce("schedule-studio-card-editor")
], B);
function pt(t) {
  return t.domain === "switch" ? "Plug" : t.supports_color_temp ? "CT" : t.is_dimmable ? "Dim" : "On/Off";
}
function Me(t, e) {
  return e ? t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || (t.area_name ?? "").toLowerCase().includes(e) || (t.floor_name ?? "").toLowerCase().includes(e) : !0;
}
function ut(t, e, s, i) {
  const n = !t.available, a = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline";
  return l`
    <button
      type="button"
      class="dp-chip ${e ? "selected" : ""} ${n ? "offline" : ""}"
      ?disabled=${s}
      @click=${() => i(t.entity_id)}
      title=${t.entity_id}
    >
      <ha-icon icon=${a} style="--mdc-icon-size:16px;"></ha-icon>
      <span>${t.name}</span>
      ${n ? l`<span class="dp-chip-tag offline">${e ? "Included · Offline" : "Offline · Tap to add"}</span>` : l`<span class="dp-chip-tag">${pt(t)}</span>`}
    </button>
  `;
}
function Ne(t, e, s, i) {
  const n = t.map((o) => o.entity_id);
  if (n.length > 0 && n.every((o) => e.has(o))) {
    const o = new Set(n);
    i(s.filter((c) => !o.has(c)));
  } else {
    const o = [...s];
    for (const c of n)
      e.has(c) || o.push(c);
    i(o);
  }
}
function Se(t, e, s, i, n, a) {
  const o = t.devices.filter((d) => Me(d, e));
  if (o.length === 0) return u;
  const c = o.every((d) => s.has(d.entity_id));
  return l`
    <div class="dp-area">
      <div class="dp-area-hdr">
        <span>${t.name}</span>
        ${!n && o.length > 1 ? l`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => Ne(o, s, i, a.onSetEntities)}
              >
                ${c ? "Clear" : "All"}
              </button>
            ` : u}
      </div>
      <div class="dp-grid">
        ${o.map(
    (d) => ut(d, s.has(d.entity_id), n, a.onToggleEntity)
  )}
      </div>
    </div>
  `;
}
function ht(t, e, s, i, n) {
  const a = s.trim().toLowerCase(), o = new Set(e), c = new Set(t.devices.devices.map((r) => r.entity_id)), d = e.filter((r) => !c.has(r));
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
        @input=${(r) => n.onSearch(r.target.value)}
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
                      @click=${() => n.onToggleEntity(r)}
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
    const h = r.areas.flatMap((f) => f.devices).filter((f) => Me(f, a));
    if (h.length === 0) return u;
    const p = h.every((f) => o.has(f.entity_id));
    return l`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${r.name}</span>
                    ${!i && h.length > 1 ? l`
                          <button
                            type="button"
                            class="ss-btn sm"
                            @click=${() => Ne(h, o, e, n.onSetEntities)}
                          >
                            ${p ? "Clear Floor" : "All Floor"}
                          </button>
                        ` : u}
                  </div>
                  ${r.areas.map(
      (f) => Se(f, a, o, e, i, n)
    )}
                </div>
              `;
  }) : t.devices.groups.map(
    (r) => Se(r, a, o, e, i, n)
  )}
    </div>
  `;
}
const ne = [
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
  const e = t.trim();
  if (!/^\d{1,2}:\d{2}$/.test(e)) return null;
  const [s, i] = e.split(":"), n = Number(s), a = Number(i);
  return n < 0 || n > 23 || a < 0 || a > 59 ? null : n * 60 + a;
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
  for (const c of t) {
    const d = $(c.resolved_start_time ?? c.time) ?? 0;
    let r = "night";
    d >= s && d < i ? r = "morning" : d >= i && d < n ? r = "afternoon" : d >= n && d < a && (r = "evening"), o[r].items.push(c);
  }
  for (const c of Object.values(o))
    c.items.sort(
      (d, r) => ($(d.resolved_start_time ?? d.time) ?? 0) - ($(r.resolved_start_time ?? r.time) ?? 0)
    );
  return [o.morning, o.afternoon, o.evening, o.night].filter(
    (c) => c.items.length > 0
  );
}
function ue(t) {
  const [e, s, i] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, i || 1));
}
function mt(t) {
  const e = t.getUTCFullYear(), s = String(t.getUTCMonth() + 1).padStart(2, "0"), i = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${s}-${i}`;
}
function Z(t) {
  if (!t || t.length < 10) return "";
  const e = ue(t);
  return `${e.getUTCDate()} ${ft[e.getUTCMonth()]}`;
}
function Ue(t, e) {
  const s = ue(t);
  return s.setUTCDate(s.getUTCDate() + e), mt(s);
}
function he(t) {
  return gt[ue(t).getUTCDay()];
}
function ze(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const i = Ue(t, s);
    e.set(he(i), { iso: i, isToday: s === 0 });
  }
  return ne.map((s) => {
    const i = e.get(s.key) ?? { iso: t, isToday: !1 };
    return {
      ...s,
      iso: i.iso,
      isToday: i.isToday,
      shortDate: Z(i.iso)
    };
  });
}
function _t(t, e, s, i) {
  const a = ze(s).find((p) => p.key === e), o = (a == null ? void 0 : a.iso) ?? s, c = Ue(o, -1), d = he(c), r = /* @__PURE__ */ new Set();
  for (const p of i)
    p.days.includes(e) && (r.add(p.schedule_a_id), r.add(p.schedule_b_id));
  const h = [];
  for (const p of t) {
    if (!p.enabled) continue;
    const f = $(p.resolved_start_time ?? p.time);
    if (f === null) continue;
    const g = p.has_off_time && p.action === "on" ? $(p.resolved_off_time ?? p.off_time) : null, _ = g !== null && g < f, y = p.fade_type === "slow" ? Math.max(0, p.fade_duration) : 0, Ie = p.is_one_off ? p.one_off_date === o : p.days.includes(e), Le = _ && (p.is_one_off ? p.one_off_date === c : p.days.includes(d)), Q = p.is_one_off ? Z(p.one_off_date) : "", X = r.has(p.id);
    if (Le && g !== null && g > 0) {
      const S = g / 1440 * 100, R = y > 0 ? Math.min(S, y / 1440 * 100) : 0;
      h.push({
        key: `${p.id}_tail`,
        schedule: p,
        leftPct: 0,
        widthPct: S,
        fadeInPct: 0,
        fadeOutPct: R,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: X,
        oneOffLabel: Q,
        timeRangeLabel: `00:00 → ${W(g)}`
      });
    }
    if (Ie) {
      const S = f / 1440 * 100;
      if (g !== null) {
        const R = _ ? 1440 : Math.max(f + 15, g), A = Math.max(1.2, (R - f) / 1440 * 100), He = y > 0 ? Math.min(A, y / 1440 * 100) : 0, je = !_ && y > 0 ? Math.min(A, y / 1440 * 100) : 0;
        h.push({
          key: `${p.id}_head`,
          schedule: p,
          leftPct: S,
          widthPct: Math.min(100 - S, A),
          fadeInPct: He,
          fadeOutPct: je,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: X,
          oneOffLabel: Q,
          timeRangeLabel: `${W(f)} → ${W(g)}${_ ? " (+1d)" : ""}`
        });
      } else {
        const R = Math.max(20, y), A = Math.min(100 - S, R / 1440 * 100);
        h.push({
          key: `${p.id}_pt`,
          schedule: p,
          leftPct: S,
          widthPct: A,
          fadeInPct: p.action === "on" && y > 0 ? A : 0,
          fadeOutPct: p.action === "off" && y > 0 ? A : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: X,
          oneOffLabel: Q,
          timeRangeLabel: `${W(f)}${y > 0 ? ` (${y}m fade)` : ""}`
        });
      }
    }
  }
  return h.sort((p, f) => p.leftPct - f.leftPct || p.schedule.name.localeCompare(f.schedule.name)), h;
}
function K(t, e) {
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
const vt = [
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
  for (const s of vt)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function $t(t) {
  const {
    skip_date: e,
    skip_mode: s,
    resolved_start_time: i,
    resolved_off_time: n,
    clamp_warning: a,
    next_run: o,
    next_run_leg: c,
    skip_active: d,
    ...r
  } = t;
  return { ...r, name: t.name.trim() || "Untitled Schedule" };
}
function xt(t) {
  const e = t.resolved_start_time ?? t.time, s = t.resolved_off_time ?? t.off_time;
  return t.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : t.has_off_time && t.action === "on" && s ? `Skipping will suppress the next Start (${e}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${e}.`;
}
const wt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Ae(t, e) {
  const s = t.prefix === "off", i = t.allowSun || t.triggerType !== "time", n = (d, r, h) => e({ [s ? r : d]: h }), a = t.hasEarliest ? $(t.earliestTime) : null, o = t.hasLatest ? $(t.latestTime) : null, c = a !== null && o !== null && a > o;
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
                  @click=${() => n("trigger_type", "off_trigger_type", d)}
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
              @change=${(d) => n("time", "off_time", d.target.value)}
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
              @input=${(d) => n("sun_offset", "off_sun_offset", Number(d.target.value))}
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
                      @change=${(d) => n(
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
                      @change=${(d) => n(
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
function kt(t, e, s, i, n) {
  const a = !t.permissions.can_edit, o = yt(e, s), c = !!(s && e.id), d = (r) => {
    const h = ne.map((p) => p.key).filter(
      (p) => p === r ? !e.days.includes(r) : e.days.includes(p)
    );
    n.onPatchDraft({ days: h });
  };
  return l`
    ${a ? l`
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
              @input=${(r) => n.onPatchDraft({ name: r.target.value })}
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
                @change=${(r) => n.onPatchDraft({ enabled: r.target.checked })}
              />
              <span>Enabled</span>
            </label>
          </div>

          ${c && !a ? l`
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
                  ${e.has_off_time && e.action === "on" ? l`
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
                ${o ? l`<div class="sc-meta">Save changes before previewing.</div>` : u}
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

          ${e.is_one_off ? l`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${e.one_off_date || t.sun_times.date}
                    ?disabled=${a}
                    @change=${(r) => n.onPatchDraft({
    one_off_date: r.target.value || t.sun_times.date
  })}
                  />
                </div>
              ` : l`
                <div class="ed-field">
                  <label>Days</label>
                  <div class="ed-days">
                    ${ne.map(
    (r) => l`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(r.key) ? "active" : ""}"
                          ?disabled=${a}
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

          ${Ae(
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

          ${e.action === "on" ? l`
                <div style="padding-top:8px; border-top:1px solid var(--divider-color);">
                  <label class="ed-inline" style="cursor:pointer;">
                    <span class="ed-row-label" style="font-weight:600; color:var(--primary-text-color);">
                      Paired Auto-Off
                    </span>
                    <input
                      type="checkbox"
                      .checked=${e.has_off_time}
                      ?disabled=${a}
                      @change=${(r) => n.onPatchDraft({
    has_off_time: r.target.checked,
    off_time: e.off_time || "22:30"
  })}
                    />
                  </label>
                  ${e.has_off_time ? l`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${Ae(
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

          ${e.fade_type === "slow" ? l`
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
                    @input=${(r) => n.onPatchDraft({ fade_duration: Number(r.target.value) })}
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
                    ?disabled=${a}
                    @input=${(r) => n.onPatchDraft({ brightness: Number(r.target.value) })}
                  />
                </div>

                <div class="ed-field">
                  <div class="ed-inline">
                    <label>Colour Temperature</label>
                    <strong>${e.color_temp} K</strong>
                  </div>
                  <div class="ss-chip-row">
                    ${wt.map((r) => {
    const h = t.settings.presets[r.key], p = e.color_preset === r.key && e.color_temp === h;
    return l`
                        <button
                          type="button"
                          class="ss-chip ${p ? "active amber" : ""}"
                          ?disabled=${a}
                          @click=${() => n.onPatchDraft({ color_preset: r.key, color_temp: h })}
                        >
                          <span>${r.label}</span>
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
                    @input=${(r) => n.onPatchDraft({
    color_preset: "custom",
    color_temp: Number(r.target.value)
  })}
                  />
                </div>

                <label class="ed-inline" style="cursor:pointer;">
                  <span class="ed-row-label">Include already-on lights (glide smoothly)</span>
                  <input
                    type="checkbox"
                    .checked=${e.include_already_on}
                    ?disabled=${a}
                    @change=${(r) => n.onPatchDraft({ include_already_on: r.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Floor/Area Device Picker -->
      <div class="ed-col">
        ${ht(t, e.entities, i, a, {
    onSearch: n.onDeviceSearch,
    onToggleEntity: (r) => {
      const h = e.entities.includes(r);
      n.onPatchDraft({
        entities: h ? e.entities.filter((p) => p !== r) : [...e.entities, r]
      });
    },
    onSetEntities: (r) => n.onPatchDraft({ entities: r })
  })}
      </div>
    </div>

    <div class="ed-actions">
      <button type="button" class="ss-btn" @click=${n.onCancel}>Cancel</button>
      ${a ? u : l`
            <button type="button" class="ss-btn primary" @click=${n.onSave}>
              <ha-icon icon="mdi:content-save-outline"></ha-icon>
              <span>${c ? "Save Changes" : "Create Schedule"}</span>
            </button>
          `}
    </div>
  `;
}
function St(t) {
  const e = t.resolved_start_time ?? t.time;
  let s = e;
  if (t.trigger_type === "sunrise" || t.trigger_type === "sunset") {
    const i = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", n = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${i}${n} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function At(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${Z(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function Pt(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), i = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${i}`;
}
function Ct(t, e, s) {
  const i = bt(t.schedules, t.settings.buckets), n = t.schedules.filter((a) => a.enabled).length;
  return l`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${n} active · ${t.schedules.length} total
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
    (a) => l`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr">
                <ha-icon icon=${a.icon}></ha-icon>
                <span>${a.label}</span>
              </div>
              <div class="sc-list">
                ${a.items.map((o) => {
      const c = o.action === "off" ? "144, 164, 174" : Re(o.color_temp || 3e3), d = o.enabled ? `background: rgba(${c}, 0.24); border-color: rgba(${c}, 0.65);` : "", r = o.action === "off" ? "mdi:lightbulb-off-outline" : o.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", h = o.enabled && !o.is_one_off;
      return l`
                    <div class="sc-row ${o.enabled ? "" : "disabled"}">
                      <button
                        class="sc-icon-btn"
                        style=${d}
                        title=${o.enabled ? "Disable schedule" : "Enable schedule"}
                        aria-label=${`${o.enabled ? "Disable" : "Enable"} ${o.name}`}
                        @click=${(p) => {
        p.stopPropagation(), s.onToggleEnabled(o);
      }}
                      >
                        <ha-icon icon=${r}></ha-icon>
                      </button>

                      <button class="sc-row-body" @click=${() => s.onEditSchedule(o)}>
                        <div class="sc-row-name">${o.name}</div>
                        <div class="sc-row-sub">
                          <span>${St(o)}</span>
                          <span>· ${At(o)}</span>
                          <span>· ${o.entities.length} device${o.entities.length === 1 ? "" : "s"}</span>
                          ${o.skip_active ? l`<span class="sc-pill amber">Skipped ${Z(o.skip_date)}</span>` : u}
                          ${o.clamp_warning ? l`<span class="sc-pill amber">Clamp warning</span>` : u}
                        </div>
                      </button>

                      ${h ? l`
                            <button
                              class="sc-skip-btn ${o.skip_active ? "active" : ""}"
                              title=${o.skip_active ? "Clear skip" : "Skip next run"}
                              aria-label=${`${o.skip_active ? "Clear skip for" : "Skip next run of"} ${o.name}`}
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
    (a) => l`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${a.name}</strong>
                            <div class="sc-meta">${a.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${t.permissions.can_edit ? l`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => s.onRestoreDeleted(a.id)}
                                  >
                                    Restore
                                  </button>
                                ` : u}
                            ${t.permissions.can_admin_actions ? l`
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
      <button class="sc-drawer-hdr" aria-expanded=${e.logOpen} @click=${s.onToggleLogDrawer}>
        <span>Recent Run Log (${t.run_log.length})</span>
        <ha-icon icon=${e.logOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
      </button>
      ${e.logOpen ? l`
            <div class="sc-drawer-body">
              ${t.run_log.length === 0 ? l`<div class="sc-meta">No runs logged yet.</div>` : t.run_log.slice(0, 20).map(
    (a) => l`
                      <div class="sc-drawer-row">
                        <div>
                          <strong>${a.schedule_name}</strong>
                          <span class="sc-meta"> · ${a.leg}/${a.action}</span>
                          ${a.shadow ? l`<span class="sc-pill amber">Shadow</span>` : u}
                          ${a.skipped ? l`<span class="sc-pill">Skipped</span>` : u}
                        </div>
                        <span class="sc-meta">${Pt(a.timestamp)}</span>
                      </div>
                    `
  )}
            </div>
          ` : u}
    </div>
  `;
}
const Tt = [
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" }
], Dt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Et(t, e, s) {
  const i = !t.permissions.can_admin_actions, n = Object.entries(t.rescue_lamps), a = (o) => {
    var r;
    const c = o.target, d = (r = c.files) == null ? void 0 : r[0];
    c.value = "", d && d.text().then((h) => {
      const p = JSON.parse(h);
      if (!p || typeof p != "object" || !Array.isArray(p.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(p);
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
          ${Tt.map(
    (o) => l`
              <div class="ed-field">
                <label>${o.label}</label>
                <input
                  class="ed-input"
                  type="time"
                  .value=${e.buckets[o.key]}
                  ?disabled=${i}
                  @change=${(c) => s.onPatchBucket(o.key, c.target.value)}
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
        ${Dt.map(
    (o) => l`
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
                @input=${(c) => s.onPatchPreset(o.key, Number(c.target.value))}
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
    const o = new Set(t.devices.hidden_devices.map((r) => r.entity_id)), c = t.settings.hidden_entities.filter(
      (r) => !o.has(r)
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
            <span>Fade-Out Rescue Lamps (${n.length})</span>
          </div>
          ${!i && n.length > 0 ? l`
                <button type="button" class="ss-btn danger sm" @click=${() => s.onClearRescue()}>
                  Clear All
                </button>
              ` : u}
        </div>
        ${n.length === 0 ? l`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>` : n.map(
    ([o, c]) => l`
                <div class="sc-drawer-row">
                  <div>
                    <strong>${o}</strong>
                    <span class="sc-meta">
                      · ${c.brightness_pct}%${c.color_temp_kelvin ? ` · ${c.color_temp_kelvin} K` : ""}
                    </span>
                  </div>
                  ${i ? u : l`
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
                    @change=${a}
                  />
                </label>
              </div>
            </div>
          `}
    </div>
  `;
}
const Ot = re`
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
function Mt(t, e, s, i) {
  const n = ze(t.sun_times.date), a = n.find((g) => g.key === e), o = _t(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts
  ), c = $(t.sun_times.sunrise), d = $(t.sun_times.sunset), r = c !== null ? c / 1440 * 100 : null, h = d !== null ? d / 1440 * 100 : null, p = /* @__PURE__ */ new Date(), f = a != null && a.isToday ? (p.getHours() * 60 + p.getMinutes()) / 1440 * 100 : null;
  return l`
    <div class="tl-days">
      ${n.map(
    (g) => l`
          <button
            class="tl-day-btn ${g.key === e ? "active" : ""}"
            @click=${() => s(g.key)}
          >
            <span>${g.label}</span>
            <small>${g.isToday ? "Today" : g.shortDate}</small>
          </button>
        `
  )}
    </div>

    <div class="tl-legend">
      <span>Sunrise ${t.sun_times.sunrise}</span>
      <span>Sunset ${t.sun_times.sunset}</span>
      ${f !== null ? l`<span>Red line = Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${r !== null ? l`<div class="tl-marker" style="left:${r}%" title="Sunrise ${t.sun_times.sunrise}"></div>` : u}
      ${h !== null ? l`<div class="tl-marker" style="left:${h}%" title="Sunset ${t.sun_times.sunset}"></div>` : u}
      ${f !== null ? l`<div class="tl-marker now" style="left:${f}%" title="Now"></div>` : u}

      ${o.length === 0 ? l`<div class="ss-empty">No enabled schedules on ${(a == null ? void 0 : a.label) ?? e}.</div>` : l`
            <div class="tl-lanes">
              ${o.map((g) => {
    const _ = g.schedule.action === "off" ? "144, 164, 174" : Re(g.schedule.color_temp || 3e3), y = `left:${g.leftPct}%; width:${g.widthPct}%; background:rgba(${_}, 0.28); border-color:rgba(${_}, 0.72);`;
    return l`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${g.schedule.name}</strong>
                        ${g.oneOffLabel ? l` <span class="sc-pill">${g.oneOffLabel}</span>` : u}
                        ${g.isOvernightTail ? l` <span class="sc-meta">(overnight)</span>` : u}
                        ${g.hasConflict ? l` <span class="sc-pill amber">Conflict</span>` : u}
                      </span>
                      <span class="sc-meta">${g.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${g.hasConflict ? "conflict" : ""}"
                        style=${y}
                        title="${g.schedule.name}: ${g.timeRangeLabel} — tap to edit"
                        @click=${() => i(g.schedule)}
                      >
                        ${g.fadeInPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, g.fadeInPct / Math.max(g.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${_}, 0.05), rgba(${_}, 0.55));"
                            ></span>` : u}
                        ${g.fadeOutPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, g.fadeOutPct / Math.max(g.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${_}, 0.55), rgba(${_}, 0.05));"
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
var Nt = Object.defineProperty, Rt = Object.getOwnPropertyDescriptor, b = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Rt(e, s) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Nt(e, s, n), n;
};
let m = class extends D {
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
          (a) => {
            const o = this._studio === null;
            this._studio = a, o && (this._selectedDay = he(a.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(a.settings));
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
    this._studio && (this._draft = K(this._studio.settings, this._studio.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._tab = "editor");
  }
  _openEditSchedule(t) {
    this._draft = structuredClone(t), this._editingSavedId = t.id, this._deviceSearch = "", this._tab = "editor";
  }
  async _saveDraft() {
    const t = this._draft ?? (this._studio ? K(this._studio.settings, this._studio.sun_times.date) : null);
    if (!t) return;
    const e = $t(t), s = await this._send({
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
            <p><strong>${t.name}</strong> — ${xt(t)}</p>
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
    ], i = t && (this._draft ?? K(t.settings, t.sun_times.date)), n = t && this._editingSavedId ? t.schedules.find((a) => a.id === this._editingSavedId) ?? null : null;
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
      (a) => l`
              <button
                type="button"
                role="tab"
                aria-selected=${this._tab === a.id}
                class="ss-tab ${this._tab === a.id ? "active" : ""}"
                @click=${() => {
        a.id === "editor" && !this._draft && t && (this._draft = K(t.settings, t.sun_times.date), this._editingSavedId = null), a.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._tab = a.id;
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
          ${t ? this._tab === "timeline" ? Mt(
      t,
      this._selectedDay,
      (a) => {
        this._selectedDay = a;
      },
      (a) => this._openEditSchedule(a)
    ) : this._tab === "editor" && i ? kt(t, i, n, this._deviceSearch, {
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
        o && (this._openEditSchedule(o.schedule), this._showToast("info", `Duplicated "${o.schedule.name}".`));
      },
      onPreview: (a, o) => {
        t.options.shadow_mode ? this._previewModal = { scheduleId: a, leg: o } : this._executePreview(a, o);
      },
      onDelete: async (a) => {
        await this._send({
          type: "schedule_studio/soft_delete_schedule",
          schedule_id: a
        }) && (this._draft = null, this._editingSavedId = null, this._tab = "schedules", this._showToast("info", "Moved schedule to Deleted Automations."));
      }
    }) : this._tab === "settings" && !e ? Et(
      t,
      this._settingsDraft ?? structuredClone(t.settings),
      {
        onPatchSettings: (a) => {
          const o = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = { ...o, ...a };
        },
        onPatchBucket: (a, o) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            buckets: { ...c.buckets, [a]: o }
          };
        },
        onPatchPreset: (a, o) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            presets: { ...c.presets, [a]: o }
          };
        },
        onSaveSettings: async () => {
          const a = this._settingsDraft ?? structuredClone(t.settings), o = await this._send({
            type: "schedule_studio/update_settings",
            settings: a
          });
          o && (this._settingsDraft = structuredClone(o.settings), this._showToast("info", "Settings saved."));
        },
        onHideEntity: async (a) => {
          const o = Array.from(
            /* @__PURE__ */ new Set([...t.settings.hidden_entities, a])
          ), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: o }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
          });
        },
        onUnhideEntity: async (a) => {
          const o = t.settings.hidden_entities.filter((d) => d !== a), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: o }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
          });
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
    ) : Ct(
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
        onPurgeDeleted: (a) => {
          const o = a ? t.deleted_schedules.find((c) => c.id === a) : void 0;
          this._purgeModal = {
            id: a,
            name: o == null ? void 0 : o.name,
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
  v()
], m.prototype, "_studio", 2);
b([
  v()
], m.prototype, "_tab", 2);
b([
  v()
], m.prototype, "_selectedDay", 2);
b([
  v()
], m.prototype, "_draft", 2);
b([
  v()
], m.prototype, "_editingSavedId", 2);
b([
  v()
], m.prototype, "_deviceSearch", 2);
b([
  v()
], m.prototype, "_settingsDraft", 2);
b([
  v()
], m.prototype, "_deletedOpen", 2);
b([
  v()
], m.prototype, "_logOpen", 2);
b([
  v()
], m.prototype, "_conflictsOpen", 2);
b([
  v()
], m.prototype, "_toast", 2);
b([
  v()
], m.prototype, "_skipModal", 2);
b([
  v()
], m.prototype, "_previewModal", 2);
b([
  v()
], m.prototype, "_importModal", 2);
b([
  v()
], m.prototype, "_purgeModal", 2);
m = b([
  ce("schedule-studio-card")
], m);
let F = class extends D {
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
F.styles = re`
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
