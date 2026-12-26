(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var q = $("q"), kind = $("kind"), by = $("by"), list = $("results"), count = $("count"), more = $("more");
  var STEP = 100, shown = STEP, rows = [], found = [];
  var plain = function (s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };

  // Keep in step with _includes/opened_by.html
  var OPENED = { "library": "programming libraries", "open tool": "open-source programs", "closed program only": "closed programs only", "original software": "only the program it was made for", "unproven decoder only": "only decoders that nobody has checked", "documentation only": "no program, but documented", "nothing found": "nothing we know of" };

  // A smaller number is a better match; -1 is none.
  function rank(r, text) {
    if (!text) return 0;
    var ext = text.replace(/^\*?\./, "");
    if (r.exts.indexOf(ext) >= 0) return r.name === ext ? 0 : 1;
    if (text !== ext) return -1;                       // ".pic" only means the extension
    if (r.name === text || r.also.indexOf(text) >= 0) return 0;
    if (r.name.indexOf(text) === 0) return 2;
    if (r.all.indexOf(" " + text) >= 0) return 3;
    return text.split(/\s+/).every(function (w) { return r.all.indexOf(w) >= 0; }) ? 4 : -1;
  }

  function year(y) {
    y = y || "";
    return y.replace(/^~/, "about ").replace(/^<=(.*)/, "$1 or earlier").replace(/^>=(.*)/, "$1 or later").replace(/^\?(.*)/, "$1, uncertain");
  }

  function add(parent, tag, text, cls) {
    var e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    parent.appendChild(e);
    return e;
  }

  function draw() {
    list.textContent = "";
    found.slice(0, shown).forEach(function (f) {
      var r = f.row, li = document.createElement("li");
      add(li, "a", r.title).href = BASE + r.id + "/";
      if (r.ext.length) add(li, "span", r.ext.map(function (e) { return "." + e; }).join(" "), "ext");
      add(li, "small", [r.kinds.join(", "), r.platforms.join(", "), year(r.year)].filter(Boolean).join(" · "));
      list.appendChild(li);
    });
    more.hidden = found.length <= shown;
  }

  function search(keep) {
    var text = plain(q.value.trim()), any = text || kind.value || by.value;
    found = [];
    if (any) rows.forEach(function (r) {
      if (kind.value && r.kinds.indexOf(kind.value) < 0 || by.value && r.by !== by.value) return;
      var n = rank(r, text);
      if (n >= 0) found.push({ row: r, n: n });
    });
    found.sort(function (a, b) { return a.n - b.n || a.row.name.localeCompare(b.row.name); });
    shown = STEP;
    count.textContent = !any ? "" : found.length === 0 ? "Nothing found. Try part of the name, or only the extension." : found.length + (found.length === 1 ? " format" : " formats");
    $("browse").hidden = !!any;
    draw();
    if (keep === true) return;
    var p = new URLSearchParams();
    if (q.value.trim()) p.set("q", q.value.trim());
    if (kind.value) p.set("kind", kind.value);
    if (by.value) p.set("by", by.value);
    history.replaceState(null, "", p.toString() ? "?" + p : location.pathname);
  }

  function options(select, counts, labels) {
    Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).forEach(function (k) {
      add(select, "option", (labels[k] || k) + " (" + counts[k] + ")").value = k;
    });
  }

  count.textContent = "Loading the list…";
  fetch(BASE + "search.json").then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(function (data) {
    var kinds = {}, bys = {};
    rows = data.map(function (d) {
      var r = { id: d[0], title: d[1], name: plain(d[1]), also: (d[2] || []).map(plain), ext: d[3] || [], kinds: d[4] || [], platforms: d[5] || [], year: d[6], by: d[7] };
      r.exts = r.ext.map(plain);
      r.all = " " + [r.name].concat(r.also, r.exts, r.platforms.map(plain)).join(" ");
      r.kinds.forEach(function (k) { kinds[k] = (kinds[k] || 0) + 1; });
      bys[r.by] = (bys[r.by] || 0) + 1;
      return r;
    });
    options(kind, kinds, {});
    options(by, bys, OPENED);
    Object.keys(kinds).sort(function (a, b) { return kinds[b] - kinds[a]; }).forEach(function (k) {
      var li = document.createElement("li");
      add(li, "a", k).href = "?kind=" + encodeURIComponent(k);
      add(li, "small", " " + kinds[k]);
      $("kinds").appendChild(li);
    });
    var p = new URLSearchParams(location.search);
    q.value = q.value || p.get("q") || "";
    kind.value = p.get("kind") || "";
    by.value = p.get("by") || "";
    search(true);
    q.addEventListener("input", search);
    kind.addEventListener("change", search);
    by.addEventListener("change", search);
    $("find").addEventListener("submit", function (e) { e.preventDefault(); search(); });
    more.addEventListener("click", function () { shown += STEP; draw(); });
  }).catch(function () {
    count.textContent = "The list did not load. Try again, or use the page with all formats.";
  });
})();
