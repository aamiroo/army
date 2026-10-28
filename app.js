/* ============================================================================
   app.js — «تالارِ نشان‌ها» / HALL OF INSIGNIA
   one rank is presented at a time — a character card: big media plate,
   bordered copy panel with detail rows, and a thumbnail strip to pick from.
   no framework, no build, github-pages friendly.

     1. strings      4. the free rail        7. cursor + reveals
     2. helpers      5. the rank card        8. language + routing
     3. builders     6. atlas + index        9. boot
   ========================================================================== */
(function () {
"use strict";

var D = document, W = window, root = D.documentElement;
var RM = W.matchMedia ? W.matchMedia("(prefers-reduced-motion: reduce)").matches : false;

/* ===== 1. strings ========================================================== */
var S = {
  fa: {
    title: "تالار نشان‌ها — درجات ارتش جمهوری اسلامی ایران",
    brand: "ارتش جمهوری اسلامی ایران", brandSub: "دفترچهٔ درجات",
    navV: "ویترین", navA: "مقیاس فرماندهی", navI: "گروه‌ها", navF: "پایان",
    kicker: "بیست‌ویک نشان · پنج گروه · نه یکان",
    t1: "تالارِ", t2: "نشان‌ها",
    heroLead: "بیست‌ویک نشانِ دوش، از سرباز تا ارتشبد، در سه ویترین به ترتیبِ سابقه چیده شده‌اند. هر نشان را بردارید تا پرونده‌اش باز شود.",
    f1: "درجات", f2: "گروه‌ها", f3: "یکان‌ها",
    cta1: "دیدنِ نشان‌ها", cta2: "مقیاسِ فرماندهی",
    scroll: "آرام پایین بیایید",
    hint: "روی هر نشانک کلیک کنید · بکشید · کلیدهای ← →",
    vitrineAria: "ویترینِ نشان‌ها",
    atlasKick: "مقیاسِ فرماندهی",
    atlasT: "نه یکان، از تیم آتش تا لشکر",
    atlasLead: "عرضِ هر نوار، دامنهٔ نفراتِ آن یکان را روی یک محورِ لگاریتمی نشان می‌دهد؛ نشان‌های کوچک، درجه‌هایی‌اند که این یکان را فرماندهی می‌کنند.",
    idxKick: "فهرستِ گروه‌ها", idxT: "پنج گروه، به ترتیبِ سابقه",
    foot: "ساخته‌شده از دادهٔ موجودِ مخزن؛ هیچ درجه یا اطلاعات تاریخی افزوده نشده است.",
    up: "بازگشت به بالا",
    n: "شماره", order: "ترتیب", group: "گروه", next: "درجهٔ بعد", prev: "درجهٔ پیشین",
    dUnit: "یکان فرماندهی", dNo: "شماره", noUnit: "یکانی ثبت نشده",
    unit: "یکان", reach: "بردِ فرماندهی", reachSub: "نفر", none: "برای این درجه یکانی با مقیاسِ نفرات ثبت نشده است.",
    of: "از میانِ ۲۱", gallery: "گروه", grade: "درجه",
    openRank: "نمایشِ پروندهٔ", jumpUnit: "رفتن به این یکان",
    langBtn: "EN", mark: "نشان",
    ch1k: "فصلِ یک — پادگان", ch1t: "نشان‌ها، پیش از هر چیز، مسئولیت‌اند",
    ch1p: "درجه‌های سربازی و درجه‌داری نزدیک‌ترین فاصله را با میدان دارند؛ همان ستونِ بی‌وقفه که هر یکانِ کوچک روی آن می‌ایستد.",
    ch2k: "فصلِ دو — دوشِ افسری", ch2t: "خطِّ نازکِ میانِ فرمان و فرماندهی",
    ch2p: "نشانِ افسر روی دوش می‌نشیند و بارِ تصمیم را با خود می‌برد: از نخستین دسته تا بزرگ‌ترین یکانِ صحرایی.",
    ch3k: "فصلِ سه — بر فرازِ دشت", ch3t: "فرماندهی، از بالا خوانده می‌شود",
    ch3p: "افسران ارشد جایی میانِ نقشه و میدان تصمیم می‌گیرند؛ همان‌جا که عرضِ یکان به هزاران نفر می‌رسد.",
    ch4k: "فصلِ چهار — افقِ دریا", ch4t: "سلسله‌مراتب تا جایی می‌رود که افق هست",
    ch4p: "امیران بر فرازِ همین نوار می‌ایستند؛ سه نشانِ آخر که راهبریِ نیرو و سیاستِ نظامی را بر عهده دارند.",
    finKick: "پایان‌بندی — دفترچه بسته می‌شود", finT: "بیست‌ویک نشان، یک سلسله‌مراتب",
    finP: "ارتش جمهوری اسلامی ایران در بیست‌ویک درجه، پنج گروه و نه سطح فرماندهی — از تیم آتش تا لشکر. این پرونده از دادهٔ عمومیِ مخزن ساخته شده و چیزی به آن افزوده نشده است.",
    ff1: "سالِ دفترچه", ff2: "نشان‌ها", ff3: "گروه‌ها", ff4: "سطوحِ فرماندهی",
    g1: "سربازان", g2: "افسران", g3: "فرماندهی", g4: "امیران",
    qSrc: "دفترچهٔ درجات — ۲۰۲۶",
    v1k: "دستهٔ یک — سربازان و درجه‌داران", v1t: "ستونِ بی‌وقفهٔ میدان",
    v2k: "دستهٔ دو — افسرانِ جزء", v2t: "نخستین پله‌های فرماندهی",
    v3k: "دستهٔ سه — افسرانِ ارشد و امیران", v3t: "جایی که نقشه فرمان می‌دهد"
  },
  en: {
    title: "Hall of Insignia — ranks of the Islamic Republic of Iran Army",
    brand: "Islamic Republic of Iran Army", brandSub: "rank ledger",
    navV: "Vitrine", navA: "Command scale", navI: "Groups", navF: "Finale",
    kicker: "twenty-one insignia · five groups · nine echelons",
    t1: "Hall of", t2: "Insignia",
    heroLead: "Twenty-one shoulder boards, from private to general, laid out in three vitrines by precedence. Lift any board and its dossier opens.",
    f1: "ranks", f2: "groups", f3: "echelons",
    cta1: "see the insignia", cta2: "command scale",
    scroll: "drift downward",
    hint: "click a thumbnail · drag · ← →",
    vitrineAria: "Vitrine of insignia",
    atlasKick: "command scale",
    atlasT: "Nine echelons, from fire team to division",
    atlasLead: "Each bar spans the personnel range of that echelon on a logarithmic axis; the small boards are the grades that command it.",
    idxKick: "group index", idxT: "Five groups, in order of precedence",
    foot: "Built from the data already in the repository; no rank or historical claim has been added.",
    up: "back to top",
    n: "no.", order: "precedence", group: "group", next: "next grade", prev: "previous grade",
    dUnit: "commands", dNo: "serial", noUnit: "no echelon recorded",
    unit: "unit", reach: "command reach", reachSub: "personnel", none: "No echelon with a personnel scale is recorded for this grade.",
    of: "of 21", gallery: "group", grade: "grade",
    openRank: "open dossier of", jumpUnit: "go to this echelon",
    langBtn: "فارسی", mark: "insignia",
    ch1k: "chapter one — the garrison", ch1t: "Insignia is, before anything, responsibility",
    ch1p: "The enlisted and NCO grades stand closest to the field — the unbroken column every small unit rests on.",
    ch2k: "chapter two — the shoulder board", ch2t: "The thin line between order and command",
    ch2p: "An officer's rank sits on the shoulder and carries the weight of decision: from the first platoon to the largest field unit.",
    ch3k: "chapter three — above the plain", ch3t: "Command is read from above",
    ch3p: "Senior officers decide somewhere between the map and the field — exactly where a unit's span reaches into the thousands.",
    ch4k: "chapter four — the sea horizon", ch4t: "Hierarchy runs as far as the horizon",
    ch4p: "Above this same rail stand the generals: the last three boards that carry force leadership and military policy.",
    finKick: "finale — the ledger closes", finT: "Twenty-one insignia, one hierarchy",
    finP: "The Islamic Republic of Iran Army in twenty-one grades, five groups and nine command echelons — from fire team to division. Built from public data already in the repository; nothing has been added.",
    ff1: "ledger year", ff2: "insignia", ff3: "groups", ff4: "command echelons",
    g1: "ENLISTED", g2: "OFFICERS", g3: "COMMAND", g4: "GENERALS",
    qSrc: "rank ledger — 2026",
    v1k: "band one — enlisted & NCOs", v1t: "The unbroken column of the field",
    v2k: "band two — junior officers", v2t: "The first steps of command",
    v3k: "band three — senior officers & generals", v3t: "Where the map gives orders"
  }
};
var lang = "fa";
function L(k) { return (S[lang] && S[lang][k]) || S.en[k] || k; }
function nf(v) {
  v = String(v);
  if (lang !== "fa") return v;
  return v.replace(/[0-9]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[+d]; });
}
function grp(n) { var v = Number(n).toLocaleString("en-US"); return lang === "fa" ? nf(v.replace(/,/g, "\u066c")) : v; }

/* ===== 2. helpers ========================================================== */
function $(s) { return D.querySelector(s); }
function $$(s) { return Array.prototype.slice.call(D.querySelectorAll(s)); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function pad(n) { return (n < 10 ? "0" : "") + n; }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function rtl() { return root.getAttribute("dir") === "rtl"; }
function say(m) { $("#live").textContent = m; }

/* ===== 3. model ============================================================ */
var CATC = { "enlisted": "var(--c1)", "nco": "var(--c2)", "junior-officer": "var(--c3)",
  "senior-officer": "var(--c4)", "general": "var(--c5)" };
var PHOTO = {
  "enlisted": "images/hero-bg.jpg",
  "nco": "image/cinematic-01.jpg",
  "junior-officer": "image/cinematic-02.jpg",
  "senior-officer": "image/cinematic-03.jpg",
  "general": "image/cinematic-01.jpg"
};
var ALL = ranks.slice().sort(function (a, b) { return a.order - b.order; });
var BY = {}, IDX = {};
ALL.forEach(function (r, i) { BY[r.id] = r; IDX[r.id] = i; });
var GROUPS = CAT_ORDER.map(function (c) {
  return { cat: c, meta: CAT_META[c], list: ALL.filter(function (r) { return r.category === c; }) };
});
GROUPS.forEach(function (g, i) { g.i = i; });
function nameOf(r) { return lang === "fa" ? r.nameFa : r.nameEn; }
function altOf(r) { return lang === "fa" ? r.nameEn : r.nameFa; }
function descOf(r) { return lang === "fa" ? r.description : r.descriptionEn; }
function catOf(c, f) { return f === false ? CAT_META[c].nameEn : CAT_META[c].name; }
function catOfL(c) { return lang === "fa" ? CAT_META[c].name : CAT_META[c].nameEn; }
function unitsOf(id) { return hierarchyData.filter(function (h) { return h.cmd.indexOf(id) >= 0; }); }
function nameH(h) { return lang === "fa" ? h.name : h.nameEn; }
function rangeH(h) { return lang === "fa" ? h.rangeFa : h.rangeEn; }
var LO = 0, HI = Math.log(30000) / Math.LN10;
function ep(v) { return clamp((Math.log(Math.max(v, 1)) / Math.LN10 - LO) / (HI - LO), 0, 1) * 100; }

/* ===== 4. builders ========================================================= */
var els = {
  marq: $("#marq"), echs: $("#echs"), axis: $("#axisTicks"), idx: $("#idx"),
  prev: $("#idxPrev"), prevImg: $("#idxPrevImg"), top: $("#top")
};
els.hero = $("#hero");
els.sealWrap = $("#heroSealWrap");
els.halo = $("#heroHalo");
els.heroMedia = $(".hero-media");

function splitWords() {
  $$("[data-w]").forEach(function (n) {
    var txt = n.textContent.replace(/\s+/g, " ").trim();
    n.setAttribute("data-w-text", txt);
    n.innerHTML = txt.split(" ").map(function (w, i) {
      return '<span class="w"><i style="--wi:' + i + '">' + esc(w) + "</i></span> ";
    }).join("");
  });
}

function buildMarq() {
  var one = ALL.map(function (r) {
    return '<span>' + esc(r.nameEn) + '</span><b>◆</b>';
  }).join("");
  els.marq.innerHTML = one + one;
}

function buildAxis() {
  els.axis.innerHTML = [1, 10, 100, 1000, 10000].map(function (v) {
    return '<b style="inset-inline-start:' + ep(v).toFixed(2) + '%">' + grp(v) + '</b>';
  }).join("");
}

function buildEchs() {
  els.echs.innerHTML = hierarchyData.map(function (h, i) {
    var lo = ep(h.lo), hi = ep(h.hi);
    var cat = h.cmd.length && BY[h.cmd[0]] ? h.cmd[0] : null;
    var gc = cat ? BY[cat].category : "enlisted";
    var cmd = h.cmd.map(function (id) {
      var r = BY[id]; if (!r) return "";
      return '<button type="button" data-rank="' + esc(id) + '" data-cur title="' + esc(nameOf(r)) +
        '" aria-label="' + esc(nameOf(r)) + '"><img src="' + esc(r.insignia) + '" alt="" loading="lazy"></button>';
    }).join("");
    return '<li class="ech" data-ech="' + esc(h.id) + '" style="--cat:' + CATC[gc] + '">' +
      '<span class="ech-i mono">' + nf(pad(i + 1)) + '</span>' +
      '<div class="ech-h"><b>' + esc(nameH(h)) + '</b><i class="mono">' + esc(h.nameEn) + '</i></div>' +
      '<div class="ech-plot"><i class="ech-fill" style="--s:' + lo.toFixed(2) + '%;--w:' +
        Math.max(hi - lo, 1.2).toFixed(2) + '%;--d:' + (i * 90) + 'ms"></i></div>' +
      '<span class="ech-r">' + esc(rangeH(h)) + '</span>' +
      '<div class="ech-cmd">' + cmd + '</div></li>';
  }).join("");
}

function buildIdx() {
  els.idx.innerHTML = GROUPS.map(function (g, i) {
    var boards = g.list.slice(0, 4).map(function (r) {
      return '<img src="' + esc(r.insignia) + '" alt="" loading="lazy">';
    }).join("");
    return '<li><a class="idx-row" href="#vitrine1" data-cat="' + esc(g.cat) + '" data-cur' +
      ' style="--cat:' + CATC[g.cat] + '">' +
      '<span class="idx-n mono">' + nf(pad(i + 1)) + '</span>' +
      '<div class="idx-t"><b>' + esc(lang === "fa" ? g.meta.name : g.meta.nameEn) + '</b>' +
      '<span>' + esc(lang === "fa" ? g.meta.description : g.meta.descriptionEn) + '</span></div>' +
      '<div class="idx-c"><span class="idx-boards">' + boards + '</span>' +
      '<i></i><span class="mono">' + nf(g.list.length) + ' ' + esc(L("mark")) + '</span></div>' +
      '</a></li>';
  }).join("");
}

/* ===== 5. the free rails ===================================================
   three vitrines, one per band of ranks, each a real horizontal thumbnail
   scroller: drag, swipe, shift+wheel, arrows or a click. the page never
   waits for one — vertical scroll is always free. */
var suppressClick = false, wantSay = false, swapTimer = 0;

function reveal(sec) {
  var rc = sec.getBoundingClientRect();
  if (rc.top > W.innerHeight * .55 || rc.bottom < W.innerHeight * .45)
    sec.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
}

function Vitrine(sec) {
  var self = this;
  this.sec = sec;
  var m = /^(\d+)-(\d+)$/.exec(sec.getAttribute("data-ranks") || "1-21");
  this.list = ALL.filter(function (r) { return r.order >= +m[1] && r.order <= +m[2]; });
  this.cur = -1;
  var head = sec.getAttribute("data-head");
  sec.innerHTML =
    '<div class="pin">' +
      '<header class="rs-head">' +
        '<p class="kicker mono" data-rv><i aria-hidden="true"></i><span data-i18n="' + head + 'k"></span></p>' +
        '<h2 class="rs-h" data-rv data-i18n="' + head + 't"></h2>' +
      '</header>' +
      '<div class="rs">' +
        '<div class="rs-content">' +
          '<figure class="rs-media">' +
            '<span class="rs-bg" aria-hidden="true"></span>' +
            '<img class="rs-img" alt="" decoding="async">' +
            '<span class="rs-sweep" aria-hidden="true"></span>' +
            '<span class="brk brk-a" aria-hidden="true"></span><span class="brk brk-b" aria-hidden="true"></span>' +
            '<span class="brk brk-c" aria-hidden="true"></span><span class="brk brk-d" aria-hidden="true"></span>' +
            '<figcaption class="rs-meta"><b class="mono rs-no"></b><span class="rs-cat"><i aria-hidden="true"></i></span></figcaption>' +
          '</figure>' +
          '<div class="rs-copy">' +
            '<div class="rs-top">' +
              '<p class="kicker mono rs-galk"><i aria-hidden="true"></i><span class="rs-gal"></span></p>' +
              '<h2 class="rs-name"></h2>' +
              '<p class="rs-alt mono"></p>' +
              '<p class="rs-desc"></p>' +
            '</div>' +
            '<span class="a-brk tl" aria-hidden="true"></span><span class="a-brk tr" aria-hidden="true"></span>' +
            '<span class="a-brk bl" aria-hidden="true"></span><span class="a-brk br" aria-hidden="true"></span>' +
            '<div class="rs-details"></div>' +
            '<div class="rs-reach"></div>' +
          '</div>' +
        '</div>' +
        '<div class="rs-slider">' +
          '<button type="button" class="rs-nav rs-prev" data-cur><i aria-hidden="true"></i></button>' +
          '<div class="rs-strip"><div class="rs-track"></div></div>' +
          '<button type="button" class="rs-nav rs-next" data-cur><i aria-hidden="true"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="prog" aria-hidden="true"><i></i></div>' +
      '<p class="hint mono" data-i18n="hint"></p>' +
    '</div>';
  var q = function (s) { return sec.querySelector(s); };
  this.rs = q(".rs"); this.bg = q(".rs-bg"); this.img = q(".rs-img");
  this.no = q(".rs-no"); this.cat = q(".rs-cat"); this.gal = q(".rs-gal");
  this.name = q(".rs-name"); this.alt = q(".rs-alt"); this.desc = q(".rs-desc");
  this.det = q(".rs-details"); this.rea = q(".rs-reach");
  this.strip = q(".rs-strip"); this.track = q(".rs-track"); this.progI = q(".prog i");
  this.sl = 0; this.lastSl = NaN;
  this.strip.addEventListener("scroll", function () { self.sl = self.strip.scrollLeft; }, { passive: true });
  this.build();
  q(".rs-prev").addEventListener("click", function () { self.step(-1); });
  q(".rs-next").addEventListener("click", function () { self.step(1); });
  var drag = null;
  this.strip.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch" || e.button !== 0) return;
    drag = { x: e.clientX, sl: self.strip.scrollLeft, moved: 0, id: e.pointerId };
    self.strip.classList.add("grab");
  });
  W.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x;
    drag.moved = Math.max(drag.moved, Math.abs(dx));
    if (drag.moved > 4) { self.strip.scrollLeft = drag.sl - dx; e.preventDefault(); }
  }, { passive: false });
  W.addEventListener("pointerup", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    self.strip.classList.remove("grab");
    if (drag.moved > 8) {
      suppressClick = true;
      W.setTimeout(function () { suppressClick = false; }, 80);
    }
    drag = null;
  });
}
Vitrine.prototype.build = function () {
  this.track.innerHTML = this.list.map(function (r, i) {
    return '<button type="button" class="thumb" data-i="' + i + '" data-rank="' + esc(r.id) + '" data-cur' +
      ' aria-label="' + esc(nameOf(r)) + '">' +
      '<span class="th-media"><img src="' + esc(r.insignia) + '" alt="" loading="lazy" decoding="async"></span>' +
      '<span class="th-label">' + esc(nameOf(r)) + '</span>' +
      '<b class="th-no mono">' + nf(pad(r.order)) + '</b>' +
      '<i class="t-brk a" aria-hidden="true"></i><i class="t-brk d" aria-hidden="true"></i></button>';
  }).join("");
  this.measure();
};
Vitrine.prototype.pick = function (i, smooth) {
  var b = this.track.children[i];
  if (b) b.scrollIntoView({ behavior: smooth === false || RM ? "auto" : "smooth", inline: "center", block: "nearest" });
  this.set(i);
};
Vitrine.prototype.step = function (d) {
  reveal(this.sec);
  wantSay = true;
  this.pick(clamp((this.cur < 0 ? 0 : this.cur) + d, 0, this.list.length - 1));
};
Vitrine.prototype.set = function (i) {
  if (i === this.cur || !this.list[i]) return;
  var self = this, first = this.cur < 0;
  this.cur = i;
  var r = this.list[i];
  Array.prototype.forEach.call(this.track.children, function (b, j) { b.classList.toggle("on", j === i); });
  var fill = function () {
    self.rs.classList.remove("is-swap");
    self.img.src = r.insignia; self.img.alt = nameOf(r);
    self.bg.style.backgroundImage = "url('" + PHOTO[r.category] + "')";
    self.no.textContent = nf(pad(r.order)) + " / " + nf(21);
    self.cat.innerHTML = '<i aria-hidden="true"></i>' + esc(catOfL(r.category));
    self.rs.style.setProperty("--cat", CATC[r.category]);
    self.gal.textContent = L("gallery") + " " + nf(pad(GROUPS.findIndex(function (g) { return g.cat === r.category; }) + 1)) + " · " + catOfL(r.category);
    self.name.textContent = nameOf(r);
    self.alt.textContent = altOf(r);
    self.desc.textContent = descOf(r);
    self.det.innerHTML = details(r);
    self.rea.innerHTML = reach(r);
    if (!RM) { self.rs.classList.remove("rs-in"); void self.rs.offsetWidth; self.rs.classList.add("rs-in"); }
  };
  if (RM || first) { fill(); }
  else {
    W.clearTimeout(swapTimer);
    this.rs.classList.add("is-swap");
    swapTimer = W.setTimeout(fill, 220);
  }
  if (!first) {
    if (wantSay) { wantSay = false; say(nameOf(r) + " — " + catOfL(r.category)); }
    route(IDX[r.id]);
  }
};
Vitrine.prototype.reset = function () { var k = this.cur; this.cur = -1; this.set(k < 0 ? 0 : k); };
Vitrine.prototype.measure = function () { this.sl = this.strip.scrollLeft; this.bb = this.strip.scrollWidth - this.strip.clientWidth; };
Vitrine.prototype.tick = function () {
  if (this.sl === this.lastSl) return;
  this.lastSl = this.sl;
  this.progI.style.transform = "scaleX(" + (this.bb > 0 ? clamp(Math.abs(this.sl) / this.bb, 0, 1) : 0) + ")";
  this.sec.style.setProperty("--camo", (this.sl * .05).toFixed(1) + "px");
};

