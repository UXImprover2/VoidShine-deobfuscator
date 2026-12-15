# Разбор `enihsdiov.test.js` → `voidshine`

Исходник: `~/Downloads/enihsdiov.test.js` — 1 968 754 байт, **одна строка**.

> `enihsdiov` = `voidshine` наоборот. В коде — маркер `.nu11-p0inter.`,
> C2 `https://vshine.nu11-p0inter.ru`, кастомные заголовки и сообщения
> `voidshine …`. Это браузерный перехватчик `XMLHttpRequest` (web skimmer),
> который снимает тела запросов/ответов и отправляет их на C2.

## Запуск единого деобфускатора

```bash
cd ~/Downloads/enihsdiov.deob
node deobfuscate.js
# или явно:
node deobfuscate.js -i ~/Downloads/enihsdiov.test.js -o 7.final.js
```

По умолчанию скрипт ищет вход `enihsdiov.test.js` в `../`, рядом со скриптом
или в текущей папке, а результат пишет в `7.final.js` (оба пути можно задать
позиционными аргументами или `-i`/`-o`). Дополнительно есть `--workdir <dir>`
и `--keep-temp` для сохранения промежуточных файлов.

За один запуск (~18 с) скрипт автоматически проходит всю цепочку:

1. изолированная `vm`-песочница без сети → перехват `eval`/`Function` внешнего
   loader → payload (`Function("JCCZBH", …)`);
2. обёртка payload в `(function (JCCZBH) { … });` и запуск
   `synchrony --rename`;
3. AST-этап 6: инлайн const-пула, LZString-таблицы (1840 кусков), base91-
   аксессоров (3494 статических строки), замена no-op `funcConsonantRose`
   на sequence-выражения, склейка строк, сворачивание `globalByName` по
   switch-таблице, DCE недостижимых функций и смысловые переименования;
4. AST-этап 7: 361 строковый ключ-прокси → реальные имена, переименование
   390 определений и 676 обращений, 2319 переходов `obj["ident"]` →
   `obj.ident`, раскрытие computed-ключей объектных литералов;
5. prettier (`--parser babel --print-width 120 --tab-width 2`) и запись
   итогового файла.

Проверено: результат побайтно совпадает с `7.final.js`, `node --check`
проходит, а прогон в `vm`-песочнице без сети завершается без ошибок.

Зависимости (`@babel/parser`, `@babel/traverse`, `@babel/generator`,
`@babel/types`, `lz-string`, `deobfuscator`/`synchrony`, `prettier`) ищутся
в `node_modules` рядом со скриптом, в текущей папке, в
`/tmp/opencode/deob/node_modules` или в `$DEOB_NODE_MODULES`. Если их нет:

```bash
npm i @babel/parser @babel/traverse @babel/generator @babel/types \
      lz-string deobfuscator prettier
```

## Файлы

| # | Файл | Что это |
|---|------|---------|
| — | **`deobfuscate.js`** | **единый скрипт**: исходник → `7.final.js` за один запуск (вся цепочка слоёв + prettier) |
| 0 | `~/Downloads/enihsdiov.test.js` | исходник, одна строка |
| 1 | `1.beautified.js` | prettier-разбор исходника (136 200 строк) |
| 2 | `2.webcrack.js` | webcrack beautify+unminify (строки не распаковал) |
| 3 | `3.unpacked.js` | распакованный пейлоад (`eval(atob → TextDecoder → Function("JCCZBH", …))`), 476 122 байт |
| 4 | `4.unpacked.pretty.js` | тот же пейлоад через prettier (20 650 строк) |
| 5 | `5.lz_table.txt` | LZString-слой: 1840 base91-кусков из `.decompressFromUTF16` |
| 6 | `6.deobfuscated.js` | этап 6: статически восстановленный код (14 679 строк / ~565 КБ), но ещё со строковыми ключами-прокладками |
| 7 | **`7.final.js`** | **финальный читаемый результат** — 14 701 строка / ~559 КБ; ключи развёрнуты, точечная нотация |
| — | **`KEYMAP.md`** | таблица «старый строковый ключ → новое имя → что за ним стоит» (361 ключ) |

## Слои и как разобрано

1. **Первый слой (исходник).** Строки закодированы base91 по 24 алфавитам.
   Для каждого индекса валидный UTF-8 даёт ровно один алфавит — так снят
   строковый массив.
2. **Второй слой (пейлоад).** Код исполняется через
   `eval(new TextDecoder().decode(Uint8Array.from(atob(<base64>), …)))`.
   В изолированной `vm`-песочнице (без сети) перехвачены `eval`/`Function`,
   получен аргумент `Function("JCCZBH", …)` → `3.unpacked.js`.
3. **Третий слой (LZString).** Внутри — `LZString.decompressFromUTF16`
   от строки, спрятанной за base91-декодером. Результат — таблица из
   1840 кусков, разделитель `|` (`5.lz_table.txt`).
4. **Четвёртый слой (пул строк + аксессоры).** В пейлоаде:
   - `rQQhqJo` / `varHeardPurpose` — const-пул на 2024 значения;
   - `YwvRqs` / `stringTable` — массив на 2058 строк (237 литералов +
     1821 `lzChunk(...)`);
   - **72** декодера base91 (по одному 91-символьному алфавиту на семейство);
   - **56** функций-аксессоров вида
     `cache[i] ??= decoder(stringTable[i])` с мемоизацией;
   - **2820** вызовов главного аксессора.
