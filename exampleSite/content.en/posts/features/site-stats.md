---
title: "Site Statistics"
date: 2026-12-06
summary: "Display sidebar visit counts and individual post views from your own API."
categories: ["Features"]
tags: ["statistics", "page views"]
---

## Enable site statistics

Set `params.siteStats.endpoint` in `hugo.yaml` to the URL of your statistics API.

```yaml
params:
  siteStats:
    endpoint: "https://stats.example.com/stats"
```

## API requests and responses

SeoTax makes one GET request per page.
It calls `GET /stats` for sidebar totals alone.
On a post page, it also sends that post's relative permalink as `paths`,
for example `GET /stats?paths=%2Fblog%2Fhello%2F`.

For that post request, return a successful JSON response like this.

```json
{
  "total": 1200,
  "today": 18,
  "yesterday": 24,
  "pageViews": {"/blog/hello/": 42}
}
```

`total`, `today`, and `yesterday` are site-wide visit counts.
All counts must be non-negative integers.
Use the exact decoded `paths` value as the key in `pageViews`,
including any language or site prefix and trailing slash.
When `paths` is absent, return `"pageViews": {}`.

If the API is on a different origin, allow your site's origin through CORS.
You can use any data source or hosting platform that supports this API contract.
