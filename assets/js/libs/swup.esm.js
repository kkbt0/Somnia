// node_modules/.deno/delegate-it@6.4.0/node_modules/delegate-it/delegate.js
var ledger = new WeakMap;
function editLedger(wanted, baseElement, callback, setup) {
  if (!wanted && !ledger.has(baseElement)) {
    return false;
  }
  const elementMap = ledger.get(baseElement) ?? new WeakMap;
  ledger.set(baseElement, elementMap);
  const setups = elementMap.get(callback) ?? new Set;
  elementMap.set(callback, setups);
  const existed = setups.has(setup);
  if (wanted) {
    setups.add(setup);
  } else {
    setups.delete(setup);
  }
  return existed && wanted;
}
function safeClosest(event, selector) {
  let target = event.target;
  if (target instanceof Text) {
    target = target.parentElement;
  }
  if (target instanceof Element && event.currentTarget instanceof Node) {
    const closest = target.closest(selector);
    if (closest && event.currentTarget.contains(closest)) {
      return closest;
    }
  }
}
function delegate(selector, type, callback, options = {}) {
  if (Array.isArray(type)) {
    for (const t of type) {
      delegate(selector, t, callback, options);
    }
    return;
  }
  const singleType = type;
  const { signal, base = document } = options;
  if (signal?.aborted) {
    return;
  }
  const { once, ...nativeListenerOptions } = options;
  const baseElement = base instanceof Document ? base.documentElement : base;
  const capture = Boolean(typeof options === "object" ? options.capture : options);
  const listenerFunction = (event) => {
    const delegateTarget = safeClosest(event, String(selector));
    if (delegateTarget) {
      const delegateEvent = Object.assign(event, { delegateTarget });
      callback.call(baseElement, delegateEvent);
      if (once) {
        baseElement.removeEventListener(singleType, listenerFunction, nativeListenerOptions);
        editLedger(false, baseElement, callback, setup);
      }
    }
  };
  const setup = JSON.stringify({ selector, type: singleType, capture });
  const isAlreadyListening = editLedger(true, baseElement, callback, setup);
  if (!isAlreadyListening) {
    baseElement.addEventListener(singleType, listenerFunction, nativeListenerOptions);
  }
  signal?.addEventListener("abort", () => {
    editLedger(false, baseElement, callback, setup);
  });
}
var delegate_default = delegate;
// node_modules/.deno/swup@4.10.0/node_modules/swup/dist/Swup.modern.js
function i() {
  return i = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1;e < arguments.length; e++) {
      var i = arguments[e];
      for (var s in i)
        ({}).hasOwnProperty.call(i, s) && (t[s] = i[s]);
    }
    return t;
  }, i.apply(null, arguments);
}
var s = (t, e) => String(t).toLowerCase().replace(/[\s/_.]+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-").replace(/^-+|-+$/g, "") || e || "";
var n = ({ hash: t } = {}) => window.location.pathname + window.location.search + (t ? window.location.hash : "");
var o = (t, e = {}) => {
  const s = i({ url: t = t || n({ hash: true }), random: Math.random(), source: "swup" }, e);
  window.history.pushState(s, "", t);
};
var r = (t = null, e = {}) => {
  t = t || n({ hash: true });
  const s = i({}, window.history.state || {}, { url: t, random: Math.random(), source: "swup" }, e);
  window.history.replaceState(s, "", t);
};
var a = (e, s, n, o) => {
  const r = new AbortController;
  return o = i({}, o, { signal: r.signal }), delegate_default(e, s, n, o), { destroy: () => r.abort() };
};

class l extends URL {
  constructor(t, e = document.baseURI) {
    super(t.toString(), e), Object.setPrototypeOf(this, l.prototype);
  }
  get url() {
    return this.pathname + this.search;
  }
  static fromElement(t) {
    const e = t.getAttribute("href") || t.getAttribute("xlink:href") || "";
    return new l(e);
  }
  static fromUrl(t) {
    return new l(t);
  }
}
class c extends Error {
  constructor(t, e) {
    super(t), this.url = undefined, this.status = undefined, this.aborted = undefined, this.timedOut = undefined, this.name = "FetchError", this.url = e.url, this.status = e.status, this.aborted = e.aborted || false, this.timedOut = e.timedOut || false;
  }
}
async function u(t, e = {}) {
  var s;
  t = l.fromUrl(t).url;
  const { visit: n = this.visit } = e, o = i({}, this.options.requestHeaders, e.headers), r = (s = e.timeout) != null ? s : this.options.timeout, a = new AbortController, { signal: h } = a;
  e = i({}, e, { headers: o, signal: h });
  let u, d = false, p = null;
  r && r > 0 && (p = setTimeout(() => {
    d = true, a.abort("timeout");
  }, r));
  try {
    u = await this.hooks.call("fetch:request", n, { url: t, options: e }, (t, { url: e, options: i }) => fetch(e, i)), p && clearTimeout(p);
  } catch (e) {
    if (d)
      throw this.hooks.call("fetch:timeout", n, { url: t }), new c(`Request timed out: ${t}`, { url: t, timedOut: d });
    if ((e == null ? undefined : e.name) === "AbortError" || h.aborted)
      throw new c(`Request aborted: ${t}`, { url: t, aborted: true });
    throw e;
  }
  const { status: m, url: w } = u, g = await u.text();
  if (m === 500)
    throw this.hooks.call("fetch:error", n, { status: m, response: u, url: w }), new c(`Server error: ${w}`, { status: m, url: w });
  if (!g)
    throw new c(`Empty response: ${w}`, { status: m, url: w });
  const { url: f } = l.fromUrl(w), v = { url: f, html: g };
  return !n.cache.write || e.method && e.method !== "GET" || t !== f || this.cache.set(v.url, v), v;
}

class d {
  constructor(t) {
    this.swup = undefined, this.pages = new Map, this.swup = t;
  }
  get size() {
    return this.pages.size;
  }
  get all() {
    const t = new Map;
    return this.pages.forEach((e, s) => {
      t.set(s, i({}, e));
    }), t;
  }
  has(t) {
    return this.pages.has(this.resolve(t));
  }
  get(t) {
    const e = this.pages.get(this.resolve(t));
    return e ? i({}, e) : e;
  }
  set(t, e) {
    e = i({}, e, { url: t = this.resolve(t) }), this.pages.set(t, e), this.swup.hooks.callSync("cache:set", undefined, { page: e });
  }
  update(t, e) {
    t = this.resolve(t);
    const s = i({}, this.get(t), e, { url: t });
    this.pages.set(t, s);
  }
  delete(t) {
    this.pages.delete(this.resolve(t));
  }
  clear() {
    this.pages.clear(), this.swup.hooks.callSync("cache:clear", undefined, undefined);
  }
  prune(t) {
    this.pages.forEach((e, i) => {
      t(i, e) && this.delete(i);
    });
  }
  resolve(t) {
    const { url: e } = l.fromUrl(t);
    return this.swup.resolveUrl(e);
  }
}
var p = (t, e = document) => e.querySelector(t);
var m = (t, e = document) => Array.from(e.querySelectorAll(t));
var w = () => new Promise((t) => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t();
    });
  });
});
function g(t) {
  return !!t && (typeof t == "object" || typeof t == "function") && typeof t.then == "function";
}
function f(t, e = []) {
  return new Promise((i, s) => {
    const n = t(...e);
    g(n) ? n.then(i, s) : i(n);
  });
}
function y(t, e) {
  const i = t == null ? undefined : t.closest(`[${e}]`);
  return i != null && i.hasAttribute(e) ? (i == null ? undefined : i.getAttribute(e)) || true : undefined;
}

