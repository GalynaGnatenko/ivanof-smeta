# ARCHITECTURE — «Ivanof company — Смета»

> Описывает текущее состояние проекта. Обновляй вместе с изменениями структуры, маршрутов или стека.

## 1. Технологический стек

| Инструмент       | Версия | Зачем                                                    |
| ---------------- | ------ | -------------------------------------------------------- |
| **Next.js**      | 16     | Фреймворк: маршруты (App Router), сборка                 |
| **React**        | 19     | Интерфейс из компонентов                                 |
| **TypeScript**   | 5      | Типизация данных сметы                                   |
| **Tailwind CSS** | 4      | Стили утилит-классами, цвета — через дизайн-токены       |
| **ESLint**       | 9      | Проверка кода                                            |
| `next/font`      | —      | Шрифты Inter и Playfair Display (латиница + кириллица)   |

Дополнительных библиотек нет. В `next.config.ts` включён `cacheComponents`, поэтому
экраны, которые читают параметры адреса (`useParams`, `usePathname`), обёрнуты в `<Suspense>`.

Команды: `npm run dev` (http://localhost:3000), `npm run build`, `npm run start`, `npm run lint`.

## 2. Структура папок

```
ivanof-smeta/
├── PROJECT_RULES.md            # Правила разработки
├── docs/PRD.md                 # Что умеет продукт
├── docs/ARCHITECTURE.md        # Этот документ
└── src/
    ├── app/                    # Маршруты: page.tsx только подключает экран
    │   ├── globals.css         # Дизайн-токены + Tailwind + стили печати
    │   ├── layout.tsx          # <html lang="ru">, шапка, контейнер max-w-2xl
    │   ├── page.tsx            # «/» → /projects
    │   ├── projects/…          # Объекты, помещения, смета
    │   └── catalog/page.tsx    # Каталог цен
    ├── components/             # UI, один компонент — один файл
    │   ├── layout/             # AppHeader, NavLinks, NavList
    │   ├── ui/                 # Button, Card, TextField, ChipGroup, Switch, PageHeader…
    │   ├── projects/           # ProjectsScreen, ProjectCard, NewProjectForm, ProjectScreen, RoomRow, NewRoomForm
    │   ├── rooms/              # RoomScreen, LineItemRow, AddItemForm
    │   ├── estimate/           # EstimateScreen, EstimateDocument
    │   └── catalog/            # CatalogScreen, CatalogRow
    └── lib/                    # Бизнес-логика, без UI
        ├── types.ts            # Project, Room, LineItem, CatalogItem, EstimateOptions
        ├── calc.ts             # Все расчёты: запас, суммы, наценка, НДС 21%
        ├── catalog.ts          # Каталог по умолчанию и названия категорий
        ├── seed.ts             # Демо-объект для первого запуска
        ├── store.ts            # Хранение в localStorage + действия (добавить/удалить…)
        ├── useAppState.ts      # React-хук подписки на хранилище
        ├── format.ts           # € 12 345, 9,7, даты
        ├── validation.ts       # Разбор чисел «8,4» / «8.4»
        ├── navigation.ts       # Пункты меню
        ├── cities.ts           # Города Черногории
        └── id.ts               # Генерация id
```

Принцип: **`app/`** собирает страницу → **`components/`** показывает → **`lib/`** считает и хранит.

## 3. Маршруты

| Адрес                                   | Экран                                                        |
| --------------------------------------- | ------------------------------------------------------------ |
| `/`                                     | Перенаправляет на `/projects`                                |
| `/projects`                             | Список объектов, создание объекта                            |
| `/projects/[id]`                        | Объект: сумма, помещения, добавление помещения, удаление     |
| `/projects/[id]/rooms/[roomId]`         | Помещение: работы и материалы, добавление из каталога        |
| `/projects/[id]/estimate`               | Смета для клиента: наценка, НДС, печать / PDF                |
| `/catalog`                              | Каталог: изменение цен, сброс к демо-данным                  |

## 4. Данные и расчёты

- Данные (объекты + каталог) хранятся в `localStorage` под ключом `ivanof-smeta:v1`.
  При первом запуске загружается демо-объект. Данные живут только на этом устройстве и в этом браузере.
- Расчёт позиции: `количество × (1 + запас%) → округление до 0,1 → × цена`.
- Смета: `себестоимость × (1 + наценка%)` = сумма без НДС; НДС 21% начисляется сверху, если включён.
- Себестоимость и прибыль видны только сотруднику и не печатаются.

## 5. Дизайн-система

Все цвета — в `src/app/globals.css`: CSS-переменные в `:root` подключены к Tailwind через `@theme inline`
(классы `bg-surface`, `text-muted`, `border-border`, `bg-accent`, `bg-paper` …).

| Токен | Назначение |
| --- | --- |
| `background`, `bar`, `surface`, `surface-hover` | Фон страницы, шапки, карточек |
| `foreground`, `muted` | Основной и второстепенный текст |
| `border`, `border-strong` | Рамки |
| `accent`, `accent-hover`, `accent-foreground`, `accent-soft` | Песочно-золотой акцент, главные кнопки |
| `danger` | Удаление и ошибки |
| `chip-active`, `chip-active-foreground` | Выбранный чип |
| `paper`, `paper-foreground`, `paper-muted`, `paper-border` | «Бумага» сметы для клиента |

Шрифты: `font-sans` (Inter) — текст, `font-display` (Playfair Display) — заголовки и суммы.
Исключение из правила токенов: `themeColor` в `layout.tsx` и цвета в `manifest.ts` — метаданные браузера и телефона требуют готовый цвет.

## 5а. Установка на телефон (PWA)

- `src/app/manifest.ts` — название, цвета, старт с `/projects`, режим без адресной строки.
- Иконки: `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (Android) и `src/app/apple-icon.png` (iPhone).
- `appleWebApp` в `layout.tsx` — запуск на iPhone как приложение.
- Офлайн-режима (service worker) нет: для работы нужен интернет при открытии.
- Данные хранятся на каждом телефоне отдельно, пока нет базы данных.

## 6. Что ещё не реализовано

- **База данных и вход по паролю** (Supabase) — сейчас данные только в браузере устройства.
- **Загрузка плана / спецификации и распознавание ИИ** (Claude API).
- **Офлайн-режим PWA** (service worker).
- **Логотип, реквизиты (PIB), нумерация смет.**
- **Редактирование** уже добавленных позиций, помещений и названия объекта (сейчас — удалить и добавить заново).
