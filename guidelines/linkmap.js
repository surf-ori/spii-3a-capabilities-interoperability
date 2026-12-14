/* SPII 3A guidelines: internal links and the link map.
   SPIILinkMap.enhance(docEl)  -> model: gives every part, section and recommendation an anchor,
                                  turns references such as "G1.2", "F3" or "section 7" into internal
                                  links, marks links as internal or external, and returns the graph.
   SPIILinkMap.mount(el, model, opts) -> api: draws the graph (SVG, own small force layout, no
                                  library) with filters, search, highlighting and tooltips.
   No dependencies. Used by index.html (side map) and map.html (embeddable map). */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var REF = /\b(G[1-4]\.[1-9]|G[1-4]|F[1-3]|A1|IR[1-4])\b|\b(Part\s+[ABC])\b|\b([Ss]ections?\s+)(\d{1,2}(?:\.\d)?)\b/g;
  var PART_NAME = { A: "Part A · Context", B: "Part B · FAIR metadata", C: "Part C · Between tools", R: "References" };

  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function txt(el) { return (el.textContent || "").replace(/\s+/g, " ").trim(); }
  function cut(s, n) { return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------- 1. Anchors, internal links, the graph model ----------
  function enhance(doc) {
    var units = [], byKey = {}, cur = { part: null, sec: null, group: null };
    function add(u) { units.push(u); byKey[u.key] = u; u.el.setAttribute("data-lmunit", u.key); return u; }
    var partSeen = 0;
    doc.querySelectorAll("h1,h2,h3,li").forEach(function (el) {
      var t = txt(el), m;
      if (/^H[123]$/.test(el.tagName) && !el.id) el.id = slug(t);
      if (el.tagName === "H1") {
        m = t.match(/^Part ([ABC])\.\s*(.*)$/);
        if (m) { partSeen++; cur.part = add({ key: "Part " + m[1], label: "Part " + m[1], title: m[2], kind: "part", part: m[1], el: el, id: el.id }); cur.sec = cur.group = null; }
      } else if (el.tagName === "H2") {
        m = t.match(/^(\d{1,2})\.\s+(.*)$/);
        if (m) { cur.sec = add({ key: "§" + m[1], label: "§" + m[1], title: m[2], kind: "section", part: cur.part ? cur.part.part : "A", parent: cur.part && cur.part.key, el: el, id: el.id }); cur.group = null; }
        else if (/^References$/i.test(t)) { cur.part = null; cur.sec = add({ key: "Refs", label: "Refs", title: "References", kind: "section", part: "R", el: el, id: el.id }); cur.group = null; }
      } else if (el.tagName === "H3") {
        var p = cur.sec ? cur.sec.part : "A";
        if ((m = t.match(/^(\d{1,2}\.\d)\s+(.*)$/))) cur.group = add({ key: "§" + m[1], label: "§" + m[1], title: m[2], kind: "sub", part: p, parent: cur.sec && cur.sec.key, el: el, id: el.id });
        else if ((m = t.match(/^(F[1-3]|A1|IR[1-4])\.\s+(.*)$/))) cur.group = add({ key: m[1], label: m[1], title: m[2], kind: "rec", part: "B", parent: cur.sec && cur.sec.key, el: el, id: el.id });
        else if ((m = t.match(/^(G[1-4])\.\s+(.*)$/))) cur.group = add({ key: m[1], label: m[1], title: m[2], kind: "group", part: "C", parent: cur.sec && cur.sec.key, el: el, id: el.id });
      } else if (el.tagName === "LI") {
        var s = el.firstElementChild;
        if (s && s.tagName === "P") s = s.firstElementChild;
        if (s && s.tagName === "STRONG" && !txt(el).indexOf(txt(s)) && (m = txt(s).match(/^(G[1-4]\.[1-9])\s+(.*?)\s*\((critical|important|useful)\)\.?$/))) {
          el.id = m[1].toLowerCase().replace(".", "-");
          s.setAttribute("data-lmlabel", "");
          add({ key: m[1], label: m[1], title: m[2], level: m[3], kind: "rec", part: "C", parent: cur.group && cur.group.key, el: el, id: el.id });
        }
      }
    });
    units.forEach(function (u) { u.desc = cut(describe(u), 230); effortAndLevels(u); });

    // references in the text become internal links
    var walker = document.createTreeWalker(doc, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        for (var p = n.parentNode; p && p !== doc; p = p.parentNode) {
          if (/^(A|CODE|PRE|H1|H2|H3|SCRIPT)$/.test(p.tagName) || (p.hasAttribute && p.hasAttribute("data-lmlabel"))) return NodeFilter.FILTER_REJECT;
        }
        REF.lastIndex = 0;
        return REF.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var own = ownerUnit(n.parentNode), s = n.nodeValue, frag = document.createDocumentFragment(), last = 0, m, any = false;
      REF.lastIndex = 0;
      while ((m = REF.exec(s))) {
        var key, label = m[0], pre = "";
        if (m[1]) key = m[1];
        else if (m[2]) key = m[2].replace(/\s+/, " ");
        else { key = "§" + m[4]; pre = m[3]; label = m[4]; }
        var u = byKey[key];
        if (!u || (own && own.key === key)) continue;
        frag.appendChild(document.createTextNode(s.slice(last, m.index) + pre));
        var a = document.createElement("a");
        a.href = "#" + u.id; a.textContent = label; a.setAttribute("data-lmref", key);
        a.title = u.label + " · " + u.title;
        frag.appendChild(a); last = m.index + m[0].length; any = true;
      }
      if (!any) return;
      frag.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });

    // links: internal or external, and the edges of the graph
    var ext = {}, extList = [], edges = {}, current = null;
    var all = doc.querySelectorAll("h1,h2,h3,li,a");
    all.forEach(function (el) {
      if (/^H[123]$/.test(el.tagName)) { if (el.hasAttribute("data-lmunit")) current = byKey[el.getAttribute("data-lmunit")]; else if (el.tagName !== "H3") current = null; return; }
      if (el.tagName !== "A") return;
      var href = el.getAttribute("href") || "", li = el.closest("li[data-lmunit]"), owner = li ? byKey[li.getAttribute("data-lmunit")] : current;
      if (href.charAt(0) === "#") {
        el.classList.add("lnk-int");
        var tk = el.getAttribute("data-lmref") || keyForId(href.slice(1));
        if (owner && tk && byKey[tk] && tk !== owner.key) addEdge(owner.key, tk, "ref");
        return;
      }
      el.classList.add("lnk-ext");
      if (!/^https?:/.test(href)) return;
      var k = href.replace(/\/$/, ""), host = hostOf(href);
      if (!ext[k]) { ext[k] = { key: "x:" + k, url: href, host: host, label: niceLabel(el, href), kind: "ext", part: "X", cites: [] }; extList.push(ext[k]); }
      else if (/^https?:/.test(ext[k].label) && !/^https?:/.test(txt(el))) ext[k].label = niceLabel(el, href);
      if (owner) { if (ext[k].cites.indexOf(owner.key) < 0) ext[k].cites.push(owner.key); addEdge(owner.key, ext[k].key, owner.key === "Refs" ? "refs" : "ext"); }
    });
    function keyForId(id) { for (var i = 0; i < units.length; i++) if (units[i].id === id) return units[i].key; return null; }
    function addEdge(a, b, type) { var k = a + "|" + b; if (edges[k]) edges[k].w++; else edges[k] = { s: a, t: b, type: type, w: 1 }; }
    units.forEach(function (u) { if (u.parent && byKey[u.parent]) addEdge(u.parent, u.key, "tree"); });
    var list = Object.keys(edges).map(function (k) { return edges[k]; });
    return { units: units, byKey: byKey, ext: extList, edges: list, doc: doc };

    function ownerUnit(el) {
      var li = el.closest && el.closest("li[data-lmunit]"); if (li) return byKey[li.getAttribute("data-lmunit")];
      return null;
    }
    // Effort (① file, ② template, ③ server, ④ code) and levels (critical, important, useful) of a
    // recommendation, read from its own text: the "(critical)" in its label, or the "Critical:" and
    // "Effort:" items below a Part B heading.
    function effortAndLevels(u) {
      u.effort = []; u.levels = u.level ? [u.level] : [];
      if (u.kind !== "rec") return;
      var texts = [];
      if (u.el.tagName === "LI") texts.push(txt(u.el));
      else for (var n = u.el.nextElementSibling; n && !/^H[123]$/.test(n.tagName); n = n.nextElementSibling) {
        n.querySelectorAll ? n.querySelectorAll("li").forEach(function (li) { texts.push(txt(li)); }) : 0;
        if (n.tagName === "P") texts.push(txt(n));
      }
      texts.forEach(function (s) {
        var lv = s.match(/^(Critical|Important|Useful)\b/); if (lv && u.levels.indexOf(lv[1].toLowerCase()) < 0) u.levels.push(lv[1].toLowerCase());
        var i = s.search(/Effort:/); if (i < 0) return;
        var e = s.slice(i + 7).split(/(?:Check:|Sources:|Notes:)/)[0], d = [];
        e.replace(/[①②③④]/g, function (c) { d.push("①②③④".indexOf(c) + 1); return c; });
        if (/[①②③④](?:\s*\([^)]*\))?\s*(?:–|-|to)\s*[①②③④]/.test(e) && d.length >= 2) for (var k = Math.min.apply(null, d); k <= Math.max.apply(null, d); k++) d.push(k);
        d.forEach(function (k) { if (u.effort.indexOf(k) < 0) u.effort.push(k); });
      });
      u.effort.sort();
      if (!u.level) ["critical", "important", "useful"].some(function (l) { if (u.levels.indexOf(l) >= 0) { u.level = l; return true; } });
    }
    function describe(u) {
      if (u.el.tagName === "LI") { var c = u.el.cloneNode(true), l = c.querySelector("[data-lmlabel]"); if (l) l.remove(); return txt(c); }
      var out = "", n = u.el.nextElementSibling;
      while (n && !/^H[123]$/.test(n.tagName) && out.length < 260) { out += " " + txt(n); n = n.nextElementSibling; }
      return out.trim();
    }
  }
  function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; } }
  function niceLabel(a, href) {
    var t = txt(a);
    if (t && !/^https?:\/\//.test(t) && t.length < 80) return t;
    try { var x = new URL(href); return (x.hostname.replace(/^www\./, "") + x.pathname.replace(/\/$/, "")).slice(0, 60); } catch (e) { return href; }
  }

  // ---------- 2. The map ----------
  var GEAR = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
  var PART_POS = { A: [-260, -170], B: [250, -170], C: [0, 190], R: [0, -10] };
  function mount(host, model, opts) {
    opts = opts || {};
    var show = { A: true, B: true, C: true, X: true, refs: false, tree: true, critical: true, important: true, useful: true, e1: true, e2: true, e3: true, e4: true };
    var CIRC = ["", "①", "②", "③", "④"], EFFORT = ["", "a file", "the page template", "the server configuration", "code"];
    var nodes = [], idx = {};
    model.units.forEach(function (u) { var n = { key: u.key, u: u, kind: u.kind, part: u.part, label: u.label }; idx[u.key] = n; nodes.push(n); });
    model.ext.forEach(function (e) { var n = { key: e.key, e: e, kind: "ext", part: "X", label: e.label }; idx[e.key] = n; nodes.push(n); });
    var links = model.edges.filter(function (l) { return idx[l.s] && idx[l.t]; }).map(function (l) { return { s: idx[l.s], t: idx[l.t], type: l.type, w: l.w }; });
    nodes.forEach(function (n) { n.adj = []; n.deg = 0; });
    links.forEach(function (l) { l.s.adj.push(l); l.t.adj.push(l); if (l.type !== "tree") { l.s.deg++; l.t.deg++; } });
    // Settings: kept per viewer in this browser
    var DEF = { spacing: 1, size: 1.35, bylinks: true, palette: "okabe", tint: true, labId: true, labName: false, labLevel: false, labEffort: false, dotEffort: false, labAll: false };
    var cfg = {}, saved = {}; try { saved = JSON.parse(localStorage.getItem("spii3a-mapcfg") || "{}") || {}; } catch (e) {}
    Object.keys(DEF).forEach(function (k) { cfg[k] = saved[k] !== undefined && typeof saved[k] === typeof DEF[k] ? saved[k] : DEF[k]; });
    function saveCfg() { try { localStorage.setItem("spii3a-mapcfg", JSON.stringify(cfg)); } catch (e) {} }
    function radius(n) {
      var base = n.kind === "part" ? 11 : n.kind === "section" ? 7.5 : (n.kind === "group" || n.kind === "sub") ? 6.5 : n.kind === "rec" ? 5 : 3.6;
      var cnt = n.kind === "ext" ? n.e.cites.length : n.deg;
      var grow = cfg.bylinks ? Math.sqrt(cnt) * (n.kind === "ext" ? 1.3 : 0.9) : 0;
      return Math.min(base + grow, 18) * cfg.size;
    }
    nodes.forEach(function (n) { n.r = radius(n); });
    layout(nodes, links, cfg.spacing);

    host.classList.add("lm");
    host.innerHTML =
      '<div class="lm-tools" role="group" aria-label="Filter the map">' +
        chip("A", "Part A") + chip("B", "Part B") + chip("C", "Part C") + chip("X", "Sources ↗") + chip("tree", "Structure") + chip("refs", "Reference list") +
        '<input class="lm-search" type="search" placeholder="Search, e.g. G3 or DCAT" aria-label="Search the map">' +
        (opts.gear ? '' : '<button type="button" class="lm-gear" aria-label="Map settings" aria-expanded="false">' + GEAR + '</button>') +
        '<span class="lm-row2" role="group" aria-label="Filter recommendations by level and effort">' +
          chip("critical", "critical") + chip("important", "important") + chip("useful", "useful") + '<span class="lm-sep" aria-hidden="true"></span>' +
          chip("e1", "① file") + chip("e2", "② template") + chip("e3", "③ server") + chip("e4", "④ code") + '</span>' +
      '</div>' +
      '<div class="lm-stage"><svg class="lm-svg" role="img" aria-label="Map of the links in the guidelines"><defs class="lm-defs"></defs><g class="lm-view"><g class="lm-edges"></g><g class="lm-nodes"></g></g></svg>' +
        '<div class="lm-zoom"><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="fit" aria-label="Fit the map">⤢</button></div>' +
        '<div class="lm-tip" role="status" hidden></div>' + settingsHTML() + '</div>' +
      '<div class="lm-legend" role="group" aria-label="Legend: click an item to highlight it on the map">' +
        lg("pA", '<i class="lm-dot lm-pA"></i>Part A') + lg("pB", '<i class="lm-dot lm-pB"></i>Part B') + lg("pC", '<i class="lm-dot lm-pC"></i>Part C') + lg("pX", '<i class="lm-dot lm-pX"></i>Source ↗') +
        lg("eref", '<i class="lm-ln lm-lref"></i>refers to') + lg("eext", '<i class="lm-ln lm-lext"></i>cites') +
        '<span class="lm-lgbreak"></span>' +
        lg("lv-critical", '<i class="lm-dot lm-pC"></i>critical') + lg("lv-important", '<i class="lm-dot lm-pC lm-lv-important"></i>important') + lg("lv-useful", '<i class="lm-dot lm-pC lm-lv-useful"></i>useful') +
        lg("ef-1", '<b class="lm-ef">①</b>file') + lg("ef-2", '<b class="lm-ef">②</b>template') + lg("ef-3", '<b class="lm-ef">③</b>server') + lg("ef-4", '<b class="lm-ef">④</b>code') + '</div>';
    function lg(k, html) { return '<button type="button" class="lm-lg" data-hl="' + k + '" aria-pressed="false">' + html + '</button>'; }
    function settingsHTML() {
      function rng(k, label, min, max, step) { return '<label class="lm-row"><span>' + label + '</span><input type="range" data-c="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + cfg[k] + '"></label>'; }
      function chk(k, label) { return '<label class="lm-row lm-chk"><input type="checkbox" data-c="' + k + '"' + (cfg[k] ? " checked" : "") + '><span>' + label + '</span></label>'; }
      return '<div class="lm-set" role="dialog" aria-label="Map settings" hidden>' +
        '<div class="lm-set-head"><b>Map settings</b><button type="button" class="lm-set-close" aria-label="Close the settings">×</button></div>' +
        '<fieldset><legend>Layout</legend>' + rng("spacing", "Spacing", 0.6, 1.8, 0.1) + rng("size", "Dot size", 0.8, 2.4, 0.1) + chk("bylinks", "Larger dots for more links") + '</fieldset>' +
        '<fieldset><legend>Colour</legend><label class="lm-row"><span>Palette</span><select data-c="palette"><option value="okabe">Okabe–Ito (colour-blind safe)</option><option value="vivid">Vivid</option><option value="mono">Shades of one colour</option></select></label>' +
          chk("tint", "Lighter tint for important and useful") + '</fieldset>' +
        '<fieldset><legend>Labels</legend>' + chk("labId", "Number (G1.2, §7)") + chk("labName", "Name") + chk("labLevel", "Level (critical, important, useful)") + chk("labEffort", "Effort (① file to ④ code)") + chk("dotEffort", "Effort number inside the dot") + chk("labAll", "Show labels on every dot") + '</fieldset>' +
        '<button type="button" class="lm-set-reset">Reset to defaults</button></div>';
    }
    function chip(k, label) { return '<button type="button" class="lm-chip" data-f="' + k + '" aria-pressed="' + show[k] + '">' + label + '</button>'; }

    var svg = host.querySelector(".lm-svg"), view = host.querySelector(".lm-view"), gE = host.querySelector(".lm-edges"), gN = host.querySelector(".lm-nodes"), tip = host.querySelector(".lm-tip"), defs = host.querySelector(".lm-defs");
    var uid = "lm" + Math.random().toString(36).slice(2, 7);
    links.forEach(function (l, i) {
      // each line runs in a colour gradient from the colour of one dot to the other
      var g = document.createElementNS(NS, "linearGradient");
      g.setAttribute("id", uid + "-" + i); g.setAttribute("gradientUnits", "userSpaceOnUse");
      [[0, l.s.part], [1, l.t.part]].forEach(function (s) {
        var st = document.createElementNS(NS, "stop"); st.setAttribute("offset", s[0]); st.setAttribute("style", "stop-color:var(--lm-p" + s[1] + ")"); g.appendChild(st);
      });
      defs.appendChild(g); l.grad = g;
      var p = document.createElementNS(NS, "path");
      p.setAttribute("class", "lm-e lm-e-" + l.type); p.setAttribute("stroke", "url(#" + uid + "-" + i + ")"); l.el = p; gE.appendChild(p);
    });
    nodes.forEach(function (n) {
      var g = document.createElementNS(NS, "g");
      g.setAttribute("class", "lm-n lm-k-" + n.kind + " lm-p" + n.part);
      g.setAttribute("transform", "translate(" + n.x.toFixed(1) + "," + n.y.toFixed(1) + ")");
      g.setAttribute("tabindex", "0"); g.setAttribute("role", "button");
      g.setAttribute("aria-label", n.u ? n.u.label + ": " + n.u.title : "Source: " + n.e.label);
      if (n.u && n.u.level) g.classList.add("lm-lv-" + n.u.level);
      var c = document.createElementNS(NS, "circle"); g.appendChild(c); n.c = c;
      if (n.u && n.u.effort.length) { var ti = document.createElementNS(NS, "text"); ti.setAttribute("class", "lm-in"); ti.setAttribute("dy", "0.35em"); ti.textContent = n.u.effort[0]; g.appendChild(ti); n.ti = ti; }
      if (n.kind !== "ext") { var t = document.createElementNS(NS, "text"); t.setAttribute("class", "lm-lb"); g.appendChild(t); n.t = t; }
      n.el = g; gN.appendChild(g);
      g.addEventListener("mouseenter", function () { hover(n); });
      g.addEventListener("mouseleave", function () { hover(null); });
      g.addEventListener("focus", function () { hover(n); });
      g.addEventListener("blur", function () { hover(null); });
      g.addEventListener("click", function (ev) { ev.stopPropagation(); activate(n); });
      g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); activate(n); } });
    });

    function labelText(n) {
      if (!n.u) return "";
      var p = [];
      if (cfg.labId || (!cfg.labName && !cfg.labLevel)) p.push(n.u.label);
      if (cfg.labName) p.push(cut(n.u.title, 26));
      if (cfg.labLevel && n.u.levels.length) p.push(n.u.levels.join("/"));
      if (cfg.labEffort && n.u.effort.length) p.push(n.u.effort.map(function (k) { return CIRC[k]; }).join(""));
      return p.join(" · ");
    }
    function draw() {
      nodes.forEach(function (n) {
        n.el.setAttribute("transform", "translate(" + n.x.toFixed(1) + "," + n.y.toFixed(1) + ")");
        n.c.setAttribute("r", n.r.toFixed(1));
        if (n.t) { n.t.textContent = labelText(n); n.t.setAttribute("y", (-n.r - 3).toFixed(1)); }
        if (n.ti) n.ti.setAttribute("font-size", Math.max(6, n.r * 1.25).toFixed(1));
      });
      links.forEach(function (l) {
        l.el.setAttribute("d", curve(l));
        l.grad.setAttribute("x1", l.s.x.toFixed(1)); l.grad.setAttribute("y1", l.s.y.toFixed(1));
        l.grad.setAttribute("x2", l.t.x.toFixed(1)); l.grad.setAttribute("y2", l.t.y.toFixed(1));
      });
      host.setAttribute("data-palette", cfg.palette);
      host.classList.toggle("lm-tint", cfg.tint);
      host.classList.toggle("lm-alllabels", cfg.labAll);
      host.classList.toggle("lm-dotef", cfg.dotEffort);
    }
    function relayout() { nodes.forEach(function (n) { n.r = radius(n); }); layout(nodes, links, cfg.spacing); draw(); var f = pinned || cur; if (f && visible(f)) focusView(f); else fit(true); }
    draw();

    // settings
    var set = host.querySelector(".lm-set"), gearBtn = opts.gear || host.querySelector(".lm-gear");
    function openSettings(on) { set.hidden = !on; if (gearBtn) gearBtn.setAttribute("aria-expanded", on); if (on) { var f = set.querySelector("input,select"); if (f) f.focus(); } }
    if (gearBtn) gearBtn.addEventListener("click", function () { openSettings(set.hidden); });
    set.querySelector('[data-c="palette"]').value = cfg.palette;
    set.querySelector(".lm-set-close").addEventListener("click", function () { openSettings(false); if (gearBtn) gearBtn.focus(); });
    set.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { openSettings(false); if (gearBtn) gearBtn.focus(); } });
    var relayTimer = null;
    set.addEventListener("input", function (ev) {
      var k = ev.target.getAttribute("data-c"); if (!k) return;
      cfg[k] = ev.target.type === "checkbox" ? ev.target.checked : ev.target.type === "range" ? parseFloat(ev.target.value) : ev.target.value;
      saveCfg();
      if (k === "spacing" || k === "size" || k === "bylinks") { clearTimeout(relayTimer); relayTimer = setTimeout(relayout, 120); } else { draw(); render(); }
    });
    set.querySelector(".lm-set-reset").addEventListener("click", function () {
      Object.keys(DEF).forEach(function (k) { cfg[k] = DEF[k]; });
      set.querySelectorAll("[data-c]").forEach(function (el) { var k = el.getAttribute("data-c"); if (el.type === "checkbox") el.checked = cfg[k]; else el.value = cfg[k]; });
      saveCfg(); relayout(); render();
    });

    // pan and zoom
    var T = { k: 1, x: 0, y: 0 }, box = bounds();
    function bounds() { var a = [1e9, 1e9, -1e9, -1e9]; nodes.forEach(function (n) { if (!visible(n)) return; a[0] = Math.min(a[0], n.x - n.r); a[1] = Math.min(a[1], n.y - n.r); a[2] = Math.max(a[2], n.x + n.r); a[3] = Math.max(a[3], n.y + n.r); }); return a; }
    function size() { var r = svg.getBoundingClientRect(); return [Math.max(r.width, 50), Math.max(r.height, 50)]; }
    function apply(anim) {
      view.style.transition = anim ? "transform .45s ease" : "none";
      view.style.transformOrigin = "0 0";
      view.style.transform = "translate(" + T.x + "px," + T.y + "px) scale(" + T.k + ")";
      host.classList.toggle("lm-zoomed", T.k > 1.6);
    }
    function fit(anim) {
      box = bounds(); var s = size(), w = box[2] - box[0] + 40, h = box[3] - box[1] + 50;
      T.k = Math.min(s[0] / w, s[1] / h, 2.2); T.x = s[0] / 2 - T.k * (box[0] + box[2]) / 2; T.y = s[1] / 2 - T.k * (box[1] + box[3]) / 2 + 6; apply(anim);
    }
    function zoomAt(f, cx, cy) { var nk = Math.max(0.3, Math.min(6, T.k * f)); T.x = cx - (cx - T.x) * nk / T.k; T.y = cy - (cy - T.y) * nk / T.k; T.k = nk; apply(false); }
    svg.addEventListener("wheel", function (ev) { ev.preventDefault(); var r = svg.getBoundingClientRect(); zoomAt(Math.exp(-ev.deltaY * 0.0015), ev.clientX - r.left, ev.clientY - r.top); }, { passive: false });
    var drag = null, ptrs = {};
    svg.addEventListener("pointerdown", function (ev) { if (ev.target.closest(".lm-n")) return; ptrs[ev.pointerId] = [ev.clientX, ev.clientY]; drag = { x: ev.clientX, y: ev.clientY, tx: T.x, ty: T.y, moved: false }; svg.setPointerCapture(ev.pointerId); });
    svg.addEventListener("pointermove", function (ev) {
      if (!drag) return;
      var ids = Object.keys(ptrs);
      if (ids.length === 2 && ptrs[ev.pointerId]) {
        var o = ptrs[ids[0]], p = ptrs[ids[1]], d0 = Math.hypot(o[0] - p[0], o[1] - p[1]);
        ptrs[ev.pointerId] = [ev.clientX, ev.clientY]; o = ptrs[ids[0]]; p = ptrs[ids[1]];
        var d1 = Math.hypot(o[0] - p[0], o[1] - p[1]), r = svg.getBoundingClientRect();
        if (d0 > 0) zoomAt(d1 / d0, (o[0] + p[0]) / 2 - r.left, (o[1] + p[1]) / 2 - r.top); return;
      }
      ptrs[ev.pointerId] = [ev.clientX, ev.clientY];
      if (Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) > 3) drag.moved = true;
      T.x = drag.tx + ev.clientX - drag.x; T.y = drag.ty + ev.clientY - drag.y; apply(false);
    });
    function up(ev) { delete ptrs[ev.pointerId]; if (drag && !drag.moved && !Object.keys(ptrs).length) { pinned = null; render(); hideTip(); } if (!Object.keys(ptrs).length) drag = null; }
    svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
    host.querySelector(".lm-zoom").addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return; var s = size();
      if (b.dataset.z === "fit") fit(true); else zoomAt(b.dataset.z === "in" ? 1.35 : 1 / 1.35, s[0] / 2, s[1] / 2);
    });

    // filters and search
    host.querySelector(".lm-tools").addEventListener("click", function (ev) {
      var b = ev.target.closest(".lm-chip"); if (!b) return;
      var k = b.dataset.f; show[k] = !show[k]; b.setAttribute("aria-pressed", show[k]); render(); fit(true);
    });
    var query = "", hl = null;
    host.querySelector(".lm-legend").addEventListener("click", function (ev) {
      var b = ev.target.closest(".lm-lg"); if (!b) return;
      hl = hl === b.dataset.hl ? null : b.dataset.hl;
      host.querySelectorAll(".lm-lg").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.hl === hl); });
      render();
    });
    function hlNode(n) {
      if (!hl) return false;
      if (hl.charAt(0) === "p") return n.part === hl.slice(1);
      if (hl.indexOf("lv-") === 0) return !!n.u && n.u.levels.indexOf(hl.slice(3)) >= 0;
      if (hl.indexOf("ef-") === 0) return !!n.u && n.u.effort.indexOf(+hl.slice(3)) >= 0;
      return false;
    }
    function hlEdge(l) { return hl === "eref" ? l.type === "ref" : hl === "eext" ? (l.type === "ext" || l.type === "refs") : false; }
    host.querySelector(".lm-search").addEventListener("input", function (ev) { query = ev.target.value.trim().toLowerCase(); render(); });

    function visible(n) {
      if (n.kind === "ext") {
        if (!show.X) return false;
        return n.adj.some(function (l) { return (show.refs || l.type !== "refs") && visible(l.s); });
      }
      if (n.part === "R") return show.refs;
      if (!show[n.part]) return false;
      if (n.u && n.u.levels.length && !n.u.levels.some(function (l) { return show[l]; })) return false;
      if (n.u && n.u.effort.length && !n.u.effort.some(function (k) { return show["e" + k]; })) return false;
      return true;
    }
    function edgeVisible(l) { return (l.type === "tree" ? show.tree : l.type === "refs" ? show.refs : true) && visible(l.s) && visible(l.t); }

    var cur = null, pinned = null, hov = null;
    function focusSet(n) {
      var s = {}; if (!n) return s; s[n.key] = 1;
      n.adj.forEach(function (l) { if (!edgeVisible(l)) return; s[l.s.key] = 1; s[l.t.key] = 1; });
      return s;
    }
    function render() {
      var f = hov || pinned || cur, near = focusSet(f), has = !!f && !hl, edgeHl = hl === "eref" || hl === "eext", hlEnds = {};
      if (edgeHl) links.forEach(function (l) { if (hlEdge(l) && edgeVisible(l)) { hlEnds[l.s.key] = 1; hlEnds[l.t.key] = 1; } });
      nodes.forEach(function (n) {
        var h = hl ? (edgeHl ? !!hlEnds[n.key] : hlNode(n)) : false;
        var v = visible(n), m = query && (n.label + " " + (n.u ? n.u.title + " " + n.u.desc : n.e.url)).toLowerCase().indexOf(query) >= 0;
        n.el.style.display = v ? "" : "none";
        n.el.classList.toggle("is-cur", !!cur && n === cur);
        n.el.classList.toggle("is-pin", !!pinned && n === pinned);
        n.el.classList.toggle("is-near", has && !!near[n.key]);
        n.el.classList.toggle("is-dim", (has && !near[n.key]) || (!!query && !m) || (!!hl && !h));
        n.el.classList.toggle("is-match", (!!query && m) || h);
      });
      links.forEach(function (l) {
        var v = edgeVisible(l);
        l.el.style.display = v ? "" : "none";
        var lh = hl ? (edgeHl ? hlEdge(l) : hlNode(l.s) && hlNode(l.t)) : false;
        l.el.classList.toggle("is-near", (has && (l.s === f || l.t === f)) || lh);
        l.el.classList.toggle("is-dim", (has && !(l.s === f || l.t === f)) || (!!hl && !lh));
      });
    }
    function hover(n) { hov = n; render(); if (n) showTip(n); else if (pinned) showTip(pinned); else hideTip(); }
    function showTip(n) {
      var h;
      if (n.u) {
        h = '<b>' + esc(n.u.label) + '</b> · ' + esc(n.u.title) + n.u.levels.map(function (l) { return ' <span class="lm-lvl">' + esc(l) + '</span>'; }).join("") +
            (n.u.effort.length ? '<p class="lm-rel">Effort: ' + n.u.effort.map(function (k) { return CIRC[k] + " " + EFFORT[k]; }).join(", ") + '</p>' : '') +
            (n.u.desc ? '<p>' + esc(n.u.desc) + '</p>' : '') + refsLine(n) + '<p class="lm-hint">' + (opts.hint || "Click to go there in the text") + '</p>';
      } else {
        h = '<b>' + esc(n.e.label) + '</b> <span class="lm-host">' + esc(n.e.host) + '</span><p>Cited in ' +
            n.e.cites.map(function (k) { var u = model.byKey[k]; return '<a href="#' + esc(u.id) + '" data-go="' + esc(k) + '">' + esc(u.label) + '</a>'; }).join(", ") +
            '</p><p><a class="lnk-ext" href="' + esc(n.e.url) + '" target="_blank" rel="noopener">Open the source</a></p>';
      }
      tip.innerHTML = h; tip.hidden = false;
      var s = size(), x = n.x * T.k + T.x, y = n.y * T.k + T.y, w = Math.min(280, s[0] - 16);
      tip.style.width = w + "px";
      tip.style.left = Math.max(8, Math.min(s[0] - w - 8, x - w / 2)) + "px";
      var th = tip.offsetHeight; tip.style.top = (y - n.r * T.k - th - 10 > 4 ? y - n.r * T.k - th - 10 : Math.min(s[1] - th - 4, y + n.r * T.k + 10)) + "px";
    }
    function refsLine(n) {
      var out = [], inn = [];
      n.adj.forEach(function (l) { if (l.type !== "ref") return; if (l.s === n) out.push(l.t.label); else inn.push(l.s.label); });
      var ext = n.adj.filter(function (l) { return l.s === n && l.type === "ext"; }).length;
      var p = [];
      if (out.length) p.push("refers to " + out.join(", "));
      if (inn.length) p.push("referred to from " + inn.join(", "));
      if (ext) p.push("cites " + ext + " source" + (ext > 1 ? "s" : ""));
      return p.length ? '<p class="lm-rel">' + esc(p.join(" · ")) + '</p>' : "";
    }
    function hideTip() { tip.hidden = true; }
    tip.addEventListener("click", function (ev) {
      var a = ev.target.closest("[data-go]"); if (!a) return; ev.preventDefault();
      var n = idx[a.getAttribute("data-go")]; if (n) activate(n);
    });
    function activate(n) {
      pinned = n; render(); showTip(n);
      if (n.u && opts.onSelect) opts.onSelect(n.u);
    }
    // Zoom to a node and its neighbours, so the reader's place stays readable.
    function focusView(n) {
      var s = size(), set = focusSet(n), a = [n.x, n.y, n.x, n.y];
      nodes.forEach(function (m) { if (!set[m.key] || !visible(m)) return; a[0] = Math.min(a[0], m.x); a[1] = Math.min(a[1], m.y); a[2] = Math.max(a[2], m.x); a[3] = Math.max(a[3], m.y); });
      var k = Math.min((s[0] - 60) / Math.max(a[2] - a[0], 1), (s[1] - 70) / Math.max(a[3] - a[1], 1), 2.6);
      T.k = Math.max(k, 0.45); T.x = s[0] / 2 - T.k * (a[0] + a[2]) / 2; T.y = s[1] / 2 - T.k * (a[1] + a[3]) / 2 + 8; apply(true);
    }
    function ensureVisible(n) {
      var s = size(), x = n.x * T.k + T.x, y = n.y * T.k + T.y;
      if (x < 30 || y < 30 || x > s[0] - 30 || y > s[1] - 30) { T.x = s[0] / 2 - n.x * T.k; T.y = s[1] / 2 - n.y * T.k; apply(true); }
    }
    render();
    requestAnimationFrame(function () { fit(false); });
    var lastSize = "";
    var ro = window.ResizeObserver ? new ResizeObserver(function () { var s = size().join("x"); if (s === lastSize) return; lastSize = s; var f = pinned || cur; if (f && visible(f)) focusView(f); else fit(false); }) : null; if (ro) ro.observe(svg);
    return {
      setCurrent: function (key) { var n = idx[key] || null; if (n === cur) return; cur = n; if (!pinned) { render(); if (n && visible(n)) requestAnimationFrame(function () { focusView(n); }); } },
      select: function (key) { var n = idx[key]; if (!n) return; pinned = n; render(); if (visible(n)) { requestAnimationFrame(function () { focusView(n); }); setTimeout(function () { showTip(n); }, 520); } },
      clearSelection: function () { if (!pinned) return; pinned = null; render(); if (!hov) hideTip(); },
      fit: function () { fit(true); },
      toggleSettings: function () { openSettings(set.hidden); }
    };
  }

  // A small, deterministic force layout: repulsion, springs, a pull towards each part's place,
  // and sources on an outer ring near the parts that cite them.
  function layout(nodes, links, sp) {
    sp = sp || 1;
    var parts = {}, P = {};
    Object.keys(PART_POS).forEach(function (k) { P[k] = [PART_POS[k][0] * sp, PART_POS[k][1] * sp]; });
    nodes.forEach(function (n, i) {
      if (n.kind === "ext") return;
      var c = P[n.part] || [0, 0], k = (parts[n.part] = (parts[n.part] || 0) + 1);
      var a = k * 2.399963, r = 14 * sp * Math.sqrt(k);
      n.x = c[0] + r * Math.cos(a); n.y = c[1] + r * Math.sin(a); n.vx = n.vy = 0;
    });
    nodes.forEach(function (n, i) {
      if (n.kind !== "ext") return;
      var sx = 0, sy = 0, c = 0;
      n.adj.forEach(function (l) { var o = l.s === n ? l.t : l.s; if (o.kind !== "ext" && o.part !== "R") { sx += o.x; sy += o.y; c++; } });
      var a = c ? Math.atan2(sy / c - 10, sx / c) : i * 2.399963;
      a += ((i * 0.618034) % 1 - 0.5) * 0.5;
      n.ring = (360 + (i % 3) * 22) * sp; n.x = n.ring * Math.cos(a); n.y = n.ring * Math.sin(a); n.vx = n.vy = 0;
    });
    var N = nodes.length;
    for (var it = 0; it < 320; it++) {
      var alpha = 1 - it / 320;
      for (var i = 0; i < N; i++) for (var j = i + 1; j < N; j++) {
        var a = nodes[i], b = nodes[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy + 0.01;
        if (d2 > 40000 * sp * sp) continue;
        var min = a.r + b.r + (a.kind === "ext" || b.kind === "ext" ? 6 : 14) * sp;
        var f = (a.kind === "ext" && b.kind === "ext" ? 260 : 900) * sp * sp / d2;
        var d = Math.sqrt(d2); if (d < min) f += (min - d) / d * 0.5;
        a.vx -= dx * f * alpha; a.vy -= dy * f * alpha; b.vx += dx * f * alpha; b.vy += dy * f * alpha;
      }
      links.forEach(function (l) {
        if (l.type === "refs") return;
        var a = l.s, b = l.t, dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var len = (l.type === "tree" ? 34 : l.type === "ref" ? 120 : 260) * sp, k = l.type === "tree" ? 0.12 : l.type === "ref" ? 0.015 : 0.004;
        var f = (d - len) / d * k * alpha;
        if (b.kind !== "ext") { a.vx += dx * f; a.vy += dy * f; }
        b.vx -= dx * f; b.vy -= dy * f;
      });
      nodes.forEach(function (n) {
        if (n.kind === "ext") {
          var d = Math.sqrt(n.x * n.x + n.y * n.y) || 1, f = (n.ring - d) / d * 0.08;
          n.vx += n.x * f; n.vy += n.y * f;
        } else {
          var c = P[n.part] || [0, 0], k = n.kind === "part" ? 0.08 : 0.012;
          n.vx += (c[0] - n.x) * k * alpha; n.vy += (c[1] - n.y) * k * alpha;
        }
        n.x += n.vx; n.y += n.vy; n.vx *= 0.55; n.vy *= 0.55;
      });
    }
  }
  function curve(l) {
    var a = l.s, b = l.t;
    if (l.type === "tree") return "M" + a.x.toFixed(1) + "," + a.y.toFixed(1) + "L" + b.x.toFixed(1) + "," + b.y.toFixed(1);
    var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, k = l.type === "ref" ? 0.18 : 0.08;
    return "M" + a.x.toFixed(1) + "," + a.y.toFixed(1) + "Q" + (mx - dy * k).toFixed(1) + "," + (my + dx * k).toFixed(1) + " " + b.x.toFixed(1) + "," + b.y.toFixed(1);
  }

  window.SPIILinkMap = { enhance: enhance, mount: mount, PART_NAME: PART_NAME, GEAR: GEAR };
})();