class k {
  constructor(t) {
    this.swup = undefined, this.swupClasses = ["to-", "is-changing", "is-rendering", "is-popstate", "is-animating", "is-leaving"], this.swup = t;
  }
  get selectors() {
    const { scope: t } = this.swup.visit.animation;
    return t === "containers" ? this.swup.visit.containers : t === "html" ? ["html"] : Array.isArray(t) ? t : [];
  }
  get selector() {
    return this.selectors.join(",");
  }
  get targets() {
    return this.selector.trim() ? m(this.selector) : [];
  }
  add(...t) {
    this.targets.forEach((e) => e.classList.add(...t));
  }
  remove(...t) {
    this.targets.forEach((e) => e.classList.remove(...t));
  }
  clear() {
    this.targets.forEach((t) => {
      const e = t.className.split(" ").filter((t) => this.isSwupClass(t));
      t.classList.remove(...e);
    });
  }
  isSwupClass(t) {
    return this.swupClasses.some((e) => t.startsWith(e));
  }
}

class b {
  constructor(t, e) {
    this.id = undefined, this.state = undefined, this.from = undefined, this.to = undefined, this.containers = undefined, this.animation = undefined, this.trigger = undefined, this.cache = undefined, this.history = undefined, this.scroll = undefined, this.meta = undefined;
    const { to: i, from: s, hash: n, el: o, event: r } = e;
    this.id = Math.random(), this.state = 1, this.from = { url: s != null ? s : t.location.url, hash: t.location.hash }, this.to = { url: i, hash: n }, this.containers = t.options.containers, this.animation = { animate: true, wait: false, name: undefined, native: t.options.native, scope: t.options.animationScope, selector: t.options.animationSelector }, this.trigger = { el: o, event: r }, this.cache = { read: t.options.cache, write: t.options.cache }, this.history = { action: "push", popstate: false, direction: undefined }, this.scroll = { reset: true, target: undefined }, this.meta = {};
  }
  advance(t) {
    this.state < t && (this.state = t);
  }
  abort() {
    this.state = 8;
  }
  ignore() {
    this.state = 10;
  }
  get done() {
    return this.state >= 7;
  }
  get ignored() {
    return this.state === 10;
  }
}
function S(t) {
  return new b(this, t);
}

