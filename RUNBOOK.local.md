# lifeos-ui local runbook

## Environment
Copy `.env.example` to `.env` if needed.

Key variables:
- `VITE_API_BASE_URL=http://localhost:5010`
- `VITE_API_OFFLINE_FALLBACK=false`

## Product slices wired to backend
- Today screen -> `/api/v1/users/{userId}/today-cockpit`
- Insights screen -> `/api/v1/users/{userId}/insights`
- Weekly review -> `/api/v1/users/{userId}/weekly-review`

When `VITE_API_OFFLINE_FALLBACK=true`, UI falls back to bundled mock payloads explicitly.
