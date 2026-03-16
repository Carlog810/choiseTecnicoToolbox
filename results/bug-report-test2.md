---
name: "HTTP 500 Internal Server Error en endpoint /v1/qa/test2"
about: Unit test Bug report
title: '[BUG] GET /v1/qa/test2 retorna 500 Internal Server Error'
labels: 'bug'
assignees: 'Backend'
---

### Environment
URL: https://echo-serv.tbxnet.com/v1/qa/test2
Stage: qa

<screenshot — https://drive.google.com/file/d/148K6k8lboTwcxg6cut2GIMFZFh2VqdGj/view?usp=sharing

### Logs
{"code":"SYS-ERR","message":"An Error","details":"SYSTEM_ERROR","status":500}

### Network Requests
Request URL: https://echo-serv.tbxnet.com/v1/qa/test2
Request Method: GET
Status Code: 500 Internal Server Error
Remote Address: 104.18.11.69:443

Response Headers:
  Content-Type: application/json; charset=utf-8
  Content-Length: 77
  Server: cloudflare
  Cf-Ray: 9dcf45d80ef4de31-GRU
  Cf-Cache-Status: DYNAMIC
  Date: Sun, 15 Mar 2026 23:24:39 GMT

### Browser Metadata
| Field      | Value     |
| ---------- | --------- |
| Browser    | Chrome    |
| Version    | 145.0.0.0 |
| Dimensions | 1456x816  |
| Platform   | Windows   |

### Device Metadata
| Field  | Value                       |
| ------ | --------------------------- |
| Device | PC Windows                  |
| OS     | Windows NT 10.0 (Win64 x64) |

### User Data
| Field      | Value                             |
| ---------- | --------------------------------- |
| Id         | 3Bg8Me                            |
| Local Time | Sun Mar 15 2026 23:24:39 GMT-0300 |

### Custom Data
| Field        | Value                                                 |
| ------------ | ----------------------------------------------------- |
| Endpoint     | GET /v1/qa/test2                                      |
| Error Code   | SYS-ERR                                               |
| Error Detail | SYSTEM_ERROR                                          |
| Contraste    | GET /v1/qa/test1 responde 200 OK correctamente        |
| Reproducible | Sí — ocurre en cada intento sin importar el navegador |