var VTRS = [];
function buildVitrines() { VTRS = $$(".vitrine").map(function (s) { return new Vitrine(s); }); }
function gotoRank(id, smooth) {
  var r = BY[id]; if (!r) return;
  VTRS.forEach(function (v) {
    var j = v.list.indexOf(r);
    if (j >= 0) { reveal(v.sec); wantSay = true; v.pick(j, smooth); }
  });
}
function activeVitrine() {
  var best = null, bd = 1e9;
  VTRS.forEach(function (v) {
    var rc = v.sec.getBoundingClientRect();
    if (rc.bottom < 0 || rc.top > W.innerHeight) return;
    var d = Math.abs((rc.top + rc.bottom) / 2 - W.innerHeight / 2);
    if (d < bd) { bd = d; best = v; }
  });
  return best;
}

var heroH = 0;
function measure() {
  if (els.hero) heroH = els.hero.offsetHeight;
}

/* the copy that opens away from the emblem, with the distance each part drifts */
var HERO_PARTS = [[".hero-stage .kicker", -1.5], [".h-title .ln:first-of-type", -2.7],
  [".h-title .ln:last-of-type", 2.7], [".h-rule", 0], [".hero-stage .lead", 1.9],
  [".hero-cta", 2.5], [".hero-hud", 3.1]];
