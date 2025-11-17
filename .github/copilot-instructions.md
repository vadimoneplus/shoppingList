# Copilot / AI agent instructions for this repo

Краткие, практические указания для AI-агентов, работающих в этом проекте.

- **Проект:** React + TypeScript + Vite (простая PWA-страница с `public/manifest/manifest.json`).
- **Точка входа:** `src/main.tsx` → `src/App.tsx`.
- **Сборка / запуск:** используйте скрипты из `package.json`:
  - `npm run dev` — локальная разработка (vite, HMR)
  - `npm run build` — запускает `tsc -b` затем `vite build` (важно: TypeScript проверка перед билдом)
  - `npm run preview` — превью собранного билда
  - `npm run lint` — eslint (config: `eslint.config.js`)

- **TS/импорты:** проект использует `allowImportingTsExtensions: true` в `tsconfig.*`. Импорты иногда включают расширение, например `import App from './App.tsx'` — не удаляйте расширения автоматически.
- **TS сборка:** `tsc -b` используется в `build` — не пропускайте проверку типов при подготовке релиза.

- **Ключевые директории и конвенции:**
  - Компоненты: `src/components/` — каждый компонент может иметь поддиректорию с `index.tsx` и модулем стилей (пример: `src/components/Button/`).
  - Типы: `src/types/` — общие интерфейсы/типы (например `src/types/button.ts`).
  - Хуки: `src/hooks/` — пользовательские хуки (пример: `src/hooks/useLocalSorage.tsx`). Обратите внимание: имя файла содержит опечатку `useLocalSorage` — при рефакторе проверьте все импорты.
  - Публичные файлы/манифест: `public/manifest/manifest.json` (PWA-манифест).

- **Анти-любы/анти-шаблоны:**
  - Не удаляйте вызовы `ConfigProvider`/антид-паттерны в компонентах, где они явно используются (в `Button` они задают theme token).
  - Не заменяйте ручную логику `preset` в `Button` на полностью автоматическую без проверки приоритетов — текущая реализация объединяет `preset` и явные пропы (явные пропы имеют приоритет).

- **Примеры из кода (как писать / изменять):**
  - Button: `src/components/Button/index.tsx` — использует Ant Design, пресеты и `withConfirm`. Пример использования:
    - `<Button preset="add" />`
    - `<Button preset="delete" withConfirm onClick={handleDelete} />`
  - Типы для кнопки: `src/types/button.ts` — расширяемые `CustomButtonProps`.
  - Hook локального хранилища: `src/hooks/useLocalSorage.tsx` — возвращает `[state, setState]` и синхронизирует `localStorage` в `useEffect`.

- **Что ожидать при изменениях:**
  - Любая модификация типов/tsconfig может повлиять на `tsc -b` при `npm run build` — прогоняйте локально.
  - ESLint конфиг — `eslint.config.js` (flat config). Запустите `npm run lint` перед PR.

- **PR / кодстайл:**
  - Следуйте существующей структуре: маленькие изменения в `src/components/*` с отдельными commits.
  - Для новых компонетов создавайте папку с `index.tsx` и, при необходимости, `*.module.css`.

- **Что не делать / запросы к ревьюверу:**
  - Не изменяйте `tsconfig.app.json`/`tsconfig.node.json` без явной причины; если нужная смена есть — обсудите в PR.
  - Если вы хотите переименовать `useLocalSorage` в `useLocalStorage`, сначала найдите и обновите все импорты.

Если нужно, могу доработать этот файл, добавив шаблоны PR/commit сообщений, пример локального запуска (env vars) или тестовые сценарии. Оставьте отзыв, что непонятно или чего не хватает.
