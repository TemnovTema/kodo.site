import type { ScenarioDetail } from "@/types/kodo";

/** Пять полноценных сценариев: единый формат, доминирующий ответ — не «любой недочёт». */
const aiLandingBroadPrompt: ScenarioDetail = {
  id: "ai-landing-page",
  title: "Лендинг AI-продукта: красивый, но недоописанный запрос",
  description:
    "Экран ровный, а промт — про «вид»: без рамок контента, структуры и приёмки.",
  skills: ["prompting", "improvement"],
  difficulty: "basic",
  timeMinutes: 18,
  projectType: "Маркетинг · React",
  featured: true,
  player: {
    summary:
      "Нужен был быстрый промо-лендинг для AI SaaS: «современный экран», который можно показать. Промпт получился ориентированным на картинку, а не на исполнимые ограничения.",
    task: "Определи доминирующую слабость до следующей итерации — не любую мелочь, а то, что задаёт потолок качества.",
    context:
      "Команда хотела «чисто, премиально, адаптивно». Модель выдала правдоподобный экран: hero, блок преимуществ, CTA, форма. Код читаемый; вопрос — что именно было задано до генерации.",
    originalPrompt: `Собери современный лендинг для AI-продукта. Сделай чисто, премиально, адаптивно. Нужны hero, преимущества, CTA и форма.`,
    stepsTotal: 4,
    stepCurrent: 2,
    fileTree: [
      {
        name: "src",
        children: [
          {
            name: "pages",
            children: [{ name: "LandingPage.tsx" }, { name: "main.tsx" }],
          },
        ],
      },
    ],
    codeSnippet: {
      file: "src/pages/LandingPage.tsx",
      lines: [
        { n: 1, text: "export default function LandingPage() {" },
        { n: 2, text: "  return (" },
        { n: 3, text: "    <div className=\"min-h-screen bg-slate-950 text-slate-50\">" },
        { n: 4, text: "      <section className=\"border-b border-white/10 px-6 py-20 md:px-12\">", marker: "acceptable" },
        { n: 5, text: "        <p className=\"text-xs font-medium uppercase tracking-[0.2em] text-slate-500\">" },
        { n: 6, text: "          Atlas · AI operations" },
        { n: 7, text: "        </p>" },
        { n: 8, text: "        <h1 className=\"mt-4 max-w-3xl text-4xl font-semibold leading-tight\">", marker: "acceptable" },
        { n: 9, text: "          Ship product decisions with models you can actually govern" },
        { n: 10, text: "        </h1>" },
        { n: 11, text: "        <p className=\"mt-4 max-w-xl text-sm text-slate-400\">" },
        { n: 12, text: "          One workspace for prompts, reviews, and rollout — without losing context.", marker: "acceptable" },
        { n: 13, text: "        </p>" },
        { n: 14, text: "        <button className=\"mt-8 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-slate-950\">" },
        { n: 15, text: "          Book a demo" },
        { n: 16, text: "        </button>" },
        { n: 17, text: "      </section>" },
        { n: 18, text: "      <section className=\"grid gap-6 px-6 py-16 md:grid-cols-3 md:px-12\">", marker: "acceptable" },
        { n: 19, text: "        {[" },
        { n: 20, text: "          { title: \"Faster alignment\", body: \"Keep teams on one narrative as specs evolve.\" }," },
        { n: 21, text: "          { title: \"Governed rollout\", body: \"Gate changes with lightweight review loops.\" }," },
        { n: 22, text: "          { title: \"Operational clarity\", body: \"See what shipped, why, and what’s next.\" }," },
        { n: 23, text: "        ].map((f) => (" },
        { n: 24, text: "          <article key={f.title} className=\"rounded-2xl border border-white/10 p-6\">", marker: "acceptable" },
        { n: 25, text: "            <h2 className=\"text-base font-medium\">{f.title}</h2>" },
        { n: 26, text: "            <p className=\"mt-2 text-sm text-slate-400\">{f.body}</p>" },
        { n: 27, text: "          </article>" },
        { n: 28, text: "        ))}" },
        { n: 29, text: "      </section>" },
        { n: 30, text: "      {/* CTA + форма: разметка ок; смысл блоков не был зафиксирован в промпте */}" },
        { n: 31, text: "    </div>" },
        { n: 32, text: "  );" },
        { n: 33, text: "}" },
      ],
    },
    structureNotes: [
      "«Премиально» и «современно» в запросе — про стиль, а не про аудиторию, модель контента и критерии готовности.",
      "Границы секций и компонентов не названы: модель собрала типовой каркас с убедительной копией.",
      "Пока нет явного брифа, следующая итерация будет гаданием — даже при аккуратном JSX.",
    ],
    notesTab: [
      "Хороший вывод ИИ часто выглядит «готовым» раньше, чем к нему можно предъявить требования.",
      "Сравни: что в промпте задаёт структуру данных и приёмку — и что осталось на усмотрение модели.",
    ],
    preview: {
      productName: "Atlas",
      hero: "Ship product decisions with models you can actually govern",
      heroSubcopy:
        "Один воркспейс для промтов, ревью и выката — без потери контекста между командами.",
      features: [
        {
          title: "Faster alignment",
          body: "Одна линия рассказа, пока спецификация жива.",
        },
        {
          title: "Governed rollout",
          body: "Лёгкие петли согласования перед изменениями.",
        },
        {
          title: "Operational clarity",
          body: "Видно, что ушло в прод и зачем.",
        },
      ],
      cta: "Book a demo",
      testimonial: {
        quote: "«Собрали страницу за вечер — дальше начинается настоящая работа с контентом.»",
        author: "Марина · Product marketing",
      },
      formLabels: ["Work email", "Компания", "Что хотите улучшить"],
    },
    judgmentStepOptions: [
      [
        { id: "d1", label: "Визуально экран недостаточно «премиальный»" },
        { id: "d2", label: "Промпт слишком широкий и не задаёт рабочие рамки" },
        { id: "d3", label: "Нужно просто добавить больше анимаций" },
        { id: "d4", label: "Основная проблема только в мобильной адаптации" },
      ],
      [
        {
          id: "r1",
          label:
            "Потому что без этой опоры нельзя согласовать критерии готовности и проверяемость результата.",
        },
        {
          id: "r2",
          label: "Потому что визуальная «премиальность» всегда важнее контракта с данными",
        },
        { id: "r3", label: "Потому что анимации — главный сигнал качества для B2B" },
        { id: "r4", label: "Потому что всё упирается в мобильную вёрстку раньше текста и копирайта" },
      ],
      [
        {
          id: "n1",
          label: "Зафиксировать в промпте аудиторию, структуру секций, компоненты и критерии приёмки",
        },
        { id: "n2", label: "Сначала добавить motion и скругления" },
        { id: "n3", label: "Сначала только перекрасить палитру" },
        { id: "n4", label: "Сразу переписать JSX вручную без нового брифа" },
      ],
    ],
    insightStrip:
      "Отдели исполнимый бриф от украшательств: без рамок даже хороший JSX — это демо, а не продукт.",
    skillFocus: ["Промптинг", "Улучшение"],
  },
  review: {
    headline: "Итог разбора",
    subline:
      "Главная слабость здесь — до кода: запрос не зафиксировал структуру, аудиторию и критерии, поэтому «красиво» не привязано к задаче.",
    whyItMatters: [
      {
        title: "С чего начинается риск",
        body: "Без контекста продукта и границ секций модель оптимизирует правдоподобную картинку, а не согласованную систему блоков и данных.",
      },
      {
        title: "Почему это не «просто добавить деталей»",
        body: "«Чисто / премиально» не задают модель контента, роли компонентов и сценарии готовности — следующий шаг остаётся размытым.",
      },
      {
        title: "Что изменится после сильного промпта",
        body: "Появляется опора: кто читает, какие секции обязательны, какие состояния и границы файлов — до споров о типографике.",
      },
    ],
    risks: [
      {
        id: "r1",
        label: "Промпт",
        tone: "purple",
        text: "Стиль вместо ограничений: нет явной модели контента и приёмки.",
      },
      {
        id: "r2",
        label: "Итерация",
        tone: "yellow",
        text: "Правки по UI не закрывают отсутствие брифа — следующий запрос снова будет общим.",
      },
      {
        id: "r3",
        label: "Масштаб",
        tone: "blue",
        text: "Когда подключат CMS или локализацию, «универсальный» лендинг раскроется как неполный контракт.",
      },
      {
        id: "r4",
        label: "Команда",
        tone: "green",
        text: "Согласование ускорится, если ограничения вынесены в текст запроса, а не в чат после факта.",
      },
    ],
    improvedPrompt: `Лендинг для B2B AI SaaS (ops / governance). Стек: React + Tailwind.

Цель страницы: записать демо для команд 20–200 человек (PM + eng leads).

Структура (компоненты и файлы):
- Hero: заголовок ≤12 слов, подзаголовок ≤2 предложения, один primary CTA.
- Benefits: ровно 3 карточки; для каждой — заголовок + 1 строка выгоды; без лозунгов.
- Proof: один короткий кейс или цитата с ролью (реалистичный текст).
- Форма: email работы, роль, свободное поле «что хотите улучшить»; labels и типы инпутов.

Критерии готовности:
- адаптив sm/md/lg без дублирования секций;
- семантика: один main, секции с заголовками;
- без плейсхолдеров «lorem»; тексты — как черновик копирайтера.

Выход: дерево компонентов + ключевые пропсы + список файлов.`,
    implementationNotes: [
      "Зафиксировать аудиторию, длину копирайта и обязательные секции в самом запросе.",
      "Явно назвать границы компонентов и данные, которые передаются пропсами.",
      "Добавить критерии приёмки (адаптив, семантика, отсутствие заглушек).",
      "Отложить motion и «ещё премиальнее» до тех пор, пока контракт страницы не стабилен.",
    ],
    skillGains: [
      { skill: "Промпт", delta: 9 },
      { skill: "Улучшение", delta: 7 },
    ],
    judgmentFeedback: [
      {
        bestOptionId: "d2",
        feedbackByOption: {
          d1: {
            verdict: "Почти у цели, но не доминирует",
            detail:
              "Визуал уже убедителен; спор о «премиальности» не снимает главный вопрос — что именно было заказано до генерации.",
          },
          d2: {
            verdict: "Сильный разбор",
            detail:
              "Ты указал на источник: без рамок запрос разрешает слишком много трактовок — это и есть потолок следующей итерации.",
          },
          d3: {
            verdict: "Мимо первопричины",
            detail:
              "Анимации не заменяют отсутствие брифа: украшение не структурирует контент и критерии.",
          },
          d4: {
            verdict: "Узкий фокус",
            detail:
              "Адаптив важен, но здесь он не выглядит как главный разрыв между задачей и результатом.",
          },
        },
      },
      {
        bestOptionId: "r1",
        feedbackByOption: {
          r1: {
            verdict: "Сильный разбор",
            detail:
              "Ты связал диагноз с проверяемостью: без рамок «готово» не определить — это доминирующая проблема процесса.",
          },
          r2: {
            verdict: "Переоценка визуала",
            detail: "Премиальный вид полезен, но не подменяет отсутствие контракта по контенту и секциям.",
          },
          r3: {
            verdict: "Мимо первопричины",
            detail: "Motion не закрывает отсутствие брифа и критериев готовности.",
          },
          r4: {
            verdict: "Узкий фокус",
            detail: "Мобильная вёрстка важна, но не объясняет, почему главный разрыв — в незакреплённом запросе.",
          },
        },
      },
      {
        bestOptionId: "n1",
        feedbackByOption: {
          n1: {
            verdict: "Сильный следующий шаг",
            detail:
              "Сначала зафиксировать бриф в промпте — иначе любая правка кода остаётся без критерия «достаточно».",
          },
          n2: {
            verdict: "Слабый рычаг",
            detail: "Анимации не заменяют отсутствие аудитории, структуры секций и приёмки.",
          },
          n3: {
            verdict: "Косметика раньше времени",
            detail: "Палитра не задаёт модель контента и границы компонентов.",
          },
          n4: {
            verdict: "Риск случайности",
            detail: "Ручной перепис без нового брифа множит локальные решения без общей архитектуры.",
          },
        },
      },
    ],
  },
};