5. **Сборка этапа 6** (внутри `deobfuscate.js`):
   - 3494 статических вызова аксессоров заменены на строковые литералы
     (для каждого семейства восстановлен свой алфавит);
   - 1916 вызовов `lzChunk(i)` заменены на элементы LZ-таблицы;
   - 8047 обращений к const-пулу заинлайнены (`varHeardPurpose[0]` → `0`,
     `varHeardPurpose[3]` → `"length"`, …);
   - 253 вызова `globalByName(<key>)` свёрнуты через switch-таблицу
     (`globalRef["TypeEr"+"ror"]` → `globalRef["TypeError"]`);
   - 564 вызова `funcConsonantRose(...)` (no-op для секвенирования)
     заменены на sequence-выражения;
   - склеены соседние строковые литералы (`"constr"+"uctor"` → `"constructor"`);
   - удалены **75** недостижимых функций (мёртвые семейства декодеров);
   - расставлены осмысленные имена и прогнан prettier.

6. **Снятие ключей-прокладок → `7.final.js`** (этап 7 внутри `deobfuscate.js`):
   - В пейлоаде остались объекты-scope с методами вида
     `get ["nMIyqM"]() { return varLunchSmaller; }` и
     `["yJS0Qd"](...a) { return funcFilmScore(...a); }`. Обфускатор разложил
     реальные имена хостовых переменных/функций в строковые ключи свойств.
   - Собраны все **361** строковых ключа `ObjectMethod` (`get` — 104,
     `get+set` — 29, `method` — 228); для каждого определена цель-прокси
     (а для цепочек `obj["KEY"]` → `obj2["KEY2"]` — конечная функция/переменная,
     всего **172** уникальные цели).
   - Ключи переименованы в реальные имена целей: `get ["nMIyqM"]() {...}` →
     `get varLunchSmaller() {...}`, `argLuckyTook["nMIyqM"]` →
     `argLuckyTook.varLunchSmaller`. При совпадении имён у разных ключей
     используется суффикс `__СТАРЫЙ_КЛЮЧ` (`funcFilmScore__yJS0Qd`).
   - Переименованы **390** определений методов и **676** обращений по ключам.
     **2319** обращений вида `obj["ident"]` переведены в `obj.ident`.
   - Полная таблица соответствий — в **`KEYMAP.md`** (и в
     `/tmp/opencode/deob/keymap.json`).
   - Песочница `run_sandbox.js` (vm, без сети) на `7.final.js` отрабатывает
     без ошибок, как и на этапе 6.

Осталось неразвёрнутым (осознанно): 10 вызовов аксессоров с динамическим
индексом (`varHeardPurpose[expr]`), «роутер» `funcFamiliarStopped(key, …)`
(мини-VM/диспетчер: строковые ключи вида `"7amSXZ"`, `"sxMupj"` — это ID
байткод-программ, а не имена хостовых переменных) и строки для динамических
индексов в `stringTable`/base91. Они работают в рантайме и не мешают читать логику.

## Что делает код

- Ставит хук на `XMLHttpRequest`: подменяет конструктор и методы
  `open`/`send`/`setRequestHeader`, сохраняет method/url/headers/body,
  перехватывает `responseText`/`response` (arraybuffer / text / latin1).
  Публичный API: `interceptXHR`, `restoreXHR`, `isXHRIntercepting`,
  `interceptXHRResponses`.
- Раз в **15 с** (`setInterval(funcAgoSound, 15000)`) и раз в **30 с**
  (`setInterval(funcIllNails, 30000)`) делает beacon-запросы.
- C2 и протокол:
  - `https://vshine.nu11-p0inter.ru`;
  - HTTP-метод `MAKEVOIDSHINE`, `Content-Type: voidshine/ray`;
  - заголовки `X-Voidshine-Iteration`, `X-Cosmogenesis`;
  - `/ping` (проверка связи), `/` + случайный путь из 15 символов,
    `/log/failed` (отчёт об ошибке);
  - тело шифруется (в коде — таблица AES S-box `99,124,119,123,…` и
    собственные раунды/`base91`/UTF-16-обёртки).
- Диагностические строки: `voidshine faded`, `voidshine radiation corrupted`,
  `voidshine radiation fully corrupted`, `voidshine time-based information
  loss (maximum=…)`, `voidshine quark structure destructed`.

## Как читать `7.final.js`

- `globalRef` — `window`/`globalThis`; `globalRef.fetch`, `globalRef.XMLHttpRequest` и т.п.
- `globalByName(key)` — достаёт глобал по обфусцированному ключу.
- `stringTable` / `stringCache` / `lzChunk(i)` — оставшийся строковый пул.
- `decodeUtf8(bytes)` — байты → UTF-8.
- `funcFamiliarStopped(key, …)` — внутренний диспетчер/VM по строковым ключам
  (ID байткод-программ).
- Getter-объекты и прокси-методы теперь названы по целевому имени:
  `get varFurPost()`, `varAfternoonStill.funcClothingSatisfied(...)` и т.д.
  Если у цели несколько ключей-прокси, у имени суффикс `__СТАРЫЙ_КЛЮЧ`
  (см. `KEYMAP.md`).
- Обращения к свойствам — в точечной нотации (`obj["fetch"]` → `obj.fetch`);
  в квадратных скобках остались только невалидные идентификаторы вроде
  `["Content-Type"]` и динамические ключи.
- В начале файла — шапка с этими обозначениями.

Файл статически восстановлен и **не предназначен для запуска в браузере**
(он сразу начнёт общаться с C2). Для анализа используйте песочницу без сети.
