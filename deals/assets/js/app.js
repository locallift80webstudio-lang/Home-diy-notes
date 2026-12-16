/* 최저가 픽 — 목록·필터·상세 렌더링 (의존성 없음) */
(function () {
  "use strict";

  var data = window.DEAL_DATA;
  if (!data) return;

  var site = data.site;
  var state = { cat: "all", q: "", sort: "popular", rated48: false, rocket: false };

  var $grid = document.getElementById("grid");
  var $tabs = document.getElementById("tabs");
  var $q = document.getElementById("q");
  var $sortwrap = document.getElementById("sortwrap");
  var $result = document.getElementById("result");
  var $rated = document.getElementById("f-rated");
  var $rocket = document.getElementById("f-rocket");
  var $modal = document.getElementById("modal");
  var $sheetBody = document.getElementById("sheetBody");
  var $sheetCta = document.getElementById("sheetCta");
  var $sheetTitle = document.getElementById("sheetTitle");

  var lastFocus = null;

  /* ── 유틸 ── */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function won(n) { return Number(n).toLocaleString("ko-KR") + "원"; }
  function catLabel(id) {
    for (var i = 0; i < data.categories.length; i++) {
      if (data.categories[i].id === id) return data.categories[i].label;
    }
    return id;
  }
  function disc(p) {
    if (!p.listPrice || p.listPrice <= p.price) return null;
    return Math.round((1 - p.price / p.listPrice) * 100);
  }
  function searchUrl(kind, q) { return site.search[kind] + encodeURIComponent(q); }

  var STAR_ON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.6 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg>';
  var STAR_OFF = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.6 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg>';

  function stars(rating) {
    if (rating == null) return "";
    var full = Math.round(rating);
    var out = '<span class="stars" aria-hidden="true">';
    for (var i = 1; i <= 5; i++) {
      out += '<span class="' + (i <= full ? "on" : "off") + '">' + STAR_ON + "</span>";
    }
    return out + "</span>";
  }

  function metric(p) {
    /* 정렬용 대표값 */
    if (state.sort === "priceAsc") return p.price;
    if (state.sort === "priceDesc") return -p.price;
    if (state.sort === "rating") return p.rating == null ? -1 : p.rating;
    if (state.sort === "discount") {
      var d = disc(p);
      return d == null ? -1 : d;
    }
    return p.reviews;
  }

  function sortList(list) {
    list.sort(function (a, b) {
      var ma = metric(a), mb = metric(b);
      if (mb !== ma) return mb - ma;
      return b.reviews - a.reviews;
    });
    return list;
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    return data.products.filter(function (p) {
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (state.rated48 && !(p.rating != null && p.rating >= 4.8)) return false;
      if (state.rocket && !(p.tags || []).some(function (t) { return t.indexOf("로켓") === 0 || t === "로켓배송"; })) {
        if (!/로켓/.test(p.ship)) return false;
      }
      if (!q) return true;
      var hay = [
        p.name, p.sub, p.brand, p.model || "", p.bestFor,
        (p.specs || []).join(" "), (p.pros || []).join(" "), (p.voices || []).join(" "),
        (p.caution || []).join(" "), catLabel(p.cat), (p.tags || []).join(" ")
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  /* ── 카테고리 탭 ── */
  function buildTabs() {
    data.categories.forEach(function (c) {
      var n = c.id === "all"
        ? data.products.length
        : data.products.filter(function (p) { return p.cat === c.id; }).length;
      if (c.id !== "all" && n === 0) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tab";
      b.setAttribute("role", "tab");
      b.dataset.cat = c.id;
      b.setAttribute("aria-selected", c.id === state.cat ? "true" : "false");
      b.innerHTML = esc(c.label) + '<span class="n">' + n + "</span>";
      b.addEventListener("click", function () {
        state.cat = c.id;
        Array.prototype.forEach.call($tabs.querySelectorAll(".tab"), function (el) {
          el.setAttribute("aria-selected", el.dataset.cat === state.cat ? "true" : "false");
        });
        render();
      });
      $tabs.appendChild(b);
    });
  }

  /* ── 카드 ── */
  function cardHTML(p, rank) {
    var d = disc(p);
    var badge = d == null
      ? '<span class="badge low">최저가</span>'
      : '<span class="badge">' + d + "%</span>";
    var rating = p.rating == null
      ? '<div class="ratingline"><span class="cnt">리뷰 ' + p.reviews.toLocaleString("ko-KR") + "건 · 평점 미표기</span></div>"
      : '<div class="ratingline">' + stars(p.rating) + "<b>" + p.rating.toFixed(1) + "</b>" +
        '<span class="cnt">(' + p.reviews.toLocaleString("ko-KR") + ')</span></div>';
    var priceLine = '<div class="priceline">' +
      (d != null ? '<span class="pct">' + d + "%</span>" : "") +
      '<span class="now">' + Number(p.price).toLocaleString("ko-KR") + "<small>원</small></span>" +
      (p.listPrice ? '<span class="was">' + Number(p.listPrice).toLocaleString("ko-KR") + "원</span>" : "") +
      "</div>";
    var delivClass = /로켓/.test(p.ship) ? "deliv rocket" : (/무료/.test(p.ship) ? "deliv" : "deliv gray");

    return '<article class="card" role="button" tabindex="0" data-id="' + esc(p.id) + '" aria-label="' + esc(p.name) + ' 상세 보기">' +
      '<div class="thumb">' +
        badge +
        '<img src="' + esc(p.image.src) + '" alt="' + esc(p.image.alt) + '" loading="lazy" decoding="async">' +
        '<span class="imgnote">대표 이미지</span>' +
        (rank <= 3 && state.sort === "popular" && state.cat === "all" && !state.q ? '<span class="rank">인기 ' + rank + "위</span>" : "") +
      "</div>" +
      '<div class="card-body">' +
        '<div class="brandline"><span class="b">' + esc(p.brand) + "</span>" +
          ((p.tags || []).length ? '<span class="tag">' + esc(p.tags[0]) + "</span>" : "") +
        "</div>" +
        "<h2>" + esc(p.name) + "</h2>" +
        '<p class="sub">' + esc(p.sub) + "</p>" +
        rating +
        priceLine +
        '<a class="cardbuy" href="' + esc(p.affiliateUrl || searchUrl("coupang", p.query)) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(p.name) + ' 쿠팡에서 최저가 보기">' +
          "쿠팡 최저가 보기" +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>' +
        "</a>" +
        '<div class="cardfoot">' +
          '<span class="' + delivClass + '">' + esc(p.ship) + "</span>" +
          '<span class="seemore">상세<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>' +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function render() {
    var list = sortList(filtered());
    $grid.innerHTML = list.length
      ? list.map(function (p, i) { return cardHTML(p, i + 1); }).join("")
      : '<div class="empty"><b>조건에 맞는 상품이 없습니다</b>카테고리를 바꾸거나 검색어를 줄여 보세요.</div>';

    var label = state.cat === "all" ? "전체" : catLabel(state.cat);
    var extra = [];
    if (state.rated48) extra.push("별점 4.8 이상");
    if (state.rocket) extra.push("로켓배송");
    $result.innerHTML = "<b>" + list.length + "</b>개 상품 · " + esc(label) +
      (state.q.trim() ? " · ‘" + esc(state.q.trim()) + "’ 검색" : "") +
      (extra.length ? " · " + esc(extra.join(" · ")) : "");
  }

  /* ── 상세 ── */
  function detailHTML(p) {
    var d = disc(p);
    var priceBlock =
      '<div class="pricebox">' +
        '<div class="row1">' +
          (d != null ? '<span class="pct">' + d + "%</span>" : "") +
          '<span class="now">' + won(p.price) + "</span>" +
          (p.listPrice ? '<span class="was">' + won(p.listPrice) + "</span>" : "") +
        "</div>" +
        '<div class="src">' + esc(p.reviewSrc) + " 표시가 · " + esc(p.asOf) + " 조회 · " + esc(p.ship) + "</div>" +
      "</div>";

    var ratingLine = p.rating == null
      ? '<div class="detail-rating"><span>리뷰 ' + p.reviews.toLocaleString("ko-KR") + "건 · 판매처에 평점 표기 없음</span></div>"
      : '<div class="detail-rating">' + stars(p.rating) + "<b>" + p.rating.toFixed(1) + "</b>" +
        "<span>· " + esc(p.reviewSrc) + " 리뷰 " + p.reviews.toLocaleString("ko-KR") + "건</span></div>";

    var cmpRows = (p.compare || []).map(function (c) {
      return "<tr><td>" + esc(c.label) + (c.note ? '<span class="note">' + esc(c.note) + "</span>" : "") +
        '</td><td class="v">' + esc(c.value) + "</td></tr>";
    }).join("");

    var sources = (p.sources || []).map(function (s) {
      return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener nofollow">' + esc(s.label) + "</a>";
    }).join(" · ");

    return '<div class="detail-top">' +
        '<div class="pic">' +
          (d != null ? '<span class="badge">' + d + "% 할인</span>" : '<span class="badge">최저가</span>') +
          '<img src="' + esc(p.image.src) + '" alt="' + esc(p.image.alt) + '" decoding="async">' +
        "</div>" +
        '<div class="info">' +
          '<div class="brand">' + esc(p.brand) + " · " + esc(catLabel(p.cat)) + "</div>" +
          "<h3>" + esc(p.name) + "</h3>" +
          '<p class="sub">' + esc(p.sub) + "</p>" +
          ratingLine +
          priceBlock +
        "</div>" +
      "</div>" +
      '<div class="detail-sections">' +
        '<div class="bestfor"><b>이런 분께 →</b> ' + esc(p.bestFor) + "</div>" +

        '<div class="block"><h4>핵심 장점</h4><ul>' +
          (p.pros || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
        "</ul></div>" +

        '<div class="block voices"><h4 class="orange">후기에서 자주 나온 이야기</h4><ul>' +
          (p.voices || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
        "</ul></div>" +

        '<div class="block"><h4 class="blue">주요 사양</h4><div class="specchips">' +
          (p.specs || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") +
        "</div></div>" +

        '<div class="block"><h4 class="blue">가격 비교</h4><table class="cmp"><thead><tr><th>구분</th><th style="text-align:right">가격</th></tr></thead><tbody>' +
          cmpRows + "</tbody></table></div>" +

        '<div class="block warn"><h4>구매 전 확인</h4><ul>' +
          (p.caution || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
        "</ul></div>" +

        '<div class="srcline">가격·평점 출처: ' + (sources || "판매처 표시") + "<br>" +
          "가격은 판매처 사정으로 수시로 바뀝니다. 결제 전 판매처에서 다시 확인하세요.<br>" +
          esc(site.imageNote) + "</div>" +
      "</div>";
  }

  function ctaHTML(p) {
    var buyHref = p.affiliateUrl || searchUrl("coupang", p.query);
    var isAff = !!p.affiliateUrl;
    return '<div class="ctablock">' +
      '<a class="buybtn" href="' + esc(buyHref) + '" target="_blank" rel="noopener noreferrer">' +
        (isAff ? "쿠팡에서 최저가 보기" : "최저가 보러가기") +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>' +
      "</a>" +
      (isAff ? '<p class="ctanote">쿠팡 파트너스 활동의 일환으로 일정액의 수수료를 받을 수 있습니다.</p>' : "") +
      "</div>" +
      '<div class="altlinks">' +
        '<a href="' + esc(searchUrl("naver", p.query)) + '" target="_blank" rel="noopener nofollow">네이버 최저가</a>' +
        '<a href="' + esc(searchUrl("danawa", p.query)) + '" target="_blank" rel="noopener nofollow">다나와</a>' +
      "</div>";
  }

  function openDetail(id) {
    var p = null;
    for (var i = 0; i < data.products.length; i++) if (data.products[i].id === id) p = data.products[i];
    if (!p) return;
    lastFocus = document.activeElement;
    $sheetBody.innerHTML = detailHTML(p);
    $sheetCta.innerHTML = ctaHTML(p);
    $sheetCta.hidden = false;
    $sheetTitle.textContent = p.brand;
    $sheetTitle.setAttribute("data-sub", catLabel(p.cat));
    $modal.dataset.open = "true";
    document.body.style.overflow = "hidden";
    $sheetBody.scrollTop = 0;
    var btn = $modal.querySelector(".close");
    if (btn) btn.focus({ preventScroll: true });
  }

  function closeDetail() {
    $modal.dataset.open = "false";
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ── 이벤트 ── */
  $grid.addEventListener("click", function (e) {
    if (e.target.closest("a")) return; /* 카드 안 구매 링크는 링크대로 이동 */
    var card = e.target.closest(".card");
    if (card) openDetail(card.dataset.id);
  });
  $grid.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest("a")) return;
    var card = e.target.closest(".card");
    if (card) { e.preventDefault(); openDetail(card.dataset.id); }
  });

  $modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeDetail();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && $modal.dataset.open === "true") closeDetail();
  });

  var t = null;
  $q.addEventListener("input", function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = $q.value; render(); }, 140);
  });
  $q.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { clearTimeout(t); state.q = $q.value; render(); }
  });
  document.getElementById("search-btn").addEventListener("click", function () {
    clearTimeout(t); state.q = $q.value; render();
  });

  $sortwrap.addEventListener("click", function (e) {
    var b = e.target.closest(".sortbtn");
    if (!b) return;
    state.sort = b.dataset.sort;
    Array.prototype.forEach.call($sortwrap.querySelectorAll(".sortbtn"), function (el) {
      el.setAttribute("aria-pressed", el.dataset.sort === state.sort ? "true" : "false");
    });
    render();
  });

  $rated.addEventListener("change", function () { state.rated48 = $rated.checked; render(); });
  $rocket.addEventListener("change", function () { state.rocket = $rocket.checked; render(); });

  /* 기준일 표기 */
  ["asof", "asof2", "hero-asof"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.textContent = site.updated + " 기준";
  });

  buildTabs();
  render();
})();
