# HEART RATE : 사랑의 시세 — Private Playtest

비공개 플레이 테스트 빌드입니다. 게임 파일과 배경음악은 암호화되어 있으며, 입장 암호는 제작자에게 요청해 주세요.

- 규칙 기반 프로토타입 · 오프라인에서도 작동
- AI 자유 대화는 선택 기능: 플레이어 각자 본인 OpenAI API 키를 게임 설정에 입력 (키는 각자 브라우저에만 저장, 이 저장소에는 없음)
- `assets/audio/*.bin` 은 입장 암호로만 풀리는 암호화 음원입니다 (평문 음원 없음)
- ♡는 환전할 수 없는 가상 게임 재화입니다.

## 오프라인 저장 (v0.7.2)
- `service-worker.js`: 한 번 온라인으로 방문하면 암호화된 `index.html`과 `assets/audio/*.bin`, 아이콘, manifest를 기기에 저장합니다. 평문·암호·세이브는 저장하지 않습니다.
- `manifest.webmanifest`, `assets/icon-*.png`: 홈 화면 추가용 파일입니다.
- 이 파일들은 `build_gate.mjs`가 함께 만듭니다. 손으로 고치지 마세요.
