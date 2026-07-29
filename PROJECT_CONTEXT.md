# snaps 현재 상태

마지막 업데이트: 2026-07-29

## 구현 완료

- 프로젝트 기본 구조 생성
- Header HTML/CSS
- Main Visual HTML/CSS/JS (Swiper 적용)
- Event HTML/CSS/JS
- Acrylic HTML/CSS/JS
- Photobook HTML/CSS/JS — Swiper 제거, gethapply.com 참고하여 Scroll-driven Sticky Section 방식으로 재구현(`.photobook_track`(3240px, 3구간) 안에 `.photobook_stage`(position:sticky, 1080px)가 고정되고, IntersectionObserver가 3개의 `.photobook_trigger`(각 1080px)를 감시해 화면 중앙을 지나는 시점에 `.photobook_panel`의 `is_active`를 토글 → opacity transition으로만 배경색/제목/설명/스펙/이미지/페이지번호 교체, 레이아웃 이동 없음). 기존 콘텐츠 마크업과 픽셀 단위 CSS는 그대로 유지, 래퍼 구조만 변경
- 공통 CTA 버튼 컴포넌트 구현 (`.cta_button`/`.cta_button_pattern`/`.cta_button_fill`) — acrylic, photobook에서 재사용 중
- 공통 Swiper 구조 적용 (`.swiper`/`.swiper_wrapper`/`.swiper_slide`, 섹션마다 스코프 처리)
- design-analysis.md에 섹션별 container 실측값 표 추가 (섹션마다 콘텐츠 폭이 다름을 확인·문서화)
- main_visual의 clamp/vw/% 사용을 AGENTS.md 규칙대로 Figma px 고정값으로 전환 완료
- main_visual·photobook의 `.swiper`에 `max-width:1920px; margin:0 auto;` 추가 — 1920px보다 넓은 모니터에서 배경/콘텐츠가 왼쪽으로 쏠리거나 늘어지던 버그 수정 및 재검증 완료
- Brand Story HTML/CSS 구현 완료 — 기존 `.cta_button` 컴포넌트 재사용, JS 불필요(정적 콘텐츠)
- txt(중앙 정렬 텍스트 배너) HTML/CSS 구현 완료 — photobook과 brand_story 사이, JS 불필요
- AI(Toy Story 5 상품 3종) HTML/CSS/JS 구현 완료 — 가로 Swiper(loop) + turn_prev/turn_next 버튼, 기존 `.cta_button` 컴포넌트 재사용(border-color만 main1로 오버라이드), img_box/tit 좌표 Figma Inspect 값과 getBoundingClientRect 실측 대조 완료
- Cup & Tumbler HTML/CSS 구현 완료 — ring_tumbler/glass/sensory/stack_glass/eco_tumbler 5개 카드, 상단 marquee 제목(중복 텍스트는 aria-hidden 처리), JS 불필요(정적 콘텐츠). Google Fonts에 Pridi 700, Roboto Flex 600 추가(기존 Pridi 굵기셋 확장 + "Transform your..." 텍스트용)
- Reviews HTML/CSS 구현 완료 — 상단 타이틀/서브텍스트 + 9장 고객 리뷰 이미지 그리드(ul/li, 610×610 3장 + 300×300 6장), JS 불필요(정적 콘텐츠), 기존 `assets/images/reviews_img1~9.png` 재사용
- Footer HTML/CSS 구현 완료 — 하늘색 그라데이션+구름 배경(`footer_bg.png` 1920×1080 사전 합성 이미지 재사용), snaps 로고(`logo2.svg`)+모자(`hat.svg`), 좌우 장식 구름(`footer_cloud_left/right.png`), nav 링크 4개 + 소셜 아이콘 3개(twitter/instagram/facebook). JS 불필요(정적 콘텐츠)

## 구현 중

- (없음 — 전체 섹션 구현 완료, 반응형/최종 비교 남음)

## 확정된 UX 정책

- 메인 페이지(Home)만 구현
- 로그인, 결제, 상세 페이지는 구현하지 않음
- Main Visual과 Event는 Swiper 사용
- CTA 버튼은 공통 컴포넌트 재사용
- 모든 구현은 Figma Desktop(1920px)을 기준으로 함

## 사용 중인 라이브러리

- Swiper.js: Main Visual, Event 슬라이더
- Google Fonts
- Pretendard

## 저장 데이터

- localStorage 사용 안 함

## 알려진 문제

- 반응형은 전체 구현 후 최종 작업 예정

## 수정 이력(사용자 피드백)

