# 노래 가사 노트 (lyrics-note)

유튜브 영상을 보면서 **영어 가사 + 한글 번역**을 한 화면에서 함께 보는 노래 가사 노트입니다.

- 라이브: https://shinyjin0-dev.github.io/lyrics-note/
- 설치 없이 브라우저에서 열고, 홈 화면에 추가하면 앱처럼(PWA) 쓸 수 있습니다.

## 기능

- **하단 유튜브 플레이어**: 곡 상세 화면은 곡 정보와 가사가 먼저 나오고, 맨 아래로 내리면 유튜브 플레이어 카드가 있습니다. 상단의 **영상 보며 따라 부르기** 버튼을 누르면 하단 플레이어로 이동합니다.
  - **영상 접기 / 펼치기**: 접어도 영상은 꺼지지 않고 소리·재생이 이어집니다.
  - **안 나오면 유튜브에서 열기 ↗** 와 **다른 영상으로 바꾸기** 버튼.
  - `youtube.com/watch?v=`, `youtu.be/…`, `youtube.com/shorts/…`, `music.youtube.com/watch?v=…`, `youtube.com/embed/…`, `youtube.com/live/…` 주소를 모두 인식해 바로 플레이어에 반영하고 브라우저(`localStorage`)에 저장합니다.
- **영어 가사 + 한글 번역 토글**, 글자 크기(작게·보통·크게), 절별 대조.
- 카테고리(캐롤 · 동요·영어 · 팝송 + 직접 추가), 검색, 정렬, 즐겨찾기.
- 노래 추가 · 수정 · 삭제, 가사 복사, 링크 복사.
- 라이트/다크 모드 대응, 모바일(390px)·데스크톱 반응형.
- **기기 간 동기화(☁️)**: 노래 추가·수정·삭제, 찜, 유튜브 링크, 직접 추가한 카테고리 변경이 Firebase Firestore(`planners/lyrics-note-main`)로 실시간 동기화되어 폰·태블릿·PC에서 같은 가사 노트를 봅니다. 이 기기 저장(localStorage)이 항상 먼저이고 오프라인에서도 그대로 동작하며, 온라인일 때만 클라우드에 올립니다. 다른 기기에 더 최신 데이터가 있거나 노래가 갑자기 크게 줄어드는 변경이면 **덮어쓰지 않고** 배너로 알려 줍니다.

## 수록곡 (20곡)과 유튜브 임베드 검증

클래식 캐롤 12곡은 퍼블릭 도메인이라 영어 가사와 한글 번역이 들어 있고, 인기 팝 캐롤 8곡은 저작권 보호곡이라 가사란을 기본으로 비워 두었습니다(곡 수정에서 직접 붙여넣기 가능).

| # | 곡 | 채널 · 유형 (임베드 검증 완료) |
|---|----|--------------------------------|
| 1 | All I Want for Christmas Is You | Arcade Music · 가사 영상 |
| 2 | Last Christmas | 7clouds · 가사 영상 |
| 3 | Santa Tell Me | Piano Karaoke · 피아노 카라오케(반주) |
| 4 | Jingle Bell Rock | Christmas Songs and Carols - Love to Sing |
| 5 | Rockin' Around the Christmas Tree | Christmas Songs and Carols - Love to Sing |
| 6 | It's Beginning to Look a Lot Like Christmas | BANGTANTV · BTS V 커버 |
| 7 | Feliz Navidad | 7clouds · 가사 영상 |
| 8 | Rudolph the Red-Nosed Reindeer | 7clouds · 가사 영상 |
| 9~20 | 클래식 캐롤 12곡 (Jingle Bells, We Wish You a Merry Christmas, Silent Night, Deck the Halls, Joy to the World, O Holy Night, The First Noel, Hark! The Herald Angels Sing, O Come All Ye Faithful, Angels We Have Heard on High, Away in a Manger, O Christmas Tree) | Christmas Songs and Carols - Love to Sing (O Christmas Tree는 Nursery Rhymes Box) |

> 유튜브 임베드 허용 여부는 시점에 따라 바뀔 수 있습니다. 재생이 안 되면 플레이어 아래 **유튜브에서 열기 ↗** 를 누르거나 **다른 영상으로 바꾸기**로 다른 주소를 넣어 주세요.

## 파일

- `index.html` — 앱 본체 (한 파일)
- `manifest.json`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — PWA 설치·오프라인용
- 기기 간 동기화 — Firebase Firestore(`seowoo-planner` 프로젝트, 문서 `planners/lyrics-note-main`, 공개 웹 설정)를 `index.html`에서 compat SDK로 직접 사용합니다. 별도 서버·로그인 없음.