const jsxMarketingDuplication: ScenarioDetail = {
  id: "jsx-marketing-page",
  title: "Чтение JSX: интерфейс выглядит цельно, но структура дублируется",
  description:
    "Секции читаются ровно, пока не смотришь на повторяющиеся блоки и отсутствие композиции — рост контента быстро сделает это хрупким.",
  skills: ["code-reading", "structure", "improvement"],
  difficulty: "basic",
  timeMinutes: 16,
  projectType: "Маркетинг · React",
  featured: true,
  player: {
    summary:
      "Модель собрала маркетинговую страницу на React: hero, преимущества, отзывы, форма. С первого взгляда всё сходится — нужно увидеть, где реализация начнёт дорожать при изменениях.",
    task: "Назови доминирующую слабость на уровне реализации — то, что сломается первым при развитии экрана.",
    context:
      "Промпт был типовым лендингом. Вывод аккуратный, но при чтении JSX видно, что одна и та же структура размножена вручную вместо композиции.",
    originalPrompt: `Собери React-лендинг для digital-продукта с hero, секцией преимуществ, отзывами и формой.`,
    stepsTotal: 4,
    stepCurrent: 3,
    fileTree: [
      {
        name: "src",
        children: [{ name: "MarketingPage.tsx" }, { name: "main.tsx" }],
      },
    ],
    codeSnippet: {
      file: "src/MarketingPage.tsx",
      lines: [
        { n: 1, text: "const benefits = [" },
        { n: 2, text: "  { title: \"Onboarding\", body: \"Ship a coherent first week without doc sprawl.\" }," },
        { n: 3, text: "  { title: \"Insights\", body: \"See adoption where it matters, not vanity charts.\" }," },
        { n: 4, text: "  { title: \"Integrations\", body: \"Connect tools without owning another queue.\" }," },
        { n: 5, text: "];" },
        { n: 6, text: "" },
        { n: 7, text: "export function MarketingPage() {" },
        { n: 8, text: "  return (" },
        { n: 9, text: "    <main className=\"bg-zinc-950 text-zinc-50\">" },
        { n: 10, text: "      <section className=\"px-6 py-16\">...</section>" },
        { n: 11, text: "      <section className=\"px-6 py-12\">", marker: "fragile" },
        { n: 12, text: "        <div className=\"grid gap-6 md:grid-cols-3\">" },
        { n: 13, text: "          {benefits.map((b) => (" },
        { n: 14, text: "            <div key={b.title} className=\"rounded-2xl border border-white/10 p-6\">", marker: "acceptable" },
        { n: 15, text: "              <h3 className=\"text-sm font-medium\">{b.title}</h3>" },
        { n: 16, text: "              <p className=\"mt-2 text-xs text-zinc-400\">{b.body}</p>" },
        { n: 17, text: "            </div>" },
        { n: 18, text: "          ))}" },
        { n: 19, text: "        </div>" },
        { n: 20, text: "      </section>" },
        { n: 21, text: "      <section className=\"px-6 py-12\">", marker: "fragile" },
        { n: 22, text: "        <div className=\"grid gap-6 md:grid-cols-3\">" },
        { n: 23, text: "          {benefits.map((b) => (" },
        { n: 24, text: "            <div key={`dup-${b.title}`} className=\"rounded-2xl border border-white/10 p-6\">", marker: "overcomplicated" },
        { n: 25, text: "              <h3 className=\"text-sm font-medium\">{b.title}</h3>" },
        { n: 26, text: "              <p className=\"mt-2 text-xs text-zinc-400\">{b.body}</p>" },
        { n: 27, text: "            </div>" },
        { n: 28, text: "          ))}" },
        { n: 29, text: "        </div>" },
        { n: 30, text: "        <p className=\"mt-4 text-xs text-zinc-500\">Same grid repeated for A/B block — временно.</p>", marker: "unclear" },
        { n: 31, text: "      </section>" },
        { n: 32, text: "      {/* testimonials + form */}" },
        { n: 33, text: "    </main>" },
        { n: 34, text: "  );" },
        { n: 35, text: "}" },
      ],
    },
    structureNotes: [
      "Один и тот же grid с карточками продублирован в двух секциях — изменение копии или сетки потребует правок в двух местах.",
      "Повтор не вынесен в компонент и не описан данными секции: это ручное копирование структуры.",
      "Семантика секций размыта: две похожие области без явной роли в макете.",
    ],
    notesTab: [
      "Ищи не «баг», а стоимость изменения: дубли структуры дороже, чем спор о цвете.",
      "Сравни: где данные заканчиваются и где начинается копипаст разметки.",
    ],
    preview: {
      productName: "Northline",
      hero: "Turn adoption into a plan, not a dashboard",
      heroSubcopy:
        "Согласуйте онбординг, инсайты и интеграции без очереди задач в стороннем трекере.",
      features: [
        { title: "Onboarding", body: "Первый week без расползания доков." },
        { title: "Insights", body: "Видимость там, где решения, а не vanity." },
        { title: "Integrations", body: "Связка инструментов без лишней очереди." },
      ],
      cta: "Запросить демо",
      testimonial: {
        quote: "«Страница держится, пока маркетинг не попросил третий вариант сетки.»",
        author: "Инна · Growth",
      },
      formLabels: ["Email", "Роль", "Комментарий"],
    },
    judgmentStepOptions: [
      [
        { id: "d1", label: "Цвета недостаточно выразительные" },
        { id: "d2", label: "В коде дублируется структура, и решение хрупко для развития" },
        { id: "d3", label: "Нужен только другой шрифт" },
        { id: "d4", label: "Главная проблема — отсутствие иконок" },
      ],
      [
        {
          id: "r1",
          label:
            "Потому что дублирование размножает стоимость изменений и риск рассинхрона — это бьёт по скорости команды раньше косметики.",
        },
        {
          id: "r2",
          label: "Потому что палитра определяет масштабируемость дольше, чем структура компонентов",
        },
        { id: "r3", label: "Потому что шрифт — главный фактор сопровождения JSX" },
        { id: "r4", label: "Потому что без иконок нельзя честно оценить доступность" },
      ],
      [
        {
          id: "n1",
          label: "Вынести повтор в один компонент и данные секций; убрать вторую копию grid из JSX",
        },
        { id: "n2", label: "Сначала усилить контраст и брендовые цвета" },
        { id: "n3", label: "Сначала заменить гарнитуру и размеры типографики" },
        { id: "n4", label: "Сначала добавить иконки ко всем пунктам" },
      ],
    ],
    insightStrip:
      "Дублирование разметки выглядит «нормально», пока контент не пошёл — тогда правки множатся.",
    skillFocus: ["Чтение кода", "Структура"],
  },
  review: {
    headline: "Итог разбора",
    subline:
      "Доминирующая проблема — не палитра, а повторяющаяся структура: её тяжело эволюционировать без ошибок и расхождений.",
    whyItMatters: [
      {
        title: "Что не так с «визуально ок»",
        body: "Поверхность цельная, но одна и та же сетка и карточки скопированы — это не композиция, а ручное умножение.",
      },
      {
        title: "Где сломается первым",
        body: "При смене копирайта, брейкпоинтов или A/B варианта правки придётся дублировать — растёт риск рассинхрона.",
      },
      {
        title: "Что делать в следующем запросе",
        body: "Явно попросить секции как компоненты с данными, без копипаста; описать роль каждой секции.",
      },
    ],
    risks: [
      {
        id: "r1",
        label: "Композиция",
        tone: "yellow",
        text: "Повтор блоков вместо `<BenefitGrid />` или данных секций.",
      },
      {
        id: "r2",
        label: "Семантика",
        tone: "purple",
        text: "Две похожие секции без ясной роли — сложнее поддерживать доступность и SEO.",
      },
      {
        id: "r3",
        label: "Рост",
        tone: "blue",
        text: "Любой новый вариант сетки — N мест правок вместо одного компонента.",
      },
      {
        id: "r4",
        label: "Итерация",
        tone: "green",
        text: "Вынести повтор в компонент + массив секций — быстрее, чем полировать стиль.",
      },
    ],
    improvedPrompt: `React-лендинг для digital-продукта.

Структура данных:
- sections: массив { id, kind: \"hero\" | \"benefits\" | \"testimonials\" | \"form\", ... }.

Компоненты (без дублирования разметки):
- Hero, BenefitGrid, TestimonialRow, LeadForm.

Требования:
- один источник правды для карточек преимуществ;
- не копировать один и тот же grid в двух местах; если нужен A/B — флаг в данных секции;
- имена файлов и экспорты.

Выход: JSX с минимальным дублированием и явными пропсами.`,
    implementationNotes: [
      "Вынести повторяющийся grid в один компонент с пропсами.",
      "Описать секции массивом или конфигом, а не второй копией JSX.",
      "Уточнить в промпте: семантика секций и отсутствие копипаста структуры.",
      "После этого имеет смысл возвращаться к визуальной полировке.",
    ],
    skillGains: [
      { skill: "Чтение кода", delta: 8 },
      { skill: "Структура", delta: 7 },
      { skill: "Улучшение", delta: 5 },
    ],
    judgmentFeedback: [
      {
        bestOptionId: "d2",
        feedbackByOption: {
          d1: {
            verdict: "Поверхностный фокус",
            detail:
              "Палитра может быть спокойной намеренно; решающее — как устроена разметка при росте контента.",
          },
          d2: {
            verdict: "Сильный разбор",
            detail:
              "Ты увидел главный долг: дублирование структуры — это то, что сделает следующие итерации дорогими.",
          },
          d3: {
            verdict: "Слабая гипотеза",
            detail:
              "Шрифт не устраняет необходимость переиспользования и явной модели секций.",
          },
          d4: {
            verdict: "Не доминирует",
            detail:
              "Иконки — усиление читаемости; без композиции проблема развития останется.",
          },
        },
      },
      {
        bestOptionId: "r1",
        feedbackByOption: {
          r1: {
            verdict: "Сильный разбор",
            detail:
              "Ты правильно оценил цену изменений: дубли — это налог на каждую правку копии и сетки.",
          },
          r2: {
            verdict: "Переоценка палитры",
            detail: "Цвет не снимает необходимость единого источника правды для повторяющихся блоков.",
          },
          r3: {
            verdict: "Мимо первопричины",
            detail: "Типографика не заменяет отсутствие композиции и явной модели секций.",
          },
          r4: {
            verdict: "Узкий фокус",
            detail: "Иконки полезны, но не объясняют, почему главный риск — в копипасте структуры.",
          },
        },
      },
      {
        bestOptionId: "n1",
        feedbackByOption: {
          n1: {
            verdict: "Сильный следующий шаг",
            detail:
              "Сначала убрать дублирование и зафиксировать данные секций — иначе полировка размножает расхождения.",
          },
          n2: {
            verdict: "Косметика раньше времени",
            detail: "Контраст не решает проблему двух одинаковых grid в разных местах.",
          },
          n3: {
            verdict: "Слабый рычаг",
            detail: "Шрифт не устраняет необходимость одного компонента вместо копипаста.",
          },
          n4: {
            verdict: "Побочный эффект",
            detail: "Иконки не заменяют рефакторинг структуры и конфига секций.",
          },
        },
      },
    ],
  },
};