var heroBits = [], heroIdle = false, heroArmed = false;
function collectHero() {
  heroBits = [];
  for (var i = 0; i < HERO_PARTS.length; i++) {
    var n = $(HERO_PARTS[i][0]);
    if (n) { heroBits.push({ n: n, d: HERO_PARTS[i][1] }); }
  }
}
function heroReset() {
  var all = [els.heroMedia, els.sealWrap, els.halo].concat(heroBits.map(function (b) { return b.n; }));
  for (var i = 0; i < all.length; i++) {
    if (!all[i]) continue;
    all[i].style.transition = ""; all[i].style.transform = ""; all[i].style.opacity = "";
  }
  if (els.heroMedia) els.heroMedia.style.clipPath = "";
}
function heroFrame(y) {
  if (!els.hero) return;
  var travel = Math.max(1, heroH - (W.innerHeight || 800));
  /* on phones the hero is a static block — no pinned travel, so no maneuver */
  if (y < 5 || travel < 140) {
    if (!heroIdle) { heroIdle = true; heroReset(); }
    return;
  }
  heroIdle = false;
  var k = clamp(y / travel, 0, 1);
  var p = ss(k, 0, .95);
  if (!heroArmed) {
    heroArmed = true;
    for (var a = 0; a < heroBits.length; a++) { heroBits[a].n.style.willChange = "transform,opacity"; }
  }
  if (els.heroMedia) {
    els.heroMedia.style.transition = "none";
    els.heroMedia.style.opacity = (1 - p * .5).toFixed(3);
    els.heroMedia.style.transform = "scale(" + (1 + p * .08).toFixed(4) + ")";
  }
  if (els.sealWrap) {
    els.sealWrap.style.transition = "none";
    els.sealWrap.style.transform = "translateY(" + (p * -4).toFixed(2) + "%) scale(" +
      (1 + p * .22).toFixed(4) + ") rotate(" + (p * 5).toFixed(2) + "deg)";
  }
  /* the instruments open away from the emblem as it grows */
  if (els.halo) {
    els.halo.style.transition = "none";
    els.halo.style.transform = "scale(" + (1 + p * .3).toFixed(4) + ") rotate(" + (p * -8).toFixed(2) + "deg)";
  }
  var t = ss(k, .06, .84), op = clamp(1 - t * 1.3, 0, 1);
  for (var i = 0; i < heroBits.length; i++) {
    var b = heroBits[i];
    b.n.style.transition = "none";
    b.n.style.opacity = op.toFixed(3);
    b.n.style.transform = b.d ? "translateY(" + (t * b.d).toFixed(2) + "rem)" : "";
  }
}