class E {
  constructor(t) {
    this.swup = undefined, this.registry = new Map, this.hooks = ["animation:out:start", "animation:out:await", "animation:out:end", "animation:in:start", "animation:in:await", "animation:in:end", "animation:skip", "cache:clear", "cache:set", "content:replace", "content:scroll", "enable", "disable", "fetch:request", "fetch:error", "fetch:timeout", "history:popstate", "link:click", "link:self", "link:anchor", "link:newtab", "page:load", "page:view", "scroll:top", "scroll:anchor", "visit:start", "visit:transition", "visit:abort", "visit:end", "visit:fail"], this.nextHookId = 0, this.swup = t, this.init();
  }
  init() {
    this.hooks.forEach((t) => this.create(t));
  }
  create(t) {
    this.registry.has(t) || this.registry.set(t, new Map);
  }
  exists(t) {
    return this.registry.has(t);
  }
  get(t) {
    const e = this.registry.get(t);
    if (e)
      return e;
    console.error(`Unknown hook '${t}'`);
  }
  clear() {
    this.registry.forEach((t) => t.clear());
  }
  on(t, e, s = {}) {
    const n = this.get(t);
    if (!n)
      return console.warn(`Hook '${t}' not found.`), () => {};
    const o = i({}, s, { id: ++this.nextHookId, hook: t, handler: e });
    return n.set(e, o), () => this.off(t, e);
  }
  before(t, e, s = {}) {
    return this.on(t, e, i({}, s, { before: true }));
  }
  replace(t, e, s = {}) {
    return this.on(t, e, i({}, s, { replace: true }));
  }
  once(t, e, s = {}) {
    return this.on(t, e, i({}, s, { once: true }));
  }
  off(t, e) {
    const i = this.get(t);
    i && e ? i.delete(e) || console.warn(`Handler for hook '${t}' not found.`) : i && i.clear();
  }
  async call(t, e, i, s) {
    const [n, o, r] = this.parseCallArgs(t, e, i, s), { before: a, handler: l, after: h } = this.getHandlers(t, r);
    await this.run(a, n, o);
    const [c] = await this.run(l, n, o, true);
    return await this.run(h, n, o), this.dispatchDomEvent(t, n, o), c;
  }
  callSync(t, e, i, s) {
    const [n, o, r] = this.parseCallArgs(t, e, i, s), { before: a, handler: l, after: h } = this.getHandlers(t, r);
    this.runSync(a, n, o);
    const [c] = this.runSync(l, n, o, true);
    return this.runSync(h, n, o), this.dispatchDomEvent(t, n, o), c;
  }
  parseCallArgs(t, e, i, s) {
    return e instanceof b || typeof e != "object" && typeof i != "function" ? [e, i, s] : [undefined, e, i];
  }
  async run(t, e = this.swup.visit, i, s = false) {
    const n = [];
    for (const { hook: o, handler: r, defaultHandler: a, once: l } of t)
      if (e == null || !e.done) {
        l && this.off(o, r);
        try {
          const t = await f(r, [e, i, a]);
          n.push(t);
        } catch (t) {
          if (s)
            throw t;
          console.error(`Error in hook '${o}':`, t);
        }
      }
    return n;
  }
  runSync(t, e = this.swup.visit, i, s = false) {
    const n = [];
    for (const { hook: o, handler: r, defaultHandler: a, once: l } of t)
      if (e == null || !e.done) {
        l && this.off(o, r);
        try {
          const t = r(e, i, a);
          n.push(t), g(t) && console.warn(`Swup will not await Promises in handler for synchronous hook '${o}'.`);
        } catch (t) {
          if (s)
            throw t;
          console.error(`Error in hook '${o}':`, t);
        }
      }
    return n;
  }
  getHandlers(t, e) {
    const i = this.get(t);
    if (!i)
      return { found: false, before: [], handler: [], after: [], replaced: false };
    const s = Array.from(i.values()), n = this.sortRegistrations, o = s.filter(({ before: t, replace: e }) => t && !e).sort(n), r = s.filter(({ replace: t }) => t).filter((t) => true).sort(n), a = s.filter(({ before: t, replace: e }) => !t && !e).sort(n), l = r.length > 0;
    let h = [];
    if (e && (h = [{ id: 0, hook: t, handler: e }], l)) {
      const i = r.length - 1, { handler: s, once: n } = r[i], o = (t) => {
        const i = r[t - 1];
        return i ? (e, s) => i.handler(e, s, o(t - 1)) : e;
      };
      h = [{ id: 0, hook: t, once: n, handler: s, defaultHandler: o(i) }];
    }
    return { found: true, before: o, handler: h, after: a, replaced: l };
  }
  sortRegistrations(t, e) {
    var i, s;
    return ((i = t.priority) != null ? i : 0) - ((s = e.priority) != null ? s : 0) || t.id - e.id || 0;
  }
  dispatchDomEvent(t, e, i) {
    if (e != null && e.done)
      return;
    const s = { hook: t, args: i, visit: e || this.swup.visit };
    document.dispatchEvent(new CustomEvent("swup:any", { detail: s, bubbles: true })), document.dispatchEvent(new CustomEvent(`swup:${t}`, { detail: s, bubbles: true }));
  }
  parseName(t) {
    const [e, ...s] = t.split(".");
    return [e, s.reduce((t, e) => i({}, t, { [e]: true }), {})];
  }
}
var C = (t) => {
  if (t && t.charAt(0) === "#" && (t = t.substring(1)), !t)
    return null;
  const e = decodeURIComponent(t);
  let i = document.getElementById(t) || document.getElementById(e) || p(`a[name='${CSS.escape(t)}']`) || p(`a[name='${CSS.escape(e)}']`);
  return i || t !== "top" || (i = document.body), i;
};
var U = "transition";
var $ = "animation";
async function P({ selector: t, elements: e }) {
  if (t === false && !e)
    return;
  let i = [];
  if (e)
    i = Array.from(e);
  else if (t && (i = m(t, document.body), !i.length))
    return void console.warn(`[swup] No elements found matching animationSelector \`${t}\``);
  const s = i.map((t) => function(t) {
    const { type: e, timeout: i, propCount: s } = function(t) {
      const e = window.getComputedStyle(t), i = x(e, `${U}Delay`), s = x(e, `${U}Duration`), n = A(i, s), o = x(e, `${$}Delay`), r = x(e, `${$}Duration`), a = A(o, r), l = Math.max(n, a), h = l > 0 ? n > a ? U : $ : null;
      return { type: h, timeout: l, propCount: h ? h === U ? s.length : r.length : 0 };
    }(t);
    return !(!e || !i) && new Promise((n) => {
      const o = `${e}end`, r = performance.now();
      let a = 0;
      const l = () => {
        t.removeEventListener(o, h), n();
      }, h = (e) => {
        e.target === t && ((performance.now() - r) / 1000 < e.elapsedTime || ++a >= s && l());
      };
      setTimeout(() => {
        a < s && l();
      }, i + 1), t.addEventListener(o, h);
    });
  }(t)).filter((t) => t !== false);
  s.length ? await Promise.all(s) : t && console.warn(`[swup] No CSS animation duration defined on elements matching \`${t}\``);
}
function x(t, e) {
  return (t[e] || "").split(", ");
}
function A(t, e) {
  for (;t.length < e.length; )
    t = t.concat(t);
  return Math.max(...e.map((e, i) => H(e) + H(t[i])));
}
function H(t) {
  return 1000 * parseFloat(t);
}
function V(t, e = {}, s = {}) {
  if (typeof t != "string")
    throw new Error("swup.navigate() requires a URL parameter");
  if (this.shouldIgnoreVisit(t, { el: s.el, event: s.event }))
    return void window.location.assign(t);
  const { url: n, hash: o } = l.fromUrl(t), r = this.createVisit(i({}, s, { to: n, hash: o }));
  this.performNavigation(r, e);
}
async function I(t, e = {}) {
  if (this.navigating) {
    if (this.visit.state >= 6)
      return t.state = 2, void (this.onVisitEnd = () => this.performNavigation(t, e));
    await this.hooks.call("visit:abort", this.visit, undefined), delete this.visit.to.document, this.visit.state = 8;
  }
  this.navigating = true, this.visit = t;
  const { el: i } = t.trigger;
  e.referrer = e.referrer || this.location.url, e.animate === false && (t.animation.animate = false), t.animation.animate || this.classes.clear();
  const n = e.history || y(i, "data-swup-history");
  typeof n == "string" && ["push", "replace"].includes(n) && (t.history.action = n);
  const a = e.animation || y(i, "data-swup-animation");
  var h, c;
  typeof a == "string" && (t.animation.name = a), t.meta = e.meta || {}, typeof e.cache == "object" ? (t.cache.read = (h = e.cache.read) != null ? h : t.cache.read, t.cache.write = (c = e.cache.write) != null ? c : t.cache.write) : e.cache !== undefined && (t.cache = { read: !!e.cache, write: !!e.cache }), delete e.cache;
  try {
    await this.hooks.call("visit:start", t, undefined), t.state = 3;
    const i = this.hooks.call("page:load", t, { options: e }, async (t, e) => {
      let i;
      return t.cache.read && (i = this.cache.get(t.to.url)), e.page = i || await this.fetchPage(t.to.url, e.options), e.cache = !!i, e.page;
    });
    i.then(({ html: e }) => {
      t.advance(5), t.to.html = e, t.to.document = new DOMParser().parseFromString(e, "text/html");
    });
    const n = t.to.url + t.to.hash;
    if (t.history.popstate || (t.history.action === "replace" || t.to.url === this.location.url ? r(n) : (this.currentHistoryIndex++, o(n, { index: this.currentHistoryIndex }))), this.location = l.fromUrl(n), t.history.popstate && this.classes.add("is-popstate"), t.animation.name && this.classes.add(`to-${s(t.animation.name)}`), t.animation.wait && await i, t.ignored)
      throw new Error(`Visit to ${t.to.url} manually ignored`);
    if (t.done)
      return;
    if (await this.hooks.call("visit:transition", t, undefined, async () => {
      if (!t.animation.animate)
        return await this.hooks.call("animation:skip", undefined), void await this.renderPage(t, await i);
      t.advance(4), await this.animatePageOut(t), t.animation.native && document.startViewTransition ? await document.startViewTransition(async () => await this.renderPage(t, await i)).finished : await this.renderPage(t, await i), await this.animatePageIn(t);
    }), t.done)
      return;
    await this.hooks.call("visit:end", t, undefined, () => this.classes.clear()), t.state = 7, this.navigating = false, this.onVisitEnd && (this.onVisitEnd(), this.onVisitEnd = undefined);
  } catch (e) {
    if (!e || e != null && e.aborted)
      return void t.advance(8);
    if (t.ignored)
      return void L.call(this, t);
    await this.hooks.call("visit:fail", t, { error: e }, (t, { error: e }) => {
      console.error(e), L.call(this, t);
    }), t.advance(9);
  } finally {
    delete t.to.document, this.visit === t && (this.navigating = false);
  }
}
function L(t) {
  const e = t.to.url + t.to.hash;
  n() === t.to.url ? (window.removeEventListener("popstate", this.handlePopState), window.addEventListener("popstate", () => window.location.assign(e), { once: true }), window.history.back()) : window.location.assign(e);
}
var T = async function(t) {
  await this.hooks.call("animation:out:start", t, undefined, () => {
    this.classes.add("is-changing", "is-animating", "is-leaving");
  }), await this.hooks.call("animation:out:await", t, { skip: false }, (t, { skip: e }) => {
    if (!e)
      return this.awaitAnimations({ selector: t.animation.selector });
  }), await this.hooks.call("animation:out:end", t, undefined);
};
var q = function(t) {
  var e;
  const i = t.to.document;
  if (!i)
    return false;
  const s = ((e = i.querySelector("title")) == null ? undefined : e.innerText) || "";
  document.title = s;
  const n = m('[data-swup-persist]:not([data-swup-persist=""])'), o = t.containers.map((t) => {
    const e = document.querySelector(t), s = i.querySelector(t);
    return e && s ? (e.replaceWith(s.cloneNode(true)), true) : (e || console.warn(`[swup] Container missing in current document: ${t}`), s || console.warn(`[swup] Container missing in incoming document: ${t}`), false);
  }).filter(Boolean);
  return n.forEach((t) => {
    const e = t.getAttribute("data-swup-persist"), i = p(`[data-swup-persist="${e}"]`);
    i && i !== t && i.replaceWith(t);
  }), o.length === t.containers.length;
};
var R = function(t) {
  const e = { behavior: "auto" }, { target: s, reset: n } = t.scroll, o = s != null ? s : t.to.hash;
  let r = false;
  return o && (r = this.hooks.callSync("scroll:anchor", t, { hash: o, options: e }, (t, { hash: e, options: i }) => {
    const s = this.getAnchorElement(e);
    return s && s.scrollIntoView(i), !!s;
  })), n && !r && (r = this.hooks.callSync("scroll:top", t, { options: e }, (t, { options: e }) => (window.scrollTo(i({ top: 0, left: 0 }, e)), true))), r;
};
var N = async function(t) {
  if (t.done)
    return;
  const e = this.hooks.call("animation:in:await", t, { skip: false }, (t, { skip: e }) => {
    if (!e)
      return this.awaitAnimations({ selector: t.animation.selector });
  });
  await w(), await this.hooks.call("animation:in:start", t, undefined, () => {
    this.classes.remove("is-animating");
  }), await e, await this.hooks.call("animation:in:end", t, undefined);
};
var O = async function(t, e) {
  if (t.done)
    return;
  t.advance(6);
  const { url: i } = e;
  this.isSameResolvedUrl(n(), i) || (r(i), this.location = l.fromUrl(i), t.to.url = this.location.url, t.to.hash = this.location.hash), await this.hooks.call("content:replace", t, { page: e }, (t, {}) => {
    if (this.classes.remove("is-leaving"), t.animation.animate && this.classes.add("is-rendering"), !this.replaceContent(t))
      throw new Error("[swup] Container mismatch, aborting");
    t.animation.animate && (this.classes.add("is-changing", "is-animating", "is-rendering"), t.animation.name && this.classes.add(`to-${s(t.animation.name)}`));
  }), await this.hooks.call("content:scroll", t, undefined, () => this.scrollToContent(t)), await this.hooks.call("page:view", t, { url: this.location.url, title: document.title });
};
var D = function(t) {
  var e;
  if (e = t, Boolean(e == null ? undefined : e.isSwupPlugin)) {
    if (t.swup = this, !t._checkRequirements || t._checkRequirements())
      return t._beforeMount && t._beforeMount(), t.mount(), this.plugins.push(t), this.plugins;
  } else
    console.error("Not a swup plugin instance", t);
};
function M(t) {
  const e = this.findPlugin(t);
  if (e)
    return e.unmount(), e._afterUnmount && e._afterUnmount(), this.plugins = this.plugins.filter((t) => t !== e), this.plugins;
  console.error("No such plugin", e);
}
function W(t) {
  return this.plugins.find((e) => typeof t == "string" ? [`Swup${t}`, t].includes(e.name) : e === t);
}
function j(t) {
  if (typeof this.options.resolveUrl != "function")
    return console.warn("[swup] options.resolveUrl expects a callback function."), t;
  const e = this.options.resolveUrl(t);
  return e && typeof e == "string" ? e.startsWith("//") || e.startsWith("http") ? (console.warn("[swup] options.resolveUrl needs to return a relative url"), t) : e : (console.warn("[swup] options.resolveUrl needs to return a url"), t);
}
function B(t, e) {
  return this.resolveUrl(t) === this.resolveUrl(e);
}
var _ = { animateHistoryBrowsing: false, animationSelector: '[class*="transition-"]', animationScope: "html", cache: true, containers: ["#swup"], hooks: {}, ignoreVisit: (t, { el: e } = {}) => !(e == null || !e.closest("[data-no-swup]")), linkSelector: "a[href]", linkToSelf: "scroll", native: false, plugins: [], resolveUrl: (t) => t, requestHeaders: { "X-Requested-With": "swup", Accept: "text/html, application/xhtml+xml" }, skipPopStateHandling: (t) => {
  var e;
  return ((e = t.state) == null ? undefined : e.source) !== "swup";
}, timeout: 0 };

