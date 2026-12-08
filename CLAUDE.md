# kokohaalab.github.io 블로그 작업 규칙

이 저장소는 Jekyll + Chirpy 테마 블로그다. `main`에 푸시하면 GitHub Actions(`.github/workflows/pages-deploy.yml`)가 빌드해서 https://kokohaalab.github.io 에 자동 게시한다.

## 글 쓰기
- 새 글: `_posts/YYYY-MM-DD-영문-슬러그.md` (파일명은 영문 소문자·하이픈만)
- 머리말 예시:
  ```yaml
  ---
  title: 글 제목
  date: 2026-12-08 16:00:00 +0900
  categories: [AI, 안전]
  tags: [이륙속도, 유드코프스키]
  description: 검색·미리보기에 쓰일 한 줄 요약
  ---
  ```
- 독자는 비전공자. 쉬운 말과 비유, 짧은 문단.
- 문체는 합쇼체("~입니다", "~습니다"). 해요체 금지.
- 글쓴이의 직업 등 개인정보는 쓰지 않는다.
- 영어 원문은 전문 번역 게재 금지(저작권). 해설 + 짧은 인용 + 원문 링크.
- 게시 전 사용자에게 확인을 받는다. 확인되면 `main`에 바로 푸시해서 게시한다.
- 머리말 date는 현재 시각보다 과거여야 한다(미래 날짜 글은 게시되지 않음).