/* ---- anchors: native, fast — the wheel is never intercepted ------------- */
D.addEventListener("click", function (e) {
  if (e.defaultPrevented) return;
  var a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a) return;
  var id = a.getAttribute("href");
  if (id.length < 2) return;
  var t = D.querySelector(id);
  if (!t) return;
  e.preventDefault();
  if (id === "#top") W.scrollTo(0, 0);
  else t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id);
});

/* ---- the cinematic chapters ---------------------------------------------- */
function ss(v, a, b) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
var CHS = $$("[data-ch]").map(function (sec) {
  return { sec: sec, img: sec.querySelector(".ch-media img"),
    copy: sec.querySelector(".ch-copy"), leak: sec.querySelector(".ch-leak"),
    ghost: sec.querySelector(".ch-ghost") };
});
var FIN = { sec: $(".finale"), img: document.querySelector(".fin-media img"),
  body: $(".fin-body") };
var railMax = 0, railH = 0;
function cacheRanges() {
  var vh = W.innerHeight, y = W.scrollY, r;
  CHS.forEach(function (c) {
    r = c.sec.getBoundingClientRect();
    c.top = r.top + y; c.h = r.height; c.range = Math.max(1, r.height - vh);
  });
  if (FIN.sec) {
    r = FIN.sec.getBoundingClientRect();
    FIN.top = r.top + y; FIN.h = r.height; FIN.range = Math.max(1, r.height - vh);
  }
  railMax = Math.max(1, root.scrollHeight - vh);
  if (railSq) railH = railSq.parentElement.clientHeight;
  VTRS.forEach(function (v) { v.measure(); });
}
function chFrame(y) {
  var vh = W.innerHeight, i, c, top, p;
  for (i = 0; i < CHS.length; i++) {
    c = CHS[i];
    top = c.top - y;
    if (top + c.h < -80 || top > vh + 80) continue;
    p = clamp(-top / c.range, 0, 1);
    if (RM) { if (c.copy) { c.copy.style.opacity = "1"; c.copy.style.transform = "none"; } continue; }
    if (c.img) c.img.style.transform = "scale(" + (1.05 + p * .13).toFixed(4) + ") translateY(" + ((p - .5) * 3.4).toFixed(2) + "%)";
    if (c.ghost) c.ghost.style.transform = "translateX(" + ((p - .5) * (rtl() ? 10 : -10)).toFixed(2) + "%)";
    if (c.copy) {
      var inK = ss(p, .04, .26), outK = 1 - ss(p, .74, .96);
      c.copy.style.opacity = (inK * outK).toFixed(3);
      c.copy.style.transform = "translateY(" + ((1 - inK) * 1.8 - (1 - outK) * 1.1).toFixed(2) + "rem)";
    }
    if (c.leak) {
      c.leak.style.opacity = (Math.sin(p * Math.PI) * .7).toFixed(3);
      c.leak.style.transform = "translateX(" + ((p - .5) * 16).toFixed(1) + "%)";
    }
  }
  if (FIN.sec) {
    top = FIN.top - y;
    if (top + FIN.h > -80 && top < vh + 80) {
      p = clamp(-top / FIN.range, 0, 1);
      if (FIN.img) FIN.img.style.transform = "scale(" + (1.08 + p * .16).toFixed(4) + ")";
      if (FIN.body) {
        var k = ss(p, .05, .22);
        FIN.body.style.opacity = String(k);
        FIN.body.style.transform = "translateY(" + ((1 - k) * 2).toFixed(2) + "rem) scale(" + (.97 + k * .03).toFixed(4) + ")";
      }
    }
  }
}

