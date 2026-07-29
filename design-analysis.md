# snaps 디자인 분석표

## 확인한 자료

- 디자인 원본:[@https://www.figma.com/design/z9D6sjs8a40fAslT9byv1k/%EA%B9%80%EC%84%B8%ED%98%84?node-id=511-3201&m=dev]
- 확인한 화면: 메인(Home)
- 실제 에셋 위치: assets/images

---

## 화면 목록

| 화면 | 목적 | 주요 행동 | 필요한 상태 |
|---|---|---|---|
| 메인(Home) | 브랜드와 주요 상품을 소개하고 사용자의 탐색을 돕는다. | 메뉴 선택, 슬라이드 확인, 상품 탐색, 버튼 클릭 | 기본 |
| 메인 비주얼(Main Visual) | 이벤트 및 대표 상품을 강조한다. | 슬라이드 이동, CTA 버튼 클릭 | 기본 |
| Acrylic | 아크릴 굿즈를 소개한다. | 상품 확인, CTA 버튼 클릭 | 기본 |
| Photobook | 포토북 상품과 제작 가이드를 소개한다. | 콘텐츠 확인, CTA 버튼 클릭 | 기본 |
| Brand Story | 브랜드 가치와 서비스를 전달한다. | 콘텐츠 확인 | 기본 |
| AI | AI 제작 서비스를 소개한다. | 콘텐츠 확인 | 기본 |
| Cup & Tumbler | 컵·텀블러 상품을 소개한다. | 상품 확인 | 기본 |
| Reviews | 실제 제작 사례를 보여준다. | 이미지 확인 | 기본 |
| Footer | 사이트 정보를 제공한다. | 링크 확인 | 기본 |

---

## 공통 영역

- **헤더**
  - Snaps 로고
  - 내비게이션 메뉴
  - 검색 아이콘
  - 사용자 메뉴 아이콘
  - 장바구니 아이콘

- **푸터**
  - 브랜드 로고
  - 사이트 메뉴
  - 고객센터 및 회사 정보
  - SNS 아이콘

- **공통 버튼**
  - CTA 버튼
  - 카테고리 이동 버튼
  - Hover 및 Focus 상태 구현 예정

- **공통 카드**
  - 상품 이미지
  - 상품명
  - 상품 설명
  - CTA 버튼
  - 동일한 구조의 카드가 반복되는 컴포넌트

---

## 디자인 토큰

- **배경색**
  - White (#FFFFFF)

- **본문색**
  - Black (#000000)

- **강조색**
  - Yellow
  - Orange
  - Sky Blue

> 정확한 HEX 값은 Figma Dev Mode에서 확인 후 적용

- **제목 폰트**
  - Figma Dev Mode 확인 필요

- **본문 폰트**
  - Figma Dev Mode 확인 필요

- **기본 간격**
  - 일정한 Spacing 시스템 사용
  - 정확한 값은 Dev Mode 확인 필요

- **라운드**
  - CTA 버튼과 카드에 Border Radius 적용
  - 정확한 값 확인 필요

- **그림자**
  - 일부 카드와 이미지 영역에 적용
  - 정확한 값 확인 필요

---

## 반응형

- **360px**
  - 모바일 레이아웃
  - 카드가 한 열로 배치
  - 메뉴는 모바일 형태로 변경 예정

- **768px**
  - 태블릿 레이아웃
  - 카드가 2열로 배치

- **1920px**
  - 데스크톱 레이아웃 기준 캔버스
  - 피그마 시안과 동일한 레이아웃 유지
  - 단, 섹션별 콘텐츠 정렬 폭은 아래 "레이아웃 기준(Container)" 참고 — 페이지 전체에 적용되는 단일 공통 container는 없음

---

## 레이아웃 기준 (Container)

Figma Dev Mode에서 각 섹션의 콘텐츠 프레임 좌표를 실측한 결과, **1920px 데스크톱 캔버스는 모든 섹션이 공유하지만, 그 안에서 콘텐츠가 정렬되는 폭(container)은 섹션마다 다르다.** 페이지 전체에 적용되는 단일 공통 container 값은 존재하지 않는다.

| Section | 콘텐츠 폭 | 좌우 여백 | 비고 |
|---|---|---|---|
| header | 1460px | 230px / 230px | `inner` 프레임 |
| event | 1460px | 230px / 230px | `txt_area`, header와 동일 |
| acrylic | 1678px | 121px / 121px | `top`, `ul`(상품 목록) |
| photobook | 1920px (full-bleed) | 0px / 0px | 좌측 콘텐츠가 x=0부터 시작, 우측도 여백 없이 캔버스 끝까지 사용 |
| brand_story | 비대칭 | 좌 65px / 우 151px | 텍스트(`tit`)는 좌측 65px, 이미지(`img`)는 우측 151px — 좌우 여백이 다르며 중앙 정렬이 아님 |
| reviews | 섹션 내부에 두 가지 기준 공존 | 이미지 그리드 35px / 36px, 상단 타이틀(`txt`) 454px / 454px | 같은 섹션 안에서도 그리드와 텍스트의 정렬 기준이 서로 다름 |
| ai, cup_tumbler | 미확인 | - | 아직 실측하지 않음, 구현 시점에 확인 필요 |

> 결론: 섹션별로 Figma에 실제 그려진 좌표를 그대로 따라야 하며, 임의로 하나의 "공통 container" 값을 만들어 모든 섹션에 적용하면 Figma와 달라진다.

---

## 인터랙션

- **메뉴**
  - 메뉴 선택 시 해당 페이지로 이동
  - 현재 메뉴 표시

- **버튼**
  - Hover
  - Focus
  - Active 상태

- **스크롤**
  - 메인 페이지 세로 스크롤

- **애니메이션**
  - Main Visual Swiper 슬라이드
  - 버튼 Hover 효과

---

## 에셋

- **로고**
  - assets/images/logo.svg (예정)

- **이미지**
  - assets/images/

- **아이콘**
  - SVG 아이콘 사용 예정

- **폰트**
  - Figma에서 사용한 폰트 적용 예정
  - 실제 폰트명 확인 필요

---

## 확인된 사실

- 메인 페이지는 Header, Main Visual, Event, Acrylic, Photobook, Brand Story, AI, Cup & Tumbler, Reviews, Footer로 구성되어 있다.
- Main Visual은 슬라이더(Swiper) 형태로 설계되어 있다.
- 카테고리별 상품 섹션이 반복되는 구조이다.
- CTA 버튼이 여러 섹션에서 공통적으로 사용된다.
- 리뷰 섹션은 실제 제작 사례 이미지를 중심으로 구성되어 있다.
- 브랜드 소개와 AI 서비스 소개 섹션이 포함되어 있다.
- 전체적으로 화이트 배경과 포인트 컬러를 활용한 레이아웃이다.
- 페이지 전체에 적용되는 단일 grid/container는 없다. 섹션마다 콘텐츠 정렬 폭이 다르다(위 "레이아웃 기준(Container)" 참고).

---

## 아직 확인하지 못한 내용

- 실제 폰트 이름
- Font Weight
- Color HEX 값
- Typography 규칙
- Padding 및 Margin 값(header/event/acrylic/photobook은 확인 완료, ai/cup_tumbler는 미확인)
- Border Radius 값
- Shadow 값
- Hover 색상
- Focus 스타일
- 아이콘 파일 형식
- 이미지 Export 형식