# Тесты Hugging Face (Playwright)

Автотесты для сайта https://huggingface.co

Что проверяется:
- наличие текстов и ссылок на главной странице
- фильтр по задачам и поиск моделей
- переход на страницу Datasets
- поиск несуществующей модели
- переход на несуществующую страницу (404)

Запуск:
```bash
npm install
npx playwright install chromium
npm test
```

Результат прогона:

![Результаты тестов](screenshots/screenshot-tests.png)