/* ---- the HUD scroll rail -------------------------------------------------- */
var railSq = $("#railSq");
function railFrame(y) {
  if (!railSq) return;
  var p = railMax > 0 ? clamp(y / railMax, 0, 1) : 0;
  railSq.style.transform = "translateY(" + (p * Math.max(0, railH - 8)).toFixed(1) + "px)";
}

/* ---- slot odometers for the facts ----------------------------------------- */
function odometer() {
  if (!("IntersectionObserver" in W) || RM) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      Array.prototype.forEach.call(e.target.querySelectorAll("[data-num]"), function (n, i) {
        var to = +n.getAttribute("data-num");
        W.setTimeout(function () {
          var start = W.performance ? performance.now() : Date.now();
          (function tick(now) {
            var k = clamp((now - start) / 950, 0, 1);
            n.textContent = nf(Math.round(to * (1 - Math.pow(1 - k, 3))));
            if (k < 1) W.requestAnimationFrame(tick);
          })(start);
        }, i * 150);
      });
    });
  }, { threshold: .6 });
  $$(".facts,.fin-facts").forEach(function (n) { io.observe(n); });
}
/* ---- the dust field: brass motes drifting through the hero light ---------- */
var dust = {
  cv: $("#heroDust"), c: null, ps: [], w: 0, h: 0, alive: false,
  size: function () {
    if (!this.cv) return;
    var dpr = Math.min(W.devicePixelRatio || 1, 2);
    this.w = this.cv.clientWidth; this.h = this.cv.clientHeight;
    this.cv.width = Math.round(this.w * dpr); this.cv.height = Math.round(this.h * dpr);
    this.c = this.cv.getContext("2d"); this.c.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(clamp(this.w * this.h / 22000, 40, 110)), i;
    this.ps = [];
    for (i = 0; i < n; i++) this.ps.push(this.mk(true));
    this.draw(0);
  },
  mk: function (init) {
    return { x: Math.random() * this.w, y: init ? Math.random() * this.h : this.h + 8,
      r: Math.random() * 1.5 + .35, vy: -(Math.random() * .16 + .03), vx: (Math.random() - .5) * .07,
      a: Math.random() * .5 + .08, tw: Math.random() * 6.28, gold: Math.random() < .55 };
  },
  draw: function (t) {
    if (!this.c) return;
    var i, p, a;
    this.c.clearRect(0, 0, this.w, this.h);
    for (i = 0; i < this.ps.length; i++) {
      p = this.ps[i];
      if (!RM) {
        p.x += p.vx; p.y += p.vy; p.tw += .018;
        if (p.y < -8 || p.x < -8 || p.x > this.w + 8) this.ps[i] = p = this.mk(false);
      }
      a = p.a * (.55 + .45 * Math.sin(p.tw + t * .0012));
      this.c.beginPath();
      this.c.fillStyle = p.gold ? "rgba(214,188,124," + a.toFixed(3) + ")" : "rgba(233,230,219," + (a * .55).toFixed(3) + ")";
      this.c.arc(p.x, p.y, p.r, 0, 6.283); this.c.fill();
    }
  }
};
/* the effects follow the scroll with a short settle (~6 frames). the scroll
   itself stays native — only the parallax is eased, so nothing lags behind
   the wheel; it simply stops snapping. */
