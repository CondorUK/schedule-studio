/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ge = globalThis, Se = ge.ShadowRoot && (ge.ShadyCSS === void 0 || ge.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Me = Symbol(), Re = /* @__PURE__ */ new WeakMap();
let Ze = class {
  constructor(e, s, a) {
    if (this._$cssResult$ = !0, a !== Me) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (Se && e === void 0) {
      const a = s !== void 0 && s.length === 1;
      a && (e = Re.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), a && Re.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ut = (t) => new Ze(typeof t == "string" ? t : t + "", void 0, Me), Te = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((a, i, n) => a + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + t[n + 1], t[0]);
  return new Ze(s, t, Me);
}, ht = (t, e) => {
  if (Se) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const a = document.createElement("style"), i = ge.litNonce;
    i !== void 0 && a.setAttribute("nonce", i), a.textContent = s.cssText, t.appendChild(a);
  }
}, Le = Se ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const a of e.cssRules) s += a.cssText;
  return ut(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: gt, defineProperty: ft, getOwnPropertyDescriptor: bt, getOwnPropertyNames: mt, getOwnPropertySymbols: _t, getPrototypeOf: vt } = Object, V = globalThis, Ue = V.trustedTypes, yt = Ue ? Ue.emptyScript : "", ve = V.reactiveElementPolyfillSupport, ae = (t, e) => t, fe = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? yt : null;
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
} }, Ae = (t, e) => !gt(t, e), je = { attribute: !0, type: String, converter: fe, reflect: !1, useDefault: !1, hasChanged: Ae };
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
      const a = Symbol(), i = this.getPropertyDescriptor(e, a, s);
      i !== void 0 && ft(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, s, a) {
    const { get: i, set: n } = bt(this.prototype, e) ?? { get() {
      return this[s];
    }, set(o) {
      this[s] = o;
    } };
    return { get: i, set(o) {
      const c = i == null ? void 0 : i.call(this);
      n == null || n.call(this, o), this.requestUpdate(e, c, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? je;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ae("elementProperties"))) return;
    const e = vt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ae("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ae("properties"))) {
      const s = this.properties, a = [...mt(s), ..._t(s)];
      for (const i of a) this.createProperty(i, s[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const s = litPropertyMetadata.get(e);
      if (s !== void 0) for (const [a, i] of s) this.elementProperties.set(a, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, a] of this.elementProperties) {
      const i = this._$Eu(s, a);
      i !== void 0 && this._$Eh.set(i, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const s = [];
    if (Array.isArray(e)) {
      const a = new Set(e.flat(1 / 0).reverse());
      for (const i of a) s.unshift(Le(i));
    } else e !== void 0 && s.push(Le(e));
    return s;
  }
  static _$Eu(e, s) {
    const a = s.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const a of s.keys()) this.hasOwnProperty(a) && (e.set(a, this[a]), delete this[a]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ht(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((s) => {
      var a;
      return (a = s.hostConnected) == null ? void 0 : a.call(s);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var a;
      return (a = s.hostDisconnected) == null ? void 0 : a.call(s);
    });
  }
  attributeChangedCallback(e, s, a) {
    this._$AK(e, a);
  }
  _$ET(e, s) {
    var n;
    const a = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, a);
    if (i !== void 0 && a.reflect === !0) {
      const o = (((n = a.converter) == null ? void 0 : n.toAttribute) !== void 0 ? a.converter : fe).toAttribute(s, a.type);
      this._$Em = e, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var n, o;
    const a = this.constructor, i = a._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const c = a.getPropertyOptions(i), r = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((n = c.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? c.converter : fe;
      this._$Em = i;
      const d = r.fromAttribute(s, c.type);
      this[i] = d ?? ((o = this._$Ej) == null ? void 0 : o.get(i)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(e, s, a, i = !1, n) {
    var o;
    if (e !== void 0) {
      const c = this.constructor;
      if (i === !1 && (n = this[e]), a ?? (a = c.getPropertyOptions(e)), !((a.hasChanged ?? Ae)(n, s) || a.useDefault && a.reflect && n === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(c._$Eu(e, a)))) return;
      this.C(e, s, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: a, reflect: i, wrapped: n }, o) {
    a && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, o ?? s ?? this[e]), n !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || a || (s = void 0), this._$AL.set(e, s)), i === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
    var a;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, o] of this._$Ep) this[n] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, o] of i) {
        const { wrapped: c } = o, r = this[n];
        c !== !0 || this._$AL.has(n) || r === void 0 || this.C(n, void 0, o, r);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (a = this._$EO) == null || a.forEach((i) => {
        var n;
        return (n = i.hostUpdate) == null ? void 0 : n.call(i);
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
    (s = this._$EO) == null || s.forEach((a) => {
      var i;
      return (i = a.hostUpdated) == null ? void 0 : i.call(a);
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
Z.elementStyles = [], Z.shadowRootOptions = { mode: "open" }, Z[ae("elementProperties")] = /* @__PURE__ */ new Map(), Z[ae("finalized")] = /* @__PURE__ */ new Map(), ve == null || ve({ ReactiveElement: Z }), (V.reactiveElementVersions ?? (V.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ne = globalThis, Ie = (t) => t, be = ne.trustedTypes, Be = be ? be.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Qe = "$lit$", H = `lit$${Math.random().toFixed(9).slice(2)}$`, et = "?" + H, $t = `<${et}>`, Y = document, oe = () => Y.createComment(""), re = (t) => t === null || typeof t != "object" && typeof t != "function", Oe = Array.isArray, xt = (t) => Oe(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ye = `[ 	
\f\r]`, ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Fe = /-->/g, He = />/g, K = RegExp(`>|${ye}(?:([^\\s"'>=/]+)(${ye}*=${ye}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ve = /'/g, Ke = /"/g, tt = /^(?:script|style|textarea|title)$/i, wt = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), l = wt(1), Q = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), We = /* @__PURE__ */ new WeakMap(), W = Y.createTreeWalker(Y, 129);
function st(t, e) {
  if (!Oe(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Be !== void 0 ? Be.createHTML(e) : e;
}
const kt = (t, e) => {
  const s = t.length - 1, a = [];
  let i, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = ie;
  for (let c = 0; c < s; c++) {
    const r = t[c];
    let d, f, m = -1, k = 0;
    for (; k < r.length && (o.lastIndex = k, f = o.exec(r), f !== null); ) k = o.lastIndex, o === ie ? f[1] === "!--" ? o = Fe : f[1] !== void 0 ? o = He : f[2] !== void 0 ? (tt.test(f[2]) && (i = RegExp("</" + f[2], "g")), o = K) : f[3] !== void 0 && (o = K) : o === K ? f[0] === ">" ? (o = i ?? ie, m = -1) : f[1] === void 0 ? m = -2 : (m = o.lastIndex - f[2].length, d = f[1], o = f[3] === void 0 ? K : f[3] === '"' ? Ke : Ve) : o === Ke || o === Ve ? o = K : o === Fe || o === He ? o = ie : (o = K, i = void 0);
    const x = o === K && t[c + 1].startsWith("/>") ? " " : "";
    n += o === ie ? r + $t : m >= 0 ? (a.push(d), r.slice(0, m) + Qe + r.slice(m) + H + x) : r + H + (m === -2 ? c : x);
  }
  return [st(t, n + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), a];
};
class le {
  constructor({ strings: e, _$litType$: s }, a) {
    let i;
    this.parts = [];
    let n = 0, o = 0;
    const c = e.length - 1, r = this.parts, [d, f] = kt(e, s);
    if (this.el = le.createElement(d, a), W.currentNode = this.el.content, s === 2 || s === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (i = W.nextNode()) !== null && r.length < c; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const m of i.getAttributeNames()) if (m.endsWith(Qe)) {
          const k = f[o++], x = i.getAttribute(m).split(H), h = /([.?@])?(.*)/.exec(k);
          r.push({ type: 1, index: n, name: h[2], strings: x, ctor: h[1] === "." ? Mt : h[1] === "?" ? Tt : h[1] === "@" ? At : _e }), i.removeAttribute(m);
        } else m.startsWith(H) && (r.push({ type: 6, index: n }), i.removeAttribute(m));
        if (tt.test(i.tagName)) {
          const m = i.textContent.split(H), k = m.length - 1;
          if (k > 0) {
            i.textContent = be ? be.emptyScript : "";
            for (let x = 0; x < k; x++) i.append(m[x], oe()), W.nextNode(), r.push({ type: 2, index: ++n });
            i.append(m[k], oe());
          }
        }
      } else if (i.nodeType === 8) if (i.data === et) r.push({ type: 2, index: n });
      else {
        let m = -1;
        for (; (m = i.data.indexOf(H, m + 1)) !== -1; ) r.push({ type: 7, index: n }), m += H.length - 1;
      }
      n++;
    }
  }
  static createElement(e, s) {
    const a = Y.createElement("template");
    return a.innerHTML = e, a;
  }
}
function ee(t, e, s = t, a) {
  var o, c;
  if (e === Q) return e;
  let i = a !== void 0 ? (o = s._$Co) == null ? void 0 : o[a] : s._$Cl;
  const n = re(e) ? void 0 : e._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== n && ((c = i == null ? void 0 : i._$AO) == null || c.call(i, !1), n === void 0 ? i = void 0 : (i = new n(t), i._$AT(t, s, a)), a !== void 0 ? (s._$Co ?? (s._$Co = []))[a] = i : s._$Cl = i), i !== void 0 && (e = ee(t, i._$AS(t, e.values), i, a)), e;
}
class St {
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
    const { el: { content: s }, parts: a } = this._$AD, i = ((e == null ? void 0 : e.creationScope) ?? Y).importNode(s, !0);
    W.currentNode = i;
    let n = W.nextNode(), o = 0, c = 0, r = a[0];
    for (; r !== void 0; ) {
      if (o === r.index) {
        let d;
        r.type === 2 ? d = new ue(n, n.nextSibling, this, e) : r.type === 1 ? d = new r.ctor(n, r.name, r.strings, this, e) : r.type === 6 && (d = new Ot(n, this, e)), this._$AV.push(d), r = a[++c];
      }
      o !== (r == null ? void 0 : r.index) && (n = W.nextNode(), o++);
    }
    return W.currentNode = Y, i;
  }
  p(e) {
    let s = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(e, a, s), s += a.strings.length - 2) : a._$AI(e[s])), s++;
  }
}
class ue {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, s, a, i) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = a, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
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
    e = ee(this, e, s), re(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== Q && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : xt(e) ? this.k(e) : this._(e);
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
    var n;
    const { values: s, _$litType$: a } = e, i = typeof a == "number" ? this._$AC(e) : (a.el === void 0 && (a.el = le.createElement(st(a.h, a.h[0]), this.options)), a);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === i) this._$AH.p(s);
    else {
      const o = new St(i, this), c = o.u(this.options);
      o.p(s), this.T(c), this._$AH = o;
    }
  }
  _$AC(e) {
    let s = We.get(e.strings);
    return s === void 0 && We.set(e.strings, s = new le(e)), s;
  }
  k(e) {
    Oe(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let a, i = 0;
    for (const n of e) i === s.length ? s.push(a = new ue(this.O(oe()), this.O(oe()), this, this.options)) : a = s[i], a._$AI(n), i++;
    i < s.length && (this._$AR(a && a._$AB.nextSibling, i), s.length = i);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var a;
    for ((a = this._$AP) == null ? void 0 : a.call(this, !1, !0, s); e !== this._$AB; ) {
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
  constructor(e, s, a, i, n) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = i, this.options = n, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = u;
  }
  _$AI(e, s = this, a, i) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) e = ee(this, e, s, 0), o = !re(e) || e !== this._$AH && e !== Q, o && (this._$AH = e);
    else {
      const c = e;
      let r, d;
      for (e = n[0], r = 0; r < n.length - 1; r++) d = ee(this, c[a + r], s, r), d === Q && (d = this._$AH[r]), o || (o = !re(d) || d !== this._$AH[r]), d === u ? e = u : e !== u && (e += (d ?? "") + n[r + 1]), this._$AH[r] = d;
    }
    o && !i && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Mt extends _e {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class Tt extends _e {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class At extends _e {
  constructor(e, s, a, i, n) {
    super(e, s, a, i, n), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = ee(this, e, s, 0) ?? u) === Q) return;
    const a = this._$AH, i = e === u && a !== u || e.capture !== a.capture || e.once !== a.once || e.passive !== a.passive, n = e !== u && (a === u || i);
    i && this.element.removeEventListener(this.name, this, a), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ot {
  constructor(e, s, a) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ee(this, e);
  }
}
const $e = ne.litHtmlPolyfillSupport;
$e == null || $e(le, ue), (ne.litHtmlVersions ?? (ne.litHtmlVersions = [])).push("3.3.3");
const Ct = (t, e, s) => {
  const a = (s == null ? void 0 : s.renderBefore) ?? e;
  let i = a._$litPart$;
  if (i === void 0) {
    const n = (s == null ? void 0 : s.renderBefore) ?? null;
    a._$litPart$ = i = new ue(e.insertBefore(oe(), n), n, void 0, s ?? {});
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ct(s, this.renderRoot, this.renderOptions);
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
const Pt = { attribute: !0, type: String, converter: fe, reflect: !1, hasChanged: Ae }, Dt = (t = Pt, e, s) => {
  const { kind: a, metadata: i } = s;
  let n = globalThis.litPropertyMetadata.get(i);
  if (n === void 0 && globalThis.litPropertyMetadata.set(i, n = /* @__PURE__ */ new Map()), a === "setter" && ((t = Object.create(t)).wrapped = !0), n.set(s.name, t), a === "accessor") {
    const { name: o } = s;
    return { set(c) {
      const r = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(o, r, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(o, void 0, t, c), c;
    } };
  }
  if (a === "setter") {
    const { name: o } = s;
    return function(c) {
      const r = this[o];
      e.call(this, c), this.requestUpdate(o, r, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function F(t) {
  return (e, s) => typeof s == "object" ? Dt(t, e, s) : ((a, i, n) => {
    const o = i.hasOwnProperty(n);
    return i.constructor.createProperty(n, a), o ? Object.getOwnPropertyDescriptor(i, n) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function L(t) {
  return F({ ...t, state: !0, attribute: !1 });
}
var Et = Object.defineProperty, zt = Object.getOwnPropertyDescriptor, Pe = (t, e, s, a) => {
  for (var i = a > 1 ? void 0 : a ? zt(e, s) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (i = (a ? o(e, s, i) : o(i)) || i);
  return a && i && Et(e, s, i), i;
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
  F({ attribute: !1 })
], de.prototype, "hass", 2);
Pe([
  F({ attribute: !1 })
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
], Nt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], Rt = [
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
  const [s, a] = e.split(":"), i = Number(s), n = Number(a);
  return i < 0 || i > 23 || n < 0 || n > 59 ? null : i * 60 + n;
}
function B(t) {
  const e = Math.max(0, Math.min(1439, Math.round(t))), s = String(Math.floor(e / 60)).padStart(2, "0"), a = String(e % 60).padStart(2, "0");
  return `${s}:${a}`;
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
    const n = (e - 1500) / 5e3, o = Math.round(255 - Math.max(0, n - 0.65) * 40), c = Math.round(120 + Math.min(1, n * 1.35) * 125), r = Math.round(35 + Math.pow(n, 1.35) * 220);
    return `${o}, ${c}, ${r}`;
  }
  const s = (e - 6500) / 2500, a = Math.round(241 - s * 70), i = Math.round(245 - s * 35);
  return `${a}, ${i}, 255`;
}
function at(t, e) {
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
  const a = new Map(s.map((n) => [n.entity_id, n])), i = [];
  for (const n of e) {
    const o = a.get(n);
    !o || !(o.has_kelvin_bounds ?? o.supports_color_temp) || (t < o.min_color_temp_kelvin || t > o.max_color_temp_kelvin) && i.push(o);
  }
  return i;
}
function Ut(t, e) {
  const s = N(e.morning) ?? 300, a = N(e.afternoon) ?? 720, i = N(e.evening) ?? 960, n = N(e.night) ?? 1260, o = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const c of t) {
    const r = N(c.resolved_start_time ?? c.time) ?? 0;
    let d = "night";
    r >= s && r < a ? d = "morning" : r >= a && r < i ? d = "afternoon" : r >= i && r < n && (d = "evening"), o[d].items.push(c);
  }
  for (const c of Object.values(o))
    c.items.sort(
      (r, d) => (N(r.resolved_start_time ?? r.time) ?? 0) - (N(d.resolved_start_time ?? d.time) ?? 0)
    );
  return [o.morning, o.afternoon, o.evening, o.night].filter(
    (c) => c.items.length > 0
  );
}
function De(t) {
  const [e, s, a] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, a || 1));
}
function jt(t) {
  const e = t.getUTCFullYear(), s = String(t.getUTCMonth() + 1).padStart(2, "0"), a = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${s}-${a}`;
}
function te(t) {
  if (!t || t.length < 10) return "";
  const e = De(t);
  return `${e.getUTCDate()} ${Rt[e.getUTCMonth()]}`;
}
function Ee(t, e) {
  const s = De(t);
  return s.setUTCDate(s.getUTCDate() + e), jt(s);
}
function ze(t) {
  return Nt[De(t).getUTCDay()];
}
function nt(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const a = Ee(t, s);
    e.set(ze(a), { iso: a, isToday: s === 0 });
  }
  return ke.map((s) => {
    const a = e.get(s.key) ?? { iso: t, isToday: !1 };
    return {
      ...s,
      iso: a.iso,
      isToday: a.isToday,
      shortDate: te(a.iso)
    };
  });
}
function It(t, e, s) {
  const a = e == null ? void 0 : e[s];
  return a ? { sunrise: a.sunrise, sunset: a.sunset } : { sunrise: t.sunrise, sunset: t.sunset };
}
function we(t, e, s, a, i, n, o, c, r) {
  if (t === "time" || !r)
    return N(c ?? e);
  const d = N(t === "sunrise" ? r.sunrise : r.sunset);
  if (d === null) return N(c ?? e);
  const f = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let m = Math.max(0, Math.min(1439, d + f));
  const k = a ? N(i) : null, x = n ? N(o) : null;
  return k !== null && x !== null && k > x || (k !== null && m < k && (m = k), x !== null && m > x && (m = x)), m;
}
function Bt(t, e, s, a, i) {
  const o = nt(s).find((h) => h.key === e), c = (o == null ? void 0 : o.iso) ?? s, r = Ee(c, -1), d = ze(r), f = i == null ? void 0 : i[c], m = (i == null ? void 0 : i[r]) ?? f, k = /* @__PURE__ */ new Set();
  for (const h of a)
    h.days.includes(e) && (k.add(h.schedule_a_id), k.add(h.schedule_b_id));
  const x = [];
  for (const h of t) {
    if (!h.enabled) continue;
    const D = we(
      h.trigger_type,
      h.time,
      h.sun_offset,
      h.has_earliest,
      h.earliest_time,
      h.has_latest,
      h.latest_time,
      h.resolved_start_time,
      f
    );
    if (D === null) continue;
    const P = h.has_off_time && h.action === "on" ? we(
      h.off_trigger_type,
      h.off_time,
      h.off_sun_offset,
      h.off_has_earliest,
      h.off_earliest_time,
      h.off_has_latest,
      h.off_latest_time,
      h.resolved_off_time,
      f
    ) : null, U = P !== null && P < D, $ = P !== null ? we(
      h.trigger_type,
      h.time,
      h.sun_offset,
      h.has_earliest,
      h.earliest_time,
      h.has_latest,
      h.latest_time,
      h.resolved_start_time,
      m
    ) : null, R = P !== null && $ !== null && P < $, S = h.fade_type === "slow" ? Math.max(0, h.fade_duration) : 0, p = h.is_one_off ? h.one_off_date === c : h.days.includes(e), M = R && (h.is_one_off ? h.one_off_date === r : h.days.includes(d)), A = h.is_one_off ? te(h.one_off_date) : "", T = k.has(h.id), b = h.is_one_off ? null : h.next_override ?? null, j = !!(b && b.mode === "cycle" && b.for_date === c), I = !!(b && (b.mode === "cycle" && b.for_date === r || b.mode === "off_only" && b.for_date === c)), g = !!(b && b.mode === "off_only" && b.for_date === c && P !== null);
    if (M && !I && P !== null && P > 0) {
      const _ = P / 1440 * 100, v = S > 0 ? Math.min(_, S / 1440 * 100) : 0;
      x.push({
        key: `${h.id}_tail`,
        schedule: h,
        leftPct: 0,
        widthPct: _,
        fadeInPct: 0,
        fadeOutPct: v,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: T,
        oneOffLabel: A,
        timeRangeLabel: `00:00 → ${B(P)}`
      });
    }
    if (p && !j) {
      const _ = D / 1440 * 100;
      let v = P, w = U, O = !1;
      if (g && b) {
        const C = N(b.off_time);
        C !== null && (v = C, w = b.off_date !== c || C < D, O = !0);
      }
      if (v !== null) {
        const C = w ? 1440 : Math.max(D + 15, v), y = Math.max(1.2, (C - D) / 1440 * 100), G = S > 0 ? Math.min(y, S / 1440 * 100) : 0, se = !w && S > 0 ? Math.min(y, S / 1440 * 100) : 0;
        x.push({
          key: `${h.id}_head`,
          schedule: h,
          leftPct: _,
          widthPct: Math.min(100 - _, y),
          fadeInPct: G,
          fadeOutPct: se,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: T,
          oneOffLabel: A,
          isOneTimeOverride: O,
          timeRangeLabel: `${B(D)} → ${B(v)}${w ? " (+1d)" : ""}`
        });
      } else {
        const C = Math.max(20, S), y = Math.min(100 - _, C / 1440 * 100);
        x.push({
          key: `${h.id}_pt`,
          schedule: h,
          leftPct: _,
          widthPct: y,
          fadeInPct: h.action === "on" && S > 0 ? y : 0,
          fadeOutPct: h.action === "off" && S > 0 ? y : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: T,
          oneOffLabel: A,
          timeRangeLabel: `${B(D)}${S > 0 ? ` (${me(S)} fade)` : ""}`
        });
      }
    }
    if (b) {
      const _ = b.mode === "cycle" ? N(b.start_time) : null, v = b.off_time ? N(b.off_time) : null;
      if (b.mode === "cycle" && b.start_date === c && _ !== null) {
        const w = _ / 1440 * 100;
        if (v !== null && b.off_date) {
          const O = b.off_date !== b.start_date || v < _, C = O ? 1440 : Math.max(_ + 15, v), y = Math.max(1.2, (C - _) / 1440 * 100), G = S > 0 ? Math.min(y, S / 1440 * 100) : 0, se = !O && S > 0 ? Math.min(y, S / 1440 * 100) : 0;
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
            timeRangeLabel: `${B(_)} → ${B(v)}${O ? " (+1d)" : ""}`
          });
        } else {
          const O = Math.max(20, S), C = Math.min(100 - w, O / 1440 * 100);
          x.push({
            key: `${h.id}_ov_pt`,
            schedule: h,
            leftPct: w,
            widthPct: C,
            fadeInPct: h.action === "on" && S > 0 ? C : 0,
            fadeOutPct: h.action === "off" && S > 0 ? C : 0,
            isSpan: !1,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${B(_)}${S > 0 ? ` (${me(S)} fade)` : ""}`
          });
        }
      }
      if (v !== null && v > 0 && b.off_date === c && (b.mode === "cycle" && b.off_date !== b.start_date || b.mode === "off_only" && b.off_date !== b.for_date)) {
        const w = v / 1440 * 100, O = S > 0 ? Math.min(w, S / 1440 * 100) : 0;
        x.push({
          key: `${h.id}_ov_tail`,
          schedule: h,
          leftPct: 0,
          widthPct: w,
          fadeInPct: 0,
          fadeOutPct: O,
          isSpan: !0,
          isOvernightTail: !0,
          hasConflict: !1,
          oneOffLabel: "",
          isOneTimeOverride: !0,
          timeRangeLabel: `00:00 → ${B(v)}`
        });
      }
    }
  }
  return x.sort((h, D) => h.leftPct - D.leftPct || h.schedule.name.localeCompare(D.schedule.name)), x;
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
const Ft = [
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
  for (const s of Ft)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function Ne(t, e) {
  const s = new Set(t.exclude_entities ?? []), a = new Set(t.floors ?? []), i = new Set(t.areas ?? []), n = [], o = /* @__PURE__ */ new Set();
  for (const c of t.entities ?? [])
    c && !s.has(c) && !o.has(c) && (o.add(c), n.push(c));
  if (a.size > 0 || i.size > 0)
    for (const c of e)
      s.has(c.entity_id) || o.has(c.entity_id) || (c.floor_id && a.has(c.floor_id) || c.area_id && i.has(c.area_id)) && (o.add(c.entity_id), n.push(c.entity_id));
  return n;
}
function rt(t, e) {
  const s = (t.resolved_entities ?? Ne(t, e)).length, a = `${s} device${s === 1 ? "" : "s"}`, i = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.floor_id && r.floor_name && i.set(r.floor_id, r.floor_name), r.area_id && r.area_name && n.set(r.area_id, r.area_name);
  const o = [
    ...(t.floors ?? []).map((r) => i.get(r) ?? r),
    ...(t.areas ?? []).map((r) => n.get(r) ?? r)
  ];
  return o.length === 0 ? a : `${o.length <= 2 ? o.join(", ") : `${o.slice(0, 2).join(", ")} +${o.length - 2}`} · ${a}`;
}
function lt(t) {
  var a, i;
  const e = [];
  return t.name.trim() || e.push({ field: "name", message: "Enter a schedule name" }), !t.is_one_off && t.days.length === 0 && e.push({ field: "days", message: "Pick at least 1 day" }), t.entities.length > 0 || (((a = t.floors) == null ? void 0 : a.length) ?? 0) > 0 || (((i = t.areas) == null ? void 0 : i.length) ?? 0) > 0 || e.push({ field: "entities", message: "Select at least 1 device, room, or floor" }), e;
}
const Ht = [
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
function ct(t, e, s) {
  if (!t) return "";
  const a = [];
  if (t.randomize_enabled && a.push(`±${t.randomize_window_min}m random times`), t.activity_enabled && t.activity_entities.length > 0) {
    const i = t.activity_start_type === "sunset" ? `Sunset${s ? ` (${s})` : ""}` : t.activity_start_time, n = t.activity_entities.length, o = e > 0 ? ` · ${e} active now` : "";
    a.push(
      `Activity ${i} → ${t.activity_end_time} (${n} light${n === 1 ? "" : "s"}${o})`
    );
  }
  return a.length > 0 ? a.join(" · ") : "Enabled (no rules active yet)";
}
function pt(t, e) {
  for (const s of Ht)
    if (JSON.stringify(t[s] ?? null) !== JSON.stringify(e[s] ?? null))
      return !0;
  return !1;
}
function Vt(t) {
  const {
    skip_date: e,
    skip_mode: s,
    next_override: a,
    resolved_start_time: i,
    resolved_off_time: n,
    resolved_entities: o,
    away_jitter_start_min: c,
    away_jitter_off_min: r,
    clamp_warning: d,
    next_run: f,
    next_run_leg: m,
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
  const a = ((s + e) % 1440 + 1440) % 1440;
  return B(a);
}
function Kt(t, e) {
  const s = t.next_override;
  if (!s) return "";
  const a = (n) => n ? e && n === e ? "Today" : e && n === Ee(e, 1) ? "Tomorrow" : te(n) : "";
  return s.mode === "off_only" ? `Off at ${s.off_time} · ${a(s.off_date)}` : `Moved ${s.off_time ? `${s.start_time} → ${s.off_time}` : s.start_time} · ${a(s.start_date)}`;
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
  const a = !t.available, i = t.available && t.state === "on", n = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", o = t.has_kelvin_bounds ? `${t.entity_id} · ${t.min_color_temp_kelvin}–${t.max_color_temp_kelvin} K` : t.entity_id, c = e.inherited ? e.excluded ? `${o} — Excluded from dynamic room/floor (tap to re-include)` : `${o} — Auto-included by room/floor (tap to exclude)` : o;
  return l`
    <button
      type="button"
      class="dp-chip ${e.selected ? "selected" : ""} ${e.excluded ? "excluded" : ""} ${a ? "offline" : ""}"
      ?disabled=${e.readonly}
      @click=${() => s(t)}
      title=${c}
    >
      <span
        class="dp-state-dot ${a ? "offline" : i ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${n} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${t.name}</span>
      ${e.excluded ? l`<span class="dp-chip-tag excluded">Excluded</span>` : a ? l`<span class="dp-chip-tag offline">${e.selected ? "Included · Offline" : "Offline · Tap to add"}</span>` : l`
              <span class="dp-chip-tag">${Jt(t)}</span>
              ${e.inherited ? l`<span class="dp-chip-tag auto">Auto</span>` : u}
            `}
    </button>
  `;
}
function Yt(t, e, s, a, i, n = !1) {
  const o = s.trim().toLowerCase(), c = [...e.entities], r = [...e.floors], d = [...e.areas], f = [...e.exclude_entities], m = new Set(c), k = new Set(r), x = new Set(d), h = new Set(f), D = t.devices.devices, P = new Set(D.map((g) => g.entity_id)), U = c.filter((g) => !P.has(g)), $ = Ne(
    {
      entities: c,
      floors: r,
      areas: d,
      exclude_entities: f
    },
    D
  ).length, R = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map();
  for (const g of D)
    g.floor_id && g.floor_name && R.set(g.floor_id, g.floor_name), g.area_id && g.area_name && S.set(g.area_id, g.area_name);
  const p = (g, _, v) => {
    const w = new Set(g), O = new Set(_), C = new Set(
      D.filter((y) => y.floor_id && w.has(y.floor_id) || y.area_id && O.has(y.area_id)).map((y) => y.entity_id)
    );
    return v.filter((y) => C.has(y));
  }, M = (g) => {
    const _ = k.has(g), v = _ ? r.filter((y) => y !== g) : [...r, g], w = new Set(
      D.filter((y) => y.floor_id === g).map((y) => y.entity_id)
    ), O = _ ? c : c.filter((y) => !w.has(y)), C = _ ? p(v, d, f) : f.filter((y) => !w.has(y));
    i.onPatchTargets({
      entities: O,
      floors: v,
      areas: d,
      exclude_entities: C
    });
  }, A = (g) => {
    const _ = x.has(g), v = _ ? d.filter((y) => y !== g) : [...d, g], w = new Set(
      D.filter((y) => y.area_id === g).map((y) => y.entity_id)
    ), O = _ ? c : c.filter((y) => !w.has(y)), C = _ ? p(r, v, f) : f.filter((y) => !w.has(y));
    i.onPatchTargets({
      entities: O,
      floors: r,
      areas: v,
      exclude_entities: C
    });
  }, T = (g) => {
    const _ = g.map((O) => O.entity_id), w = _.length > 0 && _.every((O) => m.has(O)) ? c.filter((O) => !_.includes(O)) : [...c, ..._.filter((O) => !m.has(O))];
    i.onPatchTargets({
      entities: w,
      floors: r,
      areas: d,
      exclude_entities: f.filter((O) => !_.includes(O))
    });
  }, b = (g) => {
    if (Ye(g, k, x)) {
      const w = h.has(g.entity_id) ? f.filter((O) => O !== g.entity_id) : [...f, g.entity_id];
      i.onPatchTargets({
        entities: c.filter((O) => O !== g.entity_id),
        floors: r,
        areas: d,
        exclude_entities: w
      });
      return;
    }
    const v = m.has(g.entity_id) ? c.filter((w) => w !== g.entity_id) : [...c, g.entity_id];
    i.onPatchTargets({
      entities: v,
      floors: r,
      areas: d,
      exclude_entities: f.filter((w) => w !== g.entity_id)
    });
  }, j = c.length > 0 || r.length > 0 || d.length > 0, I = (g, _) => {
    const v = g.devices.filter((C) => qe(C, o));
    if (v.length === 0) return u;
    const w = !!(g.id && x.has(g.id)), O = g.id === null && v.every((C) => m.has(C.entity_id));
    return l`
      <div class="dp-area">
        <div class="dp-area-hdr">
          <span>${g.name}</span>
          ${a ? u : g.id !== null ? _ && !w ? l`<span class="dp-chip-tag auto">Via Floor</span>` : l`
                    <button
                      type="button"
                      class="ss-btn ${w ? "tonal" : ""} sm"
                      title="Dynamically include all lights & plugs in ${g.name} (new devices auto-join)"
                      @click=${() => A(g.id)}
                    >
                      <ha-icon icon=${w ? "mdi:check-circle-outline" : "mdi:auto-fix"}></ha-icon>
                      <span>Entire Room</span>
                    </button>
                  ` : v.length > 1 ? l`
                    <button
                      type="button"
                      class="ss-btn sm"
                      @click=${() => T(v)}
                    >
                      ${O ? "Clear" : "All"}
                    </button>
                  ` : u}
        </div>
        <div class="dp-grid">
          ${v.map((C) => {
      const y = Ye(C, k, x), G = y && h.has(C.entity_id), se = y && !G || !y && m.has(C.entity_id);
      return qt(
        C,
        { selected: se, inherited: y, excluded: G, readonly: a },
        b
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
          <span>Devices (${$})</span>
        </div>
        ${!a && j ? l`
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

      ${r.length > 0 || d.length > 0 ? l`
            <div class="dp-dynamic-bar">
              <span class="sc-meta" style="font-weight:600;">Dynamic:</span>
              ${r.map(
    (g) => l`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${a}
                    title="Click to remove dynamic floor"
                    @click=${() => M(g)}
                  >
                    <ha-icon icon="mdi:floor-plan"></ha-icon>
                    <span>${R.get(g) ?? g}</span>
                    ${a ? u : l`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${d.map(
    (g) => l`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${a}
                    title="Click to remove dynamic room"
                    @click=${() => A(g)}
                  >
                    <ha-icon icon="mdi:home-outline"></ha-icon>
                    <span>${S.get(g) ?? g}</span>
                    ${a ? u : l`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${f.length > 0 ? l`
                    <span class="dp-chip-tag excluded">
                      ${f.length} excluded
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

      ${U.length > 0 ? l`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${U.map(
    (g) => l`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${a}
                      @click=${() => i.onPatchTargets({
      entities: c.filter((_) => _ !== g),
      floors: r,
      areas: d,
      exclude_entities: f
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

      ${D.length === 0 ? l`<div class="ss-empty">No lights or smart plugs discovered.</div>` : t.devices.grouping === "floor" ? t.devices.groups.map((g) => {
    if (g.areas.flatMap((w) => w.devices).filter((w) => qe(w, o)).length === 0) return u;
    const v = !!(g.id && k.has(g.id));
    return l`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${g.name}</span>
                    ${!a && g.id !== null ? l`
                          <button
                            type="button"
                            class="ss-btn ${v ? "tonal" : ""} sm"
                            title="Dynamically include all lights & plugs on ${g.name} (new devices auto-join)"
                            @click=${() => M(g.id)}
                          >
                            <ha-icon icon=${v ? "mdi:check-circle-outline" : "mdi:floor-plan"}></ha-icon>
                            <span>Entire Floor</span>
                          </button>
                        ` : u}
                  </div>
                  ${g.areas.map((w) => I(w, v))}
                </div>
              `;
  }) : t.devices.groups.map((g) => I(g, !1))}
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
  const s = t.is_one_off ? t.one_off_date ? `One-Off (${te(t.one_off_date)})` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days selected" : `${t.days.length} days/wk`, a = (c, r, d) => c === "time" ? r || "--:--" : `${c === "sunrise" ? "Sunrise" : "Sunset"}${d === 0 ? "" : d > 0 ? `+${d}m` : `${d}m`}`, i = a(t.trigger_type, t.time, t.sun_offset), n = t.action === "on" && t.has_off_time ? `${i} → ${a(t.off_trigger_type, t.off_time, t.off_sun_offset)}` : i, o = rt(t, e.devices.devices);
  return `${s} · ${n} · ${o}`;
}
function Ge(t, e) {
  const s = t.prefix === "off", a = t.allowSun || t.triggerType !== "time", i = (r, d, f) => e({ [s ? d : r]: f }), n = t.hasEarliest ? N(t.earliestTime) : null, o = t.hasLatest ? N(t.latestTime) : null, c = n !== null && o !== null && n > o;
  return l`
    ${a ? l`
          <div class="ss-seg equal">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([r, d, f]) => l`
                <button
                  type="button"
                  class="ss-seg-btn ${t.triggerType === r ? "active amber" : ""}"
                  ?disabled=${t.readonly}
                  @click=${() => i("trigger_type", "off_trigger_type", r)}
                >
                  <ha-icon icon=${f}></ha-icon>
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
              @change=${(r) => i("time", "off_time", r.target.value)}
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
                  .checked=${t.hasEarliest}
                  ?disabled=${t.readonly}
                  @change=${(r) => {
    const d = r.target.checked;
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
                      @change=${(r) => i(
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
    const d = r.target.checked;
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
                      @change=${(r) => i(
    "latest_time",
    "off_latest_time",
    r.target.value || "20:30"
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
function Zt(t, e, s, a, i, n = {}) {
  const o = !t.permissions.can_edit, c = !!n.busy, r = !!n.showValidation, d = ot(e, s), f = !!(s && e.id), m = lt(e), k = new Set(r ? m.map((p) => p.field) : []), x = Ne(e, t.devices.devices), h = new Set(x), D = t.devices.devices.filter((p) => h.has(p.entity_id)), P = D.length > 0 && D.every((p) => p.domain === "switch" || !p.is_dimmable), U = e.action === "off" ? "129, 140, 248" : ce(e.color_temp || 3e3), $ = it(e), R = me($, t.settings.default_transition), S = (p) => {
    const M = ke.map((A) => A.key).filter(
      (A) => A === p ? !e.days.includes(p) : e.days.includes(A)
    );
    i.onPatchDraft({ days: M });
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
                @change=${(p) => i.onPatchDraft({ enabled: p.target.checked })}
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
              ?disabled=${o}
              aria-invalid=${k.has("name")}
              @input=${(p) => i.onPatchDraft({ name: p.target.value })}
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

          ${f && !o ? l`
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

          ${e.is_one_off ? l`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${e.one_off_date || t.sun_times.date}
                    ?disabled=${o}
                    @change=${(p) => i.onPatchDraft({
    one_off_date: p.target.value || t.sun_times.date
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
    (p) => l`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(p.key) ? "active" : ""}"
                          ?disabled=${o}
                          aria-label=${p.label}
                          @click=${() => S(p.key)}
                        >
                          ${p.short}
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
      readonly: o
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
                      ?disabled=${o}
                      @change=${(p) => i.onPatchDraft({
    has_off_time: p.target.checked,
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

          ${P ? l`
                <div class="ed-onoff-note">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <span>
                    Selected devices are on/off only — fade, brightness, and colour temperature won't apply.
                  </span>
                </div>
              ` : u}

          ${(() => {
    const p = $ <= 0 ? 0 : Math.max(1, Math.round($)), M = Math.min(100, Math.max(0, p / 60 * 100));
    return l`
              <div class="ed-field ${P ? "ed-dimmed" : ""}">
                <div class="ed-inline">
                  <label>Fade</label>
                  <strong class="ss-tabular">${R}</strong>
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
      ([A, T]) => l`
                      <button
                        type="button"
                        class="ss-seg-btn ${$ === A ? A === 0 ? "active" : "active amber" : ""}"
                        ?disabled=${o}
                        @click=${() => i.onPatchDraft(Je(A))}
                      >
                        <span>${T}</span>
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
                  style="background:linear-gradient(90deg, rgb(var(--ss-primary-rgb)) ${M}%, var(--ss-track) ${M}%);"
                  ?disabled=${o}
                  @input=${(A) => i.onPatchDraft(Je(Number(A.target.value)))}
                />
              </div>
            `;
  })()}

          ${e.action === "on" ? l`
                <div class="ed-field ${P ? "ed-dimmed" : ""}">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong class="ss-tabular">${e.brightness}%</strong>
                  </div>
                  <div
                    class="ss-glow-slider ${o ? "disabled" : ""}"
                    style="--glow-rgb: ${U};"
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
                      @input=${(p) => i.onPatchDraft({ brightness: Number(p.target.value) })}
                    />
                  </div>
                </div>

                ${(() => {
    const p = at(
      t.settings,
      t.devices.kelvin_range
    ), M = Math.min(p.min, e.color_temp), A = Math.max(p.max, e.color_temp), T = Lt(
      e.color_temp,
      x,
      t.devices.devices
    );
    return l`
                    <div class="ed-field ${P ? "ed-dimmed" : ""}">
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
                            style="background:rgb(${U});box-shadow:0 0 8px rgba(${U}, 0.6);"
                          ></span
                          >${e.color_temp} K
                        </strong>
                      </div>
                      <div class="ss-seg equal">
                        ${Gt.map((b) => {
      const j = t.settings.presets[b.key], I = e.color_preset === b.key && e.color_temp === j;
      return l`
                            <button
                              type="button"
                              class="ss-seg-btn ${I ? "active amber" : ""}"
                              ?disabled=${o}
                              @click=${() => i.onPatchDraft({ color_preset: b.key, color_temp: j })}
                            >
                              <span>${b.label}</span>
                            </button>
                          `;
    })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(M)}
                        max=${String(A)}
                        step="50"
                        .value=${String(e.color_temp)}
                        ?disabled=${o}
                        @input=${(b) => i.onPatchDraft({
      color_preset: "custom",
      color_temp: Number(b.target.value)
    })}
                      />
                      ${T.length > 0 ? l`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${T.map(
      (b) => `${b.name} (${b.min_color_temp_kelvin}–${b.max_color_temp_kelvin} K)`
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
                    @change=${(p) => i.onPatchDraft({ include_already_on: p.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Live Lighting Preview + Floor/Area Device Picker -->
      <div class="ed-col">
        <div class="ed-preview-card" style="--glow-rgb: ${U};">
          <div
            class="ed-preview-orb ${e.action === "off" ? "off" : ""}"
            style=${e.action === "on" ? `opacity:${(0.28 + e.brightness / 100 * 0.72).toFixed(2)}; box-shadow:0 0 ${Math.round(e.brightness * 0.34)}px rgba(${U}, ${(0.25 + e.brightness / 100 * 0.5).toFixed(2)});` : ""}
          >
            <ha-icon
              icon=${e.action === "off" ? "mdi:lightbulb-off-outline" : "mdi:lightbulb-on"}
            ></ha-icon>
          </div>
          <div class="ed-preview-body">
            <div class="ed-preview-kicker">Live Schedule Preview</div>
            <div class="ed-preview-spec">
              ${e.action === "off" ? P ? "Turn Off · On/Off only" : `Turn Off · ${R}` : P ? "Turn On · On/Off only" : `${e.brightness}% · ${e.color_temp} K · ${R}`}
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
    a,
    o,
    {
      onSearch: i.onDeviceSearch,
      onPatchTargets: (p) => i.onPatchDraft(p)
    },
    k.has("entities")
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
              ${d ? "Unsaved changes" : f ? e.name || "Editing schedule" : "New schedule"}
            </span>
          `}
      <div class="ed-actions-btns">
        <button type="button" class="ss-btn" ?disabled=${c} @click=${i.onCancel}>Cancel</button>
        ${o ? u : l`
              <button type="button" class="ss-btn primary" ?disabled=${c} @click=${i.onSave}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>
                  ${c ? "Saving…" : f ? "Save Changes" : "Create Schedule"}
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
    const a = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", i = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${a}${i} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function es(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${te(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function ts(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), a = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${a}`;
}
function ss(t, e, s) {
  var c;
  const a = Ut(t.schedules, t.settings.buckets), i = t.schedules.filter((r) => r.enabled).length, n = new Set(
    t.active_fades.map((r) => r.schedule_id).filter((r) => !!r)
  ), o = ((c = t.next_run) == null ? void 0 : c.schedule_id) ?? null;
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

    ${a.length === 0 ? l`
          <div class="ss-empty">
            No schedules yet.
            ${t.permissions.can_edit ? l`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : u}
          </div>
        ` : a.map(
    (r) => l`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr ${r.key}">
                <ha-icon icon=${r.icon}></ha-icon>
                <span>${r.label}</span>
              </div>
              <div class="sc-list">
                ${r.items.map((d) => {
      var R;
      const f = d.action === "off" ? "129, 140, 248" : ce(d.color_temp || 3e3), m = d.enabled ? `--row-rgb: ${f};` : "", k = d.action === "off" ? "mdi:lightbulb-off-outline" : d.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", x = d.enabled && !d.is_one_off, h = d.enabled && n.has(d.id), D = d.enabled && o === d.id, P = it(d), U = P <= 0 ? "Instant" : `${me(P, t.settings.default_transition)} fade`, $ = d.action === "off" ? "Turn Off" : `${d.brightness}% · ${d.color_temp}K`;
      return l`
                    <div class="sc-row ${d.enabled ? "enabled" : "disabled"}" style=${m}>
                      <button class="sc-row-body" @click=${() => s.onEditSchedule(d)}>
                        <span class="sc-icon-badge" aria-hidden="true">
                          <ha-icon icon=${k}></ha-icon>
                        </span>

                        <div class="sc-row-text">
                          <div class="sc-row-title-line">
                            <span class="sc-row-name">${d.name}</span>
                            ${h ? l`<span class="sc-pill"><span class="sc-live-dot"></span>Fading</span>` : D ? l`<span class="sc-pill green">Next up</span>` : u}
                          </div>
                          <div class="sc-row-sub">
                            <span class="sc-row-time">${Qt(d)}</span>
                            <span>· ${es(d)}</span>
                            <span>· ${rt(d, t.devices.devices)}</span>
                            ${d.skip_active ? l`<span class="sc-pill amber">Skipped ${te(d.skip_date)}</span>` : u}
                            ${d.override_active && d.next_override ? l`<span class="sc-pill">${Kt(d, t.sun_times.date)}</span>` : u}
                            ${!d.skip_active && !d.override_active && ((R = t.settings.away_mode) != null && R.enabled) && d.away_jitter_start_min ? l`<span class="sc-pill indigo">
                                  Away ${d.away_jitter_start_min > 0 ? `+${d.away_jitter_start_min}` : d.away_jitter_start_min}m
                                </span>` : u}
                            ${d.clamp_warning ? l`<span class="sc-pill amber">Clamp warning</span>` : u}
                          </div>
                        </div>

                        <div class="sc-specs" aria-hidden="true">
                          <span class="sc-spec-pill">${$}</span>
                          <span class="sc-spec-pill muted">${U}</span>
                        </div>
                      </button>

                      <div class="sc-row-controls">
                        ${x ? l`
                              <button
                                class="sc-skip-btn ${d.skip_active ? "active" : d.override_active ? "override-active" : ""}"
                                title=${d.skip_active ? "Clear skip" : d.override_active ? "Revert one-time move" : "Skip or move next run"}
                                aria-label=${d.skip_active ? `Clear skip for ${d.name}` : d.override_active ? `Revert one-time override for ${d.name}` : `Skip or move next run of ${d.name}`}
                                @click=${(S) => {
        S.stopPropagation(), d.skip_active ? s.onClearSkip(d) : d.override_active ? s.onClearOverride(d) : s.onRequestSkip(d);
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
                          @click=${(S) => S.stopPropagation()}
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
                          ${r.overridden ? l`<span class="sc-pill">One-time</span>` : u}
                          ${r.away_sim ? l`<span class="sc-pill indigo">Away Sim</span>` : u}
                          ${r.away_jitter_min ? l`<span class="sc-pill indigo">
                                Away ${r.away_jitter_min > 0 ? `+${r.away_jitter_min}` : r.away_jitter_min}m
                              </span>` : u}
                        </div>
                        <span class="sc-meta">${ts(r.timestamp)}</span>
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
], as = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
], ns = [15, 30, 45, 60], os = [
  { key: "short", label: "15–30m" },
  { key: "normal", label: "20–45m" },
  { key: "long", label: "30–60m" }
];
function rs(t) {
  return t.color_temp_kelvin ? ` · ${t.color_temp_kelvin} K` : t.white ? " · White" : t.rgbww_color || t.rgbw_color || t.rgb_color || t.xy_color || t.hs_color ? " · Color" : "";
}
function ls(t, e, s, a = {}) {
  var S;
  const i = !t.permissions.can_admin_actions, n = !!a.busy, o = pt(e, t.settings), c = Object.entries(t.rescue_lamps), r = e.away_mode ?? dt(), d = !!((S = t.settings.away_mode) != null && S.enabled), f = d || !!a.awayConfigOpen, m = ct(r, 0, t.sun_times.sunset), k = new Set(t.away_sim_active_entities ?? []), x = new Set(r.excluded_schedule_ids), h = new Set(r.activity_entities), D = new Set(t.devices.devices.map((p) => p.entity_id)), P = r.activity_entities.filter((p) => !D.has(p)), U = (p) => {
    const M = x.has(p) ? r.excluded_schedule_ids.filter((A) => A !== p) : [...r.excluded_schedule_ids, p];
    s.onPatchAwayMode({ excluded_schedule_ids: M });
  }, $ = (p) => {
    const M = h.has(p) ? r.activity_entities.filter((A) => A !== p) : [...r.activity_entities, p];
    s.onPatchAwayMode({ activity_entities: M });
  }, R = (p) => {
    var T;
    const M = p.target, A = (T = M.files) == null ? void 0 : T[0];
    M.value = "", A && A.text().then((b) => {
      const j = JSON.parse(b);
      if (!j || typeof j != "object" || !Array.isArray(j.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(j);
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
            ${d ? l`<span class="sc-pill indigo">Active</span>` : l`<span class="sc-pill muted">Off</span>`}
          </div>
          <input
            type="checkbox"
            class="ss-switch"
            aria-label="Enable Away Mode"
            .checked=${d}
            ?disabled=${n}
            @change=${(p) => {
    const M = p.target.checked;
    s.onToggleAwayMode(M);
  }}
          />
        </div>
        <div class="sc-meta">
          Randomise daily schedule times and simulate natural room activity while away. Toggles
          immediately and stays synced with <code>switch.schedule_studio_away_mode</code>.
        </div>

        ${f ? l`
              <div class="st-away-panel ${d ? "active" : "paused"}">
                <div class="st-away-panel-hdr">
                  <div class="st-away-panel-hdr-left">
                    <span>When Away Mode is active</span>
                    ${d ? u : l`<span class="sc-pill muted">Paused until turned on</span>`}
                  </div>
                  ${d ? u : l`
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
                          ${ns.map(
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

                      ${t.schedules.length > 0 ? l`
                            <div class="ed-field">
                              <label>Keep Exact (exclude from randomising)</label>
                              <div class="dp-grid">
                                ${t.schedules.map((p) => {
    const M = x.has(p.id);
    return l`
                                    <button
                                      type="button"
                                      class="dp-chip ${M ? "selected" : ""}"
                                      ?disabled=${i}
                                      @click=${() => U(p.id)}
                                    >
                                      <span>${p.name}</span>
                                      ${M ? l`<span class="dp-chip-tag">Exact</span>` : u}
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
                              Sunset (${t.sun_times.sunset})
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
                              ` : u}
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
                          ${os.map(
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
                        ${t.devices.devices.length === 0 && P.length === 0 ? l`<div class="sc-meta">No lights discovered yet.</div>` : l`
                              <div class="dp-grid">
                                ${t.devices.devices.map((p) => {
    const M = h.has(p.entity_id), A = k.has(p.entity_id);
    return l`
                                    <button
                                      type="button"
                                      class="dp-chip ${M ? "selected" : ""} ${p.available ? "" : "offline"}"
                                      ?disabled=${i}
                                      @click=${() => $(p.entity_id)}
                                    >
                                      <span>${p.name}</span>
                                      ${A ? l`<span class="dp-chip-tag">Active</span>` : p.available ? u : l`<span class="dp-chip-tag">Offline</span>`}
                                    </button>
                                  `;
  })}
                                ${P.map(
    (p) => l`
                                    <button
                                      type="button"
                                      class="dp-chip selected offline"
                                      ?disabled=${i}
                                      @click=${() => $(p)}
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
                    ` : u}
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
                  @change=${(M) => s.onPatchBucket(p.key, M.target.value)}
                />
              </div>
            `
  )}
        </div>
      </div>

      <!-- 4 Rainbow Kelvin Preset Sliders & Dynamic Range -->
      ${(() => {
    const p = t.devices.kelvin_range, M = at(e, p), A = !!e.kelvin_range_override, T = (p == null ? void 0 : p.full_min) ?? 2e3, b = (p == null ? void 0 : p.full_max) ?? 6500, j = (p == null ? void 0 : p.workable_min) ?? 2e3, I = (p == null ? void 0 : p.workable_max) ?? 6500, g = T < j || b > I;
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>Colour Temperature Range &amp; Presets</span>
            </div>

            <div class="sc-meta">
              ${p != null && p.detected ? p.has_disjoint_ranges ? l`Detected across ${p.light_count} light${p.light_count === 1 ? "" : "s"}:
                      installed lights have non-overlapping Kelvin bounds, so the full
                      <strong>${T}–${b} K</strong> span is shown and each bulb clamps
                      safely to its own limits.` : l`Detected across ${p.light_count} light${p.light_count === 1 ? "" : "s"}:
                      workable range <strong>${j}–${I} K</strong> (supported
                      natively by all)${g ? l` · full hardware span <strong>${T}–${b} K</strong>` : u}.` : l`No tunable-white lights detected yet — using default
                    <strong>2000–6500 K</strong>.`}
            </div>

            <label class="st-toggle-row">
              <span class="ed-row-label">Override Kelvin range</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${A}
                ?disabled=${i}
                @change=${(_) => {
      const v = _.target.checked;
      s.onPatchSettings({
        kelvin_range_override: v,
        ...v ? {
          kelvin_min: e.kelvin_min ?? T,
          kelvin_max: e.kelvin_max ?? b
        } : {}
      });
    }}
              />
            </label>

            ${A ? l`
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
                        @change=${(_) => s.onPatchSettings({
      kelvin_min: Number(_.target.value)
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
                        .value=${String(e.kelvin_max ?? b)}
                        ?disabled=${i}
                        @change=${(_) => s.onPatchSettings({
      kelvin_max: Number(_.target.value)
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

            ${as.map((_) => {
      const v = e.presets[_.key], w = Math.min(M.min, v), O = Math.max(M.max, v);
      return l`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>${_.label}</label>
                    <strong class="ss-tabular">
                      <span
                        class="ss-k-dot"
                        style="background:rgb(${ce(v)});box-shadow:0 0 8px rgba(${ce(v)}, 0.55);"
                      ></span
                      >${v} K
                    </strong>
                  </div>
                  <input
                    class="ss-kelvin-slider"
                    type="range"
                    min=${String(w)}
                    max=${String(O)}
                    step="50"
                    .value=${String(v)}
                    ?disabled=${i}
                    @input=${(C) => s.onPatchPreset(_.key, Number(C.target.value))}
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
    const p = new Set(t.devices.hidden_devices.map((T) => T.entity_id)), M = t.settings.hidden_entities.filter(
      (T) => !p.has(T)
    ), A = t.devices.hidden_devices.length + M.length;
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:eye-off-outline"></ha-icon>
              <span>Hidden Devices (${A})</span>
            </div>

            ${!i && t.devices.devices.length > 0 ? l`
                  <div class="ed-field">
                    <label>Hide a device from the Device Picker</label>
                    <select
                      class="ed-select"
                      @change=${(T) => {
      const b = T.target;
      b.value && (s.onHideEntity(b.value), b.value = "");
    }}
                    >
                      <option value="">Select a device to hide…</option>
                      ${t.devices.devices.map(
      (T) => l`<option value=${T.entity_id}>${T.name} (${T.entity_id})</option>`
    )}
                    </select>
                  </div>
                ` : u}

            ${A === 0 ? l`<div class="sc-meta">No hidden devices.</div>` : l`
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
                    ${M.map(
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
    ([p, M]) => l`
                <div class="sc-drawer-row">
                  <div>
                    <strong>${p}</strong>
                    <span class="sc-meta">
                      · ${M.brightness_pct}%${rs(M)}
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
              ${o ? "Unsaved settings changes" : "All settings saved"}
            </span>
            <div class="ed-actions-btns">
              ${o ? l`
                    <button
                      type="button"
                      class="ss-btn"
                      ?disabled=${n}
                      @click=${s.onResetSettings}
                    >
                      Reset
                    </button>
                  ` : u}
              <button
                type="button"
                class="ss-btn primary"
                ?disabled=${!o || n}
                @click=${s.onSaveSettings}
              >
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>${n ? "Saving…" : "Save Settings"}</span>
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
function cs(t, e, s, a) {
  const i = nt(t.sun_times.date), n = i.find(($) => $.key === e), o = (n == null ? void 0 : n.iso) ?? t.sun_times.date, c = It(t.sun_times, t.sun_times_by_date, o), r = Bt(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts,
    t.sun_times_by_date
  ), d = N(c.sunrise), f = N(c.sunset), m = d !== null ? d / 1440 * 100 : null, k = f !== null ? f / 1440 * 100 : null, x = m ?? 29, h = k ?? 75, D = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, x - 6).toFixed(1)}%, #fb923c ${x.toFixed(1)}%, #38bdf8 ${Math.min(h - 4, x + 9).toFixed(1)}%, #38bdf8 ${Math.max(x + 4, h - 9).toFixed(1)}%, #f97316 ${h.toFixed(1)}%, #312e81 ${Math.min(100, h + 6).toFixed(1)}%, #1e1b4b 100%);`, P = /* @__PURE__ */ new Date(), U = n != null && n.isToday ? (P.getHours() * 60 + P.getMinutes()) / 1440 * 100 : null;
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
      ${U !== null ? l`<span class="tl-legend-item"><i class="tl-dot now"></i>Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-sky-ribbon" style=${D} aria-hidden="true"></div>
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${m !== null ? l`<div class="tl-marker sunrise" style="left:${m}%" title="Sunrise ${c.sunrise}"></div>` : u}
      ${k !== null ? l`<div class="tl-marker sunset" style="left:${k}%" title="Sunset ${c.sunset}"></div>` : u}
      ${U !== null ? l`<div class="tl-marker now" style="left:${U}%" title="Now"></div>` : u}

      ${r.length === 0 ? l`<div class="ss-empty">No enabled schedules on ${(n == null ? void 0 : n.label) ?? e}.</div>` : l`
            <div class="tl-lanes">
              ${r.map(($) => {
    const R = $.schedule.action === "off" ? "129, 140, 248" : ce($.schedule.color_temp || 3e3), S = `left:${$.leftPct}%; width:${$.widthPct}%; background:rgba(${R}, 0.36); border-color:rgba(${R}, 0.85); box-shadow: 0 0 8px rgba(${R}, 0.22);`;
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
                        style=${S}
                        title="${$.schedule.name}: ${$.timeRangeLabel} — tap to edit"
                        @click=${() => a($.schedule)}
                      >
                        ${$.fadeInPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, $.fadeInPct / Math.max($.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${R}, 0.05), rgba(${R}, 0.55));"
                            ></span>` : u}
                        ${$.fadeOutPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, $.fadeOutPct / Math.max($.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${R}, 0.55), rgba(${R}, 0.05));"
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
var ps = Object.defineProperty, us = Object.getOwnPropertyDescriptor, E = (t, e, s, a) => {
  for (var i = a > 1 ? void 0 : a ? us(e, s) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (i = (a ? o(e, s, i) : o(i)) || i);
  return a && i && ps(e, s, i), i;
};
let z = class extends q {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:schedule-studio-card"
    }, this.compact = !1, this.panelMode = !1, this._studio = null, this._tab = "schedules", this._selectedDay = "mon", this._draft = null, this._editingSavedId = null, this._deviceSearch = "", this._settingsDraft = null, this._deletedOpen = !1, this._logOpen = !1, this._conflictsOpen = !1, this._awayConfigOpen = !1, this._busy = !1, this._editorValidation = !1, this._toast = null, this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null, this._discardModal = null, this._unsub = null, this._subscribedConn = null, this._subscribing = !1, this._hasInitialTab = !1, this._toastTimer = null, this._wasModalOpen = !1, this._handleKeyDown = (t) => {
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
    var e, s, a;
    const t = (e = this.hass) == null ? void 0 : e.connection;
    if (!(!t || this._subscribing || this._subscribedConn === t)) {
      this._teardownSub(), this._subscribing = !0;
      try {
        const i = await t.subscribeMessage(
          (n) => {
            const o = this._studio === null;
            this._studio = n, o && (this._selectedDay = ze(n.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(n.settings));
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
        this._subscribing = !1, this.isConnected && ((a = this.hass) != null && a.connection) && this._subscribedConn !== this.hass.connection && this._ensureSubscribed();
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
      const s = (this._editingSavedId ? t.schedules.find((a) => a.id === this._editingSavedId) ?? null : null) ?? X(t.settings, t.sun_times.date);
      if (ot(this._draft, s))
        return {
          title: "Discard Unsaved Schedule?",
          message: "You have unsaved changes in the Editor. Leave without saving?"
        };
    }
    return this._tab === "settings" && this._settingsDraft && pt(this._settingsDraft, t.settings) ? {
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
      const s = e[0].field, a = s === "name" ? "#ss-name" : s === "days" ? "#ss-days-field" : "#ss-devices-card";
      requestAnimationFrame(() => {
        const i = this.renderRoot.querySelector(a);
        i == null || i.scrollIntoView({ behavior: "smooth", block: "center" }), s === "name" && (i == null || i.focus());
      });
      return;
    }
    await this._withBusy(async () => {
      const s = Vt(t), a = await this._send({
        type: "schedule_studio/upsert_schedule",
        schedule: s
      });
      a && (this._draft = null, this._editingSavedId = null, this._editorValidation = !1, this._tab = "schedules", this._scrollToTop(), this._showToast("info", `Saved "${a.schedule.name}".`));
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
    const e = new Blob([JSON.stringify(t.backup, null, 2)], { type: "application/json" }), s = URL.createObjectURL(e), a = document.createElement("a");
    a.href = s, a.download = `schedule-studio-backup-${((i = this._studio) == null ? void 0 : i.sun_times.date) ?? "export"}.json`, a.click(), window.setTimeout(() => URL.revokeObjectURL(s), 1e3);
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
      var o;
      const e = this._studio, s = (o = this._settingsDraft) == null ? void 0 : o.away_mode, a = e == null ? void 0 : e.settings.away_mode, n = !!(e != null && e.permissions.can_admin_actions) && !!s && JSON.stringify(s) !== JSON.stringify(a ?? null) ? await this._send({
        type: "schedule_studio/update_settings",
        settings: { away_mode: { ...s, enabled: t } }
      }) : await this._send({
        type: "schedule_studio/set_away_mode",
        enabled: t
      });
      n && (this._settingsDraft && n.settings.away_mode && (this._settingsDraft = {
        ...this._settingsDraft,
        away_mode: structuredClone(n.settings.away_mode)
      }), t || (this._awayConfigOpen = !1), this._showToast("info", t ? "Away Mode turned on." : "Away Mode turned off."));
    });
  }
  _renderHeaderBanners(t) {
    var i;
    const e = t.settings.away_mode, s = !this.config.hide_settings, a = ((i = t.away_sim_active_entities) == null ? void 0 : i.length) ?? 0;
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
                @keydown=${(n) => {
      s && (n.key === "Enter" || n.key === " ") && (n.preventDefault(), this._openAwaySettings());
    }}
              >
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:shield-home-outline"></ha-icon>
                  <div>
                    <strong>Away Mode is active</strong>
                    <div>${ct(e, a, t.sun_times.sunset)}</div>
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
                            ${t.conflicts.map((n) => l`<li>${n.message}</li>`)}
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
                    (${t.active_fades.map((n) => `${n.direction.toUpperCase()} · ${n.entities.length} lamp${n.entities.length === 1 ? "" : "s"}`).join(", ")})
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
            @click=${(a) => a.stopPropagation()}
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
      const t = this._skipModal, e = t.schedule, s = !!(e.has_off_time && e.action === "on"), a = e.resolved_start_time ?? e.time, i = e.resolved_off_time ?? e.off_time, n = s && i ? `${a} → ${i}` : a, o = (r) => {
        if (this._skipModal)
          if (this._skipModal.isMidCycle)
            this._skipModal = {
              ...this._skipModal,
              offTime: he(this._skipModal.offTime || i || "22:30", r),
              error: ""
            };
          else {
            const d = he(this._skipModal.startTime || a, r), f = s && this._skipModal.offTime ? he(this._skipModal.offTime, r) : this._skipModal.offTime;
            this._skipModal = {
              ...this._skipModal,
              startTime: d,
              offTime: f,
              error: ""
            };
          }
      }, c = (r) => {
        if (!this._skipModal || !r) return;
        let d = this._skipModal.offTime;
        if (s && d) {
          const f = N(this._skipModal.startTime), m = N(r);
          f !== null && m !== null && (d = he(d, m - f));
        }
        this._skipModal = {
          ...this._skipModal,
          startTime: r,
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
            @click=${(r) => r.stopPropagation()}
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
        ([r, d]) => l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => o(r)}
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
                            @change=${(r) => {
        const d = r.target.value;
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
                              @change=${(r) => c(r.target.value)}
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
                                    @change=${(r) => {
        const d = r.target.value;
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
                          then returns to normal (<strong>${n}</strong>).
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
        var r;
        if (!(!((r = this.hass) != null && r.connection) || this._busy)) {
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
            @click=${(a) => a.stopPropagation()}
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
          const a = await this._send(
            t ? { type: "schedule_studio/purge_deleted", schedule_id: t } : { type: "schedule_studio/purge_deleted" }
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
    return u;
  }
  render() {
    const t = this._studio, e = !!this.config.hide_settings, s = [
      { id: "schedules", label: "Schedules", icon: "mdi:format-list-bulleted" },
      { id: "timeline", label: "Timeline", icon: "mdi:chart-timeline" },
      { id: "editor", label: "Editor", icon: "mdi:pencil-outline" },
      ...e ? [] : [{ id: "settings", label: "Settings", icon: "mdi:cog-outline" }]
    ], a = t && (this._draft ?? X(t.settings, t.sun_times.date)), i = t && this._editingSavedId ? t.schedules.find((n) => n.id === this._editingSavedId) ?? null : null;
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
            @keydown=${(n) => {
      const o = s.findIndex((r) => r.id === this._tab);
      let c = -1;
      if (n.key === "ArrowRight" ? c = (o + 1) % s.length : n.key === "ArrowLeft" ? c = (o - 1 + s.length) % s.length : n.key === "Home" ? c = 0 : n.key === "End" && (c = s.length - 1), c >= 0) {
        n.preventDefault();
        const r = s[c];
        r.id !== this._tab && this._runAfterDirtyCheck(() => {
          r.id === "editor" && !this._draft && t && (this._draft = X(t.settings, t.sun_times.date), this._editingSavedId = null), r.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._editorValidation = !1, this._tab = r.id, this._scrollToTop(), requestAnimationFrame(() => {
            var d;
            (d = this.renderRoot.querySelector(".ss-tab.active")) == null || d.focus();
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
          n.id === "editor" && t ? (this._draft = X(t.settings, t.sun_times.date), this._editingSavedId = null, this._deviceSearch = "") : (this._draft = null, this._editingSavedId = null), n.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._editorValidation = !1, this._tab = n.id, this._scrollToTop();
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

        ${t ? this._renderHeaderBanners(t) : u}

        <div class="ss-body">
          ${t ? this._tab === "timeline" ? cs(
      t,
      this._selectedDay,
      (n) => {
        this._selectedDay = n;
      },
      (n) => this._openEditSchedule(n)
    ) : this._tab === "editor" && a ? Zt(
      t,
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
          t.options.shadow_mode ? this._previewModal = { scheduleId: n, leg: o } : this._executePreview(n, o);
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
    ) : this._tab === "settings" && !e ? ls(
      t,
      this._settingsDraft ?? structuredClone(t.settings),
      {
        onPatchSettings: (n) => {
          const o = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = { ...o, ...n };
        },
        onPatchAwayMode: (n) => {
          const o = this._settingsDraft ?? structuredClone(t.settings), c = o.away_mode ?? dt();
          this._settingsDraft = {
            ...o,
            away_mode: { ...c, ...n }
          };
        },
        onToggleAwayMode: (n) => void this._toggleAwayMode(n),
        onToggleAwayConfig: () => {
          this._awayConfigOpen = !this._awayConfigOpen;
        },
        onPatchBucket: (n, o) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            buckets: { ...c.buckets, [n]: o }
          };
        },
        onPatchPreset: (n, o) => {
          const c = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...c,
            presets: { ...c.presets, [n]: o }
          };
        },
        onSaveSettings: () => {
          this._withBusy(async () => {
            const n = this._settingsDraft ?? structuredClone(t.settings), o = await this._send({
              type: "schedule_studio/update_settings",
              settings: n
            });
            o && (this._settingsDraft = structuredClone(o.settings), this._showToast("info", "Settings saved."));
          });
        },
        onResetSettings: () => {
          this._settingsDraft = structuredClone(t.settings);
        },
        onHideEntity: async (n) => {
          const o = Array.from(
            /* @__PURE__ */ new Set([...t.settings.hidden_entities, n])
          ), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: o }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
          });
        },
        onUnhideEntity: async (n) => {
          const o = t.settings.hidden_entities.filter((r) => r !== n), c = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: o }
          });
          c && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...c.settings.hidden_entities]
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
      { busy: this._busy, awayConfigOpen: this._awayConfigOpen }
    ) : ss(
      t,
      { deletedOpen: this._deletedOpen, logOpen: this._logOpen },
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
        onToggleLogDrawer: () => {
          this._logOpen = !this._logOpen;
        },
        onRestoreDeleted: (n) => void this._send({
          type: "schedule_studio/restore_schedule",
          schedule_id: n
        }),
        onPurgeDeleted: (n) => {
          const o = n ? t.deleted_schedules.find((c) => c.id === n) : void 0;
          this._purgeModal = {
            id: n,
            name: o == null ? void 0 : o.name,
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
  F({ attribute: !1 })
], z.prototype, "hass", 2);
E([
  F({ attribute: !1 })
], z.prototype, "config", 2);
E([
  F({ type: Boolean, reflect: !0 })
], z.prototype, "compact", 2);
E([
  F({ type: Boolean, reflect: !0, attribute: "panel-mode" })
], z.prototype, "panelMode", 2);
E([
  L()
], z.prototype, "_studio", 2);
E([
  L()
], z.prototype, "_tab", 2);
E([
  L()
], z.prototype, "_selectedDay", 2);
E([
  L()
], z.prototype, "_draft", 2);
E([
  L()
], z.prototype, "_editingSavedId", 2);
E([
  L()
], z.prototype, "_deviceSearch", 2);
E([
  L()
], z.prototype, "_settingsDraft", 2);
E([
  L()
], z.prototype, "_deletedOpen", 2);
E([
  L()
], z.prototype, "_logOpen", 2);
E([
  L()
], z.prototype, "_conflictsOpen", 2);
E([
  L()
], z.prototype, "_awayConfigOpen", 2);
E([
  L()
], z.prototype, "_busy", 2);
E([
  L()
], z.prototype, "_editorValidation", 2);
E([
  L()
], z.prototype, "_toast", 2);
E([
  L()
], z.prototype, "_skipModal", 2);
E([
  L()
], z.prototype, "_previewModal", 2);
E([
  L()
], z.prototype, "_importModal", 2);
E([
  L()
], z.prototype, "_purgeModal", 2);
E([
  L()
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
  F({ attribute: !1 })
], pe.prototype, "hass", 2);
E([
  F({ type: Boolean })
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
