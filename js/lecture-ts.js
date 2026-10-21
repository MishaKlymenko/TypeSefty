/* Лекція 3. Система типів TypeScript. */
(function () {
  const KEYWORDS = {
    ts: new Set(["abstract", "accessor", "any", "as", "asserts", "async", "await", "boolean", "break", "case", "catch", "class", "const", "constructor", "continue", "declare", "default", "delete", "do", "else", "enum", "export", "extends", "false", "finally", "for", "from", "function", "get", "if", "implements", "import", "in", "infer", "instanceof", "interface", "is", "keyof", "let", "module", "namespace", "never", "new", "null", "number", "object", "of", "out", "override", "private", "protected", "public", "readonly", "return", "satisfies", "set", "static", "string", "super", "switch", "symbol", "this", "throw", "true", "try", "type", "typeof", "undefined", "unique", "unknown", "var", "void", "while", "yield"]),
    js: new Set(["var", "function", "return", "if", "const", "let", "new", "this", "typeof", "null", "undefined"]),
    json: new Set([]),
  };

  function lesson(group, title, kicker, heading, lede, blocks) {
    return { kind: "lesson", group, title, kicker, heading, lede, blocks };
  }

  function p(html) { return { t: "p", html }; }
  function h(text) { return { t: "h", text }; }
  function note(html) { return { t: "note", html }; }
  function code(file, lines, caption, lang) {
    return { t: "code", file, lang: lang || "ts", caption, text: lines.join("\n") };
  }
  function cards(items) { return { t: "cards", items }; }
  function col(items) { return { t: "col", items }; }
  function table(headers, rows) { return { t: "table", headers, rows }; }

  const slides = [
    { kind: "hero", group: "Вступ", title: "Вступ" },
    { kind: "plan", group: "Вступ", title: "Зміст" },

    lesson(
      "Вступ",
      "Що таке TypeScript",
      "TypeScript",
      "JavaScript із типами",
      "TypeScript додає до JavaScript запис типів. Компілятор перевіряє їх до запуску програми, а в готовий JavaScript ці записи не потрапляють.",
      [
        p("Типова помилка — передати значення не того виду. Наприклад, число туди, де функція чекає рядок. TypeScript показує таку помилку в редакторі і під час команди <code>tsc</code>, ще до запуску."),
        p("Тип пишуть після двокрапки: <code>let title: string = 'Лекція'</code>. Якщо двокрапку не поставити, компілятор часто визначає тип сам. <code>let count = 1</code> отримує тип <code>number</code>."),
        p("Після компіляції лишається звичайний JavaScript. Анотації, інтерфейси та псевдоніми типів зникають. Тому тип не бачить дані, які прийшли з мережі вже під час роботи. Їх перевіряють окремою функцією."),
        code("hello.ts", [
          "function greet(name: string): string {",
          "  return 'Привіт, ' + name;",
          "}",
          "",
          "greet('Олена');",
          "let count = 1;",
        ], "greet чекає рядок і повертає рядок. count отримує тип number без явної анотації."),
      ]
    ),

    lesson(
      "База",
      "Примітиви",
      "Типи · значення",
      "Прості типи",
      "Простий тип називає вид значення.",
      [
        col([
          "<code>string</code> — будь-який текст.",
          "<code>number</code> — ціле і дріб, а також <code>NaN</code> та <code>Infinity</code>. Окремих типів <code>int</code> і <code>float</code> немає.",
          "<code>boolean</code> — лише <code>true</code> або <code>false</code>.",
          "<code>null</code> — навмисно порожнє значення.",
          "<code>undefined</code> — значення немає.",
          "<code>symbol</code> — унікальний ключ. Два виклики <code>Symbol('id')</code> не рівні між собою.",
          "<code>bigint</code> — ціле число довільної довжини. Запис із суфіксом <code>n</code>, наприклад <code>10n</code>.",
        ]),
        p("З увімкненим <code>strict</code> значення <code>null</code> і <code>undefined</code> не можна записати в <code>string</code> або <code>number</code>. Звичайне <code>number</code> і <code>bigint</code> не змішують."),
        p("Запис <code>let role = 'admin'</code> отримує широкий тип <code>string</code>. Запис <code>const exact = 'admin'</code> отримує вузький тип <code>'admin'</code>. Такий тип називають літеральним. Значення <code>'yes'</code> можна покласти в <code>string</code>. Звичайний <code>string</code> не можна покласти в тип <code>'yes' | 'no'</code>, бо там дозволені лише ці два тексти."),
        code("prim.ts", [
          "let title: string = 'Лекція';",
          "const frozen = 'Лекція';",
          "type Frozen = typeof frozen;",
          "",
          "let n: number = 3.14;",
          "let ok: boolean = true;",
          "let empty: null = null;",
          "let missing: undefined = undefined;",
          "const key: symbol = Symbol('id');",
          "const big: bigint = 10n;",
          "",
          "type Answer = 'yes' | 'no';",
          "const answer: Answer = 'yes';",
          "let role = 'admin';",
          "const exact = 'admin';",
        ], "const frozen і const exact зберігають точний текст. let role стає звичайним string."),
        h("symbol і об’єкти-обгортки"),
        p("Оголошення <code>const id = Symbol('id')</code> має тип <code>unique symbol</code>. Два такі символи не можна підставити один замість одного. Ними позначають бренди, щоб не сплутати різні рядкові ідентифікатори."),
        p("Імена з великої літери — це об’єкти, а не прості типи. <code>new String('a')</code> не підходить у параметр типу <code>string</code>."),
        col([
          "<code>string</code> — так пишуть текст в анотації.",
          "<code>number</code> — так пишуть число в анотації.",
          "<code>boolean</code> — так пишуть логічне значення в анотації.",
          "<code>String</code> — об’єкт-обгортка.",
          "<code>Number</code> — об’єкт-обгортка.",
          "<code>Boolean</code> — об’єкт-обгортка.",
        ]),
        note("<strong>strictNullChecks.</strong> Без цього прапорця <code>null</code> можна покласти в будь-який тип, і помилка вилізе вже під час запуску. Прапорець входить у <code>strict: true</code>. У прикладах він увімкнений."),
      ]
    ),

    lesson(
      "База",
      "Масиви і кортежі",
      "Типи · колекції",
      "Масив і кортеж",
      "Масив <code>number[]</code> може мати будь-яку довжину. Кортеж <code>[string, number]</code> має фіксовану довжину, і в кожної позиції свій тип.",
      [
        p("<code>number[]</code> і <code>Array&lt;number&gt;</code> означають одне й те саме. Будь-який індекс має тип <code>number</code>. Довжина при цьому не зафіксована."),
        p("У кортежі <code>[string, number]</code> елемент <code>[0]</code> — рядок, елемент <code>[1]</code> — число. Звернення до <code>[2]</code> є помилкою компіляції. У звичайного масиву індекс за межами довжини під час запуску дає <code>undefined</code>, але тип цього не показує. Прапорець <code>noUncheckedIndexedAccess</code> додає <code>undefined</code> до типу елемента масиву."),
        p("Кортеж у JavaScript усе одно є масивом, тому в нього можна викликати <code>push</code>. Після цього реальна довжина вже не збігається з типом. Запис <code>readonly [string, number]</code> забороняє <code>push</code>. Імена позицій, наприклад <code>[x: number, y: number]</code>, видно лише в підказці. Необов’язковий останній елемент пишуть як <code>[string, number?]</code>. Хвіст із довільної кількості чисел пишуть як <code>[string, ...number[]]</code>."),
        code("rows.ts", [
          "const scores: number[] = [10, 20, 30];",
          "const same: Array<number> = scores;",
          "",
          "const row: [string, number] = ['Ada', 91];",
          "const student: string = row[0];",
          "const mark: number = row[1];",
          "row.push(2);",
          "",
          "const point: readonly [x: number, y: number] = [1, 2];",
          "type Open = [string, ...number[]];",
          "const open: Open = ['сума', 1, 2, 3];",
          "",
          "const roles = ['admin', 'user'] as const;",
          "type Role = (typeof roles)[number];",
        ], "row[2] — помилка: у кортежі лише дві позиції. point.push теж помилка, бо кортеж позначений readonly. Role стає типом «admin» | «user»."),
        note("<strong>Порожній масив.</strong> <code>const xs = []</code> спочатку не має зрозумілого типу елемента. Компілятор попросить анотацію, щойно цей масив передадуть у функцію. Краще одразу писати <code>const xs: number[] = []</code>."),
      ]
    ),

    lesson(
      "База",
      "interface і type",
      "Типи · форма об’єкта",
      "Інтерфейс і псевдонім type",
      "<code>interface</code> і <code>type</code> обидва описують форму об’єкта. <code>interface</code> можна дописати пізніше в іншому місці. <code>type</code> після оголошення вже не змінюють.",
      [
        cards([
          { tag: "interface", title: "Форму можна розширити", text: "Нові поля додають через <code>extends</code> або другим оголошенням з тим самим ім’ям. Так дописують, наприклад, поле до <code>Window</code>. Клас може сказати <code>implements</code> і зобов’язатися мати ці поля." },
          { tag: "type", title: "Ім’я для будь-якого типу", text: "Псевдонім підходить для рядка, об’єднання, кортежа і складніших типів. Друге оголошення з тим самим ім’ям — помилка. Поля двох об’єктів з’єднують знаком <code>&amp;</code>. Клас теж може зробити <code>implements</code>." },
        ]),
        p("<code>interface</code> не вміє бути об’єднанням. Запис <code>interface Id = string | number</code> не компілюється. Для цього є <code>type Id = string | number</code>."),
        p("Для об’єкта, який інші файли мають право доповнити, зазвичай беруть <code>interface</code>. Для всього іншого беруть <code>type</code>."),
        code("user.ts", [
          "interface User {",
          "  id: string;",
          "  name: string;",
          "}",
          "",
          "interface Admin extends User {",
          "  role: 'admin';",
          "}",
          "",
          "type UserId = string;",
          "type Status = 'open' | 'closed';",
          "type AdminT = User & { role: 'admin' };",
          "",
          "interface Box { width: number }",
          "interface Box { height: number }",
          "const box: Box = { width: 1, height: 2 };",
        ], "Другий interface Box додає поле height. Другий type з іменем Box написати не можна."),
        note("<strong>Клас створює і значення, і тип.</strong> <code>class User</code> можна викликати через <code>new</code>, і ним же можна позначити змінну. <code>interface User</code> і <code>type User</code> існують лише для перевірки. Під час запуску їх уже немає."),
      ]
    ),

    lesson(
      "База",
      "Необов’язкові поля",
      "Типи · readonly і ?",
      "Необов’язкове поле і readonly",
      "Знак <code>?</code> означає, що поле можна не передавати. <code>readonly</code> забороняє змінювати поле в коді, який бачить цей тип.",
      [
        p("Поле <code>email: string</code> обов’язкове: ключ має бути, і значення має бути рядком. Поле <code>email?: string</code> можна не вказувати. Коли його читають, тип є <code>string | undefined</code>, тому перед використанням перевіряють, що значення є."),
        p("Запис <code>email: string | undefined</code> інший. Ключ усе одно має бути в об’єкті, навіть якщо значення <code>undefined</code>. Це важливо для JSON: відсутній ключ і ключ зі значенням <code>null</code> часто означають різне."),
        p("Оператор <code>?.</code> читає поле лише тоді, коли ліва частина не <code>null</code> і не <code>undefined</code>. Інакше результатом стає <code>undefined</code>. Оператор <code>??</code> підставляє запасне значення, якщо ліворуч саме <code>null</code> або <code>undefined</code>. Нуль і порожній рядок він не замінює."),
        p("Прапорець <code>exactOptionalPropertyTypes</code> не входить у <code>strict</code>. Без нього в поле <code>email?: string</code> можна явно записати <code>undefined</code>. З ним так писати не можна: або ключа немає, або там рядок. Щоб дозволити і явне <code>undefined</code>, тип пишуть як <code>email?: string | undefined</code>."),
        p("<code>readonly</code> забороняє присвоєння. У масиві <code>readonly string[]</code> зникають <code>push</code> і <code>sort</code>. Вкладені об’єкти від одного <code>readonly</code> не захищені. Для них є тип <code>DeepReadonly</code>. Слово <code>readonly</code> зникає після компіляції. <code>Object.freeze</code> заморожує об’єкт уже під час запуску, але тип сам не змінює."),
        code("profile.ts", [
          "interface Profile {",
          "  readonly id: string;",
          "  name: string;",
          "  email?: string;",
          "}",
          "",
          "const profile: Profile = { id: 'u1', name: 'Olena' };",
          "profile.name = 'Olya';",
          "",
          "function send(email: string): void {",
          "  console.log(email);",
          "}",
          "",
          "if (profile.email !== undefined) send(profile.email);",
          "",
          "const city = profile.email?.trim() ?? 'немає';",
          "",
          "const titles: readonly string[] = ['a', 'b'];",
        ], "profile.id = 'u2' і titles.push('c') — помилки компіляції. Під час запуску JavaScript усе одно дозволив би змінити id, бо readonly у код не потрапляє."),
      ]
    ),

    lesson(
      "База",
      "Функції",
      "Типи · виклик",
      "Параметри, void і never",
      "У функції вказують тип кожного параметра і тип результату. <code>void</code> означає, що результат ніхто не читає. <code>never</code> означає, що функція не повертається.",
      [
        p("Параметр без типу в режимі <code>strict</code> є помилкою. Тип результату можна не писати: компілятор часто виводить його з <code>return</code>. У функції, якою користуються інші файли, тип результату краще написати явно."),
        p("Той самий тип функції записують двома способами. Повний: <code>function add(a: number, b: number): number</code>. Стрілка: <code>(a: number, b: number) =&gt; number</code>. Імена параметрів у типі не важливі. Важливі позиції і типи."),
        p("Параметр зі значенням за замовчуванням, наприклад <code>pageSize = 20</code>, можна не передавати. Необов’язковий параметр пишуть зі знаком питання: <code>cursor?: string</code>. Його тип — <code>string | undefined</code>. Решту аргументів збирають у масив: <code>...nums: number[]</code>. Необов’язкові параметри ставлять у кінці списку."),
        p("Колбек — це функція, яку передають в іншу функцію. <code>forEach</code> приймає колбек із результатом <code>void</code>. У такий колбек можна передати функцію, яка щось повертає. Викликач це значення викидає. Якщо ж у самої функції написано <code>: void</code>, рядок <code>return 1</code> уже помилка."),
        p("<code>never</code> ставлять функції, яка завжди кидає помилку або ніколи не закінчується. Після її виклику компілятор не вимагає ще одного <code>return</code>. <code>void</code> і <code>never</code> різні. <code>void</code> — функція завершилась, але результат не використовують. <code>never</code> — нормального завершення немає."),
        code("fn.ts", [
          "function add(a: number, b: number): number {",
          "  return a + b;",
          "}",
          "",
          "function each(",
          "  items: readonly string[],",
          "  visit: (item: string, index: number) => void,",
          "): void {",
          "  items.forEach(visit);",
          "}",
          "",
          "type Logger = (message: string) => void;",
          "const logger: Logger = (message) => message.length;",
          "",
          "function fail(message: string): never {",
          "  throw new Error(message);",
          "}",
          "",
          "function onClick(this: HTMLButtonElement): void {",
          "  console.log(this.id);",
          "}",
        ], "logger можна записати в тип void, бо значення, яке він повертає, ніхто не читає. Параметр this у список аргументів виклику не входить. Він лише фіксує, яким буде this всередині функції."),
        note("<strong>Порядок параметрів.</strong> Якщо необов’язковий параметр стоїть перед обов’язковим, пропущене місце доводиться заповнювати <code>undefined</code>. Необов’язкові параметри тримають у кінці."),
      ]
    ),

    lesson(
      "База",
      "Enum",
      "Типи · переліки",
      "Числовий, рядковий і const enum",
      "<code>enum</code> дає імена групі значень. Звичайний enum після компіляції стає об’єктом. <code>const enum</code> зникає, а на його місці лишається саме значення.",
      [
        h("Числовий enum"),
        p("Якщо значення не написати, члени отримують числа з нуля:"),
        col([
          "<code>Up</code> — <code>0</code>",
          "<code>Down</code> — <code>1</code>",
          "<code>Left</code> — <code>2</code>",
        ]),
        p("За числом можна дістати ім’я: <code>Direction[0]</code> дає текст <code>'Up'</code>. Це називають зворотним відображенням."),
        p("Коли кожен член має конкретне число, у змінну типу <code>Direction</code> не можна покласти довільне число <code>99</code>. Потрібен один із членів:"),
        col([
          "<code>Direction.Up</code>",
          "<code>Direction.Down</code>",
          "<code>Direction.Left</code>",
        ]),
        p("Сам <code>Direction.Up</code> при цьому є числом, тож його можна передати туди, де чекають <code>number</code>."),
        p("Якщо хоч один член обчислюється в коді, наприклад через <code>'z'.length</code>, enum знову приймає будь-яке число. Рядки і числа в одному enum не змішують: зворотне відображення тоді працює непередбачувано."),
        code("direction.ts", [
          "enum Direction { Up, Down, Left }",
          "",
          "const course: Direction = Direction.Up;",
          "const asNumber: number = Direction.Up;",
          "const label: string = Direction[Direction.Up];",
        ], "У course не можна записати 99. Direction.Up можна записати в number. label отримує ім’я члена."),
        code("direction.js", [
          "var Direction;",
          "(function (Direction) {",
          "  Direction[Direction['Up'] = 0] = 'Up';",
          "  Direction[Direction['Down'] = 1] = 'Down';",
          "  Direction[Direction['Left'] = 2] = 'Left';",
          "})(Direction || (Direction = {}));",
        ], "Так компілятор записує числовий enum. Об’єкт лишається в програмі, його можна обійти циклом.", "js"),
        h("Рядковий enum і const enum"),
        p("Рядковий enum не має зворотного відображення. Текст <code>'open'</code> не можна записати в тип <code>Status</code>. Потрібен <code>Status.Open</code>."),
        p("<code>const enum</code> не створює об’єкта. <code>Color.Red</code> у зібраному файлі стає рядком <code>'red'</code>. Обійти члени циклом не можна, бо списку в пам’яті немає."),
        p("Інструмент, який збирає кожен файл окремо, наприклад esbuild або swc, не бачить тіло <code>const enum</code> з іншого файлу. Тоді <code>Color.Red</code> або не компілюється, або лишається зверненням до відсутнього об’єкта і падає під час запуску. У такому проєкті <code>const enum</code> не використовують. Замість нього часто пишуть об’єднання літералів: <code>type Status = 'open' | 'closed'</code>."),
        code("status.ts", [
          "enum Status {",
          "  Open = 'open',",
          "  Closed = 'closed',",
          "}",
          "",
          "const current: Status = Status.Open;",
          "",
          "const enum Color { Red = 'red', Blue = 'blue' }",
          "const ink = Color.Red;",
        ], "Після компіляції ink стає рядком 'red'. current лишається Status.Open, бо цей enum не const."),
        note("<strong>Об’єднання літералів.</strong> <code>type Status = 'open' | 'closed'</code> не створює об’єкта і збігається з текстом у JSON. Якщо потрібні імена, поруч оголошують <code>const Status = { Open: 'open', Closed: 'closed' } as const</code>."),
      ]
    ),

    lesson(
      "Сумісність",
      "Структурна сумісність",
      "Типи · підтип",
      "Сумісність за формою",
      "TypeScript порівнює поля, а не ім’я типу. Якщо в об’єкта є всі потрібні поля з потрібними типами, його можна передати в функцію.",
      [
        p("Інтерфейс <code>Named</code> вимагає поле <code>name</code>. Об’єкт <code>Person</code> має <code>name</code> і ще <code>age</code>. Його можна записати в змінну типу <code>Named</code>. Зайве поле <code>age</code> не заважає. Навпаки не вийде: у <code>Named</code> немає <code>age</code>, тож він не є <code>Person</code>."),
        p("Якщо об’єкт написаний прямо в виклику, зайве поле стає помилкою. Так компілятор ловить друкарську помилку, наприклад <code>nmae</code> замість <code>name</code>. Якщо той самий об’єкт спочатку покласти в змінну, зайве поле вже не помилка."),
        p("Функцію з меншою кількістю параметрів можна передати туди, де параметрів більше. Зайві аргументи вона просто не читає. Результат функції може бути вужчим за обіцяний. Параметр — навпаки. Функція, яка приймає лише <code>Dog</code>, не підходить туди, де можуть передати будь-який <code>Animal</code>."),
        code("shape.ts", [
          "interface Named { name: string }",
          "interface Person { name: string; age: number }",
          "",
          "const person: Person = { name: 'Ira', age: 20 };",
          "const named: Named = person;",
          "",
          "function greet(x: Named): string {",
          "  return x.name;",
          "}",
          "",
          "greet(person);",
          "const saved = { name: 'Ira', age: 20, extra: true };",
          "greet(saved);",
          "",
          "type Handler = (a: string, b: number) => void;",
          "const short: Handler = (a) => { console.log(a); };",
        ], "greet({ name: 'Ira', age: 20 }) — помилка зайвого поля. greet(saved) — ні, літерал уже не свіжий. short ігнорує другий параметр, це дозволено."),
      ]
    ),

    lesson(
      "Сумісність",
      "unknown і never",
      "Типи · межі",
      "unknown і never",
      "<code>unknown</code> приймає будь-яке значення, але нічого з ним не дає робити без перевірки. <code>never</code> означає, що такого значення не буває.",
      [
        p("<code>unknown</code> ставлять даним, які прийшли ззовні: результат <code>JSON.parse</code>, текст із <code>localStorage</code>, повідомлення <code>postMessage</code>. Прочитати поле в <code>unknown</code> не можна. Спочатку перевіряють вид значення через <code>typeof</code> або власну функцію."),
        p("Тип <code>object</code> означає «це не простий тип»: не рядок, не число і не <code>boolean</code>. Порожні фігурні дужки <code>{}</code> означають майже все, крім <code>null</code> і <code>undefined</code>. Ними публічні параметри не позначають."),
        p("<code>never</code> з’являється там, де варіантів не лишилось. Наприклад, <code>string &amp; number</code> неможливий, тому це <code>never</code>. У <code>switch</code>, коли всі гілки вже написані, залишок теж має тип <code>never</code>. Якщо додати новий варіант і забути гілку, присвоєння в <code>never</code> стане помилкою. Так перевіряють, що розбір повний."),
        p("<code>string | never</code> спрощується до <code>string</code>. Порожня частина нічого не додає."),
        code("lattice.ts", [
          "function parse(raw: string): unknown {",
          "  return JSON.parse(raw);",
          "}",
          "",
          "function assertNever(x: never): never {",
          "  throw new Error('нерозглянутий варіант');",
          "}",
          "",
          "type Collapsed = string | never;",
          "type Empty = string & number;",
          "",
          "type OnlyStrings<T> = T extends string ? T : never;",
          "type Left = OnlyStrings<'a' | 1 | 'b'>;",
        ], "Collapsed — це string. Empty має тип never, бо рядок не може одночасно бути числом. Left лишає лише «a» і «b»."),
      ]
    ),

    lesson(
      "Сумісність",
      "any і unknown",
      "Типи · any",
      "Чому any вимикає перевірку",
      "<code>any</code> вимикає перевірку для цього значення. Його можна читати, викликати і класти куди завгодно. Помилка тоді з’являється вже під час запуску.",
      [
        p("<code>value.foo.bar()</code> з типом <code>any</code> компілюється навіть тоді, коли <code>value</code> дорівнює <code>null</code>. Результат такої операції часто теж стає <code>any</code>, і перевірка зникає в наступних рядках."),
        p("<code>JSON.parse</code> у стандартних типах оголошений як <code>any</code>. Одразу після виклику результат записують в <code>unknown</code>. Тоді поле вже не прочитати без перевірки."),
        p("<code>unknown</code> змушує довести форму. Для цього підходять:"),
        col([
          "<code>typeof</code>",
          "<code>instanceof</code>",
          "порівняння з <code>null</code>",
          "власний захисник типу",
        ]),
        p("Для даних із мережі беруть <code>unknown</code>, а не готову назву інтерфейсу. Інтерфейс існує лише під час перевірки і не дивиться на байти відповіді."),
        code("parse.ts", [
          "function readAny(raw: string): any {",
          "  return JSON.parse(raw);",
          "}",
          "",
          "const loose = readAny('{}');",
          "loose.foo.bar();",
          "",
          "function read(raw: string): unknown {",
          "  return JSON.parse(raw);",
          "}",
          "",
          "const value = read('{}');",
          "if (typeof value === 'object' && value !== null && 'id' in value) {",
          "  const record = value as Record<string, unknown>;",
          "  const id = record.id;",
          "}",
        ], "loose.foo.bar() компілюється і впаде в браузері, якщо поля foo немає. value.foo не компілюється, доки форму не перевірять."),
        note("<strong>Коли any доречний.</strong> На стику зі старим JavaScript, тип якого ще не описали. У результаті функції, якою користуються інші, <code>any</code> не повертають: перевірка зникне і в них."),
      ]
    ),

    lesson(
      "Композиція",
      "Union і intersection",
      "Типи · | та &",
      "Об’єднання і перетин",
      "Знак <code>|</code> означає «один із типів». Знак <code>&amp;</code> означає «обидва типи одразу».",
      [
        p("У <code>string | number</code> значення є або рядком, або числом. Поки невідомо, який саме варіант, можна робити лише те, що дозволено обом. <code>toUpperCase</code> викликати не можна. Після <code>typeof id === 'string'</code> у цій гілці лишається рядок, і метод уже доступний."),
        p("Перетин <code>Named &amp; Timestamped</code> вимагає поля з обох типів. Якщо одне поле в двох типах несумісне, воно стає <code>never</code>, і таке значення не зібрати. <code>string &amp; number</code> одразу <code>never</code>."),
        p("Перетин двох функцій працює як кілька варіантів виклику. Функцію можна викликати і з рядком, і з числом, а тип результату залежить від аргумента. Порядок членів у <code>|</code> і <code>&amp;</code> не важливий."),
        code("compose.ts", [
          "type Id = string | number;",
          "",
          "function label(id: Id): string {",
          "  if (typeof id === 'string') return id.toUpperCase();",
          "  return '#' + id.toFixed(0);",
          "}",
          "",
          "type Named = { name: string };",
          "type Timestamped = { createdAt: Date };",
          "type Row = Named & Timestamped;",
          "",
          "const row: Row = { name: 'Ada', createdAt: new Date() };",
          "",
          "type Both =",
          "  & ((x: string) => number)",
          "  & ((x: number) => string);",
        ], "label викликає toUpperCase лише після перевірки, що id — рядок. Row вимагає і name, і createdAt."),
      ]
    ),

    lesson(
      "Композиція",
      "Дискримінант",
      "Типи · вичерпність",
      "Дискримінантне об’єднання",
      "Це об’єднання об’єктів зі спільним полем, у кожного варіанта своє значення цього поля. Після <code>switch</code> компілятор знає, які інші поля доступні.",
      [
        p("Спільне поле зазвичай називають так:"),
        col([
          "<code>kind</code>",
          "<code>type</code>",
          "<code>status</code>",
        ]),
        p("У кола воно дорівнює <code>'circle'</code>, у прямокутника — <code>'rect'</code>. У гілці <code>'circle'</code> є <code>radius</code>. У гілці <code>'rect'</code> є <code>width</code> і <code>height</code>. Поза гілкою цих полів немає, бо вони є не в кожному варіанті."),
        p("Набір необов’язкових полів <code>{ radius?: number; width?: number }</code> так не працює. Компілятор не знає, які поля мають бути разом."),
        p("Якщо в <code>switch</code> немає гілки, а функція має повернути <code>number</code>, компіляція падає. Гілка <code>default</code>, яка повертає нуль, цю помилку ховає: новий варіант мовчки отримає нуль. Рядок <code>const exhaustive: never = shape</code> у <code>default</code> повертає перевірку. Поки всі варіанти розібрані, тип <code>shape</code> там <code>never</code>, і рядок компілюється. Новий варіант, наприклад <code>'poly'</code>, у <code>never</code> не входить, і цей рядок стає помилкою."),
        code("shape.ts", [
          "type Shape =",
          "  | { kind: 'circle'; radius: number }",
          "  | { kind: 'rect'; width: number; height: number }",
          "  | { kind: 'line'; x1: number; y1: number; x2: number; y2: number };",
          "",
          "function area(shape: Shape): number {",
          "  switch (shape.kind) {",
          "    case 'circle':",
          "      return Math.PI * shape.radius ** 2;",
          "    case 'rect':",
          "      return shape.width * shape.height;",
          "    case 'line':",
          "      return 0;",
          "    default: {",
          "      const exhaustive: never = shape;",
          "      return exhaustive;",
          "    }",
          "  }",
          "}",
        ], "У гілці circle поле radius має тип number. Якщо додати kind: 'poly' і не написати гілку, рядок exhaustive стане помилкою."),
      ]
    ),

    lesson(
      "Композиція",
      "Звуження",
      "Типи · контроль потоку",
      "Звуження типу",
      "Після перевірки компілятор звужує тип змінної всередині гілки.",
      [
        col([
          "<code>typeof</code> — вид простого значення.",
          "<code>instanceof</code> — чи створений об’єкт цим класом.",
          "<code>in</code> — чи є в об’єкта таке поле.",
        ]),
        p("<code>typeof</code> повертає один із цих рядків:"),
        col([
          "<code>'string'</code>",
          "<code>'number'</code>",
          "<code>'boolean'</code>",
          "<code>'bigint'</code>",
          "<code>'symbol'</code>",
          "<code>'undefined'</code>",
          "<code>'function'</code>",
          "<code>'object'</code>",
        ]),
        p("Після <code>typeof id === 'string'</code> у гілці <code>id</code> має тип <code>string</code>. <code>typeof null</code> у JavaScript дорівнює <code>'object'</code>, тому <code>null</code> перевіряють окремо: <code>id === null</code>."),
        p("<code>instanceof</code> перевіряє, чи створений об’єкт цим класом. Після <code>pet instanceof Dog</code> у гілці доступний <code>bark</code>. Інтерфейс під час запуску не існує, тому <code>instanceof</code> для нього написати не можна. Для інтерфейсу пишуть власну функцію-перевірку."),
        p("Оператор <code>in</code> перевіряє, чи є поле. <code>'radius' in shape</code> лишає ті варіанти об’єднання, де це поле є. Порівняння <code>shape.kind === 'circle'</code> точніше: воно дивиться на значення, а не лише на наявність ключа. Умова <code>if (value)</code> відкидає такі значення:"),
        col([
          "<code>null</code>",
          "<code>undefined</code>",
          "<code>0</code>",
          "<code>''</code>",
          "<code>false</code>",
        ]),
        p("Якщо порожній рядок є нормальним значенням, порівнюють саме з <code>undefined</code>."),
        code("narrow.ts", [
          "type Id = string | number | null;",
          "",
          "function text(id: Id): string {",
          "  if (id === null) return 'немає';",
          "  if (typeof id === 'string') return id;",
          "  return String(id);",
          "}",
          "",
          "class Dog { bark(): void {} }",
          "class Cat { meow(): void {} }",
          "",
          "function speak(pet: Dog | Cat): void {",
          "  if (pet instanceof Dog) pet.bark();",
          "  else pet.meow();",
          "}",
          "",
          "function radiusOf(shape: { radius?: number; width?: number }): number {",
          "  if ('radius' in shape && typeof shape.radius === 'number') {",
          "    return shape.radius;",
          "  }",
          "  return 0;",
          "}",
        ], "Після instanceof Dog доступний bark(). У else компілятор уже знає, що це Cat."),
      ]
    ),

    lesson(
      "Композиція",
      "Type guard і asserts",
      "Типи · зовнішня форма",
      "Захисник типу і asserts",
      "Захисник типу — функція, яка повертає <code>true</code> або <code>false</code> і звужує тип в <code>if</code>. <code>asserts</code> нічого не повертає: або кидає помилку, або після виклику тип уже звужений.",
      [
        p("Запис <code>pet is Dog</code> у типі результату каже компілятору: якщо функція повернула <code>true</code>, аргумент є <code>Dog</code>. У <code>else</code> цей варіант з об’єднання зникає. Компілятор не перевіряє, чи тіло функції справді дивиться на потрібні поля. Якщо вона поверне <code>true</code> для кота, помилка вилізе вже під час запуску."),
        p("<code>asserts pet is Dog</code> використовують, коли невдалу перевірку треба перервати помилкою. Після успішного виклику <code>pet</code> має тип <code>Dog</code> до кінця блоку. Форма <code>asserts condition</code> підтверджує саму умову. Після <code>assert(user !== null, 'немає')</code> змінна <code>user</code> уже без <code>null</code>."),
        p("Дані з <code>JSON.parse</code> спочатку мають тип <code>unknown</code>. Потім їх пропускають через <code>isUser</code> або <code>assertUser</code>. Приведення <code>as Record&lt;string, unknown&gt;</code> допустиме після перевірки, що значення є об’єктом і не <code>null</code>. Кожне поле, наприклад <code>id</code>, перевіряють окремо. Запис <code>as User</code> одразу цю перевірку пропускає."),
        code("guard.ts", [
          "type Pet = { kind: 'dog'; name: string } | { kind: 'cat'; name: string };",
          "",
          "function isDog(pet: Pet): pet is Extract<Pet, { kind: 'dog' }> {",
          "  return pet.kind === 'dog';",
          "}",
          "",
          "function assertDog(pet: Pet): asserts pet is Extract<Pet, { kind: 'dog' }> {",
          "  if (pet.kind !== 'dog') throw new Error('не собака');",
          "}",
          "",
          "function isUser(value: unknown): value is { id: string; name: string } {",
          "  if (typeof value !== 'object' || value === null) return false;",
          "  const record = value as Record<string, unknown>;",
          "  return typeof record.id === 'string' && typeof record.name === 'string';",
          "}",
          "",
          "function assert(condition: unknown, message: string): asserts condition {",
          "  if (!condition) throw new Error(message);",
          "}",
        ], "isDog повертає true або false і не кидає помилку. assertDog або кидає помилку, або після виклику pet уже собака. isUser перевіряє JSON, бо інтерфейс під час запуску не існує."),
        note("<strong>Extract</strong> залишає з об’єднання лише ті варіанти, які підходять під заданий тип. Тут він замінює окремий інтерфейс собаки."),
      ]
    ),

    lesson(
      "Композиція",
      "as і as const",
      "Типи · приведення",
      "Приведення as і as const",
      "<code>as</code> просить компілятор вважати вираз іншим типом. Значення в пам’яті він не змінює і не перевіряє.",
      [
        p("Приведення дозволене, коли типи хоч трохи схожі. Запис <code>as unknown as User</code> обходить і цю перевірку. Жоден із цих записів не дивиться на поля під час запуску."),
        p("<code>document.querySelector</code> повертає <code>Element | null</code>. Приведення <code>as HTMLInputElement</code> прибирає і <code>null</code>, і перевірку тега. Якщо елемента немає, програма впаде на читанні <code>value</code>. Перевірка <code>instanceof HTMLInputElement</code> безпечніша: клас елемента в браузері справді є."),
        p("<code>as const</code> зберігає точні літерали і додає <code>readonly</code>. Об’єкт <code>{ x: 1, y: 2 } as const</code> має тип <code>{ readonly x: 1; readonly y: 2 }</code>. Це не <code>Object.freeze</code>. Інший код із ширшим типом може змінити той самий об’єкт."),
        p("Оператор <code>satisfies</code> перевіряє, що значення підходить під тип, і лишає вузький виведений тип. <code>as</code> замінює тип на написаний. Тому після <code>satisfies</code> ключ <code>red</code> лишається масивом чисел, і в нього можна викликати методи масиву."),
        code("assert.ts", [
          "const node = document.querySelector('#name');",
          "if (node instanceof HTMLInputElement) node.value = 'ok';",
          "",
          "const forced = document.querySelector('#name') as HTMLInputElement;",
          "",
          "const point = { x: 1, y: 2 } as const;",
          "const roles = ['admin', 'user'] as const;",
          "type Role = (typeof roles)[number];",
          "",
          "const palette = {",
          "  red: [255, 0, 0],",
          "  green: '#00ff00',",
          "} satisfies Record<string, string | readonly [number, number, number]>;",
          "",
          "const red = palette.red[0];",
        ], "forced може бути null під час запуску. point.x має точний тип 1. red лишається числом, бо satisfies не замінює тип на загальний Record."),
        note("<strong>Коли as доречний.</strong> Після перевірки, яку компілятор не вміє виразити сам. Подвійне приведення через <code>unknown</code> обходить перевірку, тому його лишають лише з коротким поясненням у коді."),
      ]
    ),

    lesson(
      "Узагальнення",
      "Дженерики",
      "Типи · параметр T",
      "Параметр типу",
      "<code>T</code> зв’язує тип аргумента і тип результату. <code>identity(1)</code> отримує <code>T = number</code>, і результат теж <code>number</code>.",
      [
        p("Функція <code>&lt;T&gt;(value: T) =&gt; T</code> повертає те саме, що отримала. Інтерфейс <code>Container&lt;T&gt;</code> зберігає <code>T</code> у полі. Клас <code>Stack&lt;T&gt;</code> приймає <code>T</code> в <code>push</code> і повертає <code>T | undefined</code> з <code>pop</code>."),
        p("<code>Stack&lt;string&gt;</code> і <code>Stack&lt;number&gt;</code> — різні типи. Один не можна записати в інший. Інакше в стек рядків можна було б покласти число."),
        p("Другий параметр може мати значення за замовчуванням: <code>ApiResponse&lt;T, E = string&gt;</code>. Якщо <code>E</code> не написати, помилка буде рядком. Тип зазвичай виводиться з аргументів. Якщо аргументів немає, його пишуть явно: <code>identity&lt;string&gt;('a')</code>."),
        p("Запис <code>&lt;const T&gt;</code> просить зберегти точний літерал, ніби перед значенням стоїть <code>as const</code>. Сам параметр <code>T</code> після компіляції зникає. Окремого класу <code>Stack&lt;string&gt;</code> у JavaScript немає. Перевірити <code>T</code> через <code>instanceof</code> не можна."),
        code("box.ts", [
          "function identity<T>(value: T): T {",
          "  return value;",
          "}",
          "",
          "function identityConst<const T>(value: T): T {",
          "  return value;",
          "}",
          "",
          "interface Container<T> { value: T }",
          "",
          "class Stack<T> {",
          "  private items: T[] = [];",
          "  push(item: T): void { this.items.push(item); }",
          "  pop(): T | undefined { return this.items.pop(); }",
          "}",
          "",
          "type ApiResponse<T, E = string> =",
          "  | { ok: true; data: T }",
          "  | { ok: false; error: E };",
        ], "identity('a') повертає string. identityConst('a') повертає точний текст «a». pop() може нічого не знайти, тому в типі є undefined."),
      ]
    ),

    lesson(
      "Узагальнення",
      "Обмеження extends",
      "Типи · межа T",
      "Обмеження T extends",
      "<code>T extends string</code> означає, що <code>T</code> є рядком або конкретним текстом на кшталт <code>'admin'</code>. Всередині функції вже можна викликати методи рядка. Число передати не можна.",
      [
        p("Межа — це тип, під який має підійти аргумент. <code>T extends { length: number }</code> приймає рядок, масив і будь-який об’єкт із полем <code>length</code>. Це перевірка форми, а не наслідування класу."),
        p("<code>K extends keyof T</code> дозволяє передати лише ім’я поля, яке в об’єкті є. Функція повертає тип саме цього поля. Без межі вираз <code>obj[key]</code> не компілюється, бо ключ може бути чим завгодно."),
        p("Межу ставлять під ту операцію, яка потрібна в тілі. Занадто широка межа, наприклад просто <code>object</code>, знову змушує писати <code>as</code> всередині функції."),
        code("bounds.ts", [
          "function len<T extends { length: number }>(value: T): number {",
          "  return value.length;",
          "}",
          "",
          "len('abc');",
          "len([1, 2]);",
          "",
          "function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {",
          "  return obj[key];",
          "}",
          "",
          "const user = { id: 'u1', age: 20 };",
          "const age = pluck(user, 'age');",
        ], "len(1) — помилка: у числа немає length. age має тип number, бо ключ визначився як «age»."),
      ]
    ),

    lesson(
      "Узагальнення",
      "keyof і індекс",
      "Типи · ключі",
      "keyof і тип поля",
      "<code>keyof Account</code> — це об’єднання імен полів: <code>'id' | 'name' | 'age'</code>. Запис <code>Account['name']</code> дає тип цього поля, тут <code>string</code>.",
      [
        p("Якщо взяти кілька ключів, тип теж стає об’єднанням. <code>Account['id' | 'age']</code> — це <code>string | number</code>. <code>T[keyof T]</code> — тип будь-якого значення в об’єкті."),
        p("Підпис <code>{ [key: string]: number }</code> дозволяє будь-який рядковий ключ. <code>keyof</code> такого типу включає <code>string</code> і <code>number</code>, бо JavaScript перетворює числовий ключ на рядок."),
        p("Читати <code>obj[key]</code> безпечно, коли <code>key</code> має тип <code>keyof typeof obj</code>. Звичайний рядок іззовні таким ключем не є, доки його не перевірять. Прапорець <code>noUncheckedIndexedAccess</code> додає <code>undefined</code> до читання за довільним індексом."),
        code("keys.ts", [
          "interface Account { id: string; name: string; age: number }",
          "",
          "type AccountKey = keyof Account;",
          "type AccountName = Account['name'];",
          "type ValueOf<T> = T[keyof T];",
          "",
          "function get<T, K extends keyof T>(obj: T, key: K): T[K] {",
          "  return obj[key];",
          "}",
          "",
          "const account: Account = { id: 'u', name: 'Ira', age: 20 };",
          "const name = get(account, 'name');",
          "",
          "interface Dict { [key: string]: number }",
          "type DictKey = keyof Dict;",
        ], "AccountKey — це «id» | «name» | «age». name у функції get має тип string."),
      ]
    ),

    lesson(
      "Узагальнення",
      "Перевантаження",
      "Типи · кілька сигнатур",
      "Перевантаження",
      "Перевантаження — це кілька заголовків однієї функції. Кожен заголовок описує свій виклик і свій результат.",
      [
        p("Точні варіанти пишуть першими. <code>createElement('a')</code> повертає посилання, <code>createElement('div')</code> повертає блок, будь-який інший рядок повертає загальний елемент. Останній підпис, той що з тілом, викликач не бачить. Тіло має прийняти всі варіанти і повернути те, що обіцяє кожен заголовок."),
        p("Функція вищого порядку приймає іншу функцію або повертає її. <code>mapItems</code> зв’язує тип елемента <code>T</code> і тип, який повертає колбек. <code>pipe</code> з’єднує дві функції: результат першої має підійти в аргумент другої."),
        p("Перевантаження не потрібне, якщо вистачає одного об’єднання або дискримінанта. Всередині тіла компілятор бачить лише загальний підпис реалізації, а не окремі заголовки."),
        code("over.ts", [
          "function createElement(tag: 'a'): HTMLAnchorElement;",
          "function createElement(tag: 'div'): HTMLDivElement;",
          "function createElement(tag: string): HTMLElement;",
          "function createElement(tag: string): HTMLElement {",
          "  return document.createElement(tag);",
          "}",
          "",
          "const link = createElement('a');",
          "",
          "function mapItems<T, U>(",
          "  items: readonly T[],",
          "  fn: (item: T, index: number) => U,",
          "): U[] {",
          "  return items.map(fn);",
          "}",
          "",
          "function pipe<A, B, C>(ab: (a: A) => B, bc: (b: B) => C): (a: A) => C {",
          "  return (a) => bc(ab(a));",
          "}",
        ], "link має тип HTMLAnchorElement. mapItems бере тип результату з колбека."),
      ]
    ),

    lesson(
      "Узагальнення",
      "Класи",
      "Типи · клас",
      "Клас задає поля, конструктор і методи",
      "Клас описує, як створити об’єкт через <code>new</code>. Поля і параметри конструктора мають типи так само, як звичайні змінні.",
      [
        p("<code>public</code> поле видно скрізь. <code>private</code> видно лише всередині цього класу. <code>protected</code> видно в класі і в нащадках. Слово <code>private</code> перевіряє лише компілятор. Після збірки поле все одно є в об’єкті. Справжнє приховане поле JavaScript пишуть із <code>#</code>."),
        p("Клас може сказати <code>implements User</code>. Тоді він зобов’язаний мати всі поля інтерфейсу. Нащадок пишуть через <code>extends</code>. Метод нащадка має приймати ті самі параметри, що й метод батька, або ширші."),
        code("account.ts", [
          "interface Named { name: string }",
          "",
          "class Account implements Named {",
          "  readonly id: string;",
          "  name: string;",
          "  private balance = 0;",
          "",
          "  constructor(id: string, name: string) {",
          "    this.id = id;",
          "    this.name = name;",
          "  }",
          "",
          "  deposit(amount: number): void {",
          "    this.balance += amount;",
          "  }",
          "}",
          "",
          "const account = new Account('u1', 'Олена');",
        ], "account.name доступне ззовні. account.balance — помилка компіляції, бо поле private."),
      ]
    ),

    lesson(
      "Узагальнення",
      "Абстракція і API",
      "Типи · спільний код",
      "Абстрактний клас і типізована шина",
      "Абстрактний клас містить готові методи і методи без тіла. Нащадок зобов’язаний ці методи написати. Створити сам абстрактний клас через <code>new</code> не можна.",
      [
        p("<code>Repository&lt;T&gt;</code> вимагає, щоб <code>T</code> мав поле <code>id</code>. Метод <code>findById</code> абстрактний. Метод <code>requireById</code> уже написаний: якщо запису немає, він кидає помилку, інакше повертає <code>T</code> без <code>null</code>."),
        p("Шина <code>Emitter&lt;Events&gt;</code> пов’язує ім’я події з формою даних. Якщо подія називається <code>'save'</code>, обробник отримує <code>{ id: string }</code>, і <code>emit</code> приймає саме цей об’єкт. Іншу форму туди передати не можна."),
        p("<code>on</code> повертає функцію, яка знімає обробник. Список обробників створюють, коли приходить перший. У <code>emit</code> порожній список підставляють через <code>?? []</code>, якщо на цю подію ще ніхто не підписався."),
        code("api.ts", [
          "abstract class Repository<T extends { id: string }> {",
          "  abstract findById(id: string): Promise<T | null>;",
          "  async requireById(id: string): Promise<T> {",
          "    const row = await this.findById(id);",
          "    if (row === null) throw new Error('немає запису ' + id);",
          "    return row;",
          "  }",
          "}",
          "",
          "class Emitter<Events extends Record<string, unknown>> {",
          "  private handlers: { [K in keyof Events]?: Array<(payload: Events[K]) => void> } = {};",
          "",
          "  on<K extends keyof Events>(event: K, handler: (payload: Events[K]) => void): () => void {",
          "    const list = this.handlers[event];",
          "    if (list) list.push(handler);",
          "    else this.handlers[event] = [handler];",
          "    return () => {",
          "      const current = this.handlers[event];",
          "      if (!current) return;",
          "      this.handlers[event] = current.filter((item) => item !== handler);",
          "    };",
          "  }",
          "",
          "  emit<K extends keyof Events>(event: K, payload: Events[K]): void {",
          "    for (const handler of this.handlers[event] ?? []) handler(payload);",
          "  }",
          "}",
        ], "emit('save', { id: '1' }) підходить лише тоді, коли подія save містить id. requireById повертає знайдений запис уже без null."),
      ]
    ),

    lesson(
      "Побудова",
      "Утиліти типів",
      "Типи · стандартна бібліотека",
      "Готові утиліти",
      "Ці типи не змінюють значення. Вони будують новий тип об’єкта з полів уже наявного типу.",
      [
        table(
          ["Тип", "Що отримують", "Ескіз визначення"],
          [
            ["<code>Partial&lt;T&gt;</code>", "Усі поля необов’язкові", "<code>{ [K in keyof T]?: T[K] }</code>"],
            ["<code>Required&lt;T&gt;</code>", "Усі поля обов’язкові", "<code>{ [K in keyof T]-?: T[K] }</code>"],
            ["<code>Readonly&lt;T&gt;</code>", "Усі поля лише для читання", "<code>{ readonly [K in keyof T]: T[K] }</code>"],
            ["<code>Pick&lt;T, K&gt;</code>", "Лише обрані ключі", "<code>{ [P in K]: T[P] }</code>"],
            ["<code>Omit&lt;T, K&gt;</code>", "Усі ключі, крім обраних", "<code>Pick&lt;T, Exclude&lt;keyof T, K&gt;&gt;</code>"],
            ["<code>Record&lt;K, V&gt;</code>", "Словник з ключами K і значенням V", "<code>{ [P in K]: V }</code>"],
          ]
        ),
        p("<code>Pick</code> і <code>Omit</code> приймають лише ключі, які в типі є. <code>Record&lt;string, User&gt;</code> — об’єкт, де будь-який рядок веде до <code>User</code>. <code>Record&lt;'open' | 'closed', number&gt;</code> вимагає обидва ключі. <code>Partial</code> робить необов’язковим лише перший рівень. Вкладені об’єкти обробляє <code>DeepPartial</code>."),
        p("Ще кілька готових імен працюють з об’єднаннями і функціями. Це імена з бібліотеки типів."),
        col([
          "<code>Exclude</code> — прибирає з об’єднання варіанти, які підходять під другий тип.",
          "<code>Extract</code> — лишає лише варіанти, які підходять під другий тип.",
          "<code>NonNullable</code> — прибирає <code>null</code> і <code>undefined</code>.",
          "<code>ReturnType</code> — тип результату функції.",
          "<code>Parameters</code> — типи аргументів функції.",
        ]),
        code("util.ts", [
          "interface User { id: string; name: string; email?: string }",
          "",
          "type Preview = Pick<User, 'id' | 'name'>;",
          "type Draft = Partial<User>;",
          "type StrictUser = Required<User>;",
          "type NoEmail = Omit<User, 'email'>;",
          "type ById = Record<string, User>;",
          "",
          "type MyOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;",
          "type MyReturn<T extends (...args: never[]) => unknown> =",
          "  T extends (...args: never[]) => infer R ? R : never;",
        ], "Draft дозволяє порожній об’єкт. StrictUser вимагає email як string. Preview містить лише id і name."),
      ]
    ),

    lesson(
      "Побудова",
      "Маповані типи",
      "Типи · in keyof",
      "Новий тип з ключів старого",
      "Запис <code>{ [P in keyof T]: T[P] }</code> проходить кожен ключ і ставить йому тип.",
      [
        p("Так зібрані ці типи:"),
        col([
          "<code>Partial</code>",
          "<code>Required</code>",
          "<code>Readonly</code>",
        ]),
        p("Знак <code>?</code> робить поле необов’язковим. <code>-?</code> знову робить його обов’язковим. <code>readonly</code> забороняє запис. <code>-readonly</code> дозвіл повертає. Це зміна типу, не самого об’єкта в пам’яті."),
        p("Ключ можна перейменувати через <code>as</code>. Шаблон <code>`get${Capitalize&lt;string &amp; K&gt;}`</code> з <code>id</code> робить <code>getId</code>. Якщо в <code>as</code> вийде <code>never</code>, це поле зникає. Так лишають лише рядкові поля."),
        p("Коли обходять саме <code>keyof T</code>, <code>readonly</code> і <code>?</code> зі старого типу зберігаються, доки їх не змінити. Обхід довільного списку ключів, як у <code>Record</code>, ці позначки не копіює. Вкладені об’єкти самі не обходяться. Для цього тип викликають знову всередині поля."),
        code("mapped.ts", [
          "type Flags<T> = { [K in keyof T]: boolean };",
          "",
          "type Mutable<T> = { -readonly [K in keyof T]: T[K] };",
          "type Concrete<T> = { [K in keyof T]-?: T[K] };",
          "",
          "type Getters<T> = {",
          "  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];",
          "};",
          "",
          "type OnlyStrings<T> = {",
          "  [K in keyof T as T[K] extends string ? K : never]: T[K];",
          "};",
          "",
          "interface Account { id: string; name: string; age: number }",
          "type AccountGetters = Getters<Account>;",
        ], "У AccountGetters є getId, getName і getAge. OnlyStrings лишає id і name, бо age — число."),
      ]
    ),

    lesson(
      "Побудова",
      "Умовні типи",
      "Типи · extends ? :",
      "Умова для типів",
      "Запис <code>T extends U ? X : Y</code> обирає тип. Це не оператор JavaScript і під час запуску не виконується.",
      [
        p("<code>extends</code> тут означає «чи підходить лівий тип під правий». Якщо так, результат — гілка після <code>?</code>. Якщо ні — гілка після <code>:</code>. <code>IsString&lt;'a'&gt;</code> дає тип <code>true</code>. <code>IsString&lt;number&gt;</code> дає тип <code>false</code>."),
        p("Якщо в <code>T</code> передати об’єднання, перевірка йде по кожному варіанту окремо. Результати знову збираються в об’єднання. Щоб перевірити об’єднання цілком, його огортають у кортеж: <code>[T] extends [U]</code>."),
        p("Умовний тип може викликати сам себе. Так написані <code>DeepPartial</code>, розбір рядка і додавання через кортежі. Дуже глибока рекурсія сповільнює перевірку файлів, які цей тип імпортують."),
        code("cond.ts", [
          "type IsString<T> = T extends string ? true : false;",
          "",
          "type A = IsString<'a'>;",
          "type B = IsString<number>;",
          "",
          "type Flatten<T> = T extends Array<infer U> ? U : T;",
          "type Item = Flatten<string[]>;",
          "type Same = Flatten<number>;",
          "",
          "type NonNullable<T> = T extends null | undefined ? never : T;",
        ], "A має тип true, B — false. Item — string, Same — number. NonNullable прибирає null і undefined."),
      ]
    ),

    lesson(
      "Побудова",
      "infer",
      "Типи · виведення",
      "Виведення infer",
      "<code>infer</code> дає ім’я шматку типу всередині умови <code>extends</code>. Якщо форма підійшла, це ім’я можна використати в гілці після <code>?</code>.",
      [
        p("Власний <code>ReturnType</code> читається так. Якщо <code>T</code> є функцією, назви її результат <code>R</code> і поверни <code>R</code>. Інакше результат <code>never</code>. Так само дістають елемент масиву, значення з <code>Promise</code> і перший аргумент функції."),
        p("В одному <code>infer</code> зазвичай беруть одне місце: результат, елемент, поле або частину рядка. З TypeScript 4.7 можна додати межу: <code>infer D extends number</code>. Тоді з тексту <code>'7'</code> виходить числовий тип <code>7</code>, а з тексту <code>'x'</code> — <code>never</code>."),
        code("infer.ts", [
          "type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never;",
          "",
          "type ElementOf<T> = T extends readonly (infer E)[] ? E : never;",
          "",
          "type PromiseValue<T> = T extends Promise<infer V> ? PromiseValue<V> : T;",
          "",
          "type FirstArg<T> = T extends (first: infer A, ...rest: never[]) => unknown ? A : never;",
          "",
          "type DigitOf<S extends string> = S extends `${infer D extends number}` ? D : never;",
          "",
          "type N = MyReturnType<() => number>;",
          "type E = ElementOf<Array<string>>;",
          "type P = PromiseValue<Promise<Promise<number>>>;",
          "type D = DigitOf<'7'>;",
        ], "N — number, E — string, P — number, D — число 7. DigitOf від тексту «x» дає never."),
      ]
    ),

    lesson(
      "Побудова",
      "Розподіл union",
      "Типи · голий параметр",
      "Розподіл об’єднання",
      "Якщо умову написано для голого <code>T</code>, об’єднання розкладається на частини. <code>ToArray&lt;string | number&gt;</code> стає <code>string[] | number[]</code>.",
      [
        p("Так працює <code>Exclude&lt;'a' | 'b' | 'c', 'a'&gt;</code>. Кожен текст порівнюють з <code>'a'</code>. Збіг замінюють на <code>never</code> і викидають. Лишається <code>'b' | 'c'</code>."),
        p("Щоб перевірити все об’єднання разом, параметр огортають у кортеж: <code>[T] extends [unknown] ? T[] : never</code>. Тоді <code>string | number</code> стає одним масивом <code>(string | number)[]</code>."),
        p("<code>never</code> — порожнє об’єднання. Розподіл по ньому не має жодної частини, тому <code>ToArray&lt;never&gt;</code> дорівнює <code>never</code>, а не <code>never[]</code>. Кортеж навколо <code>T</code> використовують і в <code>Paths</code>, і в <code>DeepReadonly</code>, щоб об’єднання не розклалося раніше, ніж потрібно."),
        code("dist.ts", [
          "type ToArray<T> = T extends unknown ? T[] : never;",
          "type Distributed = ToArray<string | number>;",
          "",
          "type ToArrayTogether<T> = [T] extends [unknown] ? T[] : never;",
          "type Together = ToArrayTogether<string | number>;",
          "",
          "type Empty = ToArray<never>;",
          "",
          "type MyExclude<T, U> = T extends U ? never : T;",
          "type Rest = MyExclude<'a' | 'b' | 'c', 'a'>;",
        ], "Distributed — це string[] або number[]. Together — один масив змішаного типу. Rest — «b» | «c»."),
      ]
    ),

    lesson(
      "Побудова",
      "Шаблонні рядки",
      "Типи · літерали",
      "Шаблонні рядкові типи",
      "З конкретних текстів можна зібрати нові тексти прямо в типі. <code>`on${Capitalize&lt;EventName&gt;}`</code> для <code>'click' | 'focus'</code> дає <code>'onClick' | 'onFocus'</code>.",
      [
        p("Це працює з точними літералами, а не з широким <code>string</code>. Для зміни регістру є такі типи:"),
        col([
          "<code>Uppercase</code> — усі літери великі.",
          "<code>Lowercase</code> — усі літери малі.",
          "<code>Capitalize</code> — перша літера велика.",
          "<code>Uncapitalize</code> — перша літера мала.",
        ]),
        p("У мапованому типі шаблон стає ім’ям поля. З <code>{ name: string; age: number }</code> виходять <code>onNameChange</code> і <code>onAgeChange</code>. Тип аргумента беруть зі старого поля."),
        p("У зворотний бік рядок ріжуть через <code>infer</code>. <code>`${infer Name}:${infer Type}`</code> ділить <code>'id:string'</code> на дві частини. Якщо склеїти десятки варіантів, типів стає дуже багато, і перевірка файлу сповільнюється."),
        code("tpl.ts", [
          "type EventName = 'click' | 'focus' | 'blur';",
          "type HandlerName = `on${Capitalize<EventName>}`;",
          "",
          "type PropChange<T> = {",
          "  [K in keyof T & string as `on${Capitalize<K>}Change`]: (value: T[K]) => void;",
          "};",
          "",
          "type CssUnit = `${'top' | 'left'}-${'px' | 'rem'}`;",
          "",
          "interface Form { name: string; age: number }",
          "type FormEvents = PropChange<Form>;",
        ], "HandlerName — це onClick, onFocus і onBlur. onAgeChange приймає number."),
      ]
    ),

    lesson(
      "Глибина",
      "Рекурсія типів",
      "Типи · вкладеність",
      "Рекурсивні типи",
      "<code>Partial</code> ставить <code>?</code> лише на першому рівні. <code>DeepPartial</code> і <code>DeepReadonly</code> повторюють те саме для вкладених полів.",
      [
        p("Спочатку тип перевіряють на просте значення або функцію і повертають як є. Інакше обхід зайде в службові поля функції, наприклад <code>bind</code>. Потім окремо обробляють масив, щоб змінити кожен елемент. Лише після цього обходять ключі об’єкта."),
        p("<code>Paths&lt;T&gt;</code> збирає шляхи для словника перекладів. Для рядка шлях закінчується на імені поля. Для вкладеного об’єкта до імені додають крапку і шляхи всередині. <code>NonNullable</code> прибирає <code>undefined</code> з необов’язкового поля, інакше шлях обірветься."),
        p("Кортеж після такого обходу стає звичайним масивом, позиції губляться. <code>Date</code> є об’єктом, і без окремої перевірки шлях зайде в його методи. Для словника, де в кінці рядки, наведеного типу досить."),
        code("deep.ts", [
          "type Primitive = string | number | boolean | bigint | symbol | null | undefined;",
          "",
          "type DeepReadonly<T> =",
          "  [T] extends [Primitive | ((...args: never[]) => unknown)] ? T :",
          "  T extends readonly (infer U)[] ? ReadonlyArray<DeepReadonly<U>> :",
          "  T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } :",
          "  T;",
          "",
          "type DeepPartial<T> =",
          "  [T] extends [Primitive | ((...args: never[]) => unknown)] ? T :",
          "  T extends readonly (infer U)[] ? Array<DeepPartial<U>> :",
          "  T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } :",
          "  T;",
          "",
          "type Leaf = Primitive | readonly unknown[] | ((...args: never[]) => unknown);",
          "",
          "type Paths<T> = [T] extends [Leaf] ? never : {",
          "  [K in keyof T & string]: [NonNullable<T[K]>] extends [Leaf]",
          "    ? K",
          "    : K | `${K}.${Paths<NonNullable<T[K]>>}`;",
          "}[keyof T & string];",
          "",
          "type Messages = { home: { title: string; subtitle: string }; cart: { empty: string } };",
          "type Key = Paths<Messages>;",
        ], "Key містить «home», «home.title», «home.subtitle», «cart» і «cart.empty»."),
      ]
    ),

    lesson(
      "Глибина",
      "Арифметика і URL",
      "Типи · обчислення",
      "Числа і розбір рядка на типах",
      "Типи не вміють додати число <code>2</code> до числа <code>3</code> напряму. Зате кортеж із двох елементів має довжину типу <code>2</code>. Склеїти два кортежі і прочитати довжину означає додати числа.",
      [
        p("<code>TupleOf&lt;N&gt;</code> додає елементи, доки довжина не стане <code>N</code>. <code>Add&lt;2, 3&gt;</code> має тип <code>5</code>. У змінну цього типу можна покласти лише <code>5</code>. <code>Sub&lt;5, 2&gt;</code> дає <code>3</code>. Якщо відняти більше, ніж є, результат <code>never</code>. Широкий тип <code>number</code>, без конкретного літерала, для цього не підходить."),
        p("Шлях ріжуть тим самим способом. <code>ParseParams</code> бере шматок до першого <code>/</code>. Якщо шматок має вигляд <code>:name</code>, з’являється поле <code>{ name: string }</code>. Звичайний текст, наприклад <code>user</code>, поля не додає. Хвіст розбирають знову."),
        p("Шлях <code>/user/:id/:tab</code> збирається в тип <code>{ id: string; tab: string }</code>. Порожній шматок від першого слеша нічого не додає. <code>Simplify</code> просить показати перетин одним об’єктом."),
        code("calc.ts", [
          "type TupleOf<N extends number, Acc extends unknown[] = []> =",
          "  Acc['length'] extends N ? Acc : TupleOf<N, [...Acc, unknown]>;",
          "",
          "type Add<A extends number, B extends number> =",
          "  [...TupleOf<A>, ...TupleOf<B>]['length'];",
          "",
          "type Sub<A extends number, B extends number> =",
          "  TupleOf<A> extends [...TupleOf<B>, ...infer Rest] ? Rest['length'] : never;",
          "",
          "type SegmentParams<Segment extends string> =",
          "  Segment extends `:${infer Name}` ? { [K in Name]: string } : {};",
          "",
          "type ParseParams<Path extends string> =",
          "  Path extends `${infer Segment}/${infer Rest}`",
          "    ? SegmentParams<Segment> & ParseParams<Rest>",
          "    : SegmentParams<Path>;",
          "",
          "type Simplify<T> = { [K in keyof T]: T[K] };",
          "type UserRoute = Simplify<ParseParams<'/user/:id/:tab'>>;",
          "",
          "const five: Add<2, 3> = 5;",
        ], "Add<2, 3> — це тип 5. Sub<2, 5> — never. UserRoute має поля id і tab."),
      ]
    ),

    lesson(
      "Глибина",
      "Варіантність",
      "Типи · напрямок підстановки",
      "Коли один тип можна підставити замість іншого",
      "Якщо значення лише віддають назовні, підтип можна поставити на місце загальнішого типу. Якщо значення приймають усередину, напрямок зворотний.",
      [
        cards([
          { tag: "out", title: "Коваріантність", text: "Тип лише виходить назовні, наприклад результат функції. Собака є твариною, тому функцію, яка повертає собаку, можна використати там, де чекають тварину." },
          { tag: "in", title: "Контраваріантність", text: "Тип лише входить у функцію. Функція, яка вміє прийняти будь-яку тварину, прийме і собаку. Функція, яка викликає <code>bark()</code>, будь-яку тварину не прийме." },
          { tag: "in out", title: "Інваріантність", text: "Тип і читають, і записують. <code>Box&lt;Dog&gt;</code> не є <code>Box&lt;Animal&gt;</code>. Інакше в коробку собак можна було б покласти кота." },
          { tag: "метод", title: "Біваріантність", text: "Параметр методу перевіряють в обидва боки. Тому <code>Dog[]</code> можна записати в <code>Animal[]</code>. Метод, який чекає собаку, при цьому теж проходить туди, де можуть передати будь-яку тварину." },
        ]),
        p("Масив у TypeScript дозволяють підставляти, хоча в нього ще й пишуть. <code>Dog[]</code> можна записати в <code>Animal[]</code>, а потім <code>push(new Cat())</code> теж компілюється. Під час запуску тип елемента ніхто не пам’ятає. Для колбека в публічному API краще писати стрілку <code>(animal: Animal) =&gt; void</code>, а не метод. Тоді вузький параметр <code>Dog</code> уже не пройде."),
        p("З TypeScript 4.7 напрямок пишуть на параметрі типу. Якщо тіло типу цьому суперечить, оголошення стає помилкою. У JavaScript ці слова не потрапляють."),
        col([
          "<code>out T</code> — значення лише виходить назовні.",
          "<code>in T</code> — значення лише входить.",
          "<code>in out T</code> — значення і читають, і записують.",
        ]),
        code("var.ts", [
          "class Animal { name = 'тварина'; }",
          "class Dog extends Animal { bark(): void {} }",
          "class Cat extends Animal { meow(): void {} }",
          "",
          "type Producer<out T> = () => T;",
          "type Consumer<in T> = (value: T) => void;",
          "type Box<in out T> = { get(): T; set(value: T): void };",
          "",
          "const dogs: Dog[] = [new Dog()];",
          "const animals: Animal[] = dogs;",
          "",
          "const feedAnimal = (animal: Animal) => { console.log(animal.name); };",
          "const feedDog: (dog: Dog) => void = feedAnimal;",
          "",
          "interface Listener { hear(animal: Animal): void }",
          "const viaMethod: Listener = { hear(dog: Dog) { dog.bark(); } };",
        ], "feedDog приймає функцію для будь-якої тварини. viaMethod компілюється, але впаде, якщо всередину передати Cat. animals.push(new Cat()) теж компілюється."),
      ]
    ),

    lesson(
      "Глибина",
      "Бренди",
      "Типи · номінальність",
      "Бренд відрізняє однакові рядки",
      "<code>UserId</code> і <code>OrderId</code> обидва є рядками, тому без додаткової мітки їх можна переплутати. Бренд додає до типу поле, якого у значенні немає.",
      [
        p("Форма така: <code>type UserId = string &amp; { readonly __brand: 'UserId' }</code>. Функція <code>loadUser</code> приймає лише цей тип. Звичайний рядок <code>'u_1'</code> не підходить. <code>OrderId</code> теж не підходить."),
        p("Мітку ставлять через <code>as UserId</code> у функції, яка вже перевірила формат рядка. У саме значення поле <code>__brand</code> не записують. Після компіляції лишається звичайний рядок. Надійніший ключ мітки — <code>unique symbol</code>. Бренд не перевіряє JSON. Рядок із мережі спочатку проходить функцію-перевірку, і лише потім отримує мітку."),
        code("brand.ts", [
          "type Brand<T, Name extends string> = T & { readonly __brand: Name };",
          "",
          "type UserId = Brand<string, 'UserId'>;",
          "type OrderId = Brand<string, 'OrderId'>;",
          "",
          "function makeUserId(raw: string): UserId {",
          "  if (!/^u_/.test(raw)) throw new Error('поганий UserId');",
          "  return raw as UserId;",
          "}",
          "",
          "function loadUser(id: UserId): void {",
          "  console.log(id);",
          "}",
          "",
          "const id = makeUserId('u_1');",
          "loadUser(id);",
          "",
          "declare const brand: unique symbol;",
          "type Strong<T, Name extends string> = T & { readonly [brand]: Name };",
        ], "loadUser('u_1') — помилка. loadUser з OrderId теж помилка. Після компіляції makeUserId повертає звичайний рядок."),
      ]
    ),

    lesson(
      "Глибина",
      "Модулі і .d.ts",
      "Типи · межі файлів",
      "Файли декларацій",
      "Файл <code>.d.ts</code> не створює програму. Він описує тип уже наявного JavaScript: чужого пакета, картинки або глобального <code>window</code>.",
      [
        p("Файл без <code>import</code> і <code>export</code> є скриптом. <code>interface Window</code> у ньому дописується до глобального <code>Window</code>. Файл з імпортом або експортом є модулем. Щоб із модуля дописати глобальний тип, потрібен блок <code>declare global</code>. Порожній <code>export {}</code> робить файл модулем, якщо інших експортів немає."),
        p("Пакет без типів описують так: <code>declare module 'legacy-widget'</code>. Далі в блоці пишуть функції та інтерфейси, які цей пакет надає. Так само описують <code>import icon from './logo.svg'</code>: модуль <code>*.svg</code> експортує рядок з адресою. Готові типи шукають у полі <code>types</code> файла <code>package.json</code>, у <code>index.d.ts</code> поруч із пакетом і в пакетах <code>@types</code>."),
        p("<code>import type</code> існує лише для перевірки і в JavaScript не потрапляє. <code>skipLibCheck</code> не перевіряє чужі <code>.d.ts</code> між собою. Збірка стає швидшою, але суперечності в типах залежностей можуть лишитися непоміченими."),
        code("types.d.ts", [
          "declare module 'legacy-widget' {",
          "  export interface Options { root: HTMLElement }",
          "  export function mount(options: Options): void;",
          "}",
          "",
          "declare module '*.svg' {",
          "  const url: string;",
          "  export default url;",
          "}",
          "",
          "export {};",
          "",
          "declare global {",
          "  interface Window {",
          "    appVersion: string;",
          "  }",
          "}",
        ], "Після цих оголошень mount і window.appVersion мають типи. Сам віджет компілятор не відкриває: опис має збігатися з реальною бібліотекою."),
      ]
    ),

    lesson(
      "Глибина",
      "Декоратори",
      "Типи · два стандарти",
      "Два види декораторів",
      "Декоратор — це функція, яка змінює клас або метод під час запуску. У TypeScript їх два несумісні види. Прапорець <code>experimentalDecorators</code> вмикає старий. Без прапорця, з TypeScript 5.0, працює стандарт Stage 3.",
      [
        h("Старий синтаксис"),
        p("Старий декоратор методу отримує прототип, ім’я і опис властивості. Він може замінити функцію в <code>descriptor.value</code>. Декоратор класу отримує конструктор. Є також декоратори поля і параметра. Їх використовує, зокрема, старий Angular разом із <code>reflect-metadata</code>."),
        code("legacy.ts", [
          "function sealed(target: Function): void {",
          "  Object.seal(target);",
          "  Object.seal(target.prototype);",
          "}",
          "",
          "function log(target: object, key: string, descriptor: PropertyDescriptor): void {",
          "  const original = descriptor.value;",
          "  descriptor.value = function (this: unknown, ...args: unknown[]) {",
          "    console.log(key, args);",
          "    return original.apply(this, args);",
          "  };",
          "}",
          "",
          "@sealed",
          "class Report {",
          "  @log",
          "  run(id: string): string { return id; }",
          "}",
        ], "Для цього прикладу потрібен прапорець experimentalDecorators. log замінює метод ще до першого виклику."),
        h("Стандарт Stage 3"),
        p("Новий декоратор отримує саме значення і об’єкт <code>context</code>. У контексті є вид елемента, його ім’я і метод <code>addInitializer</code>. Декоратор методу повертає нову функцію. Декоратор поля <code>accessor</code> може замінити <code>get</code> і <code>set</code>. Старий і новий синтаксис в одному <code>tsconfig</code> не змішують: той самий запис <code>@log</code> у них означає різне."),
        code("stage3.ts", [
          "function logged<This, Args extends unknown[], R>(",
          "  original: (this: This, ...args: Args) => R,",
          "  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => R>,",
          "): (this: This, ...args: Args) => R {",
          "  return function (this: This, ...args: Args): R {",
          "    console.log(String(context.name));",
          "    return original.call(this, ...args);",
          "  };",
          "}",
          "",
          "function positive<This>(",
          "  target: ClassAccessorDecoratorTarget<This, number>,",
          "  context: ClassAccessorDecoratorContext<This, number>,",
          "): ClassAccessorDecoratorResult<This, number> {",
          "  return {",
          "    get() { return target.get.call(this); },",
          "    set(value: number) {",
          "      if (value < 0) throw new Error('менше нуля');",
          "      target.set.call(this, value);",
          "    },",
          "  };",
          "}",
          "",
          "class Report {",
          "  @logged",
          "  run(id: string): string { return id; }",
          "",
          "  @positive",
          "  accessor score = 0;",
          "}",
        ], "context.name для методу run дорівнює 'run'. positive не дає записати від'ємне число. Прапорець experimentalDecorators тут вимкнений."),
      ]
    ),

    lesson(
      "Глибина",
      "Прапорці tsc",
      "Типи · tsconfig",
      "Прапорець strict і великі проєкти",
      "<code>strict: true</code> вмикає одразу кілька перевірок. Новий проєкт починають із нього.",
      [
        table(
          ["Прапорець", "Що змінює"],
          [
            ["<code>strictNullChecks</code>", "<code>null</code> і <code>undefined</code> не можна покласти в <code>string</code> без явного запису в типі."],
            ["<code>noImplicitAny</code>", "Параметр без типу є помилкою. Компілятор не підставляє <code>any</code> мовчки."],
            ["<code>strictFunctionTypes</code>", "Параметр стрілкової функції перевіряють суворо. Параметр методу — в обидва боки."],
            ["<code>strictPropertyInitialization</code>", "Поле класу треба заповнити в оголошенні або в конструкторі. Запис <code>name!</code> цю перевірку вимикає."],
            ["<code>useUnknownInCatchVariables</code>", "У <code>catch (error)</code> тип <code>error</code> є <code>unknown</code>."],
            ["<code>exactOptionalPropertyTypes</code>", "Не входить у <code>strict</code>. У поле зі знаком <code>?</code> не можна явно записати <code>undefined</code>."],
            ["<code>noUncheckedIndexedAccess</code>", "Не входить у <code>strict</code>. <code>items[0]</code> має тип <code>T | undefined</code>."],
            ["<code>isolatedModules</code>", "Кожен файл компілюється окремо. <code>const enum</code> з іншого файлу тоді не використовують."],
          ]
        ),
        p("У великому репозиторії один спільний <code>tsconfig</code> перевіряє всі пакети на кожну зміну. Посилання проєктів ділять роботу. У корені лишають файл лише зі списком <code>references</code>. У пакеті вмикають:"),
        col([
          "<code>composite</code>",
          "<code>declaration</code>",
          "<code>incremental</code>",
        ]),
        p("Команда <code>tsc -b</code> збирає лише те, що змінилося."),
        p("<code>skipLibCheck</code> пропускає перевірку чужих декларацій. JavaScript можна зібрати швидким інструментом, наприклад esbuild, а типи перевірити окремо командою <code>tsc --noEmit</code>. Вимикати <code>strict</code> заради швидкості не варто: увімкнути його пізніше в уже написаному коді важче."),
        code("tsconfig.json", [
          "{",
          "  \"files\": [],",
          "  \"references\": [",
          "    { \"path\": \"./packages/core\" },",
          "    { \"path\": \"./packages/app\" }",
          "  ]",
          "}",
        ], "Кореневий tsconfig не містить власних файлів. Він лише перелічує пакети для команди tsc -b.", "json"),
        note("<strong>Знак оклику.</strong> <code>title!: string</code> обіцяє, що поле заповнять до читання. Це така сама діра в перевірці, як <code>as</code>."),
      ]
    ),

    { kind: "close", group: "Підсумок", title: "Підсумок" },
  ];

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function paint(raw, lang) {
    const words = KEYWORDS[lang] || KEYWORDS.ts;
    let out = "";
    let i = 0;
    while (i < raw.length) {
      if (raw[i] === "/" && raw[i + 1] === "/") {
        out += `<span class="cm">${esc(raw.slice(i))}</span>`;
        break;
      }
      const quote = raw[i];
      if (quote === '"' || quote === "'" || quote === "`") {
        let j = i + 1;
        while (j < raw.length && raw[j] !== quote) {
          if (raw[j] === "\\") j += 1;
          j += 1;
        }
        j = Math.min(raw.length, j + 1);
        out += `<span class="st">${esc(raw.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      if (/[A-Za-z_]/.test(raw[i])) {
        let j = i + 1;
        while (j < raw.length && /[A-Za-z0-9_]/.test(raw[j])) j += 1;
        const word = raw.slice(i, j);
        if (words.has(word)) out += `<span class="kw">${esc(word)}</span>`;
        else if (/^[A-Z]/.test(word)) out += `<span class="tp">${esc(word)}</span>`;
        else out += esc(word);
        i = j;
        continue;
      }
      if (/[0-9]/.test(raw[i])) {
        let j = i + 1;
        while (j < raw.length && /[0-9.]/.test(raw[j])) j += 1;
        out += `<span class="nu">${esc(raw.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      out += esc(raw[i]);
      i += 1;
    }
    return out || " ";
  }

  function highlight(source, lang) {
    return source.replace(/\n$/, "").split("\n").map((line, index) => {
      return `<span class="ln" data-ln="${index + 1}">${paint(line, lang)}</span>`;
    }).join("");
  }

  const STORE = "lecture-03-index";
  let index = readIndex();

  function readIndex() {
    try {
      const value = Number(sessionStorage.getItem(STORE));
      if (!Number.isInteger(value) || value < 0) return 0;
      return value;
    } catch (error) {
      return 0;
    }
  }

  function saveIndex() {
    try { sessionStorage.setItem(STORE, String(index)); } catch (error) { /* приватний режим */ }
  }

  const app = document.getElementById("app");

  function groupOf(slide, position) {
    if (position === 0) return slide.group;
    if (slides[position - 1].group !== slide.group) return slide.group;
    return "";
  }

  function shell() {
    const nav = slides.map((slide, position) => {
      const group = groupOf(slide, position);
      const label = group ? `<div class="nav-group">${esc(group)}</div>` : "";
      const current = position === index ? ' aria-current="true"' : "";
      return `${label}<button class="nav-item" data-go="${position}"${current}><span class="nav-num">${String(position + 1).padStart(2, "0")}</span><span>${esc(slide.title)}</span></button>`;
    }).join("");

    return `
      <aside class="nav" id="nav">
        <div class="brand">
          <p class="brand-kicker">Лекція 3</p>
          <h1>Система типів</h1>
          <a class="course-back" href="index.html">До курсу</a>
        </div>
        <div class="nav-scroll">${nav}</div>
      </aside>
      <main class="deck">
        <section class="slide" id="slide">${body(slides[index])}</section>
        <footer class="deck-bar">
          <button class="menu-btn" data-menu type="button">Зміст</button>
          <button type="button" data-prev>Назад</button>
          <div class="progress" aria-hidden="true"><span style="width:${((index + 1) / slides.length) * 100}%"></span></div>
          <span class="hint">${index + 1} / ${slides.length} · ← → · пробіл</span>
          <button type="button" data-next>Далі</button>
        </footer>
      </main>`;
  }

  function body(slide) {
    if (slide.kind === "hero") return hero();
    if (slide.kind === "plan") return plan();
    if (slide.kind === "close") return closeSlide();
    const blocks = slide.blocks.map(renderBlock).join("");
    return `
      <p class="kicker">${esc(slide.kicker)}</p>
      <h2>${slide.heading}</h2>
      <div class="lede">${slide.lede}</div>
      <div class="essay">${blocks}</div>`;
  }

  function renderBlock(block) {
    if (block.t === "p") return `<p>${block.html}</p>`;
    if (block.t === "h") return `<h3>${esc(block.text)}</h3>`;
    if (block.t === "note") return `<aside class="note"><p>${block.html}</p></aside>`;
    if (block.t === "code") {
      const lang = block.lang === "js" ? "JavaScript" : block.lang === "json" ? "JSON" : "TypeScript";
      return `
        <figure class="sample">
          <div class="code-top"><span>${esc(block.file)}</span><span>${lang}</span></div>
          <pre class="code">${highlight(block.text, block.lang)}</pre>
        </figure>
        ${block.caption ? `<p class="cap">${block.caption}</p>` : ""}`;
    }
    if (block.t === "col") {
      return `<ul class="type-col">${block.items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
    }
    if (block.t === "cards") {
      return `<div class="lesson-cards">${block.items.map((item) => `
        <article class="card">
          <span class="tag ts">${esc(item.tag)}</span>
          <h3>${esc(item.title)}</h3>
          <p>${item.text}</p>
        </article>`).join("")}</div>`;
    }
    if (block.t === "table") {
      const head = block.headers.map((cell) => `<th>${cell}</th>`).join("");
      const rows = block.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("");
      return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    return "";
  }

  function hero() {
    return `
      <div class="hero">
        <p class="kicker">TypeScript</p>
        <h2>Система типів</h2>
        <div class="hero-rule"></div>
        <p class="lede">TypeScript — це JavaScript, у якому біля значення можна написати, якого воно виду: текст, число, об’єкт. Компілятор перевіряє це до запуску. У готовій програмі лишається звичайний JavaScript.</p>
        <div class="lang-row">
          <span class="pill ts">перевірка до запуску</span>
          <span class="pill ts">потім звичайний JavaScript</span>
          <span class="pill ts">strict: true</span>
        </div>
      </div>`;
  }

  function plan() {
    return `
      <p class="kicker">Огляд</p>
      <h2>Що перевіряє TypeScript</h2>
      <div class="essay">
        <p>Біля параметра пишуть, яке значення туди можна передати. Компілятор порівнює цей запис із тим, що передали насправді.</p>
      </div>
      <figure class="sample">
        <div class="code-top"><span>greet.ts</span><span>TypeScript</span></div>
        <pre class="code"><span class="ln" data-ln="1"><span class="kw">function</span> greet(name: <span class="kw">string</span>): <span class="kw">string</span> {</span><span class="ln" data-ln="2">  <span class="kw">return</span> <span class="st">'Привіт, '</span> + name;</span><span class="ln" data-ln="3">}</span><span class="ln" data-ln="4"></span><span class="ln" data-ln="5">greet(<span class="st">'Олена'</span>);</span><span class="ln" data-ln="6">greet(1);</span></pre>
      </figure>
      <p class="cap"><code>greet('Олена')</code> підходить: передали текст. <code>greet(1)</code> — помилка. Функція чекає текст, а отримала число. Помилку видно до запуску.</p>
      <div class="checklist">
        <article class="check"><div class="check-n">1</div><div><h3>Чи підходить значення</h3><p>Функція чекає об’єкт із полем <code>name</code>. Підійде будь-який об’єкт, у якого це поле є. Ім’я типу не важливе.</p></div></article>
        <article class="check"><div class="check-n">2</div><div><h3>Одна функція для різних даних</h3><p><code>first(numbers)</code> повертає число, <code>first(names)</code> повертає текст. Тіло функції одне. Тип результату береться з масиву, який передали.</p></div></article>
        <article class="check"><div class="check-n">3</div><div><h3>Новий тип зі старого</h3><p>Є тип користувача з полями <code>id</code>, <code>name</code> і <code>email</code>. Можна зібрати тип лише з <code>id</code> і <code>name</code>, не переписуючи поля руками.</p></div></article>
        <article class="check"><div class="check-n">4</div><div><h3>Кілька видів одного значення</h3><p>Фігура — або коло з радіусом, або прямокутник із шириною і висотою. Поле <code>kind</code> каже, який варіант зараз перед нами.</p></div></article>
        <article class="check"><div class="check-n">5</div><div><h3>Дані з інтернету</h3><p><code>JSON.parse</code> повертає невідоме значення. Перш ніж читати <code>id</code>, перевіряють, що це об’єкт і що <code>id</code> — текст.</p></div></article>
        <article class="check"><div class="check-n">6</div><div><h3>Кілька відповідей однієї функції</h3><p><code>createElement('a')</code> повертає посилання. <code>createElement('div')</code> повертає блок. Виклик один, тип результату залежить від аргумента.</p></div></article>
      </div>
      <div class="table-wrap" style="margin-top:0.9rem">
        <table>
          <thead><tr><th>Розділ</th><th>Про що він</th></tr></thead>
          <tbody>
            <tr><td>База</td><td>Текст, число, масив, об’єкт, функція, перелік і клас. Як позначити поле, якого може не бути.</td></tr>
            <tr><td>Сумісність</td><td>Коли один об’єкт можна передати замість іншого. Чим <code>unknown</code> відрізняється від <code>any</code>.</td></tr>
            <tr><td>Композиція</td><td>Значення може бути текстом або числом. Як після <code>if</code> компілятор розуміє, що саме зараз у змінній.</td></tr>
            <tr><td>Узагальнення</td><td>Функція і клас, які працюють і з текстом, і з числом. Як узяти поле об’єкта за його ім’ям.</td></tr>
            <tr><td>Побудова</td><td>Як з типу користувача отримати тип лише з частини полів, або зробити всі поля необов’язковими.</td></tr>
            <tr><td>Глибина</td><td>Вкладені об’єкти, різні ідентифікатори-рядки, опис чужого JavaScript, декоратори і налаштування компілятора.</td></tr>
          </tbody>
        </table>
      </div>`;
  }

  function closeSlide() {
    return `
      <p class="kicker">Підсумок</p>
      <h2>Що варто пам’ятати</h2>
      <div class="essay">
        <p>TypeScript порівнює форму значення. <code>unknown</code> треба перевірити, перш ніж читати поля. <code>never</code> позначає гілку, куди програма не доходить. <code>any</code> вимикає перевірку.</p>
        <p>Типи зникають у готовому JavaScript. Звичайний <code>enum</code> і декоратори лишаються кодом. Дані з мережі спочатку мають тип <code>unknown</code>. Запис <code>as User</code> форму JSON не перевіряє.</p>
      </div>
      <div class="checklist">
        <article class="check"><div class="check-n">1</div><div><h3>Важлива форма</h3><p>Об’єкт підходить, якщо в ньому є потрібні поля. Зайве поле в щойно написаному літералі є помилкою. <code>UserId</code> і <code>OrderId</code> розводять брендом.</p></div></article>
        <article class="check"><div class="check-n">2</div><div><h3>JSON має тип unknown</h3><p>Результат <code>JSON.parse</code> перевіряють функцією. <code>as</code> лише порівнює типи, які вже написані у файлі.</p></div></article>
        <article class="check"><div class="check-n">3</div><div><h3>Новий варіант має бути помилкою</h3><p>Поле-мітка і присвоєння в <code>never</code> змушують компілятор помітити новий член об’єднання.</p></div></article>
        <article class="check"><div class="check-n">4</div><div><h3>Один параметр типу описує решту</h3><p><code>T</code> або <code>K extends keyof T</code> зв’язує аргумент і результат. Перевантаження лишають, коли різні аргументи дають різні результати.</p></div></article>
      </div>
      <p class="sources">Джерела: <a href="https://www.typescriptlang.org/docs/handbook/intro.html">The TypeScript Handbook</a> і <a href="https://w3schoolsua.github.io/typescript/index.html">підручник TypeScript українською</a>. Додатково: сторінки Handbook про типи, звуження, функції, дженерики, умовні та маповані типи, модулі й декоратори; довідник <code>tsconfig</code>.</p>`;
  }

  function render() {
    if (index > slides.length - 1) index = 0;
    app.innerHTML = shell();
    bind();
    const current = app.querySelector('.nav-item[aria-current="true"]');
    if (current) current.scrollIntoView({ block: "nearest" });
    const slide = app.querySelector(".slide");
    if (slide) slide.scrollTop = 0;
  }

  function bind() {
    app.querySelectorAll("[data-go]").forEach((button) => {
      button.addEventListener("click", () => go(Number(button.getAttribute("data-go"))));
    });
    app.querySelector("[data-prev]").addEventListener("click", () => go(index - 1));
    app.querySelector("[data-next]").addEventListener("click", () => go(index + 1));
    app.querySelector("[data-menu]").addEventListener("click", () => {
      app.querySelector(".nav").classList.toggle("open");
    });
  }

  function go(next) {
    index = Math.max(0, Math.min(slides.length - 1, next));
    saveIndex();
    render();
  }

  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === " " && tag !== "BUTTON") {
      event.preventDefault();
      go(event.shiftKey ? index - 1 : index + 1);
    }
  });

  render();
})();
