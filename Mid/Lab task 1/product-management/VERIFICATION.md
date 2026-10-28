# Verification results

Executed on 28 October 2026 (Asia/Dhaka) for Sabekunnaher Antora, SL 18, student ID 23-50488-1, section B.

## Repository and reference checks

- Repository: `https://github.com/sabekunnaher-17/AdvanceWebTec`, default branch `main`, empty before implementation.
- Local project: `C:\Test\AdvanceWebTec\Mid\Lab task 1\product-management`.
- Git author configured locally only: `Sabekunnaher Antora <antorasabekunnaher@gmail.com>`.
- GitHub API separately confirmed the authenticated login `sabekunnaher-17` and push permission for `sabekunnaher-17/AdvanceWebTec`. Git author identity was not used as authentication evidence.
- The complete three-page assignment PDF and relevant `Sec B` database, entity, DTO, controller/service and migration patterns were inspected. The PDF's inconsistent project names are explained in README.md; only `product-management` was created.
- The prior student's repository was read as an implementation baseline for the same assignment; its files, Git configuration, remote, and existing API were not changed. The new project has independent Git history, configuration, database ownership, password, records and newly captured screenshot evidence.

## Executed checks

| Check | Actual result |
| --- | --- |
| `npm ci --no-audit --no-fund` | Passed; 414 packages installed from package-lock.json |
| `npm run migration:run` | Passed against antora_lab1 as antora_lab1 |
| `npm run typecheck` | Passed |
| `npm run build` | Passed |
| `npm test` | 21 tests passed, zero failures (one parent plus 20 subtests) |
| `npm audit --omit=dev --audit-level=high` | Zero reported vulnerabilities in production dependencies |
| Live API | Running at http://127.0.0.1:3001 using the production build |
| Products HTTP | Actual POST, GET all, GET by UUID, PATCH and DELETE executed in Postman; separate GET confirmed update and GET all confirmed deletion |
| Employees HTTP | Actual POST, GET all, GET by UUID, PATCH, confirmation GET, DELETE and confirmation GET all passed against port 3001 |
| Database persistence | Real PostgreSQL queries agree with the live HTTP result; tests also close/reopen application and database connections and read the saved records |
| Screenshots | Seven actual Postman window captures, decoded as PNG and each opened for visual inspection |
| Git ignore and secret exclusion | Real .env, node_modules, dist and logs excluded; sample config included; final submission scanned for actual database credentials |
| `git diff --check` | Passed; staged initial-commit diff also checked before commit |

The automated suite exercises both full CRUD sequences with at least two records per resource, checks update/delete confirmation and persistence, validates invalid UUIDs and missing records, and rejects unknown fields, supplied IDs, nulls, empty updates, blank text, malformed emails, numeric strings, negative values, fractional integers and oversized integers. Direct database constraints and a safe HTTP database-error response are tested against the dedicated test database. Temporary test records and trigger/function are cleaned up.

The persistence test reconnects to the running PostgreSQL server; it does not restart that server. No mock database or in-memory array is used. The production-only audit does not claim a full development-dependency security audit. npm reported a deprecated transitive development glob package during installation; installation and all checks still passed.

## Independent database configuration

PostgreSQL 17.11 is running locally at `127.0.0.1:55432`. The new role `antora_lab1` owns `antora_lab1` and `antora_lab1_test`. A newly generated password is stored only in this project's ignored `.env`. No previous student's real environment file or credentials were copied into this application.

The normal application database contains one remaining Pen record after the screenshot sequence. The captured Notebook was updated to price 135.75 / quantity 12 and then deleted. A final SQL query matched the GET /products result exactly; GET by the deleted UUID returned 404. The employee used in the live HTTP check was deleted after verification. The previous student's databases and API port 3000 were preserved.

## Screenshot evidence

The official Postman 12.34.2 desktop application executed the actual requests against port 3001. The unsigned-in Lightweight API Client restricts collection-file imports, so the initial POST was loaded through its cURL import and subsequent requests through the normal editor. The provided collection remains ready for signed-in import. No authentication was automated, account created, or cloud workspace used.

The capture tool returned JPEG-encoded window data; the same captured pixels were exported to genuine PNG files without cropping, overlays or changes to interface/response content. All seven images are 1280 by 752. Each shows method, full URL, status and response body; POST/PATCH also show JSON request bodies. No database passwords appear in the captures.

See screenshots/README.md for file-by-file evidence and REVIEW-FILES.md for the full project tree and exact local paths.

## Remaining requirements

No required source files, student fields, CRUD operations, tests or screenshots remain missing. Collection-file import is the documented local-client limitation; all requested genuine Postman evidence was still produced. Final commit and remote verification are reported with the resulting commit link after the push.
