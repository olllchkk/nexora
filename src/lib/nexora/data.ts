import { createClient } from "@/lib/supabase/server";
import type { Category, Content, Entitlement, Product } from "./types";

const DEMO_CATEGORIES: Category[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    slug: "ai-prompting",
    name: "AI & Промптинг",
    description: "Практичні воркбуки, бойові шаблони промптів та тренування для роботи з ШІ.",
    icon: "Sparkles",
    accent_color: "#FF9B54",
    sort_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "11111111-1111-4111-8111-111111111106",
    slug: "dev-tools",
    name: "Розробка & Інструменти",
    description: "Вайбкодинг з Claude Code, Codex та Antigravity: від ідеї до деплою.",
    icon: "Code2",
    accent_color: "#3C9EFF",
    sort_order: 2,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    slug: "content-marketing",
    name: "Контент & Маркетинг",
    description: "SMM без крінжу: ідеї, контент-план, тренди, дизайн, тексти та аналітика.",
    icon: "Megaphone",
    accent_color: "#FF795C",
    sort_order: 3,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    slug: "design-visual",
    name: "Дизайн & Візуал",
    description: "ШІ-візуал: фотопромти, відеопромти, світло, камера та готові сцени.",
    icon: "Palette",
    accent_color: "#243BFF",
    sort_order: 4,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "11111111-1111-4111-8111-111111111107",
    slug: "digital-safety",
    name: "Цифрова безпека",
    description: "Як розпізнавати ШІ-підробки, дипфейки, фейки й захищати близьких.",
    icon: "Shield",
    accent_color: "#147D64",
    sort_order: 5,
    is_published: true,
    created_at: new Date().toISOString(),
  },
];

const DEMO_PRODUCTS: Product[] = [
  {
    id: "22222222-2222-4222-8222-222222222201",
    slug: "prompt-tochno-v-tsil",
    title: "Воркбук «ПРОМПТ. ТОЧНО В ЦІЛЬ»",
    description:
      "Практичний воркбук із промптингу (теорія + шаблони + тренування): як ставити задачі ШІ, щоб отримувати результат, а не воду.",
    price_uah: 99,
    compare_at_price_uah: null,
    access_type: "SNAPSHOT",
    category_id: "11111111-1111-4111-8111-111111111101",
    is_featured: true,
    is_published: true,
    badge_text: "Воркбук · 99 грн",
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222202",
    slug: "vibe-coding-workbook",
    title: "Воркбук «ВАЙБ КОДИНГ: Claude Code • Codex • Antigravity»",
    description:
      "50-сторінковий практичний воркбук: від ідеї до робочого продукту, навіть якщо ти не програміст. Термінал, Git, три AI-агенти, 3 реальні проєкти, дебаг і деплой.",
    price_uah: 99,
    compare_at_price_uah: null,
    access_type: "SNAPSHOT",
    category_id: "11111111-1111-4111-8111-111111111106",
    is_featured: true,
    is_published: true,
    badge_text: "50 сторінок · 99 грн",
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222203",
    slug: "smm-bez-krinzhu",
    title: "Воркбук «SMM БЕЗ КРІНЖУ»",
    description:
      "32-сторінковий практичний воркбук: ідеї, план, тренди, дизайн і відео, живі тексти, ком'юніті, цифри без паніки та анти-вигорання.",
    price_uah: 99,
    compare_at_price_uah: null,
    access_type: "SNAPSHOT",
    category_id: "11111111-1111-4111-8111-111111111103",
    is_featured: true,
    is_published: true,
    badge_text: "32 сторінки · 99 грн",
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222204",
    slug: "three-workbooks-bundle",
    title: "Бандл 3 воркбуків: Промптинг + Вайбкодинг + SMM",
    description:
      "Повний комплект із 3 практичних воркбуків («ПРОМПТ. ТОЧНО В ЦІЛЬ», «ВАЙБ КОДИНГ», «SMM БЕЗ КРІНЖУ») одним набором зі знижкою + усі 3 оригінальні PDF.",
    price_uah: 249,
    compare_at_price_uah: 297,
    access_type: "SNAPSHOT",
    category_id: null,
    is_featured: true,
    is_published: true,
    badge_text: "Бандл 3 в 1 · 249 грн",
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222205",
    slug: "ai-visual-guide",
    title: "Посібник «ШІ ВІЗУАЛ» (60 сторінок)",
    description:
      "Посібник зі створення фото і відео за допомогою ШІ: понад 80 готових промтів, формули фото- та відеопромта, світло, камера і 14-денний план.",
    price_uah: 99,
    compare_at_price_uah: null,
    access_type: "SNAPSHOT",
    category_id: "11111111-1111-4111-8111-111111111102",
    is_featured: false,
    is_published: true,
    badge_text: "80+ промтів · 99 грн",
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222206",
    slug: "not-all-truth-ai",
    title: "Посібник «Не все, що бачите, правда»",
    description:
      "Зрозумілий посібник (30 сторінок, великий шрифт): як розпізнавати підроблені фото, дипфейки, шахрайські дзвінки, фейки та захистити себе й рідних.",
    price_uah: 99,
    compare_at_price_uah: null,
    access_type: "SNAPSHOT",
    category_id: "11111111-1111-4111-8111-111111111107",
    is_featured: false,
    is_published: true,
    badge_text: "30 сторінок · 99 грн",
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222207",
    slug: "start-loud-blogging",
    title: "Посібник + зошит «ПОЧНИ ГОЛОСНО»",
    description:
      "60 сторінок практики: як стати блогером, подолати страх осуду, знайти свою нішу за 4 колами пошуку й запустити блог за 30 днів без вигорання.",
    price_uah: 149,
    compare_at_price_uah: null,
    access_type: "SNAPSHOT",
    category_id: "11111111-1111-4111-8111-111111111103",
    is_featured: false,
    is_published: true,
    badge_text: "60 сторінок · 149 грн",
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222208",
    slug: "three-guides-bundle",
    title: "Бандл 3 посібників: ШІ Візуал + Безпека ШІ + Почни Голосно",
    description:
      "Усі 3 практичні посібники («ШІ ВІЗУАЛ», «Не все, що бачите, правда», «ПОЧНИ ГОЛОСНО») одним комплектом у форматі PDF.",
    price_uah: 299,
    compare_at_price_uah: null,
    access_type: "SNAPSHOT",
    category_id: null,
    is_featured: true,
    is_published: true,
    badge_text: "Бандл 3 посібники · 299 грн",
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222209",
    slug: "all-in-one-bundle",
    title: "Бандл ВСЕ В ОДНОМУ (усі 6 воркбуків і посібників)",
    description:
      "Повна колекція NEXORA: 3 воркбуки («Промпт. Точно в ціль», «Вайбкодинг», «SMM без крінжу») + 3 посібники («ШІ Візуал», «Не все, що бачите, правда», «Почни Голосно») зі знижкою.",
    price_uah: 499,
    compare_at_price_uah: 644,
    access_type: "ALL_ACCESS",
    category_id: null,
    is_featured: true,
    is_published: true,
    badge_text: "Все в одному · 499 грн",
    created_at: new Date().toISOString(),
  },
];

