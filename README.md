# JaeyunHub — 재윤의 앱 모음

공부 · AI · 홈트 · 일정 · 게임까지 — 직접 만든 웹 앱과 미니앱을 한곳에 모은 통합 허브입니다.
서버 없이 정적 페이지로 동작하고, 입력한 내용은 방문자의 브라우저 `localStorage`에만 저장됩니다.

- 주소: https://jaeyunhandsome.github.io/jaeyunhandsome/
- 배포: GitHub Pages (`main` / `gh-pages` 브랜치, `.nojekyll` 포함 · Pages는 `gh-pages` 루트에서 서빙)
- 화면: 다크 차콜 `#090c10` + 보라 `#a78bfa` 플랫 미니멀 (다크 전용, 그라디언트·글로우 없음)
- 허브 `index.html`에는 **대표 웹 앱 3개**와 **미니앱 웹 모음 6개**, 분류 필터(`전체 · 웹 앱 · 공부 · 생활 · 게임 · 취미`)가 들어 있습니다.
- PWA 설치 지원: `manifest.webmanifest` · `sw.js`(`jaeyunhub-v1`, network-first) · 플랫 아이콘 5종(`icon.svg` · `favicon-32.png` · `apple-touch-icon.png` · `icon-192.png` · `icon-512.png`). 설치하면 standalone 창으로 열리고, 서비스워커 범위는 `/jaeyunhandsome/` 안으로만 한정됩니다(다른 사이트 경로 · 외부 출처는 가로채지 않음).

## 🚀 대표 웹 앱 (독립 사이트)

| 사이트 | 주소 | 내용 |
|---|---|---|
| **JaeyunStudy** | https://jaeyunhandsome.github.io/jaeyunstudy/ | AI 학습 노트 — 카드 SM-2 간격 반복 복습, ⚡ 스키밍, 🎯 빠른 진단 테스트, 오답노트, 통합 검색, 시험 역산 플랜, 오른쪽 스터디 패널(뽀모도로 · 백색소음 · 플리), Firebase 실시간 동기화 |
| **JaeyunAI** | https://jaeyunhandsome.github.io/jaeyunai/ | 멀티모델 AI 비교 허브 — ChatGPT(OpenAI) · Gemini · Claude · OpenRouter 비교, ✨ 최선의 답변으로 합치기(합성 · 심사), 블라인드 투표 · 모델 전적, 프롬프트 라이브러리, 실제 토큰 · 비용 표시, PDF 첨부, 무료/유료 모델 분리, 남은 한도 표시, Firebase 실시간 동기화 |
| **JaeyunWorkout** | https://jaeyunhandsome.github.io/jaeyunworkout/ | 홈트 플랜 — 72종 운동(맨몸 · 덤벨 · 치닝디핑 · 악력기), 점진적 과부하 추천 · RPE, 슈퍼세트, AI 코치, 월간 캘린더 · 체중 기록, 유튜브 자세 직링크, Firebase 실시간 동기화 |

세 사이트는 각각 별도 저장소(`jaeyunhandsome/jaeyunstudy` · `jaeyunhandsome/jaeyunai` · `jaeyunhandsome/jaeyunworkout`)에서 배포됩니다. (2026-12-28 기준 캐시 버전: JaeyunStudy `v24` · JaeyunAI `v17` · JaeyunWorkout `v18`)

## 📦 미니앱 웹 모음 (허브 내 공개 사본)

