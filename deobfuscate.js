#!/usr/bin/env node
/*
 * ============================================================================
 *  enihsdiov / "voidshine" — единый деобфускатор
 * ----------------------------------------------------------------------------
 *  Использование:
 *      node deobfuscate.js [входной.js] [выходной.js]
 *      node deobfuscate.js -i ~/Downloads/enihsdiov.test.js -o 7.final.js
 *
 *  За один запуск:
 *    1. исполняет внешний loader в изолированной vm-песочнице без сети,
 *       перехватывает eval/Function и достаёт payload;
 *    2. оборачивает payload (top-level return) и запускает synchrony --rename;
 *    3. снимает строковые слои: const-пул, LZString-таблицу, base91-аксессоры,
 *       no-op sequence-обёртки, склейки строк, switch globalByName, DCE,
 *       осмысленные переименования — получается этап 6;
 *    4. снимает строковые ключи-прокси (get/set/method) и переводит
 *       obj["ident"] в точечную нотацию — получается этап 7;
 *    5. форматирует prettier и пишет итоговый читаемый JS.
 *
 *  НЕ запускать полученный результат в реальном браузере: он ставит хук на
 *  XMLHttpRequest и ходит на C2 https://vshine.nu11-p0inter.ru.
 *
 *  Зависимости (node_modules ищутся рядом со скриптом, в cwd, в
 *  /tmp/opencode/deob/node_modules или в $DEOB_NODE_MODULES):
 *    @babel/parser @babel/traverse @babel/generator @babel/types
 *    lz-string deobfuscator(synchrony) prettier
 * ============================================================================
 */
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const vm = require('vm');
const { spawnSync } = require('child_process');
const { createRequire } = require('module');

// Заголовки вставляются генератором при сборке скрипта; оба заканчиваются \n.
const HEADER6 = "/*\n * ============================================================================\n *  enihsdiov / \"voidshine\" — deobfuscated payload\n * ----------------------------------------------------------------------------\n *  Source : ~/Downloads/enihsdiov.test.js  (1 968 754 bytes, one line)\n *  Payload: stage3 → LZString string-table → base91 string pool → this file\n *\n *  Этот файл — статически восстановленный пейлоад (браузерный JS).\n *  НЕ запускать в реальном браузере: он ставит хук на XMLHttpRequest\n *  и ходит на C2 https://vshine.nu11-p0inter.ru.\n *\n *  Условные обозначения (имена восстановлены по смыслу):\n *    globalRef          — window / globalThis-подобный объект\n *    globalByName(key)  — резолвер глобального конструктора/свойства по\n *                         обфусцированному ключу (window[\"TypeError\"] и т.п.)\n *    detectGlobalObject — поиск глобального объекта\n *    stringTable        — пул строк (часть строк всё ещё в base91; см. ниже)\n *    stringCache        — кэш раскодированных строк\n *    lzChunk(i)         — доступ к LZString-таблице (1840 кусков)\n *    decodeUtf8(bytes)  — Uint8Array/[]byte → UTF-8 строка\n *\n *  Что осталось неразвёрнутым:\n *    • 10 вызовов аксессоров с динамическим индексом (varHeardPurpose[expr])\n *      — они используют stringTable/декодеры в рантайме;\n *    • «роутер» funcFamiliarStopped(key, ...) — мини-VM/диспетчер по строковым\n *      ключам;\n *    • часть свойств внутри объекта-интерсептора задана строковыми ключами\n *      (\"DFDSeFD\", \"W_XeEre\", ...) — это имена реальных XHR-свойств,\n *      разложенные обфускатором через getter-объекты.\n * ============================================================================\n */\n";
const HEADER7 = "/*\n * ============================================================================\n *  enihsdiov / \"voidshine\" — deobfuscated payload (stage 7, final)\n * ----------------------------------------------------------------------------\n *  Source : ~/Downloads/enihsdiov.test.js  (1 968 754 bytes, one line)\n *  Chain  : stage3 → LZString string-table → base91 string pool\n *           → getter/key unpacking (см. KEYMAP.md) → this file\n *\n *  НЕ запускать в реальном браузере: файл ставит хук на XMLHttpRequest\n *  и ходит на C2 https://vshine.nu11-p0inter.ru.\n *\n *  Что сделано на этапе 7 (поверх 6.deobfuscated.js):\n *    • 361 строковый ключ ObjectMethod-прокси (get/set/method) заменён на\n *      осмысленные имена своих целей: get [\"nMIyqM\"]() { return varLunchSmaller; }\n *      → get varLunchSmaller() { return varLunchSmaller; }, а все обращения\n *      scope[\"nMIyqM\"] → scope.varLunchSmaller;\n *    • 390 определений методов и 676 обращений по строковым ключам переименованы\n *      согласованно; при коллизии имён добавлен суффикс __OLDKEY;\n *    • если ключ проксирует член другого объекта, имя вычислено по цепочке\n *      (например, nfdPWX5 → varAfternoonStill[\"yJS0Qd\"] → funcFilmScore;\n *      итоговое имя funcFilmScore__nfdPWX5);\n *    • 2319 обращений obj[\"ident\"] переведены в точечную нотацию obj.ident;\n *    • полная таблица «старый ключ → новое имя → что за ним стоит» — KEYMAP.md.\n *\n *  Условные обозначения (имена восстановлены по смыслу):\n *    globalRef          — window / globalThis-подобный объект\n *    globalByName(key)  — резолвер глобального конструктора/свойства по\n *                         обфусцированному ключу (window[\"TypeError\"] и т.п.)\n *    detectGlobalObject — поиск глобального объекта\n *    stringTable        — пул строк (часть строк всё ещё в base91; см. ниже)\n *    stringCache        — кэш раскодированных строк\n *    lzChunk(i)         — доступ к LZString-таблице (1840 кусков)\n *    decodeUtf8(bytes)  — Uint8Array/[]byte → UTF-8 строка\n *\n *  Что осталось неразвёрнутым:\n *    • 10 вызовов аксессоров с динамическим индексом (varHeardPurpose[expr])\n *      — они используют stringTable/декодеры в рантайме;\n *    • «роутер» funcFamiliarStopped(key, ...) — мини-VM/диспетчер по строковым\n *      ключам (байткод исполняется интерпретатором в его замыкании; ключи\n *      вида \"7amSXZ\", \"sxMupj\" — это ID байткод-программ, см. ниже);\n *    • строки для динамических индексов остаются в пуле stringTable/base91.\n * ============================================================================\n */\n";

