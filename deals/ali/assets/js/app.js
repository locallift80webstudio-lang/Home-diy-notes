/* 알리익스프레스 생활 필수템 10종 (/deals/ali/) — 카드 렌더링 + 카테고리 필터 (의존성 없음)
 * 가격·평점·리뷰 수는 항목별 조회값(1~2·4~7·9~10번 2026-12-17 · 3번 2026-12-30 · 8번 2026-12-29, 일반 회원가·기본 선택 옵션 기준)입니다.
 * 카드 전체가 affiliateUrl(s.click.aliexpress.com)로 새 창에서 열립니다.
 */
(function () {
  "use strict";

  var data = window.ALI_ESSENTIALS;
  if (!data || !Array.isArray(data.items)) return;

  var $grid = document.getElementById("grid");
  var $chips = document.getElementById("chips");
  var $result = document.getElementById("result");
  var state = { cat: "all" };

  var TRUCK = '<svg class="truck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>';
  var STAR = '<svg class="star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>';
  var ARROW = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function won(n) {
    if (n == null) return "";
    return "\u20A9" + Number(n).toLocaleString("ko-KR");
  }

  function num(n) {
    if (n == null) return "";
    return Number(n).toLocaleString("ko-KR");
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

  /* 카드 링크는 모두 알리익스프레스 어필리에이트 링크(affiliateUrl)입니다. */
  function targetOf(it) {
    return it.affiliateUrl || it.productUrl || "https://ko.aliexpress.com/";
  }

  function rateHtml(it) {
    if (it.rating == null && it.reviewCount == null) return "";
    var out = '<span class="rate">';
    if (it.rating != null) out += STAR + "<b>" + esc(Number(it.rating).toFixed(1)) + "</b>";
    if (it.reviewCount != null) out += "<i>리뷰 " + esc(num(it.reviewCount)) + "</i>";
    return out + "</span>";
  }

  function priceHtml(it) {
    if (it.price == null) {
      return '<span class="buy"><span class="price"><b>가격 확인</b></span></span>';
    }
    var off = (it.listPrice && it.listPrice > it.price)
      ? Math.round((1 - it.price / it.listPrice) * 100) : 0;
    var out = '<span class="buy"><span class="price">';
    if (off) out += '<em class="off">' + off + "%</em>";
    out += "<b>" + esc(won(it.price)) + "</b>";
    if (off) out += "<s>" + esc(won(it.listPrice)) + "</s>";
    out += "</span>" + rateHtml(it) + "</span>";
    return out;
  }

  /* ── 필터 칩 ── */
  function buildChips() {
    var html = "";
    for (var i = 0; i < data.categories.length; i++) {
      var c = data.categories[i];
      var swatch = c.id === "all" ? "" : '<span class="swatch" aria-hidden="true"></span>';
      html += '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === state.cat ? "true" : "false") + '" title="' + esc(c.desc || c.label) + '">' +
        swatch + "<span>" + esc(c.label) + '</span><span class="cnt">' + countCat(c.id) + "</span></button>";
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
      var ship = it.shipping || data.site.shipping;
      html +=
        '<a class="card" href="' + esc(targetOf(it)) + '" target="_blank" rel="noopener noreferrer sponsored"' +
        ' data-cat="' + esc(it.cat) + '" data-no="' + no + '" data-aff="' + esc(it.affiliateUrl || "") + '"' +
        ' aria-label="' + no + "번 " + esc(it.title) + " — 알리익스프레스 상품 새 창으로 열기\">" +
          '<span class="thumb">' +
            '<img src="' + esc(it.img) + '" alt="' + esc(it.alt) + '" width="800" height="800" loading="' + (i < 4 ? "eager" : "lazy") + '" decoding="async">' +
            '<span class="num">' + no + "</span>" +
            '<span class="gap-pill">' + esc(it.badge) + "</span>" +
          "</span>" +
          '<span class="body">' +
            '<span class="cat-chip">' + esc(catLabel(it.cat)) + "</span>" +
            "<h3>" + esc(it.title) + "</h3>" +
            '<span class="sub">' + esc(it.sub) + "</span>" +
            '<span class="prod"><span class="prod-label">알리 판매 상품</span><span class="prod-t">' + esc(it.productName) + "</span></span>" +
            priceHtml(it) +
            '<span class="meta-row"><span class="sold">판매 <b>' + esc(it.sold) + "</b></span></span>" +
            '<span class="ship">' + TRUCK + "<span>" + esc(ship) + "</span></span>" +
            '<span class="summary">' + esc(it.summary) + "</span>" +
            '<span class="where-m">가격 기준일 ' + esc(it.checkedAt || data.site.updated) + "</span>" +
            '<ul class="facts">' +
              "<li><b>옵션</b><span>" + esc(it.sub) + "</span></li>" +
              "<li><b>판매</b><span>" + esc(it.sold) + "</span></li>" +
              "<li><b>배송</b><span>" + esc(ship) + "</span></li>" +
              "<li><b>기준</b><span>" + esc(it.checkedAt || data.site.updated) + " 조회 · 일반 회원가</span></li>" +
            "</ul>" +
            '<span class="go"><span>알리익스프레스에서 보기</span>' + ARROW + "</span>" +
          "</span>" +
        "</a>";
    }
    $grid.innerHTML = html;
  }

  buildChips();
  buildCards();

  var initial = "all";
  try {
    var q = new URLSearchParams(window.location.search).get("cat");
    if (q) initial = q;
    else if (window.location.hash) initial = decodeURIComponent(window.location.hash.slice(1));
  } catch (err) { /* ignore */ }
  setCat(initial);
})();
