# NestJS Lab Task 1

Student SL: **18**<br>
Student name: **Sabekunnaher Antora**<br>
Student ID: **23-50488-1**<br>
Section: **B**

Repository: https://github.com/sabekunnaher-17/AdvanceWebTec

## Project location and reference

The complete project lives at `Mid/Lab task 1/product-management`. The assignment PDF explicitly prescribes this folder order, but its contents table and submission-link instruction also use `product-management-api`. This submission uses the explicit folder order and contains only one project directory.

Architecture follows the supplied ZIP's `Sec B/user-management`: NestJS 11, TypeScript, modules under `src/modules`, class-validator DTOs, TypeORM entities with generated UUIDs, injected repositories, a PostgreSQL provider, and explicit migrations with `synchronize: false`. Database operations are in services. The API property `yearsOfWorking` maps to the snake_case column `years_of_working`.

## Installation and database setup

Requirements: Node.js 22 or later, npm, PostgreSQL 13 or later, and Postman for reproducing the screenshot evidence.

Create a dedicated PostgreSQL role using pgAdmin or psql. Choose your own password; the following value is only a placeholder:

```sql
CREATE ROLE antora_lab1 LOGIN PASSWORD 'replace_with_your_own_password';
CREATE DATABASE antora_lab1 OWNER antora_lab1;
CREATE DATABASE antora_lab1_test OWNER antora_lab1;
```

In PowerShell:

```powershell
cd 'C:\Test\AdvanceWebTec\Mid\Lab task 1\product-management'
npm.cmd ci
Copy-Item .env.example .env
# Edit .env with your own PostgreSQL connection settings and password.
npm.cmd run migration:run
npm.cmd run start:dev
```

If `.env` exists, edit it instead of copying over it. The implementation machine has a private ignored `.env` with a newly generated password and a dedicated `antora_lab1` database role. It uses the existing local PostgreSQL server at `127.0.0.1:55432`. The application and test databases belong to this student and are separate from the earlier submission. No previous student's `.env` or database password is included or reused in this application's configuration.

The sample `.env.example` uses the standard PostgreSQL port 5432; change DB_PORT to match your server. Configuration keys are PORT (3001), DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_DATABASE and TEST_DB_DATABASE. The API binds only to `127.0.0.1`.

The migration creates products and employees with database-generated UUID v4 primary keys, required fields, and nonnegative numeric constraints. Schema synchronization is disabled. Run migrations explicitly before starting the app. `npm run migration:rollback` drops both tables when undoing the initial migration; use only on a disposable database.

## Commands

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start:prod
# In a separate terminal:
npm.cmd test
Invoke-RestMethod http://127.0.0.1:3001/products
Invoke-RestMethod http://127.0.0.1:3001/employees
```

Do not start another API process if port 3001 is already in use. Tests require a separate database ending in `_test` and reject the normal application database. They start the actual Nest HTTP server on an ephemeral port, use real PostgreSQL tables, verify persistence after reconnecting, and clean up their own records. A temporary trigger in the isolated test database verifies safe database-error responses.

## API endpoints

Base URL: `http://127.0.0.1:3001`. There is no `/api` prefix.

| Method | Products | Employees | Success |
| --- | --- | --- | --- |
| POST | /products | /employees | 201, saved entity with generated UUID |
| GET | /products | /employees | 200, array |
| GET | /products/:id | /employees/:id | 200, matching entity |
| PATCH | /products/:id | /employees/:id | 200, updated entity |
| DELETE | /products/:id | /employees/:id | 200, success message and deleted UUID |

Product POST:

```json
{"name":"Notebook","category":"Stationery","price":125.5,"quantity":20}
```

Employee POST (dummy password only):

```json
{"name":"Lab Employee","email":"lab@example.com","phone":"+8801700000000","password":"dummy-only","age":25,"yearsOfWorking":3}
```

PATCH accepts one or more supplied fields, e.g. `{"price":135.75,"quantity":12}` or `{"yearsOfWorking":4}`. IDs are database-generated and cannot be supplied or changed in request bodies. Unchanged fields retain their values.

Invalid UUIDs, invalid/missing fields, unknown fields, nulls, blank text, malformed emails, numeric strings, nonfinite prices, negative values, fractional integers, oversized integers and empty PATCH bodies return 400. Text fields have a 255-character limit. A valid UUID with no matching record returns 404. Database constraint errors return safe 400 responses; conflicts return 409; other TypeORM failures return 500 without SQL or connection details. Employee passwords are dummy course-model strings; use no real passwords in employee data.

## Evidence and verification

The Postman collection is `postman/Lab-Task-1.postman_collection.json`. Run its folders in order; the create requests save generated UUID variables. Seven genuine Postman captures are stored in `screenshots/`; see its README for the exact capture sequence. `VERIFICATION.md` records executed checks and `REVIEW-FILES.md` lists the complete submission tree.

The real `.env`, node_modules, dist and logs are ignored. Only sample configuration is submitted. The package-lock pins the tested dependencies; the multer override selects a patched transitive version while retaining NestJS 11.
