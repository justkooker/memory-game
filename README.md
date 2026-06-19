# Memory Game

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

**Repository:** [github.com/justkooker/memory-game](https://github.com/justkooker/memory-game)  
**Live demo:** [memory-game-mocha-sigma.vercel.app](https://memory-game-mocha-sigma.vercel.app/)

**Language / Мова / Язык:** [English](#english) · [Українська](#ukrainian) · [Русский](#russian)

---

<a id="english"></a>

## English

> A space-themed memory card game — full SPA with auth, cloud save, and i18n. Built as a portfolio project.

### About

Classic «find the pair» mechanics wrapped in a real web app: sign up, profile, personal records, auto-save mid-game, themes and difficulty levels. Content lives in Firebase + Cloudinary, not hardcoded in the repo.

### Features

- **Gameplay** — grid from 4×4, 3D card flip, timer, moves & mistakes counter
- **Themes & difficulty** — config from Firestore, images via Cloudinary (`q_auto, f_auto`)
- **Auth** — Firebase (email/password), protected routes
- **Auto-save** — leave mid-game via Home button → continue later from main menu
- **Records** — personal top-10, sort by time / moves / mistakes
- **Profile** — name, avatar upload, UI in EN / UK / RU
- **Polish** — video background, canvas starfield preloader, confetti on win, page transitions

### How to explore

| Audience | Action |
|---|---|
| **Recruiter** | Open **[live demo](https://memory-game-mocha-sigma.vercel.app/)** — no setup needed |
| **Developer** | Clone repo, read the code |
| **Local run** | Your own `.env` **+** Firestore data **+** Cloudinary images (see below) |

> **Author's Firebase/Cloudinary keys are not shared.** To run locally, create your own project and follow [Self-hosting guide](#self-hosting).

### Stack

React 19 · TypeScript · Vite · Zustand (slices) · React Router 7 · Firebase Auth & Firestore · Cloudinary · i18next · Tailwind + SCSS

### Local setup

```bash
git clone https://github.com/justkooker/memory-game.git
cd memory-game && npm install
cp .env.example .env   # Windows: copy .env.example .env
# Fill .env from Firebase Console & Cloudinary Dashboard
npm run dev
```

`.env.example` has variable **names only** — no secrets in git. Full backend setup: [Self-hosting guide](#self-hosting).

### Roadmap

- [x] Live demo on Vercel
- [ ] UI/UX redesign
- [ ] Global leaderboard (cross-user records)
- [ ] New card themes
- [ ] Bug hunting & fixes

### Author

**Ivan** · [@justkooker](https://github.com/justkooker) — frontend developer (React / TypeScript).  
Open to opportunities — reach out via GitHub *(add LinkedIn / Telegram / email)*.

[↑ Back to top](#memory-game)

---

<a id="ukrainian"></a>

## Українська

> Космічна гра «Знайди пару» — повноцінне SPA з авторизацією, хмарним збереженням і локалізацією. Портфоліо-проєкт.

### Про проєкт

Знайома механіка меморі, але навколо неї — справжній веб-застосунок: реєстрація, профіль, особисті рекорди, автозбереження партії, теми та рівні складності. Контент у Firebase + Cloudinary, а не в коді репозиторію.

### Можливості

- **Гра** — сітка від 4×4, 3D-переворот карток, таймер, лічильник ходів і помилок
- **Теми та складність** — конфіг з Firestore, зображення через Cloudinary
- **Авторизація** — Firebase (email/password), захищені маршрути
- **Автозбереження** — вийшов з гри через «Додому» → продовжити з головного меню
- **Рекорди** — особистий топ-10, сортування за часом / ходами / помилками
- **Профіль** — ім'я, аватар, інтерфейс EN / UK / RU
- **Атмосфера** — відеофон, canvas-прелоадер, конфеті при перемозі, плавні переходи

### Як переглянути

| Хто | Що робити |
|---|---|
| **Рекрутер** | Відкрити **[live demo](https://memory-game-mocha-sigma.vercel.app/)** — нічого налаштовувати не потрібно |
| **Розробник** | Клонувати репо, читати код |
| **Локальний запуск** | Свій `.env` **+** дані в Firestore **+** картинки в Cloudinary |

> **Мої ключі не надаються.** Для локального запуску — свій Firebase/Cloudinary, інструкція: [Self-hosting guide](#self-hosting).

### Стек

React 19 · TypeScript · Vite · Zustand · React Router 7 · Firebase · Cloudinary · i18next · Tailwind + SCSS

### Локальний запуск

```bash
git clone https://github.com/justkooker/memory-game.git
cd memory-game && npm install
cp .env.example .env   # Windows: copy .env.example .env
# Заповнити .env з Firebase Console та Cloudinary
npm run dev
```

`.env.example` — лише **назви** змінних. Повна інструкція: [Self-hosting guide](#self-hosting).

### Плани

- [x] Live demo на Vercel
- [ ] Редизайн UI/UX
- [ ] Загальний рейтинг між користувачами
- [ ] Нові теми карток
- [ ] Пошук і виправлення багів

### Автор

**Ivan** · [@justkooker](https://github.com/justkooker) — frontend-розробник (React / TypeScript).  
Відкритий до пропозицій — пишіть через GitHub *(додайте LinkedIn / Telegram / email)*.

[↑ Нагору](#memory-game)

---

<a id="russian"></a>

## Русский

> Космическая игра «Найди пару» — полноценное SPA с авторизацией, облачным сохранением и локализацией. Портфолио-проект.

### О проекте

Классическая механика мемори в обёртке веб-приложения: регистрация, профиль, личные рекорды, автосохранение, темы и сложность. Контент в Firebase + Cloudinary, не в коде репозитория.

### Возможности

- **Игра** — сетка от 4×4, 3D-переворот карточек, таймер, ходы и ошибки
- **Темы и сложность** — конфиг из Firestore, картинки через Cloudinary
- **Авторизация** — Firebase, защищённые маршруты
- **Автосохранение** — выход через «Домой» → «Продолжить» на главной
- **Рекорды** — личный топ-10, сортировка по времени / ходам / ошибкам
- **Профиль** — имя, аватар, интерфейс EN / UK / RU
- **Атмосфера** — видеофон, canvas-прелоадер, конфетти, плавные переходы

### Как посмотреть

| Кто | Действие |
|---|---|
| **Рекрутер** | **[Live demo](https://memory-game-mocha-sigma.vercel.app/)** — без настройки |
| **Разработчик** | Клонировать репо, читать код |
| **Локально** | Свой `.env` + Firestore + Cloudinary — см. [Self-hosting](#self-hosting) |

> **Мои ключи не передаются.** Для локального запуска нужен свой Firebase и Cloudinary.

### Локальный запуск

```bash
git clone https://github.com/justkooker/memory-game.git
cd memory-game && npm install
cp .env.example .env
npm run dev
```

Полная инструкция по Firestore и Cloudinary: [Self-hosting guide](#self-hosting).

### Планы

- [x] Live demo на Vercel
- [ ] Редизайн UI/UX
- [ ] Общий рейтинг между пользователями
- [ ] Новые темы карточек
- [ ] Поиск и исправление багов

### Автор

**Ivan** · [@justkooker](https://github.com/justkooker) — frontend-разработчик (React / TypeScript).

[↑ Наверх](#memory-game)

---

## Technical reference *(shared)*

Architecture, data schema and self-hosting — language-independent.

<a id="self-hosting"></a>

### Self-hosting guide

**We do not share production keys.** The [live demo](https://memory-game-mocha-sigma.vercel.app/) runs on the author's Firebase/Cloudinary. If you clone the repo, you need **your own** accounts and data.

| Step | What to do |
|---|---|
| 1 | Clone repo, `npm install`, copy `.env.example` → `.env` |
| 2 | Create Firebase project (Auth + Firestore), paste config into `.env` |
| 3 | Create Cloudinary account, paste `VITE_CLOUDINARY_CLOUD_NAME` into `.env` |
| 4 | Upload card images to Cloudinary (see below) |
| 5 | Create Firestore documents (see below) |
| 6 | Enable Email/Password in Firebase Auth |
| 7 | `npm run dev` |

---

### Firestore schema

#### Collection `gameSettings` → document `config`

Game menu: available themes and grid sizes. Document ID must be exactly `config`.

```json
{
  "themes": [
    { "id": "space", "name": "Space" }
  ],
  "difficulties": [
    { "label": "4×4", "level": 1, "grid": { "row": 4, "column": 4 } },
    { "label": "4×5", "level": 2, "grid": { "row": 4, "column": 5 } },
    { "label": "6×6", "level": 3, "grid": { "row": 6, "column": 6 } }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `themes[].id` | string | Theme ID — must match `characters/{themeId}` document ID |
| `themes[].name` | string | Display name in settings popup |
| `difficulties[].label` | string | Button label (e.g. `4×4`) |
| `difficulties[].level` | number | Internal level ID |
| `difficulties[].grid.row` | number | Grid rows |
| `difficulties[].grid.column` | number | Grid columns |

> Max grid needs enough characters: **pairs = (row × column) / 2**. For 6×6 you need **18** unique images in `characters`.

---

#### Collection `characters` → document `{themeId}`

Document ID = theme `id` from config (e.g. `space`).

```json
{
  "cardBackImageId": "memory/card-back",
  "characters": [
    { "id": "1", "name": "Astro",   "imageId": "memory/astro-1", "themeId": "space" },
    { "id": "2", "name": "Rocket",  "imageId": "memory/astro-2", "themeId": "space" },
    { "id": "3", "name": "Planet",  "imageId": "memory/astro-3", "themeId": "space" },
    { "id": "4", "name": "Comet",   "imageId": "memory/astro-4", "themeId": "space" },
    { "id": "5", "name": "Saturn",  "imageId": "memory/astro-5", "themeId": "space" },
    { "id": "6", "name": "Alien",   "imageId": "memory/astro-6", "themeId": "space" },
    { "id": "7", "name": "UFO",     "imageId": "memory/astro-7", "themeId": "space" },
    { "id": "8", "name": "Star",    "imageId": "memory/astro-8", "themeId": "space" }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `cardBackImageId` | string | Cloudinary **public ID** of card back image |
| `characters[].imageId` | string | Cloudinary **public ID** of card face |
| `characters[].themeId` | string | Same as document ID |

App builds image URL as:
`https://res.cloudinary.com/{cloud_name}/image/upload/q_auto,f_auto,w_300,h_300,c_fill/{imageId}`

---

#### Collection `users` → document `{uid}`

**Created automatically** when a user registers and plays. Manual setup not required.

```json
{
  "userName": "Player",
  "avatarUrl": "https://res.cloudinary.com/.../avatar.jpg",
  "records": [
    {
      "steps": 24,
      "mistakes": 3,
      "time": 87,
      "pairsQuantity": 8,
      "createdAt": "2025-06-18T12:00:00.000Z"
    }
  ],
  "incompleteGame": null
}
```

| Field | Description |
|---|---|
| `records` | Top-10 best results sorted by `time` (written by app) |
| `incompleteGame` | Saved mid-game state or `null` |

---

### Cloudinary setup

#### 1. Card images

Upload square images (300×300+ recommended) to Media Library.

**Important:** `public ID` in Cloudinary must match `imageId` / `cardBackImageId` in Firestore.

Example: upload file → set Public ID to `memory/astro-1` → use `"imageId": "memory/astro-1"` in Firestore.

Minimum for one theme:
- 1 card back (`cardBackImageId`)
- 8+ character images (for 4×4 grid; more for larger grids)

#### 2. Avatar upload preset

Hardcoded in `UserAvatarPopup.tsx`: preset name `memory_game_user_avatar`.

In Cloudinary Dashboard → Settings → Upload → Add upload preset:

| Setting | Value |
|---|---|
| Preset name | `memory_game_user_avatar` |
| Signing mode | **Unsigned** |
| Folder | optional, e.g. `avatars/` |

Without this preset, avatar upload in Settings will fail.

#### 3. `.env`

Only `VITE_CLOUDINARY_CLOUD_NAME` is needed — your cloud name from Dashboard → Account Details.

---

### Firebase setup checklist

- [ ] **Authentication** → Sign-in method → Email/Password enabled
- [ ] **Firestore Database** → created (production or test mode for dev)
- [ ] Documents `gameSettings/config` and `characters/{themeId}` created manually
- [ ] **Security Rules** — at minimum restrict writes to authenticated users:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /gameSettings/{doc} {
      allow read: if true;
      allow write: if false;
    }
    match /characters/{doc} {
      allow read: if true;
      allow write: if false;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

> Adjust rules for your needs. Above: game config is read-only for everyone, user data only for owner.

---

### Architecture

```mermaid
flowchart TB
    subgraph client [React SPA]
        Pages[Pages]
        Zustand[Zustand Store]
        AuthCtx[AuthContext]
    end
    subgraph services [Services]
        FirebaseAuth[Firebase Auth]
        Firestore[(Firestore)]
        Cloudinary[Cloudinary CDN]
    end
    Pages --> Zustand
    Pages --> AuthCtx
    AuthCtx --> FirebaseAuth
    Zustand --> Firestore
    Pages --> Cloudinary
```

**Zustand slices:** `gameSlice` · `userSlice` · `uiSlice` · `pageTransitionSlice` · `appSlice`

### Project structure

```
src/
├── api/           # Firestore requests
├── components/    # Game, popups, UI
├── context/       # AuthContext
├── hooks/         # useBackground, usePageTransition, useSaveToCloudinary
├── locales/       # en.json, uk.json, ru.json
├── pages/         # Main, Game, Records, Settings, Auth
├── store/slices/  # Zustand
└── utils/         # Firebase, Cloudinary, shuffle
```

### Code highlights

1. Auto-save on unmount — `Game.tsx` → Firestore
2. Full game restore — `userSlice`
3. Pre-React loader — canvas animation in `index.html`
4. Conditional GamePage — saved game / settings / play
5. Typed API — `userApi.ts`, `gameApi.ts`, `types/`

### Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm run preview  # preview build
npm run lint     # ESLint
```

### License

MIT
