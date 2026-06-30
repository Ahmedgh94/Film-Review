# Film Review Backend

Laravel API voor het Film Review project.

## Inhoud

- Authenticatie met Laravel Sanctum
- Films ophalen en beheren
- Recensies ophalen, toevoegen, bewerken en verwijderen
- SQLite configuratie voor lokale ontwikkeling

## Lokaal starten

```bash
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

De API draait standaard op:

```text
http://127.0.0.1:8000/api
```

## Belangrijke endpoints

```text
POST   /api/register
POST   /api/login
GET    /api/movies
GET    /api/movies/{id}
GET    /api/movies/reviews/{id}
POST   /api/reviews
PATCH  /api/reviews/{review}
DELETE /api/reviews/{review}
```

## Testaccount

```text
jan@example.com
password
```
