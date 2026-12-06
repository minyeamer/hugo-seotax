---
title: "사이트 통계"
date: 2026-12-06
summary: "자체 API로 사이드 메뉴의 방문수와 글별 조회수를 표시합니다."
categories: ["기능"]
tags: ["통계", "조회수"]
---

## 사이트 통계 켜기

`hugo.yaml`의 `params.siteStats.endpoint`에 통계 API 주소를 지정합니다.

```yaml
params:
  siteStats:
    endpoint: "https://api.example.com/stats"
```

## API 요청과 응답

SeoTax는 페이지마다 GET 요청을 한 번 보냅니다.
사이드 메뉴의 방문수만 필요하면 `GET /stats`를 호출합니다.
글 페이지에서는 현재 글의 상대 고유 링크를 `paths`에 담아 `GET /stats?paths=%2Fblog%2Fhello%2F`처럼 요청합니다.

위 글 페이지 요청에는 다음과 같은 JSON을 반환합니다.

```json
{
  "total": 1200,
  "today": 18,
  "yesterday": 24,
  "pageViews": {"/blog/hello/": 42}
}
```

`total`, `today`, `yesterday`는 사이트의 전체, 오늘, 어제 방문수입니다.
모든 수치는 0 이상의 정수로 반환합니다.
`pageViews`의 키는 디코딩한 `paths` 값과 정확히 같아야 합니다.
언어 접두사나 사이트 경로, 끝 슬래시가 있으면 그대로 포함합니다.
`paths`가 없으면 `"pageViews": {}`를 반환합니다.

API와 블로그의 출처가 다르면 CORS에서 블로그 출처를 허용합니다.
위 요청과 응답 형식을 지키면 통계 수집 방식과 API 호스팅 환경은 자유롭게 선택할 수 있습니다.
