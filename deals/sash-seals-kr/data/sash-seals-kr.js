/* 샷시 바람막이·문풍지 20종 — 한국 아파트 샷시 기준 신규 20종 (2026-12-17)
 *
 * ■ 이 파일 하나만 고치면 화면이 바뀝니다.
 *   items[i].linkUrl  ← 제휴 링크(쿠팡 파트너스 link.coupang.com)
 *   linkUrl이 비어 있으면 query(검색어)로 네이버 쇼핑 검색 주소를 자동으로 만듭니다.
 *   20개 모두 쿠팡 파트너스 단축 링크(link.coupang.com)가 들어 있습니다. (2026-12-17 꼬미 발급)
 *
 * ■ 가격·평점·리뷰는 2026-12-17 조회값입니다. 게시 전 상품 페이지에서 재확인하세요.
 * ■ cat 값은 categories의 id 중 하나여야 위치 필터에 잡힙니다.
 */
window.SASH_SEALS_KR = {
  site: {
    name: "샷시 바람막이·문풍지 20종 (한국 샷시 기준)",
    updated: "2026-12-17",
    disclosure: "이 게시물은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."
  },

  categories: [
    {"id": "all", "label": "전체", "desc": "20종 한눈에"},
    {"id": "overlap", "label": "풍지판·겹침부", "desc": "겹침 틈·모서리·잠금"},
    {"id": "rail", "label": "바닥레일·배수", "desc": "하부 레일·배수구·창틀 골"},
    {"id": "frame", "label": "창틀 테두리", "desc": "코킹·충진·결로"},
    {"id": "door", "label": "현관·방문 하단", "desc": "문밑 틈"},
  ],

  items: [
    {
      no: 1, id: "corner-double-seal-strip", cat: "overlap",
      title: "L자 코너 2중 씰링 문풍지", sub: "패브릭 외피에 스트로폼 코어를 넣은 코너 밀착형",
      summary: "문짝·창짝 모서리를 따라 L자로 꺾어 붙이는 2중 씰링 구조로, 평면 테이프가 들뜨기 쉬운 코너 단차를 감싸며 밀폐한다. 안쪽 스트로폼 코어가 눌리며 틈을 채워 외풍과 미세먼지를 줄인다.",
      where: "현관문·베란다 창짝 세로 모서리와 창틀 겹침부", gap: "모서리를 따라 이어지는 세로 겹침 틈", material: "패브릭 외피·스트로폼 코어·접착 테이프",
      tip: "붙일 면의 먼지를 닦고, 주름이 있으면 드라이기로 살짝 펴서 붙인다. 문을 닫은 위치를 기준으로 모서리에 맞춰 눌러 붙인다.",
      diff: "기존 실리콘 D/E/P/I/T형은 고무 단면이 틈에 끼어 메우는 방식이고, 이 구조는 패브릭 외피 속 스트로폼 코어가 코너를 감싸며 눌리는 2중 씰링이다. 평면 광폭 테이프(2번)와 달리 모서리 단차에 꺾어 붙이는 전용 형태다.",
      visual: "문 모서리를 L자로 감싸 붙은 회색 2중 씰링 문풍지 단면",
      img: "img/01-corner-double-seal-strip.png", alt: "현관문 모서리에 L자로 붙어 세로 틈을 막은 문풍지",
      query: "완벽차단 신소재 문풍지 L자 코너 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYpclY7wG",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "퍼펙트포유 완벽차단 문풍지 그레이, 3개",
      price: 5000, listPrice: null,
      rating: 4.6, reviewCount: 3283,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/8633772218?vendorItemId=92680655904", asOf: "2026-12-17"
    },
    {
      no: 2, id: "crescent-wide-tape", cat: "overlap",
      title: "크리센트 주변 겹침부 광폭 투명 마감 테이프", sub: "전용 커버가 없어 광폭 실리콘 마감 구조로 교체",
      summary: "크리센트 잠금장치 주변은 창짝이 겹치고 단차가 생겨 좁은 문풍지로는 덮기 어렵다. 전용 방풍 커버·패드는 확인되지 않아, 폭 11cm 광폭 투명 실리콘 테이프로 잠금장치 주변 겹침부를 넓게 덮는 구조로 교체했다.",
      where: "크리센트 잠금장치 주변 창짝 겹침부", gap: "잠금부 단차와 세로 겹침 틈", material: "투명 실리콘 광폭 테이프",
      tip: "창을 닫고 크리센트를 잠근 상태에서 붙여야 닫힘 위치 기준으로 밀착된다. 잠금 레버가 움직이는 범위는 피해서 재단한다.",
      diff: "기존 실리콘 D/E/P/I/T형은 단면 형상으로 틈에 끼워 메우는 방식이고, 이 구조는 평면 광폭 시트로 단차 위를 덮어 밀폐한다. 원터치 창문잠금 스토퍼처럼 창을 고정하는 부품도 아니다.",
      visual: "크리센트 주변 단차를 광폭 투명 테이프가 덮은 모습",
      img: "img/02-crescent-wide-tape.png", alt: "잠금장치 주변 겹침부를 투명 광폭 테이프로 덮은 창문",
      query: "크리센트 잠금장치 틈 방풍 커버 창문 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYpZaBZ0u",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "넓은 실리콘 투명 문풍지 두꺼운 광폭 테이프 외풍 먼지 바람 소음 차단 틈막이 방풍 에어컨 틈새 사계절 난방 냉방, 폭 11cm, 1개",
      price: 13990, listPrice: null,
      rating: 4.6, reviewCount: 246,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/9673035242?itemId=28922392981&searchId=feed-b58793a13f914b248f77db2a5b051df2-3.3.37%3Aview_together_ads-P8411431446&vendorItemId=92423173802&sourceType=SDP_ADS&clickEventId=5b5d8800-b94e-11f1-a029-19a216a46166", asOf: "2026-12-17"
    },
    {
      no: 3, id: "sash-mohair-replacement", cat: "overlap",
      title: "샷시 홈 끼움 교체형 모헤어(비접착)", sub: "붙이는 모헤어가 아니라 창짝 홈에 끼우는 순정 교체형",
      summary: "낡아 눌리거나 빠진 샷시 모헤어를 창짝 홈에서 빼고 새 모헤어를 끼워 넣는 교체형이다. 털 높이가 겹침부 틈을 다시 채워 외풍·벌레 유입을 줄인다.",
      where: "창짝 겹침부 모헤어 홈(하이샷시 4.8mm 홈)", gap: "모헤어가 눌려 벌어진 겹침부 틈", material: "모헤어(털 높이 7mm)·비접착 끼움형",
      tip: "기존 모헤어 홈 폭(4.8mm/6.4mm 등)과 털 높이를 실측하고 규격을 맞춘다. 접착식이 아니라 홈에 밀어 넣어 고정한다.",
      diff: "기존 부착형 모헤어·방충망 롱모헤어는 접착 테이프로 표면에 붙이는 방식이고, 이 구조는 창짝 홈에 끼우는 순정 교체형이라 원래 기밀 라인을 복원한다. 3연동 중문 광폭 모헤어(4번)와 달리 샷시 창짝 홈 규격 전용이다.",
      visual: "창짝 홈에 모헤어 스트립을 밀어 넣는 단면",
      img: "img/03-sash-mohair-replacement.png", alt: "샷시 창짝 홈에 새 모헤어를 끼워 넣는 모습",
      query: "하이샷시 모헤어 4.8mm 비접착 교체 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYqMjYhBA",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "하이샷시 모헤어 4.8mm 외풍차단 50M/100M 털높이 7mm 비접착 팜샵 셀프 모헤어 1개",
      price: 14000, listPrice: 22900,
      rating: 4.3, reviewCount: 106,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/9201119646?vendorItemId=4196272885", asOf: "2026-12-17"
    },
    {
      no: 4, id: "triple-door-wide-mohair", cat: "overlap",
      title: "3연동 중문 세로 겹침부 광폭 모헤어(23mm)", sub: "중문 세로 겹침 틈을 넓은 털 폭으로 덮는 구조",
      summary: "3연동 중문은 문짝끼리 세로로 겹치는 구간이 길어 좁은 모헤어로는 틈이 남기 쉽다. 폭 23mm 광폭 모헤어를 세로 겹침부에 붙여 문이 슬라이드할 때도 털이 틈을 계속 덮게 하는 구조다.",
      where: "3연동 중문 문짝 세로 겹침부", gap: "세로로 긴 겹침 틈", material: "광폭 모헤어(23mm)",
      tip: "겹침부 길이를 재고, 문을 여닫을 때 털이 반대 문짝에 닿되 걸리지 않는 폭인지 확인한다.",
      diff: "기존 부착형 모헤어·방충망 롱모헤어는 창틀·방충망 틈용 좁은 폭이 중심이고, 이 구조는 중문 세로 겹침 전용으로 23mm 광폭을 길게 붙이는 점이 다르다.",
      visual: "3연동 중문 세로 겹침부에 광폭 모헤어가 붙은 모습",
      img: "img/04-triple-door-wide-mohair.png", alt: "중문 문짝 사이 세로 틈을 넓은 모헤어가 덮은 모습",
      query: "3연동 중문 겹침부 가스켓 모헤어 틈막이 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYrzYw9AW",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "2026년형 슥잠 실내 열유출방지 모헤어 문풍지 2.5M, 23mm, 3개",
      price: 14450, listPrice: 16500,
      rating: 4.6, reviewCount: 1742,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/8437172107?vendorItemId=87941725675", asOf: "2026-12-17"
    },
    {
      no: 5, id: "balcony-sill-pad", cat: "overlap",
      title: "발코니 확장창 하부 문턱 틈막이 패드(2M)", sub: "하부 문턱·레일 구간을 긴 패드로 덮는 구조",
      summary: "발코니 확장창 하부는 문턱과 레일이 길게 이어져 찬바람이 바닥 쪽으로 들어오기 쉽다. 2M 길이 패드를 하부 구간에 길게 대어 문턱 틈을 한 번에 덮는 구조다.",
      where: "발코니 확장창 하부 문턱·레일", gap: "하부 문턱을 따라 이어지는 긴 틈", material: "틈막이 패드",
      tip: "하부 길이와 패드 두께를 재고, 창짝이 지나가는 구간에서 패드가 걸리지 않는지 먼저 대어 본다.",
      diff: "기존 하부레일 스펀지블록은 짧은 블록으로 레일 구멍을 막고, 창틀 쫄대는 틀에 끼우는 방식이다. 이 구조는 2M 패드를 하부 문턱 전체 길이에 대는 점이 다르다.",
      visual: "확장창 하부 문턱을 따라 긴 패드가 놓인 모습",
      img: "img/05-balcony-sill-pad.png", alt: "발코니 창 하부 문턱 틈을 긴 패드로 덮은 모습",
      query: "발코니 확장창 하부 문턱 방풍 패드 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYsk5crG8",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "베란다 샷시 틈막이 패드 2M (1개) [W29E8A9], 8개",
      price: 10830, listPrice: null,
      rating: 4.6, reviewCount: 822,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/168787585", asOf: "2026-12-17"
    },
    {
      no: 6, id: "upper-rail-guard-set", cat: "rail",
      title: "상부 가이드 레일용 상·하 세트 풍지판", sub: "아래 레일만 막고 위쪽 구멍을 놓쳤을 때",
      summary: "미닫이 창짝이 겹치는 자리의 상부 레일 구멍과 하부 구멍을 한 세트로 막는 풍지판이다. 하부만 막아도 위쪽에서 바람·벌레가 새면 상부 전용 조각이 있는 세트를 골라야 한다.",
      where: "미닫이 샷시 창짝이 겹치는 지점의 상부 가이드 레일 구멍(하부 조각은 반대쪽 레일 구멍)", gap: "상부 레일과 창짝 상단 사이의 사각 구멍 틈", material: "상품 페이지에서 재질 확인 불가",
      tip: "상·하 조각 모양이 다르므로 뒤집어 끼우지 말고, 레일 구멍 폭·높이를 먼저 재서 맞는지 확인한다. 창을 끝까지 여닫아 걸리지 않는지 시험한다.",
      diff: "기존 쐐기형·날개형 실리콘·모헤어 일체형 풍지판이 막는 방식(구조) 분류라면, 이 항목은 하부 중심 시공에서 놓치는 상부 가이드 레일 구멍까지 상·하 세트로 동시에 막는 위치 분류다.",
      visual: "미닫이 창 상부 레일 구멍에 흰 풍지판 조각이 끼워진 단면 일러스트, 아래 레일에도 같은 세트 조각 표시",
      img: "img/06-upper-rail-guard-set.png", alt: "상부 가이드 레일 구멍에 끼우는 상하 세트 풍지판 설치 위치 그림",
      query: "상하세트 풍지판 창문틈새막이",
      linkUrl: "https://link.coupang.com/a/jxYs6JWy4G",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "홈하우징 창문틈새막이 풍지판 (상하세트) 화이트",
      price: 900, listPrice: null,
      rating: 4.1, reviewCount: 113,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/6188626261", asOf: "2026-12-17"
    },
    {
      no: 7, id: "drain-backflow-guide", cat: "rail",
      title: "창틀 빗물 역류방지 배수 유도판", sub: "배수구멍을 덮는 캡이 아니라 물길을 밖으로 유도하는 판",
      summary: "창틀·창문 하단에 붙여 빗물 흐름을 꺾어 밖으로 유도하는 가드형 2m 제품이다. 배수구 구멍을 덮는 캡과 달리 물길 자체를 유도한다.",
      where: "미닫이 창문 하단 창틀·창짝 아래", gap: "창틀 홈에 고인 빗물이 실내 쪽으로 역류하는 물길 틈", material: "방수 가드 스트립(블랙, 2m)",
      tip: "창틀 폭에 맞춰 재단해 붙인다. 배수구멍 자체를 막으면 물이 고이므로 구멍을 완전히 봉하지 않는다.",
      diff: "기존 배수구캡은 배수홀 입구를 덮어 벌레 유입을 줄이는 단순 캡인 반면, 이 제품은 홈을 따라 길게 설치해 빗물 흐름 자체를 유도·역류방지하는 판형 구조로 상품명에 표기돼 있다. 밸브형 캡 실상품은 확인하지 못해 같은 배수 카테고리의 유도판으로 교체했다.",
      visual: "창틀 홈을 따라 길게 놓인 검은 배수 유도판과 빗물이 바깥쪽으로 흐르는 화살표 일러스트",
      img: "img/07-drain-backflow-guide.png", alt: "창틀 홈 폭에 맞춰 넣는 역류방지 배수 유도판과 배수 방향 그림",
      query: "창문 빗물 차단 방수 가드 창틀 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYtZgvFM4",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "리브문 창문 빗물 차단 방수 가드 2M 블랙",
      price: 9200, listPrice: null,
      rating: 4.0, reviewCount: 80,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/9432106676?itemId=28044720463&vendorItemId=95001633446", asOf: "2026-12-17"
    },
    {
      no: 8, id: "screen-frame-pe-foam-pad", cat: "rail",
      title: "방충망 프레임 가장자리 PE폼 패드 틈막이", sub: "방충망 틀과 창틀 사이 벌어진 가장자리 틈을 폼 패드로 메울 때",
      summary: "PE폼 패드를 방충망 프레임 가장자리와 창틀 레일 사이 틈에 눌러 끼워 벌레·외풍 길을 줄이는 패드형 틈막이다. 기존 EPDM 가스켓 상품이 쿠팡 파트너스 제한 상품이라 링크 발급이 안 돼 같은 가장자리 틈 용도의 PE폼 패드로 교체했다.",
      where: "방충망 프레임과 창틀 레일이 맞닿는 가장자리 틈", gap: "방충망 틀 둘레와 창틀 사이의 벌어진 틈", material: "PE폼(그레이, 1M)",
      tip: "방충망 틀과 창틀 사이 간격을 먼저 재고, 패드가 방충망 여닫힘을 방해하지 않는 두께인지 확인한다. 길이는 가장자리 길이에 맞춰 절단한다.",
      diff: "기존 부착형 모헤어·방충망 롱모헤어는 털(모) 스트립을 붙이는 방식이고, 9번 인서트 바는 레일 골 전체를 길게 채우는 끼움형인 반면, 이 항목은 방충망 프레임 가장자리 틈에 PE폼 패드를 눌러 메우는 구조다. 기존 EPDM 가스켓 매칭 상품은 파트너스 제한 상품이라 교체했다.",
      visual: "방충망 프레임 가장자리와 창틀 사이에 회색 PE폼 패드가 눌려 끼워진 단면 일러스트",
      img: "img/08-screen-frame-pe-foam-pad.png", alt: "방충망 프레임 가장자리 틈에 끼우는 PE폼 패드 설치 그림",
      query: "애드라이프 창틈막이 PE폼 그레이 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYMengerY",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "애드라이프 창틈막이 PE폼 그레이 1M",
      price: 3500, listPrice: null,
      rating: 4.5, reviewCount: 57,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/9204680622?vendorItemId=93495968629", asOf: "2026-12-17"
    },
    {
      no: 9, id: "rail-insert-bar", cat: "rail",
      title: "레일 홈에 끼우는 단열 인서트 바", sub: "붙이지 않고 레일 골 전체를 길게 채우는 끼움형",
      summary: "접착 테이프로 붙이는 대신 창틀 레일 홈 안에 눌러 끼워 골 전체를 채우는 긴 바형 틈막이다. 겨울용·창문용으로 표기됐다.",
      where: "창틀 하부·측면 레일 홈 안쪽 전체 길이", gap: "레일 골을 따라 길게 이어지는 빈 공간 틈", material: "상품 페이지에서 재질 확인 불가(끼우는 폼형으로 판매)",
      tip: "사이즈(M 등)가 레일 홈 폭과 맞아야 고정되므로 홈 폭을 먼저 잰다. 창짝이 지나는 자리까지 채우면 여닫힘이 뻑뻑해질 수 있어 닫힌 상태에서 남는 골부터 채운다.",
      diff: "기존 하부레일 스펀지블록은 레일 끝·겹침 지점의 짧은 구멍을 블록으로 막는 반면, 인서트 바는 레일 골을 길이 방향으로 길게 채워 골 자체의 빈 공간을 없애는 구조다.",
      visual: "창틀 레일 골 안에 긴 바형 인서트가 눌러 끼워진 단면과 길이 방향 일러스트",
      img: "img/09-rail-insert-bar.png", alt: "레일 홈 전체에 끼워 넣는 단열 인서트 바 설치 그림",
      query: "끼우는 문풍지 창틀 레일 홈 인서트",
      linkUrl: "https://link.coupang.com/a/jxYvDwD456",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "에코와이드 끼우는 문풍지 창문 틈새막이 외풍 창틀 바람막이 M, 4개",
      price: 14600, listPrice: 40500,
      rating: 4.6, reviewCount: 2036,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/8416474413?vendorItemId=93508859658", asOf: "2026-12-17"
    },
    {
      no: 10, id: "sill-absorbent-cushion", cat: "rail",
      title: "창틀 하단 결로흡수 쿠션형 틈막이", sub: "하부 창틀 얹는 쿠션 · 외풍+결로 동시 대응",
      summary: "하부 창틀 위에 길게 얹는 쿠션이 창짝 아래 틈으로 드는 외풍을 막고 결로 물기도 흡수해요. 레일 홈에 끼우는 방식이 아니라 얹어 쓰는 구조입니다.",
      where: "샷시 하부 창틀 위·창짝 아래 틈", gap: "창틀 하단 약 90cm 구간, 5등분 절단 가능", material: "흡수 쿠션(섬유·흡수재)",
      tip: "창틀 폭과 길이를 재고, 창짝을 여닫을 때 쿠션이 밀리지 않는지 확인하세요. 물기를 머금으면 말려서 재사용합니다.",
      diff: "기존 하부레일 스펀지블록·쫄대는 레일 홈에 끼우는 구조, 이건 창틀 위에 얹는 쿠션형으로 설치 방식이 다르고 결로 흡수를 겸함. door 카테고리 브러시 스윕과 중복이라 교체함.",
      visual: "흰 샷시 하부 창틀 위에 길게 얹힌 회색 쿠션형 틈막이와 절단선 일러스트",
      img: "img/10-sill-absorbent-cushion.png", alt: "샷시 하부 창틀에 얹은 결로흡수 쿠션 틈막이 일러스트",
      query: "창틀 하단 결로흡수 쿠션 외풍차단",
      linkUrl: "https://link.coupang.com/a/jxYwrswt1o",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "플러스라인 창틀 하단 외풍차단 결로흡수 쿠션 5등분 가능 90cm, 2개",
      price: 19800, listPrice: null,
      rating: 4.5, reviewCount: 156,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/8451599828?vendorItemId=93116728402", asOf: "2026-12-17"
    },
    {
      no: 11, id: "window-sealant-caulk", cat: "frame",
      title: "창호용 실리콘 실란트(코킹재)", sub: "창틀-벽체 사이 갈라진 마감 틈을 다시 메우는 고정 틈 전용",
      summary: "움직이지 않는 창틀 테두리와 벽체 사이 실리콘이 갈라지거나 떨어졌을 때, 낡은 실리콘을 걷어내고 새로 쏴서 바람·빗물 길을 끊는 보수재다. 여닫히는 창짝 틈에는 쓰지 않는다.",
      where: "창틀 바깥 테두리와 벽체·타일이 만나는 고정 접합부, 베란다 창 하단 모서리", gap: "실리콘이 갈라져 틈이 보이거나 손톱이 들어갈 만큼 벌어진 고정 틈", material: "창호·베란다 방수용 실리콘 실란트(백색 등 창틀 색상 맞춤)",
      tip: "들뜬 기존 실리콘을 완전히 제거하고 먼지·물기를 말린 뒤 양쪽에 마스킹테이프를 붙여 쏘면 라인이 깔끔하다. 실외측 고층 작업은 직접 하지 않는다.",
      diff: "기존 실리콘 D/E/P/I/T형·EPDM·EVA 폼은 여닫히는 창짝 틈에 붙이는 탈착형 문풍지인 반면, 실란트는 움직이지 않는 창틀-벽체 고정 접합부를 영구히 메우는 보수재다. 갈라진 기존 코킹을 걷어내고 다시 쏘는 작업이라 붙이는 틈막이와 역할이 다르다.",
      visual: "흰 창틀 테두리와 벽 사이 갈라진 실리콘을 제거한 뒤 새 실리콘을 쏘는 클로즈업 단면 일러스트",
      img: "img/11-window-sealant-caulk.png", alt: "창틀과 벽 사이 틈에 실리콘 실란트를 새로 쏘는 모습",
      query: "창틀용 실리콘 다우실 1000 창호 베란다 방수",
      linkUrl: "https://link.coupang.com/a/jxYxi16QeG",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "에스테크 베란다용 창틀용 실리콘 다우실 1000 창호 베란다 방수 백색, 백색, 1개",
      price: 6240, listPrice: null,
      rating: 4.6, reviewCount: 163,
      seller: "쿠팡", productUrl: "https://m.coupang.com/vm/products/7357743716?itemId=24027953264&vendorItemId=93427651732", asOf: "2026-12-17"
    },
    {
      no: 12, id: "round-backer-rod", cat: "frame",
      title: "원형 백업제(가래떡 스펀지)", sub: "깊은 모서리·접합부 틈을 먼저 채우는 원형 충진재",
      summary: "창틀 모서리나 벽체 접합부 틈이 깊어 실리콘만으로 메우기 어려울 때, 원형 스펀지 백업제를 눌러 넣어 깊이를 줄인 뒤 그 위에 실란트로 마감한다. 코너 실링 패치의 소매 상품이 확인되지 않아 실제 판매되는 접합부 충진재로 교체했다.",
      where: "창틀 모서리 접합부, 창틀-벽체 사이 깊게 벌어진 고정 틈", gap: "실리콘이 속으로 빠져드는 깊고 넓은 고정 틈", material: "원형 실리콘·스펀지 백업제(틈보다 조금 굵은 지름 선택)",
      tip: "틈 폭보다 약간 굵은 지름을 골라 눌러 넣어야 빠지지 않는다. 백업제만으로 마감하지 말고 표면은 실란트로 덮는다.",
      diff: "기존 폼·실리콘 문풍지는 표면 틈을 덮는 마감재이고, 백업제는 실리콘을 쏘기 전에 깊은 틈 속을 먼저 채워 실란트 깊이를 조절하는 하부 충진재다. 단독 마감재가 아니라 11번 실란트와 짝을 이루는 보조재라는 점이 다르다.",
      visual: "창틀 모서리 깊은 틈에 둥근 백업제를 눌러 넣고 위에 실리콘을 덮는 단면 일러스트",
      img: "img/12-round-backer-rod.png", alt: "깊은 창틀 모서리 틈에 원형 백업제를 끼워 넣는 모습",
      query: "원형 실리콘 백업제 샷시 가래떡 스폰지 백업제",
      linkUrl: "https://link.coupang.com/a/jxYygnbs0y",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "국내생산 사각백업제 원형 가래떡 창문 외풍 바람 스펀지 스폰지 틈새 문틈 차단 창틀백업제 24종 백업재",
      price: 4790, listPrice: 9900,
      rating: 4.5, reviewCount: 126,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/7790949838?itemId=21078352473&vendorItemId=88140514224", asOf: "2026-12-17"
    },
    {
      no: 13, id: "v-profile-wide-strip", cat: "frame",
      title: "V자형 단면 신소재 광폭 문풍지", sub: "V자 단면이 스프링처럼 눌리며 테두리 틈을 메우는 구조",
      summary: "PE 섬유 외피에 폴리우레탄 코어를 넣은 V자형 단면 스트립으로, 접힌 V 부분이 눌리며 창틀 테두리 틈을 메운다. 창을 여닫을 수 있는 상태로 테두리만 밀폐한다.",
      where: "창틀 테두리·창짝이 겹치는 접합면", gap: "약 3.5~9mm 테두리 틈", material: "PE 섬유 외피·폴리우레탄 코어(V자 단면, 폭 30mm·두께 9mm)",
      tip: "틈 폭을 재고 3.5~9mm 범위인지 확인한다. 접착면을 닦고 창을 닫았을 때 V자가 눌리는 위치에 붙인다.",
      diff: "기존 EVA폼은 평판 폼 테이프, 레일 인서트 바는 레일 홈 삽입형, 우레탄폼은 폼건 주입형인 반면 이 구조는 V자 단면이 스프링처럼 눌리며 테두리 틈을 메운다. 부착형 모헤어·실리콘 단면형과도 겹치지 않는다.",
      visual: "V자 단면 스트립이 창틀 테두리 틈에서 눌리는 단면",
      img: "img/13-v-profile-wide-strip.png", alt: "V자형 문풍지가 창틀 테두리 틈을 메운 모습",
      query: "신소재 문풍지 V자 광폭 창틀 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYy1SUFpY",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "히트키퍼 신소재 문풍지 MAX 5m 2개입, 화이트, 1세트",
      price: 16900, listPrice: 29900,
      rating: 4.7, reviewCount: 1753,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/9136908250", asOf: "2026-12-17"
    },
    {
      no: 14, id: "urethane-foam-filler", cat: "frame",
      title: "우레탄폼 틈새 충진재", sub: "창틀 뒤 빈 공간을 팽창 폼으로 채우는 영구 충진",
      summary: "창틀과 벽체 사이 속이 비어 바람이 도는 큰 빈 공간에 뿌리면 팽창해 굳는 충진재다. 표면 마감용이 아니므로 굳은 뒤 튀어나온 부분을 잘라내고 실란트 등으로 마감한다. 시스템창 압축 가스켓은 쿠팡·네이버에서 직접 확인 가능한 소매 상품 페이지를 찾지 못해 교체했다.",
      where: "창틀 테두리 뒤쪽 빈 공간, 창틀-벽체 사이 넓은 고정 틈", gap: "손가락이 들어갈 만큼 넓고 속이 빈 고정 틈", material: "폴리우레탄 폼(일회용 노즐형 또는 건용)",
      tip: "팽창하므로 틈의 절반 정도만 채우고, 창틀을 밀어낼 수 있어 과충전하지 않는다. 장갑을 끼고 주변을 비닐로 가린 뒤 작업한다.",
      diff: "기존 EVA·우레탄 폼 문풍지는 얇은 띠를 붙이는 방식이고, 우레탄폼 충진재는 창틀 뒤 빈 공간 안에서 팽창해 굳는 영구 충진재다. 표면을 덮는 게 아니라 속 빈 공간 자체를 채운다는 점이 다르다.",
      visual: "창틀과 벽 사이 빈 공간에 우레탄폼이 팽창해 채워지는 단면 일러스트",
      img: "img/14-urethane-foam-filler.png", alt: "창틀 뒤 빈 공간에 우레탄폼을 뿌려 채우는 모습",
      query: "우레탄폼 일회용 750ml 창틀 틈새 충진",
      linkUrl: "https://link.coupang.com/a/jxYzIzSoV2",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "탑씰 TOP FOAM PU60 사계절 난연 우레탄 폼 일회용 타입 750ml, 1개",
      price: 5700, listPrice: null,
      rating: 4.6, reviewCount: 622,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/8661101510", asOf: "2026-12-17"
    },
    {
      no: 15, id: "condensation-absorb-tape", cat: "frame",
      title: "결로방지 물흡수 테이프", sub: "유리 아래 창틀에 맺히는 결로수를 받아내는 흡수 띠",
      summary: "차가운 유리·알루미늄 프레임에 맺혀 흘러내리는 결로수가 창틀에 고이기 전에 흡수하는 테이프다. 단열재가 아니라 물 관리용이며, 젖으면 말리거나 교체해야 곰팡이를 막을 수 있다. 알루미늄 프레임 단열 커버의 소매 상품이 확인되지 않아 결로 대응 상품으로 교체했다.",
      where: "유리 하단 가장자리와 창틀 하부 프레임 위", gap: "결로수가 흘러 창틀에 고이는 유리 아래 테두리", material: "물흡수 테이프(폭 30mm·길이 3m 등)",
      tip: "붙일 면의 물기를 닦고 유리 아래쪽에 밀착시켜 붙인다. 배수구멍을 막지 않도록 위치를 피하고, 포화되면 교체한다.",
      diff: "기존 창틀 테두리 문풍지는 바람 길을 막는 기밀재이고, 물흡수 테이프는 이미 맺힌 결로수를 흡수하는 물 관리용이다. 외풍 차단이 아니라 결로수·곰팡이 대응이라 목적이 다르며, 포화되면 교체가 필요하다.",
      visual: "창 유리 아래 테두리에 흰 물흡수 테이프를 붙이고 결로 물방울이 흡수되는 클로즈업 일러스트",
      img: "img/15-condensation-absorb-tape.png", alt: "유리 아래 창틀에 결로방지 물흡수 테이프를 붙인 모습",
      query: "스카치 결로방지 물흡수 테이프 창틀",
      linkUrl: "https://link.coupang.com/a/jxYAv3ILaS",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "스카치 결로방지 물흡수 테이프, 2개",
      price: 9380, listPrice: 10180,
      rating: 4.6, reviewCount: 2545,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/7665969040?vendorItemId=91209602595", asOf: "2026-12-17"
    },
    {
      no: 16, id: "clip-on-door-bottom-seal", cat: "door",
      title: "문 하단 실리콘 끼움형 도어씰(고정형)", sub: "실리콘 씰을 문짝 하단에 끼워 고정하는 하단 씰",
      summary: "실리콘 씰을 문짝 하단에 끼워 고정하는 고정형 도어씰이다. 바닥 틈의 바람·빛·소음을 줄이고 문 폭에 맞춰 절단한다. 네이버 로그인 환경 차단으로 자동 승강식 네이버 상품에서 쿠팡 고정형으로 교체했고, 앞선 후보 3개(루미스·집똑똑이·에버리즈)도 파트너스 제한 상품이라 다시 교체했다.",
      where: "방문·현관문 문짝 하단", gap: "문짝 하단과 바닥 사이 틈", material: "실리콘 끼움형",
      tip: "문 두께와 하단 틈 높이를 확인하고, 문 폭보다 살짝 짧게 절단해 끼운다. 바닥 마찰 소리가 날 수 있어 높낮이를 조절한다.",
      diff: "18번 TPE 4중 날개는 접착식 날개형, 19번은 솔형 브러시, 20번은 현관용 5중 날개인 반면, 이 구조는 실리콘 씰을 문짝 하단에 끼워 고정하는 방식이라 설치 방식이 다르다.",
      visual: "흰 방문 하단에 실리콘 씰이 끼워져 바닥 틈을 막은 단면",
      img: "img/16-clip-on-door-bottom-seal.png", alt: "문 하단 실리콘 끼움형 도어씰이 바닥 틈을 막는 모습",
      query: "침실 방문용 문틈 문하단 밀폐 방음 차단 스트립 바람막이 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYTLrgLme",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "침실 방문용 문틈 문하단 밀폐 방음 차단 스트립 바람막이, 1개",
      price: 7800, listPrice: null,
      rating: 4.5, reviewCount: 301,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/9025055202", asOf: "2026-12-17"
    },
    {
      no: 17, id: "fire-door-rubber-packing", cat: "door",
      title: "현관 방화문 홈끼움 밀폐 고무패킹", sub: "자석식 가스켓 대신 국내 현관문에 맞는 테두리 패킹 교체형",
      summary: "문틀 홈에 끼워진 기존 패킹을 빼고 같은 단면의 새 고무패킹을 눌러 끼우는 교체형이다. 자석으로 붙는 테두리 가스켓은 국내 쿠팡·네이버에서 현관문 전용 인기 상품을 확인하지 못해 실제 교체 수요가 있는 홈끼움형으로 바꿨다.",
      where: "현관 방화문 문틀 상·좌·우와 하부 문턱 홈", gap: "문짝 테두리와 문틀 사이 둘레 틈", material: "고무 패킹(상세 재질은 상품페이지 확인 필요)",
      tip: "기존 패킹 단면 모양과 홈 폭을 사진으로 비교한 뒤 주문한다. 덧붙이는 접착 문풍지와 달리 낡은 패킹을 제거하고 끼워야 문 닫힘이 뻑뻑해지지 않는다.",
      diff: "접착식 EPDM폼·실리콘 D/E/P형과 달리 문틀 홈에 끼우는 순정 교체형이라 테두리 전체 밀착을 복원한다.",
      visual: "현관 문틀 홈에서 낡은 회색 패킹을 빼고 새 패킹을 손으로 눌러 끼우는 모습",
      img: "img/17-fire-door-rubber-packing.png", alt: "현관 방화문 문틀 홈에 밀폐 고무패킹을 교체해 끼우는 모습",
      query: "생활더하기 현관문 방화문 밀폐 고무패킹 2.4m 3p",
      linkUrl: "https://link.coupang.com/a/jxYBN13RhQ",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "국내생산 생활더하기 현관문 방화문 밀폐 고무패킹 2.4m 3p 방풍 방음 방진 밀착 패킹 3개 1세트 그레이",
      price: 12500, listPrice: 29900,
      rating: 4.5, reviewCount: 2228,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/8279093114", asOf: "2026-12-17"
    },
    {
      no: 18, id: "tpe-quad-wing-door-strip", cat: "door",
      title: "4중 TPE 날개 문하단 실링 스트립", sub: "TPE 날개 4겹이 바닥에 단계적으로 밀착하는 하단 전용",
      summary: "부드러운 TPE 날개 4겹이 문짝 하단에서 바닥에 단계적으로 닿아 바람·먼지·소음을 줄이는 하단 전용 실링 스트립이다.",
      where: "현관문·방문 문짝 하단", gap: "문짝 하단과 바닥 사이 0~25mm 틈", material: "TPE 날개 4겹·접착식(길이 100cm)",
      tip: "문 폭에 맞춰 절단하고 하단 틈 높이가 25mm 이내인지 확인한다. 바닥 요철이 크면 날개가 닿는 위치를 맞춰 붙인다.",
      diff: "브러시 스윕은 솔형, 도어씰은 자동 승강형, 현관 5중 틈막이는 문틀 테이프형인 반면 이 구조는 TPE 날개 4겹이 바닥에 단계적으로 밀착하는 하단 전용 스트립이다.",
      visual: "문 하단에서 TPE 날개 네 겹이 바닥에 닿은 단면",
      img: "img/18-tpe-quad-wing-door-strip.png", alt: "4중 TPE 날개가 문 하단 틈을 막은 모습",
      query: "4중 TPE 날개 문하단 실링 스트립 쿠팡",
      linkUrl: "https://link.coupang.com/a/jxYCtKOnDN",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "플리에네 문틈차단 문풍지 문하단틈막이 4중밀착 TPE 도어실링 스트립 100cm (블랙), 1개",
      price: 10800, listPrice: 16770,
      rating: 4.7, reviewCount: 64,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/9162760639", asOf: "2026-12-17"
    },
    {
      no: 19, id: "door-brush-sweep", cat: "door",
      title: "문 하단 브러시 스윕(솔형)", sub: "촘촘한 솔이 바닥을 쓸며 틈을 메우는 하단 막이",
      summary: "투명 지지대에 촘촘한 브러시 솔이 달려 문 하단에 붙이면 솔 끝이 바닥에 닿아 바람·먼지·벌레 길을 줄인다.",
      where: "현관문·방문 하단 바닥 쪽", gap: "문짝 아래와 바닥 사이 가로 틈", material: "투명 수지 지지대 + 브러시 솔",
      tip: "솔 끝이 바닥에 살짝 닿는 높이로 붙이고 문 폭에 맞춰 자른다. 러그나 높은 문턱이 있으면 솔이 걸릴 수 있다.",
      diff: "한 장의 고무 블레이드가 바닥을 긁는 방식과 달리 여러 가닥 솔이 바닥 요철에 나눠 닿아 마찰이 부드럽고 먼지·벌레 차단에 유리하다.",
      visual: "문 아래 투명 띠에서 회색 솔이 촘촘히 내려와 바닥을 쓸고 있는 근접 모습",
      img: "img/19-door-brush-sweep.png", alt: "문 하단 브러시 스윕의 솔이 바닥에 닿아 틈을 메우는 모습",
      query: "투명브러쉬출입문틈막이 대",
      linkUrl: "https://link.coupang.com/a/jxYC5j6I1c",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "투명브러쉬출입문틈막이(대)",
      price: 4500, listPrice: null,
      rating: 4.5, reviewCount: 1396,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/42100987", asOf: "2026-12-17"
    },
    {
      no: 20, id: "entrance-5layer-seal", cat: "door",
      title: "현관 하단 5중 틈막이", sub: "문턱·바닥에 닿는 하단을 여러 겹 날개로 막는 현관용",
      summary: "현관문 하단 가로 길이에 맞춰 붙이는 95cm 현관용으로, 여러 겹 구조가 문턱과 바닥 사이 틈의 바람·벌레·먼지 길을 겹겹이 줄인다. 문지방 전용 씰 단독 상품은 확인이 어려워 하단 문턱 틈에 쓰는 현관용 5중형으로 정리했다.",
      where: "현관문 하단, 문턱·바닥과 닿는 가로 구간", gap: "현관 문짝 아래와 문턱·바닥 사이 틈", material: "투명 수지 계열 다중 날개(정확한 재질은 상품페이지 확인 필요)",
      tip: "현관 폭이 95cm를 넘는지 재고, 문을 닫을 때 끝부분이 문틀·문턱에 걸리지 않게 길이를 맞춘다.",
      diff: "단일 날개·브러시와 달리 현관 폭에 맞춘 95cm 전용 길이와 5중 겹 구조로 문턱 쪽 벌레·먼지 차단에 초점을 둔다.",
      visual: "현관문 아래 투명한 다중 날개 띠가 문턱 위 틈을 겹겹이 덮은 모습",
      img: "img/20-entrance-5layer-seal.png", alt: "현관 하단 5중 틈막이가 문턱 위 가로 틈을 덮는 모습",
      query: "텍스토머 문풍지 틈새막이 5중틈막이 현관용 투명 95cm",
      linkUrl: "https://link.coupang.com/a/jxYDICvJU4",
      /* 판매처 상품 정보 (2026-12-17 조회) */
      productName: "텍스토머 문풍지 틈새막이 5중틈막이 현관용 투명 95cm, 5개",
      price: 19070, listPrice: null,
      rating: 4.5, reviewCount: 171,
      seller: "쿠팡", productUrl: "https://www.coupang.com/vp/products/335144799", asOf: "2026-12-17"
    },
  ]
};