function resolveDefaultInput() {
  const candidates = [
    path.resolve(__dirname, '..', 'enihsdiov.test.js'),
    path.resolve(__dirname, 'enihsdiov.test.js'),
    path.resolve(process.cwd(), 'enihsdiov.test.js'),
  ];
  return candidates.find((p) => fs.existsSync(p)) || candidates[0];
}
const DEFAULT_OUTPUT = path.resolve(__dirname, '7.final.js');

function parseArgs(argv) {
  const args = { input: null, output: null, keepTemp: false, workdir: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') {
      console.log(
        'Использование: node deobfuscate.js [входной.js] [выходной.js]\n' +
          '  -i, --input <file>    исходный обфусцированный файл (по умолчанию ищется ../enihsdiov.test.js или ./enihsdiov.test.js)\n' +
          '  -o, --output <file>   куда записать результат (по умолчанию 7.final.js)\n' +
          '  --workdir <dir>       рабочая папка для промежуточных файлов\n' +
          '  --keep-temp           не удалять временную рабочую папку'
      );
      process.exit(0);
    } else if (a === '-i' || a === '--input') {
      args.input = argv[++i];
    } else if (a === '-o' || a === '--output') {
      args.output = argv[++i];
    } else if (a === '--workdir') {
      args.workdir = argv[++i];
    } else if (a === '--keep-temp') {
      args.keepTemp = true;
    } else if (a.startsWith('-')) {
      throw new Error('Неизвестный аргумент: ' + a);
    } else if (!args.input) {
      args.input = a;
    } else if (!args.output) {
      args.output = a;
    } else {
      throw new Error('Лишний аргумент: ' + a);
    }
  }
  args.input = path.resolve(args.input || resolveDefaultInput());
  args.output = path.resolve(args.output || DEFAULT_OUTPUT);
  return args;
}

function findNodeModules() {
  const candidates = [
    process.env.DEOB_NODE_MODULES,
    path.join(__dirname, 'node_modules'),
    path.join(process.cwd(), 'node_modules'),
    '/tmp/opencode/deob/node_modules',
  ].filter(Boolean);
  const required = [
    path.join('@babel', 'parser', 'package.json'),
    path.join('@babel', 'traverse', 'package.json'),
    path.join('@babel', 'generator', 'package.json'),
    path.join('@babel', 'types', 'package.json'),
    path.join('lz-string', 'package.json'),
    path.join('deobfuscator', 'dist', 'cli.js'),
    path.join('prettier', 'bin', 'prettier.cjs'),
  ];
  for (const c of candidates) {
    const nm = path.resolve(c);
    if (required.every((r) => fs.existsSync(path.join(nm, r)))) return nm;
  }
  throw new Error(
    'Не найдены зависимости. Установите их рядом со скриптом или в /tmp/opencode/deob:\n' +
      '  npm i @babel/parser @babel/traverse @babel/generator @babel/types lz-string deobfuscator prettier\n' +
      'или укажите путь к node_modules в DEOB_NODE_MODULES.'
  );
}

function loadDeps() {
  const nm = findNodeModules();
  const req = createRequire(path.join(path.dirname(nm), 'package.json'));
  return {
    nm,
    parser: req('@babel/parser'),
    traverse: req('@babel/traverse').default,
    generate: req('@babel/generator').default,
    t: req('@babel/types'),
    LZString: req('lz-string'),
    synchronyCli: path.join(nm, 'deobfuscator', 'dist', 'cli.js'),
    prettierCli: path.join(nm, 'prettier', 'bin', 'prettier.cjs'),
  };
}

