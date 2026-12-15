# 홈DIY 최저가 자재 (딜 큐레이션 샘플)

직접 사서 시공한 DIY 자재 6종을 **실제 결제가 vs 공식가·국내가**로 비교해 보여 주는 정적 페이지입니다.
결제·배송은 직접 처리하지 않고, 카드의 버튼이 판매처(제휴 링크 포함)로 넘깁니다.

- 라이브: https://locallift80webstudio-lang.github.io/Home-diy-notes/deals/
- 배포 위치: `projects/blog/home-diy-notes/deals/` (GitHub Pages `main` / 루트)
- 원본: `projects/deal-mall/`

## 구조

```
index.html                 화면 뼈대(공정위 고지·필터·검색·정렬 UI)
data/products.js           상품 데이터(가격·비교가·링크·사진) ← 갱신은 여기만
assets/js/app.js           카드 렌더링·필터·검색·정렬
assets/css/style.css       스타일
assets/img/                직접 촬영 사진 4장 + 도식 2장(relay-set.svg, seal-d.svg)
screenshots/               확인용 화면 캡처
```

## 가격·링크 갱신 방법

1. `data/products.js`의 해당 품목에서 `priceText`(표시가) · `priceKrw`(정렬·환산용) · `priceSub`(근거) · `compare`(비교 대상)를 고칩니다.
2. 절약 배지 숫자는 `saveKrw` · `savePct`를 직접 계산해 넣습니다(자동 계산 아님).
3. 달러 결제 품목은 `site.fx.usd`(현재 1,340원, 2026-12-15 매매기준율)를 기준으로 환산합니다.
4. 바꾼 뒤 `index.html`의 `?v=` 값을 하나 올려 캐시를 피하고, `projects/blog/home-diy-notes/deals/`로 복사 → 커밋 → 푸시합니다.

## 지킨 원칙

- 확인되지 않은 가격·이미지 URL은 넣지 않았습니다. 표시가에는 조회일을 붙였습니다.
- 상품 사진은 직접 촬영한 시공 사진만 사용했고, 실물 사진이 없는 2종은 제품을 그린 도식으로 대체했습니다(외부몰 상품 이미지 미사용).
- 공정위 고지는 상단 배너와 하단에 단정형 문구로 넣었고, 카드마다 `제휴 링크` / `직접 링크`를 표시합니다.
- 제휴 링크 3종(맨핫 6구·무중성선·요비선)은 알리 어필리에이트 `s.click` 주소, 나머지 3종은 판매처 직링크입니다.

## 다음 확장 후보

- 전용 도메인 연결(현재 GitHub Pages 무료) 또는 저장소 분리
- 가격 자동 갱신(알리 오픈 API·쿠팡 파트너스 API) + 깨진 링크 점검
- 품목 추가: 하이박스, 루버창 액추에이터 세트, 시하스 스위치 등 시공이 끝난 자재부터
- 유입 연결: 블로그 글 하단·쇼츠 설명란에 `deals/` 고정 링크 (블로그 상단 내비게이션에는 연결 완료)