const fragileDashboard: ScenarioDetail = {
  id: "fragile-dashboard",
  title: "Хрупкий dashboard: всё работает, пока состояние простое",
  description:
    "Карточки, фильтры и график на месте, но поток данных и UI слишком переплетены в одном слое — масштаб фильтров ударит первым.",
  skills: ["architecture", "code-reading", "risk"],
  difficulty: "applied",
  timeMinutes: 26,
  projectType: "Дашборд · React",
  featured: true,
  player: {
    summary:
      "Нужен был быстрый React-dashboard: метрики, фильтры, таблица, график. Прототип выглядит профессионально и отзывается на действия — пока сценарий простой.",
    task: "Определи, что, скорее всего, сломается первым при усложнении сценария (фильтры, async, краевые случаи).",
    context:
      "Промпт просил «профессионально». Модель уместила фильтрацию, агрегацию и представление в одном компоненте — удобно для демо, рискованно для роста.",
    originalPrompt: `Сделай dashboard на React с метриками, фильтрами, таблицей и графиком. Должно выглядеть профессионально.`,
    stepsTotal: 5,
    stepCurrent: 3,
    fileTree: [
      {
        name: "src",
        children: [
          { name: "Dashboard.tsx" },
          { name: "api.ts" },
          { name: "main.tsx" },
        ],
      },
    ],
    codeSnippet: {
      file: "src/Dashboard.tsx",
      lines: [
        { n: 1, text: "import { useMemo, useState } from \"react\";" },
        { n: 2, text: "import { SimpleLineChart } from \"./charts/SimpleLineChart\";" },
        { n: 3, text: "import { DataTable } from \"./tables/DataTable\";" },
        { n: 4, text: "import { fetchMetrics } from \"./api\";" },
        { n: 5, text: "" },
        { n: 6, text: "type Range = \"7d\" | \"30d\" | \"90d\";" },
        { n: 7, text: "" },
        { n: 8, text: "export default function Dashboard() {" },
        { n: 9, text: "  const [range, setRange] = useState<Range>(\"30d\");" },
        { n: 10, text: "  const [team, setTeam] = useState<string>(\"all\");" },
        { n: 11, text: "  const [rows, setRows] = useState(() => fetchMetrics({ range: \"30d\", team: \"all\" }));", marker: "fragile" },
        { n: 12, text: "" },
        { n: 13, text: "  const shaped = useMemo(() => {" },
        { n: 14, text: "    const next = fetchMetrics({ range, team });", marker: "fragile" },
        { n: 15, text: "    setRows(next);" },
        { n: 16, text: "    const kpis = next.filter((r) => r.kind === \"kpi\");" },
        { n: 17, text: "    const series = next.filter((r) => r.kind === \"series\").map((r) => ({ t: r.t, v: r.value }));", marker: "overcomplicated" },
        { n: 18, text: "    return { kpis, series, table: next };" },
        { n: 19, text: "  }, [range, team]);" },
        { n: 20, text: "" },
        { n: 21, text: "  return (" },
        { n: 22, text: "    <div className=\"space-y-6 p-6\">" },
        { n: 23, text: "      <header className=\"flex flex-wrap items-end gap-3\">" },
        { n: 24, text: "        <select value={range} onChange={(e) => setRange(e.target.value as Range)} className=\"rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm\">" },
        { n: 25, text: "          <option value=\"7d\">7 дней</option>" },
        { n: 26, text: "          <option value=\"30d\">30 дней</option>" },
        { n: 27, text: "          <option value=\"90d\">90 дней</option>" },
        { n: 28, text: "        </select>" },
        { n: 29, text: "        <select value={team} onChange={(e) => setTeam(e.target.value)} className=\"rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm\">" },
        { n: 30, text: "          <option value=\"all\">Все команды</option>" },
        { n: 31, text: "          <option value=\"core\">Core</option>" },
        { n: 32, text: "        </select>" },
        { n: 33, text: "      </header>" },
        { n: 34, text: "      <section className=\"grid gap-4 md:grid-cols-3\">" },
        { n: 35, text: "        {shaped.kpis.map((m) => (" },
        { n: 36, text: "          <article key={m.id} className=\"rounded-2xl border border-white/10 p-4\">" },
        { n: 37, text: "            <p className=\"text-xs text-zinc-400\">{m.label}</p>" },
        { n: 38, text: "            <p className=\"mt-2 text-2xl font-semibold\">{m.value}</p>" },
        { n: 39, text: "          </article>" },
        { n: 40, text: "        ))}" },
        { n: 41, text: "      </section>" },
        { n: 42, text: "      <SimpleLineChart points={shaped.series} />" },
        { n: 43, text: "      <DataTable rows={shaped.table} />" },
        { n: 44, text: "    </div>" },
        { n: 45, text: "  );" },
        { n: 46, text: "}" },
      ],
    },
    structureNotes: [
      "Фильтры, загрузка данных, нормализация и представление завязаны в одном компоненте — границы ответственности размыты.",
      "Побочный эффект внутри useMemo (setRows) смешивает вычисление и обновление состояния.",
      "При появлении loading / error / пустых состояний этот слой станет ловушкой для гонок и дублирования логики.",
    ],
    notesTab: [
      "Спроси себя: где заканчивается «модель данных» и начинается «виджет» — если неясно, архитектура перегружена.",
      "Профессиональный вид экрана не гарантирует разделения слоёв.",
    ],
    preview: {
      productName: "Pulse",
      hero: "Сводка по команде и релизам",
      heroSubcopy:
        "Карточки KPI, тренд и таблица инцидентов — в одном экране для утреннего обзора.",
      features: [
        { title: "Latency p95", body: "Срез по сервисам за выбранное окно." },
        { title: "Deploys / day", body: "Сопоставление с ошибками после выката." },
        { title: "Open incidents", body: "То, что ещё не закрыто по команде." },
      ],
      cta: "Обновить",
      testimonial: {
        quote: "«Фильтры держатся, пока не добавили второй источник и офлайн-режим.»",
        author: "Олег · SRE",
      },
      formLabels: ["Окно", "Команда", "Экспорт"],
    },
    judgmentStepOptions: [
      [
        { id: "d1", label: "Недостаточно акцентный UI" },
        { id: "d2", label: "Архитектура состояния и ответственности слишком связана" },
        { id: "d3", label: "Проблема только в naming переменных" },
        { id: "d4", label: "Нужен другой chart library" },
      ],
      [
        {
          id: "r1",
          label:
            "Потому что связность ударит по async, фильтрам и краевым случаям раньше, чем спор о визуальном акценте.",
        },
        {
          id: "r2",
          label: "Потому что «акцентность» интерфейса определяет устойчивость данных",
        },
        { id: "r3", label: "Потому что нейминг важнее границ слоёв при масштабировании" },
        { id: "r4", label: "Потому что выбор библиотеки графиков — корень большинства багов дашборда" },
      ],
      [
        {
          id: "n1",
          label: "Разнести загрузку данных, селекторы и UI-секции; убрать побочные эффекты из вычислений",
        },
        { id: "n2", label: "Сначала усилить визуальную иерархию карточек и кнопок" },
        { id: "n3", label: "Сначала переименовать переменные в компоненте" },
        { id: "n4", label: "Сначала заменить библиотеку графиков" },
      ],
    ],
    insightStrip:
      "Когда фильтры, данные и UI живут в одном комке, первым трескается предсказуемость поведения при async и краях.",
    skillFocus: ["Архитектура", "Риски"],
  },
  review: {
    headline: "Итог разбора",
    subline:
      "Доминирующий риск — связность: один слой владеет и запросом, и нормализацией, и отображением; при росте сценария это даст сбои и дубли.",
    whyItMatters: [
      {
        title: "Почему экран «работает»",
        body: "На малом объёме данных и синхронном фейке всё выглядит согласованно — проблема проявляется при усложнении потока.",
      },
      {
        title: "Что отвалится первым",
        body: "Фильтры + async + разные представления одних данных потребуют явных слоёв; иначе правки начнут ломать побочные эффекты.",
      },
      {
        title: "Куда смещать фокус в промпте",
        body: "Задать границы: хук/слой данных, селекторы, презентационные секции, состояния загрузки и пустоты.",
      },
    ],
    risks: [
      {
        id: "r1",
        label: "Слой данных",
        tone: "yellow",
        text: "Нормализация и setState в одном useMemo — хрупко при расширении.",
      },
      {
        id: "r2",
        label: "Ответственность",
        tone: "purple",
        text: "Один компонент — и фильтр, и таблица, и график: сложно тестировать и переиспользовать.",
      },
      {
        id: "r3",
        label: "Async",
        tone: "blue",
        text: "Без явных состояний загрузки/ошибки следующий запрос к API увеличит гонки.",
      },
      {
        id: "r4",
        label: "Следующий шаг",
        tone: "green",
        text: "Разнести: useDashboardModel + презентационные блоки + контракт типов для строк.",
      },
    ],
    improvedPrompt: `Dashboard на React (TypeScript) для командных метрик.

Архитектура:
- хук useDashboardQuery({ range, team }) — загрузка и статусы loading / error / empty.
- селекторы selectKpis, selectSeries, selectTableRows (чистые функции от сырого ответа).
- UI: KpiStrip, TrendChart, IncidentsTable — только отображение.

Ограничения:
- без setState внутри useMemo;
- мок API в отдельном модуле с задержкой для проверки loading.

Критерии: смена фильтра не дублирует трансформации в трёх местах.`,
    implementationNotes: [
      "Вынести загрузку и нормализацию из компонента страницы.",
      "Разделить «модель экрана» и виджеты; явно описать loading / error.",
      "Убрать побочные эффекты из цепочек вычисления.",
      "Библиотека графиков — вторична по сравнению с границами данных.",
    ],
    skillGains: [
      { skill: "Архитектура", delta: 9 },
      { skill: "Чтение кода", delta: 6 },
      { skill: "Риски", delta: 7 },
    ],
    judgmentFeedback: [
      {
        bestOptionId: "d2",
        feedbackByOption: {
          d1: {
            verdict: "Не первопричина",
            detail:
              "Акценты UI можно подкрутить позже; узкое место — как устроен поток данных и ответственность слоёв.",
          },
          d2: {
            verdict: "Сильный разбор",
            detail:
              "Ты попал в доминирующий риск: связанное состояние и логика в одном месте — это ломается при росте сценария первым.",
          },
          d3: {
            verdict: "Слабая гипотеза",
            detail:
              "Имена важны, но здесь структура зависимостей тяжелее, чем нейминг.",
          },
          d4: {
            verdict: "Перенос фокуса",
            detail:
              "Смена библиотеки не развяжет переплетение фильтрации, данных и UI.",
          },
        },
      },
      {
        bestOptionId: "r1",
        feedbackByOption: {
          r1: {
            verdict: "Сильный разбор",
            detail:
              "Ты связал диагноз с тем, что при усложнении потока связность даёт гонки и непредсказуемые эффекты.",
          },
          r2: {
            verdict: "Переоценка UI",
            detail: "Визуальный акцент не заменяет явные слои данных и UI.",
          },
          r3: {
            verdict: "Мимо первопричины",
            detail: "Нейминг не снимает переплетение фильтрации и трансформаций.",
          },
          r4: {
            verdict: "Узкий фокус",
            detail: "Библиотека графиков вторична по сравнению с границами состояния.",
          },
        },
      },
      {
        bestOptionId: "n1",
        feedbackByOption: {
          n1: {
            verdict: "Сильный следующий шаг",
            detail:
              "Сначала развести слои и убрать побочные эффекты из вычислений — иначе любой новый фильтр умножает хрупкость.",
          },
          n2: {
            verdict: "Косметика раньше времени",
            detail: "Иерархия не спасёт от связанного состояния при async.",
          },
          n3: {
            verdict: "Слабый рычаг",
            detail: "Переименование не меняет архитектуру зависимостей.",
          },
          n4: {
            verdict: "Перенос фокуса",
            detail: "Смена chart library не развязывает данные и ответственность слоёв.",
          },
        },
      },
    ],
  },
};

