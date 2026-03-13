---
name: Bug Report
about: API endpoint /qa/test2 returns HTTP 500
title: "[BUG] GET /v1/qa/test2 returns 500 SYSTEM_ERROR"
labels: bug, api, critical
assignees: ''
---

## Environment

| Field   | Value                                         |
|---------|-----------------------------------------------|
| URL     | https://echo-serv.tbxnet.com/v1/qa/test2      |
| Stage   | production                                    |
| Method  | GET                                           |
| Date    | 2026-03-13                                    |

## Summary

The endpoint `GET /v1/qa/test2` returns an HTTP **500 Internal Server Error** instead of the expected HTTP 200 response. The endpoint is completely non-functional.

## Steps to Reproduce

1. Send a GET request to `https://echo-serv.tbxnet.com/v1/qa/test2`
2. Observe the response status code and body.

```bash
curl -s -i https://echo-serv.tbxnet.com/v1/qa/test2
```

## Expected Behavior

- **Status code:** `200 OK`
- **Response body:** A valid JSON payload (e.g., `{"ok": true, "date": "..."}`, consistent with `/v1/qa/test1`)
- **Content-Type:** `application/json`

## Actual Behavior

- **Status code:** `500 Internal Server Error`
- **Response body:**
  ```json
  {
    "code": "SYS-ERR",
    "message": "An Error",
    "details": "SYSTEM_ERROR",
    "status": 500
  }
  ```

## Network Requests

| Field            | Value                                          |
|------------------|------------------------------------------------|
| Method           | GET                                            |
| URL              | https://echo-serv.tbxnet.com/v1/qa/test2       |
| Status           | 500 Internal Server Error                      |
| Content-Type     | application/json; charset=utf-8                |
| Content-Length   | 77                                             |
| Server           | cloudflare                                     |
| CF-Ray           | 9dbed02c9bf19cf2-GRU                           |

## Comparison with /qa/test1

| Endpoint  | Status | Body                                                                            |
|-----------|--------|---------------------------------------------------------------------------------|
| /qa/test1 | 200    | `{"ok":true,"date":"2026-03-13T23:28:07.920Z"}`                                 |
| /qa/test2 | 500    | `{"code":"SYS-ERR","message":"An Error","details":"SYSTEM_ERROR","status":500}` |

## Logs

```
HTTP/2 500
date: Fri, 13 Mar 2026 23:28:07 GMT
content-type: application/json; charset=utf-8
content-length: 77
cf-ray: 9dbed02c9bf19cf2-GRU
vary: Origin, Accept-Encoding
server: cloudflare

{"code":"SYS-ERR","message":"An Error","details":"SYSTEM_ERROR","status":500}
```

## Browser Metadata

| Field      | Value                                                                                                         |
|------------|---------------------------------------------------------------------------------------------------------------|
| Browser    | Chrome 145.0.0.0                                                                                              |
| User-Agent | Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36 |
| Engine     | Blink (AppleWebKit/537.36)                                                                                    |

## Device Metadata

| Field | Value                  |
|-------|------------------------|
| OS    | Windows 10/11 (x64)    |
| Arch  | x64                    |

## User Data

| Field     | Value                      |
|-----------|----------------------------|
| Timestamp | 2026-03-13T23:28:07.000Z   |
| Timezone  | America/Sao_Paulo (UTC-3)  |

## Custom Data

- **Affected tests:** `cypress/e2e/api/qa-test2.cy.js`
- **Comparison endpoint (working):** `GET /v1/qa/test1` → 200 OK
- **Impact:** All QA automation tests for this endpoint will fail until the server-side error is resolved.
- **Reproducibility:** 100% — every request returns 500.
