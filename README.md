# Choice Técnico — QA Backend (SSR)

End-to-end and API test suite built with Cypress, covering UI flows on [Automation Exercise](https://automationexercise.com) and API validation against `echo-serv.tbxnet.com`.

---

## Requirements

- **Node.js** >= 18.x
- **npm** >= 9.x

---

## Installation

```bash
git clone https://github.com/Carlog810/choiseTecnicoToolbox.git
cd choiseTecnicoToolbox
npm install
```

---

## Running Tests

| Command | Description |
|---|---|
| `npm run cy:run` | Run all tests headlessly |
| `npm run cy:run:ui` | Run UI tests only |
| `npm run cy:run:api` | Run API tests only |
| `npm run cy:open` | Open Cypress interactive mode |

---

## Project Structure

```
├── cypress/
│   ├── e2e/
│   │   ├── ui/
│   │   │   ├── register.cy.js     — User registration flow
│   │   │   └── login.cy.js        — Login / logout flow
│   │   └── api/
│   │       ├── qa-test1.cy.js     — GET /v1/qa/test1 assertions
│   │       └── qa-test2.cy.js     — GET /v1/qa/test2 assertions
│   ├── fixtures/
│   │   └── user.json              — Test user data
│   └── support/
│       ├── commands.js            — Custom commands
│       └── e2e.js                 — Support file entry point
├── results/
│   └── bug-report-test2.md        — Bug report for /qa/test2 (500 error)
├── cypress.config.js
├── package.json
└── README.md
```

---

## Test Descriptions

### UI Tests — automationexercise.com

**`register.cy.js`**
- Registers a new user with full form data (name, email, password, address, DOB).
- Verifies "Account Created!" success message and logged-in state.
- Verifies duplicate email registration shows an appropriate error.

**`login.cy.js`**
- Verifies successful login with valid credentials ("Logged in as...").
- Verifies error message for invalid credentials.
- Verifies HTML5 validation prevents submission of empty form fields.
- Verifies unauthenticated access to protected routes redirects to `/login`.

### API Tests — echo-serv.tbxnet.com

**`qa-test1.cy.js`** — `GET /v1/qa/test1`
- Status code: 200 
- Response time < 3000ms
- Content-Type: `application/json`
- Body contains `ok: true` and a valid ISO 8601 `date` field

**`qa-test2.cy.js`** — `GET /v1/qa/test2`
- Status code: 500  (known server-side bug — see `results/bug-report-test2.md`)
- Response time < 3000ms
- Content-Type: `application/json`
- Documents the error payload structure: `{code: "SYS-ERR", details: "SYSTEM_ERROR"}`
- Includes skip guards for expected-behavior assertions while the endpoint is broken

---

## Bug Reports

| Endpoint        | Status | Report |
|-----------------|--------|--------|
| GET /v1/qa/test1 | 200 OK | — |
| GET /v1/qa/test2 | 500 SYSTEM_ERROR | [results/bug-report-test2.md](bug-report-test2.md) |

---

## Section 1 — cURL Analysis

### Original (broken) command

```bash
curl -L -X POST 'https://echo-serv.tbxnet.com/v1/test'
-H 'accept: application/json'
-H 'Content-Type: application/json'
--data-raw '{
"contact1": "David "Dave" Letterman",
"price": "30.00",
"details": "Greatest \'\'\'Hits\'\'\' Album"
}'
```


### Errors found

**Error 1 — Comillas dobles sin escapar dentro del JSON**
El valor `"David "Dave" Letterman"` contiene comillas dobles internas sin escapar que rompen la estructura del JSON.
- Corrección: `"David \"Dave\" Letterman"`

**Error 2 — Anidamiento de comillas simples dentro de una cadena entre comillas simples**
`'''Hits'''` dentro de `'...'` — las comillas simples no pueden anidarse ni escaparse dentro de una cadena bash entre comillas simples. El shell cierra la cadena en la primera `'`, causando un error de sintaxis.
- Corrección: Eliminar las comillas simples del valor (`"Greatest Hits Album"`) o reestructurar el comando usando la sintaxis `$'...'`.

**Error 3 — Falta el carácter de continuación de línea `\`**
Un comando `curl` multilínea en bash requiere `\` al final de cada línea (excepto la última). Sin ellos, el shell interpreta cada flag como un comando separado, rompiendo toda la invocación.
- Corrección: Agregar `\` al final de cada línea que no sea la última.

### Corrected command

```bash
curl -L -X POST 'https://echo-serv.tbxnet.com/v1/test' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  --data-raw '{
    "contact1": "David \"Dave\" Letterman",
    "price": "30.00",
    "details": "Greatest Hits Album"
  }'
```
