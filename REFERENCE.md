# florisschrama.nl — 정확 재현 미러

타깃: https://www.florisschrama.nl (Floris Schrama 포트폴리오, ProcessWire + jQuery, 제작 Harris Blondman)
방식: 하이브리드 — Phase 1 원본 미러(현재) → Phase 2 클린 재구현.

## 실행
    npm run serve      # python3 -m http.server 5191 --directory site_mirror
    # 접속: http://localhost:5191/

## 구조
- site_mirror/                  정적 docroot (이게 서빙 루트)
  - index.html                  홈 (원본 캡처를 로컬용으로 수정)
  - site/templates/hb-resources/{css,javascript}/   원본 CSS 2 + JS 5
  - site/assets/files/...        프로젝트 이미지 80개 (200x0 썸네일 + 800x0 디테일)
  - favicon*, manifest.json
- page.html                     원본 홈 HTML 원본(미수정 레퍼런스)

## 로컬 미러를 위한 필수 수정 (2가지)
1. index.html: 모든 절대 도메인(`https://www.florisschrama.nl/...`)을 루트 상대경로(`/...`)로 치환.
   - 이유: JS가 `state_current_url`을 History API(replaceState)에 넘기는데, 프로덕션 절대 URL이면
     localhost origin에서 cross-origin SecurityError → init 체인 전체 중단.
   - 부작용: 카테고리/프로젝트 링크가 로컬 상대경로가 됨(서브페이지는 아직 미미러 → 404 가능).
2. javascript.js `HB_state_change`: history replaceState/pushState를 try/catch로 감쌈.
   - 이유: 혹시 모를 cross-origin History 예외가 init을 깨지 않도록 방어.
   - 캐시 회피용으로 index.html의 asset version 쿼리를 `?version=2`로 올림.

## 동작 확인됨
- 홈 = 4개 카테고리 메뉴(Identity/Print/Autonomous/Studio) 커버.
- 카테고리 클릭 → 상태 전환으로 해당 카테고리 그리드(소개문 + 프로젝트 이미지) 렌더링. 정상.
- `flag-imagesloaded-false`는 원본 기본값(imagesloaded_option=false). 버그 아님.

## 알려진 한계
- 폰트: 원본이 쓰는 폰트가 곧 무료 폰트 **Work Sans**('HB Font'로 명명, WorkSans-Regular.woff2/woff/ttf). 이미 미러에 포함·서빙(200) → 원본 타이포 그대로. 별도 대체 불필요.
- 서브페이지(개별 프로젝트 /identity/xxx/ 등)는 아직 미미러.
