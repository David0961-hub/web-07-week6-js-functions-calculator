# README — JS Functions: mini calculator

Калькулятор на ES-модулях. `js/operations.js` хранит объект `ops` с функциями
операций (`+`, `-`, `*`, `/`, `%`, `^`) и возвращает результат в виде
`{ ok, value, error }`, поэтому деление на ноль не роняет программу, а
показывает понятное сообщение. `js/utils.js` содержит вспомогательные функции:
`sum` и `average` собраны через rest (`...nums`), `averageOf` разворачивает
массив через spread, а `formatEntry` и сводка по истории собраны на
template literals. `js/main.js` только связывает DOM с этими функциями:
хранит историю, перерисовывает её через `map`/`filter`/`slice` без изменения
исходного массива и очищает всё одной кнопкой.

## Как запустить

ES-модули не работают при открытии файла напрямую (`file://`), браузер
блокирует запросы к другим скриптам. Нужен локальный сервер:

```bash
cd 07-week6-js-functions-calculator
python3 -m http.server 8000
```

открыть `http://localhost:8000`. Вместо этого подойдёт и расширение Live
Server в VS Code.

## Репозиторий и GitHub Pages

- Репозиторий: https://github.com/David0961-hub/web-07-week6-js-functions-calculator
- Сайт: https://david0961-hub.github.io/web-07-week6-js-functions-calculator/

Статус проверен 18.12.2026 через `gh api repos/David0961-hub/web-07-week6-js-functions-calculator/pages`:
`status: built`, источник `main` / `/ (root)`. По HTTP: корень — `200`,
`css/styles.css`, `js/main.js`, `js/operations.js`, `js/utils.js` — все `200`,
модули отдаются с `content-type: application/javascript`. На Pages модули
запускаются как положено, потому что страница открывается по `https://`.

## Структура

```
index.html            <!-- подключает <script type="module" src="./js/main.js"> -->
css/styles.css
js/operations.js      <!-- операции, именованные экспорты + export default -->
js/utils.js           <!-- rest, spread, шаблонные строки -->
js/main.js            <!-- DOM, история, ошибки, очистка -->
```

Все импорты записаны с `./` и расширением `.js`, внешних зависимостей нет.

## Данные студента в файлах

- В футере `index.html`: подставлено `Yuhta, group CS-1-26`.
