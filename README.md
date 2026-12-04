# Автотесты для Hugging Face на Playwright

Небольшой набор автотестов на JavaScript + Playwright для проверки сайта [huggingface.co](https://huggingface.co).

## Что проверяют тесты

1. **Наличие основных текстов на главной странице** — заголовок страницы, главный `h1` и пункты меню (`Models`, `Datasets`, `Spaces`).
2. **Работа с фильтрами и формой поиска** — выбор фильтра `Text Generation` на странице моделей и поиск по слову `llama` через поле `Filter by name`.
3. **Переход на другую страницу** — переход с главной страницы в раздел `Datasets` и проверка нового URL и заголовка.

## Запуск тестов

```bash
npm install
npx playwright install chromium
npm test
```

## Скриншот прохождения тестов

![Результаты тестов](screenshots/tests-passed.png)
