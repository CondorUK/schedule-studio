/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const X = globalThis, pe = X.ShadowRoot && (X.ShadyCSS === void 0 || X.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ue = Symbol(), $e = /* @__PURE__ */ new WeakMap();
let Re = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== ue) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (pe && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = $e.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && $e.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ze = (t) => new Re(typeof t == "string" ? t : t + "", void 0, ue), he = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, a, r) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + t[r + 1], t[0]);
  return new Re(s, t, ue);
}, Xe = (t, e) => {
  if (pe) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), a = X.litNonce;
    a !== void 0 && i.setAttribute("nonce", a), i.textContent = s.cssText, t.appendChild(i);
  }
}, ye = pe ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return Ze(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Qe, defineProperty: et, getOwnPropertyDescriptor: tt, getOwnPropertyNames: st, getOwnPropertySymbols: it, getPrototypeOf: nt } = Object, C = globalThis, xe = C.trustedTypes, at = xe ? xe.emptyScript : "", ae = C.reactiveElementPolyfillSupport, F = (t, e) => t, Q = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? at : null;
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
} }, ge = (t, e) => !Qe(t, e), we = { attribute: !0, type: String, converter: Q, reflect: !1, useDefault: !1, hasChanged: ge };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), C.litPropertyMetadata ?? (C.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let z = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = we) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), a = this.getPropertyDescriptor(e, i, s);
      a !== void 0 && et(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: a, set: r } = tt(this.prototype, e) ?? { get() {
      return this[s];
    }, set(n) {
      this[s] = n;
    } };
    return { get: a, set(n) {
      const c = a == null ? void 0 : a.call(this);
      r == null || r.call(this, n), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? we;
  }
  static _$Ei() {
    if (this.hasOwnProperty(F("elementProperties"))) return;
    const e = nt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(F("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(F("properties"))) {
      const s = this.properties, i = [...st(s), ...it(s)];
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
      for (const a of i) s.unshift(ye(a));
    } else e !== void 0 && s.push(ye(e));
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
    return Xe(e, this.constructor.elementStyles), e;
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
    var r;
    const i = this.constructor.elementProperties.get(e), a = this.constructor._$Eu(e, i);
    if (a !== void 0 && i.reflect === !0) {
      const n = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : Q).toAttribute(s, i.type);
      this._$Em = e, n == null ? this.removeAttribute(a) : this.setAttribute(a, n), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var r, n;
    const i = this.constructor, a = i._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const c = i.getPropertyOptions(a), d = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((r = c.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? c.converter : Q;
      this._$Em = a;
      const o = d.fromAttribute(s, c.type);
      this[a] = o ?? ((n = this._$Ej) == null ? void 0 : n.get(a)) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, a = !1, r) {
    var n;
    if (e !== void 0) {
      const c = this.constructor;
      if (a === !1 && (r = this[e]), i ?? (i = c.getPropertyOptions(e)), !((i.hasChanged ?? ge)(r, s) || i.useDefault && i.reflect && r === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(c._$Eu(e, i)))) return;
      this.C(e, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: i, reflect: a, wrapped: r }, n) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, n ?? s ?? this[e]), r !== !0 || n !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (s = void 0), this._$AL.set(e, s)), a === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const a = this.constructor.elementProperties;
      if (a.size > 0) for (const [r, n] of a) {
        const { wrapped: c } = n, d = this[r];
        c !== !0 || this._$AL.has(r) || d === void 0 || this.C(r, void 0, n, d);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((a) => {
        var r;
        return (r = a.hostUpdate) == null ? void 0 : r.call(a);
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
z.elementStyles = [], z.shadowRootOptions = { mode: "open" }, z[F("elementProperties")] = /* @__PURE__ */ new Map(), z[F("finalized")] = /* @__PURE__ */ new Map(), ae == null || ae({ ReactiveElement: z }), (C.reactiveElementVersions ?? (C.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const B = globalThis, ke = (t) => t, ee = B.trustedTypes, Se = ee ? ee.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Ue = "$lit$", A = `lit$${Math.random().toFixed(9).slice(2)}$`, ze = "?" + A, rt = `<${ze}>`, U = document, K = () => U.createComment(""), J = (t) => t === null || typeof t != "object" && typeof t != "function", fe = Array.isArray, ot = (t) => fe(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", re = `[ 	
\f\r]`, I = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Me = /-->/g, Ae = />/g, D = RegExp(`>|${re}(?:([^\\s"'>=/]+)(${re}*=${re}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ce = /'/g, Pe = /"/g, Le = /^(?:script|style|textarea|title)$/i, lt = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), l = lt(1), L = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Ee = /* @__PURE__ */ new WeakMap(), T = U.createTreeWalker(U, 129);
function je(t, e) {
  if (!fe(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Se !== void 0 ? Se.createHTML(e) : e;
}
const dt = (t, e) => {
  const s = t.length - 1, i = [];
  let a, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = I;
  for (let c = 0; c < s; c++) {
    const d = t[c];
    let o, g, h = -1, f = 0;
    for (; f < d.length && (n.lastIndex = f, g = n.exec(d), g !== null); ) f = n.lastIndex, n === I ? g[1] === "!--" ? n = Me : g[1] !== void 0 ? n = Ae : g[2] !== void 0 ? (Le.test(g[2]) && (a = RegExp("</" + g[2], "g")), n = D) : g[3] !== void 0 && (n = D) : n === D ? g[0] === ">" ? (n = a ?? I, h = -1) : g[1] === void 0 ? h = -2 : (h = n.lastIndex - g[2].length, o = g[1], n = g[3] === void 0 ? D : g[3] === '"' ? Pe : Ce) : n === Pe || n === Ce ? n = D : n === Me || n === Ae ? n = I : (n = D, a = void 0);
    const b = n === D && t[c + 1].startsWith("/>") ? " " : "";
    r += n === I ? d + rt : h >= 0 ? (i.push(o), d.slice(0, h) + Ue + d.slice(h) + A + b) : d + A + (h === -2 ? c : b);
  }
  return [je(t, r + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class W {
  constructor({ strings: e, _$litType$: s }, i) {
    let a;
    this.parts = [];
    let r = 0, n = 0;
    const c = e.length - 1, d = this.parts, [o, g] = dt(e, s);
    if (this.el = W.createElement(o, i), T.currentNode = this.el.content, s === 2 || s === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (a = T.nextNode()) !== null && d.length < c; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const h of a.getAttributeNames()) if (h.endsWith(Ue)) {
          const f = g[n++], b = a.getAttribute(h).split(A), p = /([.?@])?(.*)/.exec(f);
          d.push({ type: 1, index: r, name: p[2], strings: b, ctor: p[1] === "." ? pt : p[1] === "?" ? ut : p[1] === "@" ? ht : te }), a.removeAttribute(h);
        } else h.startsWith(A) && (d.push({ type: 6, index: r }), a.removeAttribute(h));
        if (Le.test(a.tagName)) {
          const h = a.textContent.split(A), f = h.length - 1;
          if (f > 0) {
            a.textContent = ee ? ee.emptyScript : "";
            for (let b = 0; b < f; b++) a.append(h[b], K()), T.nextNode(), d.push({ type: 2, index: ++r });
            a.append(h[f], K());
          }
        }
      } else if (a.nodeType === 8) if (a.data === ze) d.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = a.data.indexOf(A, h + 1)) !== -1; ) d.push({ type: 7, index: r }), h += A.length - 1;
      }
      r++;
    }
  }
  static createElement(e, s) {
    const i = U.createElement("template");
    return i.innerHTML = e, i;
  }
}
function j(t, e, s = t, i) {
  var n, c;
  if (e === L) return e;
  let a = i !== void 0 ? (n = s._$Co) == null ? void 0 : n[i] : s._$Cl;
  const r = J(e) ? void 0 : e._$litDirective$;
  return (a == null ? void 0 : a.constructor) !== r && ((c = a == null ? void 0 : a._$AO) == null || c.call(a, !1), r === void 0 ? a = void 0 : (a = new r(t), a._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = a : s._$Cl = a), a !== void 0 && (e = j(t, a._$AS(t, e.values), a, i)), e;
}
class ct {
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
    const { el: { content: s }, parts: i } = this._$AD, a = ((e == null ? void 0 : e.creationScope) ?? U).importNode(s, !0);
    T.currentNode = a;
    let r = T.nextNode(), n = 0, c = 0, d = i[0];
    for (; d !== void 0; ) {
      if (n === d.index) {
        let o;
        d.type === 2 ? o = new G(r, r.nextSibling, this, e) : d.type === 1 ? o = new d.ctor(r, d.name, d.strings, this, e) : d.type === 6 && (o = new gt(r, this, e)), this._$AV.push(o), d = i[++c];
      }
      n !== (d == null ? void 0 : d.index) && (r = T.nextNode(), n++);
    }
    return T.currentNode = U, a;
  }
  p(e) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, s), s += i.strings.length - 2) : i._$AI(e[s])), s++;
  }
}
class G {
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
    e = j(this, e, s), J(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== L && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ot(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && J(this._$AH) ? this._$AA.nextSibling.data = e : this.T(U.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var r;
    const { values: s, _$litType$: i } = e, a = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = W.createElement(je(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === a) this._$AH.p(s);
    else {
      const n = new ct(a, this), c = n.u(this.options);
      n.p(s), this.T(c), this._$AH = n;
    }
  }
  _$AC(e) {
    let s = Ee.get(e.strings);
    return s === void 0 && Ee.set(e.strings, s = new W(e)), s;
  }
  k(e) {
    fe(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, a = 0;
    for (const r of e) a === s.length ? s.push(i = new G(this.O(K()), this.O(K()), this, this.options)) : i = s[a], i._$AI(r), a++;
    a < s.length && (this._$AR(i && i._$AB.nextSibling, a), s.length = a);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const a = ke(e).nextSibling;
      ke(e).remove(), e = a;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class te {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, i, a, r) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = a, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(e, s = this, i, a) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) e = j(this, e, s, 0), n = !J(e) || e !== this._$AH && e !== L, n && (this._$AH = e);
    else {
      const c = e;
      let d, o;
      for (e = r[0], d = 0; d < r.length - 1; d++) o = j(this, c[i + d], s, d), o === L && (o = this._$AH[d]), n || (n = !J(o) || o !== this._$AH[d]), o === u ? e = u : e !== u && (e += (o ?? "") + r[d + 1]), this._$AH[d] = o;
    }
    n && !a && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class pt extends te {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class ut extends te {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class ht extends te {
  constructor(e, s, i, a, r) {
    super(e, s, i, a, r), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = j(this, e, s, 0) ?? u) === L) return;
    const i = this._$AH, a = e === u && i !== u || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== u && (i === u || a);
    a && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class gt {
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
const oe = B.litHtmlPolyfillSupport;
oe == null || oe(W, G), (B.litHtmlVersions ?? (B.litHtmlVersions = [])).push("3.3.3");
const ft = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let a = i._$litPart$;
  if (a === void 0) {
    const r = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = a = new G(e.insertBefore(K(), r), r, void 0, s ?? {});
  }
  return a._$AI(t), a;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const N = globalThis;
class R extends z {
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
var Ne;
R._$litElement$ = !0, R.finalized = !0, (Ne = N.litElementHydrateSupport) == null || Ne.call(N, { LitElement: R });
const le = N.litElementPolyfillSupport;
le == null || le({ LitElement: R });
(N.litElementVersions ?? (N.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const be = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const bt = { attribute: !0, type: String, converter: Q, reflect: !1, hasChanged: ge }, mt = (t = bt, e, s) => {
  const { kind: i, metadata: a } = s;
  let r = globalThis.litPropertyMetadata.get(a);
  if (r === void 0 && globalThis.litPropertyMetadata.set(a, r = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), r.set(s.name, t), i === "accessor") {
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
function P(t) {
  return (e, s) => typeof s == "object" ? mt(t, e, s) : ((i, a, r) => {
    const n = a.hasOwnProperty(r);
    return a.constructor.createProperty(r, i), n ? Object.getOwnPropertyDescriptor(a, r) : void 0;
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
var vt = Object.defineProperty, _t = Object.getOwnPropertyDescriptor, me = (t, e, s, i) => {
  for (var a = i > 1 ? void 0 : i ? _t(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (a = (i ? n(e, s, a) : n(a)) || a);
  return i && a && vt(e, s, a), a;
};
let V = class extends R {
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
V.styles = he`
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
  P({ attribute: !1 })
], V.prototype, "hass", 2);
me([
  P({ attribute: !1 })
], V.prototype, "config", 2);
V = me([
  be("schedule-studio-card-editor")
], V);
function $t(t) {
  return t.domain === "switch" ? "Plug" : t.supports_color_temp ? "CT" : t.supports_color ? "Color" : t.is_dimmable ? "Dim" : "On/Off";
}
function He(t, e) {
  return e ? t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || (t.area_name ?? "").toLowerCase().includes(e) || (t.floor_name ?? "").toLowerCase().includes(e) : !0;
}
function yt(t, e, s, i) {
  const a = !t.available, r = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", n = t.has_kelvin_bounds ? `${t.entity_id} · ${t.min_color_temp_kelvin}–${t.max_color_temp_kelvin} K` : t.entity_id;
  return l`
    <button
      type="button"
      class="dp-chip ${e ? "selected" : ""} ${a ? "offline" : ""}"
      ?disabled=${s}
      @click=${() => i(t.entity_id)}
      title=${n}
    >
      <ha-icon icon=${r} style="--mdc-icon-size:16px;"></ha-icon>
      <span>${t.name}</span>
      ${a ? l`<span class="dp-chip-tag offline">${e ? "Included · Offline" : "Offline · Tap to add"}</span>` : l`<span class="dp-chip-tag">${$t(t)}</span>`}
    </button>
  `;
}
function Ie(t, e, s, i) {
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
function Oe(t, e, s, i, a, r) {
  const n = t.devices.filter((d) => He(d, e));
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
                @click=${() => Ie(n, s, i, r.onSetEntities)}
              >
                ${c ? "Clear" : "All"}
              </button>
            ` : u}
      </div>
      <div class="dp-grid">
        ${n.map(
    (d) => yt(d, s.has(d.entity_id), a, r.onToggleEntity)
  )}
      </div>
    </div>
  `;
}
function xt(t, e, s, i, a) {
  const r = s.trim().toLowerCase(), n = new Set(e), c = new Set(t.devices.devices.map((o) => o.entity_id)), d = e.filter((o) => !c.has(o));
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
        @input=${(o) => a.onSearch(o.target.value)}
      />

      ${d.length > 0 ? l`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${d.map(
    (o) => l`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${i}
                      @click=${() => a.onToggleEntity(o)}
                      title="Click to remove from schedule"
                    >
                      <ha-icon icon="mdi:help-circle-outline" style="--mdc-icon-size:16px;"></ha-icon>
                      <span>${o}</span>
                      <span class="dp-chip-tag offline">Included · Hidden/Missing</span>
                    </button>
                  `
  )}
              </div>
            </div>
          ` : u}

      ${t.devices.devices.length === 0 ? l`<div class="ss-empty">No lights or smart plugs discovered.</div>` : t.devices.grouping === "floor" ? t.devices.groups.map((o) => {
    const g = o.areas.flatMap((f) => f.devices).filter((f) => He(f, r));
    if (g.length === 0) return u;
    const h = g.every((f) => n.has(f.entity_id));
    return l`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${o.name}</span>
                    ${!i && g.length > 1 ? l`
                          <button
                            type="button"
                            class="ss-btn sm"
                            @click=${() => Ie(g, n, e, a.onSetEntities)}
                          >
                            ${h ? "Clear Floor" : "All Floor"}
                          </button>
                        ` : u}
                  </div>
                  ${o.areas.map(
      (f) => Oe(f, r, n, e, i, a)
    )}
                </div>
              `;
  }) : t.devices.groups.map(
    (o) => Oe(o, r, n, e, i, a)
  )}
    </div>
  `;
}
const ce = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], wt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], kt = [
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
  const [s, i] = e.split(":"), a = Number(s), r = Number(i);
  return a < 0 || a > 23 || r < 0 || r > 59 ? null : a * 60 + r;
}
function Y(t) {
  const e = Math.max(0, Math.min(1439, Math.round(t))), s = String(Math.floor(e / 60)).padStart(2, "0"), i = String(e % 60).padStart(2, "0");
  return `${s}:${i}`;
}
function St(t) {
  return t.fade_type === "fast" || t.fade_duration <= 0 ? 0 : t.fade_duration;
}
function De(t) {
  return t <= 0 ? { fade_type: "fast", fade_duration: 0 } : { fade_type: "slow", fade_duration: t };
}
function Fe(t, e) {
  return t <= 0 ? e != null ? `Instant (${e}s)` : "Instant" : t < 1 ? `${Math.round(t * 60)}s` : `${t} min`;
}
function Be(t) {
  const e = Math.max(1500, Math.min(9e3, t));
  if (e <= 6500) {
    const r = (e - 1500) / 5e3, n = Math.round(255 - Math.max(0, r - 0.65) * 40), c = Math.round(120 + Math.min(1, r * 1.35) * 125), d = Math.round(35 + Math.pow(r, 1.35) * 220);
    return `${n}, ${c}, ${d}`;
  }
  const s = (e - 6500) / 2500, i = Math.round(241 - s * 70), a = Math.round(245 - s * 35);
  return `${i}, ${a}, 255`;
}
function Ke(t, e) {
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
  const i = new Map(s.map((r) => [r.entity_id, r])), a = [];
  for (const r of e) {
    const n = i.get(r);
    !n || !(n.has_kelvin_bounds ?? n.supports_color_temp) || (t < n.min_color_temp_kelvin || t > n.max_color_temp_kelvin) && a.push(n);
  }
  return a;
}
function At(t, e) {
  const s = x(e.morning) ?? 300, i = x(e.afternoon) ?? 720, a = x(e.evening) ?? 960, r = x(e.night) ?? 1260, n = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const c of t) {
    const d = x(c.resolved_start_time ?? c.time) ?? 0;
    let o = "night";
    d >= s && d < i ? o = "morning" : d >= i && d < a ? o = "afternoon" : d >= a && d < r && (o = "evening"), n[o].items.push(c);
  }
  for (const c of Object.values(n))
    c.items.sort(
      (d, o) => (x(d.resolved_start_time ?? d.time) ?? 0) - (x(o.resolved_start_time ?? o.time) ?? 0)
    );
  return [n.morning, n.afternoon, n.evening, n.night].filter(
    (c) => c.items.length > 0
  );
}
function ve(t) {
  const [e, s, i] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, i || 1));
}
function Ct(t) {
  const e = t.getUTCFullYear(), s = String(t.getUTCMonth() + 1).padStart(2, "0"), i = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${s}-${i}`;
}
function se(t) {
  if (!t || t.length < 10) return "";
  const e = ve(t);
  return `${e.getUTCDate()} ${kt[e.getUTCMonth()]}`;
}
function Je(t, e) {
  const s = ve(t);
  return s.setUTCDate(s.getUTCDate() + e), Ct(s);
}
function _e(t) {
  return wt[ve(t).getUTCDay()];
}
function We(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const i = Je(t, s);
    e.set(_e(i), { iso: i, isToday: s === 0 });
  }
  return ce.map((s) => {
    const i = e.get(s.key) ?? { iso: t, isToday: !1 };
    return {
      ...s,
      iso: i.iso,
      isToday: i.isToday,
      shortDate: se(i.iso)
    };
  });
}
function Pt(t, e, s) {
  const i = e == null ? void 0 : e[s];
  return i ? { sunrise: i.sunrise, sunset: i.sunset } : { sunrise: t.sunrise, sunset: t.sunset };
}
function de(t, e, s, i, a, r, n, c, d) {
  if (t === "time" || !d)
    return x(c ?? e);
  const o = x(t === "sunrise" ? d.sunrise : d.sunset);
  if (o === null) return x(c ?? e);
  const g = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let h = Math.max(0, Math.min(1439, o + g));
  const f = i ? x(a) : null, b = r ? x(n) : null;
  return f !== null && b !== null && f > b || (f !== null && h < f && (h = f), b !== null && h > b && (h = b)), h;
}
function Et(t, e, s, i, a) {
  const n = We(s).find((p) => p.key === e), c = (n == null ? void 0 : n.iso) ?? s, d = Je(c, -1), o = _e(d), g = a == null ? void 0 : a[c], h = (a == null ? void 0 : a[d]) ?? g, f = /* @__PURE__ */ new Set();
  for (const p of i)
    p.days.includes(e) && (f.add(p.schedule_a_id), f.add(p.schedule_b_id));
  const b = [];
  for (const p of t) {
    if (!p.enabled) continue;
    const v = de(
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
    if (v === null) continue;
    const y = p.has_off_time && p.action === "on" ? de(
      p.off_trigger_type,
      p.off_time,
      p.off_sun_offset,
      p.off_has_earliest,
      p.off_earliest_time,
      p.off_has_latest,
      p.off_latest_time,
      p.resolved_off_time,
      g
    ) : null, S = y !== null && y < v, m = y !== null ? de(
      p.trigger_type,
      p.time,
      p.sun_offset,
      p.has_earliest,
      p.earliest_time,
      p.has_latest,
      p.latest_time,
      p.resolved_start_time,
      h
    ) : null, M = y !== null && m !== null && y < m, k = p.fade_type === "slow" ? Math.max(0, p.fade_duration) : 0, Ve = p.is_one_off ? p.one_off_date === c : p.days.includes(e), qe = M && (p.is_one_off ? p.one_off_date === d : p.days.includes(o)), ie = p.is_one_off ? se(p.one_off_date) : "", ne = f.has(p.id);
    if (qe && y !== null && y > 0) {
      const E = y / 1440 * 100, H = k > 0 ? Math.min(E, k / 1440 * 100) : 0;
      b.push({
        key: `${p.id}_tail`,
        schedule: p,
        leftPct: 0,
        widthPct: E,
        fadeInPct: 0,
        fadeOutPct: H,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: ne,
        oneOffLabel: ie,
        timeRangeLabel: `00:00 → ${Y(y)}`
      });
    }
    if (Ve) {
      const E = v / 1440 * 100;
      if (y !== null) {
        const H = S ? 1440 : Math.max(v + 15, y), O = Math.max(1.2, (H - v) / 1440 * 100), Ge = k > 0 ? Math.min(O, k / 1440 * 100) : 0, Ye = !S && k > 0 ? Math.min(O, k / 1440 * 100) : 0;
        b.push({
          key: `${p.id}_head`,
          schedule: p,
          leftPct: E,
          widthPct: Math.min(100 - E, O),
          fadeInPct: Ge,
          fadeOutPct: Ye,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: ne,
          oneOffLabel: ie,
          timeRangeLabel: `${Y(v)} → ${Y(y)}${S ? " (+1d)" : ""}`
        });
      } else {
        const H = Math.max(20, k), O = Math.min(100 - E, H / 1440 * 100);
        b.push({
          key: `${p.id}_pt`,
          schedule: p,
          leftPct: E,
          widthPct: O,
          fadeInPct: p.action === "on" && k > 0 ? O : 0,
          fadeOutPct: p.action === "off" && k > 0 ? O : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: ne,
          oneOffLabel: ie,
          timeRangeLabel: `${Y(v)}${k > 0 ? ` (${Fe(k)} fade)` : ""}`
        });
      }
    }
  }
  return b.sort((p, v) => p.leftPct - v.leftPct || p.schedule.name.localeCompare(v.schedule.name)), b;
}
function Z(t, e) {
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
function Dt(t, e) {
  if (!e) return !0;
  for (const s of Ot)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function Tt(t) {
  const {
    skip_date: e,
    skip_mode: s,
    resolved_start_time: i,
    resolved_off_time: a,
    clamp_warning: r,
    next_run: n,
    next_run_leg: c,
    skip_active: d,
    ...o
  } = t;
  return { ...o, name: t.name.trim() || "Untitled Schedule" };
}
function Nt(t) {
  const e = t.resolved_start_time ?? t.time, s = t.resolved_off_time ?? t.off_time;
  return t.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : t.has_off_time && t.action === "on" && s ? `Skipping will suppress the next Start (${e}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${e}.`;
}
const Rt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Te(t, e) {
  const s = t.prefix === "off", i = t.allowSun || t.triggerType !== "time", a = (d, o, g) => e({ [s ? o : d]: g }), r = t.hasEarliest ? x(t.earliestTime) : null, n = t.hasLatest ? x(t.latestTime) : null, c = r !== null && n !== null && r > n;
  return l`
    ${i ? l`
          <div class="ss-chip-row">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([d, o, g]) => l`
                <button
                  type="button"
                  class="ss-chip ${t.triggerType === d ? "active amber" : ""}"
                  ?disabled=${t.readonly}
                  @click=${() => a("trigger_type", "off_trigger_type", d)}
                >
                  <ha-icon icon=${g}></ha-icon>
                  <span>${o}</span>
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
    const o = d.target.checked;
    t.prefix === "start" ? e({
      has_earliest: o,
      ...o ? { earliest_time: t.earliestTime || "16:00" } : {}
    }) : e({
      off_has_earliest: o,
      ...o ? { off_earliest_time: t.earliestTime || "16:00" } : {}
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
    const o = d.target.checked;
    t.prefix === "start" ? e({
      has_latest: o,
      ...o ? { latest_time: t.latestTime || "20:30" } : {}
    }) : e({
      off_has_latest: o,
      ...o ? { off_latest_time: t.latestTime || "20:30" } : {}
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
function Ut(t, e, s, i, a) {
  const r = !t.permissions.can_edit, n = Dt(e, s), c = !!(s && e.id), d = (o) => {
    const g = ce.map((h) => h.key).filter(
      (h) => h === o ? !e.days.includes(o) : e.days.includes(h)
    );
    a.onPatchDraft({ days: g });
  };
  return l`
    ${r ? l`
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
              ?disabled=${r}
              @input=${(o) => a.onPatchDraft({ name: o.target.value })}
            />
          </div>

          <div class="ed-inline">
            <div class="ss-chip-row">
              <button
                type="button"
                class="ss-chip ${e.action === "on" ? "active green" : ""}"
                ?disabled=${r}
                @click=${() => a.onPatchDraft({ action: "on" })}
              >
                <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
                <span>Turn On</span>
              </button>
              <button
                type="button"
                class="ss-chip ${e.action === "off" ? "active amber" : ""}"
                ?disabled=${r}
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
                ?disabled=${r}
                @change=${(o) => a.onPatchDraft({ enabled: o.target.checked })}
              />
              <span>Enabled</span>
            </label>
          </div>

          ${c && !r ? l`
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
              ?disabled=${r}
              @click=${() => a.onPatchDraft({ is_one_off: !1 })}
            >
              <ha-icon icon="mdi:repeat"></ha-icon>
              <span>Recurring</span>
            </button>
            <button
              type="button"
              class="ss-chip ${e.is_one_off ? "active amber" : ""}"
              ?disabled=${r}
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
                    ?disabled=${r}
                    @change=${(o) => a.onPatchDraft({
    one_off_date: o.target.value || t.sun_times.date
  })}
                  />
                </div>
              ` : l`
                <div class="ed-field">
                  <label>Days</label>
                  <div class="ed-days">
                    ${ce.map(
    (o) => l`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(o.key) ? "active" : ""}"
                          ?disabled=${r}
                          aria-label=${o.label}
                          @click=${() => d(o.key)}
                        >
                          ${o.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${Te(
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
      readonly: r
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
                      ?disabled=${r}
                      @change=${(o) => a.onPatchDraft({
    has_off_time: o.target.checked,
    off_time: e.off_time || "22:30"
  })}
                    />
                  </label>
                  ${e.has_off_time ? l`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${Te(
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
      readonly: r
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

          ${(() => {
    const o = St(e), g = o <= 0 ? 0 : Math.max(1, Math.round(o));
    return l`
              <div class="ed-field">
                <div class="ed-inline">
                  <label>Fade</label>
                  <strong>${Fe(o, t.settings.default_transition)}</strong>
                </div>
                <div class="ss-chip-row">
                  ${[
      [0, "Instant"],
      [0.25, "15s"],
      [0.5, "30s"],
      [5, "5m"],
      [15, "15m"],
      [60, "60m"]
    ].map(
      ([h, f]) => l`
                      <button
                        type="button"
                        class="ss-chip ${o === h ? h === 0 ? "active" : "active amber" : ""}"
                        ?disabled=${r}
                        @click=${() => a.onPatchDraft(De(h))}
                      >
                        <span>${f}</span>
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
                  .value=${String(g)}
                  ?disabled=${r}
                  @input=${(h) => a.onPatchDraft(De(Number(h.target.value)))}
                />
              </div>
            `;
  })()}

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
                    ?disabled=${r}
                    @input=${(o) => a.onPatchDraft({ brightness: Number(o.target.value) })}
                  />
                </div>

                ${(() => {
    const o = Ke(
      t.settings,
      t.devices.kelvin_range
    ), g = Math.min(o.min, e.color_temp), h = Math.max(o.max, e.color_temp), f = Mt(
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
                            (${o.min}–${o.max} K · ${o.isOverride ? "Override" : "Auto"})
                          </span>
                        </label>
                        <strong>${e.color_temp} K</strong>
                      </div>
                      <div class="ss-chip-row">
                        ${Rt.map((b) => {
      const p = t.settings.presets[b.key], v = e.color_preset === b.key && e.color_temp === p;
      return l`
                            <button
                              type="button"
                              class="ss-chip ${v ? "active amber" : ""}"
                              ?disabled=${r}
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
                        min=${String(g)}
                        max=${String(h)}
                        step="50"
                        .value=${String(e.color_temp)}
                        ?disabled=${r}
                        @input=${(b) => a.onPatchDraft({
      color_preset: "custom",
      color_temp: Number(b.target.value)
    })}
                      />
                      ${f.length > 0 ? l`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${f.map(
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
                    ?disabled=${r}
                    @change=${(o) => a.onPatchDraft({ include_already_on: o.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Floor/Area Device Picker -->
      <div class="ed-col">
        ${xt(t, e.entities, i, r, {
    onSearch: a.onDeviceSearch,
    onToggleEntity: (o) => {
      const g = e.entities.includes(o);
      a.onPatchDraft({
        entities: g ? e.entities.filter((h) => h !== o) : [...e.entities, o]
      });
    },
    onSetEntities: (o) => a.onPatchDraft({ entities: o })
  })}
      </div>
    </div>

    <div class="ed-actions">
      <button type="button" class="ss-btn" @click=${a.onCancel}>Cancel</button>
      ${r ? u : l`
            <button type="button" class="ss-btn primary" @click=${a.onSave}>
              <ha-icon icon="mdi:content-save-outline"></ha-icon>
              <span>${c ? "Save Changes" : "Create Schedule"}</span>
            </button>
          `}
    </div>
  `;
}
function zt(t) {
  const e = t.resolved_start_time ?? t.time;
  let s = e;
  if (t.trigger_type === "sunrise" || t.trigger_type === "sunset") {
    const i = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", a = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${i}${a} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function Lt(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${se(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function jt(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), i = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${i}`;
}
function Ht(t, e, s) {
  const i = At(t.schedules, t.settings.buckets), a = t.schedules.filter((r) => r.enabled).length;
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
    (r) => l`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr ${r.key}">
                <ha-icon icon=${r.icon}></ha-icon>
                <span>${r.label}</span>
              </div>
              <div class="sc-list">
                ${r.items.map((n) => {
      const c = n.action === "off" ? "129, 140, 248" : Be(n.color_temp || 3e3), d = n.enabled ? `--row-rgb: ${c};` : "", o = n.action === "off" ? "mdi:lightbulb-off-outline" : n.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", g = n.enabled && !n.is_one_off;
      return l`
                    <div class="sc-row ${n.enabled ? "enabled" : "disabled"}" style=${d}>
                      <button
                        class="sc-icon-btn"
                        title=${n.enabled ? "Disable schedule" : "Enable schedule"}
                        aria-label=${`${n.enabled ? "Disable" : "Enable"} ${n.name}`}
                        @click=${(h) => {
        h.stopPropagation(), s.onToggleEnabled(n);
      }}
                      >
                        <ha-icon icon=${o}></ha-icon>
                      </button>

                      <button class="sc-row-body" @click=${() => s.onEditSchedule(n)}>
                        <div class="sc-row-name">${n.name}</div>
                        <div class="sc-row-sub">
                          <span>${zt(n)}</span>
                          <span>· ${Lt(n)}</span>
                          <span>· ${n.entities.length} device${n.entities.length === 1 ? "" : "s"}</span>
                          ${n.skip_active ? l`<span class="sc-pill amber">Skipped ${se(n.skip_date)}</span>` : u}
                          ${n.clamp_warning ? l`<span class="sc-pill amber">Clamp warning</span>` : u}
                        </div>
                      </button>

                      ${g ? l`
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
    (r) => l`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${r.name}</strong>
                            <div class="sc-meta">${r.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${t.permissions.can_edit ? l`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => s.onRestoreDeleted(r.id)}
                                  >
                                    Restore
                                  </button>
                                ` : u}
                            ${t.permissions.can_admin_actions ? l`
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
      ${e.logOpen ? l`
            <div class="sc-drawer-body">
              ${t.run_log.length === 0 ? l`<div class="sc-meta">No runs logged yet.</div>` : t.run_log.slice(0, 20).map(
    (r) => l`
                      <div class="sc-drawer-row">
                        <div>
                          <strong>${r.schedule_name}</strong>
                          <span class="sc-meta"> · ${r.leg}/${r.action}</span>
                          ${r.shadow ? l`<span class="sc-pill amber">Shadow</span>` : u}
                          ${r.skipped ? l`<span class="sc-pill">Skipped</span>` : u}
                        </div>
                        <span class="sc-meta">${jt(r.timestamp)}</span>
                      </div>
                    `
  )}
            </div>
          ` : u}
    </div>
  `;
}
const It = [
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" }
], Ft = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Bt(t) {
  return t.color_temp_kelvin ? ` · ${t.color_temp_kelvin} K` : t.white ? " · White" : t.rgbww_color || t.rgbw_color || t.rgb_color || t.xy_color || t.hs_color ? " · Color" : "";
}
function Kt(t, e, s) {
  const i = !t.permissions.can_admin_actions, a = Object.entries(t.rescue_lamps), r = (n) => {
    var o;
    const c = n.target, d = (o = c.files) == null ? void 0 : o[0];
    c.value = "", d && d.text().then((g) => {
      const h = JSON.parse(g);
      if (!h || typeof h != "object" || !Array.isArray(h.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(h);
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
          ${It.map(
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
    const n = t.devices.kelvin_range, c = Ke(e, n), d = !!e.kelvin_range_override, o = (n == null ? void 0 : n.full_min) ?? 2e3, g = (n == null ? void 0 : n.full_max) ?? 6500, h = (n == null ? void 0 : n.workable_min) ?? 2e3, f = (n == null ? void 0 : n.workable_max) ?? 6500, b = o < h || g > f;
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>Colour Temperature Range &amp; Presets</span>
            </div>

            <div class="sc-meta">
              ${n != null && n.detected ? n.has_disjoint_ranges ? l`Detected across ${n.light_count} light${n.light_count === 1 ? "" : "s"}:
                      installed lights have non-overlapping Kelvin bounds, so the full
                      <strong>${o}–${g} K</strong> span is shown and each bulb clamps
                      safely to its own limits.` : l`Detected across ${n.light_count} light${n.light_count === 1 ? "" : "s"}:
                      workable range <strong>${h}–${f} K</strong> (supported
                      natively by all)${b ? l` · full hardware span <strong>${o}–${g} K</strong>` : u}.` : l`No tunable-white lights detected yet — using default
                    <strong>2000–6500 K</strong>.`}
            </div>

            <label class="ed-inline" style="cursor:pointer;">
              <span class="ed-row-label">Override Kelvin range</span>
              <input
                type="checkbox"
                .checked=${d}
                ?disabled=${i}
                @change=${(p) => {
      const v = p.target.checked;
      s.onPatchSettings({
        kelvin_range_override: v,
        ...v ? {
          kelvin_min: e.kelvin_min ?? o,
          kelvin_max: e.kelvin_max ?? g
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
                        .value=${String(e.kelvin_min ?? o)}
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

            ${Ft.map((p) => {
      const v = e.presets[p.key], y = Math.min(c.min, v), S = Math.max(c.max, v);
      return l`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>${p.label}</label>
                    <strong>${v} K</strong>
                  </div>
                  <input
                    class="ss-kelvin-slider"
                    type="range"
                    min=${String(y)}
                    max=${String(S)}
                    step="50"
                    .value=${String(v)}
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
              @change=${(n) => s.onPatchSettings({
    default_transition: Number(n.target.value)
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
    const n = new Set(t.devices.hidden_devices.map((o) => o.entity_id)), c = t.settings.hidden_entities.filter(
      (o) => !n.has(o)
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
                      @change=${(o) => {
      const g = o.target;
      g.value && (s.onHideEntity(g.value), g.value = "");
    }}
                    >
                      <option value="">Select a device to hide…</option>
                      ${t.devices.devices.map(
      (o) => l`<option value=${o.entity_id}>${o.name} (${o.entity_id})</option>`
    )}
                    </select>
                  </div>
                ` : u}

            ${d === 0 ? l`<div class="sc-meta">No hidden devices.</div>` : l`
                  <div class="dp-grid">
                    ${t.devices.hidden_devices.map(
      (o) => l`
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
                    ${c.map(
      (o) => l`
                        <button
                          type="button"
                          class="dp-chip offline"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(o)}
                          title="Click to remove from hidden list"
                        >
                          <span>${o}</span>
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
                      · ${c.brightness_pct}%${Bt(c)}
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
                    @change=${r}
                  />
                </label>
              </div>
            </div>
          `}
    </div>
  `;
}
const Jt = he`
  :host {
    display: block;
    color: var(--primary-text-color);
    font-family: var(--paper-font-body1_-_font-family, inherit);
    box-sizing: border-box;
    --ss-pad: 16px;
    --ss-gap: 12px;
    --ss-radius: 13px;
    --ss-amber-rgb: var(--rgb-amber-color, 255, 152, 0);
    --ss-primary-rgb: var(--rgb-primary-color, 14, 165, 233);
    --ss-green-rgb: var(--rgb-green-color, 76, 175, 80);
    --ss-red-rgb: var(--rgb-red-color, 244, 67, 54);
    --ss-blue-rgb: var(--rgb-blue-color, 33, 150, 243);
    --ss-indigo-rgb: 129, 140, 248;
    --ss-surface: color-mix(in srgb, var(--card-background-color) 62%, var(--secondary-background-color));
    --ss-surface-soft: color-mix(in srgb, var(--card-background-color) 78%, var(--secondary-background-color));
    --ss-border: color-mix(in srgb, var(--divider-color) 85%, transparent);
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
      radial-gradient(circle at 12% 0%, rgba(255, 158, 44, 0.1), transparent 46%),
      radial-gradient(circle at 88% 0%, rgba(56, 189, 248, 0.09), transparent 46%);
  }
  .ss-brand-mark {
    flex-shrink: 0;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
  }
  .ss-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.18rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    min-width: 0;
  }
  .ss-title span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ss-tabs-wrap {
    padding: 0 var(--ss-pad) 12px;
    border-bottom: 1px solid var(--ss-border);
  }
  .ss-tabs {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 12px;
    background: var(--ss-surface);
    border: 1px solid var(--ss-border);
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
    border-radius: 9px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s;
  }
  .ss-tab:hover:not(.active) {
    color: var(--primary-text-color);
    background: rgba(var(--ss-primary-rgb), 0.08);
  }
  .ss-tab ha-icon {
    --mdc-icon-size: 18px;
  }
  .ss-tab.active {
    background: var(--card-background-color);
    border-color: rgba(var(--ss-primary-rgb), 0.45);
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
    padding: 7px 14px;
    border-radius: 10px;
    border: 1px solid var(--ss-border);
    background: var(--ss-surface);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: transform 0.12s, box-shadow 0.15s, border-color 0.15s, filter 0.15s;
  }
  .ss-btn:hover:not(:disabled) {
    filter: brightness(1.06);
  }
  .ss-btn ha-icon {
    --mdc-icon-size: 17px;
  }
  .ss-btn.primary {
    background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
    border-color: rgba(56, 189, 248, 0.55);
    color: #ffffff;
    box-shadow: 0 2px 10px rgba(14, 165, 233, 0.28);
  }
  .ss-btn.primary ha-icon {
    color: #ffffff;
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
    border: 1px solid var(--ss-border);
    background: var(--card-background-color);
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.83rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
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
    margin-bottom: 16px;
  }
  .sc-bucket-hdr {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.74rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--secondary-text-color);
    margin: 0 0 8px 2px;
  }
  .sc-bucket-hdr ha-icon {
    --mdc-icon-size: 16px;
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
    gap: 8px;
  }
  .sc-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border-radius: var(--ss-radius);
    border: 1px solid var(--ss-border);
    background: var(--ss-surface-soft);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
    transition: border-color 0.15s, box-shadow 0.15s, opacity 0.15s, transform 0.12s;
  }
  .sc-row.enabled {
    border-left: 3px solid rgba(var(--row-rgb), 0.9);
    background:
      linear-gradient(90deg, rgba(var(--row-rgb), 0.12) 0%, transparent 42%),
      var(--ss-surface-soft);
  }
  .sc-row.enabled:hover {
    border-color: rgba(var(--row-rgb), 0.52);
    border-left-color: rgba(var(--row-rgb), 1);
    box-shadow: 0 3px 12px rgba(var(--row-rgb), 0.12);
  }
  :host([compact]) .sc-row {
    padding: 7px 9px;
  }
  .sc-row.disabled {
    opacity: 0.56;
  }
  .sc-icon-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1.5px solid var(--ss-border);
    background: var(--ss-surface);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    cursor: pointer;
    color: var(--secondary-text-color);
    transition: transform 0.12s, box-shadow 0.15s, background 0.15s;
  }
  .sc-row.enabled .sc-icon-btn {
    background: radial-gradient(
      circle at 35% 30%,
      rgba(var(--row-rgb), 0.42),
      rgba(var(--row-rgb), 0.2)
    );
    border-color: rgba(var(--row-rgb), 0.8);
    color: color-mix(in srgb, rgb(var(--row-rgb)) 78%, var(--primary-text-color));
    box-shadow: 0 0 14px rgba(var(--row-rgb), 0.28);
  }
  .sc-icon-btn:hover {
    transform: scale(1.05);
  }
  .sc-icon-btn ha-icon {
    --mdc-icon-size: 21px;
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
    gap: 14px;
    font-size: 0.78rem;
    color: var(--secondary-text-color);
    margin-bottom: 8px;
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
    padding: 34px 8px 10px;
    overflow: hidden;
  }
  .tl-sky-ribbon {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    opacity: 0.92;
  }
  .tl-ruler {
    position: absolute;
    top: 10px;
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
    top: 28px;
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
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    background: var(--ss-surface-soft);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
    padding: 13px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ed-card-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    font-weight: 700;
  }
  .ed-card-title ha-icon {
    --mdc-icon-size: 17px;
    color: rgb(var(--ss-primary-rgb));
    background: rgba(var(--ss-primary-rgb), 0.14);
    padding: 4px;
    border-radius: 8px;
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
function Wt(t, e, s, i) {
  const a = We(t.sun_times.date), r = a.find((m) => m.key === e), n = (r == null ? void 0 : r.iso) ?? t.sun_times.date, c = Pt(t.sun_times, t.sun_times_by_date, n), d = Et(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts,
    t.sun_times_by_date
  ), o = x(c.sunrise), g = x(c.sunset), h = o !== null ? o / 1440 * 100 : null, f = g !== null ? g / 1440 * 100 : null, b = h ?? 29, p = f ?? 75, v = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, b - 6).toFixed(1)}%, #fb923c ${b.toFixed(1)}%, #38bdf8 ${Math.min(p - 4, b + 9).toFixed(1)}%, #38bdf8 ${Math.max(b + 4, p - 9).toFixed(1)}%, #f97316 ${p.toFixed(1)}%, #312e81 ${Math.min(100, p + 6).toFixed(1)}%, #1e1b4b 100%);`, y = /* @__PURE__ */ new Date(), S = r != null && r.isToday ? (y.getHours() * 60 + y.getMinutes()) / 1440 * 100 : null;
  return l`
    <div class="tl-days">
      ${a.map(
    (m) => l`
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
      <span class="tl-legend-item"><i class="tl-dot sunrise"></i>Sunrise ${c.sunrise}</span>
      <span class="tl-legend-item"><i class="tl-dot sunset"></i>Sunset ${c.sunset}</span>
      ${S !== null ? l`<span class="tl-legend-item"><i class="tl-dot now"></i>Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-sky-ribbon" style=${v} aria-hidden="true"></div>
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${h !== null ? l`<div class="tl-marker sunrise" style="left:${h}%" title="Sunrise ${c.sunrise}"></div>` : u}
      ${f !== null ? l`<div class="tl-marker sunset" style="left:${f}%" title="Sunset ${c.sunset}"></div>` : u}
      ${S !== null ? l`<div class="tl-marker now" style="left:${S}%" title="Now"></div>` : u}

      ${d.length === 0 ? l`<div class="ss-empty">No enabled schedules on ${(r == null ? void 0 : r.label) ?? e}.</div>` : l`
            <div class="tl-lanes">
              ${d.map((m) => {
    const M = m.schedule.action === "off" ? "129, 140, 248" : Be(m.schedule.color_temp || 3e3), k = `left:${m.leftPct}%; width:${m.widthPct}%; background:rgba(${M}, 0.36); border-color:rgba(${M}, 0.85); box-shadow: 0 0 8px rgba(${M}, 0.22);`;
    return l`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${m.schedule.name}</strong>
                        ${m.oneOffLabel ? l` <span class="sc-pill">${m.oneOffLabel}</span>` : u}
                        ${m.isOvernightTail ? l` <span class="sc-meta">(overnight)</span>` : u}
                        ${m.hasConflict ? l` <span class="sc-pill amber">Conflict</span>` : u}
                      </span>
                      <span class="sc-meta">${m.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${m.hasConflict ? "conflict" : ""}"
                        style=${k}
                        title="${m.schedule.name}: ${m.timeRangeLabel} — tap to edit"
                        @click=${() => i(m.schedule)}
                      >
                        ${m.fadeInPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, m.fadeInPct / Math.max(m.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${M}, 0.05), rgba(${M}, 0.55));"
                            ></span>` : u}
                        ${m.fadeOutPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, m.fadeOutPct / Math.max(m.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${M}, 0.55), rgba(${M}, 0.05));"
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
var Vt = Object.defineProperty, qt = Object.getOwnPropertyDescriptor, _ = (t, e, s, i) => {
  for (var a = i > 1 ? void 0 : i ? qt(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (a = (i ? n(e, s, a) : n(a)) || a);
  return i && a && Vt(e, s, a), a;
};
let $ = class extends R {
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
          (r) => {
            const n = this._studio === null;
            this._studio = r, n && (this._selectedDay = _e(r.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(r.settings));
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
    this._studio && (this._draft = Z(this._studio.settings, this._studio.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._tab = "editor");
  }
  _openEditSchedule(t) {
    this._draft = structuredClone(t), this._editingSavedId = t.id, this._deviceSearch = "", this._tab = "editor";
  }
  async _saveDraft() {
    const t = this._draft ?? (this._studio ? Z(this._studio.settings, this._studio.sun_times.date) : null);
    if (!t) return;
    const e = Tt(t), s = await this._send({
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
    ], i = t && (this._draft ?? Z(t.settings, t.sun_times.date)), a = t && this._editingSavedId ? t.schedules.find((r) => r.id === this._editingSavedId) ?? null : null;
    return l`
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
      (r) => l`
                <button
                  type="button"
                  role="tab"
                  aria-selected=${this._tab === r.id}
                  class="ss-tab ${this._tab === r.id ? "active" : ""}"
                  @click=${() => {
        r.id === "editor" && !this._draft && t && (this._draft = Z(t.settings, t.sun_times.date), this._editingSavedId = null), r.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._tab = r.id;
      }}
                >
                  <ha-icon icon=${r.icon}></ha-icon>
                  <span>${r.label}</span>
                </button>
              `
    )}
          </div>
        </div>

        ${t ? this._renderHeaderBanners(t) : u}

        <div class="ss-body">
          ${t ? this._tab === "timeline" ? Wt(
      t,
      this._selectedDay,
      (r) => {
        this._selectedDay = r;
      },
      (r) => this._openEditSchedule(r)
    ) : this._tab === "editor" && i ? Ut(t, i, a, this._deviceSearch, {
      onPatchDraft: (r) => {
        this._draft = { ...i, ...r };
      },
      onDeviceSearch: (r) => {
        this._deviceSearch = r;
      },
      onSave: () => void this._saveDraft(),
      onCancel: () => {
        this._draft = null, this._editingSavedId = null, this._tab = "schedules";
      },
      onDuplicate: async (r) => {
        const n = await this._send({
          type: "schedule_studio/duplicate_schedule",
          schedule_id: r
        });
        n && (this._openEditSchedule(n.schedule), this._showToast("info", `Duplicated "${n.schedule.name}".`));
      },
      onPreview: (r, n) => {
        t.options.shadow_mode ? this._previewModal = { scheduleId: r, leg: n } : this._executePreview(r, n);
      },
      onDelete: async (r) => {
        await this._send({
          type: "schedule_studio/soft_delete_schedule",
          schedule_id: r
        }) && (this._draft = null, this._editingSavedId = null, this._tab = "schedules", this._showToast("info", "Moved schedule to Deleted Automations."));
      }
    }) : this._tab === "settings" && !e ? Kt(
      t,
      this._settingsDraft ?? structuredClone(t.settings),
      {
        onPatchSettings: (r) => {
          const n = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = { ...n, ...r };
        },
        onPatchBucket: (r, n) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            buckets: { ...c.buckets, [r]: n }
          };
        },
        onPatchPreset: (r, n) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            presets: { ...c.presets, [r]: n }
          };
        },
        onSaveSettings: async () => {
          const r = this._settingsDraft ?? structuredClone(t.settings), n = await this._send({
            type: "schedule_studio/update_settings",
            settings: r
          });
          n && (this._settingsDraft = structuredClone(n.settings), this._showToast("info", "Settings saved."));
        },
        onHideEntity: async (r) => {
          const n = Array.from(
            /* @__PURE__ */ new Set([...t.settings.hidden_entities, r])
          ), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: n }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
          });
        },
        onUnhideEntity: async (r) => {
          const n = t.settings.hidden_entities.filter((d) => d !== r), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: n }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
          });
        },
        onClearRescue: (r) => void this._send(
          r ? { type: "schedule_studio/clear_rescue", entity_id: r } : { type: "schedule_studio/clear_rescue" }
        ),
        onExportJson: () => void this._exportJson(),
        onImportJson: (r) => {
          this._importModal = r;
        },
        onError: (r) => this._showToast("error", r)
      }
    ) : Ht(
      t,
      { deletedOpen: this._deletedOpen, logOpen: this._logOpen },
      {
        onNewSchedule: () => this._openNewSchedule(),
        onEditSchedule: (r) => this._openEditSchedule(r),
        onToggleEnabled: (r) => void this._send({
          type: "schedule_studio/set_enabled",
          schedule_id: r.id,
          enabled: !r.enabled
        }),
        onRequestSkip: (r) => {
          this._skipModal = r;
        },
        onClearSkip: (r) => void this._send({
          type: "schedule_studio/clear_skip",
          schedule_id: r.id
        }),
        onToggleDeletedDrawer: () => {
          this._deletedOpen = !this._deletedOpen;
        },
        onToggleLogDrawer: () => {
          this._logOpen = !this._logOpen;
        },
        onRestoreDeleted: (r) => void this._send({
          type: "schedule_studio/restore_schedule",
          schedule_id: r
        }),
        onPurgeDeleted: (r) => {
          const n = r ? t.deleted_schedules.find((c) => c.id === r) : void 0;
          this._purgeModal = {
            id: r,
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
$.styles = Jt;
_([
  P({ attribute: !1 })
], $.prototype, "hass", 2);
_([
  P({ attribute: !1 })
], $.prototype, "config", 2);
_([
  P({ type: Boolean, reflect: !0 })
], $.prototype, "compact", 2);
_([
  w()
], $.prototype, "_studio", 2);
_([
  w()
], $.prototype, "_tab", 2);
_([
  w()
], $.prototype, "_selectedDay", 2);
_([
  w()
], $.prototype, "_draft", 2);
_([
  w()
], $.prototype, "_editingSavedId", 2);
_([
  w()
], $.prototype, "_deviceSearch", 2);
_([
  w()
], $.prototype, "_settingsDraft", 2);
_([
  w()
], $.prototype, "_deletedOpen", 2);
_([
  w()
], $.prototype, "_logOpen", 2);
_([
  w()
], $.prototype, "_conflictsOpen", 2);
_([
  w()
], $.prototype, "_toast", 2);
_([
  w()
], $.prototype, "_skipModal", 2);
_([
  w()
], $.prototype, "_previewModal", 2);
_([
  w()
], $.prototype, "_importModal", 2);
_([
  w()
], $.prototype, "_purgeModal", 2);
$ = _([
  be("schedule-studio-card")
], $);
let q = class extends R {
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
q.styles = he`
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
  P({ attribute: !1 })
], q.prototype, "hass", 2);
_([
  P({ type: Boolean })
], q.prototype, "narrow", 2);
q = _([
  be("schedule-studio-panel")
], q);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  $ as ScheduleStudioCard,
  q as ScheduleStudioPanel
};
