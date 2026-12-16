/* 샷시 바람막이·문풍지 20종 — 카드 렌더링 + 위치 필터 (의존성 없음) */
(function () {
  "use strict";

  var data = window.SASH_SEALS;
  if (!data || !Array.isArray(data.items)) return;

  var $grid = document.getElementById("grid");
  var $chips = document.getElementById("chips");
  var $result = document.getElementById("result");
  var state = { cat: "all" };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function catLabel(id) {
    for (var i = 0; i < data.categories.length; i++) {
      if (data.categories[i].id === id) return data.categories[i].label;
    }
    return id;
  }

  function countCat(id) {
    if (id === "all") return data.items.length;
    var n = 0;
    for (var i = 0; i < data.items.length; i++) {
      if (data.items[i].cat === id) n++;
    }
    return n;
  }

  var ARROW = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ── 필터 칩 ── */
  function buildChips() {
    var html = "";
    for (var i = 0; i < data.categories.length; i++) {
      var c = data.categories[i];
      var swatch = c.id === "all" ? "" : '<span class="swatch" aria-hidden="true"></span>';
      html += '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === state.cat ? "true" : "false") + '" title="' + esc(c.desc || c.label) + '">' +
        swatch + '<span>' + esc(c.label) + '</span><span class="cnt">' + countCat(c.id) + "</span></button>";
    }
    $chips.innerHTML = html;

    $chips.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".chip") : null;
      if (!btn) return;
      setCat(btn.getAttribute("data-cat"));
    });
  }

  function setCat(cat) {
    var known = false;
    for (var i = 0; i < data.categories.length; i++) {
      if (data.categories[i].id === cat) known = true;
    }
    if (!known) cat = "all";
    state.cat = cat;

    var chips = $chips.querySelectorAll(".chip");
    for (var j = 0; j < chips.length; j++) {
      chips[j].setAttribute("aria-pressed", chips[j].getAttribute("data-cat") === cat ? "true" : "false");
    }

    var cards = $grid.querySelectorAll(".card");
    var shown = 0;
    for (var k = 0; k < cards.length; k++) {
      var ok = cat === "all" || cards[k].getAttribute("data-cat") === cat;
      cards[k].hidden = !ok;
      if (ok) shown++;
    }

    if (cat === "all") {
      $result.innerHTML = "전체 <b>" + shown + "</b>종을 번호순으로 보여요";
    } else {
      $result.innerHTML = "<b>" + esc(catLabel(cat)) + "</b> <b>" + shown + "</b>종만 보여요";
    }

    /* 주소창 해시로 필터 공유 (?cat= 또는 #frame) */
    try {
      var url = new URL(window.location.href);
      if (cat === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", cat);
      window.history.replaceState(null, "", url.pathname + (url.search ? url.search : "") + url.hash);
    } catch (err) { /* 구형 브라우저 무시 */ }
  }

  /* ── 카드 ── */
  function buildCards() {
    var html = "";
    for (var i = 0; i < data.items.length; i++) {
      var it = data.items[i];
      var no = String(it.no).padStart(2, "0");
      html +=
        '<a class="card" href="' + esc(it.linkUrl) + '" target="_blank" rel="noopener noreferrer sponsored"' +
        ' data-cat="' + esc(it.cat) + '" data-no="' + no + '"' +
        ' aria-label="' + no + "번 " + esc(it.title) + " — 상품 검색 새 창으로 열기\">" +
          '<span class="thumb">' +
            '<img src="' + esc(it.img) + '" alt="' + esc(it.alt) + '" width="800" height="800" loading="' + (i < 4 ? "eager" : "lazy") + '" decoding="async">' +
            '<span class="num">' + no + "</span>" +
            '<span class="gap-pill">' + esc(it.gap) + "</span>" +
          "</span>" +
          '<span class="body">' +
            '<span class="cat-chip">' + esc(catLabel(it.cat)) + "</span>" +
            "<h3>" + esc(it.title) + "</h3>" +
            '<span class="sub">' + esc(it.sub) + "</span>" +
            '<span class="summary">' + esc(it.summary) + "</span>" +
            '<span class="where-m">위치 · ' + esc(it.where) + "</span>" +
            '<ul class="facts">' +
              "<li><b>위치</b><span>" + esc(it.where) + "</span></li>" +
              "<li><b>틈</b><span>" + esc(it.gap) + "</span></li>" +
              "<li><b>재질</b><span>" + esc(it.material) + "</span></li>" +
            "</ul>" +
            '<span class="go"><span>상품 검색 열기</span>' + ARROW + "</span>" +
          "</span>" +
        "</a>";
    }
    $grid.innerHTML = html;
  }

  buildChips();
  buildCards();

  /* 초기 필터: ?cat=frame 또는 #frame */
  var initial = "all";
  try {
    var q = new URLSearchParams(window.location.search).get("cat");
    if (q) initial = q;
    else if (window.location.hash) initial = decodeURIComponent(window.location.hash.slice(1));
  } catch (err) { /* ignore */ }
  setCat(initial);
})();
