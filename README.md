# 개념 플레이랩

중·고등학생이 조작과 예측을 통해 정보, 암호, 비트코인, 양자역학의 개념을 익히는 한국어 웹 실험실이다.

[암호의 회전판 실행](https://redsunjin.github.io/concept-playlab/)

첫 MVP의 단위는 **비트코인과 암호** 시리즈 전체다. 암호 원리와 생활 사례 4편, 비트코인 장부 실험 3편으로 구성한다. 마지막 편에서 세 거래의 승인·거절 근거를 고르고 유효 거래를 블록에 담는다. [마지막 송금 실험](https://redsunjin.github.io/concept-playlab/crypto.html?lesson=mission#transfer-lab)에서는 받는 사람을 바꾼 거래와 이미 처리한 거래를 각각 거절하는 이유를 확인한다. [시리즈 목차](https://redsunjin.github.io/concept-playlab/series.html#bitcoin-crypto) · [MVP 범위와 제작 계획](docs/SERIES-MVP.md)

첫 실험에서는 알파벳 이동량을 바꿔 시저 암호의 변환 과정을 관찰한다. 세 신호에서 키를 추론하고 복호화 결과로 답을 확인할 수 있다. 수학 해설과 CS50 참고 자료는 화면 아래에 있다.

로컬에서는 저장소 루트에서 `python -m http.server 8000`을 실행한 뒤 `http://localhost:8000/series.html`을 연다. 배포는 GitHub Pages가 main 브랜치의 루트에서 수행한다.

- [프로젝트 계획](docs/PROJECT-PLAN.md)
- [첫 실험 명세](docs/FIRST-MISSION.md)
- [PoC 범위와 브랜드·콘텐츠 발전 계획](docs/POC-ROADMAP.md)