var easeY = -1, lastEased = -1;
function frame(ts) {
  var y = W.scrollY;
  if (dust.c && y < heroH * 1.15 && !RM) dust.draw(ts || 0);
  if (easeY < 0 || RM) easeY = y;
  else {
    var d = y - easeY;
    if (d > -0.5 && d < 0.5) easeY = y;
    else easeY += d * .16;
  }
  if (easeY !== lastEased) {
    lastEased = easeY;
    heroFrame(easeY);
    chFrame(easeY);
    railFrame(easeY);
  }
  for (var i = 0; i < VTRS.length; i++) VTRS[i].tick();
  W.requestAnimationFrame(frame);
}

/* ===== 6. card details ====================================================== */
function row(k, v) {
  return '<div class="rs-detail"><p class="rs-k">' + k + '</p><p class="rs-v">' + v + '</p></div>';
}
function details(r) {
  var u = unitsOf(r.id);
  return row(L("group"), esc(catOfL(r.category))) +
    row(L("dUnit"), u.length
      ? u.map(function (h) {
          return '<button type="button" class="lg-chip" data-ech="' + esc(h.id) + '" data-cur>' + esc(nameH(h)) + '</button>';
        }).join(" ")
      : '<em>' + L("noUnit") + '</em>') +
    row(L("dNo"), '<span style="direction:ltr;unicode-bidi:isolate">' + nf(pad(r.order)) + '</span> <em>' + L("of") + '</em>');
}
function reach(r) {
  var u = unitsOf(r.id);
  if (!u.length) return "";
  var lo = Math.min.apply(null, u.map(function (h) { return h.lo; }));
  var hi = Math.max.apply(null, u.map(function (h) { return h.hi; }));
  var s = ep(lo), w = Math.max(ep(hi) - ep(lo), 2);
  var names = u.map(function (h) {
    return '<button type="button" class="lg-chip" data-ech="' + esc(h.id) + '" data-cur>' + esc(nameH(h)) + '</button>';
  }).join(" ");
  return '<p class="reach-k mono">' + L("reach") + '</p>' +
    '<div class="reach-bar"><i class="reach-fill" style="--s:' + s.toFixed(2) + '%;--w:' + w.toFixed(2) + '%"></i></div>' +
    '<div class="reach-lab mono"><span>' + names + '</span><span>' +
      grp(lo) + (lang === "fa" ? " تا " : "\u2013") + grp(hi) + ' ' + L("reachSub") + '</span></div>';
}

