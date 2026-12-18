/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const de = globalThis, xe = de.ShadowRoot && (de.ShadyCSS === void 0 || de.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, we = Symbol(), De = /* @__PURE__ */ new WeakMap();
let We = class {
  constructor(e, s, n) {
    if (this._$cssResult$ = !0, n !== we) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (xe && e === void 0) {
      const n = s !== void 0 && s.length === 1;
      n && (e = De.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && De.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const dt = (t) => new We(typeof t == "string" ? t : t + "", void 0, we), ke = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((n, i, a) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + t[a + 1], t[0]);
  return new We(s, t, we);
}, ct = (t, e) => {
  if (xe) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const n = document.createElement("style"), i = de.litNonce;
    i !== void 0 && n.setAttribute("nonce", i), n.textContent = s.cssText, t.appendChild(n);
  }
}, Ee = xe ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const n of e.cssRules) s += n.cssText;
  return dt(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: pt, defineProperty: ut, getOwnPropertyDescriptor: ht, getOwnPropertyNames: gt, getOwnPropertySymbols: ft, getPrototypeOf: bt } = Object, I = globalThis, Re = I.trustedTypes, mt = Re ? Re.emptyScript : "", be = I.reactiveElementPolyfillSupport, Q = (t, e) => t, ce = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? mt : null;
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
} }, Se = (t, e) => !pt(t, e), Ne = { attribute: !0, type: String, converter: ce, reflect: !1, useDefault: !1, hasChanged: Se };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), I.litPropertyMetadata ?? (I.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let q = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = Ne) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const n = Symbol(), i = this.getPropertyDescriptor(e, n, s);
      i !== void 0 && ut(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, s, n) {
    const { get: i, set: a } = ht(this.prototype, e) ?? { get() {
      return this[s];
    }, set(o) {
      this[s] = o;
    } };
    return { get: i, set(o) {
      const c = i == null ? void 0 : i.call(this);
      a == null || a.call(this, o), this.requestUpdate(e, c, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ne;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Q("elementProperties"))) return;
    const e = bt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Q("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Q("properties"))) {
      const s = this.properties, n = [...gt(s), ...ft(s)];
      for (const i of n) this.createProperty(i, s[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const s = litPropertyMetadata.get(e);
      if (s !== void 0) for (const [n, i] of s) this.elementProperties.set(n, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, n] of this.elementProperties) {
      const i = this._$Eu(s, n);
      i !== void 0 && this._$Eh.set(i, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const s = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const i of n) s.unshift(Ee(i));
    } else e !== void 0 && s.push(Ee(e));
    return s;
  }
  static _$Eu(e, s) {
    const n = s.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const n of s.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ct(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((s) => {
      var n;
      return (n = s.hostConnected) == null ? void 0 : n.call(s);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var n;
      return (n = s.hostDisconnected) == null ? void 0 : n.call(s);
    });
  }
  attributeChangedCallback(e, s, n) {
    this._$AK(e, n);
  }
  _$ET(e, s) {
    var a;
    const n = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, n);
    if (i !== void 0 && n.reflect === !0) {
      const o = (((a = n.converter) == null ? void 0 : a.toAttribute) !== void 0 ? n.converter : ce).toAttribute(s, n.type);
      this._$Em = e, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var a, o;
    const n = this.constructor, i = n._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const c = n.getPropertyOptions(i), l = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((a = c.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? c.converter : ce;
      this._$Em = i;
      const r = l.fromAttribute(s, c.type);
      this[i] = r ?? ((o = this._$Ej) == null ? void 0 : o.get(i)) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, s, n, i = !1, a) {
    var o;
    if (e !== void 0) {
      const c = this.constructor;
      if (i === !1 && (a = this[e]), n ?? (n = c.getPropertyOptions(e)), !((n.hasChanged ?? Se)(a, s) || n.useDefault && n.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(c._$Eu(e, n)))) return;
      this.C(e, s, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: n, reflect: i, wrapped: a }, o) {
    n && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, o ?? s ?? this[e]), a !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (s = void 0), this._$AL.set(e, s)), i === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
    var n;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [a, o] of this._$Ep) this[a] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [a, o] of i) {
        const { wrapped: c } = o, l = this[a];
        c !== !0 || this._$AL.has(a) || l === void 0 || this.C(a, void 0, o, l);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (n = this._$EO) == null || n.forEach((i) => {
        var a;
        return (a = i.hostUpdate) == null ? void 0 : a.call(i);
      }), this.update(s)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
    }
    e && this._$AE(s);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var s;
    (s = this._$EO) == null || s.forEach((n) => {
      var i;
      return (i = n.hostUpdated) == null ? void 0 : i.call(n);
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
q.elementStyles = [], q.shadowRootOptions = { mode: "open" }, q[Q("elementProperties")] = /* @__PURE__ */ new Map(), q[Q("finalized")] = /* @__PURE__ */ new Map(), be == null || be({ ReactiveElement: q }), (I.reactiveElementVersions ?? (I.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ee = globalThis, ze = (t) => t, pe = ee.trustedTypes, Le = pe ? pe.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, qe = "$lit$", U = `lit$${Math.random().toFixed(9).slice(2)}$`, Ge = "?" + U, vt = `<${Ge}>`, K = document, te = () => K.createComment(""), se = (t) => t === null || typeof t != "object" && typeof t != "function", Me = Array.isArray, _t = (t) => Me(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", me = `[ 	
\f\r]`, Z = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ue = /-->/g, Ie = />/g, j = RegExp(`>|${me}(?:([^\\s"'>=/]+)(${me}*=${me}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), je = /'/g, He = /"/g, Ye = /^(?:script|style|textarea|title)$/i, yt = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), d = yt(1), G = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Be = /* @__PURE__ */ new WeakMap(), H = K.createTreeWalker(K, 129);
function Xe(t, e) {
  if (!Me(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Le !== void 0 ? Le.createHTML(e) : e;
}
const $t = (t, e) => {
  const s = t.length - 1, n = [];
  let i, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = Z;
  for (let c = 0; c < s; c++) {
    const l = t[c];
    let r, h, g = -1, b = 0;
    for (; b < l.length && (o.lastIndex = b, h = o.exec(l), h !== null); ) b = o.lastIndex, o === Z ? h[1] === "!--" ? o = Ue : h[1] !== void 0 ? o = Ie : h[2] !== void 0 ? (Ye.test(h[2]) && (i = RegExp("</" + h[2], "g")), o = j) : h[3] !== void 0 && (o = j) : o === j ? h[0] === ">" ? (o = i ?? Z, g = -1) : h[1] === void 0 ? g = -2 : (g = o.lastIndex - h[2].length, r = h[1], o = h[3] === void 0 ? j : h[3] === '"' ? He : je) : o === He || o === je ? o = j : o === Ue || o === Ie ? o = Z : (o = j, i = void 0);
    const m = o === j && t[c + 1].startsWith("/>") ? " " : "";
    a += o === Z ? l + vt : g >= 0 ? (n.push(r), l.slice(0, g) + qe + l.slice(g) + U + m) : l + U + (g === -2 ? c : m);
  }
  return [Xe(t, a + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class ie {
  constructor({ strings: e, _$litType$: s }, n) {
    let i;
    this.parts = [];
    let a = 0, o = 0;
    const c = e.length - 1, l = this.parts, [r, h] = $t(e, s);
    if (this.el = ie.createElement(r, n), H.currentNode = this.el.content, s === 2 || s === 3) {
      const g = this.el.content.firstChild;
      g.replaceWith(...g.childNodes);
    }
    for (; (i = H.nextNode()) !== null && l.length < c; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const g of i.getAttributeNames()) if (g.endsWith(qe)) {
          const b = h[o++], m = i.getAttribute(g).split(U), p = /([.?@])?(.*)/.exec(b);
          l.push({ type: 1, index: a, name: p[2], strings: m, ctor: p[1] === "." ? wt : p[1] === "?" ? kt : p[1] === "@" ? St : he }), i.removeAttribute(g);
        } else g.startsWith(U) && (l.push({ type: 6, index: a }), i.removeAttribute(g));
        if (Ye.test(i.tagName)) {
          const g = i.textContent.split(U), b = g.length - 1;
          if (b > 0) {
            i.textContent = pe ? pe.emptyScript : "";
            for (let m = 0; m < b; m++) i.append(g[m], te()), H.nextNode(), l.push({ type: 2, index: ++a });
            i.append(g[b], te());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Ge) l.push({ type: 2, index: a });
      else {
        let g = -1;
        for (; (g = i.data.indexOf(U, g + 1)) !== -1; ) l.push({ type: 7, index: a }), g += U.length - 1;
      }
      a++;
    }
  }
  static createElement(e, s) {
    const n = K.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Y(t, e, s = t, n) {
  var o, c;
  if (e === G) return e;
  let i = n !== void 0 ? (o = s._$Co) == null ? void 0 : o[n] : s._$Cl;
  const a = se(e) ? void 0 : e._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== a && ((c = i == null ? void 0 : i._$AO) == null || c.call(i, !1), a === void 0 ? i = void 0 : (i = new a(t), i._$AT(t, s, n)), n !== void 0 ? (s._$Co ?? (s._$Co = []))[n] = i : s._$Cl = i), i !== void 0 && (e = Y(t, i._$AS(t, e.values), i, n)), e;
}
class xt {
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
    const { el: { content: s }, parts: n } = this._$AD, i = ((e == null ? void 0 : e.creationScope) ?? K).importNode(s, !0);
    H.currentNode = i;
    let a = H.nextNode(), o = 0, c = 0, l = n[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let r;
        l.type === 2 ? r = new re(a, a.nextSibling, this, e) : l.type === 1 ? r = new l.ctor(a, l.name, l.strings, this, e) : l.type === 6 && (r = new Mt(a, this, e)), this._$AV.push(r), l = n[++c];
      }
      o !== (l == null ? void 0 : l.index) && (a = H.nextNode(), o++);
    }
    return H.currentNode = K, i;
  }
  p(e) {
    let s = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, s), s += n.strings.length - 2) : n._$AI(e[s])), s++;
  }
}
class re {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, s, n, i) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = n, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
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
    e = Y(this, e, s), se(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== G && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : _t(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && se(this._$AH) ? this._$AA.nextSibling.data = e : this.T(K.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var a;
    const { values: s, _$litType$: n } = e, i = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ie.createElement(Xe(n.h, n.h[0]), this.options)), n);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === i) this._$AH.p(s);
    else {
      const o = new xt(i, this), c = o.u(this.options);
      o.p(s), this.T(c), this._$AH = o;
    }
  }
  _$AC(e) {
    let s = Be.get(e.strings);
    return s === void 0 && Be.set(e.strings, s = new ie(e)), s;
  }
  k(e) {
    Me(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let n, i = 0;
    for (const a of e) i === s.length ? s.push(n = new re(this.O(te()), this.O(te()), this, this.options)) : n = s[i], n._$AI(a), i++;
    i < s.length && (this._$AR(n && n._$AB.nextSibling, i), s.length = i);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var n;
    for ((n = this._$AP) == null ? void 0 : n.call(this, !1, !0, s); e !== this._$AB; ) {
      const i = ze(e).nextSibling;
      ze(e).remove(), e = i;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class he {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, n, i, a) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = i, this.options = a, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = u;
  }
  _$AI(e, s = this, n, i) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = Y(this, e, s, 0), o = !se(e) || e !== this._$AH && e !== G, o && (this._$AH = e);
    else {
      const c = e;
      let l, r;
      for (e = a[0], l = 0; l < a.length - 1; l++) r = Y(this, c[n + l], s, l), r === G && (r = this._$AH[l]), o || (o = !se(r) || r !== this._$AH[l]), r === u ? e = u : e !== u && (e += (r ?? "") + a[l + 1]), this._$AH[l] = r;
    }
    o && !i && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class wt extends he {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class kt extends he {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class St extends he {
  constructor(e, s, n, i, a) {
    super(e, s, n, i, a), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = Y(this, e, s, 0) ?? u) === G) return;
    const n = this._$AH, i = e === u && n !== u || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, a = e !== u && (n === u || i);
    i && this.element.removeEventListener(this.name, this, n), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Mt {
  constructor(e, s, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Y(this, e);
  }
}
const ve = ee.litHtmlPolyfillSupport;
ve == null || ve(ie, re), (ee.litHtmlVersions ?? (ee.litHtmlVersions = [])).push("3.3.3");
const Tt = (t, e, s) => {
  const n = (s == null ? void 0 : s.renderBefore) ?? e;
  let i = n._$litPart$;
  if (i === void 0) {
    const a = (s == null ? void 0 : s.renderBefore) ?? null;
    n._$litPart$ = i = new re(e.insertBefore(te(), a), a, void 0, s ?? {});
  }
  return i._$AI(t), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const B = globalThis;
class F extends q {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Tt(s, this.renderRoot, this.renderOptions);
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
    return G;
  }
}
var Je;
F._$litElement$ = !0, F.finalized = !0, (Je = B.litElementHydrateSupport) == null || Je.call(B, { LitElement: F });
const _e = B.litElementPolyfillSupport;
_e == null || _e({ LitElement: F });
(B.litElementVersions ?? (B.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Te = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ot = { attribute: !0, type: String, converter: ce, reflect: !1, hasChanged: Se }, Ct = (t = Ot, e, s) => {
  const { kind: n, metadata: i } = s;
  let a = globalThis.litPropertyMetadata.get(i);
  if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), n === "setter" && ((t = Object.create(t)).wrapped = !0), a.set(s.name, t), n === "accessor") {
    const { name: o } = s;
    return { set(c) {
      const l = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(o, l, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(o, void 0, t, c), c;
    } };
  }
  if (n === "setter") {
    const { name: o } = s;
    return function(c) {
      const l = this[o];
      e.call(this, c), this.requestUpdate(o, l, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function L(t) {
  return (e, s) => typeof s == "object" ? Ct(t, e, s) : ((n, i, a) => {
    const o = i.hasOwnProperty(a);
    return i.constructor.createProperty(a, n), o ? Object.getOwnPropertyDescriptor(i, a) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function O(t) {
  return L({ ...t, state: !0, attribute: !1 });
}
var At = Object.defineProperty, Pt = Object.getOwnPropertyDescriptor, Oe = (t, e, s, n) => {
  for (var i = n > 1 ? void 0 : n ? Pt(e, s) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (i = (n ? o(e, s, i) : o(i)) || i);
  return n && i && At(e, s, i), i;
};
let ne = class extends F {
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
    return d`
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
          <span>Hide Settings tab</span>
          <input
            type="checkbox"
            class="switch"
            .checked=${!!this.config.hide_settings}
            @change=${(t) => this._update({ hide_settings: t.target.checked })}
          />
        </label>
        <label class="check">
          <span>Compact spacing</span>
          <input
            type="checkbox"
            class="switch"
            .checked=${!!this.config.compact}
            @change=${(t) => this._update({ compact: t.target.checked })}
          />
        </label>
      </div>
    `;
  }
};
ne.styles = ke`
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
      justify-content: space-between;
      gap: 10px;
      font-size: 0.88rem;
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .switch {
      -webkit-appearance: none;
      appearance: none;
      position: relative;
      width: 42px;
      height: 24px;
      margin: 0;
      border-radius: 999px;
      background: color-mix(in srgb, var(--secondary-text-color) 28%, transparent);
      border: 0;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 0.18s ease;
    }
    .switch::after {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
      transition: transform 0.2s cubic-bezier(0.34, 1.35, 0.64, 1);
    }
    .switch:checked {
      background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%);
    }
    .switch:checked::after {
      transform: translateX(18px);
    }
  `;
Oe([
  L({ attribute: !1 })
], ne.prototype, "hass", 2);
Oe([
  L({ attribute: !1 })
], ne.prototype, "config", 2);
ne = Oe([
  Te("schedule-studio-card-editor")
], ne);
function Dt(t) {
  return t.domain === "switch" ? "Plug" : t.supports_color_temp ? "CT" : t.supports_color ? "Color" : t.is_dimmable ? "Dim" : "On/Off";
}
function Ze(t, e) {
  return e ? t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || (t.area_name ?? "").toLowerCase().includes(e) || (t.floor_name ?? "").toLowerCase().includes(e) : !0;
}
function Et(t, e, s, n) {
  const i = !t.available, a = t.available && t.state === "on", o = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", c = t.has_kelvin_bounds ? `${t.entity_id} · ${t.min_color_temp_kelvin}–${t.max_color_temp_kelvin} K` : t.entity_id;
  return d`
    <button
      type="button"
      class="dp-chip ${e ? "selected" : ""} ${i ? "offline" : ""}"
      ?disabled=${s}
      @click=${() => n(t.entity_id)}
      title=${c}
    >
      <span
        class="dp-state-dot ${i ? "offline" : a ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${o} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${t.name}</span>
      ${i ? d`<span class="dp-chip-tag offline">${e ? "Included · Offline" : "Offline · Tap to add"}</span>` : d`<span class="dp-chip-tag">${Dt(t)}</span>`}
    </button>
  `;
}
function Qe(t, e, s, n) {
  const i = t.map((o) => o.entity_id);
  if (i.length > 0 && i.every((o) => e.has(o))) {
    const o = new Set(i);
    n(s.filter((c) => !o.has(c)));
  } else {
    const o = [...s];
    for (const c of i)
      e.has(c) || o.push(c);
    n(o);
  }
}
function Fe(t, e, s, n, i, a) {
  const o = t.devices.filter((l) => Ze(l, e));
  if (o.length === 0) return u;
  const c = o.every((l) => s.has(l.entity_id));
  return d`
    <div class="dp-area">
      <div class="dp-area-hdr">
        <span>${t.name}</span>
        ${!i && o.length > 1 ? d`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => Qe(o, s, n, a.onSetEntities)}
              >
                ${c ? "Clear" : "All"}
              </button>
            ` : u}
      </div>
      <div class="dp-grid">
        ${o.map(
    (l) => Et(l, s.has(l.entity_id), i, a.onToggleEntity)
  )}
      </div>
    </div>
  `;
}
function Rt(t, e, s, n, i, a = !1) {
  const o = s.trim().toLowerCase(), c = new Set(e), l = new Set(t.devices.devices.map((h) => h.entity_id)), r = e.filter((h) => !l.has(h));
  return d`
    <div id="ss-devices-card" class="ed-card ${a ? "invalid" : ""}">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${e.length})</span>
        </div>
        ${!n && e.length > 0 ? d`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => i.onSetEntities([])}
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
        @input=${(h) => i.onSearch(h.target.value)}
      />

      ${r.length > 0 ? d`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${r.map(
    (h) => d`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${n}
                      @click=${() => i.onToggleEntity(h)}
                      title="Click to remove from schedule"
                    >
                      <ha-icon icon="mdi:help-circle-outline" style="--mdc-icon-size:16px;"></ha-icon>
                      <span>${h}</span>
                      <span class="dp-chip-tag offline">Included · Hidden/Missing</span>
                    </button>
                  `
  )}
              </div>
            </div>
          ` : u}

      ${t.devices.devices.length === 0 ? d`<div class="ss-empty">No lights or smart plugs discovered.</div>` : t.devices.grouping === "floor" ? t.devices.groups.map((h) => {
    const g = h.areas.flatMap((m) => m.devices).filter((m) => Ze(m, o));
    if (g.length === 0) return u;
    const b = g.every((m) => c.has(m.entity_id));
    return d`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${h.name}</span>
                    ${!n && g.length > 1 ? d`
                          <button
                            type="button"
                            class="ss-btn sm"
                            @click=${() => Qe(g, c, e, i.onSetEntities)}
                          >
                            ${b ? "Clear Floor" : "All Floor"}
                          </button>
                        ` : u}
                  </div>
                  ${h.areas.map(
      (m) => Fe(m, o, c, e, n, i)
    )}
                </div>
              `;
  }) : t.devices.groups.map(
    (h) => Fe(h, o, c, e, n, i)
  )}
    </div>
  `;
}
const $e = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], Nt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], zt = [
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
function S(t) {
  if (!t) return null;
  const e = t.trim();
  if (!/^\d{1,2}:\d{2}$/.test(e)) return null;
  const [s, n] = e.split(":"), i = Number(s), a = Number(n);
  return i < 0 || i > 23 || a < 0 || a > 59 ? null : i * 60 + a;
}
function z(t) {
  const e = Math.max(0, Math.min(1439, Math.round(t))), s = String(Math.floor(e / 60)).padStart(2, "0"), n = String(e % 60).padStart(2, "0");
  return `${s}:${n}`;
}
function et(t) {
  return t.fade_type === "fast" || t.fade_duration <= 0 ? 0 : t.fade_duration;
}
function Ke(t) {
  return t <= 0 ? { fade_type: "fast", fade_duration: 0 } : { fade_type: "slow", fade_duration: t };
}
function ue(t, e) {
  return t <= 0 ? e != null ? `Instant (${e}s)` : "Instant" : t < 1 ? `${Math.round(t * 60)}s` : `${t} min`;
}
function ae(t) {
  const e = Math.max(1500, Math.min(9e3, t));
  if (e <= 6500) {
    const a = (e - 1500) / 5e3, o = Math.round(255 - Math.max(0, a - 0.65) * 40), c = Math.round(120 + Math.min(1, a * 1.35) * 125), l = Math.round(35 + Math.pow(a, 1.35) * 220);
    return `${o}, ${c}, ${l}`;
  }
  const s = (e - 6500) / 2500, n = Math.round(241 - s * 70), i = Math.round(245 - s * 35);
  return `${n}, ${i}, 255`;
}
function tt(t, e) {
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
function Lt(t, e, s) {
  const n = new Map(s.map((a) => [a.entity_id, a])), i = [];
  for (const a of e) {
    const o = n.get(a);
    !o || !(o.has_kelvin_bounds ?? o.supports_color_temp) || (t < o.min_color_temp_kelvin || t > o.max_color_temp_kelvin) && i.push(o);
  }
  return i;
}
function Ut(t, e) {
  const s = S(e.morning) ?? 300, n = S(e.afternoon) ?? 720, i = S(e.evening) ?? 960, a = S(e.night) ?? 1260, o = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const c of t) {
    const l = S(c.resolved_start_time ?? c.time) ?? 0;
    let r = "night";
    l >= s && l < n ? r = "morning" : l >= n && l < i ? r = "afternoon" : l >= i && l < a && (r = "evening"), o[r].items.push(c);
  }
  for (const c of Object.values(o))
    c.items.sort(
      (l, r) => (S(l.resolved_start_time ?? l.time) ?? 0) - (S(r.resolved_start_time ?? r.time) ?? 0)
    );
  return [o.morning, o.afternoon, o.evening, o.night].filter(
    (c) => c.items.length > 0
  );
}
function Ce(t) {
  const [e, s, n] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, n || 1));
}
function It(t) {
  const e = t.getUTCFullYear(), s = String(t.getUTCMonth() + 1).padStart(2, "0"), n = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${s}-${n}`;
}
function X(t) {
  if (!t || t.length < 10) return "";
  const e = Ce(t);
  return `${e.getUTCDate()} ${zt[e.getUTCMonth()]}`;
}
function Ae(t, e) {
  const s = Ce(t);
  return s.setUTCDate(s.getUTCDate() + e), It(s);
}
function Pe(t) {
  return Nt[Ce(t).getUTCDay()];
}
function st(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const n = Ae(t, s);
    e.set(Pe(n), { iso: n, isToday: s === 0 });
  }
  return $e.map((s) => {
    const n = e.get(s.key) ?? { iso: t, isToday: !1 };
    return {
      ...s,
      iso: n.iso,
      isToday: n.isToday,
      shortDate: X(n.iso)
    };
  });
}
function jt(t, e, s) {
  const n = e == null ? void 0 : e[s];
  return n ? { sunrise: n.sunrise, sunset: n.sunset } : { sunrise: t.sunrise, sunset: t.sunset };
}
function ye(t, e, s, n, i, a, o, c, l) {
  if (t === "time" || !l)
    return S(c ?? e);
  const r = S(t === "sunrise" ? l.sunrise : l.sunset);
  if (r === null) return S(c ?? e);
  const h = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let g = Math.max(0, Math.min(1439, r + h));
  const b = n ? S(i) : null, m = a ? S(o) : null;
  return b !== null && m !== null && b > m || (b !== null && g < b && (g = b), m !== null && g > m && (g = m)), g;
}
function Ht(t, e, s, n, i) {
  const o = st(s).find((p) => p.key === e), c = (o == null ? void 0 : o.iso) ?? s, l = Ae(c, -1), r = Pe(l), h = i == null ? void 0 : i[c], g = (i == null ? void 0 : i[l]) ?? h, b = /* @__PURE__ */ new Set();
  for (const p of n)
    p.days.includes(e) && (b.add(p.schedule_a_id), b.add(p.schedule_b_id));
  const m = [];
  for (const p of t) {
    if (!p.enabled) continue;
    const w = ye(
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
    if (w === null) continue;
    const k = p.has_off_time && p.action === "on" ? ye(
      p.off_trigger_type,
      p.off_time,
      p.off_sun_offset,
      p.off_has_earliest,
      p.off_earliest_time,
      p.off_has_latest,
      p.off_latest_time,
      p.resolved_off_time,
      h
    ) : null, M = k !== null && k < w, v = k !== null ? ye(
      p.trigger_type,
      p.time,
      p.sun_offset,
      p.has_earliest,
      p.earliest_time,
      p.has_latest,
      p.latest_time,
      p.resolved_start_time,
      g
    ) : null, f = k !== null && v !== null && k < v, _ = p.fade_type === "slow" ? Math.max(0, p.fade_duration) : 0, T = p.is_one_off ? p.one_off_date === c : p.days.includes(e), V = f && (p.is_one_off ? p.one_off_date === l : p.days.includes(r)), P = p.is_one_off ? X(p.one_off_date) : "", J = b.has(p.id), y = p.is_one_off ? null : p.next_override ?? null, ot = !!(y && y.mode === "cycle" && y.for_date === c), rt = !!(y && (y.mode === "cycle" && y.for_date === l || y.mode === "off_only" && y.for_date === c)), lt = !!(y && y.mode === "off_only" && y.for_date === c && k !== null);
    if (V && !rt && k !== null && k > 0) {
      const C = k / 1440 * 100, A = _ > 0 ? Math.min(C, _ / 1440 * 100) : 0;
      m.push({
        key: `${p.id}_tail`,
        schedule: p,
        leftPct: 0,
        widthPct: C,
        fadeInPct: 0,
        fadeOutPct: A,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: J,
        oneOffLabel: P,
        timeRangeLabel: `00:00 → ${z(k)}`
      });
    }
    if (T && !ot) {
      const C = w / 1440 * 100;
      let A = k, E = M, N = !1;
      if (lt && y) {
        const D = S(y.off_time);
        D !== null && (A = D, E = y.off_date !== c || D < w, N = !0);
      }
      if (A !== null) {
        const D = E ? 1440 : Math.max(w + 15, A), R = Math.max(1.2, (D - w) / 1440 * 100), ge = _ > 0 ? Math.min(R, _ / 1440 * 100) : 0, fe = !E && _ > 0 ? Math.min(R, _ / 1440 * 100) : 0;
        m.push({
          key: `${p.id}_head`,
          schedule: p,
          leftPct: C,
          widthPct: Math.min(100 - C, R),
          fadeInPct: ge,
          fadeOutPct: fe,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: J,
          oneOffLabel: P,
          isOneTimeOverride: N,
          timeRangeLabel: `${z(w)} → ${z(A)}${E ? " (+1d)" : ""}`
        });
      } else {
        const D = Math.max(20, _), R = Math.min(100 - C, D / 1440 * 100);
        m.push({
          key: `${p.id}_pt`,
          schedule: p,
          leftPct: C,
          widthPct: R,
          fadeInPct: p.action === "on" && _ > 0 ? R : 0,
          fadeOutPct: p.action === "off" && _ > 0 ? R : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: J,
          oneOffLabel: P,
          timeRangeLabel: `${z(w)}${_ > 0 ? ` (${ue(_)} fade)` : ""}`
        });
      }
    }
    if (y) {
      const C = y.mode === "cycle" ? S(y.start_time) : null, A = y.off_time ? S(y.off_time) : null;
      if (y.mode === "cycle" && y.start_date === c && C !== null) {
        const E = C / 1440 * 100;
        if (A !== null && y.off_date) {
          const N = y.off_date !== y.start_date || A < C, D = N ? 1440 : Math.max(C + 15, A), R = Math.max(1.2, (D - C) / 1440 * 100), ge = _ > 0 ? Math.min(R, _ / 1440 * 100) : 0, fe = !N && _ > 0 ? Math.min(R, _ / 1440 * 100) : 0;
          m.push({
            key: `${p.id}_ov_head`,
            schedule: p,
            leftPct: E,
            widthPct: Math.min(100 - E, R),
            fadeInPct: ge,
            fadeOutPct: fe,
            isSpan: !0,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${z(C)} → ${z(A)}${N ? " (+1d)" : ""}`
          });
        } else {
          const N = Math.max(20, _), D = Math.min(100 - E, N / 1440 * 100);
          m.push({
            key: `${p.id}_ov_pt`,
            schedule: p,
            leftPct: E,
            widthPct: D,
            fadeInPct: p.action === "on" && _ > 0 ? D : 0,
            fadeOutPct: p.action === "off" && _ > 0 ? D : 0,
            isSpan: !1,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${z(C)}${_ > 0 ? ` (${ue(_)} fade)` : ""}`
          });
        }
      }
      if (A !== null && A > 0 && y.off_date === c && (y.mode === "cycle" && y.off_date !== y.start_date || y.mode === "off_only" && y.off_date !== y.for_date)) {
        const E = A / 1440 * 100, N = _ > 0 ? Math.min(E, _ / 1440 * 100) : 0;
        m.push({
          key: `${p.id}_ov_tail`,
          schedule: p,
          leftPct: 0,
          widthPct: E,
          fadeInPct: 0,
          fadeOutPct: N,
          isSpan: !0,
          isOvernightTail: !0,
          hasConflict: !1,
          oneOffLabel: "",
          isOneTimeOverride: !0,
          timeRangeLabel: `00:00 → ${z(A)}`
        });
      }
    }
  }
  return m.sort((p, w) => p.leftPct - w.leftPct || p.schedule.name.localeCompare(w.schedule.name)), m;
}
function W(t, e) {
  return {
    id: "",
    name: "",
    enabled: !0,
    is_one_off: !1,
    one_off_date: e,
    skip_date: "",
    skip_mode: "",
    next_override: null,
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
const Bt = [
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
function it(t, e) {
  if (!e) return !0;
  for (const s of Bt)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function nt(t) {
  const e = [];
  return t.name.trim() || e.push({ field: "name", message: "Enter a schedule name" }), !t.is_one_off && t.days.length === 0 && e.push({ field: "days", message: "Pick at least 1 day" }), t.entities.length === 0 && e.push({ field: "entities", message: "Select at least 1 device" }), e;
}
const Ft = [
  "buckets",
  "presets",
  "default_transition",
  "enable_sun_triggers",
  "include_all_switches",
  "fade_rescue_enabled",
  "fade_step_seconds",
  "fade_override_tolerance_pct",
  "rescue_off_dwell_seconds",
  "kelvin_range_override",
  "kelvin_min",
  "kelvin_max"
];
function at(t, e) {
  for (const s of Ft)
    if (JSON.stringify(t[s] ?? null) !== JSON.stringify(e[s] ?? null))
      return !0;
  return !1;
}
function Kt(t) {
  const {
    skip_date: e,
    skip_mode: s,
    next_override: n,
    resolved_start_time: i,
    resolved_off_time: a,
    clamp_warning: o,
    next_run: c,
    next_run_leg: l,
    skip_active: r,
    override_active: h,
    ...g
  } = t;
  return { ...g, name: t.name.trim() || "Untitled Schedule" };
}
function le(t, e) {
  const s = S(t);
  if (s === null) return t;
  const n = ((s + e) % 1440 + 1440) % 1440;
  return z(n);
}
function Vt(t, e) {
  const s = t.next_override;
  if (!s) return "";
  const n = (a) => a ? e && a === e ? "Today" : e && a === Ae(e, 1) ? "Tomorrow" : X(a) : "";
  return s.mode === "off_only" ? `Off at ${s.off_time} · ${n(s.off_date)}` : `Moved ${s.off_time ? `${s.start_time} → ${s.off_time}` : s.start_time} · ${n(s.start_date)}`;
}
function Jt(t) {
  const e = t.resolved_start_time ?? t.time, s = t.resolved_off_time ?? t.off_time;
  return t.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : t.has_off_time && t.action === "on" && s ? `Skipping will suppress the next Start (${e}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${e}.`;
}
const Wt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function qt(t) {
  const e = t.is_one_off ? t.one_off_date ? `One-Off (${X(t.one_off_date)})` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days selected" : `${t.days.length} days/wk`, s = (o, c, l) => o === "time" ? c || "--:--" : `${o === "sunrise" ? "Sunrise" : "Sunset"}${l === 0 ? "" : l > 0 ? `+${l}m` : `${l}m`}`, n = s(t.trigger_type, t.time, t.sun_offset), i = t.action === "on" && t.has_off_time ? `${n} → ${s(t.off_trigger_type, t.off_time, t.off_sun_offset)}` : n, a = `${t.entities.length} device${t.entities.length === 1 ? "" : "s"}`;
  return `${e} · ${i} · ${a}`;
}
function Ve(t, e) {
  const s = t.prefix === "off", n = t.allowSun || t.triggerType !== "time", i = (l, r, h) => e({ [s ? r : l]: h }), a = t.hasEarliest ? S(t.earliestTime) : null, o = t.hasLatest ? S(t.latestTime) : null, c = a !== null && o !== null && a > o;
  return d`
    ${n ? d`
          <div class="ss-seg equal">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([l, r, h]) => d`
                <button
                  type="button"
                  class="ss-seg-btn ${t.triggerType === l ? "active amber" : ""}"
                  ?disabled=${t.readonly}
                  @click=${() => i("trigger_type", "off_trigger_type", l)}
                >
                  <ha-icon icon=${h}></ha-icon>
                  <span>${r}</span>
                </button>
              `
  )}
          </div>
        ` : u}

    ${t.triggerType === "time" ? d`
          <div class="ed-field">
            <label>${s ? "Auto-Off Time" : "Start Time"}</label>
            <input
              class="ed-input"
              type="time"
              .value=${t.time}
              ?disabled=${t.readonly}
              @change=${(l) => i("time", "off_time", l.target.value)}
            />
          </div>
        ` : d`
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
              @input=${(l) => i("sun_offset", "off_sun_offset", Number(l.target.value))}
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
                  @change=${(l) => {
    const r = l.target.checked;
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
              ${t.hasEarliest ? d`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${t.earliestTime || "16:00"}
                      ?disabled=${t.readonly}
                      @change=${(l) => i(
    "earliest_time",
    "off_earliest_time",
    l.target.value || "16:00"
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
                  @change=${(l) => {
    const r = l.target.checked;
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
              ${t.hasLatest ? d`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${t.latestTime || "20:30"}
                      ?disabled=${t.readonly}
                      @change=${(l) => i(
    "latest_time",
    "off_latest_time",
    l.target.value || "20:30"
  )}
                    />
                  ` : u}
            </div>
          </div>

          ${c ? d`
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
function Gt(t, e, s, n, i, a = {}) {
  const o = !t.permissions.can_edit, c = !!a.busy, l = !!a.showValidation, r = it(e, s), h = !!(s && e.id), g = nt(e), b = new Set(l ? g.map((f) => f.field) : []), m = t.devices.devices.filter((f) => e.entities.includes(f.entity_id)), p = m.length > 0 && m.every((f) => f.domain === "switch" || !f.is_dimmable), w = e.action === "off" ? "129, 140, 248" : ae(e.color_temp || 3e3), k = et(e), M = ue(k, t.settings.default_transition), v = (f) => {
    const _ = $e.map((T) => T.key).filter(
      (T) => T === f ? !e.days.includes(f) : e.days.includes(T)
    );
    i.onPatchDraft({ days: _ });
  };
  return d`
    ${o ? d`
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
                @change=${(f) => i.onPatchDraft({ enabled: f.target.checked })}
              />
            </label>
          </div>

          <div class="ed-field">
            <label for="ss-name">Schedule Name</label>
            <input
              id="ss-name"
              class="ed-input ${b.has("name") ? "invalid" : ""}"
              type="text"
              placeholder="e.g. Evening On — Living Room"
              .value=${e.name}
              ?disabled=${o}
              aria-invalid=${b.has("name")}
              @input=${(f) => i.onPatchDraft({ name: f.target.value })}
            />
          </div>

          <div class="ss-seg equal">
            <button
              type="button"
              class="ss-seg-btn ${e.action === "on" ? "active green" : ""}"
              ?disabled=${o}
              @click=${() => i.onPatchDraft({ action: "on" })}
            >
              <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
              <span>Turn On</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${e.action === "off" ? "active amber" : ""}"
              ?disabled=${o}
              @click=${() => i.onPatchDraft({ action: "off", has_off_time: !1 })}
            >
              <ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>
              <span>Turn Off</span>
            </button>
          </div>

          ${h && !o ? d`
                <div class="ss-chip-row ed-divider">
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    ?disabled=${r || c}
                    title=${r ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => i.onPreview(e.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${e.has_off_time && e.action === "on" ? d`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${r || c}
                          title=${r ? "Save changes to preview" : "Run Auto-Off leg now"}
                          @click=${() => i.onPreview(e.id, "off")}
                        >
                          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                          <span>Preview Off</span>
                        </button>
                      ` : u}
                  <button
                    type="button"
                    class="ss-btn ghost sm"
                    ?disabled=${c}
                    @click=${() => i.onDuplicate(e.id)}
                  >
                    <ha-icon icon="mdi:content-copy"></ha-icon>
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    class="ss-btn danger sm"
                    style="margin-left:auto;"
                    ?disabled=${c}
                    @click=${() => i.onDelete(e.id)}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon>
                    <span>Delete</span>
                  </button>
                </div>
                ${r ? d`<div class="sc-meta">Save changes before previewing.</div>` : u}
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
              @click=${() => i.onPatchDraft({ is_one_off: !1 })}
            >
              <ha-icon icon="mdi:repeat"></ha-icon>
              <span>Recurring</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${e.is_one_off ? "active amber" : ""}"
              ?disabled=${o}
              @click=${() => i.onPatchDraft({
    is_one_off: !0,
    one_off_date: e.one_off_date || t.sun_times.date
  })}
            >
              <ha-icon icon="mdi:calendar-today"></ha-icon>
              <span>One-Off</span>
            </button>
          </div>

          ${e.is_one_off ? d`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${e.one_off_date || t.sun_times.date}
                    ?disabled=${o}
                    @change=${(f) => i.onPatchDraft({
    one_off_date: f.target.value || t.sun_times.date
  })}
                  />
                </div>
              ` : d`
                <div id="ss-days-field" class="ed-field">
                  <label>
                    Days
                    ${b.has("days") ? d`<span style="color:rgb(var(--ss-red-rgb));font-weight:600;"> · Pick at least 1</span>` : u}
                  </label>
                  <div class="ed-days">
                    ${$e.map(
    (f) => d`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(f.key) ? "active" : ""}"
                          ?disabled=${o}
                          aria-label=${f.label}
                          @click=${() => v(f.key)}
                        >
                          ${f.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${Ve(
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
    i.onPatchDraft
  )}

          ${e.action === "on" ? d`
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
                      @change=${(f) => i.onPatchDraft({
    has_off_time: f.target.checked,
    off_time: e.off_time || "22:30"
  })}
                    />
                  </label>
                  ${e.has_off_time ? d`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${Ve(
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
    i.onPatchDraft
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

          ${p ? d`
                <div class="ed-onoff-note">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <span>
                    Selected devices are on/off only — fade, brightness, and colour temperature won't apply.
                  </span>
                </div>
              ` : u}

          ${(() => {
    const f = k <= 0 ? 0 : Math.max(1, Math.round(k)), _ = Math.min(100, Math.max(0, f / 60 * 100));
    return d`
              <div class="ed-field ${p ? "ed-dimmed" : ""}">
                <div class="ed-inline">
                  <label>Fade</label>
                  <strong class="ss-tabular">${M}</strong>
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
      ([T, V]) => d`
                      <button
                        type="button"
                        class="ss-seg-btn ${k === T ? T === 0 ? "active" : "active amber" : ""}"
                        ?disabled=${o}
                        @click=${() => i.onPatchDraft(Ke(T))}
                      >
                        <span>${V}</span>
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
                  .value=${String(f)}
                  style="background:linear-gradient(90deg, rgb(var(--ss-primary-rgb)) ${_}%, var(--ss-track) ${_}%);"
                  ?disabled=${o}
                  @input=${(T) => i.onPatchDraft(Ke(Number(T.target.value)))}
                />
              </div>
            `;
  })()}

          ${e.action === "on" ? d`
                <div class="ed-field ${p ? "ed-dimmed" : ""}">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong class="ss-tabular">${e.brightness}%</strong>
                  </div>
                  <div
                    class="ss-glow-slider ${o ? "disabled" : ""}"
                    style="--glow-rgb: ${w};"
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
                      @input=${(f) => i.onPatchDraft({ brightness: Number(f.target.value) })}
                    />
                  </div>
                </div>

                ${(() => {
    const f = tt(
      t.settings,
      t.devices.kelvin_range
    ), _ = Math.min(f.min, e.color_temp), T = Math.max(f.max, e.color_temp), V = Lt(
      e.color_temp,
      e.entities,
      t.devices.devices
    );
    return d`
                    <div class="ed-field ${p ? "ed-dimmed" : ""}">
                      <div class="ed-inline">
                        <label>
                          Colour Temperature
                          <span class="sc-meta">
                            (${f.min}–${f.max} K · ${f.isOverride ? "Override" : "Auto"})
                          </span>
                        </label>
                        <strong class="ss-tabular">
                          <span
                            class="ss-k-dot"
                            style="background:rgb(${w});box-shadow:0 0 8px rgba(${w}, 0.6);"
                          ></span
                          >${e.color_temp} K
                        </strong>
                      </div>
                      <div class="ss-seg equal">
                        ${Wt.map((P) => {
      const J = t.settings.presets[P.key], y = e.color_preset === P.key && e.color_temp === J;
      return d`
                            <button
                              type="button"
                              class="ss-seg-btn ${y ? "active amber" : ""}"
                              ?disabled=${o}
                              @click=${() => i.onPatchDraft({ color_preset: P.key, color_temp: J })}
                            >
                              <span>${P.label}</span>
                            </button>
                          `;
    })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(_)}
                        max=${String(T)}
                        step="50"
                        .value=${String(e.color_temp)}
                        ?disabled=${o}
                        @input=${(P) => i.onPatchDraft({
      color_preset: "custom",
      color_temp: Number(P.target.value)
    })}
                      />
                      ${V.length > 0 ? d`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${V.map(
      (P) => `${P.name} (${P.min_color_temp_kelvin}–${P.max_color_temp_kelvin} K)`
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
                    @change=${(f) => i.onPatchDraft({ include_already_on: f.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Live Lighting Preview + Floor/Area Device Picker -->
      <div class="ed-col">
        <div class="ed-preview-card" style="--glow-rgb: ${w};">
          <div
            class="ed-preview-orb ${e.action === "off" ? "off" : ""}"
            style=${e.action === "on" ? `opacity:${(0.28 + e.brightness / 100 * 0.72).toFixed(2)}; box-shadow:0 0 ${Math.round(e.brightness * 0.34)}px rgba(${w}, ${(0.25 + e.brightness / 100 * 0.5).toFixed(2)});` : ""}
          >
            <ha-icon
              icon=${e.action === "off" ? "mdi:lightbulb-off-outline" : "mdi:lightbulb-on"}
            ></ha-icon>
          </div>
          <div class="ed-preview-body">
            <div class="ed-preview-kicker">Live Schedule Preview</div>
            <div class="ed-preview-spec">
              ${e.action === "off" ? p ? "Turn Off · On/Off only" : `Turn Off · ${M}` : p ? "Turn On · On/Off only" : `${e.brightness}% · ${e.color_temp} K · ${M}`}
            </div>
            <div class="ed-preview-sub">${qt(e)}</div>
          </div>
        </div>

        ${Rt(
    t,
    e.entities,
    n,
    o,
    {
      onSearch: i.onDeviceSearch,
      onToggleEntity: (f) => {
        const _ = e.entities.includes(f);
        i.onPatchDraft({
          entities: _ ? e.entities.filter((T) => T !== f) : [...e.entities, f]
        });
      },
      onSetEntities: (f) => i.onPatchDraft({ entities: f })
    },
    b.has("entities")
  )}
      </div>
    </div>

    <div class="ed-actions">
      ${l && g.length > 0 ? d`
            <span class="ed-validation-msg" role="alert">
              <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
              <span>${g.map((f) => f.message).join(" · ")}</span>
            </span>
          ` : d`
            <span class="sc-meta">
              ${r ? "Unsaved changes" : h ? e.name || "Editing schedule" : "New schedule"}
            </span>
          `}
      <div class="ed-actions-btns">
        <button type="button" class="ss-btn" ?disabled=${c} @click=${i.onCancel}>Cancel</button>
        ${o ? u : d`
              <button type="button" class="ss-btn primary" ?disabled=${c} @click=${i.onSave}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>
                  ${c ? "Saving…" : h ? "Save Changes" : "Create Schedule"}
                </span>
              </button>
            `}
      </div>
    </div>
  `;
}
function Yt(t) {
  const e = t.resolved_start_time ?? t.time;
  let s = e;
  if (t.trigger_type === "sunrise" || t.trigger_type === "sunset") {
    const n = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", i = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${n}${i} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function Xt(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${X(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function Zt(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), n = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${n}`;
}
function Qt(t, e, s) {
  var c;
  const n = Ut(t.schedules, t.settings.buckets), i = t.schedules.filter((l) => l.enabled).length, a = new Set(
    t.active_fades.map((l) => l.schedule_id).filter((l) => !!l)
  ), o = ((c = t.next_run) == null ? void 0 : c.schedule_id) ?? null;
  return d`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${i} active · ${t.schedules.length} total
        ${t.next_run ? d` · Next: <strong>${t.next_run.schedule_name}</strong>` : u}
      </div>
      ${t.permissions.can_edit ? d`
            <button class="ss-btn primary" @click=${s.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          ` : u}
    </div>

    ${n.length === 0 ? d`
          <div class="ss-empty">
            No schedules yet.
            ${t.permissions.can_edit ? d`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : u}
          </div>
        ` : n.map(
    (l) => d`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr ${l.key}">
                <ha-icon icon=${l.icon}></ha-icon>
                <span>${l.label}</span>
              </div>
              <div class="sc-list">
                ${l.items.map((r) => {
      const h = r.action === "off" ? "129, 140, 248" : ae(r.color_temp || 3e3), g = r.enabled ? `--row-rgb: ${h};` : "", b = r.action === "off" ? "mdi:lightbulb-off-outline" : r.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", m = r.enabled && !r.is_one_off, p = r.enabled && a.has(r.id), w = r.enabled && o === r.id, k = et(r), M = k <= 0 ? "Instant" : `${ue(k, t.settings.default_transition)} fade`, v = r.action === "off" ? "Turn Off" : `${r.brightness}% · ${r.color_temp}K`;
      return d`
                    <div class="sc-row ${r.enabled ? "enabled" : "disabled"}" style=${g}>
                      <button class="sc-row-body" @click=${() => s.onEditSchedule(r)}>
                        <span class="sc-icon-badge" aria-hidden="true">
                          <ha-icon icon=${b}></ha-icon>
                        </span>

                        <div class="sc-row-text">
                          <div class="sc-row-title-line">
                            <span class="sc-row-name">${r.name}</span>
                            ${p ? d`<span class="sc-pill"><span class="sc-live-dot"></span>Fading</span>` : w ? d`<span class="sc-pill green">Next up</span>` : u}
                          </div>
                          <div class="sc-row-sub">
                            <span class="sc-row-time">${Yt(r)}</span>
                            <span>· ${Xt(r)}</span>
                            <span>· ${r.entities.length} device${r.entities.length === 1 ? "" : "s"}</span>
                            ${r.skip_active ? d`<span class="sc-pill amber">Skipped ${X(r.skip_date)}</span>` : u}
                            ${r.override_active && r.next_override ? d`<span class="sc-pill">${Vt(r, t.sun_times.date)}</span>` : u}
                            ${r.clamp_warning ? d`<span class="sc-pill amber">Clamp warning</span>` : u}
                          </div>
                        </div>

                        <div class="sc-specs" aria-hidden="true">
                          <span class="sc-spec-pill">${v}</span>
                          <span class="sc-spec-pill muted">${M}</span>
                        </div>
                      </button>

                      <div class="sc-row-controls">
                        ${m ? d`
                              <button
                                class="sc-skip-btn ${r.skip_active ? "active" : r.override_active ? "override-active" : ""}"
                                title=${r.skip_active ? "Clear skip" : r.override_active ? "Revert one-time move" : "Skip or move next run"}
                                aria-label=${r.skip_active ? `Clear skip for ${r.name}` : r.override_active ? `Revert one-time override for ${r.name}` : `Skip or move next run of ${r.name}`}
                                @click=${(f) => {
        f.stopPropagation(), r.skip_active ? s.onClearSkip(r) : r.override_active ? s.onClearOverride(r) : s.onRequestSkip(r);
      }}
                              >
                                <ha-icon
                                  icon=${r.skip_active ? "mdi:calendar-check" : r.override_active ? "mdi:clock-check-outline" : "mdi:clock-edit-outline"}
                                ></ha-icon>
                                ${r.skip_active || r.override_active ? d`<span>Undo</span>` : u}
                              </button>
                            ` : u}

                        <input
                          type="checkbox"
                          class="ss-switch"
                          .checked=${r.enabled}
                          title=${r.enabled ? "Disable schedule" : "Enable schedule"}
                          aria-label=${`${r.enabled ? "Disable" : "Enable"} ${r.name}`}
                          @click=${(f) => f.stopPropagation()}
                          @change=${() => s.onToggleEnabled(r)}
                        />
                      </div>
                    </div>
                  `;
    })}
              </div>
            </div>
          `
  )}

    ${t.deleted_schedules.length > 0 ? d`
          <div class="sc-drawer">
            <button
              class="sc-drawer-hdr"
              aria-expanded=${e.deletedOpen}
              @click=${s.onToggleDeletedDrawer}
            >
              <span>Deleted Automations (${t.deleted_schedules.length})</span>
              <ha-icon icon=${e.deletedOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
            ${e.deletedOpen ? d`
                  <div class="sc-drawer-body">
                    ${t.permissions.can_admin_actions ? d`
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
    (l) => d`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${l.name}</strong>
                            <div class="sc-meta">${l.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${t.permissions.can_edit ? d`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => s.onRestoreDeleted(l.id)}
                                  >
                                    Restore
                                  </button>
                                ` : u}
                            ${t.permissions.can_admin_actions ? d`
                                  <button
                                    class="ss-btn danger sm"
                                    @click=${() => s.onPurgeDeleted(l.id)}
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
      ${e.logOpen ? d`
            <div class="sc-drawer-body">
              ${t.run_log.length === 0 ? d`<div class="sc-meta">No runs logged yet.</div>` : t.run_log.slice(0, 20).map(
    (l) => d`
                      <div class="sc-drawer-row">
                        <div>
                          <strong>${l.schedule_name}</strong>
                          <span class="sc-meta"> · ${l.leg}/${l.action}</span>
                          ${l.shadow ? d`<span class="sc-pill amber">Shadow</span>` : u}
                          ${l.skipped ? d`<span class="sc-pill">Skipped</span>` : u}
                          ${l.overridden ? d`<span class="sc-pill">One-time</span>` : u}
                        </div>
                        <span class="sc-meta">${Zt(l.timestamp)}</span>
                      </div>
                    `
  )}
            </div>
          ` : u}
    </div>
  `;
}
const es = [
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" }
], ts = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function ss(t) {
  return t.color_temp_kelvin ? ` · ${t.color_temp_kelvin} K` : t.white ? " · White" : t.rgbww_color || t.rgbw_color || t.rgb_color || t.xy_color || t.hs_color ? " · Color" : "";
}
function is(t, e, s, n = {}) {
  const i = !t.permissions.can_admin_actions, a = !!n.busy, o = at(e, t.settings), c = Object.entries(t.rescue_lamps), l = (r) => {
    var b;
    const h = r.target, g = (b = h.files) == null ? void 0 : b[0];
    h.value = "", g && g.text().then((m) => {
      const p = JSON.parse(m);
      if (!p || typeof p != "object" || !Array.isArray(p.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(p);
    }).catch(() => s.onError("Could not parse JSON backup file."));
  };
  return d`
    <div class="st-grid">
      ${i ? d`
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
          ${es.map(
    (r) => d`
              <div class="ed-field">
                <label>${r.label}</label>
                <input
                  class="ed-input"
                  type="time"
                  .value=${e.buckets[r.key]}
                  ?disabled=${i}
                  @change=${(h) => s.onPatchBucket(r.key, h.target.value)}
                />
              </div>
            `
  )}
        </div>
      </div>

      <!-- 4 Rainbow Kelvin Preset Sliders & Dynamic Range -->
      ${(() => {
    const r = t.devices.kelvin_range, h = tt(e, r), g = !!e.kelvin_range_override, b = (r == null ? void 0 : r.full_min) ?? 2e3, m = (r == null ? void 0 : r.full_max) ?? 6500, p = (r == null ? void 0 : r.workable_min) ?? 2e3, w = (r == null ? void 0 : r.workable_max) ?? 6500, k = b < p || m > w;
    return d`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>Colour Temperature Range &amp; Presets</span>
            </div>

            <div class="sc-meta">
              ${r != null && r.detected ? r.has_disjoint_ranges ? d`Detected across ${r.light_count} light${r.light_count === 1 ? "" : "s"}:
                      installed lights have non-overlapping Kelvin bounds, so the full
                      <strong>${b}–${m} K</strong> span is shown and each bulb clamps
                      safely to its own limits.` : d`Detected across ${r.light_count} light${r.light_count === 1 ? "" : "s"}:
                      workable range <strong>${p}–${w} K</strong> (supported
                      natively by all)${k ? d` · full hardware span <strong>${b}–${m} K</strong>` : u}.` : d`No tunable-white lights detected yet — using default
                    <strong>2000–6500 K</strong>.`}
            </div>

            <label class="st-toggle-row">
              <span class="ed-row-label">Override Kelvin range</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${g}
                ?disabled=${i}
                @change=${(M) => {
      const v = M.target.checked;
      s.onPatchSettings({
        kelvin_range_override: v,
        ...v ? {
          kelvin_min: e.kelvin_min ?? b,
          kelvin_max: e.kelvin_max ?? m
        } : {}
      });
    }}
              />
            </label>

            ${g ? d`
                  <div class="ed-two-col">
                    <div class="ed-field">
                      <label>Min Kelvin (K)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1000"
                        max="9900"
                        step="1"
                        .value=${String(e.kelvin_min ?? b)}
                        ?disabled=${i}
                        @change=${(M) => s.onPatchSettings({
      kelvin_min: Number(M.target.value)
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
                        .value=${String(e.kelvin_max ?? m)}
                        ?disabled=${i}
                        @change=${(M) => s.onPatchSettings({
      kelvin_max: Number(M.target.value)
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

            ${ts.map((M) => {
      const v = e.presets[M.key], f = Math.min(h.min, v), _ = Math.max(h.max, v);
      return d`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>${M.label}</label>
                    <strong class="ss-tabular">
                      <span
                        class="ss-k-dot"
                        style="background:rgb(${ae(v)});box-shadow:0 0 8px rgba(${ae(v)}, 0.55);"
                      ></span
                      >${v} K
                    </strong>
                  </div>
                  <input
                    class="ss-kelvin-slider"
                    type="range"
                    min=${String(f)}
                    max=${String(_)}
                    step="50"
                    .value=${String(v)}
                    ?disabled=${i}
                    @input=${(T) => s.onPatchPreset(M.key, Number(T.target.value))}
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
              @change=${(r) => s.onPatchSettings({
    default_transition: Number(r.target.value)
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
              @change=${(r) => s.onPatchSettings({
    fade_step_seconds: Number(r.target.value)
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
              @change=${(r) => s.onPatchSettings({
    fade_override_tolerance_pct: Number(r.target.value)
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
              @change=${(r) => s.onPatchSettings({
    rescue_off_dwell_seconds: Number(r.target.value)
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
            @change=${(r) => s.onPatchSettings({ enable_sun_triggers: r.target.checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Include all switches (not only outlet smart plugs)</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.include_all_switches}
            ?disabled=${i}
            @change=${(r) => s.onPatchSettings({ include_all_switches: r.target.checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.fade_rescue_enabled}
            ?disabled=${i}
            @change=${(r) => s.onPatchSettings({ fade_rescue_enabled: r.target.checked })}
          />
        </label>
      </div>

      <!-- Hidden Devices Opt-Out -->
      ${(() => {
    const r = new Set(t.devices.hidden_devices.map((b) => b.entity_id)), h = t.settings.hidden_entities.filter(
      (b) => !r.has(b)
    ), g = t.devices.hidden_devices.length + h.length;
    return d`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:eye-off-outline"></ha-icon>
              <span>Hidden Devices (${g})</span>
            </div>

            ${!i && t.devices.devices.length > 0 ? d`
                  <div class="ed-field">
                    <label>Hide a device from the Device Picker</label>
                    <select
                      class="ed-select"
                      @change=${(b) => {
      const m = b.target;
      m.value && (s.onHideEntity(m.value), m.value = "");
    }}
                    >
                      <option value="">Select a device to hide…</option>
                      ${t.devices.devices.map(
      (b) => d`<option value=${b.entity_id}>${b.name} (${b.entity_id})</option>`
    )}
                    </select>
                  </div>
                ` : u}

            ${g === 0 ? d`<div class="sc-meta">No hidden devices.</div>` : d`
                  <div class="dp-grid">
                    ${t.devices.hidden_devices.map(
      (b) => d`
                        <button
                          type="button"
                          class="dp-chip"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(b.entity_id)}
                          title="Click to restore to Device Picker"
                        >
                          <span>${b.name}</span>
                          <span class="dp-chip-tag">Unhide</span>
                        </button>
                      `
    )}
                    ${h.map(
      (b) => d`
                        <button
                          type="button"
                          class="dp-chip offline"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(b)}
                          title="Click to remove from hidden list"
                        >
                          <span>${b}</span>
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
            <span>Fade-Out Rescue Lamps (${c.length})</span>
          </div>
          ${!i && c.length > 0 ? d`
                <button type="button" class="ss-btn danger sm" @click=${() => s.onClearRescue()}>
                  Clear All
                </button>
              ` : u}
        </div>
        ${c.length === 0 ? d`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>` : c.map(
    ([r, h]) => d`
                <div class="sc-drawer-row">
                  <div>
                    <strong>${r}</strong>
                    <span class="sc-meta">
                      · ${h.brightness_pct}%${ss(h)}
                    </span>
                  </div>
                  ${i ? u : d`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => s.onClearRescue(r)}
                        >
                          Clear
                        </button>
                      `}
                </div>
              `
  )}
      </div>

      <!-- Admin JSON Backup & Restore -->
      ${i ? u : d`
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
                    @change=${l}
                  />
                </label>
              </div>
            </div>
          `}
    </div>

    ${i ? u : d`
          <div class="ed-actions">
            <span class="sc-meta">
              ${o ? "Unsaved settings changes" : "All settings saved"}
            </span>
            <div class="ed-actions-btns">
              ${o ? d`
                    <button
                      type="button"
                      class="ss-btn"
                      ?disabled=${a}
                      @click=${s.onResetSettings}
                    >
                      Reset
                    </button>
                  ` : u}
              <button
                type="button"
                class="ss-btn primary"
                ?disabled=${!o || a}
                @click=${s.onSaveSettings}
              >
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>${a ? "Saving…" : "Save Settings"}</span>
              </button>
            </div>
          </div>
        `}
  `;
}
const ns = ke`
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
  :host([panel-mode]) .ss-tabs-wrap {
    padding-top: 12px;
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
  .sc-skip-btn.override-active {
    background: rgba(var(--ss-primary-rgb), 0.2);
    color: rgb(var(--ss-primary-rgb));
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
    opacity: 0.45;
    pointer-events: none;
  }
  .tl-marker.sunrise {
    border-left-color: rgba(251, 146, 60, 0.85);
  }
  .tl-marker.sunset {
    border-left-color: rgba(249, 115, 22, 0.85);
  }
  .tl-marker.now {
    border-left: 2px solid rgb(var(--ss-red-rgb));
    opacity: 0.65;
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
  .tl-lane-hdr > span {
    background: color-mix(in srgb, var(--ss-surface-soft) 88%, transparent);
    padding: 0 4px;
    border-radius: 5px;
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
    overflow: hidden;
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

  .ed-input.invalid {
    border-color: rgb(var(--ss-red-rgb));
    box-shadow: 0 0 0 3px rgba(var(--ss-red-rgb), 0.15);
  }
  .ed-card.invalid {
    border-color: rgba(var(--ss-red-rgb), 0.65);
    box-shadow: 0 0 0 2px rgba(var(--ss-red-rgb), 0.12);
  }
  .ed-validation-msg {
    font-size: 0.8rem;
    font-weight: 600;
    color: rgb(var(--ss-red-rgb));
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .ed-validation-msg ha-icon {
    --mdc-icon-size: 16px;
  }
  .ed-dimmed {
    opacity: 0.52;
    transition: opacity 0.16s ease;
  }
  .ed-onoff-note {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 11px;
    border-radius: 10px;
    background: rgba(var(--ss-primary-rgb), 0.1);
    color: var(--secondary-text-color);
    font-size: 0.78rem;
    line-height: 1.35;
  }
  .ed-onoff-note ha-icon {
    --mdc-icon-size: 16px;
    color: rgb(var(--ss-primary-rgb));
    flex-shrink: 0;
  }

  /* Floating Toast */
  .ss-toast-wrap {
    position: fixed;
    left: 50%;
    bottom: 20px;
    transform: translateX(-50%);
    z-index: 1001;
    width: max-content;
    max-width: calc(100vw - 24px);
    pointer-events: none;
  }
  .ss-toast {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 999px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    border: 1px solid var(--ss-border);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
    font-size: 0.84rem;
    font-weight: 500;
  }
  .ss-toast.error {
    border-color: rgba(var(--ss-red-rgb), 0.6);
    background: color-mix(in srgb, rgb(var(--ss-red-rgb)) 14%, var(--card-background-color));
  }
  .ss-toast ha-icon {
    --mdc-icon-size: 18px;
    flex-shrink: 0;
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-toast.error ha-icon {
    color: rgb(var(--ss-red-rgb));
  }
  .ss-toast-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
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
    max-width: 430px;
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
  .ss-modal-preview {
    padding: 10px 12px;
    border-radius: 12px;
    background: rgba(var(--ss-primary-rgb), 0.1);
    color: var(--primary-text-color);
    font-size: 0.82rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .ss-nudge-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px;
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
function as(t, e, s, n) {
  const i = st(t.sun_times.date), a = i.find((v) => v.key === e), o = (a == null ? void 0 : a.iso) ?? t.sun_times.date, c = jt(t.sun_times, t.sun_times_by_date, o), l = Ht(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts,
    t.sun_times_by_date
  ), r = S(c.sunrise), h = S(c.sunset), g = r !== null ? r / 1440 * 100 : null, b = h !== null ? h / 1440 * 100 : null, m = g ?? 29, p = b ?? 75, w = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, m - 6).toFixed(1)}%, #fb923c ${m.toFixed(1)}%, #38bdf8 ${Math.min(p - 4, m + 9).toFixed(1)}%, #38bdf8 ${Math.max(m + 4, p - 9).toFixed(1)}%, #f97316 ${p.toFixed(1)}%, #312e81 ${Math.min(100, p + 6).toFixed(1)}%, #1e1b4b 100%);`, k = /* @__PURE__ */ new Date(), M = a != null && a.isToday ? (k.getHours() * 60 + k.getMinutes()) / 1440 * 100 : null;
  return d`
    <div class="tl-days">
      ${i.map(
    (v) => d`
          <button
            class="tl-day-btn ${v.key === e ? "active" : ""}"
            @click=${() => s(v.key)}
          >
            <span>${v.label}</span>
            <small>${v.isToday ? "Today" : v.shortDate}</small>
          </button>
        `
  )}
    </div>

    <div class="tl-legend">
      <span class="tl-legend-item"><i class="tl-dot sunrise"></i>Sunrise ${c.sunrise}</span>
      <span class="tl-legend-item"><i class="tl-dot sunset"></i>Sunset ${c.sunset}</span>
      ${M !== null ? d`<span class="tl-legend-item"><i class="tl-dot now"></i>Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-sky-ribbon" style=${w} aria-hidden="true"></div>
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${g !== null ? d`<div class="tl-marker sunrise" style="left:${g}%" title="Sunrise ${c.sunrise}"></div>` : u}
      ${b !== null ? d`<div class="tl-marker sunset" style="left:${b}%" title="Sunset ${c.sunset}"></div>` : u}
      ${M !== null ? d`<div class="tl-marker now" style="left:${M}%" title="Now"></div>` : u}

      ${l.length === 0 ? d`<div class="ss-empty">No enabled schedules on ${(a == null ? void 0 : a.label) ?? e}.</div>` : d`
            <div class="tl-lanes">
              ${l.map((v) => {
    const f = v.schedule.action === "off" ? "129, 140, 248" : ae(v.schedule.color_temp || 3e3), _ = `left:${v.leftPct}%; width:${v.widthPct}%; background:rgba(${f}, 0.36); border-color:rgba(${f}, 0.85); box-shadow: 0 0 8px rgba(${f}, 0.22);`;
    return d`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${v.schedule.name}</strong>
                        ${v.oneOffLabel ? d` <span class="sc-pill">${v.oneOffLabel}</span>` : u}
                        ${v.isOneTimeOverride ? d` <span class="sc-pill">One-time</span>` : u}
                        ${v.isOvernightTail ? d` <span class="sc-meta">(overnight)</span>` : u}
                        ${v.hasConflict ? d` <span class="sc-pill amber">Conflict</span>` : u}
                      </span>
                      <span class="sc-meta">${v.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${v.hasConflict ? "conflict" : ""}"
                        style=${_}
                        title="${v.schedule.name}: ${v.timeRangeLabel} — tap to edit"
                        @click=${() => n(v.schedule)}
                      >
                        ${v.fadeInPct > 0 ? d`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, v.fadeInPct / Math.max(v.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${f}, 0.05), rgba(${f}, 0.55));"
                            ></span>` : u}
                        ${v.fadeOutPct > 0 ? d`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, v.fadeOutPct / Math.max(v.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${f}, 0.55), rgba(${f}, 0.05));"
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
var os = Object.defineProperty, rs = Object.getOwnPropertyDescriptor, $ = (t, e, s, n) => {
  for (var i = n > 1 ? void 0 : n ? rs(e, s) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (i = (n ? o(e, s, i) : o(i)) || i);
  return n && i && os(e, s, i), i;
};
let x = class extends F {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:schedule-studio-card"
    }, this.compact = !1, this.panelMode = !1, this._studio = null, this._tab = "schedules", this._selectedDay = "mon", this._draft = null, this._editingSavedId = null, this._deviceSearch = "", this._settingsDraft = null, this._deletedOpen = !1, this._logOpen = !1, this._conflictsOpen = !1, this._busy = !1, this._editorValidation = !1, this._toast = null, this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null, this._discardModal = null, this._unsub = null, this._subscribedConn = null, this._subscribing = !1, this._hasInitialTab = !1, this._toastTimer = null, this._wasModalOpen = !1, this._handleKeyDown = (t) => {
      t.key === "Escape" && (this._skipModal || this._previewModal || this._importModal || this._purgeModal || this._discardModal) && (this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null, this._discardModal = null);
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
    super.disconnectedCallback(), window.removeEventListener("keydown", this._handleKeyDown), this._clearToastTimer(), this._teardownSub();
  }
  updated() {
    var e, s;
    (e = this.hass) != null && e.connection && this._subscribedConn !== this.hass.connection && !this._subscribing && this._ensureSubscribed();
    const t = !!(this._skipModal || this._previewModal || this._importModal || this._purgeModal || this._discardModal);
    t && !this._wasModalOpen && ((s = this.renderRoot.querySelector(".ss-modal")) == null || s.focus()), this._wasModalOpen = t;
  }
  _teardownSub() {
    this._unsub && (this._unsub(), this._unsub = null), this._subscribedConn = null;
  }
  async _ensureSubscribed() {
    var e, s, n;
    const t = (e = this.hass) == null ? void 0 : e.connection;
    if (!(!t || this._subscribing || this._subscribedConn === t)) {
      this._teardownSub(), this._subscribing = !0;
      try {
        const i = await t.subscribeMessage(
          (a) => {
            const o = this._studio === null;
            this._studio = a, o && (this._selectedDay = Pe(a.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(a.settings));
          },
          { type: "schedule_studio/subscribe" }
        );
        if (!this.isConnected || ((s = this.hass) == null ? void 0 : s.connection) !== t) {
          i();
          return;
        }
        this._unsub = i, this._subscribedConn = t;
      } catch (i) {
        this.isConnected && this._showToast("error", `Failed to connect to Schedule Studio: ${this._errText(i)}`);
      } finally {
        this._subscribing = !1, this.isConnected && ((n = this.hass) != null && n.connection) && this._subscribedConn !== this.hass.connection && this._ensureSubscribed();
      }
    }
  }
  _errText(t) {
    return t && typeof t == "object" && "message" in t ? String(t.message) : String(t);
  }
  _clearToastTimer() {
    this._toastTimer !== null && (window.clearTimeout(this._toastTimer), this._toastTimer = null);
  }
  _showToast(t, e, s) {
    this._clearToastTimer(), this._toast = {
      kind: t,
      text: e,
      actionLabel: s == null ? void 0 : s.label,
      onAction: s == null ? void 0 : s.onClick
    }, t === "info" && (this._toastTimer = window.setTimeout(() => {
      this._toast = null, this._toastTimer = null;
    }, s ? 6500 : 4200));
  }
  async _withBusy(t) {
    if (!this._busy) {
      this._busy = !0;
      try {
        return await t();
      } finally {
        this._busy = !1;
      }
    }
  }
  _scrollToTop() {
    this.panelMode ? window.scrollTo({ top: 0, behavior: "smooth" }) : this.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  _hasUnsavedChanges() {
    const t = this._studio;
    if (!t) return null;
    if (this._tab === "editor" && this._draft) {
      const s = (this._editingSavedId ? t.schedules.find((n) => n.id === this._editingSavedId) ?? null : null) ?? W(t.settings, t.sun_times.date);
      if (it(this._draft, s))
        return {
          title: "Discard Unsaved Schedule?",
          message: "You have unsaved changes in the Editor. Leave without saving?"
        };
    }
    return this._tab === "settings" && this._settingsDraft && at(this._settingsDraft, t.settings) ? {
      title: "Discard Unsaved Settings?",
      message: "You have unsaved changes in Settings. Leave without saving?"
    } : null;
  }
  _runAfterDirtyCheck(t) {
    const e = this._hasUnsavedChanges();
    if (e) {
      this._discardModal = {
        ...e,
        onConfirm: () => {
          this._discardModal = null, this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._studio && (this._settingsDraft = structuredClone(this._studio.settings)), t();
        }
      };
      return;
    }
    t();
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
    if (!this._studio) return;
    const t = this._studio;
    this._runAfterDirtyCheck(() => {
      this._draft = W(t.settings, t.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop();
    });
  }
  _openEditSchedule(t) {
    this._runAfterDirtyCheck(() => {
      this._draft = structuredClone(t), this._editingSavedId = t.id, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop();
    });
  }
  async _saveDraft() {
    const t = this._draft ?? (this._studio ? W(this._studio.settings, this._studio.sun_times.date) : null);
    if (!t) return;
    const e = nt(t);
    if (e.length > 0) {
      this._editorValidation = !0;
      const s = e[0].field, n = s === "name" ? "#ss-name" : s === "days" ? "#ss-days-field" : "#ss-devices-card";
      requestAnimationFrame(() => {
        const i = this.renderRoot.querySelector(n);
        i == null || i.scrollIntoView({ behavior: "smooth", block: "center" }), s === "name" && (i == null || i.focus());
      });
      return;
    }
    await this._withBusy(async () => {
      const s = Kt(t), n = await this._send({
        type: "schedule_studio/upsert_schedule",
        schedule: s
      });
      n && (this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._tab = "schedules", this._scrollToTop(), this._showToast("info", `Saved "${n.schedule.name}".`));
    });
  }
  async _executePreview(t, e) {
    await this._withBusy(async () => {
      await this._send({
        type: "schedule_studio/run_schedule",
        schedule_id: t,
        leg: e,
        force_preview: !0
      }) && this._showToast("info", `Preview triggered (${e} leg).`);
    });
  }
  async _exportJson() {
    var i;
    const t = await this._send({
      type: "schedule_studio/export_json"
    });
    if (!t) return;
    const e = new Blob([JSON.stringify(t.backup, null, 2)], { type: "application/json" }), s = URL.createObjectURL(e), n = document.createElement("a");
    n.href = s, n.download = `schedule-studio-backup-${((i = this._studio) == null ? void 0 : i.sun_times.date) ?? "export"}.json`, n.click(), window.setTimeout(() => URL.revokeObjectURL(s), 1e3);
  }
  _renderHeaderBanners(t) {
    return d`
      <div class="ss-banners">
        ${t.options.shadow_mode ? d`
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

        ${t.conflicts.length > 0 ? d`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <div>
                    <strong>
                      ${t.conflicts.length} schedule conflict${t.conflicts.length === 1 ? "" : "s"} detected
                    </strong>
                    ${this._conflictsOpen ? d`
                          <ul class="ss-conflict-list">
                            ${t.conflicts.map((e) => d`<li>${e.message}</li>`)}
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

        ${t.active_fades.length > 0 ? d`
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
                ${t.permissions.can_edit ? d`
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
      </div>
    `;
  }
  _renderToast() {
    if (!this._toast) return u;
    const t = this._toast;
    return d`
      <div class="ss-toast-wrap" role=${t.kind === "error" ? "alert" : "status"} aria-live="polite">
        <div class="ss-toast ${t.kind === "error" ? "error" : ""}">
          <ha-icon
            icon=${t.kind === "error" ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}
          ></ha-icon>
          <span>${t.text}</span>
          <div class="ss-toast-actions">
            ${t.actionLabel && t.onAction ? d`
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    @click=${() => {
      const e = t.onAction;
      this._clearToastTimer(), this._toast = null, e == null || e();
    }}
                  >
                    ${t.actionLabel}
                  </button>
                ` : u}
            <button
              type="button"
              class="ss-btn ghost sm"
              aria-label="Dismiss notification"
              @click=${() => {
      this._clearToastTimer(), this._toast = null;
    }}
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    `;
  }
  _renderModals() {
    if (this._discardModal) {
      const { title: t, message: e, onConfirm: s } = this._discardModal;
      return d`
        <div class="ss-modal-backdrop" @click=${() => this._discardModal = null}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(n) => n.stopPropagation()}
          >
            <h3 id="ss-modal-title">${t}</h3>
            <p>${e}</p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => this._discardModal = null}>
                Keep Editing
              </button>
              <button type="button" class="ss-btn danger" @click=${s}>
                Discard Changes
              </button>
            </div>
          </div>
        </div>
      `;
    }
    if (this._skipModal) {
      const t = this._skipModal, e = t.schedule, s = !!(e.has_off_time && e.action === "on"), n = e.resolved_start_time ?? e.time, i = e.resolved_off_time ?? e.off_time, a = s && i ? `${n} → ${i}` : n, o = (l) => {
        if (this._skipModal)
          if (this._skipModal.isMidCycle)
            this._skipModal = {
              ...this._skipModal,
              offTime: le(this._skipModal.offTime || i || "22:30", l),
              error: ""
            };
          else {
            const r = le(this._skipModal.startTime || n, l), h = s && this._skipModal.offTime ? le(this._skipModal.offTime, l) : this._skipModal.offTime;
            this._skipModal = {
              ...this._skipModal,
              startTime: r,
              offTime: h,
              error: ""
            };
          }
      }, c = (l) => {
        if (!this._skipModal || !l) return;
        let r = this._skipModal.offTime;
        if (s && r) {
          const h = S(this._skipModal.startTime), g = S(l);
          h !== null && g !== null && (r = le(r, g - h));
        }
        this._skipModal = {
          ...this._skipModal,
          startTime: l,
          offTime: r,
          error: ""
        };
      };
      return d`
        <div class="ss-modal-backdrop" @click=${() => this._skipModal = null}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(l) => l.stopPropagation()}
          >
            <h3 id="ss-modal-title">Next Run — ${e.name}</h3>

            <div class="ss-seg equal">
              <button
                type="button"
                class="ss-seg-btn ${t.mode === "skip" ? "active amber" : ""}"
                @click=${() => {
        this._skipModal = { ...t, mode: "skip", error: "" };
      }}
              >
                <ha-icon icon="mdi:skip-next-circle-outline"></ha-icon>
                <span>Skip Next</span>
              </button>
              <button
                type="button"
                class="ss-seg-btn ${t.mode === "override" ? "active" : ""}"
                @click=${() => {
        this._skipModal = { ...t, mode: "override", error: "" };
      }}
              >
                <ha-icon icon="mdi:clock-edit-outline"></ha-icon>
                <span>Move Once</span>
              </button>
            </div>

            ${t.mode === "skip" ? d`
                  <p>${Jt(e)}</p>
                  <div class="ss-modal-actions">
                    <button type="button" class="ss-btn" @click=${() => this._skipModal = null}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      class="ss-btn amber"
                      ?disabled=${this._busy}
                      @click=${async () => {
        this._skipModal = null, await this._withBusy(async () => {
          await this._send({
            type: "schedule_studio/skip_next",
            schedule_id: e.id
          }) && this._showToast("info", `Skipped next run of "${e.name}".`, {
            label: "Undo",
            onClick: () => void this._send({
              type: "schedule_studio/clear_skip",
              schedule_id: e.id
            })
          });
        });
      }}
                    >
                      Confirm Skip
                    </button>
                  </div>
                ` : d`
                  <div class="ss-nudge-row">
                    ${[
        [15, "+15m"],
        [30, "+30m"],
        [60, "+1h"],
        [120, "+2h"]
      ].map(
        ([l, r]) => d`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => o(l)}
                        >
                          ${r}
                        </button>
                      `
      )}
                  </div>

                  ${t.isMidCycle ? d`
                        <div class="ed-field">
                          <label for="ss-ov-off">One-Time Auto-Off Time</label>
                          <input
                            id="ss-ov-off"
                            class="ed-input"
                            type="time"
                            .value=${t.offTime}
                            @change=${(l) => {
        const r = l.target.value;
        r && this._skipModal && (this._skipModal = { ...this._skipModal, offTime: r, error: "" });
      }}
                          />
                        </div>
                      ` : d`
                        <div class="${s ? "ed-two-col" : ""}">
                          <div class="ed-field">
                            <label for="ss-ov-start">One-Time Start</label>
                            <input
                              id="ss-ov-start"
                              class="ed-input"
                              type="time"
                              .value=${t.startTime}
                              @change=${(l) => c(l.target.value)}
                            />
                          </div>
                          ${s ? d`
                                <div class="ed-field">
                                  <label for="ss-ov-off">One-Time Auto-Off</label>
                                  <input
                                    id="ss-ov-off"
                                    class="ed-input"
                                    type="time"
                                    .value=${t.offTime}
                                    @change=${(l) => {
        const r = l.target.value;
        r && this._skipModal && (this._skipModal = {
          ...this._skipModal,
          offTime: r,
          error: ""
        });
      }}
                                  />
                                </div>
                              ` : u}
                        </div>
                      `}

                  <div class="ss-modal-preview">
                    ${t.isMidCycle ? d`
                          Auto-Off moves once to <strong>${t.offTime}</strong>, then returns to
                          normal (<strong>${i}</strong>).
                        ` : d`
                          Runs once at
                          <strong>${s ? `${t.startTime} → ${t.offTime}` : t.startTime}</strong>,
                          then returns to normal (<strong>${a}</strong>).
                        `}
                  </div>

                  ${t.error ? d`
                        <div class="ed-validation-msg" role="alert">
                          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
                          <span>${t.error}</span>
                        </div>
                      ` : u}

                  <div class="ss-modal-actions">
                    <button type="button" class="ss-btn" @click=${() => this._skipModal = null}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      class="ss-btn primary"
                      ?disabled=${this._busy}
                      @click=${async () => {
        var l;
        if (!(!((l = this.hass) != null && l.connection) || this._busy)) {
          this._busy = !0;
          try {
            const r = {
              type: "schedule_studio/override_next",
              schedule_id: e.id
            };
            t.isMidCycle ? r.off_time = t.offTime : (r.start_time = t.startTime, s && (r.off_time = t.offTime)), await this.hass.connection.sendMessagePromise(r), this._skipModal = null, this._showToast("info", `Moved "${e.name}" once.`, {
              label: "Undo",
              onClick: () => void this._send({
                type: "schedule_studio/clear_override",
                schedule_id: e.id
              })
            });
          } catch (r) {
            this._skipModal && (this._skipModal = {
              ...this._skipModal,
              error: this._errText(r)
            });
          } finally {
            this._busy = !1;
          }
        }
      }}
                    >
                      ${this._busy ? "Applying…" : "Apply Once"}
                    </button>
                  </div>
                `}
          </div>
        </div>
      `;
    }
    if (this._previewModal) {
      const { scheduleId: t, leg: e } = this._previewModal;
      return d`
        <div class="ss-modal-backdrop" @click=${() => this._previewModal = null}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(s) => s.stopPropagation()}
          >
            <h3 id="ss-modal-title">Preview While Shadow Mode Is Active?</h3>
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
      return d`
        <div class="ss-modal-backdrop" @click=${() => this._importModal = null}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(s) => s.stopPropagation()}
          >
            <h3 id="ss-modal-title">Import Schedule Studio Backup?</h3>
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
        this._importModal = null, await this._withBusy(async () => {
          const s = await this._send({
            type: "schedule_studio/import_json",
            backup: t
          });
          s && (this._settingsDraft = this._studio ? structuredClone(this._studio.settings) : null, this._showToast("info", `Imported ${s.imported_count} schedules.`));
        });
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
      return d`
        <div class="ss-modal-backdrop" @click=${() => this._purgeModal = null}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(n) => n.stopPropagation()}
          >
            <h3 id="ss-modal-title">
              ${t ? "Permanently Purge Schedule?" : "Permanently Purge All Deleted?"}
            </h3>
            <p>
              ${t ? d`This will permanently delete <strong>${e || t}</strong>. This cannot be undone.` : d`This will permanently delete all ${s} deleted schedule${s === 1 ? "" : "s"}. This cannot be undone.`}
            </p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => this._purgeModal = null}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn danger"
                @click=${async () => {
        this._purgeModal = null, await this._withBusy(async () => {
          const n = await this._send(
            t ? { type: "schedule_studio/purge_deleted", schedule_id: t } : { type: "schedule_studio/purge_deleted" }
          );
          n && this._showToast(
            "info",
            `Permanently purged ${n.purged} schedule${n.purged === 1 ? "" : "s"}.`
          );
        });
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
    ], n = t && (this._draft ?? W(t.settings, t.sun_times.date)), i = t && this._editingSavedId ? t.schedules.find((a) => a.id === this._editingSavedId) ?? null : null;
    return d`
      <ha-card>
        <div class="ss-accent-bar" aria-hidden="true"></div>
        ${this.panelMode ? u : d`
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
            `}

        <div class="ss-tabs-wrap">
          <div
            class="ss-tabs"
            role="tablist"
            @keydown=${(a) => {
      const o = s.findIndex((l) => l.id === this._tab);
      let c = -1;
      if (a.key === "ArrowRight" ? c = (o + 1) % s.length : a.key === "ArrowLeft" ? c = (o - 1 + s.length) % s.length : a.key === "Home" ? c = 0 : a.key === "End" && (c = s.length - 1), c >= 0) {
        a.preventDefault();
        const l = s[c];
        l.id !== this._tab && this._runAfterDirtyCheck(() => {
          l.id === "editor" && !this._draft && t && (this._draft = W(t.settings, t.sun_times.date), this._editingSavedId = null), l.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._editorValidation = !1, this._tab = l.id, this._scrollToTop(), requestAnimationFrame(() => {
            var r;
            (r = this.renderRoot.querySelector(".ss-tab.active")) == null || r.focus();
          });
        });
      }
    }}
          >
            ${s.map(
      (a) => d`
                <button
                  type="button"
                  role="tab"
                  aria-selected=${this._tab === a.id}
                  tabindex=${this._tab === a.id ? "0" : "-1"}
                  class="ss-tab ${this._tab === a.id ? "active" : ""}"
                  @click=${() => {
        a.id !== this._tab && this._runAfterDirtyCheck(() => {
          a.id === "editor" && t ? (this._draft = W(t.settings, t.sun_times.date), this._editingSavedId = null, this._deviceSearch = "") : (this._draft = null, this._editingSavedId = null), a.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._editorValidation = !1, this._tab = a.id, this._scrollToTop();
        });
      }}
                >
                  <ha-icon icon=${a.icon}></ha-icon>
                  <span>${a.label}</span>
                </button>
              `
    )}
          </div>
        </div>

        ${t ? this._renderHeaderBanners(t) : u}

        <div class="ss-body">
          ${t ? this._tab === "timeline" ? as(
      t,
      this._selectedDay,
      (a) => {
        this._selectedDay = a;
      },
      (a) => this._openEditSchedule(a)
    ) : this._tab === "editor" && n ? Gt(
      t,
      n,
      i,
      this._deviceSearch,
      {
        onPatchDraft: (a) => {
          this._draft = { ...n, ...a };
        },
        onDeviceSearch: (a) => {
          this._deviceSearch = a;
        },
        onSave: () => void this._saveDraft(),
        onCancel: () => {
          this._runAfterDirtyCheck(() => {
            this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._tab = "schedules", this._scrollToTop();
          });
        },
        onDuplicate: (a) => {
          this._withBusy(async () => {
            const o = await this._send({
              type: "schedule_studio/duplicate_schedule",
              schedule_id: a
            });
            o && (this._draft = structuredClone(o.schedule), this._editingSavedId = o.schedule.id, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop(), this._showToast("info", `Duplicated "${o.schedule.name}".`));
          });
        },
        onPreview: (a, o) => {
          t.options.shadow_mode ? this._previewModal = { scheduleId: a, leg: o } : this._executePreview(a, o);
        },
        onDelete: (a) => {
          const o = n.name || "schedule";
          this._withBusy(async () => {
            await this._send({
              type: "schedule_studio/soft_delete_schedule",
              schedule_id: a
            }) && (this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._tab = "schedules", this._scrollToTop(), this._showToast("info", `Deleted "${o}".`, {
              label: "Undo",
              onClick: () => {
                this._send({
                  type: "schedule_studio/restore_schedule",
                  schedule_id: a
                }).then((l) => {
                  l && this._showToast("info", `Restored "${o}".`);
                });
              }
            }));
          });
        }
      },
      { busy: this._busy, showValidation: this._editorValidation }
    ) : this._tab === "settings" && !e ? is(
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
        onSaveSettings: () => {
          this._withBusy(async () => {
            const a = this._settingsDraft ?? structuredClone(t.settings), o = await this._send({
              type: "schedule_studio/update_settings",
              settings: a
            });
            o && (this._settingsDraft = structuredClone(o.settings), this._showToast("info", "Settings saved."));
          });
        },
        onResetSettings: () => {
          this._settingsDraft = structuredClone(t.settings);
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
          const o = t.settings.hidden_entities.filter((l) => l !== a), c = await this._send({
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
      },
      { busy: this._busy }
    ) : Qt(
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
          const o = a.next_run_leg === "off" && !!a.has_off_time && a.action === "on";
          this._skipModal = {
            schedule: a,
            mode: "skip",
            startTime: a.resolved_start_time ?? a.time,
            offTime: a.resolved_off_time ?? a.off_time ?? "22:30",
            isMidCycle: o,
            error: ""
          };
        },
        onClearSkip: (a) => void this._send({
          type: "schedule_studio/clear_skip",
          schedule_id: a.id
        }),
        onClearOverride: (a) => void this._send({
          type: "schedule_studio/clear_override",
          schedule_id: a.id
        }).then((o) => {
          o && this._showToast("info", `Reverted "${a.name}" to normal.`);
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
    ) : d`<div class="ss-empty">Connecting to Schedule Studio…</div>`}
        </div>
      </ha-card>
      ${this._renderToast()}
      ${this._renderModals()}
    `;
  }
};
x.styles = ns;
$([
  L({ attribute: !1 })
], x.prototype, "hass", 2);
$([
  L({ attribute: !1 })
], x.prototype, "config", 2);
$([
  L({ type: Boolean, reflect: !0 })
], x.prototype, "compact", 2);
$([
  L({ type: Boolean, reflect: !0, attribute: "panel-mode" })
], x.prototype, "panelMode", 2);
$([
  O()
], x.prototype, "_studio", 2);
$([
  O()
], x.prototype, "_tab", 2);
$([
  O()
], x.prototype, "_selectedDay", 2);
$([
  O()
], x.prototype, "_draft", 2);
$([
  O()
], x.prototype, "_editingSavedId", 2);
$([
  O()
], x.prototype, "_deviceSearch", 2);
$([
  O()
], x.prototype, "_settingsDraft", 2);
$([
  O()
], x.prototype, "_deletedOpen", 2);
$([
  O()
], x.prototype, "_logOpen", 2);
$([
  O()
], x.prototype, "_conflictsOpen", 2);
$([
  O()
], x.prototype, "_busy", 2);
$([
  O()
], x.prototype, "_editorValidation", 2);
$([
  O()
], x.prototype, "_toast", 2);
$([
  O()
], x.prototype, "_skipModal", 2);
$([
  O()
], x.prototype, "_previewModal", 2);
$([
  O()
], x.prototype, "_importModal", 2);
$([
  O()
], x.prototype, "_purgeModal", 2);
$([
  O()
], x.prototype, "_discardModal", 2);
x = $([
  Te("schedule-studio-card")
], x);
let oe = class extends F {
  constructor() {
    super(...arguments), this.narrow = !1;
  }
  render() {
    return d`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <span>Schedule Studio</span>
      </div>
      <div class="content">
        <schedule-studio-card .hass=${this.hass} .panelMode=${!0}></schedule-studio-card>
      </div>
    `;
  }
};
oe.styles = ke`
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
$([
  L({ attribute: !1 })
], oe.prototype, "hass", 2);
$([
  L({ type: Boolean })
], oe.prototype, "narrow", 2);
oe = $([
  Te("schedule-studio-panel")
], oe);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  x as ScheduleStudioCard,
  oe as ScheduleStudioPanel
};
