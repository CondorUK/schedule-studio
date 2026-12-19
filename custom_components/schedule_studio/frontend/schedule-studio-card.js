/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ge = globalThis, Se = ge.ShadowRoot && (ge.ShadyCSS === void 0 || ge.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Me = Symbol(), Re = /* @__PURE__ */ new WeakMap();
let Ze = class {
  constructor(e, s, n) {
    if (this._$cssResult$ = !0, n !== Me) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (Se && e === void 0) {
      const n = s !== void 0 && s.length === 1;
      n && (e = Re.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Re.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const pt = (t) => new Ze(typeof t == "string" ? t : t + "", void 0, Me), Te = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((n, i, a) => n + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + t[a + 1], t[0]);
  return new Ze(s, t, Me);
}, ut = (t, e) => {
  if (Se) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const n = document.createElement("style"), i = ge.litNonce;
    i !== void 0 && n.setAttribute("nonce", i), n.textContent = s.cssText, t.appendChild(n);
  }
}, Le = Se ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const n of e.cssRules) s += n.cssText;
  return pt(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ht, defineProperty: gt, getOwnPropertyDescriptor: ft, getOwnPropertyNames: bt, getOwnPropertySymbols: mt, getPrototypeOf: _t } = Object, V = globalThis, Ue = V.trustedTypes, vt = Ue ? Ue.emptyScript : "", ve = V.reactiveElementPolyfillSupport, ne = (t, e) => t, fe = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? vt : null;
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
} }, Ae = (t, e) => !ht(t, e), je = { attribute: !0, type: String, converter: fe, reflect: !1, useDefault: !1, hasChanged: Ae };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), V.litPropertyMetadata ?? (V.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Z = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = je) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const n = Symbol(), i = this.getPropertyDescriptor(e, n, s);
      i !== void 0 && gt(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, s, n) {
    const { get: i, set: a } = ft(this.prototype, e) ?? { get() {
      return this[s];
    }, set(r) {
      this[s] = r;
    } };
    return { get: i, set(r) {
      const c = i == null ? void 0 : i.call(this);
      a == null || a.call(this, r), this.requestUpdate(e, c, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? je;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ne("elementProperties"))) return;
    const e = _t(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ne("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ne("properties"))) {
      const s = this.properties, n = [...bt(s), ...mt(s)];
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
      for (const i of n) s.unshift(Le(i));
    } else e !== void 0 && s.push(Le(e));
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
    return ut(e, this.constructor.elementStyles), e;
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
      const r = (((a = n.converter) == null ? void 0 : a.toAttribute) !== void 0 ? n.converter : fe).toAttribute(s, n.type);
      this._$Em = e, r == null ? this.removeAttribute(i) : this.setAttribute(i, r), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var a, r;
    const n = this.constructor, i = n._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const c = n.getPropertyOptions(i), o = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((a = c.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? c.converter : fe;
      this._$Em = i;
      const d = o.fromAttribute(s, c.type);
      this[i] = d ?? ((r = this._$Ej) == null ? void 0 : r.get(i)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(e, s, n, i = !1, a) {
    var r;
    if (e !== void 0) {
      const c = this.constructor;
      if (i === !1 && (a = this[e]), n ?? (n = c.getPropertyOptions(e)), !((n.hasChanged ?? Ae)(a, s) || n.useDefault && n.reflect && a === ((r = this._$Ej) == null ? void 0 : r.get(e)) && !this.hasAttribute(c._$Eu(e, n)))) return;
      this.C(e, s, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: n, reflect: i, wrapped: a }, r) {
    n && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, r ?? s ?? this[e]), a !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (s = void 0), this._$AL.set(e, s)), i === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [a, r] of this._$Ep) this[a] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [a, r] of i) {
        const { wrapped: c } = r, o = this[a];
        c !== !0 || this._$AL.has(a) || o === void 0 || this.C(a, void 0, r, o);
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
Z.elementStyles = [], Z.shadowRootOptions = { mode: "open" }, Z[ne("elementProperties")] = /* @__PURE__ */ new Map(), Z[ne("finalized")] = /* @__PURE__ */ new Map(), ve == null || ve({ ReactiveElement: Z }), (V.reactiveElementVersions ?? (V.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ae = globalThis, Ie = (t) => t, be = ae.trustedTypes, Be = be ? be.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Qe = "$lit$", H = `lit$${Math.random().toFixed(9).slice(2)}$`, et = "?" + H, yt = `<${et}>`, Y = document, oe = () => Y.createComment(""), re = (t) => t === null || typeof t != "object" && typeof t != "function", Oe = Array.isArray, $t = (t) => Oe(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ye = `[ 	
\f\r]`, ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Fe = /-->/g, He = />/g, K = RegExp(`>|${ye}(?:([^\\s"'>=/]+)(${ye}*=${ye}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ve = /'/g, Ke = /"/g, tt = /^(?:script|style|textarea|title)$/i, xt = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), l = xt(1), Q = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), We = /* @__PURE__ */ new WeakMap(), W = Y.createTreeWalker(Y, 129);
function st(t, e) {
  if (!Oe(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Be !== void 0 ? Be.createHTML(e) : e;
}
const wt = (t, e) => {
  const s = t.length - 1, n = [];
  let i, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = ie;
  for (let c = 0; c < s; c++) {
    const o = t[c];
    let d, m, _ = -1, k = 0;
    for (; k < o.length && (r.lastIndex = k, m = r.exec(o), m !== null); ) k = r.lastIndex, r === ie ? m[1] === "!--" ? r = Fe : m[1] !== void 0 ? r = He : m[2] !== void 0 ? (tt.test(m[2]) && (i = RegExp("</" + m[2], "g")), r = K) : m[3] !== void 0 && (r = K) : r === K ? m[0] === ">" ? (r = i ?? ie, _ = -1) : m[1] === void 0 ? _ = -2 : (_ = r.lastIndex - m[2].length, d = m[1], r = m[3] === void 0 ? K : m[3] === '"' ? Ke : Ve) : r === Ke || r === Ve ? r = K : r === Fe || r === He ? r = ie : (r = K, i = void 0);
    const x = r === K && t[c + 1].startsWith("/>") ? " " : "";
    a += r === ie ? o + yt : _ >= 0 ? (n.push(d), o.slice(0, _) + Qe + o.slice(_) + H + x) : o + H + (_ === -2 ? c : x);
  }
  return [st(t, a + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class le {
  constructor({ strings: e, _$litType$: s }, n) {
    let i;
    this.parts = [];
    let a = 0, r = 0;
    const c = e.length - 1, o = this.parts, [d, m] = wt(e, s);
    if (this.el = le.createElement(d, n), W.currentNode = this.el.content, s === 2 || s === 3) {
      const _ = this.el.content.firstChild;
      _.replaceWith(..._.childNodes);
    }
    for (; (i = W.nextNode()) !== null && o.length < c; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const _ of i.getAttributeNames()) if (_.endsWith(Qe)) {
          const k = m[r++], x = i.getAttribute(_).split(H), h = /([.?@])?(.*)/.exec(k);
          o.push({ type: 1, index: a, name: h[2], strings: x, ctor: h[1] === "." ? St : h[1] === "?" ? Mt : h[1] === "@" ? Tt : _e }), i.removeAttribute(_);
        } else _.startsWith(H) && (o.push({ type: 6, index: a }), i.removeAttribute(_));
        if (tt.test(i.tagName)) {
          const _ = i.textContent.split(H), k = _.length - 1;
          if (k > 0) {
            i.textContent = be ? be.emptyScript : "";
            for (let x = 0; x < k; x++) i.append(_[x], oe()), W.nextNode(), o.push({ type: 2, index: ++a });
            i.append(_[k], oe());
          }
        }
      } else if (i.nodeType === 8) if (i.data === et) o.push({ type: 2, index: a });
      else {
        let _ = -1;
        for (; (_ = i.data.indexOf(H, _ + 1)) !== -1; ) o.push({ type: 7, index: a }), _ += H.length - 1;
      }
      a++;
    }
  }
  static createElement(e, s) {
    const n = Y.createElement("template");
    return n.innerHTML = e, n;
  }
}
function ee(t, e, s = t, n) {
  var r, c;
  if (e === Q) return e;
  let i = n !== void 0 ? (r = s._$Co) == null ? void 0 : r[n] : s._$Cl;
  const a = re(e) ? void 0 : e._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== a && ((c = i == null ? void 0 : i._$AO) == null || c.call(i, !1), a === void 0 ? i = void 0 : (i = new a(t), i._$AT(t, s, n)), n !== void 0 ? (s._$Co ?? (s._$Co = []))[n] = i : s._$Cl = i), i !== void 0 && (e = ee(t, i._$AS(t, e.values), i, n)), e;
}
class kt {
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
    const { el: { content: s }, parts: n } = this._$AD, i = ((e == null ? void 0 : e.creationScope) ?? Y).importNode(s, !0);
    W.currentNode = i;
    let a = W.nextNode(), r = 0, c = 0, o = n[0];
    for (; o !== void 0; ) {
      if (r === o.index) {
        let d;
        o.type === 2 ? d = new ue(a, a.nextSibling, this, e) : o.type === 1 ? d = new o.ctor(a, o.name, o.strings, this, e) : o.type === 6 && (d = new At(a, this, e)), this._$AV.push(d), o = n[++c];
      }
      r !== (o == null ? void 0 : o.index) && (a = W.nextNode(), r++);
    }
    return W.currentNode = Y, i;
  }
  p(e) {
    let s = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, s), s += n.strings.length - 2) : n._$AI(e[s])), s++;
  }
}
class ue {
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
    e = ee(this, e, s), re(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== Q && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : $t(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && re(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Y.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var a;
    const { values: s, _$litType$: n } = e, i = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = le.createElement(st(n.h, n.h[0]), this.options)), n);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === i) this._$AH.p(s);
    else {
      const r = new kt(i, this), c = r.u(this.options);
      r.p(s), this.T(c), this._$AH = r;
    }
  }
  _$AC(e) {
    let s = We.get(e.strings);
    return s === void 0 && We.set(e.strings, s = new le(e)), s;
  }
  k(e) {
    Oe(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let n, i = 0;
    for (const a of e) i === s.length ? s.push(n = new ue(this.O(oe()), this.O(oe()), this, this.options)) : n = s[i], n._$AI(a), i++;
    i < s.length && (this._$AR(n && n._$AB.nextSibling, i), s.length = i);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var n;
    for ((n = this._$AP) == null ? void 0 : n.call(this, !1, !0, s); e !== this._$AB; ) {
      const i = Ie(e).nextSibling;
      Ie(e).remove(), e = i;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class _e {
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
    let r = !1;
    if (a === void 0) e = ee(this, e, s, 0), r = !re(e) || e !== this._$AH && e !== Q, r && (this._$AH = e);
    else {
      const c = e;
      let o, d;
      for (e = a[0], o = 0; o < a.length - 1; o++) d = ee(this, c[n + o], s, o), d === Q && (d = this._$AH[o]), r || (r = !re(d) || d !== this._$AH[o]), d === u ? e = u : e !== u && (e += (d ?? "") + a[o + 1]), this._$AH[o] = d;
    }
    r && !i && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class St extends _e {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class Mt extends _e {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class Tt extends _e {
  constructor(e, s, n, i, a) {
    super(e, s, n, i, a), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = ee(this, e, s, 0) ?? u) === Q) return;
    const n = this._$AH, i = e === u && n !== u || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, a = e !== u && (n === u || i);
    i && this.element.removeEventListener(this.name, this, n), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class At {
  constructor(e, s, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ee(this, e);
  }
}
const $e = ae.litHtmlPolyfillSupport;
$e == null || $e(le, ue), (ae.litHtmlVersions ?? (ae.litHtmlVersions = [])).push("3.3.3");
const Ot = (t, e, s) => {
  const n = (s == null ? void 0 : s.renderBefore) ?? e;
  let i = n._$litPart$;
  if (i === void 0) {
    const a = (s == null ? void 0 : s.renderBefore) ?? null;
    n._$litPart$ = i = new ue(e.insertBefore(oe(), a), a, void 0, s ?? {});
  }
  return i._$AI(t), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const J = globalThis;
class q extends Z {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ot(s, this.renderRoot, this.renderOptions);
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
    return Q;
  }
}
var Xe;
q._$litElement$ = !0, q.finalized = !0, (Xe = J.litElementHydrateSupport) == null || Xe.call(J, { LitElement: q });
const xe = J.litElementPolyfillSupport;
xe == null || xe({ LitElement: q });
(J.litElementVersions ?? (J.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ce = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ct = { attribute: !0, type: String, converter: fe, reflect: !1, hasChanged: Ae }, Pt = (t = Ct, e, s) => {
  const { kind: n, metadata: i } = s;
  let a = globalThis.litPropertyMetadata.get(i);
  if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), n === "setter" && ((t = Object.create(t)).wrapped = !0), a.set(s.name, t), n === "accessor") {
    const { name: r } = s;
    return { set(c) {
      const o = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(r, o, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, t, c), c;
    } };
  }
  if (n === "setter") {
    const { name: r } = s;
    return function(c) {
      const o = this[r];
      e.call(this, c), this.requestUpdate(r, o, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function B(t) {
  return (e, s) => typeof s == "object" ? Pt(t, e, s) : ((n, i, a) => {
    const r = i.hasOwnProperty(a);
    return i.constructor.createProperty(a, n), r ? Object.getOwnPropertyDescriptor(i, a) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function U(t) {
  return B({ ...t, state: !0, attribute: !1 });
}
var Dt = Object.defineProperty, Et = Object.getOwnPropertyDescriptor, Pe = (t, e, s, n) => {
  for (var i = n > 1 ? void 0 : n ? Et(e, s) : e, a = t.length - 1, r; a >= 0; a--)
    (r = t[a]) && (i = (n ? r(e, s, i) : r(i)) || i);
  return n && i && Dt(e, s, i), i;
};
let de = class extends q {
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
de.styles = Te`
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
Pe([
  B({ attribute: !1 })
], de.prototype, "hass", 2);
Pe([
  B({ attribute: !1 })
], de.prototype, "config", 2);
de = Pe([
  Ce("schedule-studio-card-editor")
], de);
const ke = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], zt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], Nt = [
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
function N(t) {
  if (!t) return null;
  const e = t.trim();
  if (!/^\d{1,2}:\d{2}$/.test(e)) return null;
  const [s, n] = e.split(":"), i = Number(s), a = Number(n);
  return i < 0 || i > 23 || a < 0 || a > 59 ? null : i * 60 + a;
}
function I(t) {
  const e = Math.max(0, Math.min(1439, Math.round(t))), s = String(Math.floor(e / 60)).padStart(2, "0"), n = String(e % 60).padStart(2, "0");
  return `${s}:${n}`;
}
function it(t) {
  return t.fade_type === "fast" || t.fade_duration <= 0 ? 0 : t.fade_duration;
}
function Je(t) {
  return t <= 0 ? { fade_type: "fast", fade_duration: 0 } : { fade_type: "slow", fade_duration: t };
}
function me(t, e) {
  return t <= 0 ? e != null ? `Instant (${e}s)` : "Instant" : t < 1 ? `${Math.round(t * 60)}s` : `${t} min`;
}
function ce(t) {
  const e = Math.max(1500, Math.min(9e3, t));
  if (e <= 6500) {
    const a = (e - 1500) / 5e3, r = Math.round(255 - Math.max(0, a - 0.65) * 40), c = Math.round(120 + Math.min(1, a * 1.35) * 125), o = Math.round(35 + Math.pow(a, 1.35) * 220);
    return `${r}, ${c}, ${o}`;
  }
  const s = (e - 6500) / 2500, n = Math.round(241 - s * 70), i = Math.round(245 - s * 35);
  return `${n}, ${i}, 255`;
}
function nt(t, e) {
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
function Rt(t, e, s) {
  const n = new Map(s.map((a) => [a.entity_id, a])), i = [];
  for (const a of e) {
    const r = n.get(a);
    !r || !(r.has_kelvin_bounds ?? r.supports_color_temp) || (t < r.min_color_temp_kelvin || t > r.max_color_temp_kelvin) && i.push(r);
  }
  return i;
}
function Lt(t, e) {
  const s = N(e.morning) ?? 300, n = N(e.afternoon) ?? 720, i = N(e.evening) ?? 960, a = N(e.night) ?? 1260, r = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const c of t) {
    const o = N(c.resolved_start_time ?? c.time) ?? 0;
    let d = "night";
    o >= s && o < n ? d = "morning" : o >= n && o < i ? d = "afternoon" : o >= i && o < a && (d = "evening"), r[d].items.push(c);
  }
  for (const c of Object.values(r))
    c.items.sort(
      (o, d) => (N(o.resolved_start_time ?? o.time) ?? 0) - (N(d.resolved_start_time ?? d.time) ?? 0)
    );
  return [r.morning, r.afternoon, r.evening, r.night].filter(
    (c) => c.items.length > 0
  );
}
function De(t) {
  const [e, s, n] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, n || 1));
}
function Ut(t) {
  const e = t.getUTCFullYear(), s = String(t.getUTCMonth() + 1).padStart(2, "0"), n = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${s}-${n}`;
}
function te(t) {
  if (!t || t.length < 10) return "";
  const e = De(t);
  return `${e.getUTCDate()} ${Nt[e.getUTCMonth()]}`;
}
function Ee(t, e) {
  const s = De(t);
  return s.setUTCDate(s.getUTCDate() + e), Ut(s);
}
function ze(t) {
  return zt[De(t).getUTCDay()];
}
function at(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const n = Ee(t, s);
    e.set(ze(n), { iso: n, isToday: s === 0 });
  }
  return ke.map((s) => {
    const n = e.get(s.key) ?? { iso: t, isToday: !1 };
    return {
      ...s,
      iso: n.iso,
      isToday: n.isToday,
      shortDate: te(n.iso)
    };
  });
}
function jt(t, e, s) {
  const n = e == null ? void 0 : e[s];
  return n ? { sunrise: n.sunrise, sunset: n.sunset } : { sunrise: t.sunrise, sunset: t.sunset };
}
function we(t, e, s, n, i, a, r, c, o) {
  if (t === "time" || !o)
    return N(c ?? e);
  const d = N(t === "sunrise" ? o.sunrise : o.sunset);
  if (d === null) return N(c ?? e);
  const m = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let _ = Math.max(0, Math.min(1439, d + m));
  const k = n ? N(i) : null, x = a ? N(r) : null;
  return k !== null && x !== null && k > x || (k !== null && _ < k && (_ = k), x !== null && _ > x && (_ = x)), _;
}
function It(t, e, s, n, i) {
  const r = at(s).find((h) => h.key === e), c = (r == null ? void 0 : r.iso) ?? s, o = Ee(c, -1), d = ze(o), m = i == null ? void 0 : i[c], _ = (i == null ? void 0 : i[o]) ?? m, k = /* @__PURE__ */ new Set();
  for (const h of n)
    h.days.includes(e) && (k.add(h.schedule_a_id), k.add(h.schedule_b_id));
  const x = [];
  for (const h of t) {
    if (!h.enabled) continue;
    const P = we(
      h.trigger_type,
      h.time,
      h.sun_offset,
      h.has_earliest,
      h.earliest_time,
      h.has_latest,
      h.latest_time,
      h.resolved_start_time,
      m
    );
    if (P === null) continue;
    const C = h.has_off_time && h.action === "on" ? we(
      h.off_trigger_type,
      h.off_time,
      h.off_sun_offset,
      h.off_has_earliest,
      h.off_earliest_time,
      h.off_has_latest,
      h.off_latest_time,
      h.resolved_off_time,
      m
    ) : null, R = C !== null && C < P, $ = C !== null ? we(
      h.trigger_type,
      h.time,
      h.sun_offset,
      h.has_earliest,
      h.earliest_time,
      h.has_latest,
      h.latest_time,
      h.resolved_start_time,
      _
    ) : null, p = C !== null && $ !== null && C < $, f = h.fade_type === "slow" ? Math.max(0, h.fade_duration) : 0, b = h.is_one_off ? h.one_off_date === c : h.days.includes(e), T = p && (h.is_one_off ? h.one_off_date === o : h.days.includes(d)), O = h.is_one_off ? te(h.one_off_date) : "", L = k.has(h.id), v = h.is_one_off ? null : h.next_override ?? null, F = !!(v && v.mode === "cycle" && v.for_date === c), j = !!(v && (v.mode === "cycle" && v.for_date === o || v.mode === "off_only" && v.for_date === c)), g = !!(v && v.mode === "off_only" && v.for_date === c && C !== null);
    if (T && !j && C !== null && C > 0) {
      const S = C / 1440 * 100, M = f > 0 ? Math.min(S, f / 1440 * 100) : 0;
      x.push({
        key: `${h.id}_tail`,
        schedule: h,
        leftPct: 0,
        widthPct: S,
        fadeInPct: 0,
        fadeOutPct: M,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: L,
        oneOffLabel: O,
        timeRangeLabel: `00:00 → ${I(C)}`
      });
    }
    if (b && !F) {
      const S = P / 1440 * 100;
      let M = C, w = R, A = !1;
      if (g && v) {
        const D = N(v.off_time);
        D !== null && (M = D, w = v.off_date !== c || D < P, A = !0);
      }
      if (M !== null) {
        const D = w ? 1440 : Math.max(P + 15, M), y = Math.max(1.2, (D - P) / 1440 * 100), G = f > 0 ? Math.min(y, f / 1440 * 100) : 0, se = !w && f > 0 ? Math.min(y, f / 1440 * 100) : 0;
        x.push({
          key: `${h.id}_head`,
          schedule: h,
          leftPct: S,
          widthPct: Math.min(100 - S, y),
          fadeInPct: G,
          fadeOutPct: se,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: L,
          oneOffLabel: O,
          isOneTimeOverride: A,
          timeRangeLabel: `${I(P)} → ${I(M)}${w ? " (+1d)" : ""}`
        });
      } else {
        const D = Math.max(20, f), y = Math.min(100 - S, D / 1440 * 100);
        x.push({
          key: `${h.id}_pt`,
          schedule: h,
          leftPct: S,
          widthPct: y,
          fadeInPct: h.action === "on" && f > 0 ? y : 0,
          fadeOutPct: h.action === "off" && f > 0 ? y : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: L,
          oneOffLabel: O,
          timeRangeLabel: `${I(P)}${f > 0 ? ` (${me(f)} fade)` : ""}`
        });
      }
    }
    if (v) {
      const S = v.mode === "cycle" ? N(v.start_time) : null, M = v.off_time ? N(v.off_time) : null;
      if (v.mode === "cycle" && v.start_date === c && S !== null) {
        const w = S / 1440 * 100;
        if (M !== null && v.off_date) {
          const A = v.off_date !== v.start_date || M < S, D = A ? 1440 : Math.max(S + 15, M), y = Math.max(1.2, (D - S) / 1440 * 100), G = f > 0 ? Math.min(y, f / 1440 * 100) : 0, se = !A && f > 0 ? Math.min(y, f / 1440 * 100) : 0;
          x.push({
            key: `${h.id}_ov_head`,
            schedule: h,
            leftPct: w,
            widthPct: Math.min(100 - w, y),
            fadeInPct: G,
            fadeOutPct: se,
            isSpan: !0,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${I(S)} → ${I(M)}${A ? " (+1d)" : ""}`
          });
        } else {
          const A = Math.max(20, f), D = Math.min(100 - w, A / 1440 * 100);
          x.push({
            key: `${h.id}_ov_pt`,
            schedule: h,
            leftPct: w,
            widthPct: D,
            fadeInPct: h.action === "on" && f > 0 ? D : 0,
            fadeOutPct: h.action === "off" && f > 0 ? D : 0,
            isSpan: !1,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${I(S)}${f > 0 ? ` (${me(f)} fade)` : ""}`
          });
        }
      }
      if (M !== null && M > 0 && v.off_date === c && (v.mode === "cycle" && v.off_date !== v.start_date || v.mode === "off_only" && v.off_date !== v.for_date)) {
        const w = M / 1440 * 100, A = f > 0 ? Math.min(w, f / 1440 * 100) : 0;
        x.push({
          key: `${h.id}_ov_tail`,
          schedule: h,
          leftPct: 0,
          widthPct: w,
          fadeInPct: 0,
          fadeOutPct: A,
          isSpan: !0,
          isOvernightTail: !0,
          hasConflict: !1,
          oneOffLabel: "",
          isOneTimeOverride: !0,
          timeRangeLabel: `00:00 → ${I(M)}`
        });
      }
    }
  }
  return x.sort((h, P) => h.leftPct - P.leftPct || h.schedule.name.localeCompare(P.schedule.name)), x;
}
function X(t, e) {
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
    entities: [],
    floors: [],
    areas: [],
    exclude_entities: []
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
  "entities",
  "floors",
  "areas",
  "exclude_entities"
];
function ot(t, e) {
  if (!e) return !0;
  for (const s of Bt)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function Ne(t, e) {
  const s = new Set(t.exclude_entities ?? []), n = new Set(t.floors ?? []), i = new Set(t.areas ?? []), a = [], r = /* @__PURE__ */ new Set();
  for (const c of t.entities ?? [])
    c && !s.has(c) && !r.has(c) && (r.add(c), a.push(c));
  if (n.size > 0 || i.size > 0)
    for (const c of e)
      s.has(c.entity_id) || r.has(c.entity_id) || (c.floor_id && n.has(c.floor_id) || c.area_id && i.has(c.area_id)) && (r.add(c.entity_id), a.push(c.entity_id));
  return a;
}
function rt(t, e) {
  const s = (t.resolved_entities ?? Ne(t, e)).length, n = `${s} device${s === 1 ? "" : "s"}`, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.floor_id && o.floor_name && i.set(o.floor_id, o.floor_name), o.area_id && o.area_name && a.set(o.area_id, o.area_name);
  const r = [
    ...(t.floors ?? []).map((o) => i.get(o) ?? o),
    ...(t.areas ?? []).map((o) => a.get(o) ?? o)
  ];
  return r.length === 0 ? n : `${r.length <= 2 ? r.join(", ") : `${r.slice(0, 2).join(", ")} +${r.length - 2}`} · ${n}`;
}
function lt(t) {
  var n, i;
  const e = [];
  return t.name.trim() || e.push({ field: "name", message: "Enter a schedule name" }), !t.is_one_off && t.days.length === 0 && e.push({ field: "days", message: "Pick at least 1 day" }), t.entities.length > 0 || (((n = t.floors) == null ? void 0 : n.length) ?? 0) > 0 || (((i = t.areas) == null ? void 0 : i.length) ?? 0) > 0 || e.push({ field: "entities", message: "Select at least 1 device, room, or floor" }), e;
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
  "kelvin_max",
  "away_mode"
];
function dt() {
  return {
    enabled: !1,
    randomize_enabled: !0,
    randomize_window_min: 30,
    excluded_schedule_ids: [],
    activity_enabled: !1,
    activity_start_type: "sunset",
    activity_start_time: "19:00",
    activity_end_time: "23:00",
    activity_stay_preset: "normal",
    activity_entities: []
  };
}
function Ht(t, e, s) {
  if (!t) return "";
  const n = [];
  if (t.randomize_enabled && n.push(`±${t.randomize_window_min}m random times`), t.activity_enabled && t.activity_entities.length > 0) {
    const i = t.activity_start_type === "sunset" ? `Sunset${s ? ` (${s})` : ""}` : t.activity_start_time, a = t.activity_entities.length, r = e > 0 ? ` · ${e} active now` : "";
    n.push(
      `Activity ${i} → ${t.activity_end_time} (${a} light${a === 1 ? "" : "s"}${r})`
    );
  }
  return n.length > 0 ? n.join(" · ") : "Enabled (no rules active yet)";
}
function ct(t, e) {
  for (const s of Ft)
    if (JSON.stringify(t[s] ?? null) !== JSON.stringify(e[s] ?? null))
      return !0;
  return !1;
}
function Vt(t) {
  const {
    skip_date: e,
    skip_mode: s,
    next_override: n,
    resolved_start_time: i,
    resolved_off_time: a,
    resolved_entities: r,
    away_jitter_start_min: c,
    away_jitter_off_min: o,
    clamp_warning: d,
    next_run: m,
    next_run_leg: _,
    skip_active: k,
    override_active: x,
    ...h
  } = t;
  return {
    ...h,
    floors: t.floors ?? [],
    areas: t.areas ?? [],
    exclude_entities: t.exclude_entities ?? [],
    name: t.name.trim() || "Untitled Schedule"
  };
}
function he(t, e) {
  const s = N(t);
  if (s === null) return t;
  const n = ((s + e) % 1440 + 1440) % 1440;
  return I(n);
}
function Kt(t, e) {
  const s = t.next_override;
  if (!s) return "";
  const n = (a) => a ? e && a === e ? "Today" : e && a === Ee(e, 1) ? "Tomorrow" : te(a) : "";
  return s.mode === "off_only" ? `Off at ${s.off_time} · ${n(s.off_date)}` : `Moved ${s.off_time ? `${s.start_time} → ${s.off_time}` : s.start_time} · ${n(s.start_date)}`;
}
function Wt(t) {
  const e = t.resolved_start_time ?? t.time, s = t.resolved_off_time ?? t.off_time;
  return t.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : t.has_off_time && t.action === "on" && s ? `Skipping will suppress the next Start (${e}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${e}.`;
}
function Jt(t) {
  return t.domain === "switch" ? "Plug" : t.supports_color_temp ? "CT" : t.supports_color ? "Color" : t.is_dimmable ? "Dim" : "On/Off";
}
function qe(t, e) {
  return e ? t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || (t.area_name ?? "").toLowerCase().includes(e) || (t.floor_name ?? "").toLowerCase().includes(e) : !0;
}
function Ye(t, e, s) {
  return !!(t.floor_id && e.has(t.floor_id) || t.area_id && s.has(t.area_id));
}
function qt(t, e, s) {
  const n = !t.available, i = t.available && t.state === "on", a = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", r = t.has_kelvin_bounds ? `${t.entity_id} · ${t.min_color_temp_kelvin}–${t.max_color_temp_kelvin} K` : t.entity_id, c = e.inherited ? e.excluded ? `${r} — Excluded from dynamic room/floor (tap to re-include)` : `${r} — Auto-included by room/floor (tap to exclude)` : r;
  return l`
    <button
      type="button"
      class="dp-chip ${e.selected ? "selected" : ""} ${e.excluded ? "excluded" : ""} ${n ? "offline" : ""}"
      ?disabled=${e.readonly}
      @click=${() => s(t)}
      title=${c}
    >
      <span
        class="dp-state-dot ${n ? "offline" : i ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${a} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${t.name}</span>
      ${e.excluded ? l`<span class="dp-chip-tag excluded">Excluded</span>` : n ? l`<span class="dp-chip-tag offline">${e.selected ? "Included · Offline" : "Offline · Tap to add"}</span>` : l`
              <span class="dp-chip-tag">${Jt(t)}</span>
              ${e.inherited ? l`<span class="dp-chip-tag auto">Auto</span>` : u}
            `}
    </button>
  `;
}
function Yt(t, e, s, n, i, a = !1) {
  const r = s.trim().toLowerCase(), c = [...e.entities], o = [...e.floors], d = [...e.areas], m = [...e.exclude_entities], _ = new Set(c), k = new Set(o), x = new Set(d), h = new Set(m), P = t.devices.devices, C = new Set(P.map((g) => g.entity_id)), R = c.filter((g) => !C.has(g)), $ = Ne(
    {
      entities: c,
      floors: o,
      areas: d,
      exclude_entities: m
    },
    P
  ).length, p = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  for (const g of P)
    g.floor_id && g.floor_name && p.set(g.floor_id, g.floor_name), g.area_id && g.area_name && f.set(g.area_id, g.area_name);
  const b = (g, S, M) => {
    const w = new Set(g), A = new Set(S), D = new Set(
      P.filter((y) => y.floor_id && w.has(y.floor_id) || y.area_id && A.has(y.area_id)).map((y) => y.entity_id)
    );
    return M.filter((y) => D.has(y));
  }, T = (g) => {
    const S = k.has(g), M = S ? o.filter((y) => y !== g) : [...o, g], w = new Set(
      P.filter((y) => y.floor_id === g).map((y) => y.entity_id)
    ), A = S ? c : c.filter((y) => !w.has(y)), D = S ? b(M, d, m) : m.filter((y) => !w.has(y));
    i.onPatchTargets({
      entities: A,
      floors: M,
      areas: d,
      exclude_entities: D
    });
  }, O = (g) => {
    const S = x.has(g), M = S ? d.filter((y) => y !== g) : [...d, g], w = new Set(
      P.filter((y) => y.area_id === g).map((y) => y.entity_id)
    ), A = S ? c : c.filter((y) => !w.has(y)), D = S ? b(o, M, m) : m.filter((y) => !w.has(y));
    i.onPatchTargets({
      entities: A,
      floors: o,
      areas: M,
      exclude_entities: D
    });
  }, L = (g) => {
    const S = g.map((A) => A.entity_id), w = S.length > 0 && S.every((A) => _.has(A)) ? c.filter((A) => !S.includes(A)) : [...c, ...S.filter((A) => !_.has(A))];
    i.onPatchTargets({
      entities: w,
      floors: o,
      areas: d,
      exclude_entities: m.filter((A) => !S.includes(A))
    });
  }, v = (g) => {
    if (Ye(g, k, x)) {
      const w = h.has(g.entity_id) ? m.filter((A) => A !== g.entity_id) : [...m, g.entity_id];
      i.onPatchTargets({
        entities: c.filter((A) => A !== g.entity_id),
        floors: o,
        areas: d,
        exclude_entities: w
      });
      return;
    }
    const M = _.has(g.entity_id) ? c.filter((w) => w !== g.entity_id) : [...c, g.entity_id];
    i.onPatchTargets({
      entities: M,
      floors: o,
      areas: d,
      exclude_entities: m.filter((w) => w !== g.entity_id)
    });
  }, F = c.length > 0 || o.length > 0 || d.length > 0, j = (g, S) => {
    const M = g.devices.filter((D) => qe(D, r));
    if (M.length === 0) return u;
    const w = !!(g.id && x.has(g.id)), A = g.id === null && M.every((D) => _.has(D.entity_id));
    return l`
      <div class="dp-area">
        <div class="dp-area-hdr">
          <span>${g.name}</span>
          ${n ? u : g.id !== null ? S && !w ? l`<span class="dp-chip-tag auto">Via Floor</span>` : l`
                    <button
                      type="button"
                      class="ss-btn ${w ? "tonal" : ""} sm"
                      title="Dynamically include all lights & plugs in ${g.name} (new devices auto-join)"
                      @click=${() => O(g.id)}
                    >
                      <ha-icon icon=${w ? "mdi:check-circle-outline" : "mdi:auto-fix"}></ha-icon>
                      <span>Entire Room</span>
                    </button>
                  ` : M.length > 1 ? l`
                    <button
                      type="button"
                      class="ss-btn sm"
                      @click=${() => L(M)}
                    >
                      ${A ? "Clear" : "All"}
                    </button>
                  ` : u}
        </div>
        <div class="dp-grid">
          ${M.map((D) => {
      const y = Ye(D, k, x), G = y && h.has(D.entity_id), se = y && !G || !y && _.has(D.entity_id);
      return qt(
        D,
        { selected: se, inherited: y, excluded: G, readonly: n },
        v
      );
    })}
        </div>
      </div>
    `;
  };
  return l`
    <div id="ss-devices-card" class="ed-card ${a ? "invalid" : ""}">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${$})</span>
        </div>
        ${!n && F ? l`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => i.onPatchTargets({
    entities: [],
    floors: [],
    areas: [],
    exclude_entities: []
  })}
              >
                Clear All
              </button>
            ` : u}
      </div>

      ${o.length > 0 || d.length > 0 ? l`
            <div class="dp-dynamic-bar">
              <span class="sc-meta" style="font-weight:600;">Dynamic:</span>
              ${o.map(
    (g) => l`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${n}
                    title="Click to remove dynamic floor"
                    @click=${() => T(g)}
                  >
                    <ha-icon icon="mdi:floor-plan"></ha-icon>
                    <span>${p.get(g) ?? g}</span>
                    ${n ? u : l`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${d.map(
    (g) => l`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${n}
                    title="Click to remove dynamic room"
                    @click=${() => O(g)}
                  >
                    <ha-icon icon="mdi:home-outline"></ha-icon>
                    <span>${f.get(g) ?? g}</span>
                    ${n ? u : l`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${m.length > 0 ? l`
                    <span class="dp-chip-tag excluded">
                      ${m.length} excluded
                    </span>
                  ` : u}
            </div>
          ` : u}

      <input
        class="ed-input"
        type="search"
        placeholder="Search lights, plugs, rooms…"
        .value=${s}
        @input=${(g) => i.onSearch(g.target.value)}
      />

      ${R.length > 0 ? l`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${R.map(
    (g) => l`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${n}
                      @click=${() => i.onPatchTargets({
      entities: c.filter((S) => S !== g),
      floors: o,
      areas: d,
      exclude_entities: m
    })}
                      title="Click to remove from schedule"
                    >
                      <ha-icon icon="mdi:help-circle-outline" style="--mdc-icon-size:16px;"></ha-icon>
                      <span>${g}</span>
                      <span class="dp-chip-tag offline">Included · Hidden/Missing</span>
                    </button>
                  `
  )}
              </div>
            </div>
          ` : u}

      ${P.length === 0 ? l`<div class="ss-empty">No lights or smart plugs discovered.</div>` : t.devices.grouping === "floor" ? t.devices.groups.map((g) => {
    if (g.areas.flatMap((w) => w.devices).filter((w) => qe(w, r)).length === 0) return u;
    const M = !!(g.id && k.has(g.id));
    return l`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${g.name}</span>
                    ${!n && g.id !== null ? l`
                          <button
                            type="button"
                            class="ss-btn ${M ? "tonal" : ""} sm"
                            title="Dynamically include all lights & plugs on ${g.name} (new devices auto-join)"
                            @click=${() => T(g.id)}
                          >
                            <ha-icon icon=${M ? "mdi:check-circle-outline" : "mdi:floor-plan"}></ha-icon>
                            <span>Entire Floor</span>
                          </button>
                        ` : u}
                  </div>
                  ${g.areas.map((w) => j(w, M))}
                </div>
              `;
  }) : t.devices.groups.map((g) => j(g, !1))}
    </div>
  `;
}
const Gt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Xt(t, e) {
  const s = t.is_one_off ? t.one_off_date ? `One-Off (${te(t.one_off_date)})` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days selected" : `${t.days.length} days/wk`, n = (c, o, d) => c === "time" ? o || "--:--" : `${c === "sunrise" ? "Sunrise" : "Sunset"}${d === 0 ? "" : d > 0 ? `+${d}m` : `${d}m`}`, i = n(t.trigger_type, t.time, t.sun_offset), a = t.action === "on" && t.has_off_time ? `${i} → ${n(t.off_trigger_type, t.off_time, t.off_sun_offset)}` : i, r = rt(t, e.devices.devices);
  return `${s} · ${a} · ${r}`;
}
function Ge(t, e) {
  const s = t.prefix === "off", n = t.allowSun || t.triggerType !== "time", i = (o, d, m) => e({ [s ? d : o]: m }), a = t.hasEarliest ? N(t.earliestTime) : null, r = t.hasLatest ? N(t.latestTime) : null, c = a !== null && r !== null && a > r;
  return l`
    ${n ? l`
          <div class="ss-seg equal">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([o, d, m]) => l`
                <button
                  type="button"
                  class="ss-seg-btn ${t.triggerType === o ? "active amber" : ""}"
                  ?disabled=${t.readonly}
                  @click=${() => i("trigger_type", "off_trigger_type", o)}
                >
                  <ha-icon icon=${m}></ha-icon>
                  <span>${d}</span>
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
              @change=${(o) => i("time", "off_time", o.target.value)}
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
              @input=${(o) => i("sun_offset", "off_sun_offset", Number(o.target.value))}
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
                  @change=${(o) => {
    const d = o.target.checked;
    t.prefix === "start" ? e({
      has_earliest: d,
      ...d ? { earliest_time: t.earliestTime || "16:00" } : {}
    }) : e({
      off_has_earliest: d,
      ...d ? { off_earliest_time: t.earliestTime || "16:00" } : {}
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
                      @change=${(o) => i(
    "earliest_time",
    "off_earliest_time",
    o.target.value || "16:00"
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
                  @change=${(o) => {
    const d = o.target.checked;
    t.prefix === "start" ? e({
      has_latest: d,
      ...d ? { latest_time: t.latestTime || "20:30" } : {}
    }) : e({
      off_has_latest: d,
      ...d ? { off_latest_time: t.latestTime || "20:30" } : {}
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
                      @change=${(o) => i(
    "latest_time",
    "off_latest_time",
    o.target.value || "20:30"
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
function Zt(t, e, s, n, i, a = {}) {
  const r = !t.permissions.can_edit, c = !!a.busy, o = !!a.showValidation, d = ot(e, s), m = !!(s && e.id), _ = lt(e), k = new Set(o ? _.map((b) => b.field) : []), x = Ne(e, t.devices.devices), h = new Set(x), P = t.devices.devices.filter((b) => h.has(b.entity_id)), C = P.length > 0 && P.every((b) => b.domain === "switch" || !b.is_dimmable), R = e.action === "off" ? "129, 140, 248" : ce(e.color_temp || 3e3), $ = it(e), p = me($, t.settings.default_transition), f = (b) => {
    const T = ke.map((O) => O.key).filter(
      (O) => O === b ? !e.days.includes(b) : e.days.includes(O)
    );
    i.onPatchDraft({ days: T });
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
                ?disabled=${r}
                @change=${(b) => i.onPatchDraft({ enabled: b.target.checked })}
              />
            </label>
          </div>

          <div class="ed-field">
            <label for="ss-name">Schedule Name</label>
            <input
              id="ss-name"
              class="ed-input ${k.has("name") ? "invalid" : ""}"
              type="text"
              placeholder="e.g. Evening On — Living Room"
              .value=${e.name}
              ?disabled=${r}
              aria-invalid=${k.has("name")}
              @input=${(b) => i.onPatchDraft({ name: b.target.value })}
            />
          </div>

          <div class="ss-seg equal">
            <button
              type="button"
              class="ss-seg-btn ${e.action === "on" ? "active green" : ""}"
              ?disabled=${r}
              @click=${() => i.onPatchDraft({ action: "on" })}
            >
              <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
              <span>Turn On</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${e.action === "off" ? "active amber" : ""}"
              ?disabled=${r}
              @click=${() => i.onPatchDraft({ action: "off", has_off_time: !1 })}
            >
              <ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>
              <span>Turn Off</span>
            </button>
          </div>

          ${m && !r ? l`
                <div class="ss-chip-row ed-divider">
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    ?disabled=${d || c}
                    title=${d ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => i.onPreview(e.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${e.has_off_time && e.action === "on" ? l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${d || c}
                          title=${d ? "Save changes to preview" : "Run Auto-Off leg now"}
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
                ${d ? l`<div class="sc-meta">Save changes before previewing.</div>` : u}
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
              ?disabled=${r}
              @click=${() => i.onPatchDraft({ is_one_off: !1 })}
            >
              <ha-icon icon="mdi:repeat"></ha-icon>
              <span>Recurring</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${e.is_one_off ? "active amber" : ""}"
              ?disabled=${r}
              @click=${() => i.onPatchDraft({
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
                    @change=${(b) => i.onPatchDraft({
    one_off_date: b.target.value || t.sun_times.date
  })}
                  />
                </div>
              ` : l`
                <div id="ss-days-field" class="ed-field">
                  <label>
                    Days
                    ${k.has("days") ? l`<span style="color:rgb(var(--ss-red-rgb));font-weight:600;"> · Pick at least 1</span>` : u}
                  </label>
                  <div class="ed-days">
                    ${ke.map(
    (b) => l`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(b.key) ? "active" : ""}"
                          ?disabled=${r}
                          aria-label=${b.label}
                          @click=${() => f(b.key)}
                        >
                          ${b.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${Ge(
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
    i.onPatchDraft
  )}

          ${e.action === "on" ? l`
                <div class="ed-divider">
                  <label class="st-toggle-row">
                    <span class="ed-row-label" style="font-weight:600; color:var(--primary-text-color);">
                      Paired Auto-Off
                    </span>
                    <input
                      type="checkbox"
                      class="ss-switch"
                      .checked=${e.has_off_time}
                      ?disabled=${r}
                      @change=${(b) => i.onPatchDraft({
    has_off_time: b.target.checked,
    off_time: e.off_time || "22:30"
  })}
                    />
                  </label>
                  ${e.has_off_time ? l`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${Ge(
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

          ${C ? l`
                <div class="ed-onoff-note">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <span>
                    Selected devices are on/off only — fade, brightness, and colour temperature won't apply.
                  </span>
                </div>
              ` : u}

          ${(() => {
    const b = $ <= 0 ? 0 : Math.max(1, Math.round($)), T = Math.min(100, Math.max(0, b / 60 * 100));
    return l`
              <div class="ed-field ${C ? "ed-dimmed" : ""}">
                <div class="ed-inline">
                  <label>Fade</label>
                  <strong class="ss-tabular">${p}</strong>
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
      ([O, L]) => l`
                      <button
                        type="button"
                        class="ss-seg-btn ${$ === O ? O === 0 ? "active" : "active amber" : ""}"
                        ?disabled=${r}
                        @click=${() => i.onPatchDraft(Je(O))}
                      >
                        <span>${L}</span>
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
                  .value=${String(b)}
                  style="background:linear-gradient(90deg, rgb(var(--ss-primary-rgb)) ${T}%, var(--ss-track) ${T}%);"
                  ?disabled=${r}
                  @input=${(O) => i.onPatchDraft(Je(Number(O.target.value)))}
                />
              </div>
            `;
  })()}

          ${e.action === "on" ? l`
                <div class="ed-field ${C ? "ed-dimmed" : ""}">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong class="ss-tabular">${e.brightness}%</strong>
                  </div>
                  <div
                    class="ss-glow-slider ${r ? "disabled" : ""}"
                    style="--glow-rgb: ${R};"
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
                      ?disabled=${r}
                      @input=${(b) => i.onPatchDraft({ brightness: Number(b.target.value) })}
                    />
                  </div>
                </div>

                ${(() => {
    const b = nt(
      t.settings,
      t.devices.kelvin_range
    ), T = Math.min(b.min, e.color_temp), O = Math.max(b.max, e.color_temp), L = Rt(
      e.color_temp,
      x,
      t.devices.devices
    );
    return l`
                    <div class="ed-field ${C ? "ed-dimmed" : ""}">
                      <div class="ed-inline">
                        <label>
                          Colour Temperature
                          <span class="sc-meta">
                            (${b.min}–${b.max} K · ${b.isOverride ? "Override" : "Auto"})
                          </span>
                        </label>
                        <strong class="ss-tabular">
                          <span
                            class="ss-k-dot"
                            style="background:rgb(${R});box-shadow:0 0 8px rgba(${R}, 0.6);"
                          ></span
                          >${e.color_temp} K
                        </strong>
                      </div>
                      <div class="ss-seg equal">
                        ${Gt.map((v) => {
      const F = t.settings.presets[v.key], j = e.color_preset === v.key && e.color_temp === F;
      return l`
                            <button
                              type="button"
                              class="ss-seg-btn ${j ? "active amber" : ""}"
                              ?disabled=${r}
                              @click=${() => i.onPatchDraft({ color_preset: v.key, color_temp: F })}
                            >
                              <span>${v.label}</span>
                            </button>
                          `;
    })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(T)}
                        max=${String(O)}
                        step="50"
                        .value=${String(e.color_temp)}
                        ?disabled=${r}
                        @input=${(v) => i.onPatchDraft({
      color_preset: "custom",
      color_temp: Number(v.target.value)
    })}
                      />
                      ${L.length > 0 ? l`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${L.map(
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
                    ?disabled=${r}
                    @change=${(b) => i.onPatchDraft({ include_already_on: b.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Live Lighting Preview + Floor/Area Device Picker -->
      <div class="ed-col">
        <div class="ed-preview-card" style="--glow-rgb: ${R};">
          <div
            class="ed-preview-orb ${e.action === "off" ? "off" : ""}"
            style=${e.action === "on" ? `opacity:${(0.28 + e.brightness / 100 * 0.72).toFixed(2)}; box-shadow:0 0 ${Math.round(e.brightness * 0.34)}px rgba(${R}, ${(0.25 + e.brightness / 100 * 0.5).toFixed(2)});` : ""}
          >
            <ha-icon
              icon=${e.action === "off" ? "mdi:lightbulb-off-outline" : "mdi:lightbulb-on"}
            ></ha-icon>
          </div>
          <div class="ed-preview-body">
            <div class="ed-preview-kicker">Live Schedule Preview</div>
            <div class="ed-preview-spec">
              ${e.action === "off" ? C ? "Turn Off · On/Off only" : `Turn Off · ${p}` : C ? "Turn On · On/Off only" : `${e.brightness}% · ${e.color_temp} K · ${p}`}
            </div>
            <div class="ed-preview-sub">${Xt(e, t)}</div>
          </div>
        </div>

        ${Yt(
    t,
    {
      entities: e.entities,
      floors: e.floors ?? [],
      areas: e.areas ?? [],
      exclude_entities: e.exclude_entities ?? []
    },
    n,
    r,
    {
      onSearch: i.onDeviceSearch,
      onPatchTargets: (b) => i.onPatchDraft(b)
    },
    k.has("entities")
  )}
      </div>
    </div>

    <div class="ed-actions">
      ${o && _.length > 0 ? l`
            <span class="ed-validation-msg" role="alert">
              <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
              <span>${_.map((b) => b.message).join(" · ")}</span>
            </span>
          ` : l`
            <span class="sc-meta">
              ${d ? "Unsaved changes" : m ? e.name || "Editing schedule" : "New schedule"}
            </span>
          `}
      <div class="ed-actions-btns">
        <button type="button" class="ss-btn" ?disabled=${c} @click=${i.onCancel}>Cancel</button>
        ${r ? u : l`
              <button type="button" class="ss-btn primary" ?disabled=${c} @click=${i.onSave}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>
                  ${c ? "Saving…" : m ? "Save Changes" : "Create Schedule"}
                </span>
              </button>
            `}
      </div>
    </div>
  `;
}
function Qt(t) {
  const e = t.resolved_start_time ?? t.time;
  let s = e;
  if (t.trigger_type === "sunrise" || t.trigger_type === "sunset") {
    const n = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", i = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${n}${i} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function es(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${te(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function ts(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), n = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${n}`;
}
function ss(t, e, s) {
  var c;
  const n = Lt(t.schedules, t.settings.buckets), i = t.schedules.filter((o) => o.enabled).length, a = new Set(
    t.active_fades.map((o) => o.schedule_id).filter((o) => !!o)
  ), r = ((c = t.next_run) == null ? void 0 : c.schedule_id) ?? null;
  return l`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${i} active · ${t.schedules.length} total
        ${t.next_run ? l` · Next: <strong>${t.next_run.schedule_name}</strong>` : u}
      </div>
      ${t.permissions.can_edit ? l`
            <button class="ss-btn primary" @click=${s.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          ` : u}
    </div>

    ${n.length === 0 ? l`
          <div class="ss-empty">
            No schedules yet.
            ${t.permissions.can_edit ? l`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : u}
          </div>
        ` : n.map(
    (o) => l`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr ${o.key}">
                <ha-icon icon=${o.icon}></ha-icon>
                <span>${o.label}</span>
              </div>
              <div class="sc-list">
                ${o.items.map((d) => {
      var p;
      const m = d.action === "off" ? "129, 140, 248" : ce(d.color_temp || 3e3), _ = d.enabled ? `--row-rgb: ${m};` : "", k = d.action === "off" ? "mdi:lightbulb-off-outline" : d.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", x = d.enabled && !d.is_one_off, h = d.enabled && a.has(d.id), P = d.enabled && r === d.id, C = it(d), R = C <= 0 ? "Instant" : `${me(C, t.settings.default_transition)} fade`, $ = d.action === "off" ? "Turn Off" : `${d.brightness}% · ${d.color_temp}K`;
      return l`
                    <div class="sc-row ${d.enabled ? "enabled" : "disabled"}" style=${_}>
                      <button class="sc-row-body" @click=${() => s.onEditSchedule(d)}>
                        <span class="sc-icon-badge" aria-hidden="true">
                          <ha-icon icon=${k}></ha-icon>
                        </span>

                        <div class="sc-row-text">
                          <div class="sc-row-title-line">
                            <span class="sc-row-name">${d.name}</span>
                            ${h ? l`<span class="sc-pill"><span class="sc-live-dot"></span>Fading</span>` : P ? l`<span class="sc-pill green">Next up</span>` : u}
                          </div>
                          <div class="sc-row-sub">
                            <span class="sc-row-time">${Qt(d)}</span>
                            <span>· ${es(d)}</span>
                            <span>· ${rt(d, t.devices.devices)}</span>
                            ${d.skip_active ? l`<span class="sc-pill amber">Skipped ${te(d.skip_date)}</span>` : u}
                            ${d.override_active && d.next_override ? l`<span class="sc-pill">${Kt(d, t.sun_times.date)}</span>` : u}
                            ${!d.skip_active && !d.override_active && ((p = t.settings.away_mode) != null && p.enabled) && d.away_jitter_start_min ? l`<span class="sc-pill indigo">
                                  Away ${d.away_jitter_start_min > 0 ? `+${d.away_jitter_start_min}` : d.away_jitter_start_min}m
                                </span>` : u}
                            ${d.clamp_warning ? l`<span class="sc-pill amber">Clamp warning</span>` : u}
                          </div>
                        </div>

                        <div class="sc-specs" aria-hidden="true">
                          <span class="sc-spec-pill">${$}</span>
                          <span class="sc-spec-pill muted">${R}</span>
                        </div>
                      </button>

                      <div class="sc-row-controls">
                        ${x ? l`
                              <button
                                class="sc-skip-btn ${d.skip_active ? "active" : d.override_active ? "override-active" : ""}"
                                title=${d.skip_active ? "Clear skip" : d.override_active ? "Revert one-time move" : "Skip or move next run"}
                                aria-label=${d.skip_active ? `Clear skip for ${d.name}` : d.override_active ? `Revert one-time override for ${d.name}` : `Skip or move next run of ${d.name}`}
                                @click=${(f) => {
        f.stopPropagation(), d.skip_active ? s.onClearSkip(d) : d.override_active ? s.onClearOverride(d) : s.onRequestSkip(d);
      }}
                              >
                                <ha-icon
                                  icon=${d.skip_active ? "mdi:calendar-check" : d.override_active ? "mdi:clock-check-outline" : "mdi:clock-edit-outline"}
                                ></ha-icon>
                                ${d.skip_active || d.override_active ? l`<span>Undo</span>` : u}
                              </button>
                            ` : u}

                        <input
                          type="checkbox"
                          class="ss-switch"
                          .checked=${d.enabled}
                          title=${d.enabled ? "Disable schedule" : "Enable schedule"}
                          aria-label=${`${d.enabled ? "Disable" : "Enable"} ${d.name}`}
                          @click=${(f) => f.stopPropagation()}
                          @change=${() => s.onToggleEnabled(d)}
                        />
                      </div>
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
                          ${o.overridden ? l`<span class="sc-pill">One-time</span>` : u}
                          ${o.away_sim ? l`<span class="sc-pill indigo">Away Sim</span>` : u}
                          ${o.away_jitter_min ? l`<span class="sc-pill indigo">
                                Away ${o.away_jitter_min > 0 ? `+${o.away_jitter_min}` : o.away_jitter_min}m
                              </span>` : u}
                        </div>
                        <span class="sc-meta">${ts(o.timestamp)}</span>
                      </div>
                    `
  )}
            </div>
          ` : u}
    </div>
  `;
}
const is = [
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" }
], ns = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
], as = [15, 30, 45, 60], os = [
  { key: "short", label: "15–30m" },
  { key: "normal", label: "20–45m" },
  { key: "long", label: "30–60m" }
];
function rs(t) {
  return t.color_temp_kelvin ? ` · ${t.color_temp_kelvin} K` : t.white ? " · White" : t.rgbww_color || t.rgbw_color || t.rgb_color || t.xy_color || t.hs_color ? " · Color" : "";
}
function ls(t, e, s, n = {}) {
  var $;
  const i = !t.permissions.can_admin_actions, a = !!n.busy, r = ct(e, t.settings), c = Object.entries(t.rescue_lamps), o = e.away_mode ?? dt(), d = !!(($ = t.settings.away_mode) != null && $.enabled), m = new Set(t.away_sim_active_entities ?? []), _ = new Set(o.excluded_schedule_ids), k = new Set(o.activity_entities), x = new Set(t.devices.devices.map((p) => p.entity_id)), h = o.activity_entities.filter((p) => !x.has(p)), P = (p) => {
    const f = _.has(p) ? o.excluded_schedule_ids.filter((b) => b !== p) : [...o.excluded_schedule_ids, p];
    s.onPatchAwayMode({ excluded_schedule_ids: f });
  }, C = (p) => {
    const f = k.has(p) ? o.activity_entities.filter((b) => b !== p) : [...o.activity_entities, p];
    s.onPatchAwayMode({ activity_entities: f });
  }, R = (p) => {
    var T;
    const f = p.target, b = (T = f.files) == null ? void 0 : T[0];
    f.value = "", b && b.text().then((O) => {
      const L = JSON.parse(O);
      if (!L || typeof L != "object" || !Array.isArray(L.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(L);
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

      <!-- Away Mode -->
      <div class="ed-card" id="ss-away-mode-card">
        <div class="ed-inline">
          <div class="ed-card-title">
            <ha-icon icon="mdi:shield-home-outline"></ha-icon>
            <span>Away Mode</span>
            ${d ? l`<span class="sc-pill indigo">Active</span>` : u}
          </div>
          <input
            type="checkbox"
            class="ss-switch"
            aria-label="Enable Away Mode"
            .checked=${i ? d : o.enabled}
            ?disabled=${a}
            @change=${(p) => {
    const f = p.target.checked;
    i ? s.onToggleAwayMode(f) : s.onPatchAwayMode({ enabled: f });
  }}
          />
        </div>
        <div class="sc-meta">
          Randomise daily schedule times and simulate natural room activity while away. Also
          controllable via <code>switch.schedule_studio_away_mode</code>.
        </div>

        <label class="st-toggle-row">
          <span class="ed-row-label">Randomise schedule times</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${o.randomize_enabled}
            ?disabled=${i}
            @change=${(p) => s.onPatchAwayMode({ randomize_enabled: p.target.checked })}
          />
        </label>

        ${o.randomize_enabled ? l`
              <div class="ed-field">
                <label>Daily Random Window (each schedule gets its own offset)</label>
                <div class="ss-seg equal">
                  ${as.map(
    (p) => l`
                      <button
                        type="button"
                        class="ss-seg-btn ${o.randomize_window_min === p ? "active" : ""}"
                        ?disabled=${i}
                        @click=${() => s.onPatchAwayMode({ randomize_window_min: p })}
                      >
                        ±${p}m
                      </button>
                    `
  )}
                </div>
              </div>

              ${t.schedules.length > 0 ? l`
                    <div class="ed-field">
                      <label>Keep Exact (exclude from randomising)</label>
                      <div class="dp-grid">
                        ${t.schedules.map((p) => {
    const f = _.has(p.id);
    return l`
                            <button
                              type="button"
                              class="dp-chip ${f ? "selected" : ""}"
                              ?disabled=${i}
                              @click=${() => P(p.id)}
                            >
                              <span>${p.name}</span>
                              ${f ? l`<span class="dp-chip-tag">Exact</span>` : u}
                            </button>
                          `;
  })}
                      </div>
                    </div>
                  ` : u}
            ` : u}

        <label class="st-toggle-row">
          <span class="ed-row-label">Simulate room activity</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${o.activity_enabled}
            ?disabled=${i}
            @change=${(p) => s.onPatchAwayMode({ activity_enabled: p.target.checked })}
          />
        </label>

        ${o.activity_enabled ? l`
              <div class="ed-two-col">
                <div class="ed-field">
                  <label>Window Starts</label>
                  <div class="ss-seg equal">
                    <button
                      type="button"
                      class="ss-seg-btn ${o.activity_start_type === "sunset" ? "active" : ""}"
                      ?disabled=${i}
                      @click=${() => s.onPatchAwayMode({ activity_start_type: "sunset" })}
                    >
                      Sunset (${t.sun_times.sunset})
                    </button>
                    <button
                      type="button"
                      class="ss-seg-btn ${o.activity_start_type === "time" ? "active" : ""}"
                      ?disabled=${i}
                      @click=${() => s.onPatchAwayMode({ activity_start_type: "time" })}
                    >
                      Fixed Time
                    </button>
                  </div>
                  ${o.activity_start_type === "time" ? l`
                        <input
                          class="ed-input"
                          type="time"
                          .value=${o.activity_start_time}
                          ?disabled=${i}
                          @change=${(p) => s.onPatchAwayMode({
    activity_start_time: p.target.value
  })}
                        />
                      ` : u}
                </div>
                <div class="ed-field">
                  <label>Window Ends</label>
                  <input
                    class="ed-input"
                    type="time"
                    .value=${o.activity_end_time}
                    ?disabled=${i}
                    @change=${(p) => s.onPatchAwayMode({
    activity_end_time: p.target.value
  })}
                  />
                  <span class="sc-meta">Overnight end times (e.g. 00:30) supported.</span>
                </div>
              </div>

              <div class="ed-field">
                <label>Stay Duration (natural room visits)</label>
                <div class="ss-seg equal">
                  ${os.map(
    (p) => l`
                      <button
                        type="button"
                        class="ss-seg-btn ${o.activity_stay_preset === p.key ? "active" : ""}"
                        ?disabled=${i}
                        @click=${() => s.onPatchAwayMode({ activity_stay_preset: p.key })}
                      >
                        ${p.label}
                      </button>
                    `
  )}
                </div>
              </div>

              <div class="ed-field">
                <label>Lights to Simulate (${o.activity_entities.length} selected)</label>
                ${t.devices.devices.length === 0 && h.length === 0 ? l`<div class="sc-meta">No lights discovered yet.</div>` : l`
                      <div class="dp-grid">
                        ${t.devices.devices.map((p) => {
    const f = k.has(p.entity_id), b = m.has(p.entity_id);
    return l`
                            <button
                              type="button"
                              class="dp-chip ${f ? "selected" : ""} ${p.available ? "" : "offline"}"
                              ?disabled=${i}
                              @click=${() => C(p.entity_id)}
                            >
                              <span>${p.name}</span>
                              ${b ? l`<span class="dp-chip-tag">Active</span>` : p.available ? u : l`<span class="dp-chip-tag">Offline</span>`}
                            </button>
                          `;
  })}
                        ${h.map(
    (p) => l`
                            <button
                              type="button"
                              class="dp-chip selected offline"
                              ?disabled=${i}
                              @click=${() => C(p)}
                            >
                              <span>${p}</span>
                              <span class="dp-chip-tag">Missing</span>
                            </button>
                          `
  )}
                      </div>
                    `}
                <span class="sc-meta">
                  Lights pause simulation if a real schedule fires on them and always restore to
                  their true state when the window ends or Away Mode turns off.
                </span>
              </div>
            ` : u}
      </div>

      <!-- Time-of-Day Buckets -->
      <div class="ed-card">
        <div class="ed-card-title">
          <ha-icon icon="mdi:weather-sunset"></ha-icon>
          <span>Time-of-Day Buckets</span>
        </div>
        <div class="ed-two-col">
          ${is.map(
    (p) => l`
              <div class="ed-field">
                <label>${p.label}</label>
                <input
                  class="ed-input"
                  type="time"
                  .value=${e.buckets[p.key]}
                  ?disabled=${i}
                  @change=${(f) => s.onPatchBucket(p.key, f.target.value)}
                />
              </div>
            `
  )}
        </div>
      </div>

      <!-- 4 Rainbow Kelvin Preset Sliders & Dynamic Range -->
      ${(() => {
    const p = t.devices.kelvin_range, f = nt(e, p), b = !!e.kelvin_range_override, T = (p == null ? void 0 : p.full_min) ?? 2e3, O = (p == null ? void 0 : p.full_max) ?? 6500, L = (p == null ? void 0 : p.workable_min) ?? 2e3, v = (p == null ? void 0 : p.workable_max) ?? 6500, F = T < L || O > v;
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>Colour Temperature Range &amp; Presets</span>
            </div>

            <div class="sc-meta">
              ${p != null && p.detected ? p.has_disjoint_ranges ? l`Detected across ${p.light_count} light${p.light_count === 1 ? "" : "s"}:
                      installed lights have non-overlapping Kelvin bounds, so the full
                      <strong>${T}–${O} K</strong> span is shown and each bulb clamps
                      safely to its own limits.` : l`Detected across ${p.light_count} light${p.light_count === 1 ? "" : "s"}:
                      workable range <strong>${L}–${v} K</strong> (supported
                      natively by all)${F ? l` · full hardware span <strong>${T}–${O} K</strong>` : u}.` : l`No tunable-white lights detected yet — using default
                    <strong>2000–6500 K</strong>.`}
            </div>

            <label class="st-toggle-row">
              <span class="ed-row-label">Override Kelvin range</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${b}
                ?disabled=${i}
                @change=${(j) => {
      const g = j.target.checked;
      s.onPatchSettings({
        kelvin_range_override: g,
        ...g ? {
          kelvin_min: e.kelvin_min ?? T,
          kelvin_max: e.kelvin_max ?? O
        } : {}
      });
    }}
              />
            </label>

            ${b ? l`
                  <div class="ed-two-col">
                    <div class="ed-field">
                      <label>Min Kelvin (K)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1000"
                        max="9900"
                        step="1"
                        .value=${String(e.kelvin_min ?? T)}
                        ?disabled=${i}
                        @change=${(j) => s.onPatchSettings({
      kelvin_min: Number(j.target.value)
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
                        .value=${String(e.kelvin_max ?? O)}
                        ?disabled=${i}
                        @change=${(j) => s.onPatchSettings({
      kelvin_max: Number(j.target.value)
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

            ${ns.map((j) => {
      const g = e.presets[j.key], S = Math.min(f.min, g), M = Math.max(f.max, g);
      return l`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>${j.label}</label>
                    <strong class="ss-tabular">
                      <span
                        class="ss-k-dot"
                        style="background:rgb(${ce(g)});box-shadow:0 0 8px rgba(${ce(g)}, 0.55);"
                      ></span
                      >${g} K
                    </strong>
                  </div>
                  <input
                    class="ss-kelvin-slider"
                    type="range"
                    min=${String(S)}
                    max=${String(M)}
                    step="50"
                    .value=${String(g)}
                    ?disabled=${i}
                    @input=${(w) => s.onPatchPreset(j.key, Number(w.target.value))}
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
              @change=${(p) => s.onPatchSettings({
    default_transition: Number(p.target.value)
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
              @change=${(p) => s.onPatchSettings({
    fade_step_seconds: Number(p.target.value)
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
              @change=${(p) => s.onPatchSettings({
    fade_override_tolerance_pct: Number(p.target.value)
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
              @change=${(p) => s.onPatchSettings({
    rescue_off_dwell_seconds: Number(p.target.value)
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
            @change=${(p) => s.onPatchSettings({ enable_sun_triggers: p.target.checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Include all switches (not only outlet smart plugs)</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.include_all_switches}
            ?disabled=${i}
            @change=${(p) => s.onPatchSettings({ include_all_switches: p.target.checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.fade_rescue_enabled}
            ?disabled=${i}
            @change=${(p) => s.onPatchSettings({ fade_rescue_enabled: p.target.checked })}
          />
        </label>
      </div>

      <!-- Hidden Devices Opt-Out -->
      ${(() => {
    const p = new Set(t.devices.hidden_devices.map((T) => T.entity_id)), f = t.settings.hidden_entities.filter(
      (T) => !p.has(T)
    ), b = t.devices.hidden_devices.length + f.length;
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:eye-off-outline"></ha-icon>
              <span>Hidden Devices (${b})</span>
            </div>

            ${!i && t.devices.devices.length > 0 ? l`
                  <div class="ed-field">
                    <label>Hide a device from the Device Picker</label>
                    <select
                      class="ed-select"
                      @change=${(T) => {
      const O = T.target;
      O.value && (s.onHideEntity(O.value), O.value = "");
    }}
                    >
                      <option value="">Select a device to hide…</option>
                      ${t.devices.devices.map(
      (T) => l`<option value=${T.entity_id}>${T.name} (${T.entity_id})</option>`
    )}
                    </select>
                  </div>
                ` : u}

            ${b === 0 ? l`<div class="sc-meta">No hidden devices.</div>` : l`
                  <div class="dp-grid">
                    ${t.devices.hidden_devices.map(
      (T) => l`
                        <button
                          type="button"
                          class="dp-chip"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(T.entity_id)}
                          title="Click to restore to Device Picker"
                        >
                          <span>${T.name}</span>
                          <span class="dp-chip-tag">Unhide</span>
                        </button>
                      `
    )}
                    ${f.map(
      (T) => l`
                        <button
                          type="button"
                          class="dp-chip offline"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(T)}
                          title="Click to remove from hidden list"
                        >
                          <span>${T}</span>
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
          ${!i && c.length > 0 ? l`
                <button type="button" class="ss-btn danger sm" @click=${() => s.onClearRescue()}>
                  Clear All
                </button>
              ` : u}
        </div>
        ${c.length === 0 ? l`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>` : c.map(
    ([p, f]) => l`
                <div class="sc-drawer-row">
                  <div>
                    <strong>${p}</strong>
                    <span class="sc-meta">
                      · ${f.brightness_pct}%${rs(f)}
                    </span>
                  </div>
                  ${i ? u : l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => s.onClearRescue(p)}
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
                    @change=${R}
                  />
                </label>
              </div>
            </div>
          `}
    </div>

    ${i ? u : l`
          <div class="ed-actions">
            <span class="sc-meta">
              ${r ? "Unsaved settings changes" : "All settings saved"}
            </span>
            <div class="ed-actions-btns">
              ${r ? l`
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
                ?disabled=${!r || a}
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
const ds = Te`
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
  .ss-banner.indigo {
    background: rgba(var(--ss-indigo-rgb), 0.16);
    border: 1px solid rgba(var(--ss-indigo-rgb), 0.45);
  }
  .ss-banner.indigo ha-icon {
    color: rgb(var(--ss-indigo-rgb));
  }
  .ss-banner.clickable {
    cursor: pointer;
    transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
  }
  .ss-banner.clickable:hover {
    border-color: rgba(var(--ss-indigo-rgb), 0.72);
    background: rgba(var(--ss-indigo-rgb), 0.22);
  }
  .ss-banner.clickable:active {
    transform: scale(0.99);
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
  .sc-pill.indigo {
    background: rgba(var(--ss-indigo-rgb), 0.2);
    color: color-mix(in srgb, rgb(var(--ss-indigo-rgb)) 82%, var(--primary-text-color));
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
  .dp-chip.excluded {
    border-style: dashed;
    border-color: rgba(var(--ss-amber-rgb), 0.55);
    opacity: 0.72;
  }
  .dp-chip.offline {
    border-style: dashed;
  }
  .dp-dynamic-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    padding: 8px 10px;
    border-radius: 12px;
    background: rgba(var(--ss-primary-rgb), 0.1);
    font-size: 0.76rem;
  }
  .dp-dyn-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 999px;
    border: 0;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  }
  .dp-dyn-pill ha-icon {
    --mdc-icon-size: 14px;
    color: rgb(var(--ss-primary-rgb));
  }
  .dp-chip-tag.auto {
    background: rgba(var(--ss-primary-rgb), 0.18);
    color: rgb(var(--ss-primary-rgb));
  }
  .dp-chip-tag.excluded {
    background: rgba(var(--ss-amber-rgb), 0.22);
    color: color-mix(in srgb, rgb(var(--ss-amber-rgb)) 82%, var(--primary-text-color));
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
function cs(t, e, s, n) {
  const i = at(t.sun_times.date), a = i.find(($) => $.key === e), r = (a == null ? void 0 : a.iso) ?? t.sun_times.date, c = jt(t.sun_times, t.sun_times_by_date, r), o = It(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts,
    t.sun_times_by_date
  ), d = N(c.sunrise), m = N(c.sunset), _ = d !== null ? d / 1440 * 100 : null, k = m !== null ? m / 1440 * 100 : null, x = _ ?? 29, h = k ?? 75, P = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, x - 6).toFixed(1)}%, #fb923c ${x.toFixed(1)}%, #38bdf8 ${Math.min(h - 4, x + 9).toFixed(1)}%, #38bdf8 ${Math.max(x + 4, h - 9).toFixed(1)}%, #f97316 ${h.toFixed(1)}%, #312e81 ${Math.min(100, h + 6).toFixed(1)}%, #1e1b4b 100%);`, C = /* @__PURE__ */ new Date(), R = a != null && a.isToday ? (C.getHours() * 60 + C.getMinutes()) / 1440 * 100 : null;
  return l`
    <div class="tl-days">
      ${i.map(
    ($) => l`
          <button
            class="tl-day-btn ${$.key === e ? "active" : ""}"
            @click=${() => s($.key)}
          >
            <span>${$.label}</span>
            <small>${$.isToday ? "Today" : $.shortDate}</small>
          </button>
        `
  )}
    </div>

    <div class="tl-legend">
      <span class="tl-legend-item"><i class="tl-dot sunrise"></i>Sunrise ${c.sunrise}</span>
      <span class="tl-legend-item"><i class="tl-dot sunset"></i>Sunset ${c.sunset}</span>
      ${R !== null ? l`<span class="tl-legend-item"><i class="tl-dot now"></i>Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-sky-ribbon" style=${P} aria-hidden="true"></div>
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${_ !== null ? l`<div class="tl-marker sunrise" style="left:${_}%" title="Sunrise ${c.sunrise}"></div>` : u}
      ${k !== null ? l`<div class="tl-marker sunset" style="left:${k}%" title="Sunset ${c.sunset}"></div>` : u}
      ${R !== null ? l`<div class="tl-marker now" style="left:${R}%" title="Now"></div>` : u}

      ${o.length === 0 ? l`<div class="ss-empty">No enabled schedules on ${(a == null ? void 0 : a.label) ?? e}.</div>` : l`
            <div class="tl-lanes">
              ${o.map(($) => {
    const p = $.schedule.action === "off" ? "129, 140, 248" : ce($.schedule.color_temp || 3e3), f = `left:${$.leftPct}%; width:${$.widthPct}%; background:rgba(${p}, 0.36); border-color:rgba(${p}, 0.85); box-shadow: 0 0 8px rgba(${p}, 0.22);`;
    return l`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${$.schedule.name}</strong>
                        ${$.oneOffLabel ? l` <span class="sc-pill">${$.oneOffLabel}</span>` : u}
                        ${$.isOneTimeOverride ? l` <span class="sc-pill">One-time</span>` : u}
                        ${$.isOvernightTail ? l` <span class="sc-meta">(overnight)</span>` : u}
                        ${$.hasConflict ? l` <span class="sc-pill amber">Conflict</span>` : u}
                      </span>
                      <span class="sc-meta">${$.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${$.hasConflict ? "conflict" : ""}"
                        style=${f}
                        title="${$.schedule.name}: ${$.timeRangeLabel} — tap to edit"
                        @click=${() => n($.schedule)}
                      >
                        ${$.fadeInPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, $.fadeInPct / Math.max($.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${p}, 0.05), rgba(${p}, 0.55));"
                            ></span>` : u}
                        ${$.fadeOutPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, $.fadeOutPct / Math.max($.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${p}, 0.55), rgba(${p}, 0.05));"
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
var ps = Object.defineProperty, us = Object.getOwnPropertyDescriptor, E = (t, e, s, n) => {
  for (var i = n > 1 ? void 0 : n ? us(e, s) : e, a = t.length - 1, r; a >= 0; a--)
    (r = t[a]) && (i = (n ? r(e, s, i) : r(i)) || i);
  return n && i && ps(e, s, i), i;
};
let z = class extends q {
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
            const r = this._studio === null;
            this._studio = a, r && (this._selectedDay = ze(a.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(a.settings));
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
      const s = (this._editingSavedId ? t.schedules.find((n) => n.id === this._editingSavedId) ?? null : null) ?? X(t.settings, t.sun_times.date);
      if (ot(this._draft, s))
        return {
          title: "Discard Unsaved Schedule?",
          message: "You have unsaved changes in the Editor. Leave without saving?"
        };
    }
    return this._tab === "settings" && this._settingsDraft && ct(this._settingsDraft, t.settings) ? {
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
      this._draft = X(t.settings, t.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop();
    });
  }
  _openEditSchedule(t) {
    this._runAfterDirtyCheck(() => {
      this._draft = structuredClone(t), this._editingSavedId = t.id, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop();
    });
  }
  async _saveDraft() {
    const t = this._draft ?? (this._studio ? X(this._studio.settings, this._studio.sun_times.date) : null);
    if (!t) return;
    const e = lt(t);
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
      const s = Vt(t), n = await this._send({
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
  _openAwaySettings() {
    const t = this._studio;
    if (!t || this.config.hide_settings) return;
    const e = () => {
      this._tab !== "settings" && (this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._settingsDraft = structuredClone(t.settings), this._tab = "settings"), requestAnimationFrame(() => {
        const s = this.renderRoot.querySelector("#ss-away-mode-card");
        s == null || s.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    this._tab === "settings" ? e() : this._runAfterDirtyCheck(e);
  }
  async _toggleAwayMode(t) {
    await this._withBusy(async () => {
      const e = await this._send({
        type: "schedule_studio/set_away_mode",
        enabled: t
      });
      e && (this._settingsDraft && e.settings.away_mode && (this._settingsDraft = {
        ...this._settingsDraft,
        away_mode: structuredClone(e.settings.away_mode)
      }), this._showToast("info", t ? "Away Mode turned on." : "Away Mode turned off."));
    });
  }
  _renderHeaderBanners(t) {
    var i;
    const e = t.settings.away_mode, s = !this.config.hide_settings, n = ((i = t.away_sim_active_entities) == null ? void 0 : i.length) ?? 0;
    return l`
      <div class="ss-banners">
        ${e != null && e.enabled ? l`
              <div
                class="ss-banner indigo ${s ? "clickable" : ""}"
                role=${s ? "button" : u}
                tabindex=${s ? "0" : u}
                @click=${() => {
      s && this._openAwaySettings();
    }}
                @keydown=${(a) => {
      s && (a.key === "Enter" || a.key === " ") && (a.preventDefault(), this._openAwaySettings());
    }}
              >
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:shield-home-outline"></ha-icon>
                  <div>
                    <strong>Away Mode is active</strong>
                    <div>${Ht(e, n, t.sun_times.sunset)}</div>
                  </div>
                </div>
                <button
                  type="button"
                  class="ss-btn sm"
                  ?disabled=${this._busy}
                  @click=${(a) => {
      a.stopPropagation(), this._toggleAwayMode(!1);
    }}
                >
                  Turn Off
                </button>
              </div>
            ` : u}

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
                            ${t.conflicts.map((a) => l`<li>${a.message}</li>`)}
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
                    (${t.active_fades.map((a) => `${a.direction.toUpperCase()} · ${a.entities.length} lamp${a.entities.length === 1 ? "" : "s"}`).join(", ")})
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
      </div>
    `;
  }
  _renderToast() {
    if (!this._toast) return u;
    const t = this._toast;
    return l`
      <div class="ss-toast-wrap" role=${t.kind === "error" ? "alert" : "status"} aria-live="polite">
        <div class="ss-toast ${t.kind === "error" ? "error" : ""}">
          <ha-icon
            icon=${t.kind === "error" ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}
          ></ha-icon>
          <span>${t.text}</span>
          <div class="ss-toast-actions">
            ${t.actionLabel && t.onAction ? l`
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
      return l`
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
      const t = this._skipModal, e = t.schedule, s = !!(e.has_off_time && e.action === "on"), n = e.resolved_start_time ?? e.time, i = e.resolved_off_time ?? e.off_time, a = s && i ? `${n} → ${i}` : n, r = (o) => {
        if (this._skipModal)
          if (this._skipModal.isMidCycle)
            this._skipModal = {
              ...this._skipModal,
              offTime: he(this._skipModal.offTime || i || "22:30", o),
              error: ""
            };
          else {
            const d = he(this._skipModal.startTime || n, o), m = s && this._skipModal.offTime ? he(this._skipModal.offTime, o) : this._skipModal.offTime;
            this._skipModal = {
              ...this._skipModal,
              startTime: d,
              offTime: m,
              error: ""
            };
          }
      }, c = (o) => {
        if (!this._skipModal || !o) return;
        let d = this._skipModal.offTime;
        if (s && d) {
          const m = N(this._skipModal.startTime), _ = N(o);
          m !== null && _ !== null && (d = he(d, _ - m));
        }
        this._skipModal = {
          ...this._skipModal,
          startTime: o,
          offTime: d,
          error: ""
        };
      };
      return l`
        <div class="ss-modal-backdrop" @click=${() => this._skipModal = null}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(o) => o.stopPropagation()}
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

            ${t.mode === "skip" ? l`
                  <p>${Wt(e)}</p>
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
                ` : l`
                  <div class="ss-nudge-row">
                    ${[
        [15, "+15m"],
        [30, "+30m"],
        [60, "+1h"],
        [120, "+2h"]
      ].map(
        ([o, d]) => l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => r(o)}
                        >
                          ${d}
                        </button>
                      `
      )}
                  </div>

                  ${t.isMidCycle ? l`
                        <div class="ed-field">
                          <label for="ss-ov-off">One-Time Auto-Off Time</label>
                          <input
                            id="ss-ov-off"
                            class="ed-input"
                            type="time"
                            .value=${t.offTime}
                            @change=${(o) => {
        const d = o.target.value;
        d && this._skipModal && (this._skipModal = { ...this._skipModal, offTime: d, error: "" });
      }}
                          />
                        </div>
                      ` : l`
                        <div class="${s ? "ed-two-col" : ""}">
                          <div class="ed-field">
                            <label for="ss-ov-start">One-Time Start</label>
                            <input
                              id="ss-ov-start"
                              class="ed-input"
                              type="time"
                              .value=${t.startTime}
                              @change=${(o) => c(o.target.value)}
                            />
                          </div>
                          ${s ? l`
                                <div class="ed-field">
                                  <label for="ss-ov-off">One-Time Auto-Off</label>
                                  <input
                                    id="ss-ov-off"
                                    class="ed-input"
                                    type="time"
                                    .value=${t.offTime}
                                    @change=${(o) => {
        const d = o.target.value;
        d && this._skipModal && (this._skipModal = {
          ...this._skipModal,
          offTime: d,
          error: ""
        });
      }}
                                  />
                                </div>
                              ` : u}
                        </div>
                      `}

                  <div class="ss-modal-preview">
                    ${t.isMidCycle ? l`
                          Auto-Off moves once to <strong>${t.offTime}</strong>, then returns to
                          normal (<strong>${i}</strong>).
                        ` : l`
                          Runs once at
                          <strong>${s ? `${t.startTime} → ${t.offTime}` : t.startTime}</strong>,
                          then returns to normal (<strong>${a}</strong>).
                        `}
                  </div>

                  ${t.error ? l`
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
        var o;
        if (!(!((o = this.hass) != null && o.connection) || this._busy)) {
          this._busy = !0;
          try {
            const d = {
              type: "schedule_studio/override_next",
              schedule_id: e.id
            };
            t.isMidCycle ? d.off_time = t.offTime : (d.start_time = t.startTime, s && (d.off_time = t.offTime)), await this.hass.connection.sendMessagePromise(d), this._skipModal = null, this._showToast("info", `Moved "${e.name}" once.`, {
              label: "Undo",
              onClick: () => void this._send({
                type: "schedule_studio/clear_override",
                schedule_id: e.id
              })
            });
          } catch (d) {
            this._skipModal && (this._skipModal = {
              ...this._skipModal,
              error: this._errText(d)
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
      return l`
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
      return l`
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
      return l`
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
    ], n = t && (this._draft ?? X(t.settings, t.sun_times.date)), i = t && this._editingSavedId ? t.schedules.find((a) => a.id === this._editingSavedId) ?? null : null;
    return l`
      <ha-card>
        <div class="ss-accent-bar" aria-hidden="true"></div>
        ${this.panelMode ? u : l`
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
      const r = s.findIndex((o) => o.id === this._tab);
      let c = -1;
      if (a.key === "ArrowRight" ? c = (r + 1) % s.length : a.key === "ArrowLeft" ? c = (r - 1 + s.length) % s.length : a.key === "Home" ? c = 0 : a.key === "End" && (c = s.length - 1), c >= 0) {
        a.preventDefault();
        const o = s[c];
        o.id !== this._tab && this._runAfterDirtyCheck(() => {
          o.id === "editor" && !this._draft && t && (this._draft = X(t.settings, t.sun_times.date), this._editingSavedId = null), o.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._editorValidation = !1, this._tab = o.id, this._scrollToTop(), requestAnimationFrame(() => {
            var d;
            (d = this.renderRoot.querySelector(".ss-tab.active")) == null || d.focus();
          });
        });
      }
    }}
          >
            ${s.map(
      (a) => l`
                <button
                  type="button"
                  role="tab"
                  aria-selected=${this._tab === a.id}
                  tabindex=${this._tab === a.id ? "0" : "-1"}
                  class="ss-tab ${this._tab === a.id ? "active" : ""}"
                  @click=${() => {
        a.id !== this._tab && this._runAfterDirtyCheck(() => {
          a.id === "editor" && t ? (this._draft = X(t.settings, t.sun_times.date), this._editingSavedId = null, this._deviceSearch = "") : (this._draft = null, this._editingSavedId = null), a.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._editorValidation = !1, this._tab = a.id, this._scrollToTop();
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
          ${t ? this._tab === "timeline" ? cs(
      t,
      this._selectedDay,
      (a) => {
        this._selectedDay = a;
      },
      (a) => this._openEditSchedule(a)
    ) : this._tab === "editor" && n ? Zt(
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
            const r = await this._send({
              type: "schedule_studio/duplicate_schedule",
              schedule_id: a
            });
            r && (this._draft = structuredClone(r.schedule), this._editingSavedId = r.schedule.id, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop(), this._showToast("info", `Duplicated "${r.schedule.name}".`));
          });
        },
        onPreview: (a, r) => {
          t.options.shadow_mode ? this._previewModal = { scheduleId: a, leg: r } : this._executePreview(a, r);
        },
        onDelete: (a) => {
          const r = n.name || "schedule";
          this._withBusy(async () => {
            await this._send({
              type: "schedule_studio/soft_delete_schedule",
              schedule_id: a
            }) && (this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._tab = "schedules", this._scrollToTop(), this._showToast("info", `Deleted "${r}".`, {
              label: "Undo",
              onClick: () => {
                this._send({
                  type: "schedule_studio/restore_schedule",
                  schedule_id: a
                }).then((o) => {
                  o && this._showToast("info", `Restored "${r}".`);
                });
              }
            }));
          });
        }
      },
      { busy: this._busy, showValidation: this._editorValidation }
    ) : this._tab === "settings" && !e ? ls(
      t,
      this._settingsDraft ?? structuredClone(t.settings),
      {
        onPatchSettings: (a) => {
          const r = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = { ...r, ...a };
        },
        onPatchAwayMode: (a) => {
          const r = this._settingsDraft ?? structuredClone(t.settings), c = r.away_mode ?? dt();
          this._settingsDraft = {
            ...r,
            away_mode: { ...c, ...a }
          };
        },
        onToggleAwayMode: (a) => void this._toggleAwayMode(a),
        onPatchBucket: (a, r) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            buckets: { ...c.buckets, [a]: r }
          };
        },
        onPatchPreset: (a, r) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            presets: { ...c.presets, [a]: r }
          };
        },
        onSaveSettings: () => {
          this._withBusy(async () => {
            const a = this._settingsDraft ?? structuredClone(t.settings), r = await this._send({
              type: "schedule_studio/update_settings",
              settings: a
            });
            r && (this._settingsDraft = structuredClone(r.settings), this._showToast("info", "Settings saved."));
          });
        },
        onResetSettings: () => {
          this._settingsDraft = structuredClone(t.settings);
        },
        onHideEntity: async (a) => {
          const r = Array.from(
            /* @__PURE__ */ new Set([...t.settings.hidden_entities, a])
          ), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: r }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
          });
        },
        onUnhideEntity: async (a) => {
          const r = t.settings.hidden_entities.filter((o) => o !== a), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: r }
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
    ) : ss(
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
          const r = a.next_run_leg === "off" && !!a.has_off_time && a.action === "on";
          this._skipModal = {
            schedule: a,
            mode: "skip",
            startTime: a.resolved_start_time ?? a.time,
            offTime: a.resolved_off_time ?? a.off_time ?? "22:30",
            isMidCycle: r,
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
        }).then((r) => {
          r && this._showToast("info", `Reverted "${a.name}" to normal.`);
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
          const r = a ? t.deleted_schedules.find((c) => c.id === a) : void 0;
          this._purgeModal = {
            id: a,
            name: r == null ? void 0 : r.name,
            count: t.deleted_schedules.length
          };
        }
      }
    ) : l`<div class="ss-empty">Connecting to Schedule Studio…</div>`}
        </div>
      </ha-card>
      ${this._renderToast()}
      ${this._renderModals()}
    `;
  }
};
z.styles = ds;
E([
  B({ attribute: !1 })
], z.prototype, "hass", 2);
E([
  B({ attribute: !1 })
], z.prototype, "config", 2);
E([
  B({ type: Boolean, reflect: !0 })
], z.prototype, "compact", 2);
E([
  B({ type: Boolean, reflect: !0, attribute: "panel-mode" })
], z.prototype, "panelMode", 2);
E([
  U()
], z.prototype, "_studio", 2);
E([
  U()
], z.prototype, "_tab", 2);
E([
  U()
], z.prototype, "_selectedDay", 2);
E([
  U()
], z.prototype, "_draft", 2);
E([
  U()
], z.prototype, "_editingSavedId", 2);
E([
  U()
], z.prototype, "_deviceSearch", 2);
E([
  U()
], z.prototype, "_settingsDraft", 2);
E([
  U()
], z.prototype, "_deletedOpen", 2);
E([
  U()
], z.prototype, "_logOpen", 2);
E([
  U()
], z.prototype, "_conflictsOpen", 2);
E([
  U()
], z.prototype, "_busy", 2);
E([
  U()
], z.prototype, "_editorValidation", 2);
E([
  U()
], z.prototype, "_toast", 2);
E([
  U()
], z.prototype, "_skipModal", 2);
E([
  U()
], z.prototype, "_previewModal", 2);
E([
  U()
], z.prototype, "_importModal", 2);
E([
  U()
], z.prototype, "_purgeModal", 2);
E([
  U()
], z.prototype, "_discardModal", 2);
z = E([
  Ce("schedule-studio-card")
], z);
let pe = class extends q {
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
        <schedule-studio-card .hass=${this.hass} .panelMode=${!0}></schedule-studio-card>
      </div>
    `;
  }
};
pe.styles = Te`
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
E([
  B({ attribute: !1 })
], pe.prototype, "hass", 2);
E([
  B({ type: Boolean })
], pe.prototype, "narrow", 2);
pe = E([
  Ce("schedule-studio-panel")
], pe);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  z as ScheduleStudioCard,
  pe as ScheduleStudioPanel
};