/* ===== 7. cursor, reveals, input =========================================== */
var cur1 = { x: 0, y: 0 }, curEl = $("#cursor"), curOn = false;
D.addEventListener("pointermove", function (e) {
  if (e.pointerType !== "mouse") return;
  cur1.x = e.clientX; cur1.y = e.clientY;
  if (!curOn) { curOn = true; curEl.classList.add("on"); }
  curEl.style.transform = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
  curEl.classList.toggle("big", !!(e.target.closest && e.target.closest("[data-cur]")));
}, { passive: true });

function reveals() {
  var nodes = $$("[data-rv]");
  if (!("IntersectionObserver" in W)) { nodes.forEach(function (n) { n.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -12% 0px", threshold: .12 });
  nodes.forEach(function (n, i) { n.style.setProperty("--d", (i % 5) * 90 + "ms"); io.observe(n); });
  var rows = $$(".ech");
  var io2 = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io2.unobserve(e.target); } });
  }, { threshold: .3 });
  rows.forEach(function (n) { io2.observe(n); });
  var io3 = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("in"); });
  }, { threshold: .16 });
  $$(".ch,.finale").forEach(function (n) { io3.observe(n); });
}

D.addEventListener("click", function (e) {
  if (suppressClick) { e.preventDefault(); return; }
  var b = e.target.closest("[data-rank]");
  if (b) { e.preventDefault(); gotoRank(b.getAttribute("data-rank")); return; }
  var h = e.target.closest("[data-ech]");
  if (h) {
    e.preventDefault();
    var li = D.querySelector('.ech[data-ech="' + h.getAttribute("data-ech") + '"]');
    if (li) { li.scrollIntoView({ block: "center" }); li.classList.add("in"); }
    return;
  }
  var g = e.target.closest(".idx-row");
  if (g) {
    e.preventDefault();
    var cat = g.getAttribute("data-cat");
    for (var i = 0; i < ALL.length; i++) if (ALL[i].category === cat) { gotoRank(ALL[i].id); break; }
  }
});
D.addEventListener("mouseover", function (e) {
  var g = e.target.closest && e.target.closest(".idx-row");
  if (!g) return;
  els.prevImg.style.backgroundImage = "url('" + PHOTO[g.getAttribute("data-cat")] + "')";
  els.prev.classList.add("on");
});
D.addEventListener("mouseout", function (e) {
  if (e.target.closest && e.target.closest(".idx-row")) els.prev.classList.remove("on");
});
D.addEventListener("keydown", function (e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    var v = activeVitrine();
    if (!v) return;
    var d = (e.key === "ArrowRight") === !rtl() ? 1 : -1;
    e.preventDefault(); v.step(d);
  }
});
W.addEventListener("scroll", function () {
  els.top.classList.toggle("solid", W.scrollY > 40);
}, { passive: true });

