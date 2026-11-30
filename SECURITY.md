# Security Policy

## Supported versions

crouton is pre-1.0. Only the **latest published release** (currently the `0.2.x` line, including its release
candidates) of each `@ghentcdh/crouton-*` package receives security fixes. Please upgrade before reporting.

| Version                  | Supported |
| ------------------------ | --------- |
| latest `0.2.x` / `-rc.*` | ✅        |
| `0.1.x`, `0.0.1-alpha.*` | ❌        |

## Reporting a vulnerability

**Do not open a public issue, discussion or pull request for security problems.**

Report privately through GitHub:
[**Report a vulnerability**](https://github.com/GhentCDH/crouton/security/advisories/new)
(Security tab → _Advisories_ → _Report a vulnerability_).

Please include:

- the affected package(s) and version
- a description of the issue and its impact
- steps to reproduce or a minimal proof of concept (e.g. a `resource.json` + request)
- any suggested fix, if you have one

## What to expect

- Acknowledgement within **5 working days**.
- An initial assessment (accepted / needs more info / declined) within **10 working days**.
- For accepted reports we prepare a fix, publish a new alpha, and disclose via a GitHub Security Advisory.
  You are credited unless you ask not to be.

## Scope

In scope: the packages in this repository (`packages/*`) and the code they generate (API routes, Prisma access,
schema endpoints, Vue components).

Out of scope: the `examples/` apps when run with their default demo credentials, the dev-only resource editor
endpoints when exposed outside local development, and vulnerabilities in third-party dependencies that have no
crouton-specific impact (report those upstream).

## Secure defaults (what apps built with crouton get)

crouton's defaults are the security boundary for every app built with it. Review these when you deploy:

- **Authorization fails closed.** Once an auth provider or `security` config exists, resources without their own
  `security` require authentication. Opting out (`{ "public": true }`, globally or per resource) is explicit and
  logged at startup.
- **Request bodies** are validated by the resource's Zod schema or whitelisted to its writable columns; child
  routes never accept the parent foreign key from the client. List `pageSize` is capped.
- **Generated backends** (`create-crouton`) ship with CORS off (opt in via `CORS_ORIGINS`), `helmet` and a per-IP rate
  limit. Set `TRUST_PROXY` behind a reverse proxy.
- **Sessions** are stateless JWTs stored in `localStorage`: a strict Content-Security-Policy on the frontend host
  and a short `CROUTON_SESSION_TTL` limit the impact of an XSS.
- **`CROUTON_SCHEMA_EDITOR`** must never be set on a reachable host.

See `docs/guide/3.backend/index.md` (Production hardening) and `docs/guide/2.resources/security.md`.