const DEMO_CONTENTS: Content[] = [
  {
    id: "33333333-3333-4333-8333-333333333301",
    category_id: "11111111-1111-4111-8111-111111111101",
    subcategory_id: null,
    slug: "prompt-tochno-v-tsil-workbook",
    title: "ПРОМПТ. ТОЧНО В ЦІЛЬ — практичний воркбук (Теорія + Шаблони + Тренування)",
    summary:
      "Як ставити задачі ШІ, щоб отримувати результат, а не воду. 5 блоків: База (6 деталей), Техніки, 12 бойових шаблонів, Контроль і безпека та 7-денний челендж практики.",
    preview_html: `
      <p><strong>Модель не читає думки. Вона працює з тим, що ти їй дав.</strong> Промпт — це не магічне заклинання, а нормально поставлена задача.</p>
      <h2>Що всередині воркбуку (5 блоків, 24 сторінки)</h2>
      <ul>
        <li><strong>01 База:</strong> 6 деталей сильного промпту, тест колеги та розбір «До і Після».</li>
        <li><strong>02 Техніки:</strong> приклади замість прикметників, роль і тон, теги <code>&lt;документ&gt;</code>, етапне мислення.</li>
        <li><strong>03 Бойові шаблони:</strong> 12 готових шаблонів для текстів, навчання, коду, таблиць та аналізу.</li>
        <li><strong>04 Контроль:</strong> як дотискати відповідь правками, перевірка фактів і безпека.</li>
        <li><strong>05 Фінал:</strong> спаринг «Знайди, чого бракує», 7-денний челендж та власна бібліотека.</li>
      </ul>
      <h3>Приклад розбору «До і Після» з Блоку 01</h3>
      <p><strong>Слабо:</strong> «напиши пост про навушники»</p>
      <p><strong>Сильно:</strong> «Напиши пост для Instagram магазину техніки про бездротові навушники. Читачі: студенти, які слухають музику в транспорті. Мета: щоб написали в директ за ціною. Головна перевага: тримають заряд увесь день. Тон спокійний і впевнений, без капсу й перебільшень. До 60 слів.»</p>
    `,
    product_slug: "prompt-tochno-v-tsil",
    price_uah: 99,
    file_id: "prompt-tochno-v-tsil",
    preview_images: [
      "/previews/prompt-workbook-p1.png",
      "/previews/prompt-workbook-p2.png",
      "/previews/prompt-workbook-p4.png",
    ],
    body_html: `
      <p><strong>Модель не читає думки. Вона працює з тим, що ти їй дав.</strong> Промпт — це не магічне заклинання, а нормально поставлена задача. Уяви, що пояснюєш її толковому новачку, який нічого не знає про тебе й твій проєкт.</p>
      <h2>Блок 01. База — 6 деталей сильного промпту</h2>
      <ul>
        <li><strong>Мета:</strong> Що я хочу отримати й для чого?</li>
        <li><strong>Контекст:</strong> Що треба знати про ситуацію?</li>
        <li><strong>Аудиторія:</strong> Хто це читатиме?</li>
        <li><strong>Матеріали:</strong> Які дані, тексти чи файли дати?</li>
        <li><strong>Обмеження:</strong> Обсяг, тон, чого не робити й чому?</li>
        <li><strong>Формат:</strong> Список, таблиця, лист, код?</li>
      </ul>
      <p><em>Тест колеги:</em> віддай свій промпт людині не в темі. Якщо вона почне перепитувати, модель теж буде вгадувати.</p>
      <h2>Блок 02. Техніки, які змінюють якість відповіді</h2>
      <ul>
        <li><strong>Приклади замість прикметників:</strong> «Зроби стильно» кожен розуміє по-своєму. Дай 2–3 різні приклади в тегах <code>&lt;приклади&gt;</code> і вкажи, що саме повторювати (довжину, настрій, але не слова).</li>
        <li><strong>Роль і тон:</strong> Додай, для кого експерт працює й на що дивиться (рекрутер — чіткість і докази; скептичний інвестор — ризики й гроші; редактор — вода й повтори).</li>
        <li><strong>Структура й довгі матеріали:</strong> Розділяй інструкції й чужий текст тегами <code>&lt;документ&gt;...&lt;/документ&gt;</code>, дозволяй відповідати «не вказано» і проси спершу цитати, потім висновки.</li>
        <li><strong>Спершу думай, потім відповідай:</strong> 01 Задай → 02 Розбери (плюси й мінуси) → 03 Чернетка → 04 Критика → 05 Фінал.</li>
      </ul>
      <h2>Блок 03. Бойові шаблони (12 сценаріїв)</h2>
      <ul>
        <li><strong>Тексти й листи:</strong> Лист (кому, мета, факти, тон, обсяг), Редактура (прибрати канцелярит і повтори), 15 Ідей (3 сміливі).</li>
        <li><strong>Навчання:</strong> Пояснення для новачка з прикладом із життя, Екзамен по одному питанню, Конспект (7 тез, терміни, 5 питань).</li>
        <li><strong>Код і таблиці:</strong> Дебаг помилки (код + очікую/отримую), Скрипт із перевіркою помилок, Формула для таблиці.</li>
        <li><strong>Аналіз і рішення:</strong> Вибір A vs B (таблиця й висновок), Критик плану (5 слабких місць без компліментів), План по тижнях із ризиками.</li>
      </ul>
      <h2>Блок 04. Контроль і безпека</h2>
      <p>Перша відповідь — це чернетка. Замість «не то» пиши «занадто офіційно, пиши як у розмові з колегою». Замість «без води» — «почни з відповіді, вступ прибери». Лайфхак: <em>«Перед відповіддю постав мені питання, без яких ти будеш вгадувати»</em>.</p>
      <p><strong>Не кидай у чат:</strong> паролі, коди з SMS, номери карток, паспортні та чужі особисті дані, закриті робочі документи без дозволу.</p>
      <h2>Блок 05. Фінал — Спаринг і 7 днів практики</h2>
      <p>Прокачай слабкі запити («Зроби презентацію про екологію», «Проаналізуй це»), пройди 7-денний челендж та збери власну бібліотеку з 5 найкращих шаблонів.</p>
    `,
    prompt_text: `=== 1. РОБОТА З ДОВГИМ ДОКУМЕНТОМ ===
<документ>
[встав текст]
</документ>
Випиши з документа цитати про терміни. Потім на їх основі склади таблицю: задача, дедлайн, відповідальний. Якщо чогось нема, напиши «не вказано».

=== 2. КРИТИК ПЛАНУ ===
Ось мій план: [план]. Знайди 5 слабких місць, почни з найнебезпечнішого. Без компліментів наперед.

=== 3. ЛАЙФХАК ПРОТИ ВГАДУВАННЯ ===
Перед відповіддю постав мені питання, без яких ти будеш вгадувати.`,
    checklist_items: [
      { id: "wb1", label: "День 1: Переписати 3 старі промпти за формулою 6 деталей" },
      { id: "wb2", label: "День 2: Дати моделі 2–3 приклади замість прикметників" },
      { id: "wb3", label: "День 3: Попросити критика розібрати твій план (5 слабких місць)" },
      { id: "wb4", label: "День 4: Попрацювати з довгим документом через теги <документ>" },
      { id: "wb5", label: "День 5: Влаштувати собі екзамен по одному питанню" },
      { id: "wb6", label: "День 6: Звірити 5 фактів, цифр і посилань із першоджерелом" },
      { id: "wb7", label: "День 7: Зберегти 5 найкращих власних шаблонів у бібліотеку" },
    ],
    format: "guide",
    is_free: false,
    is_published: true,
    reading_time_min: 15,
    cover_url: null,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: "11111111-1111-4111-8111-111111111101",
      slug: "ai-prompting",
      name: "AI & Промптинг",
      description: "Практичні воркбуки, бойові шаблони промптів та тренування для роботи з ШІ.",
      icon: "Sparkles",
      accent_color: "#FF9B54",
      sort_order: 1,
      is_published: true,
      created_at: new Date().toISOString(),
    },
  },
  {
    id: "33333333-3333-4333-8333-333333333302",
    category_id: "11111111-1111-4111-8111-111111111106",
    subcategory_id: null,
    slug: "vibe-coding-claude-codex-antigravity",
    title: "ВАЙБ КОДИНГ: Claude Code • Codex • Antigravity (50 сторінок)",
    summary:
      "Від ідеї до робочого продукту, навіть якщо ти не програміст. 5 блоків: База (термінал, Git), Інструменти (Claude Code, Codex, Antigravity), Метод, 3 проєкти, Контроль і деплой.",
    preview_html: `
      <p><strong>Ти пояснюєш словами, що треба. Агент читає файли, пише код і запускає команди. Ти керуєш і приймаєш роботу.</strong></p>
      <h2>Що всередині (50 сторінок, 5 блоків)</h2>
      <ul>
        <li><strong>01 База:</strong> термінал (6 команд на виживання), структура проєкту, Git як сейв перед босом.</li>
        <li><strong>02 Інструменти:</strong> Claude Code (Anthropic), Codex (OpenAI), Antigravity (Google) — встановлення, команди, дозволи, квести.</li>
        <li><strong>03 Метод:</strong> цикл Досліди → Сплануй → Зроби → Перевір, Міні-ТЗ, шаблон <code>AGENTS.md</code> та малі кроки.</li>
        <li><strong>04 Проєкти:</strong> 3 реальні проєкти крок за кроком — Лендинг, Планувальник витрат, Погодний застосунок з API.</li>
        <li><strong>05 Контроль:</strong> дебаг без паніки, рев'ю іншим агентом, безпека секретів, деплой та 14 днів вайбкодингу.</li>
      </ul>
      <h3>Головне правило</h3>
      <p>Чим дорожча помилка, тим більше перевірок і тим швидше треба кликати людину, яка тямить у коді.</p>
    `,
    product_slug: "vibe-coding-workbook",
    price_uah: 99,
    file_id: "vibe-coding",
    preview_images: [
      "/previews/vibecoding-p1.png",
      "/previews/vibecoding-p2.png",
      "/previews/vibecoding-p49.png",
    ],
    body_html: `
      <p><strong>Ти не «натискач Enter». Ти замовник, тестувальник і людина з правом сказати «стоп».</strong></p>
      <h2>Блок 01. База</h2>
      <p>Проєкт — це окрема папка (<code>index.html</code>, <code>style.css</code>, <code>app.js</code>, <code>README.md</code>, <code>AGENTS.md</code>, <code>.gitignore</code>). Шість команд терміналу на виживання: <code>pwd</code>, <code>ls</code>, <code>cd</code>, <code>cd ..</code>, <code>mkdir</code>, <code>Ctrl + C</code>. Ритм Git: запрацювало → перевірив → коміт.</p>
      <h2>Блок 02. Інструменти (Claude Code • Codex • Antigravity)</h2>
      <ul>
        <li><strong>Claude Code (<code>claude</code>):</strong> правила в <code>CLAUDE.md</code>, команди <code>/init</code>, <code>/clear</code>, <code>/compact</code>, <code>Shift + Tab</code> (Plan mode).</li>
        <li><strong>Codex (<code>codex</code>):</strong> правила в <code>AGENTS.md</code>, команди <code>/diff</code>, <code>/review</code>, безпечний режим <em>Ask for approval</em>.</li>
        <li><strong>Antigravity (<code>agy</code>):</strong> desktop-застосунок, IDE та CLI, слеш-команди <code>/plan</code>, <code>/grill-me</code>, <code>/goal</code>, <code>/browser</code>, <code>/learn</code>.</li>
      </ul>
      <h2>Блок 03. Метод</h2>
      <p>Цикл із 4 кроків: <strong>Дослід</strong> (читай, не міняй) → <strong>План</strong> (кроки й ризики) → <strong>Код</strong> (по одному кроку) → <strong>Чек</strong> (тест і коміт). Пункт «Не зараз» у Міні-ТЗ рятує від побудови космічного корабля замість самоката.</p>
      <h2>Блок 04. Три практичні проєкти</h2>
      <ol>
        <li><strong>Лендинг воркшопу:</strong> план → 2 візуальні напрями → полірування на мобільному 375px.</li>
        <li><strong>Планувальник витрат:</strong> спершу функції й тести (<code>0.10 + 0.20 = 0.30</code>), потім UI та <code>localStorage</code>.</li>
        <li><strong>Погода з API:</strong> дослідження документації → реалізація без секретів у браузері → перевірка збоїв мережі.</li>
      </ol>
      <h2>Блок 05. Контроль, безпека та деплой</h2>
      <p>Ніколи не коміть <code>.env</code> і не вмикай Turbo-режим на робочому комп'ютері. Перед релізом перевір мобільну версію, тести, відсутність ключів у Git і шлях відкату. Шпаргалка трьох правил: <em>Коміт перед експериментом. План перед великою зміною. Перевірка перед «готово».</em></p>
    `,
    prompt_text: `=== УНІВЕРСАЛЬНИЙ ПРОМПТ ===
Задача: [що]. Для кого: [хто]. Контекст: @[файли]. Обмеження: [які й чому]. Готово, коли: [перевірка]. Спочатку план.

=== ПРОМПТ РЕВ'ЮЕРА ===
Переглянь незакомічені зміни. Шукай баги, дірки в безпеці й невідповідність ТЗ. Для кожної знахідки дай доказ і серйозність. Файли не змінюй.

=== ЯКЩО АГЕНТ ЗАЦИКЛИВСЯ ===
Зупинись. Перелічи, що вже пробували й чому не спрацювало. Запропонуй інший підхід.`,
    checklist_items: [
      { id: "vc1", label: "Секрети (.env, ключі) прибрані з коду й історії Git" },
      { id: "vc2", label: "Налаштовано AGENTS.md / CLAUDE.md з правилами проєкту" },
      { id: "vc3", label: "Зроблено Міні-ТЗ з пунктом «Чого НЕ робимо»" },
      { id: "vc4", label: "Пройдено 3 квести: Лендинг, Планувальник витрат, Погода з API" },
      { id: "vc5", label: "Проведено рев'ю коду у свіжій сесії без редагування файлів" },
      { id: "vc6", label: "Перевірено верстку на телефоні (375px) та стани помилок" },
      { id: "vc7", label: "Задеплоєно проєкт і перевірено план відкату версії" },
    ],
    format: "guide",
    is_free: false,
    is_published: true,
    reading_time_min: 25,
    cover_url: null,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: "11111111-1111-4111-8111-111111111106",
      slug: "dev-tools",
      name: "Розробка & Інструменти",
      description: "Вайбкодинг з Claude Code, Codex та Antigravity: від ідеї до деплою.",
      icon: "Code2",
      accent_color: "#3C9EFF",
      sort_order: 2,
      is_published: true,
      created_at: new Date().toISOString(),
    },
  },
  {
    id: "33333333-3333-4333-8333-333333333303",
    category_id: "11111111-1111-4111-8111-111111111103",
    subcategory_id: null,
    slug: "smm-bez-krinzhu-workbook",
    title: "SMM БЕЗ КРІНЖУ — практичний воркбук (ідеї, план, тренди, тексти, цифри)",
    summary:
      "32 сторінки практики без 40-хвилинних лекцій: 7 розділів від бази та генератора ідей (30 за 20 хв) до батчингу, монтажу, формули ER і 7-денного челенджу.",
    preview_html: `
      <p><strong>Тут не буде лекції на 40 хвилин про «комунікаційну парадигму».</strong> Трохи теорії — одразу практика на одному реальному акаунті.</p>
      <h2>Що всередині (7 розділів, 32 сторінки)</h2>
      <ul>
        <li><strong>01 База:</strong> мета в цифрах, портрет свого чела, Tone of voice (шкали й стоп-слова).</li>
        <li><strong>02 Ідеї:</strong> 10 джерел ідей, формула <em>тема × формат × хук</em>, 6 шаблонів перших 2 секунд та спринт «30 ідей за 20 хвилин».</li>
        <li><strong>03 Планування:</strong> 4–5 рубрик (35% користь, 25% вайб, 25% люди, 15% продаж), контент-план на 4 тижні, батчинг Пн–Чт.</li>
        <li><strong>04 Тренди:</strong> щоденний ритуал на 20 хвилин, життєвий цикл тренду та фільтр «брати чи ні».</li>
        <li><strong>05–07 Дизайн, тексти, цифри й нерви:</strong> 4 правила норм дизайну, монтаж без свайпу, скелет підпису, формула ER та анти-вигорання.</li>
      </ul>
    `,
    product_slug: "smm-bez-krinzhu",
    price_uah: 99,
    file_id: "smm-bez-krinzhu",
    preview_images: [
      "/previews/smm-p1.png",
      "/previews/smm-p2.png",
      "/previews/smm-p10.png",
    ],
    body_html: `
      <h2>01. База</h2>
      <p>«Хочу багато підписників» — це не мета, а мрія перед сном. Мета має цифру, строк і дію людини (наприклад: +30% переглядів Reels за 2 місяці або 40 переходів на сайт за тиждень). Опиши одну конкретну людину (портрет свого чела) та зафіксуй Tone of voice (3 слова, які кажемо, і 3 слова, які НЕ кажемо ніколи).</p>
      <h2>02. Ідеї та хуки</h2>
      <p>Використовуй формулу <strong>тема × формат × хук</strong> (одна тема в різних обгортках = різні пости). 6 типів хуків для перших 2 секунд: Інтрига, Біль, Спір, Обіцянка, Ситуація, Результат. Головне правило: не будь клікбейтером — хук обіцяє, відео віддає.</p>
      <h2>03. Планування та батчинг</h2>
      <p>Стартові пропорції рубрик: 35% користь, 25% вайб і меми, 25% люди й закулісся, 15% продаж. Система батчингу: <strong>ПН</strong> — мозок (теми й сценарії), <strong>ВТ</strong> — камера (пачка роликів), <strong>СР</strong> — монтаж, <strong>ЧТ</strong> — черга відкладених постів, <strong>Щодня 20 хв</strong> — коменти й тренди.</p>
      <h2>04. Тренди</h2>
      <p>Тренд як кава: гарячим топ, через два тижні вже сумно. Проганяй кожен тренд через фільтр: чи зрозуміє наша людина, чи знімемо за 1–2 дні, чи нема там токсичної історії та чи можна звук комерційному акаунту.</p>
      <h2>05–06. Дизайн, відео, тексти й ком'юніті</h2>
      <p>4 правила норм дизайну: <strong>Контраст, Ієрархія, Повітря, Повтор</strong>. Скелет підпису, який дочитають: <em>Гачок → суть → емоція або факт → одна дія (CTA)</em>. При факапі — не видаляй мовчки, виправ і коротко визнай без сарказму.</p>
      <h2>07. Цифри й нерви</h2>
      <p><strong>ER за охопленням</strong> = (лайки + коменти + репости + збереження) ÷ охоплення × 100%. Один вихідний без стрічки, черга з 3–5 запасних постів і правило: погані перегляди не дорівнюють «я поганий спеціаліст».</p>
    `,
    prompt_text: `Ти — SMM-редактор без канцеляриту й крінжу.
Напиши 5 ідей Reels за формулою [тема × формат × хук] для бренду [опис бренду].
Тон: живий, розмовний, як у прикладах «Субота, 15:00. Місце тобі вже гріємо».
Для кожної ідеї дай:
1. Хук на перші 2 секунди (інтрига, біль, спір або ситуація)
2. Суть ролика (до 15 секунд)
3. Короткий підпис за скелетом: Гачок → суть → факт → 1 CTA.`,
    checklist_items: [
      { id: "sm1", label: "День 1: Заміряти поточні цифри й поставити мету з цифрою та строком" },
      { id: "sm2", label: "День 2: Описати портрет одного глядача та 3 слова вайбу" },
      { id: "sm3", label: "День 3: Накидати 30 ідей за 20 хвилин по 6 категоріях" },
      { id: "sm4", label: "День 4: Скласти контент-план на тиждень (35/25/25/15)" },
      { id: "sm5", label: "День 5: Зняти 3 ролики пачкою з перевіркою світла й звуку" },
      { id: "sm6", label: "День 6: Опублікувати та відповісти на коменти по-людськи" },
      { id: "sm7", label: "День 7: Порахувати ER і вирішити, що повторити, а що викинути" },
    ],
    format: "guide",
    is_free: false,
    is_published: true,
    reading_time_min: 18,
    cover_url: null,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: "11111111-1111-4111-8111-111111111103",
      slug: "content-marketing",
      name: "Контент & Маркетинг",
      description: "SMM без крінжу: ідеї, контент-план, тренди, дизайн, тексти та аналітика.",
      icon: "Megaphone",
      accent_color: "#FF795C",
      sort_order: 3,
      is_published: true,
      created_at: new Date().toISOString(),
    },
  },
  {
    id: "33333333-3333-4333-8333-333333333304",
    category_id: "11111111-1111-4111-8111-111111111102",
    subcategory_id: null,
    slug: "ai-visual-80-prompts",
    title: "ШІ ВІЗУАЛ — посібник зі створення фото і відео (80+ промтів)",
    summary:
      "60 сторінок практики: формула фотопромта (6 блоків) і відеопромта, світло, камера, 18 тем фотопромтів (54 запити), 28 відеосцен, 2 проєкти та план на 14 днів.",
    preview_html: `
      <p><strong>Три кроки від промта до результату:</strong> 1) Оберіть задачу зі змісту; 2) Замініть деталі в [квадратних дужках] на свої; 3) Покращуйте по одному параметру за раз (світло, ракурс або фон).</p>
      <h2>Що всередині (60 сторінок)</h2>
      <ul>
        <li><strong>Частина 1. Основи:</strong> інструменти для фото й відео, 6-блокова формула фотопромта, світло (soft/hard/rim/Rembrandt), камера й ракурс (24mm–100mm macro), композиція.</li>
        <li><strong>Частина 2. Фотопромти (18 тем, 54 запити):</strong> студійний і лайфстайл-портрет, предметна зйомка, косметика, food, інтер'єр, постери, 3D-персонажі, редагування фото.</li>
        <li><strong>Частина 3. Відеопромти (28 сцен):</strong> рух камери, фото у відео, реклама, Fashion Reels, оживити фото, переходи «до / після».</li>
        <li><strong>Частина 4. Практика:</strong> реклама кав'ярні, сторіборд Reels, один персонаж у серії, план на 14 днів і таблиця швидких виправлень.</li>
      </ul>
    `,
    product_slug: "ai-visual-guide",
    price_uah: 99,
    file_id: "ai-visual",
    preview_images: [
      "/previews/ai-visual-p1.png",
      "/previews/ai-visual-p3.png",
      "/previews/ai-visual-p8.png",
    ],
    body_html: `
      <h2>Частина 1. Формула фотопромта (6 блоків)</h2>
      <p>Пишіть блоки саме в такому порядку: <strong>Суб'єкт</strong> (хто або що) → <strong>Дія</strong> (що робить) → <strong>Місце</strong> (де) → <strong>Світло</strong> (яке) → <strong>Камера</strong> (як знято: 50mm, eye level, f/1.8) → <strong>Стиль і формат</strong> (editorial, documentary, 4:5 або 9:16).</p>
      <h2>Частина 2. Фотопромти (18 тем · 54 запити)</h2>
      <p>Готові англійські промпти з українськими підказками для студійних портретів, предметної зйомки для маркетплейсів, косметики, їжі, інтер'єру, постерів із текстом, логотипів, 3D-маскотів і точного редагування власних фото (<code>keep the person, pose, face and clothing exactly the same</code>).</p>
      <h2>Частина 3. Відеопромти (28 сцен)</h2>
      <p>Обирайте <strong>один рух камери на один кліп</strong> (static shot, dolly in, orbit, tracking shot, POV). Для максимального контролю спочатку створіть ідеальний фотокадр, а потім анімуйте рух (Image-to-video).</p>
      <h2>Частина 4. Практика, фіксація персонажа та план на 14 днів</h2>
      <p>Використовуйте єдиний стильовий блок у серії кадрів, створюйте <em>Character sheet</em> для одного героя в серії й перевіряйте фінальний кадр за чеклистом (пальці, очі, текст, права на обличчя й матеріали).</p>
    `,
    prompt_text: `=== ФОРМУЛА ФОТОПРОМТА ===
[Суб'єкт] [Дія] [Місце], [Світло], [Камера], [Стиль і формат]
Приклад: Studio portrait of [person], Rembrandt lighting, dark charcoal backdrop, 85mm lens at f/2, natural skin texture, editorial quality, 4:5

=== ПІДТРИМКА СЕРІЇ КАДРІВ (СТИЛЬОВИЙ БЛОК) ===
warm morning light, palette of terracotta and cream, 50mm, film grain`,
    checklist_items: [
      { id: "av1", label: "Є суб'єкт, дія, місце, світло, камера і стиль" },
      { id: "av2", label: "Обрано правильний формат кадру (1:1, 4:5, 9:16 або 16:9)" },
      { id: "av3", label: "У відео задано один головний рух камери" },
      { id: "av4", label: "Перевірено руки, очі, текст і фізику на фінальному кадрі" },
      { id: "av5", label: "Найкращий промт збережено у власну бібліотеку" },
    ],
    format: "guide",
    is_free: false,
    is_published: true,
    reading_time_min: 25,
    cover_url: null,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: "11111111-1111-4111-8111-111111111102",
      slug: "design-visual",
      name: "Дизайн & Візуал",
      description: "ШІ-візуал: фотопромти, відеопромти, світло, камера та готові сцени.",
      icon: "Palette",
      accent_color: "#243BFF",
      sort_order: 4,
      is_published: true,
      created_at: new Date().toISOString(),
    },
  },
  {
    id: "33333333-3333-4333-8333-333333333305",
    category_id: "11111111-1111-4111-8111-111111111107",
    subcategory_id: null,
    slug: "not-all-truth-ai-safety",
    title: "Не все, що бачите, правда — посібник із розпізнавання ШІ-підробок",
    summary:
      "Для людей старшого віку та всіх початківців: просто, великим шрифтом, на прикладах. Три кроки захисту, дипфейки, шахрайські дзвінки «Бабусю, це я!», перевірка фото і тест.",
    preview_html: `
      <p><strong>Комп'ютер уже вміє створювати фото, відео й голоси, схожі на справжні. Боятися не треба — треба знати кілька простих правил.</strong></p>
      <h2>Три кроки, які вас захистять</h2>
      <ul>
        <li><strong>1. ЗУПИНИСЬ:</strong> не натискайте, не платіть, не пересилайте («Зачекаю 10 хвилин»).</li>
        <li><strong>2. ПЕРЕВІР:</strong> знайдіть інше надійне джерело («Хто ще про це пише?»).</li>
        <li><strong>3. ЗАПИТАЙ:</strong> покажіть рідним чи знайомим («Подивись, будь ласка, це правда?»).</li>
      </ul>
      <p><em>Чесна людина зачекає, поки ви перевірите. Шахрай буде квапити.</em></p>
    `,
    product_slug: "not-all-truth-ai",
    price_uah: 99,
    file_id: "not-all-truth-ai",
    preview_images: [
      "/previews/truth-ai-p1.png",
      "/previews/truth-ai-p2.png",
      "/previews/truth-ai-p6.png",
    ],
    body_html: `
      <h2>1. Що таке ШІ та чотири сигнали тривоги</h2>
      <p>ШІ — це програма, яка вчиться на мільйонах текстів і картинок. Гарно й упевнено ще не означає правдиво. Якщо бачите хоча б два сигнали тривоги — <strong>Поспіх, Страх і жалість, Гроші, Таємниця</strong> — припиняйте розмову й перевіряйте.</p>
      <h2>2. Підроблені фото, відео (дипфейки) та дзвінки</h2>
      <ul>
        <li><strong>Фото:</strong> перевіряйте не лише пальці й написи, а й три питання: хто виклав, де й коли це було, навіщо мені це показують?</li>
        <li><strong>Дзвінок «Бабусю, це я!»:</strong> знайомий голос більше не доказ. Домовтесь про <strong>сімейне таємне слово</strong>, кладіть слухавку й передзвонюйте рідним самі.</li>
        <li><strong>Чого не кажуть НІКОМУ:</strong> PIN-код, 3 цифри на звороті картки, код із SMS, паролі.</li>
      </ul>
      <h2>3. Пастки, фейки та пам'ятка</h2>
      <p>Розбір типових пасток («Вам належить виплата», «заробіток за тиждень», «чудо-ліки», «самотнє серце», «посилка 35 грн»), інструкція перевірки новин у Google та Google Lens, контакти допомоги (102, Кіберполіція 0 800 505 170), тест на 8 ситуацій із відповідями та пам'ятка біля телефону.</p>
    `,
    prompt_text: null,
    checklist_items: [
      { id: "tr1", label: "Кваплять? Не поспішаю — чекаю 10 хвилин" },
      { id: "tr2", label: "Просять PIN, 3 цифри чи код із SMS? Не кажу нікому" },
      { id: "tr3", label: "«Рідний» просить гроші? Кладу слухавку й передзвонюю сам(-а)" },
      { id: "tr4", label: "Придумано сімейне таємне слово з близькими" },
      { id: "tr5", label: "Не впевнений у новині чи фото? Не пересилаю друзям" },
    ],
    format: "guide",
    is_free: false,
    is_published: true,
    reading_time_min: 15,
    cover_url: null,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: "11111111-1111-4111-8111-111111111107",
      slug: "digital-safety",
      name: "Цифрова безпека",
      description: "Як розпізнавати ШІ-підробки, дипфейки, фейки й захищати близьких.",
      icon: "Shield",
      accent_color: "#147D64",
      sort_order: 5,
      is_published: true,
      created_at: new Date().toISOString(),
    },
  },
  {
    id: "33333333-3333-4333-8333-333333333306",
    category_id: "11111111-1111-4111-8111-111111111103",
    subcategory_id: null,
    slug: "start-loud-blogging-guide",
    title: "ПОЧНИ ГОЛОСНО — як стати блогером, не боятися осуду та знайти нішу",
    summary:
      "60-сторінковий посібник + робочий зошит для старту з нуля: 4 ролі автора, драбина сміливості, протокол після хейту, 4 кола пошуку ніші, правило 70/20/10 і план на 30 днів.",
    preview_html: `
      <p><strong>Твоя мета на старті — не ідеальний блог, а перший чесний допис.</strong> Не треба бути найкращим — треба бути корисним, цікавим або близьким комусь конкретному.</p>
      <h2>Що всередині (6 розділів, 60 сторінок)</h2>
      <ul>
        <li><strong>01 Чому саме ти:</strong> 4 ролі блогера (Експерт, Дослідник, Оповідач, Куратор), 5 міфів і твоє «навіщо».</li>
        <li><strong>02 Страх осуду:</strong> ефект прожектора, драбина сміливості (8 кроків), протокол після хейту, виклик «7 днів видимості».</li>
        <li><strong>03 Твоя ніша:</strong> 4 кола пошуку (Інтерес, Досвід, Запит, Витривалість), матриця вибору, правило 70/20/10.</li>
        <li><strong>04–06 Голос, контент і 30 днів:</strong> портрет читача, 4 опори контенту, робота пакетами, читання статистики та перші гроші.</li>
      </ul>
    `,
    product_slug: "start-loud-blogging",
    price_uah: 149,
    file_id: "start-loud",
    preview_images: [
      "/previews/start-loud-p1.png",
      "/previews/start-loud-p3.png",
      "/previews/start-loud-p16.png",
    ],
    body_html: `
      <h2>01–02. Роль автора та подолання страху осуду</h2>
      <p>«Я ще вчуся» — теж сильна позиція (роль Дослідника). Пам'ятай про <em>ефект прожектора</em>: люди думають про тебе значно менше, ніж тобі здається. Використовуй <strong>Драбину сміливості</strong> (від відео для себе до перших 10–15 секунд у кадрі) і правило «достатньо добре» — зроблена публікація вчить, ідеальна чернетка мовчить.</p>
      <h2>03–04. Твоя ніша, аудиторія та голос</h2>
      <p>Формула ніші: <em>«Я допомагаю [кому] отримати [що] через [мій підхід]»</em>. Якщо інтересів багато — застосуй спосіб «дерево» та правило <strong>70/20/10</strong> (70% основна тема, 20% суміжне, 10% експерименти). Пиши одній людині так, як пояснював би другові.</p>
      <h2>05–06. Система без вигорання та 30-денний план</h2>
      <p>Чергуй 4 опори контенту (Користь, Історія, Думка, Розмова), працюй пакетами (ідеї в Пн, тексти в Ср, зйомка в Сб) і порівнюй себе лише з собою місяць тому.</p>
    `,
    prompt_text: `Допоможи мені сформулювати нішу та перший допис-знайомство за формулою з воркбуку «ПОЧНИ ГОЛОСНО»:
1. Формула ніші: Я допомагаю [кому] отримати [що] через [мій підхід].
2. Чернетка першого допису: «Привіт, я... Мені цікаво / я вчуся... Тут буде... Почав вести блог, тому що... Запитання до читача».`,
    checklist_items: [
      { id: "sl1", label: "Визначити своє «навіщо» та обрати головну роль (Експерт/Дослідник/Оповідач/Куратор)" },
      { id: "sl2", label: "Пройти 4 кола пошуку ніші та сформулювати формулу" },
      { id: "sl3", label: "Оформити шапку профілю (хто, для кого, що отримає, 1 дія)" },
      { id: "sl4", label: "Написати 30 ідей у банк ідей за 20 хвилин" },
      { id: "sl5", label: "Опублікувати перший чесний допис-знайомство за правилом «достатньо добре»" },
    ],
    format: "guide",
    is_free: false,
    is_published: true,
    reading_time_min: 25,
    cover_url: null,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: "11111111-1111-4111-8111-111111111103",
      slug: "content-marketing",
      name: "Контент & Маркетинг",
      description: "SMM без крінжу: ідеї, контент-план, тренди, дизайн, тексти та аналітика.",
      icon: "Megaphone",
      accent_color: "#FF795C",
      sort_order: 3,
      is_published: true,
      created_at: new Date().toISOString(),
    },
  },
];

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return Boolean(url && !url.includes("placeholder.supabase.co"));
}

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) return DEMO_CATEGORIES;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return DEMO_CATEGORIES;
    return data as Category[];
  } catch {
    return DEMO_CATEGORIES;
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return DEMO_PRODUCTS;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_published", true)
      .order("is_featured", { ascending: false });

    if (error || !data || data.length === 0) return DEMO_PRODUCTS;
    return data as Product[];
  } catch {
    return DEMO_PRODUCTS;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getContents(): Promise<Content[]> {
  if (!isSupabaseConfigured()) return DEMO_CONTENTS;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("contents")
      .select("*, category:categories(*)")
      .eq("is_published", true)
      .order("published_at", { ascending: false });

    if (error || !data || data.length === 0) return DEMO_CONTENTS;
    return data as Content[];
  } catch {
    return DEMO_CONTENTS;
  }
}

export async function getContentBySlug(slug: string): Promise<Content | null> {
  const contents = await getContents();
  return contents.find((c) => c.slug === slug) ?? null;
}

export async function getCurrentUserEntitlements(
  userId?: string
): Promise<Entitlement[]> {
  if (!userId || !isSupabaseConfigured()) return [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("entitlements")
      .select("*, entitlement_contents(content_id)")
      .eq("user_id", userId)
      .eq("is_active", true);

    if (error || !data) return [];
    return data as Entitlement[];
  } catch {
    return [];
  }
}
