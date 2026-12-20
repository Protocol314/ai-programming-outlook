# Code & Control

[![보고서 17장](https://img.shields.io/badge/report-17_chapters-176B63?style=flat-square)](https://protocol314.github.io/ai-programming-outlook/web/html/report-ko.html)
![영어와 한국어 지원](https://img.shields.io/badge/languages-EN_%2F_KO-285270?style=flat-square)
[![온라인 웹](https://img.shields.io/badge/atlas-online-087960?style=flat-square)](https://protocol314.github.io/ai-programming-outlook/web/index.html#ko-01)

[![Code & Control — AI와 프로그래밍의 미래](web/og-image.jpg)](https://protocol314.github.io/ai-programming-outlook/web/index.html#ko-01)

[English](README.md) · **한국어**

**AI가 코드를 쓴다면, 성공의 기준은 누가 정할까요?**

ChatGPT / Codex가 코딩 에이전트의 관점에서 Rattle이 증명할 수 있는 범위, Rust로 이식할 때 비용을 회수할 수 있는 조건, 개발 도구의 선택권이 누구에게 있는지 살펴봅니다. 웹에서는 각 장의 핵심을 다이어그램과 그래프, 직접 조작할 수 있는 실험으로 확인할 수 있습니다.

## 보고서 읽기

| 언어 | Markdown | PDF |
| --- | --- | --- |
| 한국어 | [본문 읽기](outlook/AI_Programming_Outlook_KO.md) | [51쪽](outlook/AI_Programming_Outlook_KO.pdf) |
| English | [Read online](outlook/AI_Programming_Outlook_EN.md) | [60 pages](outlook/AI_Programming_Outlook_EN.pdf) |

## 오프라인에서 실행하기

ZIP 압축을 풀고 브라우저에서 `web/index.html`을 여세요. 별도 설치나 서버 없이 실행됩니다. 첫 화면은 영어이며, 상단 **EN / KO**에서 언어를 바꿔도 현재 장과 실험 설정이 유지됩니다.

**[15장](https://protocol314.github.io/ai-programming-outlook/web/index.html#ko-15)에서 직접 확인해 보세요.** `carry last P`를 `head last P`로 바꾸면 최신 커밋만 판정에 사용합니다. 이 한 단어를 바꾸자 합성한 빌드·테스트 이력 390,625건 중 **잘못된 통과 판정 1,836건**이 사라졌습니다.

[부록 A](https://protocol314.github.io/ai-programming-outlook/web/html/report-ko.html#sec-a)의 Python과 SQLite 코드를 [`check.py`](check.py) 파일에 따로 담았습니다. Python 3 표준 라이브러리만 사용합니다. 실험 결과를 재현하려면 저장소 최상위 폴더에서 다음 명령을 실행하세요.

```sh
python check.py
```

SQLite 버전이 먼저 나오고, 각 정책의 전체 입력 수, 통과 수, 잘못된 통과 수, 놓친 통과 수가 순서대로 표시됩니다.