| 경로 | 앱 | 설명 |
|---|---|---|
| `/` | JaeyunHub | 대표 웹 앱 3개 + 미니앱 6개로 이동하는 허브. 분류 필터(전체 · 웹 앱 · 공부 · 생활 · 게임 · 취미) |
| `/calendar/` | 📅 캘린더 · 할 일 | 2026년 12월 ~ 2027년 12월의 한국 공휴일·기념일·절기가 들어간 월간 달력에 일정을 추가·수정·삭제하고, **할 일** 탭에서 분류별(대학 · 장학 · 알바 · 여행 · 입학 준비 · 기타) 할 일을 체크합니다. 탭은 **내 캘린더** · **할 일** 두 개입니다. 개인 일정·Google 캘린더 연동은 공개본에 넣지 않았습니다 |
| `/homefit/` | 💪 홈트 플랜 | JaeyunWorkout의 미니앱 버전. 맨몸 · 덤벨 · 치닝디핑 · 악력기 운동 72종을 부위별로 골라 루틴을 짜고, 세트 체크 · 휴식 타이머 · 운동 기록을 남깁니다. 키울 부위 · 뺄 부위 · 주 운동 횟수 · 1회 시간 · 강도를 고르면 **맞춤 설계**로 루틴을 만들고, **도감** 탭에서 제외한 운동은 루틴에서 빠집니다. 운동마다 유튜브 자세 영상 직링크 72개 |
| `/ba-roster/` | 📘 블루 아카이브 학생풀 | 보유 학생의 레벨 · 성급 · 메모 · 스킬을 정리하고, **메타 순위** 탭에서 유즈트렌즈 JP · KR 출전 순위를, **티어표** 탭에서 커뮤니티 이미지 · game2cafe · 네이버 블로그 · gacha.gg · 유즈트렌즈를 가중 합산한 범용성 8단계 티어(SSS~F, 전체 248명)를 봅니다. 검색 · 필터 · 정렬 · 보유 필터, 학생 추가 · 편집 · 삭제 |
| `/game-backlog/` | 🎮 게임 백로그 | 찜 · 하는 중 · 완료 · 유기 상태, 0.5점 단위 별점, 플레이 시간, 태그, 한 줄 메모로 게임을 기록. 203편 추천 풀에서 30편씩 순환(`새 추천 30편 받기`)하며 `+ 담기` · `지우기` 가능 |
| `/wishlist/` | 🎬 영화 · 책 위시리스트 | 보고 싶은 영화 · 시리즈 · 책을 상태(볼 예정 · 보는 중 · 완료), 0.5점 단위 별점, 포스터, 한줄평으로 기록. **추천** 탭에 499편의 추천 풀이 있으며 분류별로 30편씩 보여 주고 `새 추천 30편 받기`로 순환합니다. **🍿 오늘 뭐 보지?** 3질문 추천기도 있습니다 |
| `/minigame/` | 🎲 미니게임 | 메뉴 돌림판(아침 · 점심 · 저녁 × 배달 · 집밥, 천안 봉명동 요기요 인기 메뉴 반영, 🧊 냉장고 재료 24종 + 집밥 레시피 40종), 사다리타기, 폭탄 돌리기, 주사위, 초땡, 라이어게임, 오목(AI 대전 3난이도 · 2인 대전), 레트로 아케이드(뱀 게임 · 테트리스 · 벽돌깨기 · 지뢰찾기), 블랙잭(가상 칩 · 트럼프 카드 게임 가이드 13종), 워들(🇰🇷 한국어 자모 6칸 · 🇺🇸 영어 5글자) |

### 허브에서 내린 앱

- `/routine/` **루틴 · 스터디** — 2026-12-27에 미니앱이 삭제되고 `할 일`은 `/calendar/`, 공부 기록 · 타이머는 JaeyunStudy로 옮겨졌습니다. 허브 카드는 제거했고, 예전 주소로 들어오는 링크를 위해 `routine/index.html` 파일은 그대로 남겨 두었습니다.

## 동작 방식

- 모든 페이지는 `index.html` 하나로 동작하며 외부 서버가 없습니다.
- 방문자가 입력한 일정 · 할 일 · 위시리스트 · 게임 기록 · 홈트 기록 · 학생풀 편집은 각 브라우저의 `localStorage`에만 저장됩니다(기기 · 브라우저마다 따로이며 다른 사람에게 보이지 않습니다).
- 첫 방문 시에는 개인 기록 없이 깨끗한 기본 상태로 시작합니다(공휴일 달력, 메뉴 후보, 홈트 기본 루틴, 학생풀 기본 명단 등).
- 허브의 분류 필터는 JavaScript로 카드만 걸러 보여 주며, 외부 요청이 없습니다.
- 상태 표시 등은 각 페이지 안에서 계산되며, 공개본에는 개인 정보 · `pickle://` · `api/` · `prompt:` 링크가 들어 있지 않습니다.

## 파일 구조

```text
.
├── index.html                # JaeyunHub (대표 웹 앱 3 + 미니앱 6 + 분류 필터)
├── calendar/index.html       # 캘린더 · 할 일 (2탭)
├── homefit/index.html        # 홈트 플랜 (운동 72종)
├── ba-roster/
│   ├── index.html            # 블루 아카이브 학생풀
│   └── faces/                # 학생 얼굴 64장 + 비보유 스프라이트 spr.webp
├── game-backlog/
│   ├── index.html            # 게임 백로그
│   └── posters/              # 게임 표지 (스프라이트 포함)
├── wishlist/
│   ├── index.html            # 영화 · 책 위시리스트 (추천 499편)
│   └── posters/              # 포스터 이미지 499장
├── minigame/index.html       # 미니게임 10모드
├── routine/index.html        # 루틴 · 스터디 (허브에서 내림 · 기록 보관용)
├── manifest.webmanifest      # PWA 매니페스트 (JaeyunHub · standalone · #090c10)
├── sw.js                     # PWA 서비스워커 (jaeyunhub-v1 · network-first · /jaeyunhandsome/ 범위)
├── icon.svg                  # 2×2 그리드 로고 (플랫 #090c10 + #a78bfa)
├── favicon-32.png            # 파비콘 32×32
├── apple-touch-icon.png      # 애플 터치 아이콘 180×180
├── icon-192.png              # PWA 아이콘 192×192
├── icon-512.png              # PWA 아이콘 512×512
├── .nojekyll
└── README.md
```