class F {
  get currentPageUrl() {
    return this.location.url;
  }
  constructor(t = {}) {
    var e, s;
    this.version = "4.10.0", this.options = undefined, this.defaults = _, this.plugins = [], this.visit = undefined, this.cache = undefined, this.hooks = undefined, this.classes = undefined, this.location = l.fromUrl(window.location.href), this.currentHistoryIndex = undefined, this.clickDelegate = undefined, this.navigating = false, this.onVisitEnd = undefined, this.use = D, this.unuse = M, this.findPlugin = W, this.log = () => {}, this.navigate = V, this.performNavigation = I, this.createVisit = S, this.delegateEvent = a, this.fetchPage = u, this.awaitAnimations = P, this.renderPage = O, this.replaceContent = q, this.animatePageIn = N, this.animatePageOut = T, this.scrollToContent = R, this.getAnchorElement = C, this.getCurrentUrl = n, this.resolveUrl = j, this.isSameResolvedUrl = B, this.options = i({}, this.defaults, t), this.handleLinkClick = this.handleLinkClick.bind(this), this.handlePopState = this.handlePopState.bind(this), this.cache = new d(this), this.classes = new k(this), this.hooks = new E(this), this.visit = this.createVisit({ to: "" }), this.currentHistoryIndex = (e = (s = window.history.state) == null ? undefined : s.index) != null ? e : 1, this.enable();
  }
  async enable() {
    var t;
    const { linkSelector: e } = this.options;
    this.clickDelegate = this.delegateEvent(e, "click", this.handleLinkClick), window.addEventListener("popstate", this.handlePopState), this.options.animateHistoryBrowsing && (window.history.scrollRestoration = "manual"), this.options.native = this.options.native && !!document.startViewTransition, this.options.plugins.forEach((t) => this.use(t));
    for (const [t, e] of Object.entries(this.options.hooks)) {
      const [i, s] = this.hooks.parseName(t);
      this.hooks.on(i, e, s);
    }
    ((t = window.history.state) == null ? undefined : t.source) !== "swup" && r(null, { index: this.currentHistoryIndex }), await w(), await this.hooks.call("enable", undefined, undefined, () => {
      const t = document.documentElement;
      t.classList.add("swup-enabled"), t.classList.toggle("swup-native", this.options.native);
    });
  }
  async destroy() {
    this.clickDelegate.destroy(), window.removeEventListener("popstate", this.handlePopState), this.cache.clear(), this.plugins.forEach((t) => this.unuse(t)), await this.hooks.call("disable", undefined, undefined, () => {
      const t = document.documentElement;
      t.classList.remove("swup-enabled"), t.classList.remove("swup-native");
    }), this.hooks.clear();
  }
  shouldIgnoreVisit(t, { el: e, event: i } = {}) {
    const { origin: s, url: n, hash: o } = l.fromUrl(t);
    return s !== window.location.origin || !(!e || !this.triggerWillOpenNewWindow(e)) || !!this.options.ignoreVisit(n + o, { el: e, event: i });
  }
  handleLinkClick(t) {
    const e = t.delegateTarget, { href: i, url: s, hash: n } = l.fromElement(e);
    if (this.shouldIgnoreVisit(i, { el: e, event: t }))
      return;
    if (this.navigating && s === this.visit.to.url)
      return void t.preventDefault();
    const o = this.createVisit({ to: s, hash: n, el: e, event: t });
    t.metaKey || t.ctrlKey || t.shiftKey || t.altKey ? this.hooks.callSync("link:newtab", o, { href: i }) : t.button === 0 && this.hooks.callSync("link:click", o, { el: e, event: t }, () => {
      var e;
      const i = (e = o.from.url) != null ? e : "";
      t.preventDefault(), s && s !== i ? this.isSameResolvedUrl(s, i) || this.performNavigation(o) : n ? this.hooks.callSync("link:anchor", o, { hash: n }, () => {
        r(s + n), this.scrollToContent(o);
      }) : this.hooks.callSync("link:self", o, undefined, () => {
        this.options.linkToSelf === "navigate" ? this.performNavigation(o) : (r(s), this.scrollToContent(o));
      });
    });
  }
  handlePopState(t) {
    var e, i, s, o;
    const r = (e = (i = t.state) == null ? undefined : i.url) != null ? e : window.location.href;
    if (this.options.skipPopStateHandling(t))
      return;
    if (this.isSameResolvedUrl(n(), this.location.url))
      return;
    const { url: a, hash: h } = l.fromUrl(r), c = this.createVisit({ to: a, hash: h, event: t });
    c.history.popstate = true;
    const u = (s = (o = t.state) == null ? undefined : o.index) != null ? s : 0;
    u && u !== this.currentHistoryIndex && (c.history.direction = u - this.currentHistoryIndex > 0 ? "forwards" : "backwards", this.currentHistoryIndex = u), c.animation.animate = false, c.scroll.reset = false, c.scroll.target = false, this.options.animateHistoryBrowsing && !t.hasUAVisualTransition && (c.animation.animate = true, c.scroll.reset = true), this.hooks.callSync("history:popstate", c, { event: t }, () => {
      this.performNavigation(c);
    });
  }
  triggerWillOpenNewWindow(t) {
    return !!t.matches('[download], [target="_blank"]');
  }
}

