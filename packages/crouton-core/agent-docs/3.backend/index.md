---
description: How to register the CroutonModule in a NestJS application, configure data sources, and wire up the Crouton resource registry.
---

# Backend setup

Add crouton to a NestJS application.

## Install

```sh
pnpm add @ghentcdh/crouton-api
```

Peer dependencies (NestJS, Prisma client, Zod, …) are installed automatically by pnpm and npm.

## Register the module

The simplest setup loads everything from the file system — point `forResourceDir` at your resources folder and your
data-sources folder:

```ts
import { resolve } from 'node:path';
import { Module } from '@nestjs/common';
import { CroutonApiModule } from '@ghentcdh/crouton-api';

@Module({
  imports: [
    CroutonApiModule.forResourceDir(
      resolve(__dirname, 'resources'),
      resolve(__dirname, 'data-sources'),
      {
        baseUrl: 'http://localhost:3000',
        // enumsFile: resolve(__dirname, 'crouton.enums.json'), // optional
      },
    ),
  ],
})
export class AppModule {
}
```

Every subdirectory of `resources/` is loaded as one resource (see [resource.json](../2.resources/index.md)); every
subdirectory of `data-sources/` provides a database client (see [Data sources](data-sources.md)).

The config object accepts the following fields:

| Field        | Type     | Description |
|--------------|----------|-------------|
| `baseUrl`    | `string` | Absolute base URL prepended to operation URIs returned to the frontend (e.g. `https://api.example.com`). |
| `prefix`     | `string` | Optional URL path prefix prepended to every crouton controller route (e.g. `'api'`). See [Route prefix](#route-prefix). |
| `enumsFile`  | `string` | Path to the shared [enum registry](../5.tooling/cli.md#enum-registry). When omitted, found by walking up from the resources directory. |
| `security`   | object   | Named NestJS guards and an optional module-level default. See [Security](../2.resources/security.md). |

### Other registration styles

| Method                                               | Use when                                      |
|------------------------------------------------------|-----------------------------------------------|
| `forResourceDir(dir, dataSourcesDir, config)`        | Standard file-system convention (recommended) |
| `forResources(configs, dataSources, loader, config)` | Resource configs built in code / in memory    |
| `forLoader(loader, configs, dataSources, config)`    | Custom loading strategy                       |

## The schema file

Each resource directory must contain a `schema.ts` that default-exports the Zod schema describing one record. If you
generate Zod schemas from your Prisma models, re-export the generated one:

```ts
// resources/book/schema.ts
import { BookSchema } from '../generated/types';

export default BookSchema;
```

## What you get

For a resource with `"route": "books"`, crouton registers (depending on the enabled `operations`):

| Endpoint                                    | Description                                           |
|---------------------------------------------|-------------------------------------------------------|
| `GET /books`                                | Paginated list with filtering and sorting             |
| `GET /books/:id`                            | Single record                                         |
| `POST /books`                               | Create, validated against the Zod schema              |
| `PATCH /books/:id`                          | Update, validated against the Zod schema              |
| `DELETE /books/:id`                         | Delete                                                |
| `GET /books/schemas`                        | Table / form / view / filter schemas for the frontend |
| `GET /books/definition`                     | Enabled operations + schemas                          |
| `POST /books/procedure/:actionId/:recordId` | Row-level [actions](../2.resources/actions.md)           |
| `POST /books/table-action/:actionId`        | Table-level [actions](../2.resources/actions.md)         |

One application-wide endpoint feeds the frontend navigation:

| Endpoint           | Description                                                                    |
|--------------------|--------------------------------------------------------------------------------|
| `GET /_app/layout` | Sidebar items for all resources (respects `sidebar.hide` / `sidebar.position`) |

## Route prefix

Set `prefix` in the config to mount every crouton route under a common path segment:

```ts
CroutonApiModule.forResourceDir(
  resolve(__dirname, 'resources'),
  resolve(__dirname, 'data-sources'),
  {
    baseUrl: 'http://localhost:3000',
    prefix: 'api',
  },
)
```

With `prefix: 'api'` the routes become `/api/books`, `/api/_app/layout`, `/api/crouton/status.json`, etc.
This is useful when crouton shares a NestJS application with other controllers and you want all crouton
routes grouped under a single path prefix without relying on NestJS's global prefix (which would affect
all controllers).

## Production hardening

Projects scaffolded with `create-crouton` ship these defaults in `main.ts` / `app.module.ts`. Add
them yourself when wiring crouton into an existing NestJS app.

| Concern | Default | Configure with |
|---|---|---|
| Security headers | `helmet()` (CSP off — set it on the frontend host; Swagger UI at `/docs` needs inline scripts) | `main.ts` |
| CORS | **Off.** The frontend calls the API through its `/api` proxy (same origin) | `CORS_ORIGINS=https://app.example.org,https://admin.example.org` |
| Rate limiting | `@nestjs/throttler`, 600 requests / minute / IP | `RATE_LIMIT_PER_MINUTE` |
| Client IP behind a proxy | Not trusted | `TRUST_PROXY=1` (hop count) or a subnet list — required behind a reverse proxy, otherwise every client shares one rate-limit bucket |

Also review:

- **Authorization** — once an auth provider is configured, resources without `security` require login (see [Security](../2.resources/security.md)).
- **`CROUTON_SCHEMA_EDITOR`** — never set it on a reachable host (see [Resource editor](../5.tooling/resource-editor.md)).