/* ===== 8. language + routing =============================================== */
function applyLang(next) {
  lang = next;
  root.setAttribute("lang", lang);
  root.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");
  root.setAttribute("data-lang", lang);
  D.title = L("title");
  $$("[data-i18n]").forEach(function (n) { n.textContent = L(n.getAttribute("data-i18n")); });
  $$("[data-num]").forEach(function (n) { n.textContent = nf(n.getAttribute("data-num")); });
  splitWords();
  $("#langBtn").textContent = L("langBtn");
  buildEchs(); buildIdx(); buildMarq(); buildAxis();
  VTRS.forEach(function (v) {
    v.sec.querySelector(".rs-prev").setAttribute("aria-label", L("prev"));
    v.sec.querySelector(".rs-next").setAttribute("aria-label", L("next"));
    v.build(); v.reset();
  });
  measure();
  cacheRanges();
}
$("#langBtn").addEventListener("click", function () { applyLang(lang === "fa" ? "en" : "fa"); });

var routing = false;
function route(i) {
  if (routing) return;
  var h = "#/rank/" + ALL[i].id;
  if (W.location.hash !== h) { routing = true; history.replaceState(null, "", h); routing = false; }
}
function fromHash() {
  var m = /^#\/rank\/([\w-]+)$/.exec(W.location.hash || "");
  if (!m || IDX[m[1]] === undefined) return false;
  var i = IDX[m[1]];
  W.setTimeout(function () { gotoRank(m[1], false); }, 60);
  return true;
}

/* ===== 9. boot ============================================================= */
buildMarq(); buildVitrines(); buildAxis(); buildEchs(); buildIdx();
collectHero(); measure();
applyLang("fa");
reveals();
odometer();
dust.size();
W.requestAnimationFrame(frame);
D.addEventListener("DOMContentLoaded", function () { root.classList.add("ready"); });
W.setTimeout(function () { root.classList.add("ready"); }, 120);
W.setTimeout(function () { root.classList.add("lit"); }, 3000);
if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { measure(); cacheRanges(); root.classList.add("ready"); });
var rz = 0;
W.addEventListener("resize", function () {
  W.clearTimeout(rz);
  rz = W.setTimeout(function () {
    measure();
    cacheRanges();
    dust.size();
  }, 160);
});
W.addEventListener("load", function () { measure(); cacheRanges(); fromHash(); });
})();