// node_modules/.deno/@swup+plugin@4.0.0/node_modules/@swup/plugin/dist/index.modern.js
function r2() {
  return r2 = Object.assign ? Object.assign.bind() : function(r) {
    for (var n = 1;n < arguments.length; n++) {
      var e = arguments[n];
      for (var t in e)
        Object.prototype.hasOwnProperty.call(e, t) && (r[t] = e[t]);
    }
    return r;
  }, r2.apply(this, arguments);
}
var n2 = (r) => String(r).split(".").map((r) => String(parseInt(r || "0", 10))).concat(["0", "0"]).slice(0, 3).join(".");

class e {
  constructor() {
    this.isSwupPlugin = true, this.swup = undefined, this.version = undefined, this.requires = {}, this.handlersToUnregister = [];
  }
  mount() {}
  unmount() {
    this.handlersToUnregister.forEach((r) => r()), this.handlersToUnregister = [];
  }
  _beforeMount() {
    if (!this.name)
      throw new Error("You must define a name of plugin when creating a class.");
  }
  _afterUnmount() {}
  _checkRequirements() {
    return typeof this.requires != "object" || Object.entries(this.requires).forEach(([r, e]) => {
      if (!function(r, e, t) {
        const s = function(r, n) {
          var e;
          if (r === "swup")
            return (e = n.version) != null ? e : "";
          {
            var t;
            const e = n.findPlugin(r);
            return (t = e == null ? undefined : e.version) != null ? t : "";
          }
        }(r, t);
        return !!s && ((r, e) => e.every((e) => {
          const [, t, s] = e.match(/^([\D]+)?(.*)$/) || [];
          var o, i;
          return ((r, n) => {
            const e = { "": (r) => r === 0, ">": (r) => r > 0, ">=": (r) => r >= 0, "<": (r) => r < 0, "<=": (r) => r <= 0 };
            return (e[n] || e[""])(r);
          })((i = s, o = n2(o = r), i = n2(i), o.localeCompare(i, undefined, { numeric: true })), t || ">=");
        }))(s, e);
      }(r, e = Array.isArray(e) ? e : [e], this.swup)) {
        const n = `${r} ${e.join(", ")}`;
        throw new Error(`Plugin version mismatch: ${this.name} requires ${n}`);
      }
    }), true;
  }
  on(r, n, e = {}) {
    var t;
    n = !(t = n).name.startsWith("bound ") || t.hasOwnProperty("prototype") ? n.bind(this) : n;
    const s = this.swup.hooks.on(r, n, e);
    return this.handlersToUnregister.push(s), s;
  }
  once(n, e, t = {}) {
    return this.on(n, e, r2({}, t, { once: true }));
  }
  before(n, e, t = {}) {
    return this.on(n, e, r2({}, t, { before: true }));
  }
  replace(n, e, t = {}) {
    return this.on(n, e, r2({}, t, { replace: true }));
  }
  off(r, n) {
    return this.swup.hooks.off(r, n);
  }
}