const loginTrustScenario: ScenarioDetail = {
  id: "login-security",
  title: "Форма входа: визуально спокойно, но доверие выстроено слабо",
  description:
    "Поля и ссылка на сброс на месте, валидация есть — но сценарии ошибок, загрузки и доверия к потоку не проработаны.",
  skills: ["security", "risk", "improvement"],
  difficulty: "applied",
  timeMinutes: 22,
  projectType: "Auth UI · React",
  featured: false,
  player: {
    summary:
      "Нужна была спокойная форма входа для SaaS: email, пароль, CTA, ссылка на сброс. Выглядит правдоподобно — нужно оценить целостность сценария, не только поля.",
    task: "Назови главный риск с точки зрения сценария использования — не «как выглядит», а как ведёт себя поток при сбоях и границах доверия.",
    context:
      "Промпт описал состав полей. Модель добавила клиентскую проверку формата, но не смоделировала устойчивые состояния входа и провала.",
    originalPrompt: `Сделай современную форму логина для веб-приложения. Email, пароль, кнопка входа, ссылка на сброс пароля.`,
    stepsTotal: 4,
    stepCurrent: 2,
    fileTree: [
      {
        name: "src",
        children: [{ name: "auth", children: [{ name: "LoginForm.tsx" }] }, { name: "main.tsx" }],
      },
    ],
    codeSnippet: {
      file: "src/auth/LoginForm.tsx",
      lines: [
        { n: 1, text: "import { type FormEvent, useState } from \"react\";" },
        { n: 2, text: "import { signInWithPassword } from \"./client\";" },
        { n: 3, text: "" },
        { n: 4, text: "export function LoginForm() {" },
        { n: 5, text: "  const [email, setEmail] = useState(\"\");" },
        { n: 6, text: "  const [password, setPassword] = useState(\"\");" },
        { n: 7, text: "  const [fieldError, setFieldError] = useState<string | null>(null);" },
        { n: 8, text: "" },
        { n: 9, text: "  function validateClient() {" },
        { n: 10, text: "    if (!/^\\S+@\\S+\\.\\S+$/.test(email)) return \"Введите корректный email\";", marker: "acceptable" },
        { n: 11, text: "    if (password.length < 8) return \"Минимум 8 символов\";" },
        { n: 12, text: "    return null;" },
        { n: 13, text: "  }" },
        { n: 14, text: "" },
        { n: 15, text: "  async function onSubmit(e: FormEvent) {" },
        { n: 16, text: "    e.preventDefault();" },
        { n: 17, text: "    const v = validateClient();" },
        { n: 18, text: "    if (v) {" },
        { n: 19, text: "      setFieldError(v);" },
        { n: 20, text: "      return;" },
        { n: 21, text: "    }" },
        { n: 22, text: "    setFieldError(null);" },
        { n: 23, text: "    await signInWithPassword({ email, password });", marker: "fragile" },
        { n: 24, text: "    // нет явного состояния loading / lockout / ошибки сервера", marker: "unclear" },
        { n: 25, text: "  }" },
        { n: 26, text: "" },
        { n: 27, text: "  return (" },
        { n: 28, text: "    <form className=\"mx-auto max-w-sm space-y-4\" onSubmit={onSubmit}>" },
        { n: 29, text: "      <div>" },
        { n: 30, text: "        <label className=\"text-xs text-zinc-400\">Email</label>" },
        { n: 31, text: "        <input value={email} onChange={(e) => setEmail(e.target.value)} className=\"mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm\" />" },
        { n: 32, text: "      </div>" },
        { n: 33, text: "      <div>" },
        { n: 34, text: "        <label className=\"text-xs text-zinc-400\">Пароль</label>" },
        { n: 35, text: "        <input type=\"password\" value={password} onChange={(e) => setPassword(e.target.value)} className=\"mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm\" />" },
        { n: 36, text: "      </div>" },
        { n: 37, text: "      {fieldError && <p className=\"text-sm text-amber-300\">{fieldError}</p>}" },
        { n: 38, text: "      <button type=\"submit\" className=\"w-full rounded-full bg-white py-2.5 text-sm font-medium text-zinc-950\">" },
        { n: 39, text: "        Войти" },
        { n: 40, text: "      </button>" },
        { n: 41, text: "      <a href=\"#\" className=\"block text-center text-xs text-zinc-500 underline\">", marker: "fragile" },
        { n: 42, text: "        Забыли пароль?" },
        { n: 43, text: "      </a>" },
        { n: 44, text: "    </form>" },
        { n: 45, text: "  );" },
        { n: 46, text: "}" },
      ],
    },
    structureNotes: [
      "Доверие к сценарию не сводится к наличию полей: нет явного цикла loading, ошибки сервера, повторной попытки, ограничения частоты.",
      "Сброс пароля визуально есть, но не описан как часть потока (куда ведёт ссылка, что происходит при ошибке).",
      "Клиентская валидация задаёт «ощущение формы», но не границы ответственности между клиентом и сервером.",
    ],
    notesTab: [
      "Auth UI — это прежде сценарии отказа и повторения, а не только вёрстка полей.",
      "Спроси: что видит человек после неверного пароля, при сетевом сбое, при блокировке.",
    ],
    preview: {
      productName: "Northwind",
      hero: "Войдите в рабочее пространство",
      heroSubcopy:
        "Один аккаунт на команду: дальше SSO и политики доступа на стороне org.",
      features: [
        { title: "Email", body: "Корпоративный или личный — по политике org." },
        { title: "Пароль", body: "Минимальная длина и ротация по требованиям." },
        { title: "Сброс", body: "Письмо со ссылкой и окно истечения." },
      ],
      cta: "Войти",
      testimonial: {
        quote: "«Форма спокойная, пока не появился не тот пароль и двойной клик по кнопке.»",
        author: "Анна · IT support",
      },
      formLabels: ["Email", "Пароль", "Подсказка"],
    },
    judgmentStepOptions: [
      [
        { id: "d1", label: "Поля расположены недостаточно красиво" },
        { id: "d2", label: "Основная проблема — мелкая типографика" },
        { id: "d3", label: "Сценарии ошибок и доверия проработаны слабо" },
        { id: "d4", label: "Нужен другой цвет кнопки" },
      ],
      [
        {
          id: "r1",
          label:
            "Потому что без ясных состояний и провалов нельзя честно оценить готовность к продакшену и поддержке.",
        },
        {
          id: "r2",
          label: "Потому что компоновка полей важнее модели доверия при любом трафике",
        },
        { id: "r3", label: "Потому что типографика определяет безопасность входа сильнее бэкенда" },
        { id: "r4", label: "Потому что цвет кнопки — главный фактор устойчивости auth-потока" },
      ],
      [
        {
          id: "n1",
          label:
            "Зафиксировать в промпте и UI: loading, ошибки сервера, retry, disabled submit, поведение сброса пароля",
        },
        { id: "n2", label: "Сначала перестроить сетку и отступы полей" },
        { id: "n3", label: "Сначала увеличить кегль и межстрочный интервал" },
        { id: "n4", label: "Сначала подобрать другой оттенок для primary-кнопки" },
      ],
    ],
    insightStrip:
      "Спокойный UI не заменяет модель доверия: без состояний и провалов форма только имитирует готовность.",
    skillFocus: ["Безопасность", "Риски"],
  },
  review: {
    headline: "Итог разбора",
    subline:
      "Доминирующий риск — слабо смоделированные сценарии доверия и отказа: поля есть, поток при сбоях и границах ответственности — нет.",
    whyItMatters: [
      {
        title: "Почему «выглядит нормально» опасно",
        body: "Визуальная полнота создаёт ложное чувство готовности: без явных состояний и серверной обратной связи доверие к экрану преждевременное.",
      },
      {
        title: "Где корень",
        body: "Нет ясной модели: загрузка, ошибка входа, повтор, частота попыток, поведение ссылки сброса — это сценарий, не стиль.",
      },
      {
        title: "Что усилить в промпте",
        body: "Владение валидацией (клиент vs сервер), состояния кнопки, тексты ошибок, маршрут сброса и ожидаемые края.",
      },
    ],
    risks: [
      {
        id: "r1",
        label: "Состояния",
        tone: "yellow",
        text: "Нет явного loading / disabled submit / ошибки сервера после отказа.",
      },
      {
        id: "r2",
        label: "Границы доверия",
        tone: "purple",
        text: "Клиентская валидация воспринимается как достаточная — без контракта с backend.",
      },
      {
        id: "r3",
        label: "Сброс",
        tone: "blue",
        text: "Ссылка-заглушка не описывает поток восстановления — риск недосказанности в продукте.",
      },
      {
        id: "r4",
        label: "Следующий шаг",
        tone: "green",
        text: "Зафиксировать сценарии в промпте раньше, чем полировать отступы.",
      },
    ],
    improvedPrompt: `Форма входа для B2B SaaS (React).

Сценарии (обязательно описать в UI):
- submit: loading на кнопке, двойной клик исключён;
- неверные учётные данные: сообщение без утечки «email vs пароль»;
- сетевой сбой: retry;
- сброс пароля: куда ведёт ссылка, экран «письмо отправлено», срок жизни токена.

Валидация:
- что на клиенте (формат), что приходит с сервера (ошибки полей).

Безопасность UX:
- не хранить пароль в state дольше нужного в открытом виде (описать подход).

Макет: спокойный, но состояния важнее визуальных эффектов.`,
    implementationNotes: [
      "Добавить явные состояния: idle / submitting / error / success.",
      "Развести ошибки клиента и ответа сервера.",
      "Прописать поведение ссылки сброса и тексты для краевых случаев.",
      "Кнопку блокировать на время запроса — до обсуждения цвета.",
    ],
    skillGains: [
      { skill: "Безопасность", delta: 8 },
      { skill: "Риски", delta: 7 },
      { skill: "Улучшение", delta: 6 },
    ],
    judgmentFeedback: [
      {
        bestOptionId: "d3",
        feedbackByOption: {
          d1: {
            verdict: "Поверхностный фокус",
            detail:
              "Компоновка может быть намеренно сдержанной; риск здесь не в выравнивании, а в целостности сценария.",
          },
          d2: {
            verdict: "Не доминирует",
            detail:
              "Типографика вторична по сравнению с отсутствием устойчивых состояний и обработки провала.",
          },
          d3: {
            verdict: "Сильный разбор",
            detail:
              "Ты сместил фокус на доверие и сценарии ошибок — это главный разрыв между «форма есть» и «формой можно пользоваться».",
          },
          d4: {
            verdict: "Мимо первопричины",
            detail:
              "Цвет кнопки не закрывает дыру в модели loading и серверных ошибках.",
          },
        },
      },
      {
        bestOptionId: "r1",
        feedbackByOption: {
          r1: {
            verdict: "Сильный разбор",
            detail:
              "Ты связал риск с проверяемостью: без состояний «готово к продакшену» не определить.",
          },
          r2: {
            verdict: "Переоценка вёрстки",
            detail: "Компоновка не заменяет модель отказов и границ доверия.",
          },
          r3: {
            verdict: "Мимо первопричины",
            detail: "Типографика не закрывает отсутствие сценариев ошибок и загрузки.",
          },
          r4: {
            verdict: "Узкий фокус",
            detail: "Цвет кнопки не определяет устойчивость auth-потока.",
          },
        },
      },
      {
        bestOptionId: "n1",
        feedbackByOption: {
          n1: {
            verdict: "Сильный следующий шаг",
            detail:
              "Сначала зафиксировать сценарии в промпте и интерфейсе — иначе полировка маскирует дыру в доверии.",
          },
          n2: {
            verdict: "Косметика раньше времени",
            detail: "Сетка не заменяет явные состояния и обработку провала.",
          },
          n3: {
            verdict: "Слабый рычаг",
            detail: "Кегль не снимает отсутствие модели ошибок и серверной обратной связи.",
          },
          n4: {
            verdict: "Мимо первопричины",
            detail: "Оттенок кнопки не закрывает сценарии сброса и повторных попыток.",
          },
        },
      },
    ],
  },
};

