/* 홈DIY 최저가 자재 — 상품 데이터
 * 가격·링크 갱신은 이 파일만 고치면 됩니다.
 * 모든 가격은 아래 확인된 조회값이며, 확인되지 않은 값은 넣지 않았습니다.
 */
window.DEAL_DATA = {
  site: {
    name: "홈DIY 최저가 자재",
    tagline: "직접 사서 시공한 DIY 자재만 골라 담았습니다",
    updated: "2026-12-16",
    blogUrl: "../",
    blogName: "홈DIY 노트",
    shortsUrl: "https://youtube.com/shorts/J_doDQKzV_Y",
    fx: { usd: 1340, note: "2026-12-15 매매기준율 1,340원 기준" }
  },

  categories: [
    { id: "all", label: "전체" },
    { id: "switch", label: "스마트스위치" },
    { id: "lock", label: "도어락·월패드" },
    { id: "heating", label: "난방·설비" },
    { id: "tool", label: "공구·틈새막음" }
  ],

  products: [
    {
      id: "manhot-6gang",
      cat: "switch",
      name: "맨핫(MANHOT) 4×4 6구 지그비 스마트스위치",
      brand: "MANHOT",
      headline: "한국 2연 박스(126×124mm)에 틈새 없이 들어가는 6구",
      image: { src: "assets/img/switch-6gang.jpg?v=2", alt: "거실 벽에 설치를 마친 맨핫 6구 지그비 스마트스위치", credit: "직접 촬영" },
      priceText: "27,100원",
      priceSub: "US $20.23 · 환율 1,340원 기준",
      priceKrw: 27100,
      compare: [
        { label: "같은 제품 타 판매처", value: "38,955원", note: "Manhot Direct Store 표시가" }
      ],
      bestKrw: 38955,
      saveKrw: 11855,
      savePct: 30,
      specs: ["중성선(N) 필수", "2연 박스 126×124mm 정합", "6구 · 지그비/투야", "남는 5·6번 버튼 활용"],
      why: "국내 2연 박스 규격(126×124mm)에 맞춰 나오는 6구라 4구 직구품처럼 양옆이 뻥 뚫리지 않습니다. 대신 중성선이 필수여서 천장 등에서 N선을 따와야 하고, 그 작업에 요비선이 필요합니다.",
      caution: "중성선이 없는 집은 천장 등 구멍에서 N선을 끌어와야 합니다. 작업 전 전등 차단기 OFF.",
      reviews: [{ label: "시공 후기 · 사진 16장", href: "../posts/smart-switch-n-wire-diy.html" }],
      buy: { url: "https://s.click.aliexpress.com/e/_c42acJIZ", kind: "affiliate", label: "최저가 보러가기" }
    },
    {
      id: "manhot-neutralfree",
      cat: "switch",
      name: "맨핫(MANHOT) 1~4구 무중성선 지그비 스마트스위치",
      brand: "MANHOT",
      headline: "기존 배선 그대로, 2~3구 자리는 이걸로 끝",
      image: { src: "assets/img/switch-neutralfree.jpg?v=2", alt: "주방등 3구 자리에 설치한 무중성선 맨핫 지그비 스마트스위치", credit: "직접 촬영" },
      priceText: "17,000원",
      priceSub: "US $12.69 · 환율 1,340원 기준",
      priceKrw: 17005,
      compare: [
        { label: "국내 지그비 스위치(시하스 STM-300 3구)", value: "42,000원", note: "정가 60,000원 · 2026-12-16 조회" }
      ],
      bestKrw: 42000,
      saveKrw: 24995,
      savePct: 60,
      specs: ["무중성선 · 기존 배선 그대로", "1~4구 옵션 선택", "주방등·거실중앙·안방등 교체", "지그비/투야"],
      why: "중성선이 없는 1개용 박스 자리는 이 제품이 답입니다. 주방등 3구·거실 중앙 2구·안방등 3구를 배선 작업 없이 그대로 갈아 끼웠습니다.",
      caution: "무중성선 모델은 지그비 중계(라우터) 역할을 하지 못합니다.",
      reviews: [{ label: "시공 후기 · 사진 16장", href: "../posts/smart-switch-n-wire-diy.html" }],
      buy: { url: "https://s.click.aliexpress.com/e/_c3sb8VL7", kind: "affiliate", label: "최저가 보러가기" }
    },
    {
      id: "fish-tape-3mm",
      cat: "tool",
      name: "전기 배선용 3mm 요비선 30M",
      brand: "JakyLove 6 Store",
      headline: "천장 등 구멍에서 스위치 복스까지 한 번에",
      image: { src: "assets/img/fish-tape.jpg?v=2", alt: "천장 등 구멍에서 스위치 복스로 주황색 요비선이 통과한 사진", credit: "직접 촬영" },
      priceText: "7,700원",
      priceSub: "US $5.77 · 환율 1,340원 기준",
      priceKrw: 7732,
      compare: [
        { label: "국내 30m 요비선(컴퓨존·야마토 3선)", value: "24,700원", note: "배송비 4,000원 별도 · 2026-12-16 조회" }
      ],
      bestKrw: 24700,
      saveKrw: 16968,
      savePct: 69,
      specs: ["3mm · 30M", "스틸코어", "천장등 ↔ 스위치 복스 관통", "N선 끌어오기 필수템"],
      why: "전선관 굴곡에서 걸리면 요비선 없이는 답이 없습니다. 30M면 아파트 한 층은 충분하고, 집에 하나 두면 두고두고 씁니다.",
      caution: "관 굴곡이 심하면 월패드까지 탈거해 경로를 확인해야 할 수 있습니다.",
      reviews: [{ label: "시공 후기 · 사진 16장", href: "../posts/smart-switch-n-wire-diy.html" }],
      buy: { url: "https://s.click.aliexpress.com/e/_c3rRKqPP", kind: "affiliate", label: "최저가 보러가기" }
    },
    {
      id: "bestin-rf-sync",
      cat: "lock",
      name: "베스틴 IDL-312R × 현대통신 월패드 RF 연동기 세트",
      brand: "쇳대마트",
      headline: "설치 기사 부르지 않고 10분 만에 끝낸 4선 연동",
      image: { src: "assets/img/rf-sync-set.jpg", alt: "RF 연동기 송신기와 수신기 세트 사진", credit: "직접 촬영" },
      priceText: "53,000원",
      priceSub: "50,000원 + 배송비 3,000원",
      priceKrw: 53000,
      compare: [
        { label: "베스틴몰 공식(연동기+설치)", value: "135,000원", note: "2026-12-11 상담 기준" },
        { label: "베스틴몰 연동기 단품", value: "75,000원", note: "설치 별도" }
      ],
      bestKrw: 135000,
      saveKrw: 82000,
      savePct: 61,
      specs: ["447.275MHz FSK 4선", "IDL-312R 100% 호환 확인", "현대통신 HNT-2102K 대응", "12V · COM/NO 무전압 접점"],
      why: "공식 설치를 부르면 135,000원인데, 같은 4선 세트를 직접 사서 월패드 TB103에 물리고 등록까지 마쳤습니다. 등록은 월패드 화면 켜기 → 등록버튼 2번 → 번호 2번 → 연동기 버튼 2번 → 등록버튼 2번 순서입니다.",
      caution: "월패드가 4선(12V·COM/NO) 접점을 지원해야 합니다. 연결 전 테스터로 상시 12V·도통을 확인하세요.",
      reviews: [
        { label: "시공 후기 읽기", href: "../posts/bestin-doorlock-wallpad-sync.html" },
        { label: "유튜브 쇼츠 31초", href: "https://youtube.com/shorts/J_doDQKzV_Y" }
      ],
      buy: { url: "https://smartstore.naver.com/mun99nt/products/12053724472", kind: "direct", label: "판매처 보러가기" }
    },
    {
      id: "tuya-heating-relay",
      cat: "heating",
      name: "투야 지그비 1C 릴레이 4CH + 1CH 세트",
      brand: "Scimagic-RC",
      headline: "각방제어 세트 교체 대신, 구동기 5개에 릴레이만",
      image: { src: "assets/img/relay-set.svg?v=3", alt: "지그비 1C 릴레이 4채널·1채널 모듈 도식", credit: "도식" },
      priceText: "32,050원",
      priceSub: "4CH 20,100원 + 1CH 11,950원 · 무료배송",
      priceKrw: 32050,
      compare: [
        { label: "각방제어 5구 세트 전면 교체(경동나비엔 유선)", value: "388,200원", note: "제어기·조절기·구동기 포함 · 배송비 별도" }
      ],
      bestKrw: 388200,
      saveKrw: 356150,
      savePct: 92,
      specs: ["Zigbee 3.0 · AC 85–250V", "4CH + 1CH = 5구역", "채널별 NC/COM/NO", "3선식 구동기 직결"],
      why: "지역난방은 보일러 점화 없이 구동기만 여닫으면 되므로, 기존 분배기·구동기를 그대로 두고 릴레이만 물리는 쪽이 훨씬 쌉니다. 세익 하나로 5구역(거실 2·방 3·방 2·방 4·방 5)을 4CH+1CH로 나눠 배정합니다.",
      caution: "방 안 벽 조절기 화면에는 작동 표시가 뜨지 않습니다. 구동기 3가닥 선 색·전압은 멀티미터로 먼저 확인하세요.",
      reviews: [],
      buy: { url: "https://ko.aliexpress.com/item/1005006190483000.html", kind: "direct", label: "판매처 보러가기" }
    },
    {
      id: "d-silicone-seal",
      cat: "tool",
      name: "알리 D형 실리콘 문풍지 D-01 5M×2롤",
      brand: "AliExpress",
      headline: "와우 없이 사면 10m가 가장 싼 문틈 막이",
      image: { src: "assets/img/seal-d.svg?v=3", alt: "D형 실리콘 문풍지 단면 도식", credit: "도식" },
      priceText: "6,300원",
      priceSub: "US $4.70 (D-01 5M×2) · 환율 1,340원 기준",
      priceKrw: 6298,
      compare: [
        { label: "쿠팡 동급 문틈이 7.2m (정가)", value: "24,000원", note: "와우 할인가 5,000원 · 2026-12-10 조회" }
      ],
      bestKrw: 24000,
      saveKrw: 17702,
      savePct: 74,
      specs: ["D형 단면 5×9mm", "5M×2롤 = 10m", "접착식 실리콘", "문틀·창틀 겸용"],
      why: "10m에 1m당 약 630원입니다. 쿠팡 와우 할인가(7.2m 5,000원, 1m당 약 690원)와는 단가가 비슷하지만, 와우에 가입하지 않는 기준이면 정가 대비 5분의 1 수준입니다.",
      caution: "와우 회원이라면 국내 배송이 더 빠르고 단가도 비슷합니다.",
      reviews: [],
      buy: { url: "https://ko.aliexpress.com/item/1005008218244548.html", kind: "direct", label: "판매처 보러가기" }
    }
  ]
};