// node_modules/.deno/compute-scroll-into-view@3.1.1/node_modules/compute-scroll-into-view/dist/index.js
var t = (t) => typeof t == "object" && t != null && t.nodeType === 1;
var e2 = (t, e) => (!e || t !== "hidden") && (t !== "visible" && t !== "clip");
var n3 = (t, n) => {
  if (t.clientHeight < t.scrollHeight || t.clientWidth < t.scrollWidth) {
    const o = getComputedStyle(t, null);
    return e2(o.overflowY, n) || e2(o.overflowX, n) || ((t) => {
      const e = ((t) => {
        if (!t.ownerDocument || !t.ownerDocument.defaultView)
          return null;
        try {
          return t.ownerDocument.defaultView.frameElement;
        } catch (t) {
          return null;
        }
      })(t);
      return !!e && (e.clientHeight < t.scrollHeight || e.clientWidth < t.scrollWidth);
    })(t);
  }
  return false;
};
var o2 = (t, e, n, o, l, r, i, s) => r < t && i > e || r > t && i < e ? 0 : r <= t && s <= n || i >= e && s >= n ? r - t - o : i > e && s < n || r < t && s > n ? i - e + l : 0;
var l2 = (t) => {
  const e = t.parentElement;
  return e == null ? t.getRootNode().host || null : e;
};
var r3 = (e, r) => {
  var i, s, d, h;
  if (typeof document == "undefined")
    return [];
  const { scrollMode: c, block: f, inline: u, boundary: a, skipOverflowHiddenElements: g } = r, p = typeof a == "function" ? a : (t) => t !== a;
  if (!t(e))
    throw new TypeError("Invalid target");
  const m = document.scrollingElement || document.documentElement, w = [];
  let W = e;
  for (;t(W) && p(W); ) {
    if (W = l2(W), W === m) {
      w.push(W);
      break;
    }
    W != null && W === document.body && n3(W) && !n3(document.documentElement) || W != null && n3(W, g) && w.push(W);
  }
  const b = (s = (i = window.visualViewport) == null ? undefined : i.width) != null ? s : innerWidth, H = (h = (d = window.visualViewport) == null ? undefined : d.height) != null ? h : innerHeight, { scrollX: y, scrollY: M } = window, { height: v, width: E, top: x, right: C, bottom: I, left: R } = e.getBoundingClientRect(), { top: T, right: B, bottom: F, left: V } = ((t) => {
    const e = window.getComputedStyle(t);
    return { top: parseFloat(e.scrollMarginTop) || 0, right: parseFloat(e.scrollMarginRight) || 0, bottom: parseFloat(e.scrollMarginBottom) || 0, left: parseFloat(e.scrollMarginLeft) || 0 };
  })(e);
  let k = f === "start" || f === "nearest" ? x - T : f === "end" ? I + F : x + v / 2 - T + F, D = u === "center" ? R + E / 2 - V + B : u === "end" ? C + B : R - V;
  const L = [];
  for (let t = 0;t < w.length; t++) {
    const e = w[t], { height: l, width: r, top: i, right: s, bottom: d, left: h } = e.getBoundingClientRect();
    if (c === "if-needed" && x >= 0 && R >= 0 && I <= H && C <= b && (e === m && !n3(e) || x >= i && I <= d && R >= h && C <= s))
      return L;
    const a = getComputedStyle(e), g = parseInt(a.borderLeftWidth, 10), p = parseInt(a.borderTopWidth, 10), W = parseInt(a.borderRightWidth, 10), T = parseInt(a.borderBottomWidth, 10);
    let B = 0, F = 0;
    const V = "offsetWidth" in e ? e.offsetWidth - e.clientWidth - g - W : 0, S = "offsetHeight" in e ? e.offsetHeight - e.clientHeight - p - T : 0, X = "offsetWidth" in e ? e.offsetWidth === 0 ? 0 : r / e.offsetWidth : 0, Y = "offsetHeight" in e ? e.offsetHeight === 0 ? 0 : l / e.offsetHeight : 0;
    if (m === e)
      B = f === "start" ? k : f === "end" ? k - H : f === "nearest" ? o2(M, M + H, H, p, T, M + k, M + k + v, v) : k - H / 2, F = u === "start" ? D : u === "center" ? D - b / 2 : u === "end" ? D - b : o2(y, y + b, b, g, W, y + D, y + D + E, E), B = Math.max(0, B + M), F = Math.max(0, F + y);
    else {
      B = f === "start" ? k - i - p : f === "end" ? k - d + T + S : f === "nearest" ? o2(i, d, l, p, T + S, k, k + v, v) : k - (i + l / 2) + S / 2, F = u === "start" ? D - h - g : u === "center" ? D - (h + r / 2) + V / 2 : u === "end" ? D - s + W + V : o2(h, s, r, g, W + V, D, D + E, E);
      const { scrollLeft: t, scrollTop: n } = e;
      B = Y === 0 ? 0 : Math.max(0, Math.min(n + B / Y, e.scrollHeight - l / Y + S)), F = X === 0 ? 0 : Math.max(0, Math.min(t + F / X, e.scrollWidth - r / X + V)), k += n - B, D += t - F;
    }
    L.push({ el: e, top: B, left: F });
  }
  return L;
};

