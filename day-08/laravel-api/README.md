# Laravel CRUD API (source only — not run here)

PHP/Laravel is **not available in this environment**, so this code was written
and reviewed as source but **not executed**. Do not claim it was run.

## Request flow
`Request -> Route (routes/api.php) -> Form Request validation -> Controller
-> Model (Eloquent) -> Database -> JSON Response`

Example: `POST /api/facilities` matches `FacilityController@store`;
`StoreFacilityRequest` validates the body; the controller calls
`Facility::create($request->validated())`; Eloquent inserts the row; Laravel
returns the created facility as JSON with HTTP 201. Invalid data returns 422
with field errors automatically.

## Setup in a real Laravel project
```bash
composer create-project laravel/laravel facility-api
cd facility-api
# copy routes/api.php, app/, and database/migrations/ from this folder in
cp .env.example .env
php artisan key:generate
# set DB_CONNECTION / DB_DATABASE etc. in .env (MySQL or SQLite)
php artisan migrate
php artisan route:list --path=api
php artisan serve
```
Then test, e.g.:
```bash
curl http://127.0.0.1:8000/api/facilities
curl -X POST http://127.0.0.1:8000/api/facilities \
  -H "Content-Type: application/json" \
  -d '{"name":"Main Canteen","type":"canteen","location":"Main Block","cleanliness_score":7.8,"status":"good"}'
```
Note: newer Laravel versions may need `php artisan install:api` first so that
`routes/api.php` is registered.
