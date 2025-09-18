# Credit Card Application SPA (Vite + React + TS)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Environment variables (create `.env` at project root):

```bash
# API base URL (default http://127.0.0.1:8000)
VITE_API_BASE=http://127.0.0.1:8000

# App version (shown in debug panel)
VITE_APP_VERSION=v4.5.10
```

- The app reads these via a small env utility in `src/utils/env.ts`.

## Run locally

```bash
npm run dev
```

Open the dev server URL printed in the terminal.

## Routes

- `/` — ApplyPage: credit card application form
- `/status/:id` — StatusPage: shows application status/score/product

## Debug mode

Append `?debug=1` to any route to show the debug panel.

- Shows last request and response (status, headers, JSON body)
- Displays `VITE_APP_VERSION` and effective `VITE_API_BASE`
- Checkbox: “Send middle_name: null” to set `middle_name` to `null` in the payload

## API client

- `createApplication(payload)` → POST `${VITE_API_BASE}/api/applications`
- `getApplication(id)` → GET `${VITE_API_BASE}/api/applications/:id`
- Automatically adds an `X-Request-ID` header to every request
- Returns a structured result with `debug` data (request + response)

## Notes

- All network calls include `X-Request-ID`.
- On successful submit (201 with id), the app navigates to `/status/:id`.
- `/status/:id` displays ID, status, score, product.