// node_modules/.deno/@swup+scroll-plugin@4.0.0/node_modules/@swup/scroll-plugin/dist/index.modern.js
function e3() {
  return e3 = Object.assign ? Object.assign.bind() : function(t) {
    for (var o = 1;o < arguments.length; o++) {
      var e = arguments[o];
      for (var s in e)
        ({}).hasOwnProperty.call(e, s) && (t[s] = e[s]);
    }
    return t;
  }, e3.apply(null, arguments);
}
var s2 = (t, o = document) => Array.from(o.querySelectorAll(t));

class l3 extends e {
  constructor(t = {}) {
    super(), this.name = "SwupScrollPlugin", this.requires = { swup: ">=4.2.0" }, this.defaults = { doScrollingRightAway: false, animateScroll: { betweenPages: true, samePageWithHash: true, samePage: true }, getAnchorElement: undefined, offset: 0, scrollContainers: "[data-swup-scroll-container]", shouldResetScrollPosition: () => true, markScrollTarget: false, scrollFunction: undefined }, this.options = undefined, this.cachedScrollPositions = {}, this.previousScrollRestoration = undefined, this.currentCacheKey = undefined, this.getAnchorElement = (t = "") => typeof this.options.getAnchorElement == "function" ? this.options.getAnchorElement(t) : this.swup.getAnchorElement(t), this.getOffset = (t, o, e) => {
      let s;
      return s = typeof this.options.offset == "function" ? this.options.offset(t, o, e) : this.options.offset, typeof s == "object" && typeof s.top == "number" && typeof s.left == "number" ? s : { top: parseInt(String(s != null ? s : ""), 10) || 0, left: 0 };
    }, this.onBeforeLinkToSelf = (t) => {
      t.scroll.animate = this.shouldAnimate("samePage");
    }, this.handleScrollToTop = (t) => (this.scrollTo({ top: 0, left: 0 }, t.scroll.animate), true), this.onBeforeLinkToAnchor = (t) => {
      t.scroll.animate = this.shouldAnimate("samePageWithHash");
    }, this.handleScrollToAnchor = (t, { hash: o }) => this.maybeScrollToAnchor(o, t.scroll.animate), this.onBeforeVisitStart = (t) => {
      t.scroll.scrolledToContent = false, t.scroll.animate = this.shouldAnimate("betweenPages");
    }, this.onVisitStart = (t) => {
      var o;
      this.cacheScrollPositions(t.from.url), this.maybeResetScrollPositions(t);
      const e = (o = t.scroll.target) != null ? o : t.to.hash;
      t.scroll.animate && this.options.doScrollingRightAway && !e && this.doScrollingBetweenPages(t);
    }, this.handleScrollToContent = (t) => {
      t.scroll.scrolledToContent || this.doScrollingBetweenPages(t), this.restoreScrollContainers(t.to.url);
    }, this.doScrollingBetweenPages = (t) => {
      var o;
      if (t.history.popstate && !t.animation.animate)
        return;
      const e = (o = t.scroll.target) != null ? o : t.to.hash;
      if (e && this.maybeScrollToAnchor(e, t.scroll.animate))
        return;
      if (!t.scroll.reset)
        return;
      const s = this.getCachedScrollPositions(t.to.url), { top: l = 0, left: r = 0 } = (s == null ? undefined : s.window) || { top: 0, left: 0 };
      requestAnimationFrame(() => this.scrollTo({ top: l, left: r }, t.scroll.animate)), t.scroll.scrolledToContent = true;
    }, this.maybeResetScrollPositions = (t) => {
      const { popstate: o } = t.history, { url: e } = t.to, { el: s } = t.trigger;
      o || s && !this.options.shouldResetScrollPosition(s) || this.resetScrollPositions(e);
    }, this.options = e3({}, this.defaults, t);
  }
  mount() {
    const t = this.swup;
    t.hooks.create("scroll:start"), t.hooks.create("scroll:end"), t.scrollTo = this.scrollTo.bind(this), this.previousScrollRestoration = window.history.scrollRestoration, t.options.animateHistoryBrowsing && (window.history.scrollRestoration = "manual"), this.updateScrollTarget = this.updateScrollTarget.bind(this), this.options.markScrollTarget && (window.addEventListener("popstate", this.updateScrollTarget), window.addEventListener("hashchange", this.updateScrollTarget), this.on("page:view", this.updateScrollTarget), this.on("link:anchor", this.updateScrollTarget), this.on("link:self", this.updateScrollTarget), this.updateScrollTarget()), this.before("visit:start", this.onBeforeVisitStart, { priority: -1 }), this.on("visit:start", this.onVisitStart, { priority: 1 }), this.replace("content:scroll", this.handleScrollToContent), this.before("link:self", this.onBeforeLinkToSelf, { priority: -1 }), this.replace("scroll:top", this.handleScrollToTop), this.before("link:anchor", this.onBeforeLinkToAnchor, { priority: -1 }), this.replace("scroll:anchor", this.handleScrollToAnchor);
  }
  unmount() {
    super.unmount(), this.previousScrollRestoration && (window.history.scrollRestoration = this.previousScrollRestoration), window.removeEventListener("popstate", this.updateScrollTarget), window.removeEventListener("hashchange", this.updateScrollTarget), this.cachedScrollPositions = {}, delete this.swup.scrollTo;
  }
  shouldAnimate(t) {
    return typeof this.options.animateScroll == "boolean" ? this.options.animateScroll : this.options.animateScroll[t];
  }
  maybeScrollToAnchor(t, o = false) {
    if (!t)
      return false;
    const e = this.getAnchorElement(t);
    return e ? e instanceof Element ? (this.scrollElementIntoView(e, o), true) : (console.warn(`Anchor target ${t} is not a DOM node`), false) : (console.warn(`Anchor target ${t} not found`), false);
  }
  cacheScrollPositions(t) {
    const o = this.swup.resolveUrl(t), e = s2(this.options.scrollContainers).map((t) => ({ top: t.scrollTop, left: t.scrollLeft })), l = { window: { top: window.scrollY, left: window.scrollX }, containers: e };
    this.cachedScrollPositions[o] = l;
  }
  resetScrollPositions(t) {
    const o = this.swup.resolveUrl(t);
    delete this.cachedScrollPositions[o];
  }
  getCachedScrollPositions(t) {
    const o = this.swup.resolveUrl(t);
    return this.cachedScrollPositions[o];
  }
  restoreScrollContainers(t) {
    const o = this.getCachedScrollPositions(t);
    o && o.containers.length !== 0 && s2(this.options.scrollContainers).forEach((t, e) => {
      const s = o.containers[e];
      s != null && (t.scrollTop = s.top, t.scrollLeft = s.left);
    });
  }
  updateScrollTarget() {
    var t;
    const { hash: o } = window.location, e = document.querySelector("[data-swup-scroll-target]");
    let s = this.getAnchorElement(o);
    s instanceof HTMLBodyElement && (s = null), e !== s && (e == null || e.removeAttribute("data-swup-scroll-target"), (t = s) == null || t.setAttribute("data-swup-scroll-target", ""));
  }
  getRootScrollContainer() {
    return document.scrollingElement instanceof HTMLElement ? document.scrollingElement : document.documentElement;
  }
  scrollTo(t, o = true, e) {
    var s;
    const l = this.swup.createVisit({ to: this.swup.location.url }), { top: r = 0, left: n = 0 } = typeof t == "number" ? { top: t } : t;
    e != null || (e = this.getRootScrollContainer()), ((s = this.options.scrollFunction) != null ? s : this.applyScroll)(e, r, n, o, () => this.swup.hooks.callSync("scroll:start", l, undefined), () => this.swup.hooks.callSync("scroll:end", l, undefined));
  }
  applyScroll(t, o, e, s, l, r) {
    const n = t instanceof HTMLHtmlElement || t instanceof HTMLBodyElement ? window : t;
    l(), n.addEventListener("scrollend", r, { once: true }), n.addEventListener("wheel", () => {
      t.scrollTo({ top: t.scrollTop, left: t.scrollLeft, behavior: "instant" });
    }, { once: true }), t.scrollTo({ top: o, left: e, behavior: s ? "smooth" : "instant" });
  }
  scrollElementIntoView(t, e = false) {
    r3(t, { scrollMode: "always", block: "start", inline: "start" }).forEach(({ top: o, left: s, el: l }) => {
      const { top: r = 0, left: n = 0 } = this.getOffset(t, l, { top: o, left: s });
      this.scrollTo({ top: o - r, left: s - n }, e, l);
    });
  }
}
export {
  F as Swup,
  l3 as SwupScrollPlugin
};
