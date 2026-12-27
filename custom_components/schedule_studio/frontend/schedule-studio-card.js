/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xe = globalThis, Ie = xe.ShadowRoot && (xe.ShadyCSS === void 0 || xe.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, je = Symbol(), Ye = /* @__PURE__ */ new WeakMap();
let ft = class {
  constructor(t, s, a) {
    if (this._$cssResult$ = !0, a !== je) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (Ie && t === void 0) {
      const a = s !== void 0 && s.length === 1;
      a && (t = Ye.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), a && Ye.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Ot = (e) => new ft(typeof e == "string" ? e : e + "", void 0, je), ke = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((a, i, n) => a + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + e[n + 1], e[0]);
  return new ft(s, e, je);
}, Dt = (e, t) => {
  if (Ie) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const a = document.createElement("style"), i = xe.litNonce;
    i !== void 0 && a.setAttribute("nonce", i), a.textContent = s.cssText, e.appendChild(a);
  }
}, Xe = Ie ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const a of t.cssRules) s += a.cssText;
  return Ot(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: At, defineProperty: Ct, getOwnPropertyDescriptor: Pt, getOwnPropertyNames: Et, getOwnPropertySymbols: Rt, getPrototypeOf: zt } = Object, Z = globalThis, Ge = Z.trustedTypes, Lt = Ge ? Ge.emptyScript : "", De = Z.reactiveElementPolyfillSupport, ue = (e, t) => e, $e = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Lt : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let s = e;
  switch (t) {
    case Boolean:
      s = e !== null;
      break;
    case Number:
      s = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(e);
      } catch {
        s = null;
      }
  }
  return s;
} }, Ue = (e, t) => !At(e, t), Ze = { attribute: !0, type: String, converter: $e, reflect: !1, useDefault: !1, hasChanged: Ue };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Z.litPropertyMetadata ?? (Z.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let re = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = Ze) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const a = Symbol(), i = this.getPropertyDescriptor(t, a, s);
      i !== void 0 && Ct(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, s, a) {
    const { get: i, set: n } = Pt(this.prototype, t) ?? { get() {
      return this[s];
    }, set(o) {
      this[s] = o;
    } };
    return { get: i, set(o) {
      const d = i == null ? void 0 : i.call(this);
      n == null || n.call(this, o), this.requestUpdate(t, d, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ze;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ue("elementProperties"))) return;
    const t = zt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ue("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ue("properties"))) {
      const s = this.properties, a = [...Et(s), ...Rt(s)];
      for (const i of a) this.createProperty(i, s[i]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const s = litPropertyMetadata.get(t);
      if (s !== void 0) for (const [a, i] of s) this.elementProperties.set(a, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, a] of this.elementProperties) {
      const i = this._$Eu(s, a);
      i !== void 0 && this._$Eh.set(i, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const s = [];
    if (Array.isArray(t)) {
      const a = new Set(t.flat(1 / 0).reverse());
      for (const i of a) s.unshift(Xe(i));
    } else t !== void 0 && s.push(Xe(t));
    return s;
  }
  static _$Eu(t, s) {
    const a = s.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((s) => this.enableUpdating = s), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((s) => s(this));
  }
  addController(t) {
    var s;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((s = t.hostConnected) == null || s.call(t));
  }
  removeController(t) {
    var s;
    (s = this._$EO) == null || s.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const a of s.keys()) this.hasOwnProperty(a) && (t.set(a, this[a]), delete this[a]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Dt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((s) => {
      var a;
      return (a = s.hostConnected) == null ? void 0 : a.call(s);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((s) => {
      var a;
      return (a = s.hostDisconnected) == null ? void 0 : a.call(s);
    });
  }
  attributeChangedCallback(t, s, a) {
    this._$AK(t, a);
  }
  _$ET(t, s) {
    var n;
    const a = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, a);
    if (i !== void 0 && a.reflect === !0) {
      const o = (((n = a.converter) == null ? void 0 : n.toAttribute) !== void 0 ? a.converter : $e).toAttribute(s, a.type);
      this._$Em = t, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(t, s) {
    var n, o;
    const a = this.constructor, i = a._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const d = a.getPropertyOptions(i), r = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((n = d.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? d.converter : $e;
      this._$Em = i;
      const c = r.fromAttribute(s, d.type);
      this[i] = c ?? ((o = this._$Ej) == null ? void 0 : o.get(i)) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, s, a, i = !1, n) {
    var o;
    if (t !== void 0) {
      const d = this.constructor;
      if (i === !1 && (n = this[t]), a ?? (a = d.getPropertyOptions(t)), !((a.hasChanged ?? Ue)(n, s) || a.useDefault && a.reflect && n === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(d._$Eu(t, a)))) return;
      this.C(t, s, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, s, { useDefault: a, reflect: i, wrapped: n }, o) {
    a && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, o ?? s ?? this[t]), n !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || a || (s = void 0), this._$AL.set(t, s)), i === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var a;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, o] of this._$Ep) this[n] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, o] of i) {
        const { wrapped: d } = o, r = this[n];
        d !== !0 || this._$AL.has(n) || r === void 0 || this.C(n, void 0, o, r);
      }
    }
    let t = !1;
    const s = this._$AL;
    try {
      t = this.shouldUpdate(s), t ? (this.willUpdate(s), (a = this._$EO) == null || a.forEach((i) => {
        var n;
        return (n = i.hostUpdate) == null ? void 0 : n.call(i);
      }), this.update(s)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(s);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var s;
    (s = this._$EO) == null || s.forEach((a) => {
      var i;
      return (i = a.hostUpdated) == null ? void 0 : i.call(a);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((s) => this._$ET(s, this[s]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
re.elementStyles = [], re.shadowRootOptions = { mode: "open" }, re[ue("elementProperties")] = /* @__PURE__ */ new Map(), re[ue("finalized")] = /* @__PURE__ */ new Map(), De == null || De({ ReactiveElement: re }), (Z.reactiveElementVersions ?? (Z.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const he = globalThis, Qe = (e) => e, we = he.trustedTypes, et = we ? we.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, mt = "$lit$", G = `lit$${Math.random().toFixed(9).slice(2)}$`, bt = "?" + G, Nt = `<${bt}>`, ie = document, ge = () => ie.createComment(""), fe = (e) => e === null || typeof e != "object" && typeof e != "function", Be = Array.isArray, It = (e) => Be(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", Ae = `[ 	
\f\r]`, pe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, tt = /-->/g, st = />/g, Q = RegExp(`>|${Ae}(?:([^\\s"'>=/]+)(${Ae}*=${Ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), it = /'/g, at = /"/g, vt = /^(?:script|style|textarea|title)$/i, jt = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), l = jt(1), le = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), nt = /* @__PURE__ */ new WeakMap(), ee = ie.createTreeWalker(ie, 129);
function _t(e, t) {
  if (!Be(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return et !== void 0 ? et.createHTML(t) : t;
}
const Ut = (e, t) => {
  const s = e.length - 1, a = [];
  let i, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = pe;
  for (let d = 0; d < s; d++) {
    const r = e[d];
    let c, g, m = -1, _ = 0;
    for (; _ < r.length && (o.lastIndex = _, g = o.exec(r), g !== null); ) _ = o.lastIndex, o === pe ? g[1] === "!--" ? o = tt : g[1] !== void 0 ? o = st : g[2] !== void 0 ? (vt.test(g[2]) && (i = RegExp("</" + g[2], "g")), o = Q) : g[3] !== void 0 && (o = Q) : o === Q ? g[0] === ">" ? (o = i ?? pe, m = -1) : g[1] === void 0 ? m = -2 : (m = o.lastIndex - g[2].length, c = g[1], o = g[3] === void 0 ? Q : g[3] === '"' ? at : it) : o === at || o === it ? o = Q : o === tt || o === st ? o = pe : (o = Q, i = void 0);
    const x = o === Q && e[d + 1].startsWith("/>") ? " " : "";
    n += o === pe ? r + Nt : m >= 0 ? (a.push(c), r.slice(0, m) + mt + r.slice(m) + G + x) : r + G + (m === -2 ? d : x);
  }
  return [_t(e, n + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), a];
};
class me {
  constructor({ strings: t, _$litType$: s }, a) {
    let i;
    this.parts = [];
    let n = 0, o = 0;
    const d = t.length - 1, r = this.parts, [c, g] = Ut(t, s);
    if (this.el = me.createElement(c, a), ee.currentNode = this.el.content, s === 2 || s === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (i = ee.nextNode()) !== null && r.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const m of i.getAttributeNames()) if (m.endsWith(mt)) {
          const _ = g[o++], x = i.getAttribute(m).split(G), u = /([.?@])?(.*)/.exec(_);
          r.push({ type: 1, index: n, name: u[2], strings: x, ctor: u[1] === "." ? Ht : u[1] === "?" ? Ft : u[1] === "@" ? Kt : Se }), i.removeAttribute(m);
        } else m.startsWith(G) && (r.push({ type: 6, index: n }), i.removeAttribute(m));
        if (vt.test(i.tagName)) {
          const m = i.textContent.split(G), _ = m.length - 1;
          if (_ > 0) {
            i.textContent = we ? we.emptyScript : "";
            for (let x = 0; x < _; x++) i.append(m[x], ge()), ee.nextNode(), r.push({ type: 2, index: ++n });
            i.append(m[_], ge());
          }
        }
      } else if (i.nodeType === 8) if (i.data === bt) r.push({ type: 2, index: n });
      else {
        let m = -1;
        for (; (m = i.data.indexOf(G, m + 1)) !== -1; ) r.push({ type: 7, index: n }), m += G.length - 1;
      }
      n++;
    }
  }
  static createElement(t, s) {
    const a = ie.createElement("template");
    return a.innerHTML = t, a;
  }
}
function de(e, t, s = e, a) {
  var o, d;
  if (t === le) return t;
  let i = a !== void 0 ? (o = s._$Co) == null ? void 0 : o[a] : s._$Cl;
  const n = fe(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== n && ((d = i == null ? void 0 : i._$AO) == null || d.call(i, !1), n === void 0 ? i = void 0 : (i = new n(e), i._$AT(e, s, a)), a !== void 0 ? (s._$Co ?? (s._$Co = []))[a] = i : s._$Cl = i), i !== void 0 && (t = de(e, i._$AS(e, t.values), i, a)), t;
}
class Bt {
  constructor(t, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: s }, parts: a } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? ie).importNode(s, !0);
    ee.currentNode = i;
    let n = ee.nextNode(), o = 0, d = 0, r = a[0];
    for (; r !== void 0; ) {
      if (o === r.index) {
        let c;
        r.type === 2 ? c = new _e(n, n.nextSibling, this, t) : r.type === 1 ? c = new r.ctor(n, r.name, r.strings, this, t) : r.type === 6 && (c = new Jt(n, this, t)), this._$AV.push(c), r = a[++d];
      }
      o !== (r == null ? void 0 : r.index) && (n = ee.nextNode(), o++);
    }
    return ee.currentNode = ie, i;
  }
  p(t) {
    let s = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(t, a, s), s += a.strings.length - 2) : a._$AI(t[s])), s++;
  }
}
class _e {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, s, a, i) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = a, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = s.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, s = this) {
    t = de(this, t, s), fe(t) ? t === h || t == null || t === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : t !== this._$AH && t !== le && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : It(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== h && fe(this._$AH) ? this._$AA.nextSibling.data = t : this.T(ie.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var n;
    const { values: s, _$litType$: a } = t, i = typeof a == "number" ? this._$AC(t) : (a.el === void 0 && (a.el = me.createElement(_t(a.h, a.h[0]), this.options)), a);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === i) this._$AH.p(s);
    else {
      const o = new Bt(i, this), d = o.u(this.options);
      o.p(s), this.T(d), this._$AH = o;
    }
  }
  _$AC(t) {
    let s = nt.get(t.strings);
    return s === void 0 && nt.set(t.strings, s = new me(t)), s;
  }
  k(t) {
    Be(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let a, i = 0;
    for (const n of t) i === s.length ? s.push(a = new _e(this.O(ge()), this.O(ge()), this, this.options)) : a = s[i], a._$AI(n), i++;
    i < s.length && (this._$AR(a && a._$AB.nextSibling, i), s.length = i);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    var a;
    for ((a = this._$AP) == null ? void 0 : a.call(this, !1, !0, s); t !== this._$AB; ) {
      const i = Qe(t).nextSibling;
      Qe(t).remove(), t = i;
    }
  }
  setConnected(t) {
    var s;
    this._$AM === void 0 && (this._$Cv = t, (s = this._$AP) == null || s.call(this, t));
  }
}
class Se {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, a, i, n) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = t, this.name = s, this._$AM = i, this.options = n, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = h;
  }
  _$AI(t, s = this, a, i) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) t = de(this, t, s, 0), o = !fe(t) || t !== this._$AH && t !== le, o && (this._$AH = t);
    else {
      const d = t;
      let r, c;
      for (t = n[0], r = 0; r < n.length - 1; r++) c = de(this, d[a + r], s, r), c === le && (c = this._$AH[r]), o || (o = !fe(c) || c !== this._$AH[r]), c === h ? t = h : t !== h && (t += (c ?? "") + n[r + 1]), this._$AH[r] = c;
    }
    o && !i && this.j(t);
  }
  j(t) {
    t === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ht extends Se {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === h ? void 0 : t;
  }
}
class Ft extends Se {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== h);
  }
}
class Kt extends Se {
  constructor(t, s, a, i, n) {
    super(t, s, a, i, n), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = de(this, t, s, 0) ?? h) === le) return;
    const a = this._$AH, i = t === h && a !== h || t.capture !== a.capture || t.once !== a.once || t.passive !== a.passive, n = t !== h && (a === h || i);
    i && this.element.removeEventListener(this.name, this, a), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Jt {
  constructor(t, s, a) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    de(this, t);
  }
}
const Ce = he.litHtmlPolyfillSupport;
Ce == null || Ce(me, _e), (he.litHtmlVersions ?? (he.litHtmlVersions = [])).push("3.3.3");
const Vt = (e, t, s) => {
  const a = (s == null ? void 0 : s.renderBefore) ?? t;
  let i = a._$litPart$;
  if (i === void 0) {
    const n = (s == null ? void 0 : s.renderBefore) ?? null;
    a._$litPart$ = i = new _e(t.insertBefore(ge(), n), n, void 0, s ?? {});
  }
  return i._$AI(e), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const te = globalThis;
class se extends re {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var s;
    const t = super.createRenderRoot();
    return (s = this.renderOptions).renderBefore ?? (s.renderBefore = t.firstChild), t;
  }
  update(t) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Vt(s, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return le;
  }
}
var gt;
se._$litElement$ = !0, se.finalized = !0, (gt = te.litElementHydrateSupport) == null || gt.call(te, { LitElement: se });
const Pe = te.litElementPolyfillSupport;
Pe == null || Pe({ LitElement: se });
(te.litElementVersions ?? (te.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const He = (e) => (t, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Wt = { attribute: !0, type: String, converter: $e, reflect: !1, hasChanged: Ue }, qt = (e = Wt, t, s) => {
  const { kind: a, metadata: i } = s;
  let n = globalThis.litPropertyMetadata.get(i);
  if (n === void 0 && globalThis.litPropertyMetadata.set(i, n = /* @__PURE__ */ new Map()), a === "setter" && ((e = Object.create(e)).wrapped = !0), n.set(s.name, e), a === "accessor") {
    const { name: o } = s;
    return { set(d) {
      const r = t.get.call(this);
      t.set.call(this, d), this.requestUpdate(o, r, e, !0, d);
    }, init(d) {
      return d !== void 0 && this.C(o, void 0, e, d), d;
    } };
  }
  if (a === "setter") {
    const { name: o } = s;
    return function(d) {
      const r = this[o];
      t.call(this, d), this.requestUpdate(o, r, e, !0, d);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function Y(e) {
  return (t, s) => typeof s == "object" ? qt(e, t, s) : ((a, i, n) => {
    const o = i.hasOwnProperty(n);
    return i.constructor.createProperty(n, a), o ? Object.getOwnPropertyDescriptor(i, n) : void 0;
  })(e, t, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function U(e) {
  return Y({ ...e, state: !0, attribute: !1 });
}
var Yt = Object.defineProperty, Xt = Object.getOwnPropertyDescriptor, Fe = (e, t, s, a) => {
  for (var i = a > 1 ? void 0 : a ? Xt(t, s) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (i = (a ? o(t, s, i) : o(i)) || i);
  return a && i && Yt(t, s, i), i;
};
let be = class extends se {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:schedule-studio-card"
    };
  }
  setConfig(e) {
    this.config = { ...e };
  }
  _update(e) {
    const t = { ...this.config, ...e };
    this.config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: t },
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
            @input=${(e) => this._update({ title: e.target.value })}
          />
        </div>
        <div class="field">
          <label for="ss-ed-tab">Default Tab</label>
          <select
            id="ss-ed-tab"
            .value=${this.config.default_tab ?? "schedules"}
            @change=${(e) => this._update({ default_tab: e.target.value })}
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
            @change=${(e) => this._update({ hide_settings: e.target.checked })}
          />
        </label>
        <label class="check">
          <span>Compact spacing</span>
          <input
            type="checkbox"
            class="switch"
            .checked=${!!this.config.compact}
            @change=${(e) => this._update({ compact: e.target.checked })}
          />
        </label>
      </div>
    `;
  }
};
be.styles = ke`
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
Fe([
  Y({ attribute: !1 })
], be.prototype, "hass", 2);
Fe([
  Y({ attribute: !1 })
], be.prototype, "config", 2);
be = Fe([
  He("schedule-studio-card-editor")
], be);
const Le = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], Gt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], Zt = [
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
function L(e) {
  if (!e) return null;
  const t = e.trim();
  if (!/^\d{1,2}:\d{2}$/.test(t)) return null;
  const [s, a] = t.split(":"), i = Number(s), n = Number(a);
  return i < 0 || i > 23 || n < 0 || n > 59 ? null : i * 60 + n;
}
function j(e) {
  const t = Math.max(0, Math.min(1439, Math.round(e))), s = String(Math.floor(t / 60)).padStart(2, "0"), a = String(t % 60).padStart(2, "0");
  return `${s}:${a}`;
}
function Ke(e) {
  return e.fade_type === "fast" || e.fade_duration <= 0 ? 0 : e.fade_duration;
}
function ot(e) {
  return e <= 0 ? { fade_type: "fast", fade_duration: 0 } : { fade_type: "slow", fade_duration: e };
}
function ae(e, t) {
  return e <= 0 ? t != null ? `Instant (${t}s)` : "Instant" : e < 1 ? `${Math.round(e * 60)}s` : `${e} min`;
}
function ce(e) {
  const t = Math.max(1500, Math.min(9e3, e));
  if (t <= 6500) {
    const n = (t - 1500) / 5e3, o = Math.round(255 - Math.max(0, n - 0.65) * 40), d = Math.round(120 + Math.min(1, n * 1.35) * 125), r = Math.round(35 + Math.pow(n, 1.35) * 220);
    return `${o}, ${d}, ${r}`;
  }
  const s = (t - 6500) / 2500, a = Math.round(241 - s * 70), i = Math.round(245 - s * 35);
  return `${a}, ${i}, 255`;
}
function yt(e, t) {
  return e.kelvin_range_override && typeof e.kelvin_min == "number" && typeof e.kelvin_max == "number" && e.kelvin_min < e.kelvin_max ? {
    min: Math.max(1e3, Math.min(9900, Math.round(e.kelvin_min))),
    max: Math.max(1100, Math.min(1e4, Math.round(e.kelvin_max))),
    isOverride: !0
  } : t && t.workable_min < t.workable_max ? {
    min: t.workable_min,
    max: t.workable_max,
    isOverride: !1
  } : { min: 2e3, max: 6500, isOverride: !1 };
}
function Qt(e, t, s) {
  const a = new Map(s.map((n) => [n.entity_id, n])), i = [];
  for (const n of t) {
    const o = a.get(n);
    !o || !(o.has_kelvin_bounds ?? o.supports_color_temp) || (e < o.min_color_temp_kelvin || e > o.max_color_temp_kelvin) && i.push(o);
  }
  return i;
}
function es(e, t) {
  const s = L(t.morning) ?? 300, a = L(t.afternoon) ?? 720, i = L(t.evening) ?? 960, n = L(t.night) ?? 1260, o = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const d of e) {
    const r = L(d.resolved_start_time ?? d.time) ?? 0;
    let c = "night";
    r >= s && r < a ? c = "morning" : r >= a && r < i ? c = "afternoon" : r >= i && r < n && (c = "evening"), o[c].items.push(d);
  }
  for (const d of Object.values(o))
    d.items.sort(
      (r, c) => (L(r.resolved_start_time ?? r.time) ?? 0) - (L(c.resolved_start_time ?? c.time) ?? 0)
    );
  return [o.morning, o.afternoon, o.evening, o.night].filter(
    (d) => d.items.length > 0
  );
}
function Je(e) {
  const [t, s, a] = e.split("-").map(Number);
  return new Date(Date.UTC(t, (s || 1) - 1, a || 1));
}
function ts(e) {
  const t = e.getUTCFullYear(), s = String(e.getUTCMonth() + 1).padStart(2, "0"), a = String(e.getUTCDate()).padStart(2, "0");
  return `${t}-${s}-${a}`;
}
function ne(e) {
  if (!e || e.length < 10) return "";
  const t = Je(e);
  return `${t.getUTCDate()} ${Zt[t.getUTCMonth()]}`;
}
function Me(e, t) {
  const s = Je(e);
  return s.setUTCDate(s.getUTCDate() + t), ts(s);
}
function Ve(e) {
  return Gt[Je(e).getUTCDay()];
}
function xt(e) {
  const t = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const a = Me(e, s);
    t.set(Ve(a), { iso: a, isToday: s === 0 });
  }
  return Le.map((s) => {
    const a = t.get(s.key) ?? { iso: e, isToday: !1 };
    return {
      ...s,
      iso: a.iso,
      isToday: a.isToday,
      shortDate: ne(a.iso)
    };
  });
}
function ss(e, t, s) {
  const a = t == null ? void 0 : t[s];
  return a ? { sunrise: a.sunrise, sunset: a.sunset } : { sunrise: e.sunrise, sunset: e.sunset };
}
function Ee(e, t, s, a, i, n, o, d, r, c = !0) {
  if (e === "time")
    return L(
      c ? d ?? t : t || d
    );
  if (!r)
    return L(d ?? t);
  const g = L(e === "sunrise" ? r.sunrise : r.sunset);
  if (g === null) return L(d ?? t);
  const m = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let _ = Math.max(0, Math.min(1439, g + m));
  const x = a ? L(i) : null, u = n ? L(o) : null;
  return x !== null && u !== null && x > u || (x !== null && _ < x && (_ = x), u !== null && _ > u && (_ = u)), _;
}
function is(e, t, s, a, i) {
  const o = xt(s).find((u) => u.key === t), d = (o == null ? void 0 : o.iso) ?? s, r = Me(d, -1), c = Ve(r), g = i == null ? void 0 : i[d], m = (i == null ? void 0 : i[r]) ?? g, _ = /* @__PURE__ */ new Set();
  for (const u of a)
    u.days.includes(t) && (_.add(u.schedule_a_id), _.add(u.schedule_b_id));
  const x = [];
  for (const u of e) {
    if (!u.enabled) continue;
    const S = d === s || !u.away_jitter_start_min, z = d === s || !u.away_jitter_off_min, O = Ee(
      u.trigger_type,
      u.time,
      u.sun_offset,
      u.has_earliest,
      u.earliest_time,
      u.has_latest,
      u.latest_time,
      u.resolved_start_time,
      g,
      S
    );
    if (O === null) continue;
    const C = u.has_off_time && u.action === "on" ? Ee(
      u.off_trigger_type,
      u.off_time,
      u.off_sun_offset,
      u.off_has_earliest,
      u.off_earliest_time,
      u.off_has_latest,
      u.off_latest_time,
      u.resolved_off_time,
      g,
      z
    ) : null, w = C !== null && C < O, M = C !== null ? Ee(
      u.trigger_type,
      u.time,
      u.sun_offset,
      u.has_earliest,
      u.earliest_time,
      u.has_latest,
      u.latest_time,
      u.resolved_start_time,
      m,
      !u.away_jitter_start_min
    ) : null, p = C !== null && M !== null && C < M, v = u.fade_type === "slow" ? Math.max(0, u.fade_duration) : 0, f = u.is_one_off ? u.one_off_date === d : u.days.includes(t), y = p && (u.is_one_off ? u.one_off_date === r : u.days.includes(c)), $ = u.is_one_off ? ne(u.one_off_date) : "", I = _.has(u.id), k = u.is_one_off ? null : u.next_override ?? null, b = u.trigger_type === "sunrise" || u.trigger_type === "sunset" ? `${u.trigger_type === "sunrise" ? "Sunrise" : "Sunset"}${u.sun_offset === 0 ? "" : u.sun_offset > 0 ? ` +${u.sun_offset}m` : ` ${u.sun_offset}m`}` : "", R = d === s ? u.away_jitter_start_min ?? 0 : 0, D = !!(u.skip_active && u.skip_mode === "cycle" && u.skip_date === d), T = !!(u.skip_active && (u.skip_mode === "off_only" && u.skip_date === d || u.skip_mode === "cycle" && u.skip_date === r)), N = !!(k && k.mode === "cycle" && k.for_date === d), K = !!(k && (k.mode === "cycle" && k.for_date === r || k.mode === "off_only" && k.for_date === d)), A = !!(k && k.mode === "off_only" && k.for_date === d && C !== null);
    if (y && !K && C !== null && C > 0) {
      const B = C / 1440 * 100, H = v > 0 ? Math.min(B, v / 1440 * 100) : 0;
      x.push({
        key: `${u.id}_tail`,
        schedule: u,
        leftPct: 0,
        widthPct: B,
        fadeInPct: 0,
        fadeOutPct: H,
        isSpan: !0,
        isOvernightHead: !1,
        isOvernightTail: !0,
        hasConflict: I,
        oneOffLabel: $,
        timeRangeLabel: `00:00 → ${j(C)}`,
        startMin: M ?? O,
        offMin: C,
        targetDateIso: r,
        viewDateIso: d,
        isSkippedDay: T,
        sunTriggerLabel: "",
        awayJitterMin: 0
      });
    }
    if (f && !N) {
      const B = O / 1440 * 100;
      let H = C, J = w, W = !1;
      if (A && k) {
        const V = L(k.off_time);
        V !== null && (H = V, J = k.off_date !== d || V < O, W = !0);
      }
      if (H !== null) {
        const V = J ? 1440 : Math.max(O + 15, H), q = Math.max(1.2, (V - O) / 1440 * 100), Te = v > 0 ? Math.min(q, v / 1440 * 100) : 0, Oe = !J && v > 0 ? Math.min(q, v / 1440 * 100) : 0;
        x.push({
          key: `${u.id}_head`,
          schedule: u,
          leftPct: B,
          widthPct: Math.min(100 - B, q),
          fadeInPct: Te,
          fadeOutPct: Oe,
          isSpan: !0,
          isOvernightHead: J,
          isOvernightTail: !1,
          hasConflict: I,
          oneOffLabel: $,
          isOneTimeOverride: W,
          timeRangeLabel: `${j(O)} → ${j(H)}${J ? " (+1d)" : ""}`,
          startMin: O,
          offMin: H,
          targetDateIso: d,
          viewDateIso: d,
          isSkippedDay: D || !!(u.skip_active && u.skip_mode === "off_only" && u.skip_date === d),
          sunTriggerLabel: b,
          awayJitterMin: R
        });
      } else {
        const V = Math.max(20, v), q = Math.min(100 - B, V / 1440 * 100);
        x.push({
          key: `${u.id}_pt`,
          schedule: u,
          leftPct: B,
          widthPct: q,
          fadeInPct: u.action === "on" && v > 0 ? q : 0,
          fadeOutPct: u.action === "off" && v > 0 ? q : 0,
          isSpan: !1,
          isOvernightHead: !1,
          isOvernightTail: !1,
          hasConflict: I,
          oneOffLabel: $,
          timeRangeLabel: `${j(O)}${v > 0 ? ` (${ae(v)} fade)` : ""}`,
          startMin: O,
          offMin: null,
          targetDateIso: d,
          viewDateIso: d,
          isSkippedDay: D,
          sunTriggerLabel: b,
          awayJitterMin: R
        });
      }
    }
    if (k) {
      const B = k.mode === "cycle" ? L(k.start_time) : null, H = k.off_time ? L(k.off_time) : null;
      if (k.mode === "cycle" && k.start_date === d && B !== null) {
        const J = B / 1440 * 100;
        if (H !== null && k.off_date) {
          const W = k.off_date !== k.start_date || H < B, V = W ? 1440 : Math.max(B + 15, H), q = Math.max(1.2, (V - B) / 1440 * 100), Te = v > 0 ? Math.min(q, v / 1440 * 100) : 0, Oe = !W && v > 0 ? Math.min(q, v / 1440 * 100) : 0;
          x.push({
            key: `${u.id}_ov_head`,
            schedule: u,
            leftPct: J,
            widthPct: Math.min(100 - J, q),
            fadeInPct: Te,
            fadeOutPct: Oe,
            isSpan: !0,
            isOvernightHead: W,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${j(B)} → ${j(H)}${W ? " (+1d)" : ""}`,
            startMin: B,
            offMin: H,
            targetDateIso: k.for_date,
            viewDateIso: d,
            isSkippedDay: !1,
            sunTriggerLabel: "",
            awayJitterMin: 0
          });
        } else {
          const W = Math.max(20, v), V = Math.min(100 - J, W / 1440 * 100);
          x.push({
            key: `${u.id}_ov_pt`,
            schedule: u,
            leftPct: J,
            widthPct: V,
            fadeInPct: u.action === "on" && v > 0 ? V : 0,
            fadeOutPct: u.action === "off" && v > 0 ? V : 0,
            isSpan: !1,
            isOvernightHead: !1,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${j(B)}${v > 0 ? ` (${ae(v)} fade)` : ""}`,
            startMin: B,
            offMin: null,
            targetDateIso: k.for_date,
            viewDateIso: d,
            isSkippedDay: !1,
            sunTriggerLabel: "",
            awayJitterMin: 0
          });
        }
      }
      if (H !== null && H > 0 && k.off_date === d && (k.mode === "cycle" && k.off_date !== k.start_date || k.mode === "off_only" && k.off_date !== k.for_date)) {
        const J = H / 1440 * 100, W = v > 0 ? Math.min(J, v / 1440 * 100) : 0;
        x.push({
          key: `${u.id}_ov_tail`,
          schedule: u,
          leftPct: 0,
          widthPct: J,
          fadeInPct: 0,
          fadeOutPct: W,
          isSpan: !0,
          isOvernightHead: !1,
          isOvernightTail: !0,
          hasConflict: !1,
          oneOffLabel: "",
          isOneTimeOverride: !0,
          timeRangeLabel: `00:00 → ${j(H)}`,
          startMin: B ?? M ?? O,
          offMin: H,
          targetDateIso: k.for_date,
          viewDateIso: d,
          isSkippedDay: !1,
          sunTriggerLabel: "",
          awayJitterMin: 0
        });
      }
    }
  }
  return x.sort((u, S) => u.leftPct - S.leftPct || u.schedule.name.localeCompare(S.schedule.name)), x;
}
function F(e, t, s) {
  return Math.max(t, Math.min(s, e));
}
function rt(e) {
  const t = Math.max(0, Math.round(e)), s = Math.floor(t / 60), a = t % 60;
  return s === 0 ? `${a}m` : a === 0 ? `${s}h` : `${s}h ${a}m`;
}
function X(e, t, s, a) {
  if (s !== "edit" || e !== "sunrise" && e !== "sunset")
    return { minutes: F(t, 0, 1435), clamped: !1, sunTag: "" };
  const i = L(e === "sunrise" ? a.sunrise : a.sunset);
  if (i === null)
    return { minutes: F(t, 0, 1435), clamped: !1, sunTag: "" };
  const n = Math.max(0, i - 180), o = Math.min(1435, i + 180), d = F(t, n, o), r = t < i - 180 || t > i + 180, c = Math.round(d - i), g = e === "sunrise" ? "Sunrise" : "Sunset", m = c === 0 ? "" : c > 0 ? ` +${c}m` : ` ${c}m`;
  return {
    minutes: d,
    clamped: r,
    sunTag: `${g}${m}${r ? " (max)" : ""}`
  };
}
function $t(e, t, s, a) {
  return t === "edit" ? s ? e.isOvernightTail ? { canStart: !1, canEnd: !0, canMove: !1, isMidCycleOffOnly: !1 } : e.isOvernightHead ? { canStart: !0, canEnd: !1, canMove: !0, isMidCycleOffOnly: !1 } : e.isSpan ? { canStart: !0, canEnd: !0, canMove: !0, isMidCycleOffOnly: !1 } : { canStart: !1, canEnd: !1, canMove: !0, isMidCycleOffOnly: !1 } : {
    canStart: !1,
    canEnd: !1,
    canMove: !1,
    isMidCycleOffOnly: !1,
    reason: "Switch to Move once to adjust times"
  } : e.schedule.is_one_off ? {
    canStart: !1,
    canEnd: !1,
    canMove: !1,
    isMidCycleOffOnly: !1,
    reason: "One-Off schedule — switch to Edit schedule to move"
  } : e.schedule.next_run_leg === "off" && e.schedule.has_off_time && e.schedule.action === "on" && (e.viewDateIso === a || e.isOvernightTail && e.targetDateIso === Me(a, -1)) ? e.isOvernightHead ? {
    canStart: !1,
    canEnd: !1,
    canMove: !1,
    isMidCycleOffOnly: !0,
    reason: "Mid-cycle — switch to tomorrow to drag Auto-Off"
  } : { canStart: !1, canEnd: !0, canMove: !1, isMidCycleOffOnly: !0 } : e.isOvernightTail ? e.targetDateIso < a ? {
    canStart: !1,
    canEnd: !1,
    canMove: !1,
    isMidCycleOffOnly: !1,
    reason: "Started yesterday — switch to Edit schedule"
  } : { canStart: !1, canEnd: !0, canMove: !1, isMidCycleOffOnly: !1 } : e.isOvernightHead ? { canStart: !0, canEnd: !1, canMove: !0, isMidCycleOffOnly: !1 } : e.isSpan ? { canStart: !0, canEnd: !0, canMove: !0, isMidCycleOffOnly: !1 } : { canStart: !1, canEnd: !1, canMove: !0, isMidCycleOffOnly: !1 };
}
function lt(e, t, s, a, i, n = 5) {
  const o = (w) => Math.round(w / n) * n, d = o(s), r = e.schedule, c = r.fade_type === "slow" ? Math.max(0, r.fade_duration) : 0;
  let g = e.startMin, m = e.offMin, _ = !1, x = "", u = e.startMin;
  if (e.isOvernightTail && e.offMin !== null) {
    const w = o(e.offMin + s), M = Math.max(15, e.startMin - 15), p = X(
      r.off_trigger_type,
      F(w, 5, Math.min(1435, M)),
      a,
      i
    );
    m = F(p.minutes, 5, Math.min(1435, M)), _ = p.clamped, x = p.sunTag, u = m;
  } else if (e.isOvernightHead && e.offMin !== null)
    if (t === "start") {
      const w = Math.min(1435, e.offMin + 15), M = o(e.startMin + s), p = X(
        r.trigger_type,
        F(M, w, 1435),
        a,
        i
      );
      g = F(p.minutes, w, 1435), _ = p.clamped, x = p.sunTag, u = g;
    } else {
      const w = Math.max(-e.offMin + 5, -e.startMin + e.offMin + 15), M = 1435 - e.startMin, p = F(d, w, M), v = X(r.trigger_type, e.startMin + p, a, i), f = v.minutes - e.startMin;
      g = v.minutes, m = F(e.offMin + f, 5, g - 15), _ = v.clamped, x = v.sunTag, u = g;
    }
  else if (e.isSpan && e.offMin !== null)
    if (t === "start") {
      const w = o(e.startMin + s), M = Math.max(0, e.offMin - 15), p = X(
        r.trigger_type,
        F(w, 0, M),
        a,
        i
      );
      g = F(p.minutes, 0, M), _ = p.clamped, x = p.sunTag, u = g;
    } else if (t === "end") {
      const w = o(e.offMin + s), M = Math.min(1435, e.startMin + 15), p = X(
        r.off_trigger_type,
        F(w, M, 1435),
        a,
        i
      );
      m = F(p.minutes, M, 1435), _ = p.clamped, x = p.sunTag, u = m;
    } else {
      const w = Math.max(15, e.offMin - e.startMin), M = F(o(e.startMin + s), 0, 1435 - w), p = X(r.trigger_type, M, a, i);
      let v = F(p.minutes, 0, 1435 - w), f = v + w;
      if (_ = p.clamped, x = p.sunTag, a === "edit" && (r.off_trigger_type === "sunrise" || r.off_trigger_type === "sunset")) {
        const y = X(r.off_trigger_type, f, a, i);
        y.clamped && (f = y.minutes, v = F(f - w, 0, f - 15), _ = !0);
      }
      g = v, m = f, u = g;
    }
  else {
    const w = F(o(e.startMin + s), 0, 1435), M = X(r.trigger_type, w, a, i);
    g = M.minutes, _ = M.clamped, x = M.sunTag, u = g;
  }
  let S, z, O, C;
  if (e.isOvernightTail && m !== null)
    S = 0, z = Math.max(1.2, m / 1440 * 100), O = `00:00 → ${j(m)}`, C = `${x ? `${x} · ` : ""}Auto-Off ${j(m)}`;
  else if (e.isOvernightHead && m !== null) {
    S = g / 1440 * 100, z = Math.max(1.2, (1440 - g) / 1440 * 100);
    const w = 1440 - g + m;
    O = `${j(g)} → ${j(m)} (+1d)`, C = `${x ? `${x} · ` : ""}${j(g)} → ${j(m)} (+1d · ${rt(w)})`;
  } else if (e.isSpan && m !== null) {
    S = g / 1440 * 100;
    const w = Math.max(g + 15, m);
    z = Math.min(100 - S, Math.max(1.2, (w - g) / 1440 * 100)), O = `${j(g)} → ${j(m)}`, C = `${x ? `${x} · ` : ""}${O} (${rt(m - g)})`;
  } else {
    S = g / 1440 * 100;
    const w = Math.max(20, c);
    z = Math.min(100 - S, w / 1440 * 100), O = `${j(g)}${c > 0 ? ` (${ae(c)} fade)` : ""}`, C = `${x ? `${x} · ` : ""}${O}`;
  }
  return {
    startMin: g,
    offMin: m,
    leftPct: S,
    widthPct: z,
    guidePct: u / 1440 * 100,
    tooltip: C,
    timeRangeLabel: O,
    clampedSunLimit: _,
    changed: g !== e.startMin || m !== e.offMin
  };
}
function as(e, t, s) {
  const a = structuredClone(e.schedule);
  if (a.trigger_type === "sunrise" || a.trigger_type === "sunset") {
    const i = L(a.trigger_type === "sunrise" ? s.sunrise : s.sunset);
    i !== null && (a.sun_offset = F(Math.round(t.startMin - i), -180, 180));
  } else
    a.time = j(t.startMin);
  if (a.has_off_time && a.action === "on" && t.offMin !== null)
    if (a.off_trigger_type === "sunrise" || a.off_trigger_type === "sunset") {
      const i = L(
        a.off_trigger_type === "sunrise" ? s.sunrise : s.sunset
      );
      i !== null && (a.off_sun_offset = F(Math.round(t.offMin - i), -180, 180));
    } else
      a.off_time = j(t.offMin);
  return a;
}
function ns(e, t, s) {
  if (s && t.offMin !== null)
    return {
      schedule_id: e.schedule.id,
      for_date: e.viewDateIso,
      off_time: j(t.offMin)
    };
  const a = {
    schedule_id: e.schedule.id,
    for_date: e.targetDateIso,
    start_time: j(t.startMin)
  };
  return e.schedule.has_off_time && e.schedule.action === "on" && t.offMin !== null && (a.off_time = j(t.offMin)), a;
}
function os(e, t) {
  if (!(e != null && e.enabled) || !e.activity_enabled || e.activity_entities.length === 0)
    return [];
  const s = e.activity_start_type === "sunset" ? L(t.sunset) : L(e.activity_start_time), a = L(e.activity_end_time);
  if (s === null || a === null || s === a) return [];
  const i = `${j(s)}–${j(a)}`;
  return a > s ? [
    {
      leftPct: s / 1440 * 100,
      widthPct: (a - s) / 1440 * 100,
      label: i
    }
  ] : [
    { leftPct: 0, widthPct: a / 1440 * 100, label: i },
    { leftPct: s / 1440 * 100, widthPct: (1440 - s) / 1440 * 100, label: i }
  ];
}
function oe(e, t) {
  return {
    id: "",
    name: "",
    enabled: !0,
    is_one_off: !1,
    one_off_date: t,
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
    color_temp: e.presets.warm ?? 3e3,
    include_already_on: !0,
    entities: [],
    floors: [],
    areas: [],
    exclude_entities: []
  };
}
const rs = [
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
function wt(e, t) {
  if (!t) return !0;
  for (const s of rs)
    if (JSON.stringify(e[s]) !== JSON.stringify(t[s]))
      return !0;
  return !1;
}
function We(e, t) {
  const s = new Set(e.exclude_entities ?? []), a = new Set(e.floors ?? []), i = new Set(e.areas ?? []), n = [], o = /* @__PURE__ */ new Set();
  for (const d of e.entities ?? [])
    d && !s.has(d) && !o.has(d) && (o.add(d), n.push(d));
  if (a.size > 0 || i.size > 0)
    for (const d of t)
      s.has(d.entity_id) || o.has(d.entity_id) || (d.floor_id && a.has(d.floor_id) || d.area_id && i.has(d.area_id)) && (o.add(d.entity_id), n.push(d.entity_id));
  return n;
}
function qe(e, t) {
  const s = (e.resolved_entities ?? We(e, t)).length, a = `${s} device${s === 1 ? "" : "s"}`, i = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const r of t)
    r.floor_id && r.floor_name && i.set(r.floor_id, r.floor_name), r.area_id && r.area_name && n.set(r.area_id, r.area_name);
  const o = [
    ...(e.floors ?? []).map((r) => i.get(r) ?? r),
    ...(e.areas ?? []).map((r) => n.get(r) ?? r)
  ];
  return o.length === 0 ? a : `${o.length <= 2 ? o.join(", ") : `${o.slice(0, 2).join(", ")} +${o.length - 2}`} · ${a}`;
}
function kt(e) {
  var a, i;
  const t = [];
  return e.name.trim() || t.push({ field: "name", message: "Enter a schedule name" }), !e.is_one_off && e.days.length === 0 && t.push({ field: "days", message: "Pick at least 1 day" }), e.entities.length > 0 || (((a = e.floors) == null ? void 0 : a.length) ?? 0) > 0 || (((i = e.areas) == null ? void 0 : i.length) ?? 0) > 0 || t.push({ field: "entities", message: "Select at least 1 device, room, or floor" }), t;
}
const ls = [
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
function St() {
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
function Mt(e, t, s) {
  if (!e) return "";
  const a = [];
  if (e.randomize_enabled && a.push(`±${e.randomize_window_min}m random times`), e.activity_enabled && e.activity_entities.length > 0) {
    const i = e.activity_start_type === "sunset" ? `Sunset${s ? ` (${s})` : ""}` : e.activity_start_time, n = e.activity_entities.length, o = t > 0 ? ` · ${t} active now` : "";
    a.push(
      `Activity ${i} → ${e.activity_end_time} (${n} light${n === 1 ? "" : "s"}${o})`
    );
  }
  return a.length > 0 ? a.join(" · ") : "Enabled (no rules active yet)";
}
function Ne(e, t) {
  for (const s of ls)
    if (JSON.stringify(e[s] ?? null) !== JSON.stringify(t[s] ?? null))
      return !0;
  return !1;
}
function Re(e) {
  const {
    skip_date: t,
    skip_mode: s,
    next_override: a,
    resolved_start_time: i,
    resolved_off_time: n,
    resolved_entities: o,
    away_jitter_start_min: d,
    away_jitter_off_min: r,
    clamp_warning: c,
    next_run: g,
    next_run_leg: m,
    skip_active: _,
    override_active: x,
    ...u
  } = e;
  return {
    ...u,
    floors: e.floors ?? [],
    areas: e.areas ?? [],
    exclude_entities: e.exclude_entities ?? [],
    name: e.name.trim() || "Untitled Schedule"
  };
}
function ye(e, t) {
  const s = L(e);
  if (s === null) return e;
  const a = ((s + t) % 1440 + 1440) % 1440;
  return j(a);
}
function ds(e, t) {
  const s = e.next_override;
  if (!s) return "";
  const a = (n) => n ? t && n === t ? "Today" : t && n === Me(t, 1) ? "Tomorrow" : ne(n) : "";
  return s.mode === "off_only" ? `Off at ${s.off_time} · ${a(s.off_date)}` : `Moved ${s.off_time ? `${s.start_time} → ${s.off_time}` : s.start_time} · ${a(s.start_date)}`;
}
function cs(e) {
  const t = e.resolved_start_time ?? e.time, s = e.resolved_off_time ?? e.off_time;
  return e.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : e.has_off_time && e.action === "on" && s ? `Skipping will suppress the next Start (${t}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${t}.`;
}
function ps(e) {
  return e.domain === "switch" ? "Plug" : e.supports_color_temp ? "CT" : e.supports_color ? "Color" : e.is_dimmable ? "Dim" : "On/Off";
}
function dt(e, t) {
  return t ? e.name.toLowerCase().includes(t) || e.entity_id.toLowerCase().includes(t) || (e.area_name ?? "").toLowerCase().includes(t) || (e.floor_name ?? "").toLowerCase().includes(t) : !0;
}
function ct(e, t, s) {
  return !!(e.floor_id && t.has(e.floor_id) || e.area_id && s.has(e.area_id));
}
function us(e, t, s) {
  const a = !e.available, i = e.available && e.state === "on", n = e.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", o = e.has_kelvin_bounds ? `${e.entity_id} · ${e.min_color_temp_kelvin}–${e.max_color_temp_kelvin} K` : e.entity_id, d = t.inherited ? t.excluded ? `${o} — Excluded from dynamic room/floor (tap to re-include)` : `${o} — Auto-included by room/floor (tap to exclude)` : o;
  return l`
    <button
      type="button"
      class="dp-chip ${t.selected ? "selected" : ""} ${t.excluded ? "excluded" : ""} ${a ? "offline" : ""}"
      ?disabled=${t.readonly}
      @click=${() => s(e)}
      title=${d}
    >
      <span
        class="dp-state-dot ${a ? "offline" : i ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${n} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${e.name}</span>
      ${t.excluded ? l`<span class="dp-chip-tag excluded">Excluded</span>` : a ? l`<span class="dp-chip-tag offline">${t.selected ? "Included · Offline" : "Offline · Tap to add"}</span>` : l`
              <span class="dp-chip-tag">${ps(e)}</span>
              ${t.inherited ? l`<span class="dp-chip-tag auto">Auto</span>` : h}
            `}
    </button>
  `;
}
function hs(e, t, s, a, i, n = !1) {
  const o = s.trim().toLowerCase(), d = [...t.entities], r = [...t.floors], c = [...t.areas], g = [...t.exclude_entities], m = new Set(d), _ = new Set(r), x = new Set(c), u = new Set(g), S = e.devices.devices, z = new Set(S.map((b) => b.entity_id)), O = d.filter((b) => !z.has(b)), C = We(
    {
      entities: d,
      floors: r,
      areas: c,
      exclude_entities: g
    },
    S
  ).length, w = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map();
  for (const b of S)
    b.floor_id && b.floor_name && w.set(b.floor_id, b.floor_name), b.area_id && b.area_name && M.set(b.area_id, b.area_name);
  const p = (b, R, D) => {
    const T = new Set(b), N = new Set(R), K = new Set(
      S.filter((A) => A.floor_id && T.has(A.floor_id) || A.area_id && N.has(A.area_id)).map((A) => A.entity_id)
    );
    return D.filter((A) => K.has(A));
  }, v = (b) => {
    const R = _.has(b), D = R ? r.filter((A) => A !== b) : [...r, b], T = new Set(
      S.filter((A) => A.floor_id === b).map((A) => A.entity_id)
    ), N = R ? d : d.filter((A) => !T.has(A)), K = R ? p(D, c, g) : g.filter((A) => !T.has(A));
    i.onPatchTargets({
      entities: N,
      floors: D,
      areas: c,
      exclude_entities: K
    });
  }, f = (b) => {
    const R = x.has(b), D = R ? c.filter((A) => A !== b) : [...c, b], T = new Set(
      S.filter((A) => A.area_id === b).map((A) => A.entity_id)
    ), N = R ? d : d.filter((A) => !T.has(A)), K = R ? p(r, D, g) : g.filter((A) => !T.has(A));
    i.onPatchTargets({
      entities: N,
      floors: r,
      areas: D,
      exclude_entities: K
    });
  }, y = (b) => {
    const R = b.map((N) => N.entity_id), T = R.length > 0 && R.every((N) => m.has(N)) ? d.filter((N) => !R.includes(N)) : [...d, ...R.filter((N) => !m.has(N))];
    i.onPatchTargets({
      entities: T,
      floors: r,
      areas: c,
      exclude_entities: g.filter((N) => !R.includes(N))
    });
  }, $ = (b) => {
    if (ct(b, _, x)) {
      const T = u.has(b.entity_id) ? g.filter((N) => N !== b.entity_id) : [...g, b.entity_id];
      i.onPatchTargets({
        entities: d.filter((N) => N !== b.entity_id),
        floors: r,
        areas: c,
        exclude_entities: T
      });
      return;
    }
    const D = m.has(b.entity_id) ? d.filter((T) => T !== b.entity_id) : [...d, b.entity_id];
    i.onPatchTargets({
      entities: D,
      floors: r,
      areas: c,
      exclude_entities: g.filter((T) => T !== b.entity_id)
    });
  }, I = d.length > 0 || r.length > 0 || c.length > 0, k = (b, R) => {
    const D = b.devices.filter((K) => dt(K, o));
    if (D.length === 0) return h;
    const T = !!(b.id && x.has(b.id)), N = b.id === null && D.every((K) => m.has(K.entity_id));
    return l`
      <div class="dp-area">
        <div class="dp-area-hdr">
          <span>${b.name}</span>
          ${a ? h : b.id !== null ? R && !T ? l`<span class="dp-chip-tag auto">Via Floor</span>` : l`
                    <button
                      type="button"
                      class="ss-btn ${T ? "tonal" : ""} sm"
                      title="Dynamically include all lights & plugs in ${b.name} (new devices auto-join)"
                      @click=${() => f(b.id)}
                    >
                      <ha-icon icon=${T ? "mdi:check-circle-outline" : "mdi:auto-fix"}></ha-icon>
                      <span>Entire Room</span>
                    </button>
                  ` : D.length > 1 ? l`
                    <button
                      type="button"
                      class="ss-btn sm"
                      @click=${() => y(D)}
                    >
                      ${N ? "Clear" : "All"}
                    </button>
                  ` : h}
        </div>
        <div class="dp-grid">
          ${D.map((K) => {
      const A = ct(K, _, x), B = A && u.has(K.entity_id), H = A && !B || !A && m.has(K.entity_id);
      return us(
        K,
        { selected: H, inherited: A, excluded: B, readonly: a },
        $
      );
    })}
        </div>
      </div>
    `;
  };
  return l`
    <div id="ss-devices-card" class="ed-card ${n ? "invalid" : ""}">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${C})</span>
        </div>
        ${!a && I ? l`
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
            ` : h}
      </div>

      ${r.length > 0 || c.length > 0 ? l`
            <div class="dp-dynamic-bar">
              <span class="sc-meta" style="font-weight:600;">Dynamic:</span>
              ${r.map(
    (b) => l`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${a}
                    title="Click to remove dynamic floor"
                    @click=${() => v(b)}
                  >
                    <ha-icon icon="mdi:floor-plan"></ha-icon>
                    <span>${w.get(b) ?? b}</span>
                    ${a ? h : l`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${c.map(
    (b) => l`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${a}
                    title="Click to remove dynamic room"
                    @click=${() => f(b)}
                  >
                    <ha-icon icon="mdi:home-outline"></ha-icon>
                    <span>${M.get(b) ?? b}</span>
                    ${a ? h : l`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${g.length > 0 ? l`
                    <span class="dp-chip-tag excluded">
                      ${g.length} excluded
                    </span>
                  ` : h}
            </div>
          ` : h}

      <input
        class="ed-input"
        type="search"
        placeholder="Search lights, plugs, rooms…"
        .value=${s}
        @input=${(b) => i.onSearch(b.target.value)}
      />

      ${O.length > 0 ? l`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${O.map(
    (b) => l`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${a}
                      @click=${() => i.onPatchTargets({
      entities: d.filter((R) => R !== b),
      floors: r,
      areas: c,
      exclude_entities: g
    })}
                      title="Click to remove from schedule"
                    >
                      <ha-icon icon="mdi:help-circle-outline" style="--mdc-icon-size:16px;"></ha-icon>
                      <span>${b}</span>
                      <span class="dp-chip-tag offline">Included · Hidden/Missing</span>
                    </button>
                  `
  )}
              </div>
            </div>
          ` : h}

      ${S.length === 0 ? l`<div class="ss-empty">No lights or smart plugs discovered.</div>` : e.devices.grouping === "floor" ? e.devices.groups.map((b) => {
    if (b.areas.flatMap((T) => T.devices).filter((T) => dt(T, o)).length === 0) return h;
    const D = !!(b.id && _.has(b.id));
    return l`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${b.name}</span>
                    ${!a && b.id !== null ? l`
                          <button
                            type="button"
                            class="ss-btn ${D ? "tonal" : ""} sm"
                            title="Dynamically include all lights & plugs on ${b.name} (new devices auto-join)"
                            @click=${() => v(b.id)}
                          >
                            <ha-icon icon=${D ? "mdi:check-circle-outline" : "mdi:floor-plan"}></ha-icon>
                            <span>Entire Floor</span>
                          </button>
                        ` : h}
                  </div>
                  ${b.areas.map((T) => k(T, D))}
                </div>
              `;
  }) : e.devices.groups.map((b) => k(b, !1))}
    </div>
  `;
}
const gs = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function fs(e, t) {
  const s = e.is_one_off ? e.one_off_date ? `One-Off (${ne(e.one_off_date)})` : "One-Off" : e.days.length === 7 ? "Every day" : e.days.length === 5 && !e.days.includes("sat") && !e.days.includes("sun") ? "Weekdays" : e.days.length === 2 && e.days.includes("sat") && e.days.includes("sun") ? "Weekends" : e.days.length === 0 ? "No days selected" : `${e.days.length} days/wk`, a = (d, r, c) => d === "time" ? r || "--:--" : `${d === "sunrise" ? "Sunrise" : "Sunset"}${c === 0 ? "" : c > 0 ? `+${c}m` : `${c}m`}`, i = a(e.trigger_type, e.time, e.sun_offset), n = e.action === "on" && e.has_off_time ? `${i} → ${a(e.off_trigger_type, e.off_time, e.off_sun_offset)}` : i, o = qe(e, t.devices.devices);
  return `${s} · ${n} · ${o}`;
}
function pt(e, t) {
  const s = e.prefix === "off", a = e.allowSun || e.triggerType !== "time", i = (r, c, g) => t({ [s ? c : r]: g }), n = e.hasEarliest ? L(e.earliestTime) : null, o = e.hasLatest ? L(e.latestTime) : null, d = n !== null && o !== null && n > o;
  return l`
    ${a ? l`
          <div class="ss-seg equal">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([r, c, g]) => l`
                <button
                  type="button"
                  class="ss-seg-btn ${e.triggerType === r ? "active amber" : ""}"
                  ?disabled=${e.readonly}
                  @click=${() => i("trigger_type", "off_trigger_type", r)}
                >
                  <ha-icon icon=${g}></ha-icon>
                  <span>${c}</span>
                </button>
              `
  )}
          </div>
        ` : h}

    ${e.triggerType === "time" ? l`
          <div class="ed-field">
            <label>${s ? "Auto-Off Time" : "Start Time"}</label>
            <input
              class="ed-input"
              type="time"
              .value=${e.time}
              ?disabled=${e.readonly}
              @change=${(r) => i("time", "off_time", r.target.value)}
            />
          </div>
        ` : l`
          <div class="ed-field">
            <div class="ed-inline">
              <label>Offset from ${e.triggerType}</label>
              <strong>${e.sunOffset > 0 ? `+${e.sunOffset}` : e.sunOffset} min</strong>
            </div>
            <input
              class="ss-range"
              type="range"
              min="-180"
              max="180"
              step="5"
              .value=${String(e.sunOffset)}
              ?disabled=${e.readonly}
              @input=${(r) => i("sun_offset", "off_sun_offset", Number(r.target.value))}
            />
          </div>

          <div class="ed-two-col">
            <div class="ed-field">
              <label class="st-toggle-row">
                <span>Not Before</span>
                <input
                  type="checkbox"
                  class="ss-switch"
                  .checked=${e.hasEarliest}
                  ?disabled=${e.readonly}
                  @change=${(r) => {
    const c = r.target.checked;
    e.prefix === "start" ? t({
      has_earliest: c,
      ...c ? { earliest_time: e.earliestTime || "16:00" } : {}
    }) : t({
      off_has_earliest: c,
      ...c ? { off_earliest_time: e.earliestTime || "16:00" } : {}
    });
  }}
                />
              </label>
              ${e.hasEarliest ? l`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${e.earliestTime || "16:00"}
                      ?disabled=${e.readonly}
                      @change=${(r) => i(
    "earliest_time",
    "off_earliest_time",
    r.target.value || "16:00"
  )}
                    />
                  ` : h}
            </div>

            <div class="ed-field">
              <label class="st-toggle-row">
                <span>Not After</span>
                <input
                  type="checkbox"
                  class="ss-switch"
                  .checked=${e.hasLatest}
                  ?disabled=${e.readonly}
                  @change=${(r) => {
    const c = r.target.checked;
    e.prefix === "start" ? t({
      has_latest: c,
      ...c ? { latest_time: e.latestTime || "20:30" } : {}
    }) : t({
      off_has_latest: c,
      ...c ? { off_latest_time: e.latestTime || "20:30" } : {}
    });
  }}
                />
              </label>
              ${e.hasLatest ? l`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${e.latestTime || "20:30"}
                      ?disabled=${e.readonly}
                      @change=${(r) => i(
    "latest_time",
    "off_latest_time",
    r.target.value || "20:30"
  )}
                    />
                  ` : h}
            </div>
          </div>

          ${d ? l`
                <div class="ss-banner amber">
                  <div class="ss-banner-main">
                    <ha-icon icon="mdi:alert-outline"></ha-icon>
                    <span>Not Before is later than Not After — both clamps will be ignored until fixed.</span>
                  </div>
                </div>
              ` : h}
        `}
  `;
}
function ms(e, t, s, a, i, n = {}) {
  const o = !e.permissions.can_edit, d = !!n.busy, r = !!n.showValidation, c = wt(t, s), g = !!(s && t.id), m = kt(t), _ = new Set(r ? m.map((p) => p.field) : []), x = We(t, e.devices.devices), u = new Set(x), S = e.devices.devices.filter((p) => u.has(p.entity_id)), z = S.length > 0 && S.every((p) => p.domain === "switch" || !p.is_dimmable), O = t.action === "off" ? "129, 140, 248" : ce(t.color_temp || 3e3), C = Ke(t), w = ae(C, e.settings.default_transition), M = (p) => {
    const v = Le.map((f) => f.key).filter(
      (f) => f === p ? !t.days.includes(p) : t.days.includes(f)
    );
    i.onPatchDraft({ days: v });
  };
  return l`
    ${o ? l`
          <div class="ss-banner amber" style="margin-bottom:12px;">
            <div class="ss-banner-main">
              <ha-icon icon="mdi:lock-outline"></ha-icon>
              <span>Your household role only permits viewing, toggling, and skipping schedules.</span>
            </div>
          </div>
        ` : h}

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
                .checked=${t.enabled}
                ?disabled=${o}
                @change=${(p) => i.onPatchDraft({ enabled: p.target.checked })}
              />
            </label>
          </div>

          <div class="ed-field">
            <label for="ss-name">Schedule Name</label>
            <input
              id="ss-name"
              class="ed-input ${_.has("name") ? "invalid" : ""}"
              type="text"
              placeholder="e.g. Evening On — Living Room"
              .value=${t.name}
              ?disabled=${o}
              aria-invalid=${_.has("name")}
              @input=${(p) => i.onPatchDraft({ name: p.target.value })}
            />
          </div>

          <div class="ss-seg equal">
            <button
              type="button"
              class="ss-seg-btn ${t.action === "on" ? "active green" : ""}"
              ?disabled=${o}
              @click=${() => i.onPatchDraft({ action: "on" })}
            >
              <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
              <span>Turn On</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${t.action === "off" ? "active amber" : ""}"
              ?disabled=${o}
              @click=${() => i.onPatchDraft({ action: "off", has_off_time: !1 })}
            >
              <ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>
              <span>Turn Off</span>
            </button>
          </div>

          ${g && !o ? l`
                <div class="ss-chip-row ed-divider">
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    ?disabled=${c || d}
                    title=${c ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => i.onPreview(t.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${t.has_off_time && t.action === "on" ? l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${c || d}
                          title=${c ? "Save changes to preview" : "Run Auto-Off leg now"}
                          @click=${() => i.onPreview(t.id, "off")}
                        >
                          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                          <span>Preview Off</span>
                        </button>
                      ` : h}
                  <button
                    type="button"
                    class="ss-btn ghost sm"
                    ?disabled=${d}
                    @click=${() => i.onDuplicate(t.id)}
                  >
                    <ha-icon icon="mdi:content-copy"></ha-icon>
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    class="ss-btn danger sm"
                    style="margin-left:auto;"
                    ?disabled=${d}
                    @click=${() => i.onDelete(t.id)}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon>
                    <span>Delete</span>
                  </button>
                </div>
                ${c ? l`<div class="sc-meta">Save changes before previewing.</div>` : h}
              ` : h}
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
              class="ss-seg-btn ${t.is_one_off ? "" : "active"}"
              ?disabled=${o}
              @click=${() => i.onPatchDraft({ is_one_off: !1 })}
            >
              <ha-icon icon="mdi:repeat"></ha-icon>
              <span>Recurring</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${t.is_one_off ? "active amber" : ""}"
              ?disabled=${o}
              @click=${() => i.onPatchDraft({
    is_one_off: !0,
    one_off_date: t.one_off_date || e.sun_times.date
  })}
            >
              <ha-icon icon="mdi:calendar-today"></ha-icon>
              <span>One-Off</span>
            </button>
          </div>

          ${t.is_one_off ? l`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${t.one_off_date || e.sun_times.date}
                    ?disabled=${o}
                    @change=${(p) => i.onPatchDraft({
    one_off_date: p.target.value || e.sun_times.date
  })}
                  />
                </div>
              ` : l`
                <div id="ss-days-field" class="ed-field">
                  <label>
                    Days
                    ${_.has("days") ? l`<span style="color:rgb(var(--ss-red-rgb));font-weight:600;"> · Pick at least 1</span>` : h}
                  </label>
                  <div class="ed-days">
                    ${Le.map(
    (p) => l`
                        <button
                          type="button"
                          class="ed-day-pill ${t.days.includes(p.key) ? "active" : ""}"
                          ?disabled=${o}
                          aria-label=${p.label}
                          @click=${() => M(p.key)}
                        >
                          ${p.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${pt(
    {
      prefix: "start",
      triggerType: t.trigger_type,
      time: t.time,
      sunOffset: t.sun_offset,
      hasEarliest: t.has_earliest,
      earliestTime: t.earliest_time,
      hasLatest: t.has_latest,
      latestTime: t.latest_time,
      allowSun: e.settings.enable_sun_triggers,
      readonly: o
    },
    i.onPatchDraft
  )}

          ${t.action === "on" ? l`
                <div class="ed-divider">
                  <label class="st-toggle-row">
                    <span class="ed-row-label" style="font-weight:600; color:var(--primary-text-color);">
                      Paired Auto-Off
                    </span>
                    <input
                      type="checkbox"
                      class="ss-switch"
                      .checked=${t.has_off_time}
                      ?disabled=${o}
                      @change=${(p) => i.onPatchDraft({
    has_off_time: p.target.checked,
    off_time: t.off_time || "22:30"
  })}
                    />
                  </label>
                  ${t.has_off_time ? l`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${pt(
    {
      prefix: "off",
      triggerType: t.off_trigger_type,
      time: t.off_time,
      sunOffset: t.off_sun_offset,
      hasEarliest: t.off_has_earliest,
      earliestTime: t.off_earliest_time,
      hasLatest: t.off_has_latest,
      latestTime: t.off_latest_time,
      allowSun: e.settings.enable_sun_triggers,
      readonly: o
    },
    i.onPatchDraft
  )}
                        </div>
                      ` : h}
                </div>
              ` : h}
        </div>

        <!-- Card 3: Lighting & Fade -->
        <div class="ed-card">
          <div class="ed-card-title">
            <ha-icon icon="mdi:brightness-6"></ha-icon>
            <span>Lighting &amp; Fade</span>
          </div>

          ${z ? l`
                <div class="ed-onoff-note">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <span>
                    Selected devices are on/off only — fade, brightness, and colour temperature won't apply.
                  </span>
                </div>
              ` : h}

          ${(() => {
    const p = C <= 0 ? 0 : Math.max(1, Math.round(C)), v = Math.min(100, Math.max(0, p / 60 * 100));
    return l`
              <div class="ed-field ${z ? "ed-dimmed" : ""}">
                <div class="ed-inline">
                  <label>Fade</label>
                  <strong class="ss-tabular">${w}</strong>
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
      ([f, y]) => l`
                      <button
                        type="button"
                        class="ss-seg-btn ${C === f ? f === 0 ? "active" : "active amber" : ""}"
                        ?disabled=${o}
                        @click=${() => i.onPatchDraft(ot(f))}
                      >
                        <span>${y}</span>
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
                  .value=${String(p)}
                  style="background:linear-gradient(90deg, rgb(var(--ss-primary-rgb)) ${v}%, var(--ss-track) ${v}%);"
                  ?disabled=${o}
                  @input=${(f) => i.onPatchDraft(ot(Number(f.target.value)))}
                />
              </div>
            `;
  })()}

          ${t.action === "on" ? l`
                <div class="ed-field ${z ? "ed-dimmed" : ""}">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong class="ss-tabular">${t.brightness}%</strong>
                  </div>
                  <div
                    class="ss-glow-slider ${o ? "disabled" : ""}"
                    style="--glow-rgb: ${O};"
                  >
                    <div class="ss-glow-fill" style="width:${t.brightness}%;"></div>
                    <div class="ss-glow-overlay">
                      <span
                        class="ss-glow-overlay-left"
                        style="color:${t.brightness > 32 ? "#141821" : "var(--primary-text-color)"};"
                      >
                        <ha-icon icon="mdi:brightness-6"></ha-icon>
                        <span>Brightness</span>
                      </span>
                      <span
                        style="color:${t.brightness > 82 ? "#141821" : "var(--primary-text-color)"};"
                      >
                        ${t.brightness}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      step="1"
                      aria-label="Target Brightness"
                      .value=${String(t.brightness)}
                      ?disabled=${o}
                      @input=${(p) => i.onPatchDraft({ brightness: Number(p.target.value) })}
                    />
                  </div>
                </div>

                ${(() => {
    const p = yt(
      e.settings,
      e.devices.kelvin_range
    ), v = Math.min(p.min, t.color_temp), f = Math.max(p.max, t.color_temp), y = Qt(
      t.color_temp,
      x,
      e.devices.devices
    );
    return l`
                    <div class="ed-field ${z ? "ed-dimmed" : ""}">
                      <div class="ed-inline">
                        <label>
                          Colour Temperature
                          <span class="sc-meta">
                            (${p.min}–${p.max} K · ${p.isOverride ? "Override" : "Auto"})
                          </span>
                        </label>
                        <strong class="ss-tabular">
                          <span
                            class="ss-k-dot"
                            style="background:rgb(${O});box-shadow:0 0 8px rgba(${O}, 0.6);"
                          ></span
                          >${t.color_temp} K
                        </strong>
                      </div>
                      <div class="ss-seg equal">
                        ${gs.map(($) => {
      const I = e.settings.presets[$.key], k = t.color_preset === $.key && t.color_temp === I;
      return l`
                            <button
                              type="button"
                              class="ss-seg-btn ${k ? "active amber" : ""}"
                              ?disabled=${o}
                              @click=${() => i.onPatchDraft({ color_preset: $.key, color_temp: I })}
                            >
                              <span>${$.label}</span>
                            </button>
                          `;
    })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(v)}
                        max=${String(f)}
                        step="50"
                        .value=${String(t.color_temp)}
                        ?disabled=${o}
                        @input=${($) => i.onPatchDraft({
      color_preset: "custom",
      color_temp: Number($.target.value)
    })}
                      />
                      ${y.length > 0 ? l`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${y.map(
      ($) => `${$.name} (${$.min_color_temp_kelvin}–${$.max_color_temp_kelvin} K)`
    ).join(", ")}
                            </div>
                          ` : h}
                    </div>
                  `;
  })()}

                <label class="st-toggle-row">
                  <span class="ed-row-label">Include already-on lights (glide smoothly)</span>
                  <input
                    type="checkbox"
                    class="ss-switch"
                    .checked=${t.include_already_on}
                    ?disabled=${o}
                    @change=${(p) => i.onPatchDraft({ include_already_on: p.target.checked })}
                  />
                </label>
              ` : h}
        </div>
      </div>

      <!-- Right Column: Live Lighting Preview + Floor/Area Device Picker -->
      <div class="ed-col">
        <div class="ed-preview-card" style="--glow-rgb: ${O};">
          <div
            class="ed-preview-orb ${t.action === "off" ? "off" : ""}"
            style=${t.action === "on" ? `opacity:${(0.28 + t.brightness / 100 * 0.72).toFixed(2)}; box-shadow:0 0 ${Math.round(t.brightness * 0.34)}px rgba(${O}, ${(0.25 + t.brightness / 100 * 0.5).toFixed(2)});` : ""}
          >
            <ha-icon
              icon=${t.action === "off" ? "mdi:lightbulb-off-outline" : "mdi:lightbulb-on"}
            ></ha-icon>
          </div>
          <div class="ed-preview-body">
            <div class="ed-preview-kicker">Live Schedule Preview</div>
            <div class="ed-preview-spec">
              ${t.action === "off" ? z ? "Turn Off · On/Off only" : `Turn Off · ${w}` : z ? "Turn On · On/Off only" : `${t.brightness}% · ${t.color_temp} K · ${w}`}
            </div>
            <div class="ed-preview-sub">${fs(t, e)}</div>
          </div>
        </div>

        ${hs(
    e,
    {
      entities: t.entities,
      floors: t.floors ?? [],
      areas: t.areas ?? [],
      exclude_entities: t.exclude_entities ?? []
    },
    a,
    o,
    {
      onSearch: i.onDeviceSearch,
      onPatchTargets: (p) => i.onPatchDraft(p)
    },
    _.has("entities")
  )}
      </div>
    </div>

    <div class="ed-actions">
      ${r && m.length > 0 ? l`
            <span class="ed-validation-msg" role="alert">
              <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
              <span>${m.map((p) => p.message).join(" · ")}</span>
            </span>
          ` : l`
            <span class="sc-meta">
              ${c ? "Unsaved changes" : g ? t.name || "Editing schedule" : "New schedule"}
            </span>
          `}
      <div class="ed-actions-btns">
        <button type="button" class="ss-btn" ?disabled=${d} @click=${i.onCancel}>Cancel</button>
        ${o ? h : l`
              <button type="button" class="ss-btn primary" ?disabled=${d} @click=${i.onSave}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>
                  ${d ? "Saving…" : g ? "Save Changes" : "Create Schedule"}
                </span>
              </button>
            `}
      </div>
    </div>
  `;
}
function bs(e) {
  const t = e.resolved_start_time ?? e.time;
  let s = t;
  if (e.trigger_type === "sunrise" || e.trigger_type === "sunset") {
    const a = e.trigger_type === "sunrise" ? "Sunrise" : "Sunset", i = e.sun_offset === 0 ? "" : e.sun_offset > 0 ? `+${e.sun_offset}m` : `${e.sun_offset}m`;
    s = `${a}${i} (${t})`;
  }
  return e.has_off_time && e.action === "on" && e.resolved_off_time ? `${s} → ${e.resolved_off_time}` : s;
}
function vs(e) {
  return e.is_one_off ? e.one_off_date ? `One-Off · ${ne(e.one_off_date)}` : "One-Off" : e.days.length === 7 ? "Every day" : e.days.length === 5 && !e.days.includes("sat") && !e.days.includes("sun") ? "Weekdays" : e.days.length === 2 && e.days.includes("sat") && e.days.includes("sun") ? "Weekends" : e.days.length === 0 ? "No days" : e.days.map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join(" ");
}
function _s(e, t, s) {
  var d;
  const a = es(e.schedules, e.settings.buckets), i = e.schedules.filter((r) => r.enabled).length, n = new Set(
    e.active_fades.map((r) => r.schedule_id).filter((r) => !!r)
  ), o = ((d = e.next_run) == null ? void 0 : d.schedule_id) ?? null;
  return l`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${i} active · ${e.schedules.length} total
        ${e.next_run ? l` · Next: <strong>${e.next_run.schedule_name}</strong>` : h}
      </div>
      ${e.permissions.can_edit ? l`
            <button class="ss-btn primary" @click=${s.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          ` : h}
    </div>

    ${a.length === 0 ? l`
          <div class="ss-empty">
            No schedules yet.
            ${e.permissions.can_edit ? l`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : h}
          </div>
        ` : a.map(
    (r) => l`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr ${r.key}">
                <ha-icon icon=${r.icon}></ha-icon>
                <span>${r.label}</span>
              </div>
              <div class="sc-list">
                ${r.items.map((c) => {
      var w;
      const g = c.action === "off" ? "129, 140, 248" : ce(c.color_temp || 3e3), m = c.enabled ? `--row-rgb: ${g};` : "", _ = c.action === "off" ? "mdi:lightbulb-off-outline" : c.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", x = c.enabled && !c.is_one_off, u = c.enabled && n.has(c.id), S = c.enabled && o === c.id, z = Ke(c), O = z <= 0 ? "Instant" : `${ae(z, e.settings.default_transition)} fade`, C = c.action === "off" ? "Turn Off" : `${c.brightness}% · ${c.color_temp}K`;
      return l`
                    <div class="sc-row ${c.enabled ? "enabled" : "disabled"}" style=${m}>
                      <button class="sc-row-body" @click=${() => s.onEditSchedule(c)}>
                        <span class="sc-icon-badge" aria-hidden="true">
                          <ha-icon icon=${_}></ha-icon>
                        </span>

                        <div class="sc-row-text">
                          <div class="sc-row-title-line">
                            <span class="sc-row-name">${c.name}</span>
                            ${u ? l`<span class="sc-pill"><span class="sc-live-dot"></span>Fading</span>` : S ? l`<span class="sc-pill green">Next up</span>` : h}
                          </div>
                          <div class="sc-row-sub">
                            <span class="sc-row-time">${bs(c)}</span>
                            <span>· ${vs(c)}</span>
                            <span>· ${qe(c, e.devices.devices)}</span>
                            ${c.skip_active ? l`<span class="sc-pill amber">Skipped ${ne(c.skip_date)}</span>` : h}
                            ${c.override_active && c.next_override ? l`<span class="sc-pill">${ds(c, e.sun_times.date)}</span>` : h}
                            ${!c.skip_active && !c.override_active && ((w = e.settings.away_mode) != null && w.enabled) && c.away_jitter_start_min ? l`<span class="sc-pill indigo">
                                  Away ${c.away_jitter_start_min > 0 ? `+${c.away_jitter_start_min}` : c.away_jitter_start_min}m
                                </span>` : h}
                            ${c.clamp_warning ? l`<span class="sc-pill amber">Clamp warning</span>` : h}
                          </div>
                        </div>

                        <div class="sc-specs" aria-hidden="true">
                          <span class="sc-spec-pill">${C}</span>
                          <span class="sc-spec-pill muted">${O}</span>
                        </div>
                      </button>

                      <div class="sc-row-controls">
                        ${x ? l`
                              <button
                                class="sc-skip-btn ${c.skip_active ? "active" : c.override_active ? "override-active" : ""}"
                                title=${c.skip_active ? "Clear skip" : c.override_active ? "Revert one-time move" : "Skip or move next run"}
                                aria-label=${c.skip_active ? `Clear skip for ${c.name}` : c.override_active ? `Revert one-time override for ${c.name}` : `Skip or move next run of ${c.name}`}
                                @click=${(M) => {
        M.stopPropagation(), c.skip_active ? s.onClearSkip(c) : c.override_active ? s.onClearOverride(c) : s.onRequestSkip(c);
      }}
                              >
                                <ha-icon
                                  icon=${c.skip_active ? "mdi:calendar-check" : c.override_active ? "mdi:clock-check-outline" : "mdi:clock-edit-outline"}
                                ></ha-icon>
                                ${c.skip_active || c.override_active ? l`<span>Undo</span>` : h}
                              </button>
                            ` : h}

                        <input
                          type="checkbox"
                          class="ss-switch"
                          .checked=${c.enabled}
                          title=${c.enabled ? "Disable schedule" : "Enable schedule"}
                          aria-label=${`${c.enabled ? "Disable" : "Enable"} ${c.name}`}
                          @click=${(M) => M.stopPropagation()}
                          @change=${() => s.onToggleEnabled(c)}
                        />
                      </div>
                    </div>
                  `;
    })}
              </div>
            </div>
          `
  )}

    ${e.deleted_schedules.length > 0 ? l`
          <div class="sc-drawer">
            <button
              class="sc-drawer-hdr"
              aria-expanded=${t.deletedOpen}
              @click=${s.onToggleDeletedDrawer}
            >
              <span>Deleted Automations (${e.deleted_schedules.length})</span>
              <ha-icon icon=${t.deletedOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
            ${t.deletedOpen ? l`
                  <div class="sc-drawer-body">
                    ${e.permissions.can_admin_actions ? l`
                          <div style="display:flex; justify-content:flex-end;">
                            <button
                              class="ss-btn danger sm"
                              @click=${() => s.onPurgeDeleted()}
                            >
                              <ha-icon icon="mdi:delete-sweep"></ha-icon>
                              <span>Purge All</span>
                            </button>
                          </div>
                        ` : h}
                    ${e.deleted_schedules.map(
    (r) => l`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${r.name}</strong>
                            <div class="sc-meta">${r.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${e.permissions.can_edit ? l`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => s.onRestoreDeleted(r.id)}
                                  >
                                    Restore
                                  </button>
                                ` : h}
                            ${e.permissions.can_admin_actions ? l`
                                  <button
                                    class="ss-btn danger sm"
                                    @click=${() => s.onPurgeDeleted(r.id)}
                                  >
                                    Purge
                                  </button>
                                ` : h}
                          </div>
                        </div>
                      `
  )}
                  </div>
                ` : h}
          </div>
        ` : h}
  `;
}
const ys = [
  { key: "morning", label: "Morning" },
  { key: "afternoon", label: "Afternoon" },
  { key: "evening", label: "Evening" },
  { key: "night", label: "Bedtime" }
], xs = [
  { val: 0, label: "0s Immediate" },
  { val: 1, label: "1s Soft" },
  { val: 2, label: "2s Gentle" }
], $s = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
], ws = [15, 30, 45, 60], ks = [
  { key: "short", label: "15–30m" },
  { key: "normal", label: "20–45m" },
  { key: "long", label: "30–60m" }
];
function Ss(e) {
  return e.color_temp_kelvin ? ` · ${e.color_temp_kelvin} K` : e.white ? " · White" : e.rgbww_color || e.rgbw_color || e.rgb_color || e.xy_color || e.hs_color ? " · Color" : "";
}
function Ms(e) {
  const t = new Date(e);
  if (Number.isNaN(t.getTime())) return e.slice(0, 16);
  const s = String(t.getHours()).padStart(2, "0"), a = String(t.getMinutes()).padStart(2, "0");
  return `${t.getDate()} ${t.toLocaleString("en-GB", { month: "short" })} ${s}:${a}`;
}
function Ts(e, t, s, a = {}) {
  var M;
  const i = !e.permissions.can_admin_actions, n = !!a.busy, o = Ne(t, e.settings), d = Object.entries(e.rescue_lamps), r = t.away_mode ?? St(), c = !!((M = e.settings.away_mode) != null && M.enabled), g = c || !!a.awayConfigOpen, m = Mt(r, 0, e.sun_times.sunset), _ = new Set(e.away_sim_active_entities ?? []), x = new Set(r.excluded_schedule_ids), u = new Set(r.activity_entities), S = new Set(e.devices.devices.map((p) => p.entity_id)), z = r.activity_entities.filter((p) => !S.has(p)), O = (p) => {
    const v = x.has(p) ? r.excluded_schedule_ids.filter((f) => f !== p) : [...r.excluded_schedule_ids, p];
    s.onPatchAwayMode({ excluded_schedule_ids: v });
  }, C = (p) => {
    const v = u.has(p) ? r.activity_entities.filter((f) => f !== p) : [...r.activity_entities, p];
    s.onPatchAwayMode({ activity_entities: v });
  }, w = (p) => {
    var y;
    const v = p.target, f = (y = v.files) == null ? void 0 : y[0];
    v.value = "", f && f.text().then(($) => {
      const I = JSON.parse($);
      if (!I || typeof I != "object" || !Array.isArray(I.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(I);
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
          ` : h}

      <!-- Away Mode -->
      <div class="ed-card" id="ss-away-mode-card">
        <div class="ed-inline">
          <div class="ed-card-title">
            <ha-icon icon="mdi:shield-home-outline"></ha-icon>
            <span>Away Mode</span>
            ${c ? l`<span class="sc-pill indigo">Active</span>` : l`<span class="sc-pill muted">Off</span>`}
          </div>
          <input
            type="checkbox"
            class="ss-switch"
            aria-label="Enable Away Mode"
            .checked=${c}
            ?disabled=${n}
            @change=${(p) => {
    const v = p.target.checked;
    s.onToggleAwayMode(v);
  }}
          />
        </div>
        <div class="sc-meta">
          Randomise daily schedule times and simulate natural room activity while away. Toggles
          immediately and stays synced with <code>switch.schedule_studio_away_mode</code>.
        </div>

        ${g ? l`
              <div class="st-away-panel ${c ? "active" : "paused"}">
                <div class="st-away-panel-hdr">
                  <div class="st-away-panel-hdr-left">
                    <span>When Away Mode is active</span>
                    ${c ? h : l`<span class="sc-pill muted">Paused until turned on</span>`}
                  </div>
                  ${c ? h : l`
                        <button type="button" class="ss-btn ghost sm" @click=${s.onToggleAwayConfig}>
                          <span>Hide</span>
                          <ha-icon icon="mdi:chevron-up"></ha-icon>
                        </button>
                      `}
                </div>

                <label class="st-toggle-row">
                  <span class="ed-row-label">Randomise schedule times</span>
                  <input
                    type="checkbox"
                    class="ss-switch"
                    .checked=${r.randomize_enabled}
                    ?disabled=${i}
                    @change=${(p) => s.onPatchAwayMode({
    randomize_enabled: p.target.checked
  })}
                  />
                </label>

                ${r.randomize_enabled ? l`
                      <div class="ed-field">
                        <label>Daily Random Window (each schedule gets its own offset)</label>
                        <div class="ss-seg equal">
                          ${ws.map(
    (p) => l`
                              <button
                                type="button"
                                class="ss-seg-btn ${r.randomize_window_min === p ? "active" : ""}"
                                ?disabled=${i}
                                @click=${() => s.onPatchAwayMode({ randomize_window_min: p })}
                              >
                                ±${p}m
                              </button>
                            `
  )}
                        </div>
                      </div>

                      ${e.schedules.length > 0 ? l`
                            <div class="ed-field">
                              <label>Keep Exact (exclude from randomising)</label>
                              <div class="dp-grid">
                                ${e.schedules.map((p) => {
    const v = x.has(p.id);
    return l`
                                    <button
                                      type="button"
                                      class="dp-chip ${v ? "selected" : ""}"
                                      ?disabled=${i}
                                      @click=${() => O(p.id)}
                                    >
                                      <span>${p.name}</span>
                                      ${v ? l`<span class="dp-chip-tag">Exact</span>` : h}
                                    </button>
                                  `;
  })}
                              </div>
                            </div>
                          ` : h}
                    ` : h}

                <label class="st-toggle-row">
                  <span class="ed-row-label">Simulate room activity</span>
                  <input
                    type="checkbox"
                    class="ss-switch"
                    .checked=${r.activity_enabled}
                    ?disabled=${i}
                    @change=${(p) => s.onPatchAwayMode({
    activity_enabled: p.target.checked
  })}
                  />
                </label>

                ${r.activity_enabled ? l`
                      <div class="ed-two-col">
                        <div class="ed-field">
                          <label>Window Starts</label>
                          <div class="ss-seg equal">
                            <button
                              type="button"
                              class="ss-seg-btn ${r.activity_start_type === "sunset" ? "active" : ""}"
                              ?disabled=${i}
                              @click=${() => s.onPatchAwayMode({ activity_start_type: "sunset" })}
                            >
                              Sunset (${e.sun_times.sunset})
                            </button>
                            <button
                              type="button"
                              class="ss-seg-btn ${r.activity_start_type === "time" ? "active" : ""}"
                              ?disabled=${i}
                              @click=${() => s.onPatchAwayMode({ activity_start_type: "time" })}
                            >
                              Fixed Time
                            </button>
                          </div>
                          ${r.activity_start_type === "time" ? l`
                                <input
                                  class="ed-input"
                                  type="time"
                                  .value=${r.activity_start_time}
                                  ?disabled=${i}
                                  @change=${(p) => s.onPatchAwayMode({
    activity_start_time: p.target.value
  })}
                                />
                              ` : h}
                        </div>
                        <div class="ed-field">
                          <label>Window Ends</label>
                          <input
                            class="ed-input"
                            type="time"
                            .value=${r.activity_end_time}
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
                          ${ks.map(
    (p) => l`
                              <button
                                type="button"
                                class="ss-seg-btn ${r.activity_stay_preset === p.key ? "active" : ""}"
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
                        <label>Lights to Simulate (${r.activity_entities.length} selected)</label>
                        ${e.devices.devices.length === 0 && z.length === 0 ? l`<div class="sc-meta">No lights discovered yet.</div>` : l`
                              <div class="dp-grid">
                                ${e.devices.devices.map((p) => {
    const v = u.has(p.entity_id), f = _.has(p.entity_id);
    return l`
                                    <button
                                      type="button"
                                      class="dp-chip ${v ? "selected" : ""} ${p.available ? "" : "offline"}"
                                      ?disabled=${i}
                                      @click=${() => C(p.entity_id)}
                                    >
                                      <span>${p.name}</span>
                                      ${f ? l`<span class="dp-chip-tag">Active</span>` : p.available ? h : l`<span class="dp-chip-tag">Offline</span>`}
                                    </button>
                                  `;
  })}
                                ${z.map(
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
                          Lights pause simulation if a real schedule fires on them and always
                          restore to their true state when the window ends or Away Mode turns off.
                        </span>
                      </div>
                    ` : h}
              </div>
            ` : l`
              <div class="st-away-summary">
                <span><strong>When enabled:</strong> ${m}</span>
                <button type="button" class="ss-btn sm" @click=${s.onToggleAwayConfig}>
                  <span>Configure</span>
                  <ha-icon icon="mdi:chevron-down"></ha-icon>
                </button>
              </div>
            `}
      </div>

      <!-- Presets & Time of Day -->
      ${(() => {
    const p = e.devices.kelvin_range, v = yt(t, p), f = !!t.kelvin_range_override, y = (p == null ? void 0 : p.full_min) ?? 2e3, $ = (p == null ? void 0 : p.full_max) ?? 6500, I = (p == null ? void 0 : p.workable_min) ?? 2e3, k = (p == null ? void 0 : p.workable_max) ?? 6500, b = y < I || $ > k, R = f ? `Custom ${v.min}–${v.max} K` : `${v.min}–${v.max} K`;
    return l`
          <div class="ed-card">
            <div class="ed-inline">
              <div class="ed-card-title">
                <ha-icon icon="mdi:palette-outline"></ha-icon>
                <span>Presets &amp; Time of Day</span>
              </div>
              <button
                type="button"
                class="ss-btn ghost sm"
                aria-expanded=${!!a.kelvinRangeOpen}
                @click=${s.onToggleKelvinRange}
              >
                <span>Range: ${R}</span>
                <ha-icon icon=${a.kelvinRangeOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
              </button>
            </div>

            ${a.kelvinRangeOpen ? l`
                  <div class="st-subpanel">
                    <div class="sc-meta">
                      ${p != null && p.detected ? p.has_disjoint_ranges ? l`Detected across ${p.light_count} light${p.light_count === 1 ? "" : "s"}:
                              installed lights have non-overlapping Kelvin bounds, so the full
                              <strong>${y}–${$} K</strong> span is shown and each bulb
                              clamps safely to its own limits.` : l`Detected across ${p.light_count} light${p.light_count === 1 ? "" : "s"}:
                              workable range <strong>${I}–${k} K</strong>
                              (supported natively by all)${b ? l` · full hardware span <strong>${y}–${$} K</strong>` : h}.` : l`No tunable-white lights detected yet — using default
                            <strong>2000–6500 K</strong>.`}
                    </div>

                    <label class="st-toggle-row">
                      <span class="ed-row-label">Override Kelvin range</span>
                      <input
                        type="checkbox"
                        class="ss-switch"
                        .checked=${f}
                        ?disabled=${i}
                        @change=${(D) => {
      const T = D.target.checked;
      s.onPatchSettings({
        kelvin_range_override: T,
        ...T ? {
          kelvin_min: t.kelvin_min ?? y,
          kelvin_max: t.kelvin_max ?? $
        } : {}
      });
    }}
                      />
                    </label>

                    ${f ? l`
                          <div class="ed-two-col">
                            <div class="ed-field">
                              <label>Min Kelvin (K)</label>
                              <input
                                class="ed-input"
                                type="number"
                                min="1000"
                                max="9900"
                                step="1"
                                .value=${String(t.kelvin_min ?? y)}
                                ?disabled=${i}
                                @change=${(D) => s.onPatchSettings({
      kelvin_min: Number(D.target.value)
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
                                .value=${String(t.kelvin_max ?? $)}
                                ?disabled=${i}
                                @change=${(D) => s.onPatchSettings({
      kelvin_max: Number(D.target.value)
    })}
                              />
                            </div>
                          </div>
                          <div class="sc-meta">
                            Overriding unlocks wider ranges (e.g. LIFX 1500–9000 K). Bulbs with a
                            narrower native range clamp automatically at runtime.
                          </div>
                        ` : h}
                  </div>
                ` : h}

            <div class="st-preset-grid">
              ${$s.map((D) => {
      const T = t.presets[D.key], N = Math.min(v.min, T), K = Math.max(v.max, T);
      return l`
                  <div class="ed-field">
                    <div class="ed-inline">
                      <label>${D.label}</label>
                      <strong class="ss-tabular">
                        <span
                          class="ss-k-dot"
                          style="background:rgb(${ce(T)});box-shadow:0 0 8px rgba(${ce(T)}, 0.55);"
                        ></span
                        >${T} K
                      </strong>
                    </div>
                    <input
                      class="ss-kelvin-slider"
                      type="range"
                      min=${String(N)}
                      max=${String(K)}
                      step="50"
                      .value=${String(T)}
                      ?disabled=${i}
                      @input=${(A) => s.onPatchPreset(D.key, Number(A.target.value))}
                    />
                  </div>
                `;
    })}
            </div>

            <div class="st-divider"></div>

            <div class="ed-field">
              <label>Time-of-Day Buckets</label>
              <div class="st-four-col">
                ${ys.map(
      (D) => l`
                    <div class="ed-field">
                      <label>${D.label}</label>
                      <input
                        class="ed-input"
                        type="time"
                        .value=${t.buckets[D.key]}
                        ?disabled=${i}
                        @change=${(T) => s.onPatchBucket(D.key, T.target.value)}
                      />
                    </div>
                  `
    )}
              </div>
            </div>
          </div>
        `;
  })()}

      <!-- Lighting & Devices -->
      ${(() => {
    const p = new Set(e.devices.hidden_devices.map(($) => $.entity_id)), v = e.settings.hidden_entities.filter(
      ($) => !p.has($)
    ), f = e.devices.hidden_devices.length + v.length, y = Math.max(0, Math.min(2, t.default_transition));
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:tune-variant"></ha-icon>
              <span>Lighting &amp; Devices</span>
            </div>

            <div class="ed-field">
              <label>Instant Transition</label>
              <div class="ss-seg equal">
                ${xs.map(
      ($) => l`
                    <button
                      type="button"
                      class="ss-seg-btn ${y === $.val ? "active" : ""}"
                      ?disabled=${i}
                      @click=${() => s.onPatchSettings({ default_transition: $.val })}
                    >
                      ${$.label}
                    </button>
                  `
    )}
              </div>
            </div>

            <label class="st-toggle-row">
              <span class="ed-row-label">Enable Sunrise / Sunset triggers in Editor</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${t.enable_sun_triggers}
                ?disabled=${i}
                @change=${($) => s.onPatchSettings({
      enable_sun_triggers: $.target.checked
    })}
              />
            </label>
            <label class="st-toggle-row">
              <span class="ed-row-label">Include all switches (not only outlet smart plugs)</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${t.include_all_switches}
                ?disabled=${i}
                @change=${($) => s.onPatchSettings({
      include_all_switches: $.target.checked
    })}
              />
            </label>

            <div class="st-divider"></div>

            <div class="ed-inline">
              <span class="ed-row-label">
                Hidden Devices
                <span class="sc-meta">(${f} hidden)</span>
              </span>
              <button
                type="button"
                class="ss-btn ghost sm"
                aria-expanded=${!!a.hiddenDevicesOpen}
                @click=${s.onToggleHiddenDevices}
              >
                <span>${a.hiddenDevicesOpen ? "Hide" : "Manage"}</span>
                <ha-icon
                  icon=${a.hiddenDevicesOpen ? "mdi:chevron-up" : "mdi:chevron-down"}
                ></ha-icon>
              </button>
            </div>

            ${a.hiddenDevicesOpen || f > 0 ? l`
                  <div class="st-subpanel">
                    ${a.hiddenDevicesOpen && !i && e.devices.devices.length > 0 ? l`
                          <div class="ed-field">
                            <label>Hide a device from the Device Picker</label>
                            <select
                              class="ed-select"
                              @change=${($) => {
      const I = $.target;
      I.value && (s.onHideEntity(I.value), I.value = "");
    }}
                            >
                              <option value="">Select a device to hide…</option>
                              ${e.devices.devices.map(
      ($) => l`<option value=${$.entity_id}>${$.name} (${$.entity_id})</option>`
    )}
                            </select>
                          </div>
                        ` : h}

                    ${f === 0 ? l`<div class="sc-meta">No hidden devices.</div>` : l`
                          <div class="dp-grid">
                            ${e.devices.hidden_devices.map(
      ($) => l`
                                <button
                                  type="button"
                                  class="dp-chip"
                                  ?disabled=${i}
                                  @click=${() => s.onUnhideEntity($.entity_id)}
                                  title="Click to restore to Device Picker"
                                >
                                  <span>${$.name}</span>
                                  <span class="dp-chip-tag">Unhide</span>
                                </button>
                              `
    )}
                            ${v.map(
      ($) => l`
                                <button
                                  type="button"
                                  class="dp-chip offline"
                                  ?disabled=${i}
                                  @click=${() => s.onUnhideEntity($)}
                                  title="Click to remove from hidden list"
                                >
                                  <span>${$}</span>
                                  <span class="dp-chip-tag">Unhide</span>
                                </button>
                              `
    )}
                          </div>
                        `}
                  </div>
                ` : h}
          </div>
        `;
  })()}

      <!-- Advanced & Diagnostics (Collapsed Drawer) -->
      <div class="sc-drawer" style="margin-top:0;">
        <button
          type="button"
          class="sc-drawer-hdr"
          aria-expanded=${!!a.advancedOpen}
          @click=${s.onToggleAdvanced}
        >
          <span class="st-drawer-title">
            <ha-icon icon="mdi:wrench-outline"></ha-icon>
            <span>Advanced &amp; Diagnostics</span>
            ${d.length > 0 ? l`<span class="sc-pill amber">${d.length} rescue</span>` : h}
            <span class="sc-pill muted">${e.run_log.length} log${e.run_log.length === 1 ? "" : "s"}</span>
          </span>
          <ha-icon icon=${a.advancedOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
        </button>

        ${a.advancedOpen ? l`
              <div class="sc-drawer-body">
                <!-- Fade Engine Tuning -->
                <div class="st-adv-section">
                  <span class="st-sublabel">Fade Engine &amp; Rescue</span>
                  <div class="st-three-col">
                    <div class="ed-field">
                      <label>Fade Step Interval (s)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1"
                        max="60"
                        .value=${String(t.fade_step_seconds)}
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
                        .value=${String(t.fade_override_tolerance_pct)}
                        ?disabled=${i}
                        @change=${(p) => s.onPatchSettings({
    fade_override_tolerance_pct: Number(
      p.target.value
    )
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
                        .value=${String(t.rescue_off_dwell_seconds)}
                        ?disabled=${i}
                        @change=${(p) => s.onPatchSettings({
    rescue_off_dwell_seconds: Number(p.target.value)
  })}
                      />
                    </div>
                  </div>
                  <label class="st-toggle-row">
                    <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
                    <input
                      type="checkbox"
                      class="ss-switch"
                      .checked=${t.fade_rescue_enabled}
                      ?disabled=${i}
                      @change=${(p) => s.onPatchSettings({
    fade_rescue_enabled: p.target.checked
  })}
                    />
                  </label>
                </div>

                <div class="st-divider"></div>

                <!-- Fade-Out Rescue Lamps -->
                <div class="st-adv-section">
                  <div class="ed-inline">
                    <span class="st-sublabel">Fade-Out Rescue Lamps (${d.length})</span>
                    ${!i && d.length > 0 ? l`
                          <button
                            type="button"
                            class="ss-btn danger sm"
                            @click=${() => s.onClearRescue()}
                          >
                            Clear All
                          </button>
                        ` : h}
                  </div>
                  ${d.length === 0 ? l`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>` : d.map(
    ([p, v]) => l`
                          <div class="sc-drawer-row">
                            <div>
                              <strong>${p}</strong>
                              <span class="sc-meta">
                                · ${v.brightness_pct}%${Ss(v)}
                              </span>
                            </div>
                            ${i ? h : l`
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

                <div class="st-divider"></div>

                <!-- Recent Run Log -->
                <div class="st-adv-section">
                  <span class="st-sublabel">Recent Run Log (${e.run_log.length})</span>
                  ${e.run_log.length === 0 ? l`<div class="sc-meta">No runs logged yet.</div>` : e.run_log.slice(0, 20).map(
    (p) => l`
                          <div class="sc-drawer-row">
                            <div>
                              <strong>${p.schedule_name}</strong>
                              <span class="sc-meta"> · ${p.leg}/${p.action}</span>
                              ${p.shadow ? l`<span class="sc-pill amber">Shadow</span>` : h}
                              ${p.skipped ? l`<span class="sc-pill">Skipped</span>` : h}
                              ${p.overridden ? l`<span class="sc-pill">One-time</span>` : h}
                              ${p.away_sim ? l`<span class="sc-pill indigo">Away Sim</span>` : h}
                              ${p.away_jitter_min ? l`<span class="sc-pill indigo">
                                    Away ${p.away_jitter_min > 0 ? `+${p.away_jitter_min}` : p.away_jitter_min}m
                                  </span>` : h}
                            </div>
                            <span class="sc-meta">${Ms(p.timestamp)}</span>
                          </div>
                        `
  )}
                </div>
              </div>
            ` : h}
      </div>

      <!-- Compact Admin JSON Backup & Restore -->
      ${i ? h : l`
            <div class="st-backup-bar">
              <div class="ed-card-title">
                <ha-icon icon="mdi:database-export-outline"></ha-icon>
                <span>Backup &amp; Restore</span>
              </div>
              <div class="ss-chip-row">
                <button type="button" class="ss-btn primary sm" @click=${s.onExportJson}>
                  <ha-icon icon="mdi:download"></ha-icon>
                  <span>Export JSON</span>
                </button>
                <label class="ss-btn sm" style="cursor:pointer;">
                  <ha-icon icon="mdi:upload"></ha-icon>
                  <span>Import JSON</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    style="display:none;"
                    @change=${w}
                  />
                </label>
              </div>
            </div>
          `}
    </div>

    ${!i && o ? l`
          <div class="ed-actions">
            <span class="sc-meta">Unsaved settings changes</span>
            <div class="ed-actions-btns">
              <button
                type="button"
                class="ss-btn"
                ?disabled=${n}
                @click=${s.onResetSettings}
              >
                Reset
              </button>
              <button
                type="button"
                class="ss-btn primary"
                ?disabled=${n}
                @click=${s.onSaveSettings}
              >
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>${n ? "Saving…" : "Save Settings"}</span>
              </button>
            </div>
          </div>
        ` : h}
  `;
}
const Os = ke`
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
  .sc-pill.muted {
    background: rgba(100, 116, 139, 0.16);
    color: var(--secondary-text-color);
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

  /* Timeline styles live in timeline-styles.ts */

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
  .st-away-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-radius: 12px;
    background: var(--ss-track);
    font-size: 0.82rem;
    color: var(--secondary-text-color);
  }
  .st-away-summary strong {
    color: var(--primary-text-color);
    font-weight: 600;
  }
  .st-away-panel {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid var(--ss-border);
    background: var(--ss-surface-soft);
    transition: opacity 0.16s ease, border-color 0.16s ease;
  }
  .st-away-panel.active {
    border-color: rgba(99, 102, 241, 0.35);
    background: rgba(99, 102, 241, 0.05);
  }
  .st-away-panel.paused {
    border-style: dashed;
    background: var(--ss-track);
  }
  .st-away-panel.paused .ss-switch:checked {
    background: #64748b;
    box-shadow: none;
  }
  .st-away-panel-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .st-away-panel-hdr-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .st-preset-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 18px;
  }
  .st-four-col {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }
  .st-three-col {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  @media (max-width: 680px) {
    .st-preset-grid,
    .st-three-col {
      grid-template-columns: 1fr;
    }
    .st-four-col {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .st-divider {
    height: 1px;
    background: var(--ss-border);
    margin: 2px 0;
  }
  .st-subpanel {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 11px 13px;
    border-radius: 12px;
    border: 1px solid var(--ss-border);
    background: var(--ss-track);
  }
  .st-sublabel {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .st-backup-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    padding: 12px 16px;
    border-radius: var(--ss-radius);
    border: 1px solid var(--ss-border);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
  }
  .st-adv-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .st-drawer-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .st-drawer-title ha-icon {
    --mdc-icon-size: 18px;
    color: rgb(var(--ss-primary-rgb));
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
`, Ds = ke`
  /* Timeline Day Strip */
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
  .tl-day-btn:hover:not(.active) {
    color: var(--primary-text-color);
  }
  .tl-day-btn small {
    font-size: 0.67rem;
    font-weight: 500;
    opacity: 0.85;
  }
  .tl-day-btn.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  }

  /* Timeline Toolbar: View Switcher + Drag Mode Switcher */
  .tl-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .tl-toolbar-group {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .tl-seg {
    display: inline-flex;
    gap: 3px;
    padding: 3px;
    border-radius: 11px;
    background: var(--ss-track);
  }
  .tl-seg-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 11px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.15s, color 0.15s, box-shadow 0.15s, transform 0.12s;
  }
  .tl-seg-btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  .tl-seg-btn:hover:not(.active):not(:disabled) {
    color: var(--primary-text-color);
  }
  .tl-seg-btn ha-icon {
    --mdc-icon-size: 15px;
  }
  .tl-seg-btn.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  }
  .tl-seg-btn.active ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }
  .tl-seg-btn.active.mode-once ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .tl-hint {
    font-size: 0.76rem;
    color: var(--secondary-text-color);
  }

  /* Board Container & Circadian Header */
  .tl-board {
    position: relative;
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    overflow: hidden;
  }
  .tl-sky-header {
    padding: 11px 13px 8px;
    border-bottom: 1px solid var(--ss-border);
    background:
      linear-gradient(
        90deg,
        rgba(49, 46, 129, 0.08) 0%,
        rgba(251, 146, 60, 0.08) 32%,
        rgba(56, 189, 248, 0.07) 52%,
        rgba(249, 115, 22, 0.08) 72%,
        rgba(49, 46, 129, 0.09) 100%
      );
  }
  .tl-status-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 9px;
  }
  .tl-status-pills {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    font-variant-numeric: tabular-nums;
  }
  .tl-stat-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .tl-stat-pill ha-icon {
    --mdc-icon-size: 14px;
  }
  .tl-stat-pill.sunrise {
    background: rgba(251, 146, 60, 0.16);
    color: color-mix(in srgb, #fb923c 85%, var(--primary-text-color));
  }
  .tl-stat-pill.sunset {
    background: rgba(249, 115, 22, 0.16);
    color: color-mix(in srgb, #f97316 85%, var(--primary-text-color));
  }
  .tl-stat-pill.now {
    background: rgba(var(--ss-red-rgb), 0.15);
    color: rgb(var(--ss-red-rgb));
  }
  .tl-stat-pill.away {
    background: rgba(var(--ss-indigo-rgb), 0.18);
    color: color-mix(in srgb, rgb(var(--ss-indigo-rgb)) 85%, var(--primary-text-color));
  }
  .tl-sky-ribbon {
    height: 6px;
    border-radius: 999px;
    width: 100%;
    opacity: 0.95;
  }

  /* Shared 24-hour Ruler */
  .tl-ruler-wrap {
    position: relative;
    height: 18px;
    margin-top: 6px;
    font-size: 0.69rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
    pointer-events: none;
  }
  .tl-ruler-tick {
    position: absolute;
    top: 1px;
    transform: translateX(-50%);
    white-space: nowrap;
  }
  .tl-ruler-tick.start {
    transform: translateX(0);
  }
  .tl-ruler-tick.end {
    transform: translateX(-100%);
  }

  /* Gridlines, Sun/Now Markers, Away Band & Active Drag Guide */
  .tl-overlay-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
  }
  .tl-grid-line {
    position: absolute;
    top: 0;
    bottom: 0;
    border-left: 1px dashed color-mix(in srgb, var(--divider-color) 42%, transparent);
  }
  .tl-grid-line.major {
    border-left-style: solid;
    border-left-color: color-mix(in srgb, var(--divider-color) 62%, transparent);
  }
  .tl-away-band {
    position: absolute;
    top: 0;
    bottom: 0;
    background: linear-gradient(
      180deg,
      rgba(var(--ss-indigo-rgb), 0.24) 0%,
      rgba(var(--ss-indigo-rgb), 0.15) 100%
    );
    border-left: 1.5px dashed rgba(var(--ss-indigo-rgb), 0.68);
    border-right: 1.5px dashed rgba(var(--ss-indigo-rgb), 0.68);
  }
  .tl-away-tag {
    position: absolute;
    top: 2px;
    left: 5px;
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    background: rgba(var(--ss-indigo-rgb), 0.28);
    color: color-mix(in srgb, rgb(var(--ss-indigo-rgb)) 88%, var(--primary-text-color));
    white-space: nowrap;
  }
  .tl-marker {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    border-left: 1px dashed rgba(var(--ss-amber-rgb), 0.72);
    opacity: 0.6;
  }
  .tl-marker.sunrise {
    border-left-color: rgba(251, 146, 60, 0.8);
  }
  .tl-marker.sunset {
    border-left-color: rgba(249, 115, 22, 0.8);
  }
  .tl-marker.now {
    border-left: 2px solid rgb(var(--ss-red-rgb));
    opacity: 0.8;
    z-index: 2;
  }
  .tl-marker.now::before {
    content: "";
    position: absolute;
    top: -3px;
    left: -4.5px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: rgb(var(--ss-red-rgb));
    box-shadow: 0 0 8px rgba(var(--ss-red-rgb), 0.75);
  }
  .tl-guide-line {
    position: absolute;
    top: 0;
    bottom: 0;
    border-left: 1.5px dashed rgb(var(--ss-primary-rgb));
    z-index: 6;
    opacity: 0.95;
  }

  /* CARDS LAYOUT (Option A — Tactile Studio Lanes) */
  .tl-cards-sky-inset {
    margin-inline: 12px;
  }
  .tl-cards-body {
    position: relative;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .tl-cards-body.has-away {
    padding-top: 24px;
  }
  .tl-cards-overlay {
    left: 25px;
    right: 25px;
  }
  .tl-card {
    position: relative;
    z-index: 2;
    border-radius: 15px;
    border: 1px solid var(--ss-border);
    background:
      linear-gradient(100deg, rgba(var(--row-rgb), 0.13) 0%, transparent 45%),
      color-mix(in srgb, var(--card-background-color) 84%, transparent);
    padding: 10px 12px 11px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }
  .tl-card.is-dragging {
    z-index: 15;
    border-color: rgba(var(--ss-primary-rgb), 0.6);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }
  .tl-card.is-skipped {
    opacity: 0.62;
  }
  .tl-card-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 8px;
  }
  .tl-card-id {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    flex: 1;
  }
  .tl-icon-badge {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(
      circle at 35% 30%,
      rgba(var(--row-rgb), 0.42),
      rgba(var(--row-rgb), 0.17)
    );
    color: color-mix(in srgb, rgb(var(--row-rgb)) 76%, var(--primary-text-color));
    box-shadow: 0 0 12px rgba(var(--row-rgb), 0.26);
  }
  .tl-icon-badge ha-icon {
    --mdc-icon-size: 18px;
  }
  .tl-card-text {
    min-width: 0;
    flex: 1;
  }
  .tl-card-title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 0.89rem;
    font-weight: 600;
  }
  .tl-card-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tl-card-sub {
    margin-top: 2px;
    font-size: 0.76rem;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tl-card-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .tl-time-chip {
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--ss-surface);
    font-size: 0.77rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .tl-icon-btn {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 0;
    background: var(--ss-track);
    color: var(--secondary-text-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    transition: background 0.14s, color 0.14s, transform 0.12s;
  }
  .tl-icon-btn:hover {
    background: rgba(var(--ss-primary-rgb), 0.16);
    color: rgb(var(--ss-primary-rgb));
  }
  .tl-icon-btn:active {
    transform: scale(0.94);
  }
  .tl-icon-btn ha-icon {
    --mdc-icon-size: 16px;
  }

  /* Interactive Track Surface */
  .tl-track {
    position: relative;
    height: 34px;
    border-radius: 999px;
    background: var(--ss-track);
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.12);
    overflow: visible;
  }
  .tl-track-inner {
    position: absolute;
    inset: 0;
    border-radius: 999px;
    overflow: hidden;
    pointer-events: none;
  }

  /* COMPACT LAYOUT (Option B — High-Density Gantt Grid) */
  .tl-compact-hdr {
    display: grid;
    grid-template-columns: 205px minmax(0, 1fr);
    align-items: center;
    border-bottom: 1px solid var(--ss-border);
    background: var(--ss-surface);
  }
  .tl-compact-hdr-label {
    padding: 6px 12px;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--secondary-text-color);
    border-right: 1px solid var(--ss-border);
  }
  .tl-compact-hdr-ruler {
    padding: 4px 12px 6px;
  }
  .tl-compact-body {
    position: relative;
  }
  .tl-compact-overlay {
    left: 217px;
    right: 12px;
  }
  .tl-compact-row {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 205px minmax(0, 1fr);
    align-items: center;
    border-bottom: 1px solid var(--ss-border);
    transition: background 0.14s;
  }
  .tl-compact-row:last-child {
    border-bottom: 0;
  }
  .tl-compact-row:hover {
    background: color-mix(in srgb, var(--primary-text-color) 2.5%, transparent);
  }
  .tl-compact-row.is-dragging {
    z-index: 15;
    background: rgba(var(--ss-primary-rgb), 0.06);
  }
  .tl-compact-row.is-skipped {
    opacity: 0.62;
  }
  .tl-compact-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 8px 10px 8px 12px;
    border-right: 1px solid var(--ss-border);
    min-width: 0;
  }
  .tl-compact-meta-main {
    min-width: 0;
    flex: 1;
  }
  .tl-compact-name-line {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .tl-color-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex-shrink: 0;
    background: rgb(var(--row-rgb));
    box-shadow: 0 0 7px rgba(var(--row-rgb), 0.7);
  }
  .tl-compact-name {
    font-size: 0.81rem;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tl-compact-time {
    margin-top: 2px;
    padding-left: 15px;
    font-size: 0.72rem;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px;
  }
  .tl-compact-track-cell {
    padding: 7px 12px;
  }
  .tl-compact-row .tl-track {
    height: 28px;
    border-radius: 10px;
  }
  .tl-compact-row .tl-track-inner {
    border-radius: 10px;
  }

  /* Draggable Schedule Bar & Handles */
  .tl-bar {
    position: absolute;
    top: 3px;
    bottom: 3px;
    border-radius: 999px;
    border: 1.5px solid color-mix(in srgb, rgb(var(--row-rgb)) 76%, var(--primary-text-color));
    background: linear-gradient(
      90deg,
      rgba(var(--row-rgb), 0.56),
      rgba(var(--row-rgb), 0.38)
    );
    box-shadow: 0 2px 10px rgba(var(--row-rgb), 0.28);
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;
    z-index: 3;
    transition: filter 0.14s, box-shadow 0.14s;
  }
  .tl-bar.is-off-action {
    background: linear-gradient(
      90deg,
      rgba(var(--row-rgb), 0.72),
      rgba(var(--row-rgb), 0.22)
    );
  }
  .tl-bar.can-move {
    cursor: grab;
  }
  .tl-bar:hover {
    filter: brightness(1.08);
  }
  .tl-bar.is-dragging {
    cursor: grabbing;
    z-index: 25;
    filter: brightness(1.12);
    box-shadow:
      0 6px 18px rgba(0, 0, 0, 0.32),
      0 0 0 2px rgba(255, 255, 255, 0.72);
  }
  .tl-bar.conflict {
    border: 2px solid rgb(var(--ss-amber-rgb));
  }
  .tl-bar.is-override {
    border-style: dashed;
  }
  .tl-bar.non-draggable {
    cursor: default;
  }
  .tl-bar-fill {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    overflow: hidden;
    pointer-events: none;
  }
  .tl-fade-cap {
    position: absolute;
    top: 0;
    bottom: 0;
    pointer-events: none;
  }
  .tl-point-dot {
    position: absolute;
    top: 50%;
    left: 6px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    transform: translateY(-50%);
    background: rgb(var(--row-rgb));
    box-shadow: 0 0 8px rgba(var(--row-rgb), 0.9);
    pointer-events: none;
  }

  /* Tactile Resize Handles (24px hit area, touch-action: none) */
  .tl-handle {
    position: absolute;
    top: -4px;
    bottom: -4px;
    width: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: ew-resize;
    touch-action: none;
    z-index: 6;
  }
  .tl-handle-left {
    left: -8px;
  }
  .tl-handle-right {
    right: -8px;
  }
  .tl-handle-pill {
    width: 4px;
    height: 52%;
    min-height: 11px;
    max-height: 17px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.92);
    border: 0.5px solid rgba(15, 23, 42, 0.25);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    opacity: 0.78;
    transition: transform 0.13s ease, opacity 0.13s ease;
  }
  .tl-track-inner .tl-marker.now::before {
    display: none;
  }
  .tl-bar:hover .tl-handle-pill,
  .tl-bar.is-dragging .tl-handle-pill {
    opacity: 1;
    transform: scaleX(1.25) scaleY(1.08);
  }

  /* Live Floating Drag Tooltip */
  .tl-drag-tooltip {
    position: absolute;
    bottom: calc(100% + 9px);
    left: 50%;
    transform: translateX(-50%);
    padding: 5px 10px;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    background: #0f172a;
    color: #f8fafc;
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.36);
    pointer-events: none;
    z-index: 30;
  }
  .tl-drag-tooltip.align-left {
    left: 0;
    transform: translateX(0);
  }
  .tl-drag-tooltip.align-right {
    left: auto;
    right: 0;
    transform: translateX(0);
  }
  .tl-drag-tooltip.clamped {
    border-color: rgba(var(--ss-amber-rgb), 0.75);
  }

  /* Mobile (<= 640px) Responsiveness */
  @media (max-width: 640px) {
    .tl-ruler-tick.odd {
      display: none;
    }
    .tl-grid-line.odd {
      display: none;
    }
    .tl-toolbar {
      gap: 6px;
    }
    .tl-seg-btn {
      padding: 6px 9px;
      font-size: 0.75rem;
    }
    .tl-cards-sky-inset {
      margin-inline: 8px;
    }
    .tl-cards-body {
      padding: 8px;
      gap: 8px;
    }
    .tl-cards-overlay {
      left: 19px;
      right: 19px;
    }
    .tl-card {
      padding: 9px 10px 10px;
    }
    .tl-icon-badge {
      width: 30px;
      height: 30px;
    }
    .tl-icon-badge ha-icon {
      --mdc-icon-size: 16px;
    }
    .tl-time-chip {
      padding: 3px 8px;
      font-size: 0.73rem;
    }

    /* Compact stacks cleanly on narrow screens */
    .tl-compact-hdr {
      grid-template-columns: 1fr;
    }
    .tl-compact-hdr-label {
      display: none;
    }
    .tl-compact-hdr-ruler {
      padding: 4px 10px 6px;
    }
    .tl-compact-overlay {
      left: 10px;
      right: 10px;
    }
    .tl-compact-row {
      grid-template-columns: 1fr;
    }
    .tl-compact-meta {
      border-right: 0;
      padding: 8px 10px 4px;
      background: var(--ss-surface-soft);
    }
    .tl-compact-track-cell {
      padding: 4px 10px 9px;
    }
  }
`, Tt = [0, 3, 6, 9, 12, 15, 18, 21, 24];
function ut() {
  return l`
    <div class="tl-ruler-wrap" aria-hidden="true">
      ${Tt.map((e) => {
    const t = e / 24 * 100, s = e === 0 ? "start" : e === 24 ? "end" : "", a = e % 6 !== 0 ? "odd" : "";
    return l`
          <span class="tl-ruler-tick ${s} ${a}" style="left:${t}%">
            ${String(e).padStart(2, "0")}:00
          </span>
        `;
  })}
    </div>
  `;
}
function ze(e, t, s, a, i, n) {
  return l`
    <div class="tl-overlay-layer ${n}" aria-hidden="true">
      ${Tt.slice(1, -1).map((o) => {
    const d = o / 24 * 100, r = o % 6 === 0 ? "major" : "odd";
    return l`<div class="tl-grid-line ${r}" style="left:${d}%"></div>`;
  })}
      ${a.map(
    (o, d) => l`
          <div
            class="tl-away-band"
            style="left:${o.leftPct}%; width:${o.widthPct}%"
          >
            ${d === 0 && o.widthPct >= 6 ? l`<span class="tl-away-tag">Away</span>` : h}
          </div>
        `
  )}
      ${e !== null ? l`<div class="tl-marker sunrise" style="left:${e}%"></div>` : h}
      ${t !== null ? l`<div class="tl-marker sunset" style="left:${t}%"></div>` : h}
      ${s !== null ? l`<div class="tl-marker now" style="left:${s}%"></div>` : h}
      ${i !== null ? l`<div class="tl-guide-line" style="left:${i}%"></div>` : h}
    </div>
  `;
}
function ht(e, t, s, a, i, n, o, d, r, c) {
  const g = (o == null ? void 0 : o.barKey) === e.key, m = g ? o.preview : null, _ = $t(e, a, i, n), x = m ? m.leftPct : e.leftPct, u = m ? m.widthPct : e.widthPct, S = e.schedule, z = S.fade_type === "slow" ? Math.max(0, S.fade_duration) : 0, O = z > 0 && S.action === "on" && !e.isOvernightTail ? Math.min(u, z / 1440 * 100) : 0, C = z > 0 && (S.action === "off" || e.isSpan && !e.isOvernightHead) ? Math.min(u, z / 1440 * 100) : 0, w = _.reason ? `${S.name}: ${e.timeRangeLabel} — ${_.reason}` : _.canMove || _.canStart || _.canEnd ? `${S.name}: ${m ? m.timeRangeLabel : e.timeRangeLabel} — drag to adjust` : `${S.name}: ${e.timeRangeLabel}`, M = x < 14 ? "align-left" : x + u > 86 ? "align-right" : "", p = !d && _.canMove, v = !d && _.canStart, f = !d && _.canEnd;
  return l`
    <div class="tl-track" data-tl-track>
      <div class="tl-track-inner">${c ?? h}</div>
      <div
        class="tl-bar ${S.action === "off" ? "is-off-action" : ""} ${e.hasConflict ? "conflict" : ""} ${e.isOneTimeOverride ? "is-override" : ""} ${p ? "can-move" : !v && !f ? "non-draggable" : ""} ${g ? "is-dragging" : ""}"
        style="--row-rgb: ${t}; left:${x}%; width:${u}%;"
        role="button"
        tabindex="0"
        aria-label=${w}
        title=${w}
        @pointerdown=${(y) => {
    p && r.onBarPointerDown(y, e, "move", s);
  }}
        @click=${(y) => {
    if (y.currentTarget.dataset.justDragged === "1") {
      delete y.currentTarget.dataset.justDragged;
      return;
    }
    !p && !v && !f && i && r.onEditSchedule(S);
  }}
        @keydown=${(y) => {
    (y.key === "Enter" || y.key === " ") && i && (y.preventDefault(), r.onEditSchedule(S));
  }}
      >
        <div class="tl-bar-fill">
          ${O > 0 ? l`<span
                class="tl-fade-cap"
                style="left:0; width:${Math.min(100, O / Math.max(u, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${t}, 0.06), rgba(${t}, 0.5));"
              ></span>` : h}
          ${C > 0 ? l`<span
                class="tl-fade-cap"
                style="right:0; width:${Math.min(100, C / Math.max(u, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${t}, 0.5), rgba(${t}, 0.06));"
              ></span>` : h}
          ${e.isSpan ? h : l`<span class="tl-point-dot"></span>`}
        </div>

        ${v ? l`
              <div
                class="tl-handle tl-handle-left"
                title="Drag start time"
                aria-label="Drag start time for ${S.name}"
                @pointerdown=${(y) => {
    y.stopPropagation(), r.onBarPointerDown(y, e, "start", s);
  }}
              >
                <span class="tl-handle-pill"></span>
              </div>
            ` : h}
        ${f ? l`
              <div
                class="tl-handle tl-handle-right"
                title="Drag stop time"
                aria-label="Drag stop time for ${S.name}"
                @pointerdown=${(y) => {
    y.stopPropagation(), r.onBarPointerDown(y, e, "end", s);
  }}
              >
                <span class="tl-handle-pill"></span>
              </div>
            ` : h}

        ${m ? l`
              <div class="tl-drag-tooltip ${M} ${m.clampedSunLimit ? "clamped" : ""}">
                ${m.tooltip}
              </div>
            ` : h}
      </div>
    </div>
  `;
}
function As(e, t, s) {
  const a = xt(e.sun_times.date), i = a.find((f) => f.key === t.selectedDay), n = (i == null ? void 0 : i.iso) ?? e.sun_times.date, o = ss(e.sun_times, e.sun_times_by_date, n), d = is(
    e.schedules,
    t.selectedDay,
    e.sun_times.date,
    e.conflicts,
    e.sun_times_by_date
  ), r = e.permissions.can_edit, c = r ? t.dragMode : "move_once", g = L(o.sunrise), m = L(o.sunset), _ = g !== null ? g / 1440 * 100 : null, x = m !== null ? m / 1440 * 100 : null, u = _ ?? 29, S = x ?? 75, z = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, u - 6).toFixed(1)}%, #fb923c ${u.toFixed(1)}%, #38bdf8 ${Math.min(S - 4, u + 9).toFixed(1)}%, #38bdf8 ${Math.max(u + 4, S - 9).toFixed(1)}%, #f97316 ${S.toFixed(1)}%, #312e81 ${Math.min(100, S + 6).toFixed(1)}%, #1e1b4b 100%);`, O = /* @__PURE__ */ new Date(), C = O.getHours() * 60 + O.getMinutes(), w = i != null && i.isToday ? C / 1440 * 100 : null, M = os(e.settings.away_mode, o), p = t.activeDrag ? t.activeDrag.preview.guidePct : null, v = i ? i.isToday ? "today" : `${i.label} ${i.shortDate}` : t.selectedDay;
  return l`
    <div class="tl-days">
      ${a.map(
    (f) => l`
          <button
            type="button"
            class="tl-day-btn ${f.key === t.selectedDay ? "active" : ""}"
            @click=${() => s.onSelectDay(f.key)}
          >
            <span>${f.label}</span>
            <small>${f.isToday ? "Today" : f.shortDate}</small>
          </button>
        `
  )}
    </div>

    <div class="tl-toolbar">
      <div class="tl-toolbar-group">
        <div class="tl-seg" role="group" aria-label="Timeline layout">
          <button
            type="button"
            class="tl-seg-btn ${t.layout === "cards" ? "active" : ""}"
            aria-pressed=${t.layout === "cards"}
            @click=${() => s.onSelectLayout("cards")}
          >
            <ha-icon icon="mdi:view-agenda-outline"></ha-icon>
            <span>Cards</span>
          </button>
          <button
            type="button"
            class="tl-seg-btn ${t.layout === "compact" ? "active" : ""}"
            aria-pressed=${t.layout === "compact"}
            @click=${() => s.onSelectLayout("compact")}
          >
            <ha-icon icon="mdi:chart-gantt"></ha-icon>
            <span>Compact</span>
          </button>
        </div>

        ${r ? l`
              <div class="tl-seg" role="group" aria-label="Timeline drag mode">
                <button
                  type="button"
                  class="tl-seg-btn ${c === "edit" ? "active" : ""}"
                  aria-pressed=${c === "edit"}
                  @click=${() => s.onSelectDragMode("edit")}
                >
                  <ha-icon icon="mdi:pencil-outline"></ha-icon>
                  <span>Edit schedule</span>
                </button>
                <button
                  type="button"
                  class="tl-seg-btn mode-once ${c === "move_once" ? "active" : ""}"
                  aria-pressed=${c === "move_once"}
                  @click=${() => s.onSelectDragMode("move_once")}
                >
                  <ha-icon icon="mdi:clock-edit-outline"></ha-icon>
                  <span>Move once</span>
                </button>
              </div>
            ` : l`<span class="sc-pill">Move once mode</span>`}
      </div>

      <span class="tl-hint">
        ${c === "edit" ? "Drag edges or bars to edit times (5m snap)" : `Drag bars to move ${v}'s run once`}
      </span>
    </div>

    <div class="tl-board">
      <div class="tl-sky-header">
        <div class="tl-status-row">
          <div class="tl-status-pills">
            <span class="tl-stat-pill sunrise">
              <ha-icon icon="mdi:weather-sunset-up"></ha-icon>
              <span>Sunrise ${o.sunrise}</span>
            </span>
            <span class="tl-stat-pill sunset">
              <ha-icon icon="mdi:weather-sunset-down"></ha-icon>
              <span>Sunset ${o.sunset}</span>
            </span>
            ${w !== null ? l`
                  <span class="tl-stat-pill now">
                    <ha-icon icon="mdi:clock-outline"></ha-icon>
                    <span>Now ${j(C)}</span>
                  </span>
                ` : h}
            ${M.length > 0 ? l`
                  <span class="tl-stat-pill away">
                    <ha-icon icon="mdi:shield-home-outline"></ha-icon>
                    <span>Away ${M[0].label}</span>
                  </span>
                ` : h}
          </div>
          <span class="sc-meta">${d.length} schedule${d.length === 1 ? "" : "s"}</span>
        </div>

        ${t.layout === "cards" ? l`
              <div class="tl-cards-sky-inset">
                <div class="tl-sky-ribbon" style=${z} aria-hidden="true"></div>
                ${ut()}
              </div>
            ` : l`<div class="tl-sky-ribbon" style=${z} aria-hidden="true"></div>`}
      </div>

      ${d.length === 0 ? l`<div class="ss-empty">No enabled schedules on ${(i == null ? void 0 : i.label) ?? t.selectedDay}.</div>` : t.layout === "cards" ? l`
              <div class="tl-cards-body ${M.length > 0 ? "has-away" : ""}">
                ${ze(
    _,
    x,
    w,
    M,
    p,
    "tl-cards-overlay"
  )}
                ${d.map((f) => {
    var N;
    const y = f.schedule, $ = y.action === "off" ? "129, 140, 248" : ce(y.color_temp || 3e3), I = ((N = t.activeDrag) == null ? void 0 : N.barKey) === f.key, k = I ? t.activeDrag.preview.timeRangeLabel : f.timeRangeLabel, b = y.action === "off" ? "mdi:lightbulb-off-outline" : y.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", R = Ke(y), D = y.action === "off" ? R > 0 ? `Fade off · ${ae(R)}` : "Turn Off" : `${y.brightness}% · ${y.color_temp}K${R > 0 ? ` · ${ae(R)} fade` : ""}`, T = qe(y, e.devices.devices);
    return l`
                    <div
                      class="tl-card ${I ? "is-dragging" : ""} ${f.isSkippedDay ? "is-skipped" : ""}"
                      style="--row-rgb: ${$};"
                    >
                      <div class="tl-card-hdr">
                        <div class="tl-card-id">
                          <span class="tl-icon-badge" aria-hidden="true">
                            <ha-icon icon=${b}></ha-icon>
                          </span>
                          <div class="tl-card-text">
                            <div class="tl-card-title">
                              <span class="tl-card-name">${y.name}</span>
                              ${f.sunTriggerLabel && !f.isOneTimeOverride ? l`<span class="sc-pill amber">${f.sunTriggerLabel}</span>` : h}
                              ${f.oneOffLabel ? l`<span class="sc-pill">${f.oneOffLabel}</span>` : h}
                              ${f.isOneTimeOverride ? l`<span class="sc-pill">Moved once</span>` : h}
                              ${f.isOvernightTail ? l`<span class="sc-meta">(overnight)</span>` : h}
                              ${f.isSkippedDay ? l`<span class="sc-pill amber">Skipped</span>` : h}
                              ${f.awayJitterMin && !f.isOneTimeOverride && !f.isSkippedDay ? l`
                                    <span class="sc-pill indigo">
                                      Away ${f.awayJitterMin > 0 ? `+${f.awayJitterMin}` : f.awayJitterMin}m
                                    </span>
                                  ` : h}
                              ${f.hasConflict ? l`<span class="sc-pill amber">Conflict</span>` : h}
                            </div>
                            <div class="tl-card-sub">${T} · ${D}</div>
                          </div>
                        </div>

                        <div class="tl-card-actions">
                          <span class="tl-time-chip">${k}</span>
                          ${f.isOneTimeOverride ? l`
                                <button
                                  type="button"
                                  class="tl-icon-btn"
                                  title="Revert one-time move"
                                  aria-label="Revert one-time move for ${y.name}"
                                  ?disabled=${t.busy}
                                  @click=${() => s.onClearOverride(y)}
                                >
                                  <ha-icon icon="mdi:undo"></ha-icon>
                                </button>
                              ` : h}
                          ${r ? l`
                                <button
                                  type="button"
                                  class="tl-icon-btn"
                                  title="Edit ${y.name}"
                                  aria-label="Edit ${y.name}"
                                  @click=${() => s.onEditSchedule(y)}
                                >
                                  <ha-icon icon="mdi:pencil-outline"></ha-icon>
                                </button>
                              ` : h}
                        </div>
                      </div>

                      ${ht(
      f,
      $,
      o,
      c,
      r,
      e.sun_times.date,
      t.activeDrag,
      t.busy,
      s,
      ze(_, x, w, [], p, "")
    )}
                    </div>
                  `;
  })}
              </div>
            ` : l`
              <div class="tl-compact-hdr">
                <div class="tl-compact-hdr-label">Schedule</div>
                <div class="tl-compact-hdr-ruler">${ut()}</div>
              </div>
              <div class="tl-compact-body">
                ${ze(
    _,
    x,
    w,
    M,
    p,
    "tl-compact-overlay"
  )}
                ${d.map((f) => {
    var b;
    const y = f.schedule, $ = y.action === "off" ? "129, 140, 248" : ce(y.color_temp || 3e3), I = ((b = t.activeDrag) == null ? void 0 : b.barKey) === f.key, k = I ? t.activeDrag.preview.timeRangeLabel : f.timeRangeLabel;
    return l`
                    <div
                      class="tl-compact-row ${I ? "is-dragging" : ""} ${f.isSkippedDay ? "is-skipped" : ""}"
                      style="--row-rgb: ${$};"
                    >
                      <div class="tl-compact-meta">
                        <div class="tl-compact-meta-main">
                          <div class="tl-compact-name-line">
                            <span class="tl-color-dot" aria-hidden="true"></span>
                            <span class="tl-compact-name" title=${y.name}>${y.name}</span>
                            ${f.hasConflict ? l`<span class="sc-pill amber">!</span>` : h}
                          </div>
                          <div class="tl-compact-time">
                            <span>${k}</span>
                            ${f.sunTriggerLabel && !f.isOneTimeOverride ? l`<span class="sc-pill amber">${f.sunTriggerLabel}</span>` : h}
                            ${f.isOneTimeOverride ? l`<span class="sc-pill">Once</span>` : h}
                            ${f.isSkippedDay ? l`<span class="sc-pill amber">Skipped</span>` : h}
                          </div>
                        </div>

                        <div class="tl-card-actions">
                          ${f.isOneTimeOverride ? l`
                                <button
                                  type="button"
                                  class="tl-icon-btn"
                                  title="Revert one-time move"
                                  aria-label="Revert one-time move for ${y.name}"
                                  ?disabled=${t.busy}
                                  @click=${() => s.onClearOverride(y)}
                                >
                                  <ha-icon icon="mdi:undo"></ha-icon>
                                </button>
                              ` : h}
                          ${r ? l`
                                <button
                                  type="button"
                                  class="tl-icon-btn"
                                  title="Edit ${y.name}"
                                  aria-label="Edit ${y.name}"
                                  @click=${() => s.onEditSchedule(y)}
                                >
                                  <ha-icon icon="mdi:pencil-outline"></ha-icon>
                                </button>
                              ` : h}
                        </div>
                      </div>

                      <div class="tl-compact-track-cell">
                        ${ht(
      f,
      $,
      o,
      c,
      r,
      e.sun_times.date,
      t.activeDrag,
      t.busy,
      s
    )}
                      </div>
                    </div>
                  `;
  })}
              </div>
            `}
    </div>
  `;
}
var Cs = Object.defineProperty, Ps = Object.getOwnPropertyDescriptor, E = (e, t, s, a) => {
  for (var i = a > 1 ? void 0 : a ? Ps(t, s) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (i = (a ? o(t, s, i) : o(i)) || i);
  return a && i && Cs(t, s, i), i;
};
let P = class extends se {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:schedule-studio-card"
    }, this.compact = !1, this.panelMode = !1, this._studio = null, this._tab = "schedules", this._selectedDay = "mon", this._timelineLayout = P._loadTimelineLayout(), this._timelineDragMode = "edit", this._timelineActiveDrag = null, this._draft = null, this._editingSavedId = null, this._deviceSearch = "", this._settingsDraft = null, this._deletedOpen = !1, this._conflictsOpen = !1, this._awayConfigOpen = !1, this._kelvinRangeOpen = !1, this._hiddenDevicesOpen = !1, this._advancedOpen = !1, this._busy = !1, this._editorValidation = !1, this._toast = null, this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null, this._discardModal = null, this._unsub = null, this._subscribedConn = null, this._subscribing = !1, this._hasInitialTab = !1, this._toastTimer = null, this._wasModalOpen = !1, this._timelineDragSession = null, this._handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (this._timelineDragSession) {
          this._cancelTimelineDrag();
          return;
        }
        (this._skipModal || this._previewModal || this._importModal || this._purgeModal || this._discardModal) && (this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null, this._discardModal = null);
      }
    }, this._onTimelinePointerMove = (e) => {
      const t = this._timelineDragSession;
      if (!t || e.pointerId !== t.pointerId) return;
      const s = e.clientX - t.startX, a = e.clientY - t.startY;
      if (!t.engaged) {
        if (t.pointerType === "touch") {
          if (Math.abs(a) >= 6 && Math.abs(a) > Math.abs(s)) {
            this._cancelTimelineDrag();
            return;
          }
          if (Math.abs(s) < 6) return;
        } else if (Math.abs(s) < 3)
          return;
        t.engaged = !0;
      }
      const i = s / t.trackWidth * 1440, n = lt(t.bar, t.kind, i, t.mode, t.daySun);
      t.preview = n, this._timelineActiveDrag = { barKey: t.bar.key, kind: t.kind, preview: n };
    }, this._onTimelinePointerUp = (e) => {
      var s;
      const t = this._timelineDragSession;
      if (!(!t || e.pointerId !== t.pointerId)) {
        if (this._detachTimelineListeners(), this._timelineDragSession = null, this._timelineActiveDrag = null, !t.engaged) {
          t.kind === "move" && ((s = this._studio) != null && s.permissions.can_edit) && this._openEditSchedule(t.bar.schedule);
          return;
        }
        t.barEl && (t.barEl.dataset.justDragged = "1"), t.preview.changed && this._commitTimelineDrag(t);
      }
    }, this._onTimelinePointerCancel = (e) => {
      const t = this._timelineDragSession;
      !t || e.pointerId !== t.pointerId || this._cancelTimelineDrag();
    };
  }
  static _loadTimelineLayout() {
    try {
      return window.localStorage.getItem("schedule_studio.timeline_layout") === "compact" ? "compact" : "cards";
    } catch {
      return "cards";
    }
  }
  _setTimelineLayout(e) {
    this._timelineLayout = e;
    try {
      window.localStorage.setItem("schedule_studio.timeline_layout", e);
    } catch {
    }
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
  setConfig(e) {
    const t = ["schedules", "timeline", "editor", "settings"];
    this.config = { ...e }, this.compact = !!e.compact;
    const s = e.default_tab && t.includes(e.default_tab) ? e.default_tab : void 0;
    s && (!this._hasInitialTab || s !== this._lastDefaultTab) ? (this._tab = e.hide_settings && s === "settings" ? "schedules" : s, this._lastDefaultTab = s, this._hasInitialTab = !0) : this._hasInitialTab || (this._hasInitialTab = !0), e.hide_settings && this._tab === "settings" && (this._tab = "schedules");
  }
  getCardSize() {
    return this.compact ? 5 : 8;
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this._handleKeyDown), this._ensureSubscribed();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("keydown", this._handleKeyDown), this._cancelTimelineDrag(), this._clearToastTimer(), this._teardownSub();
  }
  updated() {
    var t, s;
    (t = this.hass) != null && t.connection && this._subscribedConn !== this.hass.connection && !this._subscribing && this._ensureSubscribed();
    const e = !!(this._skipModal || this._previewModal || this._importModal || this._purgeModal || this._discardModal);
    e && !this._wasModalOpen && ((s = this.renderRoot.querySelector(".ss-modal")) == null || s.focus()), this._wasModalOpen = e;
  }
  _teardownSub() {
    this._unsub && (this._unsub(), this._unsub = null), this._subscribedConn = null;
  }
  async _ensureSubscribed() {
    var t, s, a;
    const e = (t = this.hass) == null ? void 0 : t.connection;
    if (!(!e || this._subscribing || this._subscribedConn === e)) {
      this._teardownSub(), this._subscribing = !0;
      try {
        const i = await e.subscribeMessage(
          (n) => {
            const o = this._studio, d = o === null, r = !this._settingsDraft || !o || !Ne(this._settingsDraft, o.settings);
            this._studio = n, d && (this._selectedDay = Ve(n.sun_times.date)), r && (this._settingsDraft = structuredClone(n.settings));
          },
          { type: "schedule_studio/subscribe" }
        );
        if (!this.isConnected || ((s = this.hass) == null ? void 0 : s.connection) !== e) {
          i();
          return;
        }
        this._unsub = i, this._subscribedConn = e;
      } catch (i) {
        this.isConnected && this._showToast("error", `Failed to connect to Schedule Studio: ${this._errText(i)}`);
      } finally {
        this._subscribing = !1, this.isConnected && ((a = this.hass) != null && a.connection) && this._subscribedConn !== this.hass.connection && this._ensureSubscribed();
      }
    }
  }
  _errText(e) {
    return e && typeof e == "object" && "message" in e ? String(e.message) : String(e);
  }
  _clearToastTimer() {
    this._toastTimer !== null && (window.clearTimeout(this._toastTimer), this._toastTimer = null);
  }
  _showToast(e, t, s) {
    this._clearToastTimer(), this._toast = {
      kind: e,
      text: t,
      actionLabel: s == null ? void 0 : s.label,
      onAction: s == null ? void 0 : s.onClick
    }, e === "info" && (this._toastTimer = window.setTimeout(() => {
      this._toast = null, this._toastTimer = null;
    }, s ? 6500 : 4200));
  }
  async _withBusy(e) {
    if (!this._busy) {
      this._busy = !0;
      try {
        return await e();
      } finally {
        this._busy = !1;
      }
    }
  }
  _scrollToTop() {
    this.panelMode ? window.scrollTo({ top: 0, behavior: "smooth" }) : this.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  _hasUnsavedChanges() {
    const e = this._studio;
    if (!e) return null;
    if (this._tab === "editor" && this._draft) {
      const s = (this._editingSavedId ? e.schedules.find((a) => a.id === this._editingSavedId) ?? null : null) ?? oe(e.settings, e.sun_times.date);
      if (wt(this._draft, s))
        return {
          title: "Discard Unsaved Schedule?",
          message: "You have unsaved changes in the Editor. Leave without saving?"
        };
    }
    return this._tab === "settings" && this._settingsDraft && Ne(this._settingsDraft, e.settings) ? {
      title: "Discard Unsaved Settings?",
      message: "You have unsaved changes in Settings. Leave without saving?"
    } : null;
  }
  _runAfterDirtyCheck(e) {
    const t = this._hasUnsavedChanges();
    if (t) {
      this._discardModal = {
        ...t,
        onConfirm: () => {
          this._discardModal = null, this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._studio && (this._settingsDraft = structuredClone(this._studio.settings)), e();
        }
      };
      return;
    }
    e();
  }
  async _send(e) {
    var t;
    if (!((t = this.hass) != null && t.connection)) return null;
    try {
      return await this.hass.connection.sendMessagePromise(e);
    } catch (s) {
      return this._showToast("error", this._errText(s)), null;
    }
  }
  _openNewSchedule() {
    if (!this._studio) return;
    const e = this._studio;
    this._runAfterDirtyCheck(() => {
      this._draft = oe(e.settings, e.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop();
    });
  }
  _openEditSchedule(e) {
    this._runAfterDirtyCheck(() => {
      this._draft = structuredClone(e), this._editingSavedId = e.id, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop();
    });
  }
  async _saveDraft() {
    const e = this._draft ?? (this._studio ? oe(this._studio.settings, this._studio.sun_times.date) : null);
    if (!e) return;
    const t = kt(e);
    if (t.length > 0) {
      this._editorValidation = !0;
      const s = t[0].field, a = s === "name" ? "#ss-name" : s === "days" ? "#ss-days-field" : "#ss-devices-card";
      requestAnimationFrame(() => {
        const i = this.renderRoot.querySelector(a);
        i == null || i.scrollIntoView({ behavior: "smooth", block: "center" }), s === "name" && (i == null || i.focus());
      });
      return;
    }
    await this._withBusy(async () => {
      const s = Re(e), a = await this._send({
        type: "schedule_studio/upsert_schedule",
        schedule: s
      });
      a && (this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._tab = "schedules", this._scrollToTop(), this._showToast("info", `Saved "${a.schedule.name}".`));
    });
  }
  async _executePreview(e, t) {
    await this._withBusy(async () => {
      await this._send({
        type: "schedule_studio/run_schedule",
        schedule_id: e,
        leg: t,
        force_preview: !0
      }) && this._showToast("info", `Preview triggered (${t} leg).`);
    });
  }
  async _exportJson() {
    var i;
    const e = await this._send({
      type: "schedule_studio/export_json"
    });
    if (!e) return;
    const t = new Blob([JSON.stringify(e.backup, null, 2)], { type: "application/json" }), s = URL.createObjectURL(t), a = document.createElement("a");
    a.href = s, a.download = `schedule-studio-backup-${((i = this._studio) == null ? void 0 : i.sun_times.date) ?? "export"}.json`, a.click(), window.setTimeout(() => URL.revokeObjectURL(s), 1e3);
  }
  _startTimelineDrag(e, t, s, a) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const i = this._studio;
    if (!i || this._busy) return;
    const n = i.permissions.can_edit ? this._timelineDragMode : "move_once", o = $t(t, n, i.permissions.can_edit, i.sun_times.date);
    if (s === "start" && !o.canStart || s === "end" && !o.canEnd || s === "move" && !o.canMove)
      return;
    const d = e.currentTarget, r = (d == null ? void 0 : d.closest("[data-tl-track]")) ?? null, c = (d == null ? void 0 : d.closest(".tl-bar")) ?? d;
    if (!r) return;
    const g = Math.max(100, r.getBoundingClientRect().width);
    (e.pointerType !== "touch" || s !== "move") && e.preventDefault(), this._cancelTimelineDrag();
    const m = lt(t, s, 0, n, a), _ = s !== "move";
    this._timelineDragSession = {
      bar: t,
      kind: s,
      daySun: a,
      mode: n,
      isMidCycleOffOnly: o.isMidCycleOffOnly,
      pointerId: e.pointerId,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      trackWidth: g,
      barEl: c,
      engaged: _,
      preview: m
    }, _ && (this._timelineActiveDrag = { barKey: t.key, kind: s, preview: m }), window.addEventListener("pointermove", this._onTimelinePointerMove), window.addEventListener("pointerup", this._onTimelinePointerUp), window.addEventListener("pointercancel", this._onTimelinePointerCancel);
  }
  _detachTimelineListeners() {
    window.removeEventListener("pointermove", this._onTimelinePointerMove), window.removeEventListener("pointerup", this._onTimelinePointerUp), window.removeEventListener("pointercancel", this._onTimelinePointerCancel);
  }
  _cancelTimelineDrag() {
    this._detachTimelineListeners(), this._timelineDragSession = null, this._timelineActiveDrag = null;
  }
  async _commitTimelineDrag(e) {
    const { bar: t, daySun: s, mode: a, isMidCycleOffOnly: i, preview: n } = e;
    await this._withBusy(async () => {
      if (a === "edit") {
        const c = structuredClone(t.schedule), g = as(t, n, s), m = await this._send({
          type: "schedule_studio/upsert_schedule",
          schedule: Re(g)
        });
        m && this._showToast("info", `Updated "${m.schedule.name}" (${n.timeRangeLabel}).`, {
          label: "Undo",
          onClick: () => {
            this._withBusy(async () => {
              const _ = await this._send({
                type: "schedule_studio/upsert_schedule",
                schedule: Re(c)
              });
              _ && this._showToast("info", `Reverted "${_.schedule.name}".`);
            });
          }
        });
        return;
      }
      const o = t.schedule.next_override ? structuredClone(t.schedule.next_override) : null, d = ns(t, n, i), r = await this._send({
        type: "schedule_studio/override_next",
        ...d
      });
      if (r) {
        const c = ne(d.for_date);
        this._showToast(
          "info",
          `Moved "${r.schedule.name}" (${n.timeRangeLabel})${c ? ` for ${c}` : ""}.`,
          {
            label: "Undo",
            onClick: () => {
              this._withBusy(async () => {
                o ? await this._send({
                  type: "schedule_studio/override_next",
                  schedule_id: t.schedule.id,
                  for_date: o.for_date,
                  ...o.mode === "off_only" ? { off_time: o.off_time } : {
                    start_time: o.start_time,
                    ...o.off_time ? { off_time: o.off_time } : {}
                  }
                }) && this._showToast("info", `Restored previous move for "${t.schedule.name}".`) : await this._send({
                  type: "schedule_studio/clear_override",
                  schedule_id: t.schedule.id
                }) && this._showToast("info", `Reverted one-time move for "${t.schedule.name}".`);
              });
            }
          }
        );
      }
    });
  }
  _openAwaySettings() {
    const e = this._studio;
    if (!e || this.config.hide_settings) return;
    const t = () => {
      this._tab !== "settings" && (this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._settingsDraft = structuredClone(e.settings), this._tab = "settings"), requestAnimationFrame(() => {
        const s = this.renderRoot.querySelector("#ss-away-mode-card");
        s == null || s.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    this._tab === "settings" ? t() : this._runAfterDirtyCheck(t);
  }
  async _toggleAwayMode(e) {
    await this._withBusy(async () => {
      var o;
      const t = this._studio, s = (o = this._settingsDraft) == null ? void 0 : o.away_mode, a = t == null ? void 0 : t.settings.away_mode, n = !!(t != null && t.permissions.can_admin_actions) && !!s && JSON.stringify(s) !== JSON.stringify(a ?? null) ? await this._send({
        type: "schedule_studio/update_settings",
        settings: { away_mode: { ...s, enabled: e } }
      }) : await this._send({
        type: "schedule_studio/set_away_mode",
        enabled: e
      });
      n && (this._settingsDraft && n.settings.away_mode && (this._settingsDraft = {
        ...this._settingsDraft,
        away_mode: structuredClone(n.settings.away_mode)
      }), e || (this._awayConfigOpen = !1), this._showToast("info", e ? "Away Mode turned on." : "Away Mode turned off."));
    });
  }
  _renderHeaderBanners(e) {
    var i;
    const t = e.settings.away_mode, s = !this.config.hide_settings, a = ((i = e.away_sim_active_entities) == null ? void 0 : i.length) ?? 0;
    return l`
      <div class="ss-banners">
        ${t != null && t.enabled ? l`
              <div
                class="ss-banner indigo ${s ? "clickable" : ""}"
                role=${s ? "button" : h}
                tabindex=${s ? "0" : h}
                @click=${() => {
      s && this._openAwaySettings();
    }}
                @keydown=${(n) => {
      s && (n.key === "Enter" || n.key === " ") && (n.preventDefault(), this._openAwaySettings());
    }}
              >
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:shield-home-outline"></ha-icon>
                  <div>
                    <strong>Away Mode is active</strong>
                    <div>${Mt(t, a, e.sun_times.sunset)}</div>
                  </div>
                </div>
                <button
                  type="button"
                  class="ss-btn sm"
                  ?disabled=${this._busy}
                  @click=${(n) => {
      n.stopPropagation(), this._toggleAwayMode(!1);
    }}
                >
                  Turn Off
                </button>
              </div>
            ` : h}

        ${e.options.shadow_mode ? l`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:ghost-outline"></ha-icon>
                  <div>
                    <strong>Shadow / Dry-Run Mode is active.</strong>
                    Scheduled runs are logged without controlling physical devices.
                  </div>
                </div>
              </div>
            ` : h}

        ${e.conflicts.length > 0 ? l`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <div>
                    <strong>
                      ${e.conflicts.length} schedule conflict${e.conflicts.length === 1 ? "" : "s"} detected
                    </strong>
                    ${this._conflictsOpen ? l`
                          <ul class="ss-conflict-list">
                            ${e.conflicts.map((n) => l`<li>${n.message}</li>`)}
                          </ul>
                        ` : h}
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
            ` : h}

        ${e.active_fades.length > 0 ? l`
              <div class="ss-banner blue">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:chart-bell-curve-cumulative"></ha-icon>
                  <div>
                    <strong>
                      ${e.active_fades.length} active smooth fade${e.active_fades.length === 1 ? "" : "s"}
                    </strong>
                    (${e.active_fades.map((n) => `${n.direction.toUpperCase()} · ${n.entities.length} lamp${n.entities.length === 1 ? "" : "s"}`).join(", ")})
                  </div>
                </div>
                ${e.permissions.can_edit ? l`
                      <button
                        type="button"
                        class="ss-btn danger sm"
                        @click=${() => this._send({ type: "schedule_studio/cancel_fade" })}
                      >
                        Cancel
                      </button>
                    ` : h}
              </div>
            ` : h}
      </div>
    `;
  }
  _renderToast() {
    if (!this._toast) return h;
    const e = this._toast;
    return l`
      <div class="ss-toast-wrap" role=${e.kind === "error" ? "alert" : "status"} aria-live="polite">
        <div class="ss-toast ${e.kind === "error" ? "error" : ""}">
          <ha-icon
            icon=${e.kind === "error" ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}
          ></ha-icon>
          <span>${e.text}</span>
          <div class="ss-toast-actions">
            ${e.actionLabel && e.onAction ? l`
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    @click=${() => {
      const t = e.onAction;
      this._clearToastTimer(), this._toast = null, t == null || t();
    }}
                  >
                    ${e.actionLabel}
                  </button>
                ` : h}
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
      const { title: e, message: t, onConfirm: s } = this._discardModal;
      return l`
        <div class="ss-modal-backdrop" @click=${() => this._discardModal = null}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(a) => a.stopPropagation()}
          >
            <h3 id="ss-modal-title">${e}</h3>
            <p>${t}</p>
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
      const e = this._skipModal, t = e.schedule, s = !!(t.has_off_time && t.action === "on"), a = t.resolved_start_time ?? t.time, i = t.resolved_off_time ?? t.off_time, n = s && i ? `${a} → ${i}` : a, o = (r) => {
        if (this._skipModal)
          if (this._skipModal.isMidCycle)
            this._skipModal = {
              ...this._skipModal,
              offTime: ye(this._skipModal.offTime || i || "22:30", r),
              error: ""
            };
          else {
            const c = ye(this._skipModal.startTime || a, r), g = s && this._skipModal.offTime ? ye(this._skipModal.offTime, r) : this._skipModal.offTime;
            this._skipModal = {
              ...this._skipModal,
              startTime: c,
              offTime: g,
              error: ""
            };
          }
      }, d = (r) => {
        if (!this._skipModal || !r) return;
        let c = this._skipModal.offTime;
        if (s && c) {
          const g = L(this._skipModal.startTime), m = L(r);
          g !== null && m !== null && (c = ye(c, m - g));
        }
        this._skipModal = {
          ...this._skipModal,
          startTime: r,
          offTime: c,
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
            @click=${(r) => r.stopPropagation()}
          >
            <h3 id="ss-modal-title">Next Run — ${t.name}</h3>

            <div class="ss-seg equal">
              <button
                type="button"
                class="ss-seg-btn ${e.mode === "skip" ? "active amber" : ""}"
                @click=${() => {
        this._skipModal = { ...e, mode: "skip", error: "" };
      }}
              >
                <ha-icon icon="mdi:skip-next-circle-outline"></ha-icon>
                <span>Skip Next</span>
              </button>
              <button
                type="button"
                class="ss-seg-btn ${e.mode === "override" ? "active" : ""}"
                @click=${() => {
        this._skipModal = { ...e, mode: "override", error: "" };
      }}
              >
                <ha-icon icon="mdi:clock-edit-outline"></ha-icon>
                <span>Move Once</span>
              </button>
            </div>

            ${e.mode === "skip" ? l`
                  <p>${cs(t)}</p>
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
            schedule_id: t.id
          }) && this._showToast("info", `Skipped next run of "${t.name}".`, {
            label: "Undo",
            onClick: () => void this._send({
              type: "schedule_studio/clear_skip",
              schedule_id: t.id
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
        ([r, c]) => l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => o(r)}
                        >
                          ${c}
                        </button>
                      `
      )}
                  </div>

                  ${e.isMidCycle ? l`
                        <div class="ed-field">
                          <label for="ss-ov-off">One-Time Auto-Off Time</label>
                          <input
                            id="ss-ov-off"
                            class="ed-input"
                            type="time"
                            .value=${e.offTime}
                            @change=${(r) => {
        const c = r.target.value;
        c && this._skipModal && (this._skipModal = { ...this._skipModal, offTime: c, error: "" });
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
                              .value=${e.startTime}
                              @change=${(r) => d(r.target.value)}
                            />
                          </div>
                          ${s ? l`
                                <div class="ed-field">
                                  <label for="ss-ov-off">One-Time Auto-Off</label>
                                  <input
                                    id="ss-ov-off"
                                    class="ed-input"
                                    type="time"
                                    .value=${e.offTime}
                                    @change=${(r) => {
        const c = r.target.value;
        c && this._skipModal && (this._skipModal = {
          ...this._skipModal,
          offTime: c,
          error: ""
        });
      }}
                                  />
                                </div>
                              ` : h}
                        </div>
                      `}

                  <div class="ss-modal-preview">
                    ${e.isMidCycle ? l`
                          Auto-Off moves once to <strong>${e.offTime}</strong>, then returns to
                          normal (<strong>${i}</strong>).
                        ` : l`
                          Runs once at
                          <strong>${s ? `${e.startTime} → ${e.offTime}` : e.startTime}</strong>,
                          then returns to normal (<strong>${n}</strong>).
                        `}
                  </div>

                  ${e.error ? l`
                        <div class="ed-validation-msg" role="alert">
                          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
                          <span>${e.error}</span>
                        </div>
                      ` : h}

                  <div class="ss-modal-actions">
                    <button type="button" class="ss-btn" @click=${() => this._skipModal = null}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      class="ss-btn primary"
                      ?disabled=${this._busy}
                      @click=${async () => {
        var r;
        if (!(!((r = this.hass) != null && r.connection) || this._busy)) {
          this._busy = !0;
          try {
            const c = {
              type: "schedule_studio/override_next",
              schedule_id: t.id
            };
            e.isMidCycle ? c.off_time = e.offTime : (c.start_time = e.startTime, s && (c.off_time = e.offTime)), await this.hass.connection.sendMessagePromise(c), this._skipModal = null, this._showToast("info", `Moved "${t.name}" once.`, {
              label: "Undo",
              onClick: () => void this._send({
                type: "schedule_studio/clear_override",
                schedule_id: t.id
              })
            });
          } catch (c) {
            this._skipModal && (this._skipModal = {
              ...this._skipModal,
              error: this._errText(c)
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
      const { scheduleId: e, leg: t } = this._previewModal;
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
        this._previewModal = null, await this._executePreview(e, t);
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
      const e = this._importModal, t = Array.isArray(e.schedules) ? e.schedules.length : 0;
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
              (${t} schedule${t === 1 ? "" : "s"}).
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
            backup: e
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
      const { id: e, name: t, count: s } = this._purgeModal;
      return l`
        <div class="ss-modal-backdrop" @click=${() => this._purgeModal = null}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(a) => a.stopPropagation()}
          >
            <h3 id="ss-modal-title">
              ${e ? "Permanently Purge Schedule?" : "Permanently Purge All Deleted?"}
            </h3>
            <p>
              ${e ? l`This will permanently delete <strong>${t || e}</strong>. This cannot be undone.` : l`This will permanently delete all ${s} deleted schedule${s === 1 ? "" : "s"}. This cannot be undone.`}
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
          const a = await this._send(
            e ? { type: "schedule_studio/purge_deleted", schedule_id: e } : { type: "schedule_studio/purge_deleted" }
          );
          a && this._showToast(
            "info",
            `Permanently purged ${a.purged} schedule${a.purged === 1 ? "" : "s"}.`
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
    return h;
  }
  render() {
    const e = this._studio, t = !!this.config.hide_settings, s = [
      { id: "schedules", label: "Schedules", icon: "mdi:format-list-bulleted" },
      { id: "timeline", label: "Timeline", icon: "mdi:chart-timeline" },
      { id: "editor", label: "Editor", icon: "mdi:pencil-outline" },
      ...t ? [] : [{ id: "settings", label: "Settings", icon: "mdi:cog-outline" }]
    ], a = e && (this._draft ?? oe(e.settings, e.sun_times.date)), i = e && this._editingSavedId ? e.schedules.find((n) => n.id === this._editingSavedId) ?? null : null;
    return l`
      <ha-card>
        <div class="ss-accent-bar" aria-hidden="true"></div>
        ${this.panelMode ? h : l`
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
            @keydown=${(n) => {
      const o = s.findIndex((r) => r.id === this._tab);
      let d = -1;
      if (n.key === "ArrowRight" ? d = (o + 1) % s.length : n.key === "ArrowLeft" ? d = (o - 1 + s.length) % s.length : n.key === "Home" ? d = 0 : n.key === "End" && (d = s.length - 1), d >= 0) {
        n.preventDefault();
        const r = s[d];
        r.id !== this._tab && this._runAfterDirtyCheck(() => {
          r.id === "editor" && !this._draft && e && (this._draft = oe(e.settings, e.sun_times.date), this._editingSavedId = null), r.id === "settings" && e && (this._settingsDraft = structuredClone(e.settings)), this._editorValidation = !1, this._tab = r.id, this._scrollToTop(), requestAnimationFrame(() => {
            var c;
            (c = this.renderRoot.querySelector(".ss-tab.active")) == null || c.focus();
          });
        });
      }
    }}
          >
            ${s.map(
      (n) => l`
                <button
                  type="button"
                  role="tab"
                  aria-selected=${this._tab === n.id}
                  tabindex=${this._tab === n.id ? "0" : "-1"}
                  class="ss-tab ${this._tab === n.id ? "active" : ""}"
                  @click=${() => {
        n.id !== this._tab && this._runAfterDirtyCheck(() => {
          n.id === "editor" && e ? (this._draft = oe(e.settings, e.sun_times.date), this._editingSavedId = null, this._deviceSearch = "") : (this._draft = null, this._editingSavedId = null), n.id === "settings" && e && (this._settingsDraft = structuredClone(e.settings)), this._editorValidation = !1, this._tab = n.id, this._scrollToTop();
        });
      }}
                >
                  <ha-icon icon=${n.icon}></ha-icon>
                  <span>${n.label}</span>
                </button>
              `
    )}
          </div>
        </div>

        ${e ? this._renderHeaderBanners(e) : h}

        <div class="ss-body">
          ${e ? this._tab === "timeline" ? As(
      e,
      {
        selectedDay: this._selectedDay,
        layout: this._timelineLayout,
        dragMode: this._timelineDragMode,
        activeDrag: this._timelineActiveDrag,
        busy: this._busy
      },
      {
        onSelectDay: (n) => {
          this._selectedDay = n;
        },
        onSelectLayout: (n) => this._setTimelineLayout(n),
        onSelectDragMode: (n) => {
          this._timelineDragMode = n;
        },
        onEditSchedule: (n) => this._openEditSchedule(n),
        onClearOverride: (n) => void this._withBusy(async () => {
          await this._send({
            type: "schedule_studio/clear_override",
            schedule_id: n.id
          }) && this._showToast("info", `Reverted one-time move for "${n.name}".`);
        }),
        onBarPointerDown: (n, o, d, r) => this._startTimelineDrag(n, o, d, r)
      }
    ) : this._tab === "editor" && a ? ms(
      e,
      a,
      i,
      this._deviceSearch,
      {
        onPatchDraft: (n) => {
          this._draft = { ...a, ...n };
        },
        onDeviceSearch: (n) => {
          this._deviceSearch = n;
        },
        onSave: () => void this._saveDraft(),
        onCancel: () => {
          this._runAfterDirtyCheck(() => {
            this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._tab = "schedules", this._scrollToTop();
          });
        },
        onDuplicate: (n) => {
          this._withBusy(async () => {
            const o = await this._send({
              type: "schedule_studio/duplicate_schedule",
              schedule_id: n
            });
            o && (this._draft = structuredClone(o.schedule), this._editingSavedId = o.schedule.id, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop(), this._showToast("info", `Duplicated "${o.schedule.name}".`));
          });
        },
        onPreview: (n, o) => {
          e.options.shadow_mode ? this._previewModal = { scheduleId: n, leg: o } : this._executePreview(n, o);
        },
        onDelete: (n) => {
          const o = a.name || "schedule";
          this._withBusy(async () => {
            await this._send({
              type: "schedule_studio/soft_delete_schedule",
              schedule_id: n
            }) && (this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._tab = "schedules", this._scrollToTop(), this._showToast("info", `Deleted "${o}".`, {
              label: "Undo",
              onClick: () => {
                this._send({
                  type: "schedule_studio/restore_schedule",
                  schedule_id: n
                }).then((r) => {
                  r && this._showToast("info", `Restored "${o}".`);
                });
              }
            }));
          });
        }
      },
      { busy: this._busy, showValidation: this._editorValidation }
    ) : this._tab === "settings" && !t ? Ts(
      e,
      this._settingsDraft ?? structuredClone(e.settings),
      {
        onPatchSettings: (n) => {
          const o = this._settingsDraft ?? structuredClone(e.settings);
          this._settingsDraft = { ...o, ...n };
        },
        onPatchAwayMode: (n) => {
          const o = this._settingsDraft ?? structuredClone(e.settings), d = o.away_mode ?? St();
          this._settingsDraft = {
            ...o,
            away_mode: { ...d, ...n }
          };
        },
        onToggleAwayMode: (n) => void this._toggleAwayMode(n),
        onToggleAwayConfig: () => {
          this._awayConfigOpen = !this._awayConfigOpen;
        },
        onToggleKelvinRange: () => {
          this._kelvinRangeOpen = !this._kelvinRangeOpen;
        },
        onToggleHiddenDevices: () => {
          this._hiddenDevicesOpen = !this._hiddenDevicesOpen;
        },
        onToggleAdvanced: () => {
          this._advancedOpen = !this._advancedOpen;
        },
        onPatchBucket: (n, o) => {
          const d = this._settingsDraft ?? structuredClone(e.settings);
          this._settingsDraft = {
            ...d,
            buckets: { ...d.buckets, [n]: o }
          };
        },
        onPatchPreset: (n, o) => {
          const d = this._settingsDraft ?? structuredClone(e.settings);
          this._settingsDraft = {
            ...d,
            presets: { ...d.presets, [n]: o }
          };
        },
        onSaveSettings: () => {
          this._withBusy(async () => {
            const n = this._settingsDraft ?? structuredClone(e.settings), o = await this._send({
              type: "schedule_studio/update_settings",
              settings: n
            });
            o && (this._settingsDraft = structuredClone(o.settings), this._showToast("info", "Settings saved."));
          });
        },
        onResetSettings: () => {
          this._settingsDraft = structuredClone(e.settings);
        },
        onHideEntity: async (n) => {
          const o = Array.from(
            /* @__PURE__ */ new Set([...e.settings.hidden_entities, n])
          ), d = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: o }
          });
          d && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...d.settings.hidden_entities]
          });
        },
        onUnhideEntity: async (n) => {
          const o = e.settings.hidden_entities.filter((r) => r !== n), d = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: o }
          });
          d && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...d.settings.hidden_entities]
          });
        },
        onClearRescue: (n) => void this._send(
          n ? { type: "schedule_studio/clear_rescue", entity_id: n } : { type: "schedule_studio/clear_rescue" }
        ),
        onExportJson: () => void this._exportJson(),
        onImportJson: (n) => {
          this._importModal = n;
        },
        onError: (n) => this._showToast("error", n)
      },
      {
        busy: this._busy,
        awayConfigOpen: this._awayConfigOpen,
        kelvinRangeOpen: this._kelvinRangeOpen,
        hiddenDevicesOpen: this._hiddenDevicesOpen,
        advancedOpen: this._advancedOpen
      }
    ) : _s(
      e,
      { deletedOpen: this._deletedOpen },
      {
        onNewSchedule: () => this._openNewSchedule(),
        onEditSchedule: (n) => this._openEditSchedule(n),
        onToggleEnabled: (n) => void this._send({
          type: "schedule_studio/set_enabled",
          schedule_id: n.id,
          enabled: !n.enabled
        }),
        onRequestSkip: (n) => {
          const o = n.next_run_leg === "off" && !!n.has_off_time && n.action === "on";
          this._skipModal = {
            schedule: n,
            mode: "skip",
            startTime: n.resolved_start_time ?? n.time,
            offTime: n.resolved_off_time ?? n.off_time ?? "22:30",
            isMidCycle: o,
            error: ""
          };
        },
        onClearSkip: (n) => void this._send({
          type: "schedule_studio/clear_skip",
          schedule_id: n.id
        }),
        onClearOverride: (n) => void this._send({
          type: "schedule_studio/clear_override",
          schedule_id: n.id
        }).then((o) => {
          o && this._showToast("info", `Reverted "${n.name}" to normal.`);
        }),
        onToggleDeletedDrawer: () => {
          this._deletedOpen = !this._deletedOpen;
        },
        onRestoreDeleted: (n) => void this._send({
          type: "schedule_studio/restore_schedule",
          schedule_id: n
        }),
        onPurgeDeleted: (n) => {
          const o = n ? e.deleted_schedules.find((d) => d.id === n) : void 0;
          this._purgeModal = {
            id: n,
            name: o == null ? void 0 : o.name,
            count: e.deleted_schedules.length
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
P.styles = [Os, Ds];
E([
  Y({ attribute: !1 })
], P.prototype, "hass", 2);
E([
  Y({ attribute: !1 })
], P.prototype, "config", 2);
E([
  Y({ type: Boolean, reflect: !0 })
], P.prototype, "compact", 2);
E([
  Y({ type: Boolean, reflect: !0, attribute: "panel-mode" })
], P.prototype, "panelMode", 2);
E([
  U()
], P.prototype, "_studio", 2);
E([
  U()
], P.prototype, "_tab", 2);
E([
  U()
], P.prototype, "_selectedDay", 2);
E([
  U()
], P.prototype, "_timelineLayout", 2);
E([
  U()
], P.prototype, "_timelineDragMode", 2);
E([
  U()
], P.prototype, "_timelineActiveDrag", 2);
E([
  U()
], P.prototype, "_draft", 2);
E([
  U()
], P.prototype, "_editingSavedId", 2);
E([
  U()
], P.prototype, "_deviceSearch", 2);
E([
  U()
], P.prototype, "_settingsDraft", 2);
E([
  U()
], P.prototype, "_deletedOpen", 2);
E([
  U()
], P.prototype, "_conflictsOpen", 2);
E([
  U()
], P.prototype, "_awayConfigOpen", 2);
E([
  U()
], P.prototype, "_kelvinRangeOpen", 2);
E([
  U()
], P.prototype, "_hiddenDevicesOpen", 2);
E([
  U()
], P.prototype, "_advancedOpen", 2);
E([
  U()
], P.prototype, "_busy", 2);
E([
  U()
], P.prototype, "_editorValidation", 2);
E([
  U()
], P.prototype, "_toast", 2);
E([
  U()
], P.prototype, "_skipModal", 2);
E([
  U()
], P.prototype, "_previewModal", 2);
E([
  U()
], P.prototype, "_importModal", 2);
E([
  U()
], P.prototype, "_purgeModal", 2);
E([
  U()
], P.prototype, "_discardModal", 2);
P = E([
  He("schedule-studio-card")
], P);
let ve = class extends se {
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
ve.styles = ke`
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
  Y({ attribute: !1 })
], ve.prototype, "hass", 2);
E([
  Y({ type: Boolean })
], ve.prototype, "narrow", 2);
ve = E([
  He("schedule-studio-panel")
], ve);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  P as ScheduleStudioCard,
  ve as ScheduleStudioPanel
};
