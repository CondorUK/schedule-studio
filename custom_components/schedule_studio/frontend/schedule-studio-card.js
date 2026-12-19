/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ge = globalThis, Ae = ge.ShadowRoot && (ge.ShadyCSS === void 0 || ge.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Oe = Symbol(), Ue = /* @__PURE__ */ new WeakMap();
let tt = class {
  constructor(t, s, a) {
    if (this._$cssResult$ = !0, a !== Oe) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (Ae && t === void 0) {
      const a = s !== void 0 && s.length === 1;
      a && (t = Ue.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), a && Ue.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const gt = (e) => new tt(typeof e == "string" ? e : e + "", void 0, Oe), Ce = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((a, i, n) => a + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + e[n + 1], e[0]);
  return new tt(s, e, Oe);
}, ft = (e, t) => {
  if (Ae) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const a = document.createElement("style"), i = ge.litNonce;
    i !== void 0 && a.setAttribute("nonce", i), a.textContent = s.cssText, e.appendChild(a);
  }
}, Ie = Ae ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const a of t.cssRules) s += a.cssText;
  return gt(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: bt, defineProperty: mt, getOwnPropertyDescriptor: vt, getOwnPropertyNames: _t, getOwnPropertySymbols: yt, getPrototypeOf: xt } = Object, W = globalThis, Be = W.trustedTypes, $t = Be ? Be.emptyScript : "", xe = W.reactiveElementPolyfillSupport, ae = (e, t) => e, fe = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? $t : null;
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
} }, Pe = (e, t) => !bt(e, t), He = { attribute: !0, type: String, converter: fe, reflect: !1, useDefault: !1, hasChanged: Pe };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), W.litPropertyMetadata ?? (W.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Q = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = He) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const a = Symbol(), i = this.getPropertyDescriptor(t, a, s);
      i !== void 0 && mt(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, s, a) {
    const { get: i, set: n } = vt(this.prototype, t) ?? { get() {
      return this[s];
    }, set(o) {
      this[s] = o;
    } };
    return { get: i, set(o) {
      const c = i == null ? void 0 : i.call(this);
      n == null || n.call(this, o), this.requestUpdate(t, c, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? He;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ae("elementProperties"))) return;
    const t = xt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ae("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ae("properties"))) {
      const s = this.properties, a = [..._t(s), ...yt(s)];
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
      for (const i of a) s.unshift(Ie(i));
    } else t !== void 0 && s.push(Ie(t));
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
    return ft(t, this.constructor.elementStyles), t;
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
      const o = (((n = a.converter) == null ? void 0 : n.toAttribute) !== void 0 ? a.converter : fe).toAttribute(s, a.type);
      this._$Em = t, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(t, s) {
    var n, o;
    const a = this.constructor, i = a._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const c = a.getPropertyOptions(i), r = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((n = c.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? c.converter : fe;
      this._$Em = i;
      const d = r.fromAttribute(s, c.type);
      this[i] = d ?? ((o = this._$Ej) == null ? void 0 : o.get(i)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, s, a, i = !1, n) {
    var o;
    if (t !== void 0) {
      const c = this.constructor;
      if (i === !1 && (n = this[t]), a ?? (a = c.getPropertyOptions(t)), !((a.hasChanged ?? Pe)(n, s) || a.useDefault && a.reflect && n === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(c._$Eu(t, a)))) return;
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
        const { wrapped: c } = o, r = this[n];
        c !== !0 || this._$AL.has(n) || r === void 0 || this.C(n, void 0, o, r);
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
Q.elementStyles = [], Q.shadowRootOptions = { mode: "open" }, Q[ae("elementProperties")] = /* @__PURE__ */ new Map(), Q[ae("finalized")] = /* @__PURE__ */ new Map(), xe == null || xe({ ReactiveElement: Q }), (W.reactiveElementVersions ?? (W.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ne = globalThis, Fe = (e) => e, be = ne.trustedTypes, Ke = be ? be.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, st = "$lit$", V = `lit$${Math.random().toFixed(9).slice(2)}$`, it = "?" + V, wt = `<${it}>`, X = document, oe = () => X.createComment(""), re = (e) => e === null || typeof e != "object" && typeof e != "function", De = Array.isArray, kt = (e) => De(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", $e = `[ 	
\f\r]`, ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ve = /-->/g, We = />/g, J = RegExp(`>|${$e}(?:([^\\s"'>=/]+)(${$e}*=${$e}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Je = /'/g, qe = /"/g, at = /^(?:script|style|textarea|title)$/i, St = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), l = St(1), ee = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Ye = /* @__PURE__ */ new WeakMap(), q = X.createTreeWalker(X, 129);
function nt(e, t) {
  if (!De(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ke !== void 0 ? Ke.createHTML(t) : t;
}
const Mt = (e, t) => {
  const s = e.length - 1, a = [];
  let i, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ie;
  for (let c = 0; c < s; c++) {
    const r = e[c];
    let d, b, _ = -1, S = 0;
    for (; S < r.length && (o.lastIndex = S, b = o.exec(r), b !== null); ) S = o.lastIndex, o === ie ? b[1] === "!--" ? o = Ve : b[1] !== void 0 ? o = We : b[2] !== void 0 ? (at.test(b[2]) && (i = RegExp("</" + b[2], "g")), o = J) : b[3] !== void 0 && (o = J) : o === J ? b[0] === ">" ? (o = i ?? ie, _ = -1) : b[1] === void 0 ? _ = -2 : (_ = o.lastIndex - b[2].length, d = b[1], o = b[3] === void 0 ? J : b[3] === '"' ? qe : Je) : o === qe || o === Je ? o = J : o === Ve || o === We ? o = ie : (o = J, i = void 0);
    const $ = o === J && e[c + 1].startsWith("/>") ? " " : "";
    n += o === ie ? r + wt : _ >= 0 ? (a.push(d), r.slice(0, _) + st + r.slice(_) + V + $) : r + V + (_ === -2 ? c : $);
  }
  return [nt(e, n + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), a];
};
class le {
  constructor({ strings: t, _$litType$: s }, a) {
    let i;
    this.parts = [];
    let n = 0, o = 0;
    const c = t.length - 1, r = this.parts, [d, b] = Mt(t, s);
    if (this.el = le.createElement(d, a), q.currentNode = this.el.content, s === 2 || s === 3) {
      const _ = this.el.content.firstChild;
      _.replaceWith(..._.childNodes);
    }
    for (; (i = q.nextNode()) !== null && r.length < c; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const _ of i.getAttributeNames()) if (_.endsWith(st)) {
          const S = b[o++], $ = i.getAttribute(_).split(V), h = /([.?@])?(.*)/.exec(S);
          r.push({ type: 1, index: n, name: h[2], strings: $, ctor: h[1] === "." ? At : h[1] === "?" ? Ot : h[1] === "@" ? Ct : ve }), i.removeAttribute(_);
        } else _.startsWith(V) && (r.push({ type: 6, index: n }), i.removeAttribute(_));
        if (at.test(i.tagName)) {
          const _ = i.textContent.split(V), S = _.length - 1;
          if (S > 0) {
            i.textContent = be ? be.emptyScript : "";
            for (let $ = 0; $ < S; $++) i.append(_[$], oe()), q.nextNode(), r.push({ type: 2, index: ++n });
            i.append(_[S], oe());
          }
        }
      } else if (i.nodeType === 8) if (i.data === it) r.push({ type: 2, index: n });
      else {
        let _ = -1;
        for (; (_ = i.data.indexOf(V, _ + 1)) !== -1; ) r.push({ type: 7, index: n }), _ += V.length - 1;
      }
      n++;
    }
  }
  static createElement(t, s) {
    const a = X.createElement("template");
    return a.innerHTML = t, a;
  }
}
function te(e, t, s = e, a) {
  var o, c;
  if (t === ee) return t;
  let i = a !== void 0 ? (o = s._$Co) == null ? void 0 : o[a] : s._$Cl;
  const n = re(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== n && ((c = i == null ? void 0 : i._$AO) == null || c.call(i, !1), n === void 0 ? i = void 0 : (i = new n(e), i._$AT(e, s, a)), a !== void 0 ? (s._$Co ?? (s._$Co = []))[a] = i : s._$Cl = i), i !== void 0 && (t = te(e, i._$AS(e, t.values), i, a)), t;
}
class Tt {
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
    const { el: { content: s }, parts: a } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? X).importNode(s, !0);
    q.currentNode = i;
    let n = q.nextNode(), o = 0, c = 0, r = a[0];
    for (; r !== void 0; ) {
      if (o === r.index) {
        let d;
        r.type === 2 ? d = new ue(n, n.nextSibling, this, t) : r.type === 1 ? d = new r.ctor(n, r.name, r.strings, this, t) : r.type === 6 && (d = new Pt(n, this, t)), this._$AV.push(d), r = a[++c];
      }
      o !== (r == null ? void 0 : r.index) && (n = q.nextNode(), o++);
    }
    return q.currentNode = X, i;
  }
  p(t) {
    let s = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(t, a, s), s += a.strings.length - 2) : a._$AI(t[s])), s++;
  }
}
class ue {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, s, a, i) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = a, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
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
    t = te(this, t, s), re(t) ? t === u || t == null || t === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : t !== this._$AH && t !== ee && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : kt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== u && re(this._$AH) ? this._$AA.nextSibling.data = t : this.T(X.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var n;
    const { values: s, _$litType$: a } = t, i = typeof a == "number" ? this._$AC(t) : (a.el === void 0 && (a.el = le.createElement(nt(a.h, a.h[0]), this.options)), a);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === i) this._$AH.p(s);
    else {
      const o = new Tt(i, this), c = o.u(this.options);
      o.p(s), this.T(c), this._$AH = o;
    }
  }
  _$AC(t) {
    let s = Ye.get(t.strings);
    return s === void 0 && Ye.set(t.strings, s = new le(t)), s;
  }
  k(t) {
    De(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let a, i = 0;
    for (const n of t) i === s.length ? s.push(a = new ue(this.O(oe()), this.O(oe()), this, this.options)) : a = s[i], a._$AI(n), i++;
    i < s.length && (this._$AR(a && a._$AB.nextSibling, i), s.length = i);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    var a;
    for ((a = this._$AP) == null ? void 0 : a.call(this, !1, !0, s); t !== this._$AB; ) {
      const i = Fe(t).nextSibling;
      Fe(t).remove(), t = i;
    }
  }
  setConnected(t) {
    var s;
    this._$AM === void 0 && (this._$Cv = t, (s = this._$AP) == null || s.call(this, t));
  }
}
class ve {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, a, i, n) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = t, this.name = s, this._$AM = i, this.options = n, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = u;
  }
  _$AI(t, s = this, a, i) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) t = te(this, t, s, 0), o = !re(t) || t !== this._$AH && t !== ee, o && (this._$AH = t);
    else {
      const c = t;
      let r, d;
      for (t = n[0], r = 0; r < n.length - 1; r++) d = te(this, c[a + r], s, r), d === ee && (d = this._$AH[r]), o || (o = !re(d) || d !== this._$AH[r]), d === u ? t = u : t !== u && (t += (d ?? "") + n[r + 1]), this._$AH[r] = d;
    }
    o && !i && this.j(t);
  }
  j(t) {
    t === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class At extends ve {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === u ? void 0 : t;
  }
}
class Ot extends ve {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== u);
  }
}
class Ct extends ve {
  constructor(t, s, a, i, n) {
    super(t, s, a, i, n), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = te(this, t, s, 0) ?? u) === ee) return;
    const a = this._$AH, i = t === u && a !== u || t.capture !== a.capture || t.once !== a.once || t.passive !== a.passive, n = t !== u && (a === u || i);
    i && this.element.removeEventListener(this.name, this, a), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Pt {
  constructor(t, s, a) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    te(this, t);
  }
}
const we = ne.litHtmlPolyfillSupport;
we == null || we(le, ue), (ne.litHtmlVersions ?? (ne.litHtmlVersions = [])).push("3.3.3");
const Dt = (e, t, s) => {
  const a = (s == null ? void 0 : s.renderBefore) ?? t;
  let i = a._$litPart$;
  if (i === void 0) {
    const n = (s == null ? void 0 : s.renderBefore) ?? null;
    a._$litPart$ = i = new ue(t.insertBefore(oe(), n), n, void 0, s ?? {});
  }
  return i._$AI(e), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Y = globalThis;
class G extends Q {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Dt(s, this.renderRoot, this.renderOptions);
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
    return ee;
  }
}
var et;
G._$litElement$ = !0, G.finalized = !0, (et = Y.litElementHydrateSupport) == null || et.call(Y, { LitElement: G });
const ke = Y.litElementPolyfillSupport;
ke == null || ke({ LitElement: G });
(Y.litElementVersions ?? (Y.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ee = (e) => (t, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Et = { attribute: !0, type: String, converter: fe, reflect: !1, hasChanged: Pe }, Rt = (e = Et, t, s) => {
  const { kind: a, metadata: i } = s;
  let n = globalThis.litPropertyMetadata.get(i);
  if (n === void 0 && globalThis.litPropertyMetadata.set(i, n = /* @__PURE__ */ new Map()), a === "setter" && ((e = Object.create(e)).wrapped = !0), n.set(s.name, e), a === "accessor") {
    const { name: o } = s;
    return { set(c) {
      const r = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(o, r, e, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(o, void 0, e, c), c;
    } };
  }
  if (a === "setter") {
    const { name: o } = s;
    return function(c) {
      const r = this[o];
      t.call(this, c), this.requestUpdate(o, r, e, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function K(e) {
  return (t, s) => typeof s == "object" ? Rt(e, t, s) : ((a, i, n) => {
    const o = i.hasOwnProperty(n);
    return i.constructor.createProperty(n, a), o ? Object.getOwnPropertyDescriptor(i, n) : void 0;
  })(e, t, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function z(e) {
  return K({ ...e, state: !0, attribute: !1 });
}
var Nt = Object.defineProperty, zt = Object.getOwnPropertyDescriptor, Re = (e, t, s, a) => {
  for (var i = a > 1 ? void 0 : a ? zt(t, s) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (i = (a ? o(t, s, i) : o(i)) || i);
  return a && i && Nt(t, s, i), i;
};
let de = class extends G {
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
de.styles = Ce`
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
Re([
  K({ attribute: !1 })
], de.prototype, "hass", 2);
Re([
  K({ attribute: !1 })
], de.prototype, "config", 2);
de = Re([
  Ee("schedule-studio-card-editor")
], de);
const Me = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" }
], Lt = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], jt = [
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
function E(e) {
  if (!e) return null;
  const t = e.trim();
  if (!/^\d{1,2}:\d{2}$/.test(t)) return null;
  const [s, a] = t.split(":"), i = Number(s), n = Number(a);
  return i < 0 || i > 23 || n < 0 || n > 59 ? null : i * 60 + n;
}
function F(e) {
  const t = Math.max(0, Math.min(1439, Math.round(e))), s = String(Math.floor(t / 60)).padStart(2, "0"), a = String(t % 60).padStart(2, "0");
  return `${s}:${a}`;
}
function ot(e) {
  return e.fade_type === "fast" || e.fade_duration <= 0 ? 0 : e.fade_duration;
}
function Ge(e) {
  return e <= 0 ? { fade_type: "fast", fade_duration: 0 } : { fade_type: "slow", fade_duration: e };
}
function me(e, t) {
  return e <= 0 ? t != null ? `Instant (${t}s)` : "Instant" : e < 1 ? `${Math.round(e * 60)}s` : `${e} min`;
}
function ce(e) {
  const t = Math.max(1500, Math.min(9e3, e));
  if (t <= 6500) {
    const n = (t - 1500) / 5e3, o = Math.round(255 - Math.max(0, n - 0.65) * 40), c = Math.round(120 + Math.min(1, n * 1.35) * 125), r = Math.round(35 + Math.pow(n, 1.35) * 220);
    return `${o}, ${c}, ${r}`;
  }
  const s = (t - 6500) / 2500, a = Math.round(241 - s * 70), i = Math.round(245 - s * 35);
  return `${a}, ${i}, 255`;
}
function rt(e, t) {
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
function Ut(e, t, s) {
  const a = new Map(s.map((n) => [n.entity_id, n])), i = [];
  for (const n of t) {
    const o = a.get(n);
    !o || !(o.has_kelvin_bounds ?? o.supports_color_temp) || (e < o.min_color_temp_kelvin || e > o.max_color_temp_kelvin) && i.push(o);
  }
  return i;
}
function It(e, t) {
  const s = E(t.morning) ?? 300, a = E(t.afternoon) ?? 720, i = E(t.evening) ?? 960, n = E(t.night) ?? 1260, o = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] }
  };
  for (const c of e) {
    const r = E(c.resolved_start_time ?? c.time) ?? 0;
    let d = "night";
    r >= s && r < a ? d = "morning" : r >= a && r < i ? d = "afternoon" : r >= i && r < n && (d = "evening"), o[d].items.push(c);
  }
  for (const c of Object.values(o))
    c.items.sort(
      (r, d) => (E(r.resolved_start_time ?? r.time) ?? 0) - (E(d.resolved_start_time ?? d.time) ?? 0)
    );
  return [o.morning, o.afternoon, o.evening, o.night].filter(
    (c) => c.items.length > 0
  );
}
function Ne(e) {
  const [t, s, a] = e.split("-").map(Number);
  return new Date(Date.UTC(t, (s || 1) - 1, a || 1));
}
function Bt(e) {
  const t = e.getUTCFullYear(), s = String(e.getUTCMonth() + 1).padStart(2, "0"), a = String(e.getUTCDate()).padStart(2, "0");
  return `${t}-${s}-${a}`;
}
function se(e) {
  if (!e || e.length < 10) return "";
  const t = Ne(e);
  return `${t.getUTCDate()} ${jt[t.getUTCMonth()]}`;
}
function ze(e, t) {
  const s = Ne(e);
  return s.setUTCDate(s.getUTCDate() + t), Bt(s);
}
function Le(e) {
  return Lt[Ne(e).getUTCDay()];
}
function lt(e) {
  const t = /* @__PURE__ */ new Map();
  for (let s = 0; s < 7; s += 1) {
    const a = ze(e, s);
    t.set(Le(a), { iso: a, isToday: s === 0 });
  }
  return Me.map((s) => {
    const a = t.get(s.key) ?? { iso: e, isToday: !1 };
    return {
      ...s,
      iso: a.iso,
      isToday: a.isToday,
      shortDate: se(a.iso)
    };
  });
}
function Ht(e, t, s) {
  const a = t == null ? void 0 : t[s];
  return a ? { sunrise: a.sunrise, sunset: a.sunset } : { sunrise: e.sunrise, sunset: e.sunset };
}
function Se(e, t, s, a, i, n, o, c, r, d = !0) {
  if (e === "time")
    return E(
      d ? c ?? t : t || c
    );
  if (!r)
    return E(c ?? t);
  const b = E(e === "sunrise" ? r.sunrise : r.sunset);
  if (b === null) return E(c ?? t);
  const _ = Math.max(-180, Math.min(180, Math.round(s || 0)));
  let S = Math.max(0, Math.min(1439, b + _));
  const $ = a ? E(i) : null, h = n ? E(o) : null;
  return $ !== null && h !== null && $ > h || ($ !== null && S < $ && (S = $), h !== null && S > h && (S = h)), S;
}
function Ft(e, t, s, a, i) {
  const o = lt(s).find((h) => h.key === t), c = (o == null ? void 0 : o.iso) ?? s, r = ze(c, -1), d = Le(r), b = i == null ? void 0 : i[c], _ = (i == null ? void 0 : i[r]) ?? b, S = /* @__PURE__ */ new Set();
  for (const h of a)
    h.days.includes(t) && (S.add(h.schedule_a_id), S.add(h.schedule_b_id));
  const $ = [];
  for (const h of e) {
    if (!h.enabled) continue;
    const R = c === s || !h.away_jitter_start_min, j = c === s || !h.away_jitter_off_min, P = Se(
      h.trigger_type,
      h.time,
      h.sun_offset,
      h.has_earliest,
      h.earliest_time,
      h.has_latest,
      h.latest_time,
      h.resolved_start_time,
      b,
      R
    );
    if (P === null) continue;
    const m = h.has_off_time && h.action === "on" ? Se(
      h.off_trigger_type,
      h.off_time,
      h.off_sun_offset,
      h.off_has_earliest,
      h.off_earliest_time,
      h.off_has_latest,
      h.off_latest_time,
      h.resolved_off_time,
      b,
      j
    ) : null, N = m !== null && m < P, I = m !== null ? Se(
      h.trigger_type,
      h.time,
      h.sun_offset,
      h.has_earliest,
      h.earliest_time,
      h.has_latest,
      h.latest_time,
      h.resolved_start_time,
      _,
      !h.away_jitter_start_min
    ) : null, p = m !== null && I !== null && m < I, f = h.fade_type === "slow" ? Math.max(0, h.fade_duration) : 0, T = h.is_one_off ? h.one_off_date === c : h.days.includes(t), U = p && (h.is_one_off ? h.one_off_date === r : h.days.includes(d)), y = h.is_one_off ? se(h.one_off_date) : "", L = S.has(h.id), w = h.is_one_off ? null : h.next_override ?? null, g = !!(w && w.mode === "cycle" && w.for_date === c), D = !!(w && (w.mode === "cycle" && w.for_date === r || w.mode === "off_only" && w.for_date === c)), M = !!(w && w.mode === "off_only" && w.for_date === c && m !== null);
    if (U && !D && m !== null && m > 0) {
      const v = m / 1440 * 100, k = f > 0 ? Math.min(v, f / 1440 * 100) : 0;
      $.push({
        key: `${h.id}_tail`,
        schedule: h,
        leftPct: 0,
        widthPct: v,
        fadeInPct: 0,
        fadeOutPct: k,
        isSpan: !0,
        isOvernightTail: !0,
        hasConflict: L,
        oneOffLabel: y,
        timeRangeLabel: `00:00 → ${F(m)}`
      });
    }
    if (T && !g) {
      const v = P / 1440 * 100;
      let k = m, A = N, x = !1;
      if (M && w) {
        const B = E(w.off_time);
        B !== null && (k = B, A = w.off_date !== c || B < P, x = !0);
      }
      if (k !== null) {
        const B = A ? 1440 : Math.max(P + 15, k), H = Math.max(1.2, (B - P) / 1440 * 100), _e = f > 0 ? Math.min(H, f / 1440 * 100) : 0, ye = !A && f > 0 ? Math.min(H, f / 1440 * 100) : 0;
        $.push({
          key: `${h.id}_head`,
          schedule: h,
          leftPct: v,
          widthPct: Math.min(100 - v, H),
          fadeInPct: _e,
          fadeOutPct: ye,
          isSpan: !0,
          isOvernightTail: !1,
          hasConflict: L,
          oneOffLabel: y,
          isOneTimeOverride: x,
          timeRangeLabel: `${F(P)} → ${F(k)}${A ? " (+1d)" : ""}`
        });
      } else {
        const B = Math.max(20, f), H = Math.min(100 - v, B / 1440 * 100);
        $.push({
          key: `${h.id}_pt`,
          schedule: h,
          leftPct: v,
          widthPct: H,
          fadeInPct: h.action === "on" && f > 0 ? H : 0,
          fadeOutPct: h.action === "off" && f > 0 ? H : 0,
          isSpan: !1,
          isOvernightTail: !1,
          hasConflict: L,
          oneOffLabel: y,
          timeRangeLabel: `${F(P)}${f > 0 ? ` (${me(f)} fade)` : ""}`
        });
      }
    }
    if (w) {
      const v = w.mode === "cycle" ? E(w.start_time) : null, k = w.off_time ? E(w.off_time) : null;
      if (w.mode === "cycle" && w.start_date === c && v !== null) {
        const A = v / 1440 * 100;
        if (k !== null && w.off_date) {
          const x = w.off_date !== w.start_date || k < v, B = x ? 1440 : Math.max(v + 15, k), H = Math.max(1.2, (B - v) / 1440 * 100), _e = f > 0 ? Math.min(H, f / 1440 * 100) : 0, ye = !x && f > 0 ? Math.min(H, f / 1440 * 100) : 0;
          $.push({
            key: `${h.id}_ov_head`,
            schedule: h,
            leftPct: A,
            widthPct: Math.min(100 - A, H),
            fadeInPct: _e,
            fadeOutPct: ye,
            isSpan: !0,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${F(v)} → ${F(k)}${x ? " (+1d)" : ""}`
          });
        } else {
          const x = Math.max(20, f), B = Math.min(100 - A, x / 1440 * 100);
          $.push({
            key: `${h.id}_ov_pt`,
            schedule: h,
            leftPct: A,
            widthPct: B,
            fadeInPct: h.action === "on" && f > 0 ? B : 0,
            fadeOutPct: h.action === "off" && f > 0 ? B : 0,
            isSpan: !1,
            isOvernightTail: !1,
            hasConflict: !1,
            oneOffLabel: "",
            isOneTimeOverride: !0,
            timeRangeLabel: `${F(v)}${f > 0 ? ` (${me(f)} fade)` : ""}`
          });
        }
      }
      if (k !== null && k > 0 && w.off_date === c && (w.mode === "cycle" && w.off_date !== w.start_date || w.mode === "off_only" && w.off_date !== w.for_date)) {
        const A = k / 1440 * 100, x = f > 0 ? Math.min(A, f / 1440 * 100) : 0;
        $.push({
          key: `${h.id}_ov_tail`,
          schedule: h,
          leftPct: 0,
          widthPct: A,
          fadeInPct: 0,
          fadeOutPct: x,
          isSpan: !0,
          isOvernightTail: !0,
          hasConflict: !1,
          oneOffLabel: "",
          isOneTimeOverride: !0,
          timeRangeLabel: `00:00 → ${F(k)}`
        });
      }
    }
  }
  return $.sort((h, R) => h.leftPct - R.leftPct || h.schedule.name.localeCompare(R.schedule.name)), $;
}
function Z(e, t) {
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
const Kt = [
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
function dt(e, t) {
  if (!t) return !0;
  for (const s of Kt)
    if (JSON.stringify(e[s]) !== JSON.stringify(t[s]))
      return !0;
  return !1;
}
function je(e, t) {
  const s = new Set(e.exclude_entities ?? []), a = new Set(e.floors ?? []), i = new Set(e.areas ?? []), n = [], o = /* @__PURE__ */ new Set();
  for (const c of e.entities ?? [])
    c && !s.has(c) && !o.has(c) && (o.add(c), n.push(c));
  if (a.size > 0 || i.size > 0)
    for (const c of t)
      s.has(c.entity_id) || o.has(c.entity_id) || (c.floor_id && a.has(c.floor_id) || c.area_id && i.has(c.area_id)) && (o.add(c.entity_id), n.push(c.entity_id));
  return n;
}
function ct(e, t) {
  const s = (e.resolved_entities ?? je(e, t)).length, a = `${s} device${s === 1 ? "" : "s"}`, i = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const r of t)
    r.floor_id && r.floor_name && i.set(r.floor_id, r.floor_name), r.area_id && r.area_name && n.set(r.area_id, r.area_name);
  const o = [
    ...(e.floors ?? []).map((r) => i.get(r) ?? r),
    ...(e.areas ?? []).map((r) => n.get(r) ?? r)
  ];
  return o.length === 0 ? a : `${o.length <= 2 ? o.join(", ") : `${o.slice(0, 2).join(", ")} +${o.length - 2}`} · ${a}`;
}
function pt(e) {
  var a, i;
  const t = [];
  return e.name.trim() || t.push({ field: "name", message: "Enter a schedule name" }), !e.is_one_off && e.days.length === 0 && t.push({ field: "days", message: "Pick at least 1 day" }), e.entities.length > 0 || (((a = e.floors) == null ? void 0 : a.length) ?? 0) > 0 || (((i = e.areas) == null ? void 0 : i.length) ?? 0) > 0 || t.push({ field: "entities", message: "Select at least 1 device, room, or floor" }), t;
}
const Vt = [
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
function ut() {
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
function ht(e, t, s) {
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
function Te(e, t) {
  for (const s of Vt)
    if (JSON.stringify(e[s] ?? null) !== JSON.stringify(t[s] ?? null))
      return !0;
  return !1;
}
function Wt(e) {
  const {
    skip_date: t,
    skip_mode: s,
    next_override: a,
    resolved_start_time: i,
    resolved_off_time: n,
    resolved_entities: o,
    away_jitter_start_min: c,
    away_jitter_off_min: r,
    clamp_warning: d,
    next_run: b,
    next_run_leg: _,
    skip_active: S,
    override_active: $,
    ...h
  } = e;
  return {
    ...h,
    floors: e.floors ?? [],
    areas: e.areas ?? [],
    exclude_entities: e.exclude_entities ?? [],
    name: e.name.trim() || "Untitled Schedule"
  };
}
function he(e, t) {
  const s = E(e);
  if (s === null) return e;
  const a = ((s + t) % 1440 + 1440) % 1440;
  return F(a);
}
function Jt(e, t) {
  const s = e.next_override;
  if (!s) return "";
  const a = (n) => n ? t && n === t ? "Today" : t && n === ze(t, 1) ? "Tomorrow" : se(n) : "";
  return s.mode === "off_only" ? `Off at ${s.off_time} · ${a(s.off_date)}` : `Moved ${s.off_time ? `${s.start_time} → ${s.off_time}` : s.start_time} · ${a(s.start_date)}`;
}
function qt(e) {
  const t = e.resolved_start_time ?? e.time, s = e.resolved_off_time ?? e.off_time;
  return e.next_run_leg === "off" ? `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${s ? ` (${s})` : ""}.` : e.has_off_time && e.action === "on" && s ? `Skipping will suppress the next Start (${t}) and its paired Auto-Off (${s}).` : `Skipping will suppress the next scheduled run at ${t}.`;
}
function Yt(e) {
  return e.domain === "switch" ? "Plug" : e.supports_color_temp ? "CT" : e.supports_color ? "Color" : e.is_dimmable ? "Dim" : "On/Off";
}
function Xe(e, t) {
  return t ? e.name.toLowerCase().includes(t) || e.entity_id.toLowerCase().includes(t) || (e.area_name ?? "").toLowerCase().includes(t) || (e.floor_name ?? "").toLowerCase().includes(t) : !0;
}
function Ze(e, t, s) {
  return !!(e.floor_id && t.has(e.floor_id) || e.area_id && s.has(e.area_id));
}
function Gt(e, t, s) {
  const a = !e.available, i = e.available && e.state === "on", n = e.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline", o = e.has_kelvin_bounds ? `${e.entity_id} · ${e.min_color_temp_kelvin}–${e.max_color_temp_kelvin} K` : e.entity_id, c = t.inherited ? t.excluded ? `${o} — Excluded from dynamic room/floor (tap to re-include)` : `${o} — Auto-included by room/floor (tap to exclude)` : o;
  return l`
    <button
      type="button"
      class="dp-chip ${t.selected ? "selected" : ""} ${t.excluded ? "excluded" : ""} ${a ? "offline" : ""}"
      ?disabled=${t.readonly}
      @click=${() => s(e)}
      title=${c}
    >
      <span
        class="dp-state-dot ${a ? "offline" : i ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${n} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${e.name}</span>
      ${t.excluded ? l`<span class="dp-chip-tag excluded">Excluded</span>` : a ? l`<span class="dp-chip-tag offline">${t.selected ? "Included · Offline" : "Offline · Tap to add"}</span>` : l`
              <span class="dp-chip-tag">${Yt(e)}</span>
              ${t.inherited ? l`<span class="dp-chip-tag auto">Auto</span>` : u}
            `}
    </button>
  `;
}
function Xt(e, t, s, a, i, n = !1) {
  const o = s.trim().toLowerCase(), c = [...t.entities], r = [...t.floors], d = [...t.areas], b = [...t.exclude_entities], _ = new Set(c), S = new Set(r), $ = new Set(d), h = new Set(b), R = e.devices.devices, j = new Set(R.map((g) => g.entity_id)), P = c.filter((g) => !j.has(g)), m = je(
    {
      entities: c,
      floors: r,
      areas: d,
      exclude_entities: b
    },
    R
  ).length, N = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map();
  for (const g of R)
    g.floor_id && g.floor_name && N.set(g.floor_id, g.floor_name), g.area_id && g.area_name && I.set(g.area_id, g.area_name);
  const p = (g, D, M) => {
    const v = new Set(g), k = new Set(D), A = new Set(
      R.filter((x) => x.floor_id && v.has(x.floor_id) || x.area_id && k.has(x.area_id)).map((x) => x.entity_id)
    );
    return M.filter((x) => A.has(x));
  }, f = (g) => {
    const D = S.has(g), M = D ? r.filter((x) => x !== g) : [...r, g], v = new Set(
      R.filter((x) => x.floor_id === g).map((x) => x.entity_id)
    ), k = D ? c : c.filter((x) => !v.has(x)), A = D ? p(M, d, b) : b.filter((x) => !v.has(x));
    i.onPatchTargets({
      entities: k,
      floors: M,
      areas: d,
      exclude_entities: A
    });
  }, T = (g) => {
    const D = $.has(g), M = D ? d.filter((x) => x !== g) : [...d, g], v = new Set(
      R.filter((x) => x.area_id === g).map((x) => x.entity_id)
    ), k = D ? c : c.filter((x) => !v.has(x)), A = D ? p(r, M, b) : b.filter((x) => !v.has(x));
    i.onPatchTargets({
      entities: k,
      floors: r,
      areas: M,
      exclude_entities: A
    });
  }, U = (g) => {
    const D = g.map((k) => k.entity_id), v = D.length > 0 && D.every((k) => _.has(k)) ? c.filter((k) => !D.includes(k)) : [...c, ...D.filter((k) => !_.has(k))];
    i.onPatchTargets({
      entities: v,
      floors: r,
      areas: d,
      exclude_entities: b.filter((k) => !D.includes(k))
    });
  }, y = (g) => {
    if (Ze(g, S, $)) {
      const v = h.has(g.entity_id) ? b.filter((k) => k !== g.entity_id) : [...b, g.entity_id];
      i.onPatchTargets({
        entities: c.filter((k) => k !== g.entity_id),
        floors: r,
        areas: d,
        exclude_entities: v
      });
      return;
    }
    const M = _.has(g.entity_id) ? c.filter((v) => v !== g.entity_id) : [...c, g.entity_id];
    i.onPatchTargets({
      entities: M,
      floors: r,
      areas: d,
      exclude_entities: b.filter((v) => v !== g.entity_id)
    });
  }, L = c.length > 0 || r.length > 0 || d.length > 0, w = (g, D) => {
    const M = g.devices.filter((A) => Xe(A, o));
    if (M.length === 0) return u;
    const v = !!(g.id && $.has(g.id)), k = g.id === null && M.every((A) => _.has(A.entity_id));
    return l`
      <div class="dp-area">
        <div class="dp-area-hdr">
          <span>${g.name}</span>
          ${a ? u : g.id !== null ? D && !v ? l`<span class="dp-chip-tag auto">Via Floor</span>` : l`
                    <button
                      type="button"
                      class="ss-btn ${v ? "tonal" : ""} sm"
                      title="Dynamically include all lights & plugs in ${g.name} (new devices auto-join)"
                      @click=${() => T(g.id)}
                    >
                      <ha-icon icon=${v ? "mdi:check-circle-outline" : "mdi:auto-fix"}></ha-icon>
                      <span>Entire Room</span>
                    </button>
                  ` : M.length > 1 ? l`
                    <button
                      type="button"
                      class="ss-btn sm"
                      @click=${() => U(M)}
                    >
                      ${k ? "Clear" : "All"}
                    </button>
                  ` : u}
        </div>
        <div class="dp-grid">
          ${M.map((A) => {
      const x = Ze(A, S, $), B = x && h.has(A.entity_id), H = x && !B || !x && _.has(A.entity_id);
      return Gt(
        A,
        { selected: H, inherited: x, excluded: B, readonly: a },
        y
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
          <span>Devices (${m})</span>
        </div>
        ${!a && L ? l`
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
                    @click=${() => f(g)}
                  >
                    <ha-icon icon="mdi:floor-plan"></ha-icon>
                    <span>${N.get(g) ?? g}</span>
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
                    @click=${() => T(g)}
                  >
                    <ha-icon icon="mdi:home-outline"></ha-icon>
                    <span>${I.get(g) ?? g}</span>
                    ${a ? u : l`<span aria-hidden="true">×</span>`}
                  </button>
                `
  )}
              ${b.length > 0 ? l`
                    <span class="dp-chip-tag excluded">
                      ${b.length} excluded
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

      ${P.length > 0 ? l`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${P.map(
    (g) => l`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${a}
                      @click=${() => i.onPatchTargets({
      entities: c.filter((D) => D !== g),
      floors: r,
      areas: d,
      exclude_entities: b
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

      ${R.length === 0 ? l`<div class="ss-empty">No lights or smart plugs discovered.</div>` : e.devices.grouping === "floor" ? e.devices.groups.map((g) => {
    if (g.areas.flatMap((v) => v.devices).filter((v) => Xe(v, o)).length === 0) return u;
    const M = !!(g.id && S.has(g.id));
    return l`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${g.name}</span>
                    ${!a && g.id !== null ? l`
                          <button
                            type="button"
                            class="ss-btn ${M ? "tonal" : ""} sm"
                            title="Dynamically include all lights & plugs on ${g.name} (new devices auto-join)"
                            @click=${() => f(g.id)}
                          >
                            <ha-icon icon=${M ? "mdi:check-circle-outline" : "mdi:floor-plan"}></ha-icon>
                            <span>Entire Floor</span>
                          </button>
                        ` : u}
                  </div>
                  ${g.areas.map((v) => w(v, M))}
                </div>
              `;
  }) : e.devices.groups.map((g) => w(g, !1))}
    </div>
  `;
}
const Zt = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
];
function Qt(e, t) {
  const s = e.is_one_off ? e.one_off_date ? `One-Off (${se(e.one_off_date)})` : "One-Off" : e.days.length === 7 ? "Every day" : e.days.length === 5 && !e.days.includes("sat") && !e.days.includes("sun") ? "Weekdays" : e.days.length === 2 && e.days.includes("sat") && e.days.includes("sun") ? "Weekends" : e.days.length === 0 ? "No days selected" : `${e.days.length} days/wk`, a = (c, r, d) => c === "time" ? r || "--:--" : `${c === "sunrise" ? "Sunrise" : "Sunset"}${d === 0 ? "" : d > 0 ? `+${d}m` : `${d}m`}`, i = a(e.trigger_type, e.time, e.sun_offset), n = e.action === "on" && e.has_off_time ? `${i} → ${a(e.off_trigger_type, e.off_time, e.off_sun_offset)}` : i, o = ct(e, t.devices.devices);
  return `${s} · ${n} · ${o}`;
}
function Qe(e, t) {
  const s = e.prefix === "off", a = e.allowSun || e.triggerType !== "time", i = (r, d, b) => t({ [s ? d : r]: b }), n = e.hasEarliest ? E(e.earliestTime) : null, o = e.hasLatest ? E(e.latestTime) : null, c = n !== null && o !== null && n > o;
  return l`
    ${a ? l`
          <div class="ss-seg equal">
            ${[
    ["time", "Fixed Time", "mdi:clock-outline"],
    ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
    ["sunset", "Sunset", "mdi:weather-sunset-down"]
  ].map(
    ([r, d, b]) => l`
                <button
                  type="button"
                  class="ss-seg-btn ${e.triggerType === r ? "active amber" : ""}"
                  ?disabled=${e.readonly}
                  @click=${() => i("trigger_type", "off_trigger_type", r)}
                >
                  <ha-icon icon=${b}></ha-icon>
                  <span>${d}</span>
                </button>
              `
  )}
          </div>
        ` : u}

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
    const d = r.target.checked;
    e.prefix === "start" ? t({
      has_earliest: d,
      ...d ? { earliest_time: e.earliestTime || "16:00" } : {}
    }) : t({
      off_has_earliest: d,
      ...d ? { off_earliest_time: e.earliestTime || "16:00" } : {}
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
                  ` : u}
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
    const d = r.target.checked;
    e.prefix === "start" ? t({
      has_latest: d,
      ...d ? { latest_time: e.latestTime || "20:30" } : {}
    }) : t({
      off_has_latest: d,
      ...d ? { off_latest_time: e.latestTime || "20:30" } : {}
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
function es(e, t, s, a, i, n = {}) {
  const o = !e.permissions.can_edit, c = !!n.busy, r = !!n.showValidation, d = dt(t, s), b = !!(s && t.id), _ = pt(t), S = new Set(r ? _.map((p) => p.field) : []), $ = je(t, e.devices.devices), h = new Set($), R = e.devices.devices.filter((p) => h.has(p.entity_id)), j = R.length > 0 && R.every((p) => p.domain === "switch" || !p.is_dimmable), P = t.action === "off" ? "129, 140, 248" : ce(t.color_temp || 3e3), m = ot(t), N = me(m, e.settings.default_transition), I = (p) => {
    const f = Me.map((T) => T.key).filter(
      (T) => T === p ? !t.days.includes(p) : t.days.includes(T)
    );
    i.onPatchDraft({ days: f });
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
              class="ed-input ${S.has("name") ? "invalid" : ""}"
              type="text"
              placeholder="e.g. Evening On — Living Room"
              .value=${t.name}
              ?disabled=${o}
              aria-invalid=${S.has("name")}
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

          ${b && !o ? l`
                <div class="ss-chip-row ed-divider">
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    ?disabled=${d || c}
                    title=${d ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => i.onPreview(t.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${t.has_off_time && t.action === "on" ? l`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${d || c}
                          title=${d ? "Save changes to preview" : "Run Auto-Off leg now"}
                          @click=${() => i.onPreview(t.id, "off")}
                        >
                          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                          <span>Preview Off</span>
                        </button>
                      ` : u}
                  <button
                    type="button"
                    class="ss-btn ghost sm"
                    ?disabled=${c}
                    @click=${() => i.onDuplicate(t.id)}
                  >
                    <ha-icon icon="mdi:content-copy"></ha-icon>
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    class="ss-btn danger sm"
                    style="margin-left:auto;"
                    ?disabled=${c}
                    @click=${() => i.onDelete(t.id)}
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
                    ${S.has("days") ? l`<span style="color:rgb(var(--ss-red-rgb));font-weight:600;"> · Pick at least 1</span>` : u}
                  </label>
                  <div class="ed-days">
                    ${Me.map(
    (p) => l`
                        <button
                          type="button"
                          class="ed-day-pill ${t.days.includes(p.key) ? "active" : ""}"
                          ?disabled=${o}
                          aria-label=${p.label}
                          @click=${() => I(p.key)}
                        >
                          ${p.short}
                        </button>
                      `
  )}
                  </div>
                </div>
              `}

          ${Qe(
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
                          ${Qe(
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

          ${j ? l`
                <div class="ed-onoff-note">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <span>
                    Selected devices are on/off only — fade, brightness, and colour temperature won't apply.
                  </span>
                </div>
              ` : u}

          ${(() => {
    const p = m <= 0 ? 0 : Math.max(1, Math.round(m)), f = Math.min(100, Math.max(0, p / 60 * 100));
    return l`
              <div class="ed-field ${j ? "ed-dimmed" : ""}">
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
      ([T, U]) => l`
                      <button
                        type="button"
                        class="ss-seg-btn ${m === T ? T === 0 ? "active" : "active amber" : ""}"
                        ?disabled=${o}
                        @click=${() => i.onPatchDraft(Ge(T))}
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
                  .value=${String(p)}
                  style="background:linear-gradient(90deg, rgb(var(--ss-primary-rgb)) ${f}%, var(--ss-track) ${f}%);"
                  ?disabled=${o}
                  @input=${(T) => i.onPatchDraft(Ge(Number(T.target.value)))}
                />
              </div>
            `;
  })()}

          ${t.action === "on" ? l`
                <div class="ed-field ${j ? "ed-dimmed" : ""}">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong class="ss-tabular">${t.brightness}%</strong>
                  </div>
                  <div
                    class="ss-glow-slider ${o ? "disabled" : ""}"
                    style="--glow-rgb: ${P};"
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
    const p = rt(
      e.settings,
      e.devices.kelvin_range
    ), f = Math.min(p.min, t.color_temp), T = Math.max(p.max, t.color_temp), U = Ut(
      t.color_temp,
      $,
      e.devices.devices
    );
    return l`
                    <div class="ed-field ${j ? "ed-dimmed" : ""}">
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
                            style="background:rgb(${P});box-shadow:0 0 8px rgba(${P}, 0.6);"
                          ></span
                          >${t.color_temp} K
                        </strong>
                      </div>
                      <div class="ss-seg equal">
                        ${Zt.map((y) => {
      const L = e.settings.presets[y.key], w = t.color_preset === y.key && t.color_temp === L;
      return l`
                            <button
                              type="button"
                              class="ss-seg-btn ${w ? "active amber" : ""}"
                              ?disabled=${o}
                              @click=${() => i.onPatchDraft({ color_preset: y.key, color_temp: L })}
                            >
                              <span>${y.label}</span>
                            </button>
                          `;
    })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(f)}
                        max=${String(T)}
                        step="50"
                        .value=${String(t.color_temp)}
                        ?disabled=${o}
                        @input=${(y) => i.onPatchDraft({
      color_preset: "custom",
      color_temp: Number(y.target.value)
    })}
                      />
                      ${U.length > 0 ? l`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${U.map(
      (y) => `${y.name} (${y.min_color_temp_kelvin}–${y.max_color_temp_kelvin} K)`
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
                    .checked=${t.include_already_on}
                    ?disabled=${o}
                    @change=${(p) => i.onPatchDraft({ include_already_on: p.target.checked })}
                  />
                </label>
              ` : u}
        </div>
      </div>

      <!-- Right Column: Live Lighting Preview + Floor/Area Device Picker -->
      <div class="ed-col">
        <div class="ed-preview-card" style="--glow-rgb: ${P};">
          <div
            class="ed-preview-orb ${t.action === "off" ? "off" : ""}"
            style=${t.action === "on" ? `opacity:${(0.28 + t.brightness / 100 * 0.72).toFixed(2)}; box-shadow:0 0 ${Math.round(t.brightness * 0.34)}px rgba(${P}, ${(0.25 + t.brightness / 100 * 0.5).toFixed(2)});` : ""}
          >
            <ha-icon
              icon=${t.action === "off" ? "mdi:lightbulb-off-outline" : "mdi:lightbulb-on"}
            ></ha-icon>
          </div>
          <div class="ed-preview-body">
            <div class="ed-preview-kicker">Live Schedule Preview</div>
            <div class="ed-preview-spec">
              ${t.action === "off" ? j ? "Turn Off · On/Off only" : `Turn Off · ${N}` : j ? "Turn On · On/Off only" : `${t.brightness}% · ${t.color_temp} K · ${N}`}
            </div>
            <div class="ed-preview-sub">${Qt(t, e)}</div>
          </div>
        </div>

        ${Xt(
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
    S.has("entities")
  )}
      </div>
    </div>

    <div class="ed-actions">
      ${r && _.length > 0 ? l`
            <span class="ed-validation-msg" role="alert">
              <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
              <span>${_.map((p) => p.message).join(" · ")}</span>
            </span>
          ` : l`
            <span class="sc-meta">
              ${d ? "Unsaved changes" : b ? t.name || "Editing schedule" : "New schedule"}
            </span>
          `}
      <div class="ed-actions-btns">
        <button type="button" class="ss-btn" ?disabled=${c} @click=${i.onCancel}>Cancel</button>
        ${o ? u : l`
              <button type="button" class="ss-btn primary" ?disabled=${c} @click=${i.onSave}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>
                  ${c ? "Saving…" : b ? "Save Changes" : "Create Schedule"}
                </span>
              </button>
            `}
      </div>
    </div>
  `;
}
function ts(e) {
  const t = e.resolved_start_time ?? e.time;
  let s = t;
  if (e.trigger_type === "sunrise" || e.trigger_type === "sunset") {
    const a = e.trigger_type === "sunrise" ? "Sunrise" : "Sunset", i = e.sun_offset === 0 ? "" : e.sun_offset > 0 ? `+${e.sun_offset}m` : `${e.sun_offset}m`;
    s = `${a}${i} (${t})`;
  }
  return e.has_off_time && e.action === "on" && e.resolved_off_time ? `${s} → ${e.resolved_off_time}` : s;
}
function ss(e) {
  return e.is_one_off ? e.one_off_date ? `One-Off · ${se(e.one_off_date)}` : "One-Off" : e.days.length === 7 ? "Every day" : e.days.length === 5 && !e.days.includes("sat") && !e.days.includes("sun") ? "Weekdays" : e.days.length === 2 && e.days.includes("sat") && e.days.includes("sun") ? "Weekends" : e.days.length === 0 ? "No days" : e.days.map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join(" ");
}
function is(e, t, s) {
  var c;
  const a = It(e.schedules, e.settings.buckets), i = e.schedules.filter((r) => r.enabled).length, n = new Set(
    e.active_fades.map((r) => r.schedule_id).filter((r) => !!r)
  ), o = ((c = e.next_run) == null ? void 0 : c.schedule_id) ?? null;
  return l`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${i} active · ${e.schedules.length} total
        ${e.next_run ? l` · Next: <strong>${e.next_run.schedule_name}</strong>` : u}
      </div>
      ${e.permissions.can_edit ? l`
            <button class="ss-btn primary" @click=${s.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          ` : u}
    </div>

    ${a.length === 0 ? l`
          <div class="ss-empty">
            No schedules yet.
            ${e.permissions.can_edit ? l`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.` : u}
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
      var N;
      const b = d.action === "off" ? "129, 140, 248" : ce(d.color_temp || 3e3), _ = d.enabled ? `--row-rgb: ${b};` : "", S = d.action === "off" ? "mdi:lightbulb-off-outline" : d.fade_type === "slow" ? "mdi:brightness-6" : "mdi:lightbulb-on-outline", $ = d.enabled && !d.is_one_off, h = d.enabled && n.has(d.id), R = d.enabled && o === d.id, j = ot(d), P = j <= 0 ? "Instant" : `${me(j, e.settings.default_transition)} fade`, m = d.action === "off" ? "Turn Off" : `${d.brightness}% · ${d.color_temp}K`;
      return l`
                    <div class="sc-row ${d.enabled ? "enabled" : "disabled"}" style=${_}>
                      <button class="sc-row-body" @click=${() => s.onEditSchedule(d)}>
                        <span class="sc-icon-badge" aria-hidden="true">
                          <ha-icon icon=${S}></ha-icon>
                        </span>

                        <div class="sc-row-text">
                          <div class="sc-row-title-line">
                            <span class="sc-row-name">${d.name}</span>
                            ${h ? l`<span class="sc-pill"><span class="sc-live-dot"></span>Fading</span>` : R ? l`<span class="sc-pill green">Next up</span>` : u}
                          </div>
                          <div class="sc-row-sub">
                            <span class="sc-row-time">${ts(d)}</span>
                            <span>· ${ss(d)}</span>
                            <span>· ${ct(d, e.devices.devices)}</span>
                            ${d.skip_active ? l`<span class="sc-pill amber">Skipped ${se(d.skip_date)}</span>` : u}
                            ${d.override_active && d.next_override ? l`<span class="sc-pill">${Jt(d, e.sun_times.date)}</span>` : u}
                            ${!d.skip_active && !d.override_active && ((N = e.settings.away_mode) != null && N.enabled) && d.away_jitter_start_min ? l`<span class="sc-pill indigo">
                                  Away ${d.away_jitter_start_min > 0 ? `+${d.away_jitter_start_min}` : d.away_jitter_start_min}m
                                </span>` : u}
                            ${d.clamp_warning ? l`<span class="sc-pill amber">Clamp warning</span>` : u}
                          </div>
                        </div>

                        <div class="sc-specs" aria-hidden="true">
                          <span class="sc-spec-pill">${m}</span>
                          <span class="sc-spec-pill muted">${P}</span>
                        </div>
                      </button>

                      <div class="sc-row-controls">
                        ${$ ? l`
                              <button
                                class="sc-skip-btn ${d.skip_active ? "active" : d.override_active ? "override-active" : ""}"
                                title=${d.skip_active ? "Clear skip" : d.override_active ? "Revert one-time move" : "Skip or move next run"}
                                aria-label=${d.skip_active ? `Clear skip for ${d.name}` : d.override_active ? `Revert one-time override for ${d.name}` : `Skip or move next run of ${d.name}`}
                                @click=${(I) => {
        I.stopPropagation(), d.skip_active ? s.onClearSkip(d) : d.override_active ? s.onClearOverride(d) : s.onRequestSkip(d);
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
                          @click=${(I) => I.stopPropagation()}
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
                        ` : u}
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
                                ` : u}
                            ${e.permissions.can_admin_actions ? l`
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
  `;
}
const as = [
  { key: "morning", label: "Morning" },
  { key: "afternoon", label: "Afternoon" },
  { key: "evening", label: "Evening" },
  { key: "night", label: "Bedtime" }
], ns = [
  { val: 0, label: "0s Immediate" },
  { val: 1, label: "1s Soft" },
  { val: 2, label: "2s Gentle" }
], os = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" }
], rs = [15, 30, 45, 60], ls = [
  { key: "short", label: "15–30m" },
  { key: "normal", label: "20–45m" },
  { key: "long", label: "30–60m" }
];
function ds(e) {
  return e.color_temp_kelvin ? ` · ${e.color_temp_kelvin} K` : e.white ? " · White" : e.rgbww_color || e.rgbw_color || e.rgb_color || e.xy_color || e.hs_color ? " · Color" : "";
}
function cs(e) {
  const t = new Date(e);
  if (Number.isNaN(t.getTime())) return e.slice(0, 16);
  const s = String(t.getHours()).padStart(2, "0"), a = String(t.getMinutes()).padStart(2, "0");
  return `${t.getDate()} ${t.toLocaleString("en-GB", { month: "short" })} ${s}:${a}`;
}
function ps(e, t, s, a = {}) {
  var I;
  const i = !e.permissions.can_admin_actions, n = !!a.busy, o = Te(t, e.settings), c = Object.entries(e.rescue_lamps), r = t.away_mode ?? ut(), d = !!((I = e.settings.away_mode) != null && I.enabled), b = d || !!a.awayConfigOpen, _ = ht(r, 0, e.sun_times.sunset), S = new Set(e.away_sim_active_entities ?? []), $ = new Set(r.excluded_schedule_ids), h = new Set(r.activity_entities), R = new Set(e.devices.devices.map((p) => p.entity_id)), j = r.activity_entities.filter((p) => !R.has(p)), P = (p) => {
    const f = $.has(p) ? r.excluded_schedule_ids.filter((T) => T !== p) : [...r.excluded_schedule_ids, p];
    s.onPatchAwayMode({ excluded_schedule_ids: f });
  }, m = (p) => {
    const f = h.has(p) ? r.activity_entities.filter((T) => T !== p) : [...r.activity_entities, p];
    s.onPatchAwayMode({ activity_entities: f });
  }, N = (p) => {
    var U;
    const f = p.target, T = (U = f.files) == null ? void 0 : U[0];
    f.value = "", T && T.text().then((y) => {
      const L = JSON.parse(y);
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
            ${d ? l`<span class="sc-pill indigo">Active</span>` : l`<span class="sc-pill muted">Off</span>`}
          </div>
          <input
            type="checkbox"
            class="ss-switch"
            aria-label="Enable Away Mode"
            .checked=${d}
            ?disabled=${n}
            @change=${(p) => {
    const f = p.target.checked;
    s.onToggleAwayMode(f);
  }}
          />
        </div>
        <div class="sc-meta">
          Randomise daily schedule times and simulate natural room activity while away. Toggles
          immediately and stays synced with <code>switch.schedule_studio_away_mode</code>.
        </div>

        ${b ? l`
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
                          ${rs.map(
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
    const f = $.has(p.id);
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
                          ${ls.map(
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
                        ${e.devices.devices.length === 0 && j.length === 0 ? l`<div class="sc-meta">No lights discovered yet.</div>` : l`
                              <div class="dp-grid">
                                ${e.devices.devices.map((p) => {
    const f = h.has(p.entity_id), T = S.has(p.entity_id);
    return l`
                                    <button
                                      type="button"
                                      class="dp-chip ${f ? "selected" : ""} ${p.available ? "" : "offline"}"
                                      ?disabled=${i}
                                      @click=${() => m(p.entity_id)}
                                    >
                                      <span>${p.name}</span>
                                      ${T ? l`<span class="dp-chip-tag">Active</span>` : p.available ? u : l`<span class="dp-chip-tag">Offline</span>`}
                                    </button>
                                  `;
  })}
                                ${j.map(
    (p) => l`
                                    <button
                                      type="button"
                                      class="dp-chip selected offline"
                                      ?disabled=${i}
                                      @click=${() => m(p)}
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
                <span><strong>When enabled:</strong> ${_}</span>
                <button type="button" class="ss-btn sm" @click=${s.onToggleAwayConfig}>
                  <span>Configure</span>
                  <ha-icon icon="mdi:chevron-down"></ha-icon>
                </button>
              </div>
            `}
      </div>

      <!-- Presets & Time of Day -->
      ${(() => {
    const p = e.devices.kelvin_range, f = rt(t, p), T = !!t.kelvin_range_override, U = (p == null ? void 0 : p.full_min) ?? 2e3, y = (p == null ? void 0 : p.full_max) ?? 6500, L = (p == null ? void 0 : p.workable_min) ?? 2e3, w = (p == null ? void 0 : p.workable_max) ?? 6500, g = U < L || y > w, D = T ? `Custom ${f.min}–${f.max} K` : `${f.min}–${f.max} K`;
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
                <span>Range: ${D}</span>
                <ha-icon icon=${a.kelvinRangeOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
              </button>
            </div>

            ${a.kelvinRangeOpen ? l`
                  <div class="st-subpanel">
                    <div class="sc-meta">
                      ${p != null && p.detected ? p.has_disjoint_ranges ? l`Detected across ${p.light_count} light${p.light_count === 1 ? "" : "s"}:
                              installed lights have non-overlapping Kelvin bounds, so the full
                              <strong>${U}–${y} K</strong> span is shown and each bulb
                              clamps safely to its own limits.` : l`Detected across ${p.light_count} light${p.light_count === 1 ? "" : "s"}:
                              workable range <strong>${L}–${w} K</strong>
                              (supported natively by all)${g ? l` · full hardware span <strong>${U}–${y} K</strong>` : u}.` : l`No tunable-white lights detected yet — using default
                            <strong>2000–6500 K</strong>.`}
                    </div>

                    <label class="st-toggle-row">
                      <span class="ed-row-label">Override Kelvin range</span>
                      <input
                        type="checkbox"
                        class="ss-switch"
                        .checked=${T}
                        ?disabled=${i}
                        @change=${(M) => {
      const v = M.target.checked;
      s.onPatchSettings({
        kelvin_range_override: v,
        ...v ? {
          kelvin_min: t.kelvin_min ?? U,
          kelvin_max: t.kelvin_max ?? y
        } : {}
      });
    }}
                      />
                    </label>

                    ${T ? l`
                          <div class="ed-two-col">
                            <div class="ed-field">
                              <label>Min Kelvin (K)</label>
                              <input
                                class="ed-input"
                                type="number"
                                min="1000"
                                max="9900"
                                step="1"
                                .value=${String(t.kelvin_min ?? U)}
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
                                .value=${String(t.kelvin_max ?? y)}
                                ?disabled=${i}
                                @change=${(M) => s.onPatchSettings({
      kelvin_max: Number(M.target.value)
    })}
                              />
                            </div>
                          </div>
                          <div class="sc-meta">
                            Overriding unlocks wider ranges (e.g. LIFX 1500–9000 K). Bulbs with a
                            narrower native range clamp automatically at runtime.
                          </div>
                        ` : u}
                  </div>
                ` : u}

            <div class="st-preset-grid">
              ${os.map((M) => {
      const v = t.presets[M.key], k = Math.min(f.min, v), A = Math.max(f.max, v);
      return l`
                  <div class="ed-field">
                    <div class="ed-inline">
                      <label>${M.label}</label>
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
                      min=${String(k)}
                      max=${String(A)}
                      step="50"
                      .value=${String(v)}
                      ?disabled=${i}
                      @input=${(x) => s.onPatchPreset(M.key, Number(x.target.value))}
                    />
                  </div>
                `;
    })}
            </div>

            <div class="st-divider"></div>

            <div class="ed-field">
              <label>Time-of-Day Buckets</label>
              <div class="st-four-col">
                ${as.map(
      (M) => l`
                    <div class="ed-field">
                      <label>${M.label}</label>
                      <input
                        class="ed-input"
                        type="time"
                        .value=${t.buckets[M.key]}
                        ?disabled=${i}
                        @change=${(v) => s.onPatchBucket(M.key, v.target.value)}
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
    const p = new Set(e.devices.hidden_devices.map((y) => y.entity_id)), f = e.settings.hidden_entities.filter(
      (y) => !p.has(y)
    ), T = e.devices.hidden_devices.length + f.length, U = Math.max(0, Math.min(2, t.default_transition));
    return l`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:tune-variant"></ha-icon>
              <span>Lighting &amp; Devices</span>
            </div>

            <div class="ed-field">
              <label>Instant Transition</label>
              <div class="ss-seg equal">
                ${ns.map(
      (y) => l`
                    <button
                      type="button"
                      class="ss-seg-btn ${U === y.val ? "active" : ""}"
                      ?disabled=${i}
                      @click=${() => s.onPatchSettings({ default_transition: y.val })}
                    >
                      ${y.label}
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
                @change=${(y) => s.onPatchSettings({
      enable_sun_triggers: y.target.checked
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
                @change=${(y) => s.onPatchSettings({
      include_all_switches: y.target.checked
    })}
              />
            </label>

            <div class="st-divider"></div>

            <div class="ed-inline">
              <span class="ed-row-label">
                Hidden Devices
                <span class="sc-meta">(${T} hidden)</span>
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

            ${a.hiddenDevicesOpen || T > 0 ? l`
                  <div class="st-subpanel">
                    ${a.hiddenDevicesOpen && !i && e.devices.devices.length > 0 ? l`
                          <div class="ed-field">
                            <label>Hide a device from the Device Picker</label>
                            <select
                              class="ed-select"
                              @change=${(y) => {
      const L = y.target;
      L.value && (s.onHideEntity(L.value), L.value = "");
    }}
                            >
                              <option value="">Select a device to hide…</option>
                              ${e.devices.devices.map(
      (y) => l`<option value=${y.entity_id}>${y.name} (${y.entity_id})</option>`
    )}
                            </select>
                          </div>
                        ` : u}

                    ${T === 0 ? l`<div class="sc-meta">No hidden devices.</div>` : l`
                          <div class="dp-grid">
                            ${e.devices.hidden_devices.map(
      (y) => l`
                                <button
                                  type="button"
                                  class="dp-chip"
                                  ?disabled=${i}
                                  @click=${() => s.onUnhideEntity(y.entity_id)}
                                  title="Click to restore to Device Picker"
                                >
                                  <span>${y.name}</span>
                                  <span class="dp-chip-tag">Unhide</span>
                                </button>
                              `
    )}
                            ${f.map(
      (y) => l`
                                <button
                                  type="button"
                                  class="dp-chip offline"
                                  ?disabled=${i}
                                  @click=${() => s.onUnhideEntity(y)}
                                  title="Click to remove from hidden list"
                                >
                                  <span>${y}</span>
                                  <span class="dp-chip-tag">Unhide</span>
                                </button>
                              `
    )}
                          </div>
                        `}
                  </div>
                ` : u}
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
            ${c.length > 0 ? l`<span class="sc-pill amber">${c.length} rescue</span>` : u}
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
                    <span class="st-sublabel">Fade-Out Rescue Lamps (${c.length})</span>
                    ${!i && c.length > 0 ? l`
                          <button
                            type="button"
                            class="ss-btn danger sm"
                            @click=${() => s.onClearRescue()}
                          >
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
                                · ${f.brightness_pct}%${ds(f)}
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
                              ${p.shadow ? l`<span class="sc-pill amber">Shadow</span>` : u}
                              ${p.skipped ? l`<span class="sc-pill">Skipped</span>` : u}
                              ${p.overridden ? l`<span class="sc-pill">One-time</span>` : u}
                              ${p.away_sim ? l`<span class="sc-pill indigo">Away Sim</span>` : u}
                              ${p.away_jitter_min ? l`<span class="sc-pill indigo">
                                    Away ${p.away_jitter_min > 0 ? `+${p.away_jitter_min}` : p.away_jitter_min}m
                                  </span>` : u}
                            </div>
                            <span class="sc-meta">${cs(p.timestamp)}</span>
                          </div>
                        `
  )}
                </div>
              </div>
            ` : u}
      </div>

      <!-- Compact Admin JSON Backup & Restore -->
      ${i ? u : l`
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
                    @change=${N}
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
        ` : u}
  `;
}
const us = Ce`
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
`;
function hs(e, t, s, a) {
  const i = lt(e.sun_times.date), n = i.find((m) => m.key === t), o = (n == null ? void 0 : n.iso) ?? e.sun_times.date, c = Ht(e.sun_times, e.sun_times_by_date, o), r = Ft(
    e.schedules,
    t,
    e.sun_times.date,
    e.conflicts,
    e.sun_times_by_date
  ), d = E(c.sunrise), b = E(c.sunset), _ = d !== null ? d / 1440 * 100 : null, S = b !== null ? b / 1440 * 100 : null, $ = _ ?? 29, h = S ?? 75, R = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, $ - 6).toFixed(1)}%, #fb923c ${$.toFixed(1)}%, #38bdf8 ${Math.min(h - 4, $ + 9).toFixed(1)}%, #38bdf8 ${Math.max($ + 4, h - 9).toFixed(1)}%, #f97316 ${h.toFixed(1)}%, #312e81 ${Math.min(100, h + 6).toFixed(1)}%, #1e1b4b 100%);`, j = /* @__PURE__ */ new Date(), P = n != null && n.isToday ? (j.getHours() * 60 + j.getMinutes()) / 1440 * 100 : null;
  return l`
    <div class="tl-days">
      ${i.map(
    (m) => l`
          <button
            class="tl-day-btn ${m.key === t ? "active" : ""}"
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
      ${P !== null ? l`<span class="tl-legend-item"><i class="tl-dot now"></i>Now</span>` : u}
    </div>

    <div class="tl-board">
      <div class="tl-sky-ribbon" style=${R} aria-hidden="true"></div>
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${_ !== null ? l`<div class="tl-marker sunrise" style="left:${_}%" title="Sunrise ${c.sunrise}"></div>` : u}
      ${S !== null ? l`<div class="tl-marker sunset" style="left:${S}%" title="Sunset ${c.sunset}"></div>` : u}
      ${P !== null ? l`<div class="tl-marker now" style="left:${P}%" title="Now"></div>` : u}

      ${r.length === 0 ? l`<div class="ss-empty">No enabled schedules on ${(n == null ? void 0 : n.label) ?? t}.</div>` : l`
            <div class="tl-lanes">
              ${r.map((m) => {
    const N = m.schedule.action === "off" ? "129, 140, 248" : ce(m.schedule.color_temp || 3e3), I = `left:${m.leftPct}%; width:${m.widthPct}%; background:rgba(${N}, 0.36); border-color:rgba(${N}, 0.85); box-shadow: 0 0 8px rgba(${N}, 0.22);`;
    return l`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${m.schedule.name}</strong>
                        ${m.oneOffLabel ? l` <span class="sc-pill">${m.oneOffLabel}</span>` : u}
                        ${m.isOneTimeOverride ? l` <span class="sc-pill">One-time</span>` : u}
                        ${m.isOvernightTail ? l` <span class="sc-meta">(overnight)</span>` : u}
                        ${m.hasConflict ? l` <span class="sc-pill amber">Conflict</span>` : u}
                      </span>
                      <span class="sc-meta">${m.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${m.hasConflict ? "conflict" : ""}"
                        style=${I}
                        title="${m.schedule.name}: ${m.timeRangeLabel} — tap to edit"
                        @click=${() => a(m.schedule)}
                      >
                        ${m.fadeInPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, m.fadeInPct / Math.max(m.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${N}, 0.05), rgba(${N}, 0.55));"
                            ></span>` : u}
                        ${m.fadeOutPct > 0 ? l`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, m.fadeOutPct / Math.max(m.widthPct, 0.1) * 100)}%; background:linear-gradient(90deg, rgba(${N}, 0.55), rgba(${N}, 0.05));"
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
var gs = Object.defineProperty, fs = Object.getOwnPropertyDescriptor, O = (e, t, s, a) => {
  for (var i = a > 1 ? void 0 : a ? fs(t, s) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (i = (a ? o(t, s, i) : o(i)) || i);
  return a && i && gs(t, s, i), i;
};
let C = class extends G {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:schedule-studio-card"
    }, this.compact = !1, this.panelMode = !1, this._studio = null, this._tab = "schedules", this._selectedDay = "mon", this._draft = null, this._editingSavedId = null, this._deviceSearch = "", this._settingsDraft = null, this._deletedOpen = !1, this._conflictsOpen = !1, this._awayConfigOpen = !1, this._kelvinRangeOpen = !1, this._hiddenDevicesOpen = !1, this._advancedOpen = !1, this._busy = !1, this._editorValidation = !1, this._toast = null, this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null, this._discardModal = null, this._unsub = null, this._subscribedConn = null, this._subscribing = !1, this._hasInitialTab = !1, this._toastTimer = null, this._wasModalOpen = !1, this._handleKeyDown = (e) => {
      e.key === "Escape" && (this._skipModal || this._previewModal || this._importModal || this._purgeModal || this._discardModal) && (this._skipModal = null, this._previewModal = null, this._importModal = null, this._purgeModal = null, this._discardModal = null);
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
    super.disconnectedCallback(), window.removeEventListener("keydown", this._handleKeyDown), this._clearToastTimer(), this._teardownSub();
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
            const o = this._studio, c = o === null, r = !this._settingsDraft || !o || !Te(this._settingsDraft, o.settings);
            this._studio = n, c && (this._selectedDay = Le(n.sun_times.date)), r && (this._settingsDraft = structuredClone(n.settings));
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
      const s = (this._editingSavedId ? e.schedules.find((a) => a.id === this._editingSavedId) ?? null : null) ?? Z(e.settings, e.sun_times.date);
      if (dt(this._draft, s))
        return {
          title: "Discard Unsaved Schedule?",
          message: "You have unsaved changes in the Editor. Leave without saving?"
        };
    }
    return this._tab === "settings" && this._settingsDraft && Te(this._settingsDraft, e.settings) ? {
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
      this._draft = Z(e.settings, e.sun_times.date), this._editingSavedId = null, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop();
    });
  }
  _openEditSchedule(e) {
    this._runAfterDirtyCheck(() => {
      this._draft = structuredClone(e), this._editingSavedId = e.id, this._deviceSearch = "", this._editorValidation = !1, this._tab = "editor", this._scrollToTop();
    });
  }
  async _saveDraft() {
    const e = this._draft ?? (this._studio ? Z(this._studio.settings, this._studio.sun_times.date) : null);
    if (!e) return;
    const t = pt(e);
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
      const s = Wt(e), a = await this._send({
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
                    <div>${ht(t, a, e.sun_times.sunset)}</div>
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
            ` : u}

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
                    ` : u}
              </div>
            ` : u}
      </div>
    `;
  }
  _renderToast() {
    if (!this._toast) return u;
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
              offTime: he(this._skipModal.offTime || i || "22:30", r),
              error: ""
            };
          else {
            const d = he(this._skipModal.startTime || a, r), b = s && this._skipModal.offTime ? he(this._skipModal.offTime, r) : this._skipModal.offTime;
            this._skipModal = {
              ...this._skipModal,
              startTime: d,
              offTime: b,
              error: ""
            };
          }
      }, c = (r) => {
        if (!this._skipModal || !r) return;
        let d = this._skipModal.offTime;
        if (s && d) {
          const b = E(this._skipModal.startTime), _ = E(r);
          b !== null && _ !== null && (d = he(d, _ - b));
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
                  <p>${qt(t)}</p>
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

                  ${e.isMidCycle ? l`
                        <div class="ed-field">
                          <label for="ss-ov-off">One-Time Auto-Off Time</label>
                          <input
                            id="ss-ov-off"
                            class="ed-input"
                            type="time"
                            .value=${e.offTime}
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
                              .value=${e.startTime}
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
                                    .value=${e.offTime}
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
              schedule_id: t.id
            };
            e.isMidCycle ? d.off_time = e.offTime : (d.start_time = e.startTime, s && (d.off_time = e.offTime)), await this.hass.connection.sendMessagePromise(d), this._skipModal = null, this._showToast("info", `Moved "${t.name}" once.`, {
              label: "Undo",
              onClick: () => void this._send({
                type: "schedule_studio/clear_override",
                schedule_id: t.id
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
    return u;
  }
  render() {
    const e = this._studio, t = !!this.config.hide_settings, s = [
      { id: "schedules", label: "Schedules", icon: "mdi:format-list-bulleted" },
      { id: "timeline", label: "Timeline", icon: "mdi:chart-timeline" },
      { id: "editor", label: "Editor", icon: "mdi:pencil-outline" },
      ...t ? [] : [{ id: "settings", label: "Settings", icon: "mdi:cog-outline" }]
    ], a = e && (this._draft ?? Z(e.settings, e.sun_times.date)), i = e && this._editingSavedId ? e.schedules.find((n) => n.id === this._editingSavedId) ?? null : null;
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
          r.id === "editor" && !this._draft && e && (this._draft = Z(e.settings, e.sun_times.date), this._editingSavedId = null), r.id === "settings" && e && (this._settingsDraft = structuredClone(e.settings)), this._editorValidation = !1, this._tab = r.id, this._scrollToTop(), requestAnimationFrame(() => {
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
          n.id === "editor" && e ? (this._draft = Z(e.settings, e.sun_times.date), this._editingSavedId = null, this._deviceSearch = "") : (this._draft = null, this._editingSavedId = null), n.id === "settings" && e && (this._settingsDraft = structuredClone(e.settings)), this._editorValidation = !1, this._tab = n.id, this._scrollToTop();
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

        ${e ? this._renderHeaderBanners(e) : u}

        <div class="ss-body">
          ${e ? this._tab === "timeline" ? hs(
      e,
      this._selectedDay,
      (n) => {
        this._selectedDay = n;
      },
      (n) => this._openEditSchedule(n)
    ) : this._tab === "editor" && a ? es(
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
    ) : this._tab === "settings" && !t ? ps(
      e,
      this._settingsDraft ?? structuredClone(e.settings),
      {
        onPatchSettings: (n) => {
          const o = this._settingsDraft ?? structuredClone(e.settings);
          this._settingsDraft = { ...o, ...n };
        },
        onPatchAwayMode: (n) => {
          const o = this._settingsDraft ?? structuredClone(e.settings), c = o.away_mode ?? ut();
          this._settingsDraft = {
            ...o,
            away_mode: { ...c, ...n }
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
          const c = this._settingsDraft ?? structuredClone(e.settings);
          this._settingsDraft = {
            ...c,
            buckets: { ...c.buckets, [n]: o }
          };
        },
        onPatchPreset: (n, o) => {
          const c = this._settingsDraft ?? structuredClone(e.settings);
          this._settingsDraft = {
            ...c,
            presets: { ...c.presets, [n]: o }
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
          const o = e.settings.hidden_entities.filter((r) => r !== n), c = await this._send({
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
      {
        busy: this._busy,
        awayConfigOpen: this._awayConfigOpen,
        kelvinRangeOpen: this._kelvinRangeOpen,
        hiddenDevicesOpen: this._hiddenDevicesOpen,
        advancedOpen: this._advancedOpen
      }
    ) : is(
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
          const o = n ? e.deleted_schedules.find((c) => c.id === n) : void 0;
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
C.styles = us;
O([
  K({ attribute: !1 })
], C.prototype, "hass", 2);
O([
  K({ attribute: !1 })
], C.prototype, "config", 2);
O([
  K({ type: Boolean, reflect: !0 })
], C.prototype, "compact", 2);
O([
  K({ type: Boolean, reflect: !0, attribute: "panel-mode" })
], C.prototype, "panelMode", 2);
O([
  z()
], C.prototype, "_studio", 2);
O([
  z()
], C.prototype, "_tab", 2);
O([
  z()
], C.prototype, "_selectedDay", 2);
O([
  z()
], C.prototype, "_draft", 2);
O([
  z()
], C.prototype, "_editingSavedId", 2);
O([
  z()
], C.prototype, "_deviceSearch", 2);
O([
  z()
], C.prototype, "_settingsDraft", 2);
O([
  z()
], C.prototype, "_deletedOpen", 2);
O([
  z()
], C.prototype, "_conflictsOpen", 2);
O([
  z()
], C.prototype, "_awayConfigOpen", 2);
O([
  z()
], C.prototype, "_kelvinRangeOpen", 2);
O([
  z()
], C.prototype, "_hiddenDevicesOpen", 2);
O([
  z()
], C.prototype, "_advancedOpen", 2);
O([
  z()
], C.prototype, "_busy", 2);
O([
  z()
], C.prototype, "_editorValidation", 2);
O([
  z()
], C.prototype, "_toast", 2);
O([
  z()
], C.prototype, "_skipModal", 2);
O([
  z()
], C.prototype, "_previewModal", 2);
O([
  z()
], C.prototype, "_importModal", 2);
O([
  z()
], C.prototype, "_purgeModal", 2);
O([
  z()
], C.prototype, "_discardModal", 2);
C = O([
  Ee("schedule-studio-card")
], C);
let pe = class extends G {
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
pe.styles = Ce`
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
O([
  K({ attribute: !1 })
], pe.prototype, "hass", 2);
O([
  K({ type: Boolean })
], pe.prototype, "narrow", 2);
pe = O([
  Ee("schedule-studio-panel")
], pe);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "schedule-studio-card") || window.customCards.push({
  type: "schedule-studio-card",
  name: "Schedule Studio",
  description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
  preview: !1
});
export {
  C as ScheduleStudioCard,
  pe as ScheduleStudioPanel
};
