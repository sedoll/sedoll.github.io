# sedoll.github.io

오세훈의 개인 포트폴리오 사이트입니다.

**https://sedoll.github.io**

## 페이지

| 페이지 | 내용 |
|---|---|
| [`index.html`](https://sedoll.github.io/) | 메인 — 소개, 운영 중인 서비스 바로가기, 프로젝트 목록, 팀·사이드 프로젝트, 오픈소스 기여, 연락처 |
| [`portfolio.html`](https://sedoll.github.io/portfolio.html) | 대표 프로젝트 상세 — 문제 배경, 아키텍처 흐름, 의사결정, 트러블슈팅, 결과 화면 |

### 대표 프로젝트

- **핫딜캐치** — 토스쇼핑 Open API 연동 핫딜 큐레이션 서비스 (앱인토스 미니앱 · 웹, 운영 중)
- **AI 주식·코인 뉴스 자동 발행** — 수집 → AI 요약 → Telegram·Threads·Instagram 무인 발행 (운영 중)
- **AI 학교 수업 플랫폼** — 천재교육 T셀파 AI 실험실

## 구조

```
index.html        메인 페이지
portfolio.html    프로젝트 상세 페이지
site.css          두 페이지 공통 스타일 (헤더 드롭다운, 모바일 메뉴 포함)
img/portfolio/    프로젝트 결과 화면 이미지
```

- 빌드 도구 없이 HTML/CSS로만 작성했고, 모바일 메뉴 토글에만 짧은 JavaScript를 씁니다.
- 글꼴은 Google Fonts(Bebas Neue, Black Han Sans, Nanum Pen Script)와 Pretendard CDN을 사용합니다.
- `main` 브랜치에 푸시하면 GitHub Pages로 자동 배포됩니다.

## 로컬에서 보기

```bash
python -m http.server 8000
```

브라우저에서 http://localhost:8000 을 엽니다.

## 연락

- Email: donhanm12@gmail.com
- GitHub: [@sedoll](https://github.com/sedoll)
- Velog: [@sedo11](https://velog.io/@sedo11/posts)