- 헤더 로고(`assets/icons/logo.svg`) 교체: 기존 파일이 로고 변형 3벌이 겹쳐진 손상된 내보내기였음 → Figma 노드(512:3741)에서 재추출한 단일 165×85 로고로 교체
- 헤더 아이콘(search/user/cart/menu) 크기 수정: 아이콘 svg가 viewBox `0 0 40 40` 전체 기준인데 CSS가 24×24로 축소시켜 작고 얇아 보였음 → `.icon_button img`를 100%(40×40)로 수정, 불필요해진 개별 padding 규칙 제거
- 하트 아이콘 2종 분리: acrylic 상품 카드의 찜하기 버튼은 원+하트 결합 아이콘(`heart_circle.svg`, 50×49), photobook의 "add to wishlist" 버튼은 원 없는 하트 아이콘(`heart.svg`, 22×20)으로 서로 다른 Figma 자산임을 확인 → 각각 별도 파일로 분리해 재사용 시 혼동 없도록 수정(이전에 하나의 heart.svg를 공유하다 원이 찌그러지는 버그 발생했었음)

## 다음 작업

1. 전체 반응형 적용(360px, 768px)
2. 최종 Figma 비교 및 수정

## 마지막 검증 결과

- 실행 명령: Chrome headless(`--headless --screenshot`)로 렌더링 스크린샷 확인, `getBoundingClientRect` 실측
- 결과: Header, Main Visual, Event, Acrylic, Photobook(3슬라이드 전부), Brand Story, txt, AI(3슬라이드 전부), Cup & Tumbler(5개 카드), Reviews(9장 그리드), Footer 정상 동작 확인. 1920px 이상 넓은 뷰포트(3840px)에서도 main_visual/photobook 정렬 확인
- Reviews 실측: reviews_head(454·127/1012×114), 9개 이미지 좌표(item1~9) 전부 Figma Inspect 값과 일치
- Footer 실측: footer_content(-33·393/1986×957), footer_logo(548·511/781×404), footer_hat(627·234/667×223), footer_cloud_left/right, footer_nav(368·998, 소셜 아이콘 3개 포함 폭 1183.7) 전부 Figma 값과 일치
- Footer 버그 수정: `.footer_social`(소셜 아이콘 링크)에 명시적 width/height 없이 display:flex만 주면 reset.css의 `img{max-width:100%}`와 결합해 flex item이 0폭으로 collapse되는 문제 발견 → `.footer_social`에 width:49px/height:49px/flex-shrink:0 추가로 수정, getBoundingClientRect로 3개 아이콘 모두 49×49로 렌더링됨을 재확인
- AI 섹션 실측: img_box left=969/top=29(505×505), tit left/top 447·104 / 427·103 / 420·103(슬라이드별), cta 240×64, turn_button 130×23 — 전부 Figma Inspect 값과 일치
- Photobook 실측: `.photobook_track` height=3240px(1080×3), `.photobook_stage`가 스크롤 중 `top:0`으로 고정되다가 track 끝에서 정상적으로 풀리는 것을 getBoundingClientRect로 확인. `.is_active` 클래스를 수동으로 토글해 패널별 배경색/제목/설명/스펙/이미지/페이지번호가 레이아웃 이동 없이 정확한 위치에 교체됨을 스크린샷으로 확인
- 확인하지 못한 부분: IntersectionObserver가 실제 스크롤 중 정확한 타이밍에 패널을 전환하는지는 Chrome headless의 알려진 제약(virtual-time-budget 사용 시 IntersectionObserver/scroll 이벤트 콜백이 발화하지 않음, CSS transition·Swiper 애니메이션과 동일한 계열의 문제) 때문에 자동화 검증이 불가능했음 — 정적 상태(초기 패널, sticky pinning, 패널 교체 시 CSS 결과)는 모두 확인했으나 실제 브라우저에서 스크롤 시 전환 타이밍은 사용자 확인 필요
- 전체 페이지 높이 변화: Photobook을 실제 스크롤 기반으로 전환하면서 총 문서 높이가 9226px → 11386px로 증가함(스크롤 러너웨이 확보를 위해 필요한 변화, 이후 섹션들은 정상 flow로 이어짐)
- Cup & Tumbler 실측: 5개 카드 좌표(25·408/457×803, 497·411/456×390, 497·821/688×390, 967·411/925×390, 1203·821/689×390) 및 내부 텍스트·이미지 좌표 전부 Figma Inspect 값과 일치(측정값은 카드 border 1px만큼 오프셋되어 보이나 이는 getBoundingClientRect가 border-box 기준이라 생기는 정상적인 차이)
- eco_tumbler의 tumbler_img4_1(비스킷색 컵) 버그 수정: get_metadata가 보고한 좌표(top:-82px, height:219px)를 그대로 썼더니 실제 렌더링에서 이미지가 위쪽 카드(stack_glass)까지 침범해 "preferences." 텍스트를 가리고 이미지 상단도 카드 밖으로 잘려 보였음 → Figma 노드를 직접 재스크린샷/재추출(get_screenshot, download_assets)한 결과 실제 렌더링 크기는 207×137이고 카드 상단에 거의 flush로 붙어있음을 확인, top:0/height:137px로 수정하여 스크린샷 대조 결과 Figma와 일치시킴 (metadata의 219는 트리밍 전 추상 바운딩값으로 추정, 실제 시각 자산과 불일치했던 사례)
- 확인 화면: Desktop(1920px, 3840px)
- 확인하지 못한 부분: 모바일(360px), 태블릿(768px)