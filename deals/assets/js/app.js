/* 홈DIY 최저가 자재 — 목록 렌더링 */
(function () {
  "use strict";

  var data = window.DEAL_DATA;
  if (!data) return;

  var state = { cat: "all", q: "", sort: "rec" };

  var $grid = document.getElementById("grid");
  var $chips = document.getElementById("chips");
  var $q = document.getElementById("q");
  var $sort = document.getElementById("sort");
  var $shown = document.getElementById("shown");
  var $catlabel = document.getElementById("catlabel");

  /* 기준일·개수 반영 */
  var asof = data.site.updated;
  ["asof", "asof2", "pill-updated"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    if (id === "pill-updated") el.textContent = "가격 조회 기준 " + asof;
    else el.textContent = asof + " 기준";
  });
  var $count = document.getElementById("pill-count");
  if ($count) $count.innerHTML = "품목 <b>" + data.products.length + "</b>개";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function won(n) {
    return Number(n).toLocaleString("ko-KR") + "원";
  }

  function catLabel(id) {
    for (var i = 0; i < data.categories.length; i++) {
      if (data.categories[i].id === id) return data.categories[i].label;
    }
    return id;
  }

  /* ── 필터 칩 ── */
  function buildChips() {
    data.categories.forEach(function (c) {
      var n = c.id === "all"
        ? data.products.length
        : data.products.filter(function (p) { return p.cat === c.id; }).length;
      if (c.id !== "all" && n === 0) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.dataset.cat = c.id;
      b.setAttribute("aria-pressed", c.id === state.cat ? "true" : "false");
      b.innerHTML = esc(c.label) + '<span class="n">' + n + "</span>";
      b.addEventListener("click", function () {
        state.cat = c.id;
        Array.prototype.forEach.call($chips.children, function (el) {
          el.setAttribute("aria-pressed", el.dataset.cat === state.cat ? "true" : "false");
        });
        render();
      });
      $chips.appendChild(b);
    });
  }

  /* ── 카드 HTML ── */
  function cardHTML(p) {
    var isSvg = /\.svg($|\?)/i.test(p.image.src);
    var kindTag = p.buy.kind === "affiliate"
      ? '<span class="tagline affiliate">제휴 링크</span>'
      : p.buy.kind === "direct"
        ? '<span class="tagline direct">직접 링크</span>'
        : '<span class="tagline none">제휴 링크 없음</span>';

    var compare = p.compare.map(function (c) {
      return '<div class="compare-row"><span class="label">' + esc(c.label) +
        (c.note ? '<span class="note">' + esc(c.note) + "</span>" : "") +
        '</span><span class="value">' + esc(c.value) + "</span></div>";
    }).join("");

    var specs = p.specs.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");

    var reviews = (p.reviews || []).map(function (r) {
      return '<a class="btn btn-ghost" href="' + esc(r.href) + '"' +
        (/^https?:/i.test(r.href) ? ' target="_blank" rel="noopener"' : "") +
        ">" + esc(r.label) + "</a>";
    }).join("");

    var buy;
    if (p.buy.kind === "none") {
      buy = '<span class="btn btn-buy is-none">' + esc(p.buy.label) + "</span>";
    } else {
      buy = '<a class="btn btn-buy" href="' + esc(p.buy.url) + '" target="_blank" rel="' +
        (p.buy.kind === "affiliate" ? "sponsored " : "") + 'noopener">' + esc(p.buy.label) +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg></a>';
    }

    return '<article class="card" data-id="' + esc(p.id) + '">' +
      '<div class="card-media' + (isSvg ? " light" : "") + '">' +
        '<img src="' + esc(p.image.src) + '" alt="' + esc(p.image.alt) + '"' +
          (isSvg ? ' class="contain"' : "") + ' loading="lazy" decoding="async">' +
        '<div class="save-badge"><b>' + p.savePct + '%</b><span>' + esc(won(p.saveKrw)) + " 차이</span></div>" +
        '<div class="overlay">' + kindTag + '<span class="credit">' + esc(p.image.credit) + "</span></div>" +
      "</div>" +
      '<div class="card-body">' +
        '<div class="catline">' + esc(catLabel(p.cat)) + '<span class="brand">' + esc(p.brand) + "</span></div>" +
        "<h2>" + esc(p.name) + "</h2>" +
        '<p class="headline">' + esc(p.headline) + "</p>" +
        '<ul class="specs">' + specs + "</ul>" +
        '<div class="pricebox">' + compare +
          '<div class="now"><span class="now-label">지금 최저가</span>' +
            '<span class="right"><span class="price">' + esc(p.priceText) + "</span>" +
            '<span class="sub">' + esc(p.priceSub) + "</span></span></div>" +
        "</div>" +
        '<p class="why">' + esc(p.why) + "</p>" +
        (p.caution ? '<p class="caution"><strong>주의</strong><span>' + esc(p.caution) + "</span></p>" : "") +
        '<div class="card-actions">' + buy +
          (reviews ? '<div class="reviews">' + reviews + "</div>" : "") +
        "</div>" +
      "</div>" +
    "</article>";
  }

  /* ── 렌더 ── */
  function render() {
    var q = state.q.trim().toLowerCase();
    var list = data.products.filter(function (p) {
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (!q) return true;
      var hay = [p.name, p.headline, p.brand, p.why, p.caution || "", p.specs.join(" "), catLabel(p.cat)]
        .join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (state.sort === "price") list.sort(function (a, b) { return a.priceKrw - b.priceKrw; });
    else if (state.sort === "save") list.sort(function (a, b) { return b.saveKrw - a.saveKrw; });
    else if (state.sort === "pct") list.sort(function (a, b) { return b.savePct - a.savePct; });

    $grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : '<div class="empty"><b>조건에 맞는 품목이 없습니다</b>다른 카테고리를 고르거나 검색어를 줄여 보세요.</div>';

    $shown.textContent = list.length;
    $catlabel.textContent = state.cat === "all" ? "전체" : catLabel(state.cat);
  }

  $q.addEventListener("input", function () { state.q = $q.value; render(); });
  $sort.addEventListener("change", function () { state.sort = $sort.value; render(); });

  buildChips();
  render();
})();
