# Как работать с проектом

## Модель веток

Проект использует упрощённый GitFlow:

| Ветка | Назначение | Правило |
|---|---|---|
| `main` | стабильные релизы | только через merge из `develop` или `hotfix/*`; каждый релиз помечается тегом `vX.Y.Z` |
| `develop` | интеграция изменений | сюда вливаются `feature/*`, `fix/*`, `docs/*` |
| `feature/<кратко>` | новая функциональность | ответвляется от `develop` |
| `fix/<кратко>` | исправление ошибки | ответвляется от `develop` |
| `docs/<кратко>` | документация | ответвляется от `develop` |
| `hotfix/<кратко>` | срочное исправление релиза | ответвляется от `main`, вливается в `main` и `develop` |

Пример:

```bash
git switch develop
git pull
git switch -c feature/hint-ladder
# ... изменения ...
git commit -m "feat(hints): add fourth hint level with ready solution"
git switch develop
git merge --no-ff feature/hint-ladder
git branch -d feature/hint-ladder
```

## Коммиты

Используется [Conventional Commits](https://www.conventionalcommits.org/ru/):

```text
<тип>(<область>): <краткое описание>
```

Типы: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

Примеры:

- `feat(terminal): show real-world consequence for dangerous commands`
- `fix(storage): keep progress notice when localStorage is unavailable`
- `docs(readme): add demo walkthrough`

## Правила разработки

- Только HTML, CSS и современный JavaScript; без фреймворков, npm-зависимостей, сборщиков и CDN.
- Состояние сессии — в `localStorage`; демо-режим не должен попадать в реальную сессию ученика.
- Опасные действия либо обратимы (откат к снимку), либо требуют подтверждения.
- Тексты интерфейса — на русском, без обвинений и «FAILED»-риторики.
- Статус передаётся иконкой и текстом, а не только цветом.
- Никаких сетевых запросов к внешним API.

## Чек-лист перед pull request

- [ ] проверено на ширине 390, 768, 1024 и 1440 px;
- [ ] все действия доступны с клавиатуры, видимый фокус сохранён;
- [ ] `prefers-reduced-motion` не ломает интерфейс;
- [ ] опасная команда показывает последствие и откатывается;
- [ ] прогресс сохраняется после перезагрузки страницы;
- [ ] в консоли нет ошибок;
- [ ] README и CHANGELOG обновлены при необходимости.