function makeTempDir() {
  const base = fs.existsSync('/tmp/opencode') ? '/tmp/opencode' : os.tmpdir();
  try {
    return fs.mkdtempSync(path.join(base, 'enihsdiov-deob-'));
  } catch (e) {
    return fs.mkdtempSync(path.join(os.tmpdir(), 'enihsdiov-deob-'));
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// Этап 0: внешний loader → payload (Function("JCCZBH", body)(...))
// ---------------------------------------------------------------------------
function makeLoaderSandbox(captured) {
  function stub() {}
  const any = new Proxy(stub, {
    get() {
      return any;
    },
    apply() {
      return any;
    },
    construct() {
      return any;
    },
  });
  class FakeXHR {
    constructor() {
      this.readyState = 0;
    }
    open() {}
    send() {}
    setRequestHeader() {}
    addEventListener() {}
    removeEventListener() {}
    abort() {}
    getAllResponseHeaders() {
      return '';
    }
    getResponseHeader() {
      return null;
    }
  }
  const unrefTimer = (h) => {
    if (h && typeof h.unref === 'function') h.unref();
    return h;
  };
  const sandbox = {
    console: { log() {}, error() {}, warn() {}, info() {}, debug() {} },
    module: { exports: {} },
    exports: {},
    require: () => any,
    process: { exit() {}, on() {}, env: {}, versions: {}, nextTick: (f) => f && f() },
    setTimeout: (f, ms, ...a) => unrefTimer(setTimeout(f, Math.min(ms || 0, 10), ...a)),
    setInterval: () => 0,
    clearTimeout,
    clearInterval() {},
    setImmediate: (f, ...a) => unrefTimer(setImmediate(f, ...a)),
    queueMicrotask: (f) => queueMicrotask(f),
    TextDecoder,
    TextEncoder,
    Uint8Array,
    Uint16Array,
    Uint32Array,
    Int8Array,
    Int16Array,
    Int32Array,
    Float32Array,
    Float64Array,
    ArrayBuffer,
    DataView,
    Math,
    JSON,
    Date,
    Object,
    Array,
    String,
    Number,
    Boolean,
    RegExp,
    Error,
    TypeError,
    RangeError,
    Promise,
    Map,
    Set,
    WeakMap,
    WeakSet,
    Symbol,
    Proxy,
    Reflect,
    Intl,
    escape,
    unescape,
    encodeURIComponent,
    decodeURIComponent,
    encodeURI,
    decodeURI,
    atob,
    btoa,
    eval: (s) => {
      captured.push({ kind: 'eval', code: String(s) });
      return undefined;
    },
    Function: function (...args) {
      captured.push({ kind: 'Function', args: args.map(String) });
      return function () {
        return undefined;
      };
    },
    XMLHttpRequest: FakeXHR,
    navigator: {
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
      languages: ['ru-RU', 'ru'],
      platform: 'Win32',
      onLine: true,
      webdriver: false,
      hardwareConcurrency: 8,
    },
    location: {
      href: 'https://example.com/',
      protocol: 'https:',
      host: 'example.com',
      hostname: 'example.com',
      pathname: '/',
      search: '',
      hash: '',
      origin: 'https://example.com',
    },
    document: {
      createElement: () => ({
        style: {},
        setAttribute() {},
        appendChild() {},
        getContext: () => any,
        remove() {},
      }),
      documentElement: { style: {} },
      body: { appendChild() {}, removeChild() {} },
      head: { appendChild() {} },
      addEventListener() {},
      removeEventListener() {},
      querySelector: () => any,
      querySelectorAll: () => [],
      cookie: '',
      referrer: '',
      hidden: false,
      visibilityState: 'visible',
    },
    screen: { width: 1920, height: 1080, availWidth: 1920, availHeight: 1080, colorDepth: 24 },
    history: { pushState() {}, replaceState() {} },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    performance: { now: () => Date.now(), timing: {} },
    fetch: () =>
      Promise.resolve({
        ok: true,
        status: 200,
        headers: { get: () => null },
        text: () => Promise.resolve(''),
        json: () => Promise.resolve({}),
        arrayBuffer: () => Promise.resolve(new ArrayBuffer(0)),
      }),
    crypto: {
      getRandomValues: (a) => {
        for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 256) | 0;
        return a;
      },
      subtle: { digest: () => Promise.resolve(new ArrayBuffer(0)) },
    },
    WebSocket: class {
      constructor() {
        this.readyState = 1;
      }
      send() {}
      close() {}
      addEventListener() {}
    },
    Blob: class {
      constructor() {}
    },
    FileReader: class {
      readAsText() {}
    },
    Event: class {
      constructor(type) {
        this.type = type;
      }
    },
    CustomEvent: class {
      constructor(type) {
        this.type = type;
      }
    },
    Worker: class {
      constructor() {}
      postMessage() {}
      terminate() {}
    },
  };
  sandbox.globalThis = sandbox;
  sandbox.global = sandbox;
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.top = sandbox;
  sandbox.parent = sandbox;
  return sandbox;
}

function extractPayloadFromEval(evalCode, deps) {
  const ast = deps.parser.parse(evalCode, { sourceType: 'script' });
  let payload = null;
  const stmt = ast.program.body[0];
  if (stmt && stmt.type === 'ExpressionStatement' && stmt.expression.type === 'CallExpression') {
    const outer = stmt.expression;
    const inner = outer.callee;
    if (
      inner &&
      inner.type === 'CallExpression' &&
      inner.callee.type === 'Identifier' &&
      inner.callee.name === 'Function' &&
      inner.arguments.length >= 2 &&
      inner.arguments[1].type === 'StringLiteral'
    ) {
      payload = inner.arguments[1].value;
    }
  }
  if (!payload) {
    deps.traverse(ast, {
      CallExpression(p) {
        if (payload) return;
        const c = p.node.callee;
        if (
          c.type === 'Identifier' &&
          c.name === 'Function' &&
          p.node.arguments.length >= 2 &&
          p.node.arguments[1].type === 'StringLiteral' &&
          p.node.arguments[1].value.length > 10000
        ) {
          payload = p.node.arguments[1].value;
          p.stop();
        }
      },
    });
  }
  if (!payload || payload.length < 10000) {
    throw new Error('Не удалось извлечь payload из перехваченного eval');
  }
  return payload;
}

async function captureOuterPayload(inputPath, deps) {
  const code = fs.readFileSync(inputPath, 'utf8');
  const captured = [];
  const sandbox = makeLoaderSandbox(captured);
  vm.createContext(sandbox);
  let runErr = null;
  try {
    vm.runInContext(code, sandbox, { timeout: 30000, filename: path.basename(inputPath) });
  } catch (e) {
    runErr = e;
  }
  if (captured.length === 0) {
    await new Promise((resolve, reject) => {
      const started = Date.now();
      const timer = setInterval(() => {
        if (captured.length > 0) {
          clearInterval(timer);
          resolve();
        } else if (Date.now() - started > 15000) {
          clearInterval(timer);
          reject(new Error('Внешний loader не вызвал eval/Function за 15 с' + (runErr ? ': ' + runErr.message : '')));
        }
      }, 20);
    });
  }
  const ev = captured.filter((c) => c.kind === 'eval').sort((a, b) => b.code.length - a.code.length)[0];
  if (!ev) {
    throw new Error(
      'Внешний loader не дал подходящего eval (перехвачено: ' +
        captured.map((c) => c.kind + (c.kind === 'Function' ? ':' + c.args.map((a) => a.length).join(',') : ':' + c.code.length)).join('; ') +
        ')' +
        (runErr ? '; ошибка запуска: ' + runErr.message : '')
    );
  }
  return extractPayloadFromEval(ev.code, deps);
}

// ---------------------------------------------------------------------------
// Этап synchrony --rename
// ---------------------------------------------------------------------------
function runSynchrony(payload, workDir, deps) {
  const wrappedPath = path.join(workDir, 'wrapped.test.js');
  const syncPath = path.join(workDir, 'sync_rename.js');
  fs.writeFileSync(wrappedPath, `(function (JCCZBH) {\n${payload}\n});\n`);
  const res = spawnSync(process.execPath, [deps.synchronyCli, wrappedPath, '--rename', '-o', syncPath], {
    cwd: workDir,
    encoding: 'utf8',
    maxBuffer: 128 * 1024 * 1024,
    timeout: 180000,
  });
  if (res.error) throw new Error('synchrony: ' + res.error.message);
  if (res.status !== 0) {
    throw new Error(`synchrony завершился с кодом ${res.status}\n${res.stderr || ''}\n${res.stdout || ''}`);
  }
  if (!fs.existsSync(syncPath)) throw new Error('synchrony не создал ' + syncPath);
  return fs.readFileSync(syncPath, 'utf8');
}

// ---------------------------------------------------------------------------
// Prettier
// ---------------------------------------------------------------------------
function formatWithPrettier(text, workDir, deps, tag) {
  const inPath = path.join(workDir, `prettier-${tag}.js`);
  fs.writeFileSync(inPath, text);
  const res = spawnSync(
    process.execPath,
    [deps.prettierCli, '--parser', 'babel', '--print-width', '120', '--tab-width', '2', inPath],
    {
      cwd: workDir,
      encoding: 'utf8',
      maxBuffer: 128 * 1024 * 1024,
      timeout: 180000,
    }
  );
  if (res.error) throw new Error('prettier: ' + res.error.message);
  if (res.status !== 0) {
    throw new Error(`prettier завершился с кодом ${res.status}\n${res.stderr || ''}\n${res.stdout || ''}`);
  }
  return res.stdout;
}

// ---------------------------------------------------------------------------
// Этап 6: снятие строковых слоёв над sync_rename.js
// ---------------------------------------------------------------------------
function buildStage6(syncCode, deps) {
  const { parser, traverse, generate, t, LZString } = deps;
  const ast = parser.parse(syncCode, { sourceType: 'script', allowReturnOutsideFunction: true });
  const logs = {};

  // ---------- parse pool ----------
  let poolArr = null;
  traverse(ast, {
    VariableDeclarator(p) {
      if (p.node.id.name === 'varHeardPurpose' && p.node.init && p.node.init.type === 'ArrayExpression') {
        poolArr = p.node.init.elements;
      }
    },
  });
  if (!poolArr) throw new Error('const-пул varHeardPurpose не найден');
  function litNodeVal(n) {
    if (!n) return undefined;
    switch (n.type) {
      case 'NumericLiteral':
        return n.value;
      case 'StringLiteral':
        return n.value;
      case 'NullLiteral':
        return null;
      case 'BooleanLiteral':
        return n.value;
      case 'UnaryExpression': {
        const v = litNodeVal(n.argument);
        if (n.operator === '-') return -v;
        if (n.operator === '+') return +v;
        if (n.operator === 'void') return undefined;
        if (n.operator === '!') return !v;
        if (n.operator === '~') return ~v;
        throw new Error('un ' + n.operator);
      }
      case 'Identifier':
        if (n.name === 'undefined') return undefined;
        throw new Error('id ' + n.name);
    }
    throw new Error('lit ' + n.type);
  }
  const pool = poolArr.map(litNodeVal);

  // ---------- evaluate const expr in sync AST (before replacements) ----------
  function evalConst(n, env = {}) {
    if (!n) throw new Error('null');
    switch (n.type) {
      case 'NumericLiteral':
        return n.value;
      case 'StringLiteral':
        return n.value;
      case 'NullLiteral':
        return null;
      case 'BooleanLiteral':
        return n.value;
      case 'Identifier': {
        if (n.name === 'undefined') return undefined;
        if (env[n.name] !== undefined) return env[n.name];
        throw new Error('id ' + n.name);
      }
      case 'UnaryExpression': {
        const v = evalConst(n.argument, env);
        switch (n.operator) {
          case '-':
            return -v;
          case '+':
            return +v;
          case 'void':
            return undefined;
          case '!':
            return !v;
          case '~':
            return ~v;
        }
        throw new Error('un ' + n.operator);
      }
      case 'BinaryExpression': {
        const a = evalConst(n.left, env);
        const b = evalConst(n.right, env);
        switch (n.operator) {
          case '+':
            return a + b;
          case '-':
            return a - b;
          case '*':
            return a * b;
          case '/':
            return a / b;
          case '%':
            return a % b;
          case '|':
            return a | b;
          case '&':
            return a & b;
          case '^':
            return a ^ b;
          case '<<':
            return a << b;
          case '>>':
            return a >> b;
          case '>>>':
            return a >>> b;
        }
        throw new Error('bin ' + n.operator);
      }
      case 'MemberExpression': {
        if (n.object.type === 'Identifier' && n.object.name === 'varHeardPurpose') {
          const idx = n.computed ? evalConst(n.property, env) : n.property.name;
          if (typeof idx === 'number') return pool[idx];
          if (idx === 'length') return pool.length;
        }
        break;
      }
      case 'SequenceExpression':
        return evalConst(n.expressions[n.expressions.length - 1], env);
      case 'ParenthesizedExpression':
        return evalConst(n.expression, env);
    }
    throw new Error('unsupported ' + n.type + ':' + generate(n).code.slice(0, 60));
  }

  // ---------- LZ table ----------
  let big = null;
  traverse(ast, {
    StringLiteral(p) {
      if (!big || p.node.value.length > big.length) big = p.node.value;
    },
  });
  if (!big || big.length < 9000) throw new Error('LZString-строка не найдена');
  const lzDecompressed = LZString.decompressFromUTF16(big);
  if (typeof lzDecompressed !== 'string') throw new Error('LZString decompress failed');
  const chunks = lzDecompressed.split('|');
  logs.chunks = chunks.length;

  function makeValueNode(v) {
    if (v === undefined) return t.unaryExpression('void', t.numericLiteral(0));
    if (v === null) return t.nullLiteral();
    if (typeof v === 'number') return v < 0 ? t.unaryExpression('-', t.numericLiteral(-v)) : t.numericLiteral(v);
    if (typeof v === 'string') return t.stringLiteral(v);
    if (typeof v === 'boolean') return t.booleanLiteral(v);
    throw new Error('bad pool value ' + v);
  }

  // ---------- 1. inline pool constants ----------
  let poolInlined = 0;
  let poolDynamic = 0;
  traverse(ast, {
    MemberExpression(p) {
      const n = p.node;
      if (n.object.type !== 'Identifier' || n.object.name !== 'varHeardPurpose') return;
      if (!n.computed) return;
      let idx;
      try {
        idx = evalConst(n.property);
      } catch (e) {
        poolDynamic++;
        return;
      }
      if (typeof idx !== 'number' || !Number.isInteger(idx)) {
        poolDynamic++;
        return;
      }
      if (idx < 0 || idx >= pool.length) {
        poolDynamic++;
        return;
      }
      p.replaceWith(makeValueNode(pool[idx]));
      poolInlined++;
    },
  });
  logs.poolInlined = poolInlined;
  logs.poolDynamic = poolDynamic;

  // ---------- 2. inline lzChunk calls varBeatTribe(N) ----------
  let lzInlined = 0;
  let lzDynamic = 0;
  traverse(ast, {
    CallExpression(p) {
      const n = p.node;
      if (n.callee.type !== 'Identifier' || n.callee.name !== 'varBeatTribe') return;
      if (n.arguments.length !== 1) {
        lzDynamic++;
        return;
      }
      let idx;
      try {
        idx = evalConst(n.arguments[0]);
      } catch (e) {
        lzDynamic++;
        return;
      }
      if (typeof idx !== 'number' || !Number.isInteger(idx) || idx < 0 || idx >= chunks.length) {
        lzDynamic++;
        return;
      }
      p.replaceWith(t.stringLiteral(chunks[idx]));
      lzInlined++;
    },
  });
  logs.lzInlined = lzInlined;
  logs.lzDynamic = lzDynamic;

  // ---------- 3. replace funcConsonantRose(...) seq calls in ExpressionStatement ----------
  let seqReplaced = 0;
  traverse(ast, {
    CallExpression(p) {
      const n = p.node;
      if (n.callee.type !== 'Identifier' || n.callee.name !== 'funcConsonantRose') return;
      if (!p.parentPath.isExpressionStatement()) return;
      const args = n.arguments;
      let expr;
      if (args.length === 1) expr = args[0];
      else expr = t.sequenceExpression(args);
      p.parentPath.get('expression').replaceWith(expr);
      seqReplaced++;
    },
  });
  logs.seqReplaced = seqReplaced;

  // ---------- 4. static accessor resolution ----------
  let tableNode = null;
  traverse(ast, {
    AssignmentExpression(p) {
      if (p.node.left.type === 'Identifier' && p.node.left.name === 'varBentSpoken' && p.node.right.type === 'ArrayExpression') {
        tableNode = p.node.right;
      }
    },
  });
  if (!tableNode) throw new Error('string table varBentSpoken не найдена');
  const tableVals = tableNode.elements.map((el) => {
    if (el.type === 'StringLiteral') return el.value;
    throw new Error('non-literal table elem ' + el.type);
  });
  logs.tableLen = tableVals.length;

  function b91decode(str, alpha) {
    const bytes = [];
    let v = -1;
    let w = 0;
    let shift = 0;
    for (let i = 0; i < str.length; i++) {
      const l = alpha.indexOf(str[i]);
      if (l < 0) continue;
      if (v < 0) v = l;
      else {
        v += l * 91;
        w |= v << shift;
        shift += (v & 8191) > 88 ? 13 : 14;
        do {
          bytes.push(w & 255);
          w >>= 8;
          shift -= 8;
        } while (shift > 7);
        v = -1;
      }
    }
    if (v > -1) bytes.push((w | (v << shift)) & 255);
    return Buffer.from(bytes).toString('utf8');
  }

  // detect accessor FunctionDeclarations / functions by shape
  const accessors = new Map(); // node -> {name, alpha, decName}
  traverse(ast, {
    Function(p) {
      const node = p.node;
      if (!node.body || node.body.type !== 'BlockStatement') return;
      let hasCache = false;
      let hasTable = false;
      let decCall = null;
      p.traverse({
        Function(q) {
          if (q.node !== node) q.skip();
        },
        Identifier(q) {
          if (q.node.name === 'varFacingWindow') hasCache = true;
          if (q.node.name === 'varBentSpoken') hasTable = true;
        },
        CallExpression(q) {
          if (decCall) return;
          const cal = q.node.callee;
          if (cal.type !== 'Identifier') return;
          const a = q.node.arguments[0];
          if (a && a.type === 'MemberExpression' && a.object.type === 'Identifier' && a.object.name === 'varBentSpoken') {
            const par = q.parentPath;
            if (
              par.isAssignmentExpression() &&
              par.node.right === q.node &&
              par.node.left.type === 'MemberExpression' &&
              par.node.left.object.type === 'Identifier' &&
              par.node.left.object.name === 'varFacingWindow'
            ) {
              decCall = cal.name;
            }
          }
        },
      });
      if (!(hasCache && hasTable && decCall)) return;
      let alpha = null;
      const binding = p.scope.getBinding(decCall);
      if (binding) {
        const strs = [];
        binding.path.traverse({
          StringLiteral(s) {
            if (s.node.value.length === 91) strs.push(s.node.value);
          },
        });
        if (strs.length) alpha = strs[0];
      }
      if (alpha) accessors.set(node, { name: (node.id && node.id.name) || '(anon)', alpha, decName: decCall });
    },
  });
  logs.accessorDefs = accessors.size;

  let accReplaced = 0;
  let accDynamic = 0;
  let accErr = 0;
  const dynamicAcc = [];
  traverse(ast, {
    CallExpression(p) {
      const cal = p.node.callee;
      if (cal.type !== 'Identifier') return;
      let binding;
      try {
        binding = p.scope.getBinding(cal.name);
      } catch (e) {
        return;
      }
      if (!binding) return;
      const acc = accessors.get(binding.path.node);
      if (!acc) return;
      if (p.node.arguments.length !== 1) {
        accDynamic++;
        dynamicAcc.push([acc.name, 'argc', p.node.loc && p.node.loc.start.line]);
        return;
      }
      let idx;
      try {
        idx = evalConst(p.node.arguments[0]);
      } catch (e) {
        accDynamic++;
        dynamicAcc.push([acc.name, e.message, p.node.loc && p.node.loc.start.line]);
        return;
      }
      if (typeof idx !== 'number' || !Number.isInteger(idx) || idx < 0 || idx >= tableVals.length) {
        accDynamic++;
        dynamicAcc.push([acc.name, 'idx=' + String(idx), p.node.loc && p.node.loc.start.line]);
        return;
      }
      const raw = tableVals[idx];
      try {
        const decoded = b91decode(raw, acc.alpha);
        p.replaceWith(t.stringLiteral(decoded));
        accReplaced++;
      } catch (e) {
        accErr++;
        console.error('ACC ERR', acc.name, idx, e.message);
      }
    },
  });
  logs.accReplaced = accReplaced;
  logs.accDynamic = accDynamic;
  logs.accErr = accErr;
  logs.dynamicAcc = dynamicAcc;

  // ---------- 5. string concat folding ----------
  function primitiveLitValue(n) {
    switch (n.type) {
      case 'StringLiteral':
        return { ok: true, val: n.value, isStr: true };
      case 'NumericLiteral':
        return { ok: true, val: n.value, isStr: false };
      case 'BooleanLiteral':
        return { ok: true, val: n.value, isStr: false };
      case 'NullLiteral':
        return { ok: true, val: null, isStr: false };
    }
    return { ok: false };
  }
  let concatFolded = 0;
  traverse(ast, {
    BinaryExpression: {
      exit(p) {
        const n = p.node;
        if (n.operator !== '+') return;
        const l = primitiveLitValue(n.left);
        const r = primitiveLitValue(n.right);
        if (!l.ok || !r.ok) return;
        if (!l.isStr && !r.isStr) return;
        const val = String(l.val) + String(r.val);
        p.replaceWith(t.stringLiteral(val));
        concatFolded++;
      },
    },
  });
  logs.concatFolded = concatFolded;

  // ---------- 6. fold globalByName calls via switch ----------
  let gbnNode = null;
  traverse(ast, {
    FunctionDeclaration(p) {
      if (p.node.id && p.node.id.name === 'funcBelievedTook') gbnNode = p.node;
    },
  });
  if (gbnNode) {
    let sw = null;
    traverse(ast, {
      SwitchStatement(p) {
        if (!sw && p.node.loc.start.line >= gbnNode.loc.start.line && p.node.loc.end.line <= gbnNode.loc.end.line) {
          sw = p.node;
        }
      },
    });
    const map = new Map();
    if (sw) {
      for (const c of sw.cases) {
        if (
          !c.test ||
          c.test.type !== 'StringLiteral' ||
          c.consequent.length !== 1 ||
          c.consequent[0].type !== 'ReturnStatement'
        ) {
          continue;
        }
        map.set(c.test.value, c.consequent[0].argument);
      }
    }
    logs.gbnCases = map.size;
    let gbnFolded = 0;
    let gbnDynamic = 0;
    if (map.size) {
      traverse(ast, {
        CallExpression(p) {
          const cal = p.node.callee;
          if (cal.type !== 'Identifier' || cal.name !== 'funcBelievedTook') return;
          const b = p.scope.getBinding(cal.name);
          if (!b || b.path.node !== gbnNode) return;
          const a = p.node.arguments[0];
          if (p.node.arguments.length === 1 && a.type === 'StringLiteral' && map.has(a.value)) {
            p.replaceWith(t.cloneNode(map.get(a.value), true));
            gbnFolded++;
          } else {
            gbnDynamic++;
          }
        },
      });
    }
    logs.gbnFolded = gbnFolded;
    logs.gbnDynamic = gbnDynamic;
  }

  // ---------- 7. DCE unreachable FunctionDeclarations ----------
  function dce(astRoot) {
    const decls = [];
    traverse(astRoot, {
      FunctionDeclaration(p) {
        if (p.node.id) decls.push({ path: p, node: p.node, name: p.node.id.name });
      },
    });
    const byNode = new Map(decls.map((d) => [d.node, d]));
    const ownerOf = (p) => {
      const q = p.findParent((pp) => pp.isFunctionDeclaration());
      return q ? q.node : null;
    };
    const edges = new Map();
    const roots = new Set();
    for (const d of decls) edges.set(d.node, new Set());
    traverse(astRoot, {
      Identifier(p) {
        const name = p.node.name;
        let binding;
        try {
          binding = p.scope.getBinding(name);
        } catch (e) {
          return;
        }
        if (!binding) return;
        const target = binding.path.node;
        if (!byNode.has(target)) return;
        if (binding.referencePaths && !binding.referencePaths.some((rp) => rp.node === p.node)) return;
        const owner = ownerOf(p);
        if (owner === target) return;
        if (owner && byNode.has(owner)) edges.get(owner).add(target);
        else roots.add(target);
      },
    });
    const live = new Set();
    const stack = [...roots];
    while (stack.length) {
      const n = stack.pop();
      if (live.has(n)) continue;
      live.add(n);
      for (const m of edges.get(n) || []) if (!live.has(m)) stack.push(m);
    }
    const removed = [];
    for (const d of decls) {
      if (!live.has(d.node)) {
        removed.push(d.name);
        d.path.remove();
      }
    }
    return removed;
  }
  const removedFns = dce(ast);
  logs.removedFns = removedFns.length;

  // ---------- 8. curated renames ----------
  const RENAMES = {
    varBeatTribe: 'lzChunk',
    varFacingWindow: 'stringCache',
    varBentSpoken: 'stringTable',
    varDecideStandard: 'globalScope',
    varGuideSatisfied: 'TextDecoderCtor',
    varGuardWriting: 'Uint8ArrayCtor',
    varFarmNumber: 'BufferCtor',
    varBaseballMovie: 'StringCtor',
    varEdgeTerrible: 'ArrayCtor',
    varBuildingValley: 'fromCharCode',
    varEffortWarn: 'globalRef',
    funcLongRefer: 'setFunctionLength',
    funcFlatVolume: 'globalThisRef',
    funcChildrenSaddle: 'decodeUtf8',
    funcGladTribe: 'detectGlobalObject',
    funcBelievedTook: 'globalByName',
  };
  let rootPath = null;
  traverse(ast, {
    FunctionExpression(p) {
      if (p.parentPath.isExpressionStatement() && p.parentPath.parentPath.isProgram()) rootPath = p;
    },
  });
  if (!rootPath) throw new Error('не найдена обёртка (function (argIndustryThough) { ... })');
  for (const [oldN, newN] of Object.entries(RENAMES)) {
    const b = rootPath.scope.getBinding(oldN);
    if (!b) {
      console.error('WARN: нет binding для переименования', oldN);
      continue;
    }
    rootPath.scope.rename(oldN, newN);
  }
  logs.renamed = Object.keys(RENAMES).length;

  return { raw6: generate(ast, { comments: true, compact: false }).code + '\n', logs };
}

// ---------------------------------------------------------------------------
// Этап 7: строковые ключи-прокси → реальные имена + точечная нотация
// ---------------------------------------------------------------------------
function applyStage7(stage6Code, deps) {
  const { parser, traverse, generate } = deps;
  const ast = parser.parse(stage6Code, { sourceType: 'script' });
  const IDENT = /^[A-Za-z_$][\w$]*$/;

  // 1. collect all string-keyed ObjectMethods and their semantic targets
  const defs = new Map(); // oldKey -> { targetCode, kind, kinds, lines[] }
  const keyOf = (prop) => {
    const k = prop.key;
    return k && k.type === 'StringLiteral' ? k.value : null;
  };
  const retExpr = (fn) => {
    const b = fn.body;
    if (b.type === 'BlockStatement' && b.body.length === 1 && b.body[0].type === 'ReturnStatement') {
      return b.body[0].argument;
    }
    return null;
  };
  const setterTarget = (fn) => {
    const b = fn.body;
    if (b.type === 'BlockStatement' && b.body.length === 1) {
      const s = b.body[0];
      if (s.type === 'ExpressionStatement' && s.expression.type === 'AssignmentExpression') {
        return s.expression.left;
      }
    }
    return null;
  };

  traverse(ast, {
    ObjectMethod(p) {
      const k = keyOf(p.node);
      if (!k) return;
      const kind = p.node.kind;
      let target = null;
      if (kind === 'get') target = retExpr(p.node);
      else if (kind === 'set') target = setterTarget(p.node);
      else if (kind === 'method') {
        const r = retExpr(p.node);
        if (r && r.type === 'CallExpression') target = r.callee;
      }
      if (!target) return;
      const code = generate(target).code;
      if (!defs.has(k)) {
        defs.set(k, { targetCode: code, kind, kinds: new Set([kind]), lines: [] });
      } else {
        const prev = defs.get(k);
        if (prev.targetCode !== code) console.warn('WARN conflict', k, prev.targetCode, 'vs', code);
      }
      defs.get(k).kinds.add(kind);
      defs.get(k).lines.push(p.node.loc && p.node.loc.start.line);
    },
  });

  // 2. resolve chain -> semantic base name (pre-rename target strings)
  function baseName(key, seen = new Set()) {
    if (seen.has(key)) return null;
    seen.add(key);
    const d = defs.get(key);
    if (!d) return null;
    const tg = d.targetCode;
    if (IDENT.test(tg)) return tg;
    let m = tg.match(/^typeof ([A-Za-z_$][\w$]*)$/);
    if (m) return 'typeof_' + m[1];
    m = tg.match(/^[A-Za-z_$][\w$]*\["([^"]+)"\]$/);
    if (m) {
      const k2 = m[1];
      if (defs.has(k2)) return baseName(k2, seen);
      return null;
    }
    return null;
  }

  const keySet = new Set(defs.keys());
  const existing = new Set();
  traverse(ast, {
    StringLiteral(p) {
      const v = p.node.value;
      if (keySet.has(v)) return;
      const par = p.parentPath;
      if (par.isMemberExpression() && par.node.property === p.node && par.node.computed) existing.add(v);
      else if (par.isObjectMethod() && par.node.key === p.node) existing.add(v);
      else if (par.isObjectProperty() && par.node.key === p.node) existing.add(v);
    },
  });

  const mapping = new Map(); // oldKey -> newName
  const used = new Set();
  const baseCount = new Map();
  const keysSorted = [...defs.keys()].sort();
  let unresolved = 0;
  for (const k of keysSorted) {
    const base = baseName(k);
    if (!base) {
      unresolved++;
      console.warn('UNRESOLVED', k, defs.get(k).targetCode);
      continue;
    }
    baseCount.set(base, (baseCount.get(base) || 0) + 1);
    let name;
    if (baseCount.get(base) === 1 && !used.has(base) && !existing.has(base)) name = base;
    else name = base + '__' + k;
    while (used.has(name) || existing.has(name)) name += '_';
    used.add(name);
    mapping.set(k, name);
  }

  // 3. rename ObjectMethod keys + all member accesses
  let renamedKeys = 0;
  let renamedUses = 0;
  let dotMembers = 0;
  let computedKeys = 0;
  let quotedKeys = 0;
  traverse(ast, {
    ObjectMethod(p) {
      const k = keyOf(p.node);
      if (!k || !mapping.has(k)) return;
      const nk = mapping.get(k);
      p.node.key.value = nk;
      renamedKeys++;
      if (p.node.computed && IDENT.test(nk) && nk !== '__proto__') p.node.computed = false;
    },
    MemberExpression(p) {
      const n = p.node;
      if (!n.computed || n.property.type !== 'StringLiteral') return;
      let k = n.property.value;
      if (mapping.has(k)) {
        k = mapping.get(k);
        n.property.value = k;
        renamedUses++;
      }
      if (IDENT.test(k)) {
        n.computed = false;
        n.property = { type: 'Identifier', name: k };
        dotMembers++;
      }
    },
    OptionalMemberExpression(p) {
      const n = p.node;
      if (!n.computed || n.property.type !== 'StringLiteral') return;
      let k = n.property.value;
      if (mapping.has(k)) {
        k = mapping.get(k);
        n.property.value = k;
        renamedUses++;
      }
      if (IDENT.test(k)) {
        n.computed = false;
        n.property = { type: 'Identifier', name: k };
        dotMembers++;
      }
    },
    ObjectProperty(p) {
      const n = p.node;
      if (n.computed && n.key.type === 'StringLiteral') {
        let k = n.key.value;
        if (mapping.has(k)) {
          k = mapping.get(k);
          n.key.value = k;
          renamedUses++;
        }
        if (IDENT.test(k) && k !== '__proto__') {
          n.computed = false;
          computedKeys++;
        }
      } else if (!n.computed && n.key.type === 'StringLiteral') {
        if (IDENT.test(n.key.value) && n.key.value !== '__proto__') quotedKeys++;
      }
    },
  });

  // safety: no old key left as member prop / method key anywhere
  const leftover = [];
  traverse(ast, {
    StringLiteral(p) {
      if (!keySet.has(p.node.value)) return;
      const par = p.parentPath;
      if (par.isObjectMethod() && par.node.key === p.node) leftover.push(p.node.value);
      else if (par.isMemberExpression() && par.node.property === p.node) leftover.push(p.node.value);
    },
  });
  if (leftover.length) {
    throw new Error('Остались старые строковые ключи в методах/членах: ' + leftover.slice(0, 10).join(', '));
  }

  const rows = keysSorted.map((k) => {
    const d = defs.get(k);
    return {
      oldKey: k,
      newName: mapping.get(k),
      base: baseName(k),
      kind: [...d.kinds].join('+'),
      target: d.targetCode,
      lines: d.lines,
    };
  });

  return {
    code: generate(ast, { comments: true, compact: false }).code,
    rows,
    stats: {
      keys: defs.size,
      mapped: mapping.size,
      uniqueTargets: new Set(rows.map((r) => r.base)).size,
      collisions: [...mapping.values()].filter((v) => v.includes('__')).length,
      unresolved,
      renamedKeys,
      renamedUses,
      dotMembers,
      computedKeys,
      quotedKeys,
    },
  };
}

// ---------------------------------------------------------------------------
// main
// ---------------------------------------------------------------------------
async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(args.input)) throw new Error('Входной файл не найден: ' + args.input);
  const deps = loadDeps();
  let workDir;
  if (args.workdir) {
    workDir = path.resolve(args.workdir);
    fs.mkdirSync(workDir, { recursive: true });
  } else {
    workDir = makeTempDir();
  }
  const cleanup = () => {
    if (!args.keepTemp && !args.workdir) {
      try {
        fs.rmSync(workDir, { recursive: true, force: true });
      } catch (e) {}
    }
  };
  try {
    console.log('[1/6] перехват внешнего loader в vm…');
    const payload = await captureOuterPayload(args.input, deps);
    console.log('      payload:', payload.length, 'символов');

    console.log('[2/6] synchrony --rename…');
    const syncCode = runSynchrony(payload, workDir, deps);
    console.log('      sync_rename.js:', syncCode.length, 'символов');

    console.log('[3/6] AST-этап 6: пул/LZ/base91/sequence/concat/globalByName/DCE/renames…');
    const stage6 = buildStage6(syncCode, deps);
    const body6 = formatWithPrettier(stage6.raw6, workDir, deps, 'stage6');
    const stage6Code = HEADER6 + body6;
    const l6 = stage6.logs;
    console.log(
      '      пул:', l6.poolInlined, 'стат./', l6.poolDynamic, 'дин.; LZ:', l6.chunks, 'кусков/', l6.lzInlined,
      'вызовов (дин.', l6.lzDynamic + '); аксессоры:', l6.accessorDefs, '/', l6.accReplaced, 'строк (дин.',
      l6.accDynamic + '); sequence:', l6.seqReplaced + '; concat:', l6.concatFolded + '; globalByName:',
      l6.gbnFolded, '(дин.', l6.gbnDynamic + '); удалено функций:', l6.removedFns + '; переименовано:', l6.renamed
    );

    console.log('[4/6] этап 7: ключи-прокси → реальные имена + точечная нотация…');
    const stage7 = applyStage7(stage6Code, deps);
    const s7 = stage7.stats;
    console.log(
      '      ключей:', s7.keys, '→ целей:', s7.uniqueTargets, '(с суффиксом __OLDKEY:', s7.collisions + ')',
      '; переименовано определений:', s7.renamedKeys, ', обращений:', s7.renamedUses,
      '; точечная нотация:', s7.dotMembers, '; computed-ключей:', s7.computedKeys
    );
    let body7 = stage7.code;
    const hm = body7.match(/^\/\*[\s\S]*?\*\/\s*/);
    if (!hm) throw new Error('не найден заголовок этапа 6 в выводе этапа 7');
    body7 = body7.slice(hm[0].length);

    console.log('[5/6] prettier…');
    const finalCode = formatWithPrettier(HEADER7 + body7, workDir, deps, 'final');
    fs.mkdirSync(path.dirname(args.output), { recursive: true });
    fs.writeFileSync(args.output, finalCode);

    console.log(
      '[6/6] готово:', args.output, '—', finalCode.length, 'байт,', finalCode.split('\n').length - 1, 'строк'
    );
    if (args.keepTemp && !args.workdir) console.log('      временная папка сохранена:', workDir);
  } finally {
    cleanup();
  }
}

main().catch((err) => {
  console.error('ОШИБКА:', err && err.stack ? err.stack : err);
  process.exitCode = 1;
});
