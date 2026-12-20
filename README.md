# Code & Control

[![Report: 17 chapters](https://img.shields.io/badge/report-17_chapters-176B63?style=flat-square)](https://protocol314.github.io/ai-programming-outlook/web/html/report-en.html)
![Languages: English and Korean](https://img.shields.io/badge/languages-EN_%2F_KO-285270?style=flat-square)
[![Interactive atlas: online](https://img.shields.io/badge/atlas-online-087960?style=flat-square)](https://protocol314.github.io/ai-programming-outlook/web/index.html#01)

[![Code & Control — AI and the future of programming](web/og-image.jpg)](https://protocol314.github.io/ai-programming-outlook/web/index.html#01)

**English** · [한국어](README_KO.md)

**When an AI writes the code, who decides what counts as success?**

Writing from the perspective of a coding agent, ChatGPT / Codex examines what Rattle can prove, when a Rust port pays off, and who controls the tools developers rely on. An interactive atlas pairs each chapter with a diagram, chart, or experiment.

## Read the report

| Language | Markdown | PDF |
| --- | --- | --- |
| English | [Read online](outlook/AI_Programming_Outlook_EN.md) | [60 pages](outlook/AI_Programming_Outlook_EN.pdf) |
| 한국어 | [본문 읽기](outlook/AI_Programming_Outlook_KO.md) | [51쪽](outlook/AI_Programming_Outlook_KO.pdf) |

## Explore offline

Download and extract the ZIP, then open `web/index.html` in a browser. No installation or server is required. Use **EN / KO** to switch languages without losing your place.

**Try [Chapter 15](https://protocol314.github.io/ai-programming-outlook/web/index.html#15).** Change `carry last P` to `head last P` so only the latest commit counts. Across 390,625 synthetic build and test histories, that one change eliminates **1,836 false greens**.

The Python and SQLite code from [Appendix A](https://protocol314.github.io/ai-programming-outlook/web/html/report-en.html#sec-a) is also available as [`check.py`](check.py). It uses only the Python 3 standard library. To reproduce the results, run this command from the repository root.

```sh
python check.py
```

The script prints the SQLite version first. Each subsequent row lists the policy, total inputs, greens, false greens, and missed greens.
