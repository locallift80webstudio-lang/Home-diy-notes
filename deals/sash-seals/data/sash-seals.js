/* 샷시 바람막이·문풍지 20종 데이터
 *
 * ■ 제휴 링크 교체 방법
 *   items 안의 해당 번호 linkUrl 값 하나만 1:1로 바꾸면 됩니다.
 *   예) linkUrl: "https://link.coupang.com/a/XXXXXXX"          (쿠팡 파트너스)
 *       linkUrl: "https://naver.me/XXXXXXXX"                    (네이버 쇼핑 커넥트)
 *   지금은 모두 네이버 쇼핑 검색 URL이며, query(검색어)는 교체 후에도 참고용으로 남겨 둡니다.
 *   제휴 링크로 바꾸면 index.html 상단·하단의 제휴 고지 문구가 그대로 적용됩니다.
 *
 * ■ 상품 추가·순서 변경
 *   items 배열의 순서가 화면 번호(01~20) 순서입니다. no는 표시용 번호입니다.
 *   cat 값은 아래 categories의 id 중 하나여야 위치 필터에 잡힙니다.
 */
window.SASH_SEALS = {
  site: {
    name: "샷시 바람막이·문풍지 20종",
    updated: "2026-12-17",
    disclosure: "이 페이지의 상품 링크는 네이버 쇼핑·쿠팡 검색 또는 제휴(쿠팡 파트너스·네이버 쇼핑 커넥트) 링크이며, 제휴 링크를 통해 구매가 이루어지면 이에 따른 일정액의 수수료를 제공받습니다."
  },

  categories: [
    {"id": "all", "label": "전체", "desc": "20종 한눈에"},
    {"id": "overlap", "label": "풍지판·겹침부", "desc": "겹침 틈·모서리·잠금"},
    {"id": "rail", "label": "바닥레일·모헤어", "desc": "하부 레일·배수구·털 문풍지"},
    {"id": "frame", "label": "창틀 테두리", "desc": "문틀·창틀 가장자리"},
    {"id": "door", "label": "현관·방문 하단", "desc": "문밑 틈"},
  ],

  /* 20종 — 용도·설치 위치·단면 구조가 모두 다른 항목만 골랐습니다 */
  items: [
    {
      no:  1, id: "overlap-wedge", cat: "overlap",
      title: "샷시 겹침부 풍지판", sub: "쐐기형 · 상하 겹침 틈",
      summary: "창문 두 짝이 겹치는 중앙 세로 틈에 쐐기를 끼워 바람 길을 막아요.",
      where: "샷시 창문 중앙 겹침부 (상·하 세로 틈)", gap: "약 2~4mm 겹침 틈", material: "PP·ABS 플라스틱",
      tip: "창짝이 겹치는 홈 폭에 맞춰 길이를 재단하세요. 샷시 제품마다 홈 규격이 달라 실측 후 구매가 안전해요.",
      img: "img/01-overlap-wedge.png", alt: "흰 알루미늄 샷시 창문 겹침부에 끼운 쐐기형 풍지판 단면 일러스트",
      query: "샷시 풍지판 창문 겹침",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%ED%92%8D%EC%A7%80%ED%8C%90%20%EC%B0%BD%EB%AC%B8%20%EA%B2%B9%EC%B9%A8"
    },
    {
      no:  2, id: "blade-fin-guard", cat: "overlap",
      title: "날개형 풍지판 (실리콘·고무 날개)", sub: "휘어지는 블레이드 날개 · 세로 겹침 틈",
      summary: "창문 중앙 세로 겹침 틈과 측면 단차에 유연한 실리콘·고무 날개를 대어 바람을 막아요. 날개가 휘어져 문을 여닫을 때 간섭이 적어요.",
      where: "샷시 창문 중앙 세로 겹침 틈·측면 단차", gap: "약 3~6mm 세로 틈·단차", material: "실리콘·고무 블레이드 + PP 바디",
      tip: "날개가 닫히는 방향으로 휘도록 방향을 맞춰 끼우고, 창짝을 닫았을 때 날개가 안쪽으로 눌려 밀착되는지 먼저 확인하세요.",
      img: "img/02-blade-fin-guard.png", alt: "흰 샷시 창문 중앙 겹침 틈에 끼운 반투명 실리콘 날개형 풍지판과 여분 스트립 일러스트",
      query: "샷시 날개형 풍지판 실리콘 블레이드",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%EB%82%A0%EA%B0%9C%ED%98%95%20%ED%92%8D%EC%A7%80%ED%8C%90%20%EC%8B%A4%EB%A6%AC%EC%BD%98%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C"
    },
    {
      no:  3, id: "mohair-body-guard", cat: "overlap",
      title: "모헤어 일체형 풍지판", sub: "단단한 바디 + 두툼한 모헤어 털",
      summary: "PVC·알루미늄 바디에 두툼한 모헤어 털이 결합된 풍지판이 샷시 겹침부와 레일 틈을 촘촘히 메워 막아요.",
      where: "샷시 창문 겹침부·레일 틈", gap: "약 2~5mm 겹침·레일 틈", material: "알루미늄 바디 + 모헤어 털",
      tip: "바디 높이와 털 길이를 레일 틈에 맞추고, 털이 창짝에 닿아 창을 밀 때 뻑뻑하지 않은지 확인하세요.",
      img: "img/03-mohair-body-guard.png", alt: "흰 샷시 창문 겹침부에 끼운 PVC 바디 일체형 모헤어 풍지판과 여분 스트립 일러스트",
      query: "샷시 모헤어 일체형 풍지판",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%EB%AA%A8%ED%97%A4%EC%96%B4%20%EC%9D%BC%EC%B2%B4%ED%98%95%20%ED%92%8D%EC%A7%80%ED%8C%90"
    },
    {
      no:  4, id: "rail-gap-channel", cat: "rail",
      title: "창틀 쫄대 (창틈이)", sub: "하부 레일 덮개·끼움형",
      summary: "하부 레일 위에 U자 쫄대를 씌워 창짝 밑으로 드는 찬바람을 막아요.",
      where: "샷시 하부 레일과 창짝 사이 틈", gap: "3~8mm 레일 틈", material: "경질 PVC",
      tip: "레일 폭(보통 8~12mm)에 맞는 U자 홈을 고르고, 창틀 길이에 맞춰 잘라 끼웁니다.",
      img: "img/04-rail-gap-channel.png", alt: "흰 샷시 하부 레일에 끼운 U자형 창틀 쫄대와 코일 일러스트",
      query: "샷시 창틀 쫄대 창틈이",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%EC%B0%BD%ED%8B%80%20%EC%AB%84%EB%8C%80%20%EC%B0%BD%ED%8B%88%EC%9D%B4"
    },
    {
      no:  5, id: "rail-foam-block", cat: "rail",
      title: "하부 레일 방풍 스펀지 블록", sub: "레일 골 끼움형 · 고탄성 발포 폼",
      summary: "샷시 바닥 레일의 홈(골) 사이에 쏙 끼워 창짝 아래로 드는 찬바람과 먼지를 막아요.",
      where: "샷시 하부 레일 홈(골) 사이", gap: "레일 골 폭 5~10mm", material: "고탄성 발포 스펀지(EVA·EPDM 폼)",
      tip: "레일 홈 폭과 깊이를 재서 블록 폭을 고르고, 창짝이 지나는 구간보다 레일 끝단·고정 구간에 끼우세요.",
      img: "img/05-rail-foam-block.png", alt: "흰 샷시 하부 레일 홈에 끼운 회색 발포 스펀지 방풍 블록과 여분 블록 일러스트",
      query: "샷시 하부 레일 방풍 스펀지 블록",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%ED%95%98%EB%B6%80%20%EB%A0%88%EC%9D%BC%20%EB%B0%A9%ED%92%8D%20%EC%8A%A4%ED%8E%80%EC%A7%80%20%EB%B8%94%EB%A1%9D"
    },
    {
      no:  6, id: "rail-silicone-fin", cat: "rail",
      title: "레일 삽입형 실리콘 날개 틈막이", sub: "바닥 레일 틈 밀착 · 날개형",
      summary: "바닥 레일 틈 사이에 끼워 창문 이동을 방해하지 않으면서 하부 틈을 막는 실리콘·PVC 레일 가드예요.",
      where: "샷시 하부 레일 틈(창짝 아래)", gap: "약 2~5mm 레일 틈", material: "실리콘 날개 + 경질 PVC 베이스",
      tip: "레일 홈에 끼우는 베이스 폭이 레일과 맞는지 확인하고, 날개가 창짝에 닿아 밀 때 뻑뻑하지 않은지 먼저 시험하세요.",
      img: "img/06-rail-silicone-fin.png", alt: "흰 샷시 바닥 레일 틈에 끼운 반투명 실리콘 날개형 레일 틈막이와 롤 일러스트",
      query: "샷시 레일 삽입형 실리콘 틈막이",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%EB%A0%88%EC%9D%BC%20%EC%82%BD%EC%9E%85%ED%98%95%20%EC%8B%A4%EB%A6%AC%EC%BD%98%20%ED%8B%88%EB%A7%89%EC%9D%B4"
    },
    {
      no:  7, id: "sash-brush-mohair", cat: "rail",
      title: "부착형 모헤어(털) 문풍지", sub: "접착식 털 문풍지",
      summary: "창짝 하단·측면에 붙여 미세한 틈의 바람과 먼지를 털이 닦아내요.",
      where: "샷시 창짝 하단·측면 테두리", gap: "1~3mm 미세 틈", material: "PP 털 + 접착 테이프",
      tip: "털 길이(5~10mm)와 백킹 폭을 틈에 맞추고, 붙이기 전 알코올로 기름기를 닦아내세요.",
      img: "img/07-sash-brush-mohair.png", alt: "흰 샷시 창짝 하단에 붙인 털 모헤어 문풍지와 롤 일러스트",
      query: "샷시 모헤어 문풍지 부착형",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%EB%AA%A8%ED%97%A4%EC%96%B4%20%EB%AC%B8%ED%92%8D%EC%A7%80%20%EB%B6%80%EC%B0%A9%ED%98%95"
    },
    {
      no:  8, id: "screen-long-mohair", cat: "rail",
      title: "방충망 전용 롱 모헤어", sub: "긴 방충망 틈 전용",
      summary: "방충망 프레임과 창틀 사이의 긴 틈을 막아 벌레와 외풍을 함께 차단해요.",
      where: "방충망 프레임 - 창문 사이", gap: "3~5mm 방충망 틈", material: "검정 나일론 털",
      tip: "방충망 홈에 끼우는 핀형과 접착형을 구분하세요. 창 높이만큼 이어 붙이니 롤 길이를 확인하세요.",
      img: "img/08-screen-long-mohair.png", alt: "방충망 프레임 끝에 붙인 검정 롱 모헤어와 롤 일러스트",
      query: "방충망 모헤어 롱 문풍지",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EB%B0%A9%EC%B6%A9%EB%A7%9D%20%EB%AA%A8%ED%97%A4%EC%96%B4%20%EB%A1%B1%20%EB%AC%B8%ED%92%8D%EC%A7%80"
    },
    {
      no:  9, id: "drain-cap", cat: "rail",
      title: "배수구(물구멍) 캡", sub: "방풍·방충 전용 캡",
      summary: "샷시 하단 레일의 물구멍으로 스며드는 바람과 벌레를 막아요.",
      where: "샷시 하부 레일 배수구(물구멍)", gap: "타원형 구멍 1~2개", material: "실리콘·플라스틱",
      tip: "구멍 크기(보통 25~35mm 타원)와 레일 형상을 확인하세요. 물은 빠지고 바람만 막는 구조예요.",
      img: "img/09-drain-cap.png", alt: "샷시 하부 레일의 타원형 물구멍과 방풍 캡 2개 일러스트",
      query: "샷시 물구멍 배수구 캡",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%EB%AC%BC%EA%B5%AC%EB%A9%8D%20%EB%B0%B0%EC%88%98%EA%B5%AC%20%EC%BA%A1"
    },
    {
      no: 10, id: "silicone-d", cat: "frame",
      title: "실리콘 D형 문풍지", sub: "3~5mm 틈 · 둥근 단면",
      summary: "둥근 D자 단면이 3~5mm 틈에서 탄력 있게 눌리며 밀착돼요.",
      where: "문틀·창틀 테두리", gap: "3~5mm", material: "실리콘 (반투명·화이트)",
      tip: "틈보다 1~2mm 큰 D형을 골라 눌리며 밀착되게 하세요. 문이 제대로 닫히는지 먼저 확인하세요.",
      img: "img/10-silicone-d.png", alt: "문틀 모서리에 붙인 반투명 실리콘 D형 문풍지와 롤 일러스트",
      query: "실리콘 D형 문풍지",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%A6%AC%EC%BD%98%20D%ED%98%95%20%EB%AC%B8%ED%92%8D%EC%A7%80"
    },
    {
      no: 11, id: "silicone-e", cat: "frame",
      title: "실리콘 E형 문풍지", sub: "1~2mm 미세 틈 · 날개형",
      summary: "여러 겹의 얇은 날개가 1~2mm 미세 틈을 촘촘히 막아요.",
      where: "창문·문 프레임의 가는 틈", gap: "1~2mm", material: "실리콘",
      tip: "날개가 여러 개라 미닫이·여닫이 모두 쓸 수 있어요. 날개 방향을 닫히는 방향과 맞추세요.",
      img: "img/11-silicone-e.png", alt: "창틀 가는 틈에 붙인 실리콘 E형 문풍지와 날개 단면 일러스트",
      query: "실리콘 E형 문풍지",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%A6%AC%EC%BD%98%20E%ED%98%95%20%EB%AC%B8%ED%92%8D%EC%A7%80"
    },
    {
      no: 12, id: "silicone-p", cat: "frame",
      title: "실리콘 P형 문풍지", sub: "4~7mm 단차 틈 · 풍선형",
      summary: "둥근 풍선과 평평한 날개가 4~7mm 단차 틈을 넓게 메워요.",
      where: "문틀·창틀의 넓고 고른 틈", gap: "4~7mm", material: "실리콘",
      tip: "문짝 단차나 틀어짐이 있는 곳에 좋아요. 둥근 부분이 닿는 쪽으로 붙이세요.",
      img: "img/12-silicone-p.png", alt: "문틀에 붙인 흰 실리콘 P형 문풍지와 풍선 단면 일러스트",
      query: "실리콘 P형 문풍지",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%A6%AC%EC%BD%98%20P%ED%98%95%20%EB%AC%B8%ED%92%8D%EC%A7%80"
    },
    {
      no: 13, id: "silicone-i", cat: "frame",
      title: "실리콘 I형 문풍지", sub: "평면 틈 · 일자 스트립",
      summary: "납작한 일자 스트립으로 창문·방문의 평면 틈을 얇게 막아요.",
      where: "창문·방문 평면 틈", gap: "1~3mm 평면 틈", material: "투명 실리콘",
      tip: "단면이 얇아 문이 들뜨지 않아요. 테이프가 붙는 면이 평평한지 확인하세요.",
      img: "img/13-silicone-i.png", alt: "창문 평면 틈에 붙인 투명 실리콘 I형 일자 문풍지 일러스트",
      query: "실리콘 I형 문풍지",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%A6%AC%EC%BD%98%20I%ED%98%95%20%EB%AC%B8%ED%92%8D%EC%A7%80"
    },
    {
      no: 14, id: "silicone-t", cat: "frame",
      title: "투명 실리콘 T형 문풍지", sub: "경첩·측면 틈 · 꺾임 대응",
      summary: "경첩 옆처럼 모서리가 꺾이는 틈을 T자 날개로 감싸 막아요.",
      where: "현관문·방문 경첩 / 측면", gap: "2~4mm", material: "투명 실리콘",
      tip: "T자 날개가 꺾임 안쪽을 덮도록 붙이고, 경첩과 간섭되는 부분은 베어내세요.",
      img: "img/14-silicone-t.png", alt: "문 경첩 쪽에 시공한 투명 실리콘 T형 문풍지와 롤 일러스트",
      query: "투명 실리콘 T형 문풍지",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%ED%88%AC%EB%AA%85%20%EC%8B%A4%EB%A6%AC%EC%BD%98%20T%ED%98%95%20%EB%AC%B8%ED%92%8D%EC%A7%80"
    },
    {
      no: 15, id: "epdm-foam", cat: "frame",
      title: "EPDM 발포 고무 스펀지 테이프", sub: "방풍·방음 겸용 고탄성",
      summary: "탄성 좋은 검은 고무폼이 틈을 압착해 방풍과 방음을 함께 잡아요.",
      where: "창틀·문틀 테두리", gap: "3~6mm", material: "EPDM 발포 고무",
      tip: "압축률이 좋아 울퉁불퉁한 틈도 메워지고 햇빛에 강해요. 접착 면적이 좁으면 떨어질 수 있어요.",
      img: "img/15-epdm-foam.png", alt: "창틀과 창짝 사이에 압착된 검은 EPDM 발포 고무 스펀지 테이프 일러스트",
      query: "EPDM 발포 고무 스펀지 문풍지 테이프",
      linkUrl: "https://search.shopping.naver.com/search/all?query=EPDM%20%EB%B0%9C%ED%8F%AC%20%EA%B3%A0%EB%AC%B4%20%EC%8A%A4%ED%8E%80%EC%A7%80%20%EB%AC%B8%ED%92%8D%EC%A7%80%20%ED%85%8C%EC%9D%B4%ED%94%84"
    },
    {
      no: 16, id: "eva-urethane-foam", cat: "frame",
      title: "EVA·우레탄 폼 방풍 테이프", sub: "가볍고 폭조절이 쉬운 폼",
      summary: "가볍고 자르기 쉬운 폼 테이프로 샷시 틈을 유연하게 압착해요.",
      where: "샷시·창틀 틈", gap: "2~5mm", material: "EVA·우레탄 폼",
      tip: "두께 2~5mm 중 틈에 맞는 것을 고르고, 폼이 찢어지지 않게 천천히 떼어 내세요.",
      img: "img/16-eva-urethane-foam.png", alt: "샷시 틈에 끼운 흰 EVA 폼 방풍 테이프와 롤 일러스트",
      query: "EVA 폼 방풍 테이프 창문",
      linkUrl: "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B0%A9%ED%92%8D%20%ED%85%8C%EC%9D%B4%ED%94%84%20%EC%B0%BD%EB%AC%B8"
    },
    {
      no: 17, id: "door-blade-sweep", cat: "door",
      title: "슬라이드 고무 블레이드 문틈막이", sub: "문 하단 고무 날개",
      summary: "도어 하단에 끼워 바닥으로 새는 찬바람과 벌레를 막아요.",
      where: "현관문·베란다 중문 하단", gap: "문밑 3~10mm", material: "알루미늄 + 고무 블레이드",
      tip: "문밑 틈과 문 두께(35~45mm)를 재서 재단하세요. 바닥에 심하게 닿으면 여닫기가 무거워져요.",
      img: "img/17-door-blade-sweep.png", alt: "흰 문 하단에 끼운 알루미늄 프레임 고무 블레이드 문틈막이 일러스트",
      query: "문틈막이 하단 고무 블레이드",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EB%AC%B8%ED%8B%88%EB%A7%89%EC%9D%B4%20%ED%95%98%EB%8B%A8%20%EA%B3%A0%EB%AC%B4%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C"
    },
    {
      no: 18, id: "twin-foam-stopper", cat: "door",
      title: "트윈 폼 도어 스토퍼", sub: "쌍둥이 문틈막이 · 끼움형",
      summary: "양면 폼 끼움으로 방문 하단 틈을 바람과 소음까지 막아요.",
      where: "방문·중문 하단", gap: "5~15mm 문밑 틈", material: "발포 폼 + 직물 커버",
      tip: "문 두께에 끼우는 방식이라 문이 닫히는지 확인하세요. 문밑 틈이 넓으면 긴 사이즈를 고르세요.",
      img: "img/18-twin-foam-stopper.png", alt: "문 하단에 끼운 흰 트윈 폼 도어 스토퍼와 여분 2개 일러스트",
      query: "트윈폼 도어 스토퍼 문틈막이",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%ED%8A%B8%EC%9C%88%ED%8F%BC%20%EB%8F%84%EC%96%B4%20%EC%8A%A4%ED%86%A0%ED%8D%BC%20%EB%AC%B8%ED%8B%88%EB%A7%89%EC%9D%B4"
    },
    {
      no: 19, id: "corner-foam-block", cat: "overlap",
      title: "L자·코너 방풍 스펀지 블록", sub: "모서리·레일 끝단 빈틈용",
      summary: "샷시 모서리와 레일 끝단의 작은 빈 틈을 L자 폼 블록으로 채워요.",
      where: "샷시 모서리·레일 끝단", gap: "1~2cm 모서리 틈", material: "EVA 폼 (검정·회색)",
      tip: "모서리 크기에 맞는 L자 블록을 골라 붙이고, 레일과 간섭 없는지 창을 움직여 확인하세요.",
      img: "img/19-corner-foam-block.png", alt: "샷시 창틀 모서리에 붙인 L자 방풍 폼 블록과 시트 일러스트",
      query: "샷시 모서리 L자 폼 방풍 스펀지 블록",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%83%B7%EC%8B%9C%20%EB%AA%A8%EC%84%9C%EB%A6%AC%20L%EC%9E%90%20%ED%8F%BC%20%EB%B0%A9%ED%92%8D%20%EC%8A%A4%ED%8E%80%EC%A7%80%20%EB%B8%94%EB%A1%9D"
    },
    {
      no: 20, id: "window-lock-stopper", cat: "overlap",
      title: "원터치 창문 잠금 스토퍼", sub: "밀착 쐐기형 · 잠금 강화",
      summary: "슬라이딩 창을 쐐기로 밀착 고정해 잠금과 방풍을 강화해요.",
      where: "슬라이딩 샷시 잠금·내부 레일", gap: "잠금 틈", material: "ABS 플라스틱·스테인리스",
      tip: "레일 폭에 맞는 쐐기형을 고르고 창을 닫은 상태에서 빠듯하게 조이세요. 어린이 추락 방지 겸용 표시를 확인하세요.",
      img: "img/20-window-lock-stopper.png", alt: "슬라이딩 창문 내부 레일에 장착한 흰 원터치 잠금 스토퍼 일러스트",
      query: "원터치 창문 잠금 스토퍼 샷시",
      linkUrl: "https://search.shopping.naver.com/search/all?query=%EC%9B%90%ED%84%B0%EC%B9%98%20%EC%B0%BD%EB%AC%B8%20%EC%9E%A0%EA%B8%88%20%EC%8A%A4%ED%86%A0%ED%8D%BC%20%EC%83%B7%EC%8B%9C"
    },
  ]
};