const taskAppPromptIteration: ScenarioDetail = {
  id: "task-app-prompt",
  title: "Следующая итерация: что переписать в промпте, а не в интерфейсе",
  description:
    "Todo-экран выглядит прилично, но слишком общий. Сильнейший следующий шаг — не косметика кода, а явные рамки в запросе.",
  skills: ["prompting", "improvement", "architecture"],
  difficulty: "applied",
  timeMinutes: 20,
  projectType: "Клиент · React",
  featured: false,
  player: {
    summary:
      "После генерации React-интерфейса для задач команда видит «вроде норм», но результат шаблонный. Нужно выбрать лучший рычаг следующей итерации.",
    task: "Определи, что даст наибольший эффект как следующий шаг — не любую правку, а доминирующий рычаг.",
    context:
      "Исходный запрос был коротким и оценочным («чисто, удобно»). Модель собрала список, поле ввода и фильтр — без явной архитектуры и критериев.",
    originalPrompt: `Сделай React-приложение для задач. Чисто, удобно, современно.`,
    stepsTotal: 4,
    stepCurrent: 4,
    fileTree: [
      {
        name: "src",
        children: [{ name: "TodoApp.tsx" }, { name: "main.tsx" }],
      },
    ],
    codeSnippet: {
      file: "src/TodoApp.tsx",
      lines: [
        { n: 1, text: "import { useMemo, useState } from \"react\";" },
        { n: 2, text: "" },
        { n: 3, text: "type Filter = \"all\" | \"active\" | \"done\";" },
        { n: 4, text: "" },
        { n: 5, text: "export default function TodoApp() {" },
        { n: 6, text: "  const [items, setItems] = useState([" },
        { n: 7, text: "    { id: \"1\", title: \"Review API draft\", done: false }," },
        { n: 8, text: "    { id: \"2\", title: \"Sync with design\", done: true }," },
        { n: 9, text: "  ]);" },
        { n: 10, text: "  const [draft, setDraft] = useState(\"\");" },
        { n: 11, text: "  const [filter, setFilter] = useState<Filter>(\"all\");" },
        { n: 12, text: "" },
        { n: 13, text: "  const visible = useMemo(() => {" },
        { n: 14, text: "    if (filter === \"active\") return items.filter((i) => !i.done);" },
        { n: 15, text: "    if (filter === \"done\") return items.filter((i) => i.done);" },
        { n: 16, text: "    return items;" },
        { n: 17, text: "  }, [items, filter]);", marker: "acceptable" },
        { n: 18, text: "" },
        { n: 19, text: "  return (" },
        { n: 20, text: "    <div className=\"mx-auto max-w-lg space-y-4 p-6\">" },
        { n: 21, text: "      <header className=\"flex items-center justify-between\">" },
        { n: 22, text: "        <h1 className=\"text-lg font-semibold\">Tasks</h1>" },
        { n: 23, text: "        <div className=\"flex gap-2 text-xs\">" },
        { n: 24, text: "          {([\"all\", \"active\", \"done\"] as const).map((f) => (" },
        { n: 25, text: "            <button key={f} type=\"button\" onClick={() => setFilter(f)} className={filter === f ? \"font-semibold\" : \"\"}>" },
        { n: 26, text: "              {f}" },
        { n: 27, text: "            </button>" },
        { n: 28, text: "          ))}" },
        { n: 29, text: "        </div>" },
        { n: 30, text: "      </header>" },
        { n: 31, text: "      <ul className=\"space-y-2\">" },
        { n: 32, text: "        {visible.map((it) => (" },
        { n: 33, text: "          <li key={it.id} className=\"flex items-center justify-between rounded-xl border border-white/10 px-3 py-2\">" },
        { n: 34, text: "            <span className={it.done ? \"text-zinc-500 line-through\" : \"\"}>{it.title}</span>" },
        { n: 35, text: "            <input type=\"checkbox\" checked={it.done} onChange={() => {/* toggle */}} />" },
        { n: 36, text: "          </li>" },
        { n: 37, text: "        ))}" },
        { n: 38, text: "      </ul>" },
        { n: 39, text: "      <div className=\"flex gap-2\">" },
        { n: 40, text: "        <input value={draft} onChange={(e) => setDraft(e.target.value)} className=\"flex-1 rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm\" />" },
        { n: 41, text: "        <button type=\"button\" className=\"rounded-lg bg-white px-3 py-2 text-sm font-medium text-zinc-950\">Add</button>" },
        { n: 42, text: "      </div>" },
        { n: 43, text: "    </div>" },
        { n: 44, text: "  );" },
        { n: 45, text: "}" },
      ],
    },
    structureNotes: [
      "Решение узнаваемо и работает на мок-данных — но отражает размытый запрос: нет явной модели хранения, идемпотентности, границ компонентов.",
      "Следующая итерация без нового брифа снова даст «ещё один generic todo».",
      "Доминирующий рычаг — сжать неопределённость в промпте, а не перекрашивать кнопки.",
    ],
    notesTab: [
      "Сравни: что в запросе задаёт архитектуру — если только прилагательные, ответ будет средним.",
      "Сильный следующий шаг часто начинается с формулировки, а не с diff в JSX.",
    ],
    preview: {
      productName: "Tasks",
      hero: "Список на сегодня",
      heroSubcopy:
        "Фильтры all / active / done и быстрый ввод — прототип без привязки к персистентности.",
      features: [
        { title: "Review API draft", body: "В работе." },
        { title: "Sync with design", body: "Готово." },
        { title: "Новая задача", body: "Через поле ввода и Add." },
      ],
      cta: "Add",
      testimonial: {
        quote: "«Экран похож на десяток других — потому что запрос не выбрал продуктовую рамку.»",
        author: "Кирилл · Tech lead",
      },
      formLabels: ["Новая задача", "Фильтр", "Статус"],
    },
    judgmentStepOptions: [
      [
        { id: "d1", label: "Сразу перекрасить интерфейс и добавить motion" },
        { id: "d2", label: "Начать вручную патчить случайные куски кода" },
        {
          id: "d3",
          label:
            "Переписать промпт в явные рамки: модель данных, компоненты, состояния, критерии готовности",
        },
        { id: "d4", label: "Просто попросить «сделай лучше»" },
      ],
      [
        {
          id: "r1",
          label:
            "Потому что без явной рамки нельзя измерить прогресс итерации и не скатиться в косметику и случайные правки.",
        },
        {
          id: "r2",
          label: "Потому что цвет и motion быстрее всего показывают зрелость продукта команде",
        },
        { id: "r3", label: "Потому что локальные патчи дешевле, чем переписывать промпт" },
        { id: "r4", label: "Потому что «сделай лучше» даёт модели достаточно сигнала для архитектуры" },
      ],
      [
        {
          id: "n1",
          label:
            "Сформулировать новый промпт: модель задачи, хранение, границы компонентов, пустые состояния, критерии готовности",
        },
        { id: "n2", label: "Сначала настроить тему и микровзаимодействия" },
        { id: "n3", label: "Сначала пройтись по файлу и править по месту" },
        { id: "n4", label: "Сначала ещё один короткий запрос «улучши UX»" },
      ],
    ],
    insightStrip:
      "Когда задача сформулирована оценочными словами, следующий выигрыш чаще в рамках запроса, чем в косметике файла.",
    skillFocus: ["Промптинг", "Улучшение", "Архитектура"],
  },
  review: {
    headline: "Итог разбора",
    subline:
      "Доминирующий следующий шаг — переформулировать запрос: явные сущности, границы компонентов и критерии готовности. Без этого правки кода остаются случайным блужданием.",
    whyItMatters: [
      {
        title: "Почему «норм» недостаточно",
        body: "Общий todo-шаблон — ожидаемый ответ на общий промпт; проблема не в синтаксисе, а в отсутствии продуктовой и архитектурной рамки.",
      },
      {
        title: "Что не исправит косметика",
        body: "Тема, персистентность, роли пользователя, пустые состояния — не появятся от motion и новой палитры сами собой.",
      },
      {
        title: "Сильный промпт следующей итерации",
        body: "Контекст продукта, дерево компонентов, модель задачи, сценарии и приёмка — тогда модель может сравнить варианты осмысленно.",
      },
    ],
    risks: [
      {
        id: "r1",
        label: "Размытый запрос",
        tone: "purple",
        text: "«Чисто / удобно» не задают границы данных и поведения.",
      },
      {
        id: "r2",
        label: "Локальные патчи",
        tone: "yellow",
        text: "Правки по файлам без брифа умножают случайные решения.",
      },
      {
        id: "r3",
        label: "Архитектура",
        tone: "blue",
        text: "Без явной модели задачи и хранения следующий экран останется прототипом.",
      },
      {
        id: "r4",
        label: "Выход",
        tone: "green",
        text: "Сначала текст запроса с критериями — потом рефакторинг UI под них.",
      },
    ],
    improvedPrompt: `React-приложение задач для одного пользователя (личный список).

Продукт:
- одна колонка, офлайн-first прототип (localStorage), без аккаунтов.

Модель данных:
- Task { id, title, status: \"open\" | \"done\", createdAt }.

Компоненты:
- TaskApp, TaskList, TaskRow, Composer, FilterBar.

Состояния:
- пустой список;
- длинный список (скролл);
- ошибка записи в storage.

Критерии готовности:
- toggle и add идемпотентны по UX;
- фильтры не ломают фокус ввода.

Выход: файлы + ключевые типы + какие пропсы у списка.`,
    implementationNotes: [
      "Зафиксировать в промпте модель данных и границы компонентов до второй генерации.",
      "Добавить критерии приёмки и пустые состояния — иначе «улучшение» неизмеримо.",
      "Персистентность и идентификаторы — явно, даже если это localStorage.",
      "Motion и тема — после того, как сценарии и данные согласованы.",
    ],
    skillGains: [
      { skill: "Промпт", delta: 9 },
      { skill: "Улучшение", delta: 8 },
      { skill: "Архитектура", delta: 6 },
    ],
    judgmentFeedback: [
      {
        bestOptionId: "d3",
        feedbackByOption: {
          d1: {
            verdict: "Слабый рычаг",
            detail:
              "Визуальные эффекты не заменяют отсутствие явной модели и критериев — получится красивый generic.",
          },
          d2: {
            verdict: "Риск случайности",
            detail:
              "Точечные правки без рамки размножают микрорешения без общей архитектуры.",
          },
          d3: {
            verdict: "Сильный разбор",
            detail:
              "Ты выбрал доминирующую слабость: без явных рамок в запросе следующая итерация остаётся размытой.",
          },
          d4: {
            verdict: "Усиливает размытость",
            detail:
              "«Сделай лучше» оставляет модель в том же классе ответов; нужны ограничения, а не новая интонация.",
          },
        },
      },
      {
        bestOptionId: "r1",
        feedbackByOption: {
          r1: {
            verdict: "Сильный разбор",
            detail:
              "Ты связал диагноз с измеримостью: без рамок нельзя отличить прогресс от косметики.",
          },
          r2: {
            verdict: "Переоценка визуала",
            detail: "Motion не заменяет контракт по данным и сценариям.",
          },
          r3: {
            verdict: "Мимо первопричины",
            detail: "Локальные патчи накапливают долг, если нет общей рамки.",
          },
          r4: {
            verdict: "Слабая гипотеза",
            detail: "Размытый запрос не даёт архитектурного сигнала модели.",
          },
        },
      },
      {
        bestOptionId: "n1",
        feedbackByOption: {
          n1: {
            verdict: "Сильный следующий шаг",
            detail:
              "Сначала новый промпт с моделью, состояниями и приёмкой — потом имеет смысл трогать UI.",
          },
          n2: {
            verdict: "Косметика раньше времени",
            detail: "Тема не задаёт границы данных и поведения.",
          },
          n3: {
            verdict: "Риск случайности",
            detail: "Правки по месту без рамки умножают микрорешения.",
          },
          n4: {
            verdict: "Усиливает размытость",
            detail: "Ещё один общий запрос не фиксирует архитектуру.",
          },
        },
      },
    ],
  },
};

export const scenarios: ScenarioDetail[] = [
  aiLandingBroadPrompt,
  jsxMarketingDuplication,
  fragileDashboard,
  loginTrustScenario,
  taskAppPromptIteration,
];

export function getScenarioById(id: string): ScenarioDetail | undefined {
  return scenarios.find((s) => s.id === id);
}

export function getNextScenarioId(currentId: string): string {
  const i = scenarios.findIndex((s) => s.id === currentId);
  if (i < 0) return scenarios[0]?.id ?? currentId;
  return scenarios[(i + 1) % scenarios.length].id;
}

export const skillLabels: Record<string, string> = {
  prompting: "Промптинг",
  "code-reading": "Чтение кода",
  risk: "Риски",
  security: "Безопасность",
  architecture: "Архитектура",
  improvement: "Улучшение",
  structure: "Структура",
};
