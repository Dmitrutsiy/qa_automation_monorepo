# Project Headliner

Веб-застосунок для пошуку та збереження рецептів. Монорепо з React-фронтендом та Express.js-бекендом на MySQL.

---

## Вміст

- [Технологічний стек](#технологічний-стек)
- [Що потрібно для запуску](#що-потрібно-для-запуску)
- [Швидкий старт](#швидкий-старт)
- [Сервіси та порти](#сервіси-та-порти)
- [Початкові дані](#початкові-дані)
- [Управління даними](#управління-даними)
- [Змінні середовища](#змінні-середовища)
- [Структура проєкту](#структура-проєкту)
- [Часті запитання](#часті-запитання)

---

## Технологічний стек

| Шар | Технологія |
|-----|-----------|
| Frontend | React 19, Vite 7, Redux Toolkit, React Router v7, MUI |
| Backend | Node.js 20, Express.js 5, mysql2 (raw SQL) |
| База даних | MySQL 8.0 |
| Контейнеризація | Docker, Docker Compose |

---

## Що потрібно для запуску

Лише **Docker Desktop** — Node.js, MySQL та всі залежності встановлюються автоматично всередині контейнерів.

### macOS

1. Перейдіть на [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop) та завантажте **Docker Desktop for Mac**
2. Виберіть версію під свій чіп: **Apple Silicon (M1/M2/M3)** або **Intel**
3. Відкрийте завантажений `.dmg` файл і перетягніть Docker у папку `Applications`
4. Запустіть Docker із `Applications` — у меню-барі з'явиться іконка 🐳
5. Дочекайтесь поки статус зміниться на **"Docker Desktop is running"**

### Windows

1. Переконайтесь що увімкнено **WSL 2** (Windows Subsystem for Linux):
   ```powershell
   # Виконайте у PowerShell від імені адміністратора
   wsl --install
   # Після встановлення перезавантажте комп'ютер
   ```
2. Перейдіть на [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop) та завантажте **Docker Desktop for Windows**
3. Запустіть інсталятор, залиште галочку **"Use WSL 2 instead of Hyper-V"**
4. Після встановлення перезавантажте комп'ютер
5. Запустіть Docker Desktop — у системному треї з'явиться іконка 🐳
6. Дочекайтесь статусу **"Docker Desktop is running"**

> **Windows Home** підтримується через WSL 2. **Windows Pro/Enterprise** також може використовувати Hyper-V, але WSL 2 рекомендується.

### Linux (Ubuntu/Debian)

```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
# Після цього вийдіть і зайдіть знову (або виконайте: newgrp docker)
```

### Перевірка встановлення

```bash
docker --version
docker compose version
```

---

## Швидкий старт

### 1. Клонуйте монорепо

```bash
git clone <url-репозиторію>
cd qa_automation_monorepo
```

### 2. Запустіть

```bash
docker compose up --build
```

> Перший запуск займає 3–5 хвилин: Docker завантажує образи, встановлює залежності та наповнює базу даних початковими даними.

### 3. Відкрийте у браузері

| Сервіс | URL |
|--------|-----|
| Застосунок (Frontend) | http://localhost:5173 |
| API (Backend) | http://localhost:4040 |
| Swagger документація | http://localhost:4040/api-docs |
| MySQL | localhost:3307 |

---

## Сервіси та порти

```
docker compose up --build
        │
        ├── mysql:3306      MySQL 8.0
        │     └── Автоматично виконує schema.sql + seed.sql при першому запуску
        │
        ├── backend:4040    Express.js API
        │     └── Чекає на готовність MySQL (healthcheck) перед стартом
        │
        └── frontend:5173   React + Vite dev server
              └── Стартує після backend
```

---

## Початкові дані

При першому запуску база автоматично заповнюється:

| Таблиця | Кількість записів |
|---------|-----------------|
| categories | 15 |
| ingredients | 574 |
| recipes | 285 |
| users (seed) | 3 |

### Seed-користувачі

| Email | Пароль | Ім'я |
|-------|--------|------|
| goit@gmail.com | Foodies2025! | GoIT |

> Seed-користувачі призначені для початкового наповнення. Ви можете зареєструвати власний акаунт через інтерфейс застосунку.

---

## Управління даними

### Зупинити (зберегти дані)
```bash
docker compose down
```

### Перезапустити (дані збережуться)
```bash
docker compose up
```

### Повністю скинути базу до початкового стану
```bash
docker compose down -v
docker compose up --build
```
> ⚠️ Прапор `-v` видаляє всі Docker volumes — всі користувацькі дані, рецепти та зображення будуть втрачені.

### Перезбудувати образи без скидання даних
```bash
docker compose up --build
```

---

## Змінні середовища

Усі змінні мають вбудовані значення за замовчуванням — `.env` файл **не обов'язковий** для локального запуску.

Щоб змінити налаштування, скопіюйте та відредагуйте:
```bash
cp .env.example .env
```

### MySQL

| Змінна | За замовчуванням | Опис |
|--------|-----------------|------|
| `MYSQL_ROOT_PASSWORD` | `rootpassword` | Пароль root-користувача MySQL |
| `MYSQL_USER` | `headliner` | Ім'я користувача застосунку |
| `MYSQL_PASSWORD` | `headliner_pass` | Пароль користувача застосунку |
| `MYSQL_DB` | `headliner_db` | Назва бази даних |

> `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DB` автоматично передаються і в MySQL-контейнер (для створення користувача/БД), і в бекенд (для підключення) — змінюйте їх лише в `.env`, docker-compose.yml підхопить обидва місця.

### Backend

| Змінна | За замовчуванням | Опис |
|--------|-----------------|------|
| `PORT` | `4040` | Порт HTTP-сервера всередині контейнера |
| `APP_DOMAIN` | `http://localhost:4040` | Публічна URL бекенду — використовується для формування посилань на завантажені файли (`/api/uploads/...`) |
| `MYSQL_HOST` | `mysql` | Хост MySQL (ім'я сервісу в Docker-мережі). **Не змінювати** при роботі в Docker |
| `MYSQL_PORT` | `3306` | Порт MySQL всередині Docker-мережі. **Не змінювати** при роботі в Docker |

### Frontend

| Змінна | За замовчуванням | Опис |
|--------|-----------------|------|
| `VITE_API_URL` | `http://localhost:4040` | URL бекенду для HTTP-запитів з браузера |

### ⚠️ Пов'язані змінні — змінювати разом

При зміні порту бекенду необхідно оновити **три змінні одночасно**:

```env
PORT=4040                          # порт сервера всередині контейнера
APP_DOMAIN=http://localhost:4040   # має містити той самий порт — для URL файлів
VITE_API_URL=http://localhost:4040 # має збігатися з APP_DOMAIN — для запитів фронтенду
```

Якщо `PORT` і `APP_DOMAIN` розсинхронізовані — посилання на аватари та фото рецептів будуть вести на неправильну адресу.  
Якщо `PORT` і `VITE_API_URL` розсинхронізовані — фронтенд не зможе достукатися до API.

---

## Структура проєкту

```
.
├── apps/
│   ├── backend/                 Express.js API
│   │   ├── db/
│   │   │   ├── schema.sql       MySQL схема (7 таблиць)
│   │   │   ├── seed.sql         Початкові дані
│   │   │   └── json-to-seed.mjs Генератор seed.sql з JSON
│   │   ├── public/
│   │   │   ├── avatars/         Аватари користувачів
│   │   │   ├── recipes/         Фото рецептів
│   │   │   └── ingredients/     Фото інгредієнтів
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── services/        Вся логіка роботи з БД (raw SQL)
│   │   │   ├── middlewares/
│   │   │   ├── routers/
│   │   │   └── db/
│   │   │       └── initMySQLConnection.js
│   │   └── Dockerfile
│   │
│   └── frontend/                React + Vite
│       ├── src/
│       │   ├── api/
│       │   ├── components/
│       │   ├── pages/
│       │   └── redux/
│       └── Dockerfile
│
├── db_json/foodies/             Оригінальні MongoDB-колекції (референс)
├── docker-compose.yml
├── .env.example
├── start.sh                     Скрипт запуску (Linux/Mac)
├── start.bat                    Скрипт запуску (Windows)
└── CLAUDE.md
```

### MySQL схема

```
users ──────────┬──── sessions
                │
                ├──── recipes ────── recipe_ingredients ──── ingredients
                │
                └──── user_favorites (junction)
                           │
                        recipes

categories   (довідник, рядок у recipes.category)
```

---

## Часті запитання

**Перший запуск дуже довгий — це нормально?**
Так. Docker завантажує образи Node.js та MySQL (~500MB), встановлює npm-залежності та завантажує 285 рецептів у базу. Наступні запуски (`docker compose up`) стартують за 10–15 секунд.

**Backend не стартує і пише "MySQL connection failed"?**
MySQL потребує до 30 секунд на ініціалізацію при першому запуску. Backend автоматично чекає через healthcheck — зазвичай це вирішується само. Якщо проблема залишається:
```bash
docker compose logs mysql
```

**Як підключитись до MySQL напряму?**
```bash
docker compose exec mysql mysql -u headliner -pheadliner_pass headliner_db
```

**Як переглянути логи окремого сервісу?**
```bash
docker compose logs backend
docker compose logs frontend
docker compose logs mysql
```

**Як оновити seed-дані після зміни JSON-файлів?**
```bash
node apps/backend/db/json-to-seed.mjs   # генерує новий seed.sql
docker compose down -v                   # скидає volume
docker compose up --build                # запускає з новими даними
```
Remake By Dmitrutsiy

## Покрытие автоматизированными тестами

Автотесты написаны на Playwright и находятся в `qa-automation/tests`. Список операций сверен с [OpenAPI](apps/backend/docs/openapi.yaml). 

### Приоритеты

- **P0 — критические потоки и доступ:** 
- **P1 — основное чтение и поддерживающие сценарии:** 
- **P2 — незакрытые или дополнительные проверки:** 

### Операции Swagger и покрытие API

| Приоритет | Операция | Текущее покрытие |
|---|---|---|
| P0 | `POST /auth/register` | API: успешная регистрация, повторный email (`409`), некорректное тело (`400`). UI: успешная регистрация и ошибка пустого имени. |
| P0 | `POST /auth/login` | API: успешный вход в сценарии выхода; неверный пароль (`401`). |
| P0 | `POST /auth/logout` | API: проверяется ответ `204`. Отзыв или повторное использование токена отдельно не проверяются. |
| P0 | `GET /users/current` | API: успешный запрос с токеном и отказ без токена (`401`). |
| P1 | `GET /categories` | API: успешное получение списка. Дополнительно проверяются неизвестный путь и неподдерживаемый `POST` (`404`). |
| P1 | `GET /ingredients` | API: успешное получение списка. Дополнительно проверяются неизвестный путь и неподдерживаемый `POST` (`404`). |
| P1 | `GET /recipes` | API: `200` и непустой список. Параметры фильтрации и пагинации API отдельно не проверяются. |
| P0 | `POST /recipes` | API: создание с авторизацией (`201`), отказ без токена (`401`). UI: отправка формы с изображением и проверка успешного перехода; отдельный DB-тест сверяет категорию созданного рецепта. |
| P1 | `GET /recipes/{recipeId}` | API: получение созданного рецепта (`200`). |
| P1 | `GET /recipes/own` | Вызывается при открытии страницы собственных рецептов в UI; статус и содержимое ответа отдельно не проверяются. |
| P1 | `GET /recipes/favorites` | Косвенно проверяется в UI: сохранённый рецепт отображается, в том числе после выхода и повторного входа. Прямого API-теста нет. |
| P0 | `POST /recipes/favorites/{recipeId}` | API: добавление (`200`) и попытка добавить несуществующий рецепт (ожидается `404`; тест ранее получил `500`). Добавление также участвует в UI-сценарии. |
| P0 | `DELETE /recipes/favorites/{recipeId}` | API: удаление (`204`) и запрос без токена (`401`). |
| P2 | `DELETE /recipes/{recipeId}` | Не покрыто: нет отдельной проверки удаления своего рецепта и отказа при попытке удалить чужой. |

### Покрытие пользовательского интерфейса

- **Регистрация:** успешное создание аккаунта и валидация пустого имени — [register.spec.ts](qa-automation/tests/register.spec.ts).
- **Создание рецепта:** заполнение формы, загрузка фото, успешное сохранение; отдельный DB-тест проверяет сохранённую категорию — [add-recipe-suite.spec.ts](qa-automation/tests/add-recipe-suite.spec.ts), [recipe-db-check.spec.ts](qa-automation/tests/recipe-db-check.spec.ts).
- **Избранное:** сохранение рецепта, отображение в профиле и сохранение после выхода и повторного входа — [ui-saved-recipe.spec.ts](qa-automation/tests/ui-saved-recipe.spec.ts).
- **Пагинация:** проверяется отображение 12 карточек и двух страниц для 13 элементов. Ответ API подменён, поэтому реальная серверная пагинация этим тестом не проверяется — [recipes-pagination.spec.ts](qa-automation/tests/recipes-pagination.spec.ts).
- **Язык браузера:** `uk-UA`, `en-US` и `pl-PL` проверяются в отдельных Chromium-проектах; для Firefox и WebKit этот тест не запускается — [locale.spec.ts](qa-automation/tests/locale.spec.ts).

### Исключения и ограничения

- Удаление рецепта (`DELETE /recipes/{recipeId}`), проверка владения рецептом и связанные ответы `403`/`404` пока не автоматизированы.
- Для `GET /recipes` проверяется базовая выдача, но не фильтр по ингредиенту и не граничные значения `page`/`perPage`. UI-тест пагинации использует mock и не заменяет API-тест.
- `GET /recipes/own` и `GET /recipes/favorites` затрагиваются через UI, но не имеют самостоятельных API-проверок полного ответа, ошибок авторизации и пагинации.
- Проверки API в основном утверждают HTTP-статусы и отдельные поля, а не полное соответствие каждого ответа схеме OpenAPI.
- Отрицательная проверка добавления несуществующего рецепта уже есть, но выявляет расхождение: ожидается `404`, фактически API возвращал `500`.