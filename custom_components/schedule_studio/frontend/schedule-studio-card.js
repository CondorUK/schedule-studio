/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ge = globalThis, Se = ge.ShadowRoot && (ge.ShadyCSS === void 0 || ge.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Me = Symbol(), ze = /* @__PURE__ */ new WeakMap();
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
      n && (e = ze.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ze.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ct = (t) => new Ze(typeof t == "string" ? t : t + "", void 0, Me), Te = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((n, i, a) => n + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + t[a + 1], t[0]);
  return new Ze(s, t, Me);
}, pt = (t, e) => {
  if (Se) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const n = document.createElement("style"), i = ge.litNonce;
    i !== void 0 && n.setAttribute("nonce", i), n.textContent = s.cssText, t.appendChild(n);
  }
}, Le = Se ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const n of e.cssRules) s += n.cssText;
  return ct(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ut, defineProperty: ht, getOwnPropertyDescriptor: gt, getOwnPropertyNames: ft, getOwnPropertySymbols: bt, getPrototypeOf: mt } = Object, B = globalThis, Ue = B.trustedTypes, _t = Ue ? Ue.emptyScript : "", ve = B.reactiveElementPolyfillSupport, ne = (t, e) => t, fe = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? _t : null;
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
} }, Oe = (t, e) => !ut(t, e), Ie = { attribute: !0, type: String, converter: fe, reflect: !1, useDefault: !1, hasChanged: Oe };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), B.litPropertyMetadata ?? (B.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Z = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = Ie) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const n = Symbol(), i = this.getPropertyDescriptor(e, n, s);
      i !== void 0 && ht(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, s, n) {
    const { get: i, set: a } = gt(this.prototype, e) ?? { get() {
      return this[s];
    }, set(r) {
      this[s] = r;
    } };
    return { get: i, set(r) {
      const d = i == null ? void 0 : i.call(this);
      a == null || a.call(this, r), this.requestUpdate(e, d, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ie;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ne("elementProperties"))) return;
    const e = mt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ne("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ne("properties"))) {
      const s = this.properties, n = [...ft(s), ...bt(s)];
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
    return pt(e, this.constructor.elementStyles), e;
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
      const d = n.getPropertyOptions(i), l = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((a = d.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? d.converter : fe;
      this._$Em = i;
      const o = l.fromAttribute(s, d.type);
      this[i] = o ?? ((r = this._$Ej) == null ? void 0 : r.get(i)) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, s, n, i = !1, a) {
    var r;
    if (e !== void 0) {
      const d = this.constructor;
      if (i === !1 && (a = this[e]), n ?? (n = d.getPropertyOptions(e)), !((n.hasChanged ?? Oe)(a, s) || n.useDefault && n.reflect && a === ((r = this._$Ej) == null ? void 0 : r.get(e)) && !this.hasAttribute(d._$Eu(e, n)))) return;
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
        const { wrapped: d } = r, l = this[a];
        d !== !0 || this._$AL.has(a) || l === void 0 || this.C(a, void 0, r, l);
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
Z.elementStyles = [], Z.shadowRootOptions = { mode: "open" }, Z[ne("elementProperties")] = /* @__PURE__ */ new Map(), Z[ne("finalized")] = /* @__PURE__ */ new Map(), ve == null || ve({ ReactiveElement: Z }), (B.reactiveElementVersions ?? (B.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ae = globalThis, je = (t) => t, be = ae.trustedTypes, He = be ? be.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Qe = "$lit$", H = `lit$${Math.random().toFixed(9).slice(2)}$`, et = "?" + H, vt = `<${et}>`, W = document, oe = () => W.createComment(""), re = (t) => t === null || typeof t != "object" && typeof t != "function", Ce = Array.isArray, yt = (t) => Ce(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ye = `[ 	
\f\r]`, ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Be = /-->/g, Fe = />/g, F = RegExp(`>|${ye}(?:([^\\s"'>=/]+)(${ye}*=${ye}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ke = /'/g, Ve = /"/g, tt = /^(?:script|style|textarea|title)$/i, xt = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), c = xt(1), Q = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), Je = /* @__PURE__ */ new WeakMap(), K = W.createTreeWalker(W, 129);
function st(t, e) {
  if (!Ce(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return He !== void 0 ? He.createHTML(e) : e;
}
const $t = (t, e) => {
  const s = t.length - 1, n = [];
  let i, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = ie;
  for (let d = 0; d < s; d++) {
    const l = t[d];
    let o, g, b = -1, f = 0;
    for (; f < l.length && (r.lastIndex = f, g = r.exec(l), g !== null); ) f = r.lastIndex, r === ie ? g[1] === "!--" ? r = Be : g[1] !== void 0 ? r = Fe : g[2] !== void 0 ? (tt.test(g[2]) && (i = RegExp("</" + g[2], "g")), r = F) : g[3] !== void 0 && (r = F) : r === F ? g[0] === ">" ? (r = i ?? ie, b = -1) : g[1] === void 0 ? b = -2 : (b = r.lastIndex - g[2].length, o = g[1], r = g[3] === void 0 ? F : g[3] === '"' ? Ve : Ke) : r === Ve || r === Ke ? r = F : r === Be || r === Fe ? r = ie : (r = F, i = void 0);
    const _ = r === F && t[d + 1].startsWith("/>") ? " " : "";
    a += r === ie ? l + vt : b >= 0 ? (n.push(o), l.slice(0, b) + Qe + l.slice(b) + H + _) : l + H + (b === -2 ? d : _);
  }
  return [st(t, a + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class le {
  constructor({ strings: e, _$litType$: s }, n) {
    let i;
    this.parts = [];
    let a = 0, r = 0;
    const d = e.length - 1, l = this.parts, [o, g] = $t(e, s);
    if (this.el = le.createElement(o, n), K.currentNode = this.el.content, s === 2 || s === 3) {
      const b = this.el.content.firstChild;
      b.replaceWith(...b.childNodes);
    }
    for (; (i = K.nextNode()) !== null && l.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const b of i.getAttributeNames()) if (b.endsWith(Qe)) {
          const f = g[r++], _ = i.getAttribute(b).split(H), u = /([.?@])?(.*)/.exec(f);
          l.push({ type: 1, index: a, name: u[2], strings: _, ctor: u[1] === "." ? kt : u[1] === "?" ? St : u[1] === "@" ? Mt : _e }), i.removeAttribute(b);
        } else b.startsWith(H) && (l.push({ type: 6, index: a }), i.removeAttribute(b));
        if (tt.test(i.tagName)) {
          const b = i.textContent.split(H), f = b.length - 1;
          if (f > 0) {
            i.textContent = be ? be.emptyScript : "";
            for (let _ = 0; _ < f; _++) i.append(b[_], oe()), K.nextNode(), l.push({ type: 2, index: ++a });
            i.append(b[f], oe());
          }
        }
      } else if (i.nodeType === 8) if (i.data === et) l.push({ type: 2, index: a });
      else {
        let b = -1;
        for (; (b = i.data.indexOf(H, b + 1)) !== -1; ) l.push({ type: 7, index: a }), b += H.length - 1;
      }
      a++;
    }
  }
  static createElement(e, s) {
    const n = W.createElement("template");
    return n.innerHTML = e, n;
  }
}
function ee(t, e, s = t, n) {
  var r, d;
  if (e === Q) return e;
  let i = n !== void 0 ? (r = s._$Co) == null ? void 0 : r[n] : s._$Cl;
  const a = re(e) ? void 0 : e._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== a && ((d = i == null ? void 0 : i._$AO) == null || d.call(i, !1), a === void 0 ? i = void 0 : (i = new a(t), i._$AT(t, s, n)), n !== void 0 ? (s._$Co ?? (s._$Co = []))[n] = i : s._$Cl = i), i !== void 0 && (e = ee(t, i._$AS(t, e.values), i, n)), e;
}
class wt {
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
    const { el: { content: s }, parts: n } = this._$AD, i = ((e == null ? void 0 : e.creationScope) ?? W).importNode(s, !0);
    K.currentNode = i;
    let a = K.nextNode(), r = 0, d = 0, l = n[0];
    for (; l !== void 0; ) {
      if (r === l.index) {
        let o;
        l.type === 2 ? o = new ue(a, a.nextSibling, this, e) : l.type === 1 ? o = new l.ctor(a, l.name, l.strings, this, e) : l.type === 6 && (o = new Tt(a, this, e)), this._$AV.push(o), l = n[++d];
      }
      r !== (l == null ? void 0 : l.index) && (a = K.nextNode(), r++);
    }
    return K.currentNode = W, i;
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
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = n, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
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
    e = ee(this, e, s), re(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== Q && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : yt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && re(this._$AH) ? this._$AA.nextSibling.data = e : this.T(W.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var a;
    const { values: s, _$litType$: n } = e, i = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = le.createElement(st(n.h, n.h[0]), this.options)), n);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === i) this._$AH.p(s);
    else {
      const r = new wt(i, this), d = r.u(this.options);
      r.p(s), this.T(d), this._$AH = r;
    }
  }
  _$AC(e) {
    let s = Je.get(e.strings);
    return s === void 0 && Je.set(e.strings, s = new le(e)), s;
  }
  k(e) {
    Ce(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let n, i = 0;
    for (const a of e) i === s.length ? s.push(n = new ue(this.O(oe()), this.O(oe()), this, this.options)) : n = s[i], n._$AI(a), i++;
    i < s.length && (this._$AR(n && n._$AB.nextSibling, i), s.length = i);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var n;
    for ((n = this._$AP) == null ? void 0 : n.call(this, !1, !0, s); e !== this._$AB; ) {
      const i = je(e).nextSibling;
      je(e).remove(), e = i;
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
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = s, this._$AM = i, this.options = a, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = p;
  }
  _$AI(e, s = this, n, i) {
    const a = this.strings;
    let r = !1;
    if (a === void 0) e = ee(this, e, s, 0), r = !re(e) || e !== this._$AH && e !== Q, r && (this._$AH = e);
    else {
      const d = e;
      let l, o;
      for (e = a[0], l = 0; l < a.length - 1; l++) o = ee(this, d[n + l], s, l), o === Q && (o = this._$AH[l]), r || (r = !re(o) || o !== this._$AH[l]), o === p ? e = p : e !== p && (e += (o ?? "") + a[l + 1]), this._$AH[l] = o;
    }
    r && !i && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class kt extends _e {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class St extends _e {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Mt extends _e {
  constructor(e, s, n, i, a) {
    super(e, s, n, i, a), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = ee(this, e, s, 0) ?? p) === Q) return;
    const n = this._$AH, i = e === p && n !== p || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, a = e !== p && (n === p || i);
    i && this.element.removeEventListener(this.name, this, n), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Tt {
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
const xe = ae.litHtmlPolyfillSupport;
xe == null || xe(le, ue), (ae.litHtmlVersions ?? (ae.litHtmlVersions = [])).push("3.3.3");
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
const V = globalThis;
class J extends Z {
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
J._$litElement$ = !0, J.finalized = !0, (Xe = V.litElementHydrateSupport) == null || Xe.call(V, { LitElement: J });
const $e = V.litElementPolyfillSupport;
$e == null || $e({ LitElement: J });
(V.litElementVersions ?? (V.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ae = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ct = { attribute: !0, type: String, converter: fe, reflect: !1, hasChanged: Oe }, At = (t = Ct, e, s) => {
  const { kind: n, metadata: i } = s;
  let a = globalThis.litPropertyMetadata.get(i);
  if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), n === "setter" && ((t = Object.create(t)).wrapped = !0), a.set(s.name, t), n === "accessor") {
    const { name: r } = s;
    return { set(d) {
      const l = e.get.call(this);
      e.set.call(this, d), this.requestUpdate(r, l, t, !0, d);
    }, init(d) {
      return d !== void 0 && this.C(r, void 0, t, d), d;
    } };
  }
  if (n === "setter") {
    const { name: r } = s;
    return function(d) {
      const l = this[r];
      e.call(this, d), this.requestUpdate(r, l, t, !0, d);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function j(t) {
  return (e, s) => typeof s == "object" ? At(t, e, s) : ((n, i, a) => {
    const r = i.hasOwnProperty(a);
    return i.constructor.createProperty(a, n), r ? Object.getOwnPropertyDescriptor(i, a) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function z(t) {
  return j({ ...t, state: !0, attribute: !1 });
}
var Pt = Object.defineProperty, Dt = Object.getOwnPropertyDescriptor, Pe = (t, e, s, n) => {
  for (var i = n > 1 ? void 0 : n ? Dt(e, s) : e, a = t.length - 1, r; a >= 0; a--)
    (r = t[a]) && (i = (n ? r(e, s, i) : r(i)) || i);
  return n && i && Pt(e, s, i), i;
};
let de = class extends J {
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
  j({ attribute: !1 })
], de.prototype, "hass", 2);
Pe([
  j({ attribute: !1 })
], de.prototype, "config", 2);
de = Pe([
  Ae("schedule-studio-card-editor")
], de);
const ke = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], Et = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], Nt = [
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
function E(t) {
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
function We(t) {
  return t <= 0 ? { fade_type: "fast", fade_duration: 0 } : { fade_type: "slow", fade_duration: t };
}
function me(t, e) {
  return t <= 0 ? e != null ? `Instant (${e}s)` : "Instant" : t < 1 ? `${Math.round(t * 60)}s` : `${t} min`;
}
function ce(t) {
  const e = Math.max(1500, Math.min(9e3, t));
  if (e <= 6500) {
    const a = (e - 1500) / 5e3, r = Math.round(255 - Math.max(0, a - 0.65) * 40), d = Math.round(120 + Math.min(1, a * 1.35) * 125), l = Math.round(35 + Math.pow(a, 1.35) * 220);
    return `${r}, ${d}, ${l}`;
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
function zt(t, e) {
  const s = E(e.morning) ?? 300, n = E(e.afternoon) ?? 720, i = E(e.evening) ?? 960, a = E(e.night) ?? 1260, r = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const d of t) {
    const l = E(d.resolved_start_time ?? d.time) ?? 0;
    let o = "night";
    l >= s && l < n ? o = "morning" : l >= n && l < i ? o = "afternoon" : l >= i && l < a && (o = "evening"), r[o].items.push(d);
  }
  for (const d of Object.values(r))
    d.items.sort(
      (l, o) => (E(l.resolved_start_time ?? l.time) ?? 0) - (E(o.resolved_start_time ?? o.time) ?? 0)
    );
  return [r.morning, r.afternoon, r.evening, r.night].filter(
    (d) => d.items.length > 0
  );
}
function De(t) {
  const [e, s, n] = t.split("-").map(Number);
  return new Date(Date.UTC(e, (s || 1) - 1, n || 1));
}
function Lt(t) {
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
  return s.setUTCDate(s.getUTCDate() + e), Lt(s);
}
function Ne(t) {
  return Et[De(t).getUTCDay()];
}
function at(t) {
  const e = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const n = Ee(t, s);
    e.set(Ne(n), { iso: n, isToday: s === 0 });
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
function Ut(t, e, s) {
  const n = e == null ? void 0 : e[s];
  return n ? { sunrise: n.sunrise, sunset: n.sunset } : { sunrise: t.sunrise, sunset: t.sunset };
}
function we(t, e, s, n, i, a, r, d, l) {
  if (t === "time" || !l)
    return E(d ?? e);
  const o = E(t === "sunrise" ? l.sunrise : l.sunset);
  if (o === null) return E(d ?? e);
  const g = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let b = Math.max(0, Math.min(1439, o + g));
  const f = n ? E(i) : null, _ = a ? E(r) : null;
  return f !== null && _ !== null && f > _ || (f !== null && b < f && (b = f), _ !== null && b > _ && (b = _)), b;
}
function It(t, e, s, n, i) {
  const r = at(s).find((u) => u.key === e), d = (r == null ? void 0 : r.iso) ?? s, l = Ee(d, -1), o = Ne(l), g = i == null ? void 0 : i[d], b = (i == null ? void 0 : i[l]) ?? g, f = /* @__PURE__ */ new Set();
  for (const u of n)
    u.days.includes(e) && (f.add(u.schedule_a_id), f.add(u.schedule_b_id));
  const _ = [];
  for (const u of t) {
    if (!u.enabled) continue;
    const T = we(
      u.trigger_type,
      u.time,
      u.sun_offset,
      u.has_earliest,
      u.earliest_time,
      u.has_latest,
      u.latest_time,
      u.resolved_start_time,
      g
    );
    if (T === null) continue;
    const O = u.has_off_time && u.action === "on" ? we(
      u.off_trigger_type,
      u.off_time,
      u.off_sun_offset,
      u.off_has_earliest,
      u.off_earliest_time,
      u.off_has_latest,
      u.off_latest_time,
      u.resolved_off_time,
      g
    ) : null, A = O !== null && O < T, m = O !== null ? we(
      u.trigger_type,
      u.time,
      u.sun_offset,
      u.has_earliest,
      u.earliest_time,
      u.has_latest,
      u.latest_time,
      u.resolved_start_time,
      b
    ) : null, N = O !== null && m !== null && O < m, M = u.fade_type === "slow" ? Math.max(0, u.fade_duration) : 0, v = u.is_one_off ? u.one_off_date === d : u.days.includes(e), L = N && (u.is_one_off ? u.one_off_date === l : u.days.includes(o)), R = u.is_one_off ? te(u.one_off_date) : "", U = f.has(u.id), x = u.is_one_off ? null : u.next_override ?? null, q = !!(x && x.mode === "cycle" && x.for_date === d), G = !!(x && (x.mode === "cycle" && x.for_date === l || x.mode === "off_only" && x.for_date === d)), h = !!(x && x.mode === "off_only" && x.for_date === d && O !== null);
    if (L && !G && O !== null && O > 0) {
      const w = O / 1440 * 100, k = M > 0 ? Math.min(w, M / 1440 * 100) : 0;
      _.push({
        key: `${u.id}_tail`,
        schedule: u,
        leftPct: 0,
        widthPct: w,
        fadeInPct: 0,
        fadeOutPct: k,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: U,
        oneOffLabel: R,
        timeRangeLabel: `00:00 → ${I(O)}`
      });
    }
    if (v && !q) {
      const w = T / 1440 * 100;
      let k = O, $ = A, S = !1;
      if (h && x) {
        const C = E(x.off_time);
        C !== null && (k = C, $ = x.off_date !== d || C < T, S = !0);
      }
      if (k !== null) {
        const C = $ ? 1440 : Math.max(T + 15, k), y = Math.max(1.2, (C - T) / 1440 * 100), Y = M > 0 ? Math.min(y, M / 1440 * 100) : 0, se = !$ && M > 0 ? Math.min(y, M / 1440 * 100) : 0;
        _.push({
          key: `${u.id}_head`,
          schedule: u,
          leftPct: w,
          widthPct: Math.min(100 - w, y),
          fadeInPct: Y,
          fadeOutPct: se,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: U,
          oneOffLabel: R,
          isOneTimeOverride: S,
          timeRangeLabel: `${I(T)} → ${I(k)}${$ ? " (+1d)" : ""}`
        });
      } else {
        const C = Math.max(20, M), y = Math.min(100 - w, C / 1440 * 100);
        _.push({
          key: `${u.id}_pt`,
          schedule: u,
          leftPct: w,
          widthPct: y,
          fadeInPct: u.action === "on" && M > 0 ? y : 0,
          fadeOutPct: u.action === "off" && M > 0 ? y : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: U,
          oneOffLabel: R,
          timeRangeLabel: `${I(T)}${M > 0 ? ` (${me(M)} fade)` : ""}`
        });
      }
    }
    if (x) {
      const w = x.mode === "cycle" ? E(x.start_time) : null, k = x.off_time ? E(x.off_time) : null;
      if (x.mode === "cycle" && x.start_date === d && w !== null) {
        const $ = w / 1440 * 100;
        if (k !== null && x.off_date) {
          const S = x.off_date !== x.start_date || k < w, C = S ? 1440 : Math.max(w + 15, k), y = Math.max(1.2, (C - w) / 1440 * 100), Y = M > 0 ? Math.min(y, M / 1440 * 100) : 0, se = !S && M > 0 ? Math.min(y, M / 1440 * 100) : 0;
          _.push({
            key: `${u.id}_ov_head`,
            schedule: u,
            leftPct: $,
            widthPct: Math.min(100 - $, y),
            fadeInPct: Y,
            fadeOutPct: se,
            isSpan: !0,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${I(w)} → ${I(k)}${S ? " (+1d)" : ""}`
          });
        } else {
          const S = Math.max(20, M), C = Math.min(100 - $, S / 1440 * 100);
          _.push({
            key: `${u.id}_ov_pt`,
            schedule: u,
            leftPct: $,
            widthPct: C,
            fadeInPct: u.action === "on" && M > 0 ? C : 0,
            fadeOutPct: u.action === "off" && M > 0 ? C : 0,
            isSpan: !1,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${I(w)}${M > 0 ? ` (${me(M)} fade)` : ""}`
          });
        }
      }
      if (k !== null && k > 0 && x.off_date === d && (x.mode === "cycle" && x.off_date !== x.start_date || x.mode === "off_only" && x.off_date !== x.for_date)) {
        const $ = k / 1440 * 100, S = M > 0 ? Math.min($, M / 1440 * 100) : 0;
        _.push({
          key: `${u.id}_ov_tail`,
          schedule: u,
          leftPct: 0,
          widthPct: $,
          fadeInPct: 0,
          fadeOutPct: S,
          isSpan: !0,
          isOvernightTail: !0,
          hasConflict: !1,
          oneOffLabel: "",
          isOneTimeOverride: !0,
          timeRangeLabel: `00:00 → ${I(k)}`
        });
      }
    }
  }
  return _.sort((u, T) => u.leftPct - T.leftPct || u.schedule.name.localeCompare(T.schedule.name)), _;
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
const jt = [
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
  for (const s of jt)
    if (JSON.stringify(t[s]) !== JSON.stringify(e[s]))
      return !0;
  return !1;
}
function Re(t, e) {
  const s = new Set(t.exclude_entities ?? []), n = new Set(t.floors ?? []), i = new Set(t.areas ?? []), a = [], r = /* @__PURE__ */ new Set();
  for (const d of t.entities ?? [])
    d && !s.has(d) && !r.has(d) && (r.add(d), a.push(d));
  if (n.size > 0 || i.size > 0)
    for (const d of e)
      s.has(d.entity_id) || r.has(d.entity_id) || (d.floor_id && n.has(d.floor_id) || d.area_id && i.has(d.area_id)) && (r.add(d.entity_id), a.push(d.entity_id));
  return a;
}
function rt(t, e) {
  const s = (t.resolved_entities ?? Re(t, e)).length, n = `${s} device${s === 1 ? "" : "s"}`, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e)
    l.floor_id && l.floor_name && i.set(l.floor_id, l.floor_name), l.area_id && l.area_name && a.set(l.area_id, l.area_name);
  const r = [
    ...(t.floors ?? []).map((l) => i.get(l) ?? l),
    ...(t.areas ?? []).map((l) => a.get(l) ?? l)
  ];
  return r.length === 0 ? n : `${r.length <= 2 ? r.join(", ") : `${r.slice(0, 2).join(", ")} +${r.length - 2}`} · ${n}`;
}
function lt(t) {
  var n, i;
  const e = [];
  return t.name.trim() || e.push({ field: "name", message: "Enter a schedule name" }), !t.is_one_off && t.days.length === 0 && e.push({ field: "days", message: "Pick at least 1 day" }), t.entities.length > 0 || (((n = t.floors) == null ? void 0 : n.length) ?? 0) > 0 || (((i = t.areas) == null ? void 0 : i.length) ?? 0) > 0 || e.push({ field: "entities", message: "Select at least 1 device, room, or floor" }), e;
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
  "kelvin_max"
];
function dt(t, e) {
  for (const s of Ht)
    if (JSON.stringify(t[s] ?? null) !== JSON.stringify(e[s] ?? null))
      return !0;
  return !1;
}
function Bt(t) {
  const {
    skip_date: e,
    skip_mode: s,
    next_override: n,
    resolved_start_time: i,
    resolved_off_time: a,
    resolved_entities: r,
    clamp_warning: d,
    next_run: l,
    next_run_leg: o,
    skip_active: g,
    override_active: b,
    ...f
  } = t;
  return {
    ...f,
    floors: t.floors ?? [],
    areas: t.areas ?? [],
    exclude_entities: t.exclude_entities ?? [],
    name: t.name.trim() || "Untitled Schedule"
  };
}
function he(t, e) {
  const s = E(t);
  if (s === null) return t;
  const n = ((s + e) % 1440 + 1440) % 1440;
  return I(n);
}
function Ft(t, e) {
  const s = t.next_override;
  if (!s) return "";
  const n = (a) => a ? e && a === e ? "Today" : e && a === Ee(e, 1) ? "Tomorrow" : te(a) : "";
  return s.mode === "off_only" ? `Off at ${s.off_time} · ${n(s.off_date)}` : `Moved ${s.off_time ? `${s.start_time} → ${s.off_time}` : s.start_time} · ${n(s.start_date)}`;
}
function Kt(t) {
  const e = t.resolved_start_time ?? t.time, s = t.resolved_off_time ?? t.off_time;
  return t.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : t.has_off_time && t.action === "on" && s ? `Skipping will suppress the next Start (${e}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${e}.`;
}
function Vt(t) {
  return t.domain === "switch" ? "Plug" : t.supports_color_temp ? "CT" : t.supports_color ? "Color" : t.is_dimmable ? "Dim" : "On/Off";
}
function qe(t, e) {
  return e ? t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || (t.area_name ?? "").toLowerCase().includes(e) || (t.floor_name ?? "").toLowerCase().includes(e) : !0;
}
function Ge(t, e, s) {
  return !!(t.floor_id && e.has(t.floor_id) || t.area_id && s.has(t.area_id));
}
function Jt(t, e, s) {
  const n = !t.available, i = t.available && t.state === "on", a = t.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", r = t.has_kelvin_bounds ? `${t.entity_id} · ${t.min_color_temp_kelvin}–${t.max_color_temp_kelvin} K` : t.entity_id, d = e.inherited ? e.excluded ? `${r} — Excluded from dynamic room/floor (tap to re-include)` : `${r} — Auto-included by room/floor (tap to exclude)` : r;
  return c`
    <button
      type="button"
      class="dp-chip ${e.selected ? "selected" : ""} ${e.excluded ? "excluded" : ""} ${n ? "offline" : ""}"
      ?disabled=${e.readonly}
      @click=${() => s(t)}
      title=${d}
    >
      <span
        class="dp-state-dot ${n ? "offline" : i ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${a} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${t.name}</span>
      ${e.excluded ? c`<span class="dp-chip-tag excluded">Excluded</span>` : n ? c`<span class="dp-chip-tag offline">${e.selected ? "Included · Offline" : "Offline · Tap to add"}</span>` : c`
              <span class="dp-chip-tag">${Vt(t)}</span>
              ${e.inherited ? c`<span class="dp-chip-tag auto">Auto</span>` : p}
            `}
    </button>
  `;
}
function Wt(t, e, s, n, i, a = !1) {
  const r = s.trim().toLowerCase(), d = [...e.entities], l = [...e.floors], o = [...e.areas], g = [...e.exclude_entities], b = new Set(d), f = new Set(l), _ = new Set(o), u = new Set(g), T = t.devices.devices, O = new Set(T.map((h) => h.entity_id)), A = d.filter((h) => !O.has(h)), m = Re(
    {
      entities: d,
      floors: l,
      areas: o,
      exclude_entities: g
    },
    T
  ).length, N = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map();
  for (const h of T)
    h.floor_id && h.floor_name && N.set(h.floor_id, h.floor_name), h.area_id && h.area_name && M.set(h.area_id, h.area_name);
  const v = (h, w, k) => {
    const $ = new Set(h), S = new Set(w), C = new Set(
      T.filter((y) => y.floor_id && $.has(y.floor_id) || y.area_id && S.has(y.area_id)).map((y) => y.entity_id)
    );
    return k.filter((y) => C.has(y));
  }, L = (h) => {
    const w = f.has(h), k = w ? l.filter((y) => y !== h) : [...l, h], $ = new Set(
      T.filter((y) => y.floor_id === h).map((y) => y.entity_id)
    ), S = w ? d : d.filter((y) => !$.has(y)), C = w ? v(k, o, g) : g.filter((y) => !$.has(y));
    i.onPatchTargets({
      entities: S,
      floors: k,
      areas: o,
      exclude_entities: C
    });
  }, R = (h) => {
    const w = _.has(h), k = w ? o.filter((y) => y !== h) : [...o, h], $ = new Set(
      T.filter((y) => y.area_id === h).map((y) => y.entity_id)
    ), S = w ? d : d.filter((y) => !$.has(y)), C = w ? v(l, k, g) : g.filter((y) => !$.has(y));
    i.onPatchTargets({
      entities: S,
      floors: l,
      areas: k,
      exclude_entities: C
    });
  }, U = (h) => {
    const w = h.map((S) => S.entity_id), $ = w.length > 0 && w.every((S) => b.has(S)) ? d.filter((S) => !w.includes(S)) : [...d, ...w.filter((S) => !b.has(S))];
    i.onPatchTargets({
      entities: $,
      floors: l,
      areas: o,
      exclude_entities: g.filter((S) => !w.includes(S))
    });
  }, x = (h) => {
    if (Ge(h, f, _)) {
      const $ = u.has(h.entity_id) ? g.filter((S) => S !== h.entity_id) : [...g, h.entity_id];
      i.onPatchTargets({
        entities: d.filter((S) => S !== h.entity_id),
        floors: l,
        areas: o,
        exclude_entities: $
      });
      return;
    }
    const k = b.has(h.entity_id) ? d.filter(($) => $ !== h.entity_id) : [...d, h.entity_id];
    i.onPatchTargets({
      entities: k,
      floors: l,
      areas: o,
      exclude_entities: g.filter(($) => $ !== h.entity_id)
    });
  }, q = d.length > 0 || l.length > 0 || o.length > 0, G = (h, w) => {
    const k = h.devices.filter((C) => qe(C, r));
    if (k.length === 0) return p;
    const $ = !!(h.id && _.has(h.id)), S = h.id === null && k.every((C) => b.has(C.entity_id));
    return c`
      <div class="dp-area">
        <div class="dp-area-hdr">
          <span>${h.name}</span>
          ${n ? p : h.id !== null ? w && !$ ? c`<span class="dp-chip-tag auto">Via Floor</span>` : c`
                    <button
                      type="button"
                      class="ss-btn ${$ ? "tonal" : ""} sm"
                      title="Dynamically include all lights & plugs in ${h.name} (new devices auto-join)"
                      @click=${() => R(h.id)}
                    >
                      <ha-icon icon=${$ ? "mdi:check-circle-outline" : "mdi:auto-fix"}></ha-icon>
                      <span>Entire Room</span>
                    </button>
                  ` : k.length > 1 ? c`
                    <button
                      type="button"
                      class="ss-btn sm"
                      @click=${() => U(k)}
                    >
                      ${S ? "Clear" : "All"}
                    </button>
                  ` : p}
        </div>
        <div class="dp-grid">
          ${k.map((C) => {
      const y = Ge(C, f, _), Y = y && u.has(C.entity_id), se = y && !Y || !y && b.has(C.entity_id);
      return Jt(
        C,
        { selected: se, inherited: y, excluded: Y, readonly: n },
        x
      );
    })}
        </div>
      </div>
    `;
  };
  return c`
    <div id="ss-devices-card" class="ed-card ${a ? "invalid" : ""}">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${m})</span>
        </div>
        ${!n && q ? c`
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
            ` : p}
      </div>

      ${l.length > 0 || o.length > 0 ? c`
            <div class="dp-dynamic-bar">
              <span class="sc-meta" style="font-weight:600;">Dynamic:</span>
              ${l.map(
    (h) => c`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${n}
                    title="Click to remove dynamic floor"
                    @click=${() => L(h)}
                  >
                    <ha-icon icon="mdi:floor-plan"></ha-icon>
                    <span>${N.get(h) ?? h}</span>
                    ${n ? p : c`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${o.map(
    (h) => c`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${n}
                    title="Click to remove dynamic room"
                    @click=${() => R(h)}
                  >
                    <ha-icon icon="mdi:home-outline"></ha-icon>
                    <span>${M.get(h) ?? h}</span>
                    ${n ? p : c`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${g.length > 0 ? c`
                    <span class="dp-chip-tag excluded">
                      ${g.length} excluded
                    </span>
                  ` : p}
            </div>
          ` : p}

      <input
        class="ed-input"
        type="search"
        placeholder="Search lights, plugs, rooms…"
        .value=${s}
        @input=${(h) => i.onSearch(h.target.value)}
      />

      ${A.length > 0 ? c`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${A.map(
    (h) => c`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${n}
                      @click=${() => i.onPatchTargets({
      entities: d.filter((w) => w !== h),
      floors: l,
      areas: o,
      exclude_entities: g
    })}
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
          ` : p}

      ${T.length === 0 ? c`<div class="ss-empty">No lights or smart plugs discovered.</div>` : t.devices.grouping === "floor" ? t.devices.groups.map((h) => {
    if (h.areas.flatMap(($) => $.devices).filter(($) => qe($, r)).length === 0) return p;
    const k = !!(h.id && f.has(h.id));
    return c`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${h.name}</span>
                    ${!n && h.id !== null ? c`
                          <button
                            type="button"
                            class="ss-btn ${k ? "tonal" : ""} sm"
                            title="Dynamically include all lights & plugs on ${h.name} (new devices auto-join)"
                            @click=${() => L(h.id)}
                          >
                            <ha-icon icon=${k ? "mdi:check-circle-outline" : "mdi:floor-plan"}></ha-icon>
                            <span>Entire Floor</span>
                          </button>
                        ` : p}
                  </div>
                  ${h.areas.map(($) => G($, k))}
                </div>
              `;
  }) : t.devices.groups.map((h) => G(h, !1))}
    </div>
  `;
}
const qt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Gt(t, e) {
  const s = t.is_one_off ? t.one_off_date ? `One-Off (${te(t.one_off_date)})` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days selected" : `${t.days.length} days/wk`, n = (d, l, o) => d === "time" ? l || "--:--" : `${d === "sunrise" ? "Sunrise" : "Sunset"}${o === 0 ? "" : o > 0 ? `+${o}m` : `${o}m`}`, i = n(t.trigger_type, t.time, t.sun_offset), a = t.action === "on" && t.has_off_time ? `${i} → ${n(t.off_trigger_type, t.off_time, t.off_sun_offset)}` : i, r = rt(t, e.devices.devices);
  return `${s} · ${a} · ${r}`;
}
function Ye(t, e) {
  const s = t.prefix === "off", n = t.allowSun || t.triggerType !== "time", i = (l, o, g) => e({ [s ? o : l]: g }), a = t.hasEarliest ? E(t.earliestTime) : null, r = t.hasLatest ? E(t.latestTime) : null, d = a !== null && r !== null && a > r;
  return c`
    ${n ? c`
          <div class="ss-seg equal">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([l, o, g]) => c`
                <button
                  type="button"
                  class="ss-seg-btn ${t.triggerType === l ? "active amber" : ""}"
                  ?disabled=${t.readonly}
                  @click=${() => i("trigger_type", "off_trigger_type", l)}
                >
                  <ha-icon icon=${g}></ha-icon>
                  <span>${o}</span>
                </button>
              `
  )}
          </div>
        ` : p}

    ${t.triggerType === "time" ? c`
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
    const o = l.target.checked;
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
              ${t.hasEarliest ? c`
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
                  ` : p}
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
    const o = l.target.checked;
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
              ${t.hasLatest ? c`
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
                  ` : p}
            </div>
          </div>

          ${d ? c`
                <div class="ss-banner amber">
                  <div class="ss-banner-main">
                    <ha-icon icon="mdi:alert-outline"></ha-icon>
                    <span>Not Before is later than Not After — both clamps will be ignored until fixed.</span>
                  </div>
                </div>
              ` : p}
        `}
  `;
}
function Yt(t, e, s, n, i, a = {}) {
  const r = !t.permissions.can_edit, d = !!a.busy, l = !!a.showValidation, o = ot(e, s), g = !!(s && e.id), b = lt(e), f = new Set(l ? b.map((v) => v.field) : []), _ = Re(e, t.devices.devices), u = new Set(_), T = t.devices.devices.filter((v) => u.has(v.entity_id)), O = T.length > 0 && T.every((v) => v.domain === "switch" || !v.is_dimmable), A = e.action === "off" ? "129, 140, 248" : ce(e.color_temp || 3e3), m = it(e), N = me(m, t.settings.default_transition), M = (v) => {
    const L = ke.map((R) => R.key).filter(
      (R) => R === v ? !e.days.includes(v) : e.days.includes(R)
    );
    i.onPatchDraft({ days: L });
  };
  return c`
    ${r ? c`
          <div class="ss-banner amber" style="margin-bottom:12px;">
            <div class="ss-banner-main">
              <ha-icon icon="mdi:lock-outline"></ha-icon>
              <span>Your household role only permits viewing, toggling, and skipping schedules.</span>
            </div>
          </div>
        ` : p}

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
                @change=${(v) => i.onPatchDraft({ enabled: v.target.checked })}
              />
            </label>
          </div>

          <div class="ed-field">
            <label for="ss-name">Schedule Name</label>
            <input
              id="ss-name"
              class="ed-input ${f.has("name") ? "invalid" : ""}"
              type="text"
              placeholder="e.g. Evening On — Living Room"
              .value=${e.name}
              ?disabled=${r}
              aria-invalid=${f.has("name")}
              @input=${(v) => i.onPatchDraft({ name: v.target.value })}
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

          ${g && !r ? c`
                <div class="ss-chip-row ed-divider">
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    ?disabled=${o || d}
                    title=${o ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => i.onPreview(e.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${e.has_off_time && e.action === "on" ? c`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${o || d}
                          title=${o ? "Save changes to preview" : "Run Auto-Off leg now"}
                          @click=${() => i.onPreview(e.id, "off")}
                        >
                          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                          <span>Preview Off</span>
                        </button>
                      ` : p}
                  <button
                    type="button"
                    class="ss-btn ghost sm"
                    ?disabled=${d}
                    @click=${() => i.onDuplicate(e.id)}
                  >
                    <ha-icon icon="mdi:content-copy"></ha-icon>
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    class="ss-btn danger sm"
                    style="margin-left:auto;"
                    ?disabled=${d}
                    @click=${() => i.onDelete(e.id)}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon>
                    <span>Delete</span>
                  </button>
                </div>
                ${o ? c`<div class="sc-meta">Save changes before previewing.</div>` : p}
              ` : p}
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

          ${e.is_one_off ? c`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${e.one_off_date || t.sun_times.date}
                    ?disabled=${r}
                    @change=${(v) => i.onPatchDraft({
    one_off_date: v.target.value || t.sun_times.date
  })}
                  />
                </div>
              ` : c`
                <div id="ss-days-field" class="ed-field">
                  <label>
                    Days
                    ${f.has("days") ? c`<span style="color:rgb(var(--ss-red-rgb));font-weight:600;"> · Pick at least 1</span>` : p}
                  </label>
                  <div class="ed-days">
                    ${ke.map(
    (v) => c`
                        <button
                          type="button"
                          class="ed-day-pill ${e.days.includes(v.key) ? "active" : ""}"
                          ?disabled=${r}
                          aria-label=${v.label}
                          @click=${() => M(v.key)}
                        >
                          ${v.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${Ye(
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
                      ?disabled=${r}
                      @change=${(v) => i.onPatchDraft({
    has_off_time: v.target.checked,
    off_time: e.off_time || "22:30"
  })}
                    />
                  </label>
                  ${e.has_off_time ? c`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${Ye(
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
                      ` : p}
                </div>
              ` : p}
        </div>

        <!-- Card 3: Lighting & Fade -->
        <div class="ed-card">
          <div class="ed-card-title">
            <ha-icon icon="mdi:brightness-6"></ha-icon>
            <span>Lighting &amp; Fade</span>
          </div>

          ${O ? c`
                <div class="ed-onoff-note">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <span>
                    Selected devices are on/off only — fade, brightness, and colour temperature won't apply.
                  </span>
                </div>
              ` : p}

          ${(() => {
    const v = m <= 0 ? 0 : Math.max(1, Math.round(m)), L = Math.min(100, Math.max(0, v / 60 * 100));
    return c`
              <div class="ed-field ${O ? "ed-dimmed" : ""}">
                <div class="ed-inline">
                  <label>Fade</label>
                  <strong class="ss-tabular">${N}</strong>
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
      ([R, U]) => c`
                      <button
                        type="button"
                        class="ss-seg-btn ${m === R ? R === 0 ? "active" : "active amber" : ""}"
                        ?disabled=${r}
                        @click=${() => i.onPatchDraft(We(R))}
                      >
                        <span>${U}</span>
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
                  .value=${String(v)}
                  style="background:linear-gradient(90deg, rgb(var(--ss-primary-rgb)) ${L}%, var(--ss-track) ${L}%);"
                  ?disabled=${r}
                  @input=${(R) => i.onPatchDraft(We(Number(R.target.value)))}
                />
              </div>
            `;
  })()}

          ${e.action === "on" ? c`
                <div class="ed-field ${O ? "ed-dimmed" : ""}">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong class="ss-tabular">${e.brightness}%</strong>
                  </div>
                  <div
                    class="ss-glow-slider ${r ? "disabled" : ""}"
                    style="--glow-rgb: ${A};"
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
                      @input=${(v) => i.onPatchDraft({ brightness: Number(v.target.value) })}
                    />
                  </div>
                </div>

                ${(() => {
    const v = nt(
      t.settings,
      t.devices.kelvin_range
    ), L = Math.min(v.min, e.color_temp), R = Math.max(v.max, e.color_temp), U = Rt(
      e.color_temp,
      _,
      t.devices.devices
    );
    return c`
                    <div class="ed-field ${O ? "ed-dimmed" : ""}">
                      <div class="ed-inline">
                        <label>
                          Colour Temperature
                          <span class="sc-meta">
                            (${v.min}–${v.max} K · ${v.isOverride ? "Override" : "Auto"})
                          </span>
                        </label>
                        <strong class="ss-tabular">
                          <span
                            class="ss-k-dot"
                            style="background:rgb(${A});box-shadow:0 0 8px rgba(${A}, 0.6);"
                          ></span
                          >${e.color_temp} K
                        </strong>
                      </div>
                      <div class="ss-seg equal">
                        ${qt.map((x) => {
      const q = t.settings.presets[x.key], G = e.color_preset === x.key && e.color_temp === q;
      return c`
                            <button
                              type="button"
                              class="ss-seg-btn ${G ? "active amber" : ""}"
                              ?disabled=${r}
                              @click=${() => i.onPatchDraft({ color_preset: x.key, color_temp: q })}
                            >
                              <span>${x.label}</span>
                            </button>
                          `;
    })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(L)}
                        max=${String(R)}
                        step="50"
                        .value=${String(e.color_temp)}
                        ?disabled=${r}
                        @input=${(x) => i.onPatchDraft({
      color_preset: "custom",
      color_temp: Number(x.target.value)
    })}
                      />
                      ${U.length > 0 ? c`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${U.map(
      (x) => `${x.name} (${x.min_color_temp_kelvin}–${x.max_color_temp_kelvin} K)`
    ).join(", ")}
                            </div>
                          ` : p}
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
                    @change=${(v) => i.onPatchDraft({ include_already_on: v.target.checked })}
                  />
                </label>
              ` : p}
        </div>
      </div>

      <!-- Right Column: Live Lighting Preview + Floor/Area Device Picker -->
      <div class="ed-col">
        <div class="ed-preview-card" style="--glow-rgb: ${A};">
          <div
            class="ed-preview-orb ${e.action === "off" ? "off" : ""}"
            style=${e.action === "on" ? `opacity:${(0.28 + e.brightness / 100 * 0.72).toFixed(2)}; box-shadow:0 0 ${Math.round(e.brightness * 0.34)}px rgba(${A}, ${(0.25 + e.brightness / 100 * 0.5).toFixed(2)});` : ""}
          >
            <ha-icon
              icon=${e.action === "off" ? "mdi:lightbulb-off-outline" : "mdi:lightbulb-on"}
            ></ha-icon>
          </div>
          <div class="ed-preview-body">
            <div class="ed-preview-kicker">Live Schedule Preview</div>
            <div class="ed-preview-spec">
              ${e.action === "off" ? O ? "Turn Off · On/Off only" : `Turn Off · ${N}` : O ? "Turn On · On/Off only" : `${e.brightness}% · ${e.color_temp} K · ${N}`}
            </div>
            <div class="ed-preview-sub">${Gt(e, t)}</div>
          </div>
        </div>

        ${Wt(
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
      onPatchTargets: (v) => i.onPatchDraft(v)
    },
    f.has("entities")
  )}
      </div>
    </div>

    <div class="ed-actions">
      ${l && b.length > 0 ? c`
            <span class="ed-validation-msg" role="alert">
              <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
              <span>${b.map((v) => v.message).join(" · ")}</span>
            </span>
          ` : c`
            <span class="sc-meta">
              ${o ? "Unsaved changes" : g ? e.name || "Editing schedule" : "New schedule"}
            </span>
          `}
      <div class="ed-actions-btns">
        <button type="button" class="ss-btn" ?disabled=${d} @click=${i.onCancel}>Cancel</button>
        ${r ? p : c`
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
function Xt(t) {
  const e = t.resolved_start_time ?? t.time;
  let s = e;
  if (t.trigger_type === "sunrise" || t.trigger_type === "sunset") {
    const n = t.trigger_type === "sunrise" ? "Sunrise" : "Sunset", i = t.sun_offset === 0 ? "" : t.sun_offset > 0 ? `+${t.sun_offset}m` : `${t.sun_offset}m`;
    s = `${n}${i} (${e})`;
  }
  return t.has_off_time && t.action === "on" && t.resolved_off_time ? `${s} → ${t.resolved_off_time}` : s;
}
function Zt(t) {
  return t.is_one_off ? t.one_off_date ? `One-Off · ${te(t.one_off_date)}` : "One-Off" : t.days.length === 7 ? "Every day" : t.days.length === 5 && !t.days.includes("sat") && !t.days.includes("sun") ? "Weekdays" : t.days.length === 2 && t.days.includes("sat") && t.days.includes("sun") ? "Weekends" : t.days.length === 0 ? "No days" : t.days.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function Qt(t) {
  const e = new Date(t);
  if (Number.isNaN(e.getTime())) return t.slice(0, 16);
  const s = String(e.getHours()).padStart(2, "0"), n = String(e.getMinutes()).padStart(2, "0");
  return `${e.getDate()} ${e.toLocaleString("en-GB", { month: "short" })} ${s}:${n}`;
}
function es(t, e, s) {
  var d;
  const n = zt(t.schedules, t.settings.buckets), i = t.schedules.filter((l) => l.enabled).length, a = new Set(
    t.active_fades.map((l) => l.schedule_id).filter((l) => !!l)
  ), r = ((d = t.next_run) == null ? void 0 : d.schedule_id) ?? null;
  return c`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${i} active · ${t.schedules.length} total
        ${t.next_run ? c` · Next: <strong>${t.next_run.schedule_name}</strong>` : p}
      </div>
      ${t.permissions.can_edit ? c`
            <button class="ss-btn primary" @click=${s.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          ` : p}
    </div>

    ${n.length === 0 ? c`
          <div class="ss-empty">
            No schedules yet.
            ${t.permissions.can_edit ? c`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : p}
          </div>
        ` : n.map(
    (l) => c`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr ${l.key}">
                <ha-icon icon=${l.icon}></ha-icon>
                <span>${l.label}</span>
              </div>
              <div class="sc-list">
                ${l.items.map((o) => {
      const g = o.action === "off" ? "129, 140, 248" : ce(o.color_temp || 3e3), b = o.enabled ? `--row-rgb: ${g};` : "", f = o.action === "off" ? "mdi:lightbulb-off-outline" : o.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", _ = o.enabled && !o.is_one_off, u = o.enabled && a.has(o.id), T = o.enabled && r === o.id, O = it(o), A = O <= 0 ? "Instant" : `${me(O, t.settings.default_transition)} fade`, m = o.action === "off" ? "Turn Off" : `${o.brightness}% · ${o.color_temp}K`;
      return c`
                    <div class="sc-row ${o.enabled ? "enabled" : "disabled"}" style=${b}>
                      <button class="sc-row-body" @click=${() => s.onEditSchedule(o)}>
                        <span class="sc-icon-badge" aria-hidden="true">
                          <ha-icon icon=${f}></ha-icon>
                        </span>

                        <div class="sc-row-text">
                          <div class="sc-row-title-line">
                            <span class="sc-row-name">${o.name}</span>
                            ${u ? c`<span class="sc-pill"><span class="sc-live-dot"></span>Fading</span>` : T ? c`<span class="sc-pill green">Next up</span>` : p}
                          </div>
                          <div class="sc-row-sub">
                            <span class="sc-row-time">${Xt(o)}</span>
                            <span>· ${Zt(o)}</span>
                            <span>· ${rt(o, t.devices.devices)}</span>
                            ${o.skip_active ? c`<span class="sc-pill amber">Skipped ${te(o.skip_date)}</span>` : p}
                            ${o.override_active && o.next_override ? c`<span class="sc-pill">${Ft(o, t.sun_times.date)}</span>` : p}
                            ${o.clamp_warning ? c`<span class="sc-pill amber">Clamp warning</span>` : p}
                          </div>
                        </div>

                        <div class="sc-specs" aria-hidden="true">
                          <span class="sc-spec-pill">${m}</span>
                          <span class="sc-spec-pill muted">${A}</span>
                        </div>
                      </button>

                      <div class="sc-row-controls">
                        ${_ ? c`
                              <button
                                class="sc-skip-btn ${o.skip_active ? "active" : o.override_active ? "override-active" : ""}"
                                title=${o.skip_active ? "Clear skip" : o.override_active ? "Revert one-time move" : "Skip or move next run"}
                                aria-label=${o.skip_active ? `Clear skip for ${o.name}` : o.override_active ? `Revert one-time override for ${o.name}` : `Skip or move next run of ${o.name}`}
                                @click=${(N) => {
        N.stopPropagation(), o.skip_active ? s.onClearSkip(o) : o.override_active ? s.onClearOverride(o) : s.onRequestSkip(o);
      }}
                              >
                                <ha-icon
                                  icon=${o.skip_active ? "mdi:calendar-check" : o.override_active ? "mdi:clock-check-outline" : "mdi:clock-edit-outline"}
                                ></ha-icon>
                                ${o.skip_active || o.override_active ? c`<span>Undo</span>` : p}
                              </button>
                            ` : p}

                        <input
                          type="checkbox"
                          class="ss-switch"
                          .checked=${o.enabled}
                          title=${o.enabled ? "Disable schedule" : "Enable schedule"}
                          aria-label=${`${o.enabled ? "Disable" : "Enable"} ${o.name}`}
                          @click=${(N) => N.stopPropagation()}
                          @change=${() => s.onToggleEnabled(o)}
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
                        ` : p}
                    ${t.deleted_schedules.map(
    (l) => c`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${l.name}</strong>
                            <div class="sc-meta">${l.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${t.permissions.can_edit ? c`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => s.onRestoreDeleted(l.id)}
                                  >
                                    Restore
                                  </button>
                                ` : p}
                            ${t.permissions.can_admin_actions ? c`
                                  <button
                                    class="ss-btn danger sm"
                                    @click=${() => s.onPurgeDeleted(l.id)}
                                  >
                                    Purge
                                  </button>
                                ` : p}
                          </div>
                        </div>
                      `
  )}
                  </div>
                ` : p}
          </div>
        ` : p}

    <div class="sc-drawer">
      <button class="sc-drawer-hdr" aria-expanded=${e.logOpen} @click=${s.onToggleLogDrawer}>
        <span>Recent Run Log (${t.run_log.length})</span>
        <ha-icon icon=${e.logOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
      </button>
      ${e.logOpen ? c`
            <div class="sc-drawer-body">
              ${t.run_log.length === 0 ? c`<div class="sc-meta">No runs logged yet.</div>` : t.run_log.slice(0, 20).map(
    (l) => c`
                      <div class="sc-drawer-row">
                        <div>
                          <strong>${l.schedule_name}</strong>
                          <span class="sc-meta"> · ${l.leg}/${l.action}</span>
                          ${l.shadow ? c`<span class="sc-pill amber">Shadow</span>` : p}
                          ${l.skipped ? c`<span class="sc-pill">Skipped</span>` : p}
                          ${l.overridden ? c`<span class="sc-pill">One-time</span>` : p}
                        </div>
                        <span class="sc-meta">${Qt(l.timestamp)}</span>
                      </div>
                    `
  )}
            </div>
          ` : p}
    </div>
  `;
}
const ts = [
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" }
], ss = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function is(t) {
  return t.color_temp_kelvin ? ` · ${t.color_temp_kelvin} K` : t.white ? " · White" : t.rgbww_color || t.rgbw_color || t.rgb_color || t.xy_color || t.hs_color ? " · Color" : "";
}
function ns(t, e, s, n = {}) {
  const i = !t.permissions.can_admin_actions, a = !!n.busy, r = dt(e, t.settings), d = Object.entries(t.rescue_lamps), l = (o) => {
    var f;
    const g = o.target, b = (f = g.files) == null ? void 0 : f[0];
    g.value = "", b && b.text().then((_) => {
      const u = JSON.parse(_);
      if (!u || typeof u != "object" || !Array.isArray(u.schedules)) {
        s.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
        return;
      }
      s.onImportJson(u);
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
          ` : p}

      <!-- Time-of-Day Buckets -->
      <div class="ed-card">
        <div class="ed-card-title">
          <ha-icon icon="mdi:weather-sunset"></ha-icon>
          <span>Time-of-Day Buckets</span>
        </div>
        <div class="ed-two-col">
          ${ts.map(
    (o) => c`
              <div class="ed-field">
                <label>${o.label}</label>
                <input
                  class="ed-input"
                  type="time"
                  .value=${e.buckets[o.key]}
                  ?disabled=${i}
                  @change=${(g) => s.onPatchBucket(o.key, g.target.value)}
                />
              </div>
            `
  )}
        </div>
      </div>

      <!-- 4 Rainbow Kelvin Preset Sliders & Dynamic Range -->
      ${(() => {
    const o = t.devices.kelvin_range, g = nt(e, o), b = !!e.kelvin_range_override, f = (o == null ? void 0 : o.full_min) ?? 2e3, _ = (o == null ? void 0 : o.full_max) ?? 6500, u = (o == null ? void 0 : o.workable_min) ?? 2e3, T = (o == null ? void 0 : o.workable_max) ?? 6500, O = f < u || _ > T;
    return c`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>Colour Temperature Range &amp; Presets</span>
            </div>

            <div class="sc-meta">
              ${o != null && o.detected ? o.has_disjoint_ranges ? c`Detected across ${o.light_count} light${o.light_count === 1 ? "" : "s"}:
                      installed lights have non-overlapping Kelvin bounds, so the full
                      <strong>${f}–${_} K</strong> span is shown and each bulb clamps
                      safely to its own limits.` : c`Detected across ${o.light_count} light${o.light_count === 1 ? "" : "s"}:
                      workable range <strong>${u}–${T} K</strong> (supported
                      natively by all)${O ? c` · full hardware span <strong>${f}–${_} K</strong>` : p}.` : c`No tunable-white lights detected yet — using default
                    <strong>2000–6500 K</strong>.`}
            </div>

            <label class="st-toggle-row">
              <span class="ed-row-label">Override Kelvin range</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${b}
                ?disabled=${i}
                @change=${(A) => {
      const m = A.target.checked;
      s.onPatchSettings({
        kelvin_range_override: m,
        ...m ? {
          kelvin_min: e.kelvin_min ?? f,
          kelvin_max: e.kelvin_max ?? _
        } : {}
      });
    }}
              />
            </label>

            ${b ? c`
                  <div class="ed-two-col">
                    <div class="ed-field">
                      <label>Min Kelvin (K)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1000"
                        max="9900"
                        step="1"
                        .value=${String(e.kelvin_min ?? f)}
                        ?disabled=${i}
                        @change=${(A) => s.onPatchSettings({
      kelvin_min: Number(A.target.value)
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
                        .value=${String(e.kelvin_max ?? _)}
                        ?disabled=${i}
                        @change=${(A) => s.onPatchSettings({
      kelvin_max: Number(A.target.value)
    })}
                      />
                    </div>
                  </div>
                  <div class="sc-meta">
                    Overriding unlocks wider ranges (e.g. LIFX 1500–9000 K). Any bulb on a schedule
                    with a narrower native range is automatically clamped to its closest supported
                    Kelvin at runtime.
                  </div>
                ` : p}

            ${ss.map((A) => {
      const m = e.presets[A.key], N = Math.min(g.min, m), M = Math.max(g.max, m);
      return c`
                <div class="ed-field">
                  <div class="ed-inline">
                    <label>${A.label}</label>
                    <strong class="ss-tabular">
                      <span
                        class="ss-k-dot"
                        style="background:rgb(${ce(m)});box-shadow:0 0 8px rgba(${ce(m)}, 0.55);"
                      ></span
                      >${m} K
                    </strong>
                  </div>
                  <input
                    class="ss-kelvin-slider"
                    type="range"
                    min=${String(N)}
                    max=${String(M)}
                    step="50"
                    .value=${String(m)}
                    ?disabled=${i}
                    @input=${(v) => s.onPatchPreset(A.key, Number(v.target.value))}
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
              @change=${(o) => s.onPatchSettings({
    default_transition: Number(o.target.value)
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

        <label class="st-toggle-row">
          <span class="ed-row-label">Enable Sunrise / Sunset triggers in Editor</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.enable_sun_triggers}
            ?disabled=${i}
            @change=${(o) => s.onPatchSettings({ enable_sun_triggers: o.target.checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Include all switches (not only outlet smart plugs)</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.include_all_switches}
            ?disabled=${i}
            @change=${(o) => s.onPatchSettings({ include_all_switches: o.target.checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${e.fade_rescue_enabled}
            ?disabled=${i}
            @change=${(o) => s.onPatchSettings({ fade_rescue_enabled: o.target.checked })}
          />
        </label>
      </div>

      <!-- Hidden Devices Opt-Out -->
      ${(() => {
    const o = new Set(t.devices.hidden_devices.map((f) => f.entity_id)), g = t.settings.hidden_entities.filter(
      (f) => !o.has(f)
    ), b = t.devices.hidden_devices.length + g.length;
    return c`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:eye-off-outline"></ha-icon>
              <span>Hidden Devices (${b})</span>
            </div>

            ${!i && t.devices.devices.length > 0 ? c`
                  <div class="ed-field">
                    <label>Hide a device from the Device Picker</label>
                    <select
                      class="ed-select"
                      @change=${(f) => {
      const _ = f.target;
      _.value && (s.onHideEntity(_.value), _.value = "");
    }}
                    >
                      <option value="">Select a device to hide…</option>
                      ${t.devices.devices.map(
      (f) => c`<option value=${f.entity_id}>${f.name} (${f.entity_id})</option>`
    )}
                    </select>
                  </div>
                ` : p}

            ${b === 0 ? c`<div class="sc-meta">No hidden devices.</div>` : c`
                  <div class="dp-grid">
                    ${t.devices.hidden_devices.map(
      (f) => c`
                        <button
                          type="button"
                          class="dp-chip"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(f.entity_id)}
                          title="Click to restore to Device Picker"
                        >
                          <span>${f.name}</span>
                          <span class="dp-chip-tag">Unhide</span>
                        </button>
                      `
    )}
                    ${g.map(
      (f) => c`
                        <button
                          type="button"
                          class="dp-chip offline"
                          ?disabled=${i}
                          @click=${() => s.onUnhideEntity(f)}
                          title="Click to remove from hidden list"
                        >
                          <span>${f}</span>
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
            <span>Fade-Out Rescue Lamps (${d.length})</span>
          </div>
          ${!i && d.length > 0 ? c`
                <button type="button" class="ss-btn danger sm" @click=${() => s.onClearRescue()}>
                  Clear All
                </button>
              ` : p}
        </div>
        ${d.length === 0 ? c`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>` : d.map(
    ([o, g]) => c`
                <div class="sc-drawer-row">
                  <div>
                    <strong>${o}</strong>
                    <span class="sc-meta">
                      · ${g.brightness_pct}%${is(g)}
                    </span>
                  </div>
                  ${i ? p : c`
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
      ${i ? p : c`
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

    ${i ? p : c`
          <div class="ed-actions">
            <span class="sc-meta">
              ${r ? "Unsaved settings changes" : "All settings saved"}
            </span>
            <div class="ed-actions-btns">
              ${r ? c`
                    <button
                      type="button"
                      class="ss-btn"
                      ?disabled=${a}
                      @click=${s.onResetSettings}
                    >
                      Reset
                    </button>
                  ` : p}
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
const as = Te`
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
function os(t, e, s, n) {
  const i = at(t.sun_times.date), a = i.find((m) => m.key === e), r = (a == null ? void 0 : a.iso) ?? t.sun_times.date, d = Ut(t.sun_times, t.sun_times_by_date, r), l = It(
    t.schedules,
    e,
    t.sun_times.date,
    t.conflicts,
    t.sun_times_by_date
  ), o = E(d.sunrise), g = E(d.sunset), b = o !== null ? o / 1440 * 100 : null, f = g !== null ? g / 1440 * 100 : null, _ = b ?? 29, u = f ?? 75, T = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, _ - 6).toFixed(1)}%, #fb923c ${_.toFixed(1)}%, #38bdf8 ${Math.min(u - 4, _ + 9).toFixed(1)}%, #38bdf8 ${Math.max(_ + 4, u - 9).toFixed(1)}%, #f97316 ${u.toFixed(1)}%, #312e81 ${Math.min(100, u + 6).toFixed(1)}%, #1e1b4b 100%);`, O = /* @__PURE__ */ new Date(), A = a != null && a.isToday ? (O.getHours() * 60 + O.getMinutes()) / 1440 * 100 : null;
  return c`
    <div class="tl-days">
      ${i.map(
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
      ${A !== null ? c`<span class="tl-legend-item"><i class="tl-dot now"></i>Now</span>` : p}
    </div>

    <div class="tl-board">
      <div class="tl-sky-ribbon" style=${T} aria-hidden="true"></div>
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${b !== null ? c`<div class="tl-marker sunrise" style="left:${b}%" title="Sunrise ${d.sunrise}"></div>` : p}
      ${f !== null ? c`<div class="tl-marker sunset" style="left:${f}%" title="Sunset ${d.sunset}"></div>` : p}
      ${A !== null ? c`<div class="tl-marker now" style="left:${A}%" title="Now"></div>` : p}

      ${l.length === 0 ? c`<div class="ss-empty">No enabled schedules on ${(a == null ? void 0 : a.label) ?? e}.</div>` : c`
            <div class="tl-lanes">
              ${l.map((m) => {
    const N = m.schedule.action === "off" ? "129, 140, 248" : ce(m.schedule.color_temp || 3e3), M = `left:${m.leftPct}%; width:${m.widthPct}%; background:rgba(${N}, 0.36); border-color:rgba(${N}, 0.85); box-shadow: 0 0 8px rgba(${N}, 0.22);`;
    return c`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${m.schedule.name}</strong>
                        ${m.oneOffLabel ? c` <span class="sc-pill">${m.oneOffLabel}</span>` : p}
                        ${m.isOneTimeOverride ? c` <span class="sc-pill">One-time</span>` : p}
                        ${m.isOvernightTail ? c` <span class="sc-meta">(overnight)</span>` : p}
                        ${m.hasConflict ? c` <span class="sc-pill amber">Conflict</span>` : p}
                      </span>
                      <span class="sc-meta">${m.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${m.hasConflict ? "conflict" : ""}"
                        style=${M}
                        title="${m.schedule.name}: ${m.timeRangeLabel} — tap to edit"
                        @click=${() => n(m.schedule)}
                      >
                        ${m.fadeInPct > 0 ? c`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, m.fadeInPct / Math.max(m.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${N}, 0.05), rgba(${N}, 0.55));"
                            ></span>` : p}
                        ${m.fadeOutPct > 0 ? c`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, m.fadeOutPct / Math.max(m.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${N}, 0.55), rgba(${N}, 0.05));"
                            ></span>` : p}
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
var rs = Object.defineProperty, ls = Object.getOwnPropertyDescriptor, P = (t, e, s, n) => {
  for (var i = n > 1 ? void 0 : n ? ls(e, s) : e, a = t.length - 1, r; a >= 0; a--)
    (r = t[a]) && (i = (n ? r(e, s, i) : r(i)) || i);
  return n && i && rs(e, s, i), i;
};
let D = class extends J {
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
            this._studio = a, r && (this._selectedDay = Ne(a.sun_times.date)), this._settingsDraft || (this._settingsDraft = structuredClone(a.settings));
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
    return this._tab === "settings" && this._settingsDraft && dt(this._settingsDraft, t.settings) ? {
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
      const s = Bt(t), n = await this._send({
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
            ` : p}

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
                        ` : p}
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
            ` : p}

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
                    ` : p}
              </div>
            ` : p}
      </div>
    `;
  }
  _renderToast() {
    if (!this._toast) return p;
    const t = this._toast;
    return c`
      <div class="ss-toast-wrap" role=${t.kind === "error" ? "alert" : "status"} aria-live="polite">
        <div class="ss-toast ${t.kind === "error" ? "error" : ""}">
          <ha-icon
            icon=${t.kind === "error" ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}
          ></ha-icon>
          <span>${t.text}</span>
          <div class="ss-toast-actions">
            ${t.actionLabel && t.onAction ? c`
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
                ` : p}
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
      return c`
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
      const t = this._skipModal, e = t.schedule, s = !!(e.has_off_time && e.action === "on"), n = e.resolved_start_time ?? e.time, i = e.resolved_off_time ?? e.off_time, a = s && i ? `${n} → ${i}` : n, r = (l) => {
        if (this._skipModal)
          if (this._skipModal.isMidCycle)
            this._skipModal = {
              ...this._skipModal,
              offTime: he(this._skipModal.offTime || i || "22:30", l),
              error: ""
            };
          else {
            const o = he(this._skipModal.startTime || n, l), g = s && this._skipModal.offTime ? he(this._skipModal.offTime, l) : this._skipModal.offTime;
            this._skipModal = {
              ...this._skipModal,
              startTime: o,
              offTime: g,
              error: ""
            };
          }
      }, d = (l) => {
        if (!this._skipModal || !l) return;
        let o = this._skipModal.offTime;
        if (s && o) {
          const g = E(this._skipModal.startTime), b = E(l);
          g !== null && b !== null && (o = he(o, b - g));
        }
        this._skipModal = {
          ...this._skipModal,
          startTime: l,
          offTime: o,
          error: ""
        };
      };
      return c`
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

            ${t.mode === "skip" ? c`
                  <p>${Kt(e)}</p>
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
                ` : c`
                  <div class="ss-nudge-row">
                    ${[
        [15, "+15m"],
        [30, "+30m"],
        [60, "+1h"],
        [120, "+2h"]
      ].map(
        ([l, o]) => c`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => r(l)}
                        >
                          ${o}
                        </button>
                      `
      )}
                  </div>

                  ${t.isMidCycle ? c`
                        <div class="ed-field">
                          <label for="ss-ov-off">One-Time Auto-Off Time</label>
                          <input
                            id="ss-ov-off"
                            class="ed-input"
                            type="time"
                            .value=${t.offTime}
                            @change=${(l) => {
        const o = l.target.value;
        o && this._skipModal && (this._skipModal = { ...this._skipModal, offTime: o, error: "" });
      }}
                          />
                        </div>
                      ` : c`
                        <div class="${s ? "ed-two-col" : ""}">
                          <div class="ed-field">
                            <label for="ss-ov-start">One-Time Start</label>
                            <input
                              id="ss-ov-start"
                              class="ed-input"
                              type="time"
                              .value=${t.startTime}
                              @change=${(l) => d(l.target.value)}
                            />
                          </div>
                          ${s ? c`
                                <div class="ed-field">
                                  <label for="ss-ov-off">One-Time Auto-Off</label>
                                  <input
                                    id="ss-ov-off"
                                    class="ed-input"
                                    type="time"
                                    .value=${t.offTime}
                                    @change=${(l) => {
        const o = l.target.value;
        o && this._skipModal && (this._skipModal = {
          ...this._skipModal,
          offTime: o,
          error: ""
        });
      }}
                                  />
                                </div>
                              ` : p}
                        </div>
                      `}

                  <div class="ss-modal-preview">
                    ${t.isMidCycle ? c`
                          Auto-Off moves once to <strong>${t.offTime}</strong>, then returns to
                          normal (<strong>${i}</strong>).
                        ` : c`
                          Runs once at
                          <strong>${s ? `${t.startTime} → ${t.offTime}` : t.startTime}</strong>,
                          then returns to normal (<strong>${a}</strong>).
                        `}
                  </div>

                  ${t.error ? c`
                        <div class="ed-validation-msg" role="alert">
                          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
                          <span>${t.error}</span>
                        </div>
                      ` : p}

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
            const o = {
              type: "schedule_studio/override_next",
              schedule_id: e.id
            };
            t.isMidCycle ? o.off_time = t.offTime : (o.start_time = t.startTime, s && (o.off_time = t.offTime)), await this.hass.connection.sendMessagePromise(o), this._skipModal = null, this._showToast("info", `Moved "${e.name}" once.`, {
              label: "Undo",
              onClick: () => void this._send({
                type: "schedule_studio/clear_override",
                schedule_id: e.id
              })
            });
          } catch (o) {
            this._skipModal && (this._skipModal = {
              ...this._skipModal,
              error: this._errText(o)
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
      return c`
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
      return c`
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
      return c`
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
    return p;
  }
  render() {
    const t = this._studio, e = !!this.config.hide_settings, s = [
      { id: "schedules", label: "Schedules", icon: "mdi:format-list-bulleted" },
      { id: "timeline", label: "Timeline", icon: "mdi:chart-timeline" },
      { id: "editor", label: "Editor", icon: "mdi:pencil-outline" },
      ...e ? [] : [{ id: "settings", label: "Settings", icon: "mdi:cog-outline" }]
    ], n = t && (this._draft ?? X(t.settings, t.sun_times.date)), i = t && this._editingSavedId ? t.schedules.find((a) => a.id === this._editingSavedId) ?? null : null;
    return c`
      <ha-card>
        <div class="ss-accent-bar" aria-hidden="true"></div>
        ${this.panelMode ? p : c`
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
      const r = s.findIndex((l) => l.id === this._tab);
      let d = -1;
      if (a.key === "ArrowRight" ? d = (r + 1) % s.length : a.key === "ArrowLeft" ? d = (r - 1 + s.length) % s.length : a.key === "Home" ? d = 0 : a.key === "End" && (d = s.length - 1), d >= 0) {
        a.preventDefault();
        const l = s[d];
        l.id !== this._tab && this._runAfterDirtyCheck(() => {
          l.id === "editor" && !this._draft && t && (this._draft = X(t.settings, t.sun_times.date), this._editingSavedId = null), l.id === "settings" && t && (this._settingsDraft = structuredClone(t.settings)), this._editorValidation = !1, this._tab = l.id, this._scrollToTop(), requestAnimationFrame(() => {
            var o;
            (o = this.renderRoot.querySelector(".ss-tab.active")) == null || o.focus();
          });
        });
      }
    }}
          >
            ${s.map(
      (a) => c`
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

        ${t ? this._renderHeaderBanners(t) : p}

        <div class="ss-body">
          ${t ? this._tab === "timeline" ? os(
      t,
      this._selectedDay,
      (a) => {
        this._selectedDay = a;
      },
      (a) => this._openEditSchedule(a)
    ) : this._tab === "editor" && n ? Yt(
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
                }).then((l) => {
                  l && this._showToast("info", `Restored "${r}".`);
                });
              }
            }));
          });
        }
      },
      { busy: this._busy, showValidation: this._editorValidation }
    ) : this._tab === "settings" && !e ? ns(
      t,
      this._settingsDraft ?? structuredClone(t.settings),
      {
        onPatchSettings: (a) => {
          const r = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = { ...r, ...a };
        },
        onPatchBucket: (a, r) => {
          const d = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...d,
            buckets: { ...d.buckets, [a]: r }
          };
        },
        onPatchPreset: (a, r) => {
          const d = this._settingsDraft ?? structuredClone(t.settings);
          this._settingsDraft = {
            ...d,
            presets: { ...d.presets, [a]: r }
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
          ), d = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: r }
          });
          d && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...d.settings.hidden_entities]
          });
        },
        onUnhideEntity: async (a) => {
          const r = t.settings.hidden_entities.filter((l) => l !== a), d = await this._send({
            type: "schedule_studio/update_settings",
            settings: { hidden_entities: r }
          });
          d && this._settingsDraft && (this._settingsDraft = {
            ...this._settingsDraft,
            hidden_entities: [...d.settings.hidden_entities]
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
    ) : es(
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
          const r = a ? t.deleted_schedules.find((d) => d.id === a) : void 0;
          this._purgeModal = {
            id: a,
            name: r == null ? void 0 : r.name,
            count: t.deleted_schedules.length
          };
        }
      }
    ) : c`<div class="ss-empty">Connecting to Schedule Studio…</div>`}
        </div>
      </ha-card>
      ${this._renderToast()}
      ${this._renderModals()}
    `;
  }
};
D.styles = as;
P([
  j({ attribute: !1 })
], D.prototype, "hass", 2);
P([
  j({ attribute: !1 })
], D.prototype, "config", 2);
P([
  j({ type: Boolean, reflect: !0 })
], D.prototype, "compact", 2);
P([
  j({ type: Boolean, reflect: !0, attribute: "panel-mode" })
], D.prototype, "panelMode", 2);
P([
  z()
], D.prototype, "_studio", 2);
P([
  z()
], D.prototype, "_tab", 2);
P([
  z()
], D.prototype, "_selectedDay", 2);
P([
  z()
], D.prototype, "_draft", 2);
P([
  z()
], D.prototype, "_editingSavedId", 2);
P([
  z()
], D.prototype, "_deviceSearch", 2);
P([
  z()
], D.prototype, "_settingsDraft", 2);
P([
  z()
], D.prototype, "_deletedOpen", 2);
P([
  z()
], D.prototype, "_logOpen", 2);
P([
  z()
], D.prototype, "_conflictsOpen", 2);
P([
  z()
], D.prototype, "_busy", 2);
P([
  z()
], D.prototype, "_editorValidation", 2);
P([
  z()
], D.prototype, "_toast", 2);
P([
  z()
], D.prototype, "_skipModal", 2);
P([
  z()
], D.prototype, "_previewModal", 2);
P([
  z()
], D.prototype, "_importModal", 2);
P([
  z()
], D.prototype, "_purgeModal", 2);
P([
  z()
], D.prototype, "_discardModal", 2);
D = P([
  Ae("schedule-studio-card")
], D);
let pe = class extends J {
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
P([
  j({ attribute: !1 })
], pe.prototype, "hass", 2);
P([
  j({ type: Boolean })
], pe.prototype, "narrow", 2);
pe = P([
  Ae("schedule-studio-panel")
], pe);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  D as ScheduleStudioCard,
  pe as ScheduleStudioPanel
};
