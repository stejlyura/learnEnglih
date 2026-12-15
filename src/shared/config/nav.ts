export interface NavItem {
  readonly title: string;
  readonly href: string;
  readonly description: string;
  readonly badge?: string;
  readonly category: "core" | "trainer" | "methodology" | "polish";
  readonly readTime?: string;
}

export const ENGLISH_NAV_ITEMS: readonly NavItem[] = [
  {
    title: "Лексические Чанки",
    href: "/longreads?article=chunks",
    description: "Когнитивная механика блочной речи. Почему носители говорят готовыми блоками, а не отдельными словами.",
    badge: "Фундамент",
    category: "core",
    readTime: "12 мин",
  },
  {
    title: "Времена Plug & Play",
    href: "/tense-chunks",
    description: "Времена без школьных формул. 20 готовых речевых блоков для прошедшего, настоящего и будущего.",
    badge: "Времена",
    category: "core",
    readTime: "10 мин",
  },
  {
    title: "Таблица Времен (Матрица)",
    href: "/tense-matrix",
    description: "Вся таблица времен Present, Past, Future в готовых предложениях и рабочих чанках.",
    badge: "Интерактив",
    category: "trainer",
  },
  {
    title: "Правила Живой Речи (Speaking Rules)",
    href: "/speaking-rules",
    description: "9 ключевых правил общения без академизма: SVO, дипломатичное смягчение, косвенные вопросы, времена и живые реакции.",
    badge: "Разговор ⚡",
    category: "core",
    readTime: "15 мин",
  },
  {
    title: "Чанки Have / Has / Have Had",
    href: "/have-chunks",
    description: "Полный репертуар с have: от Present Perfect (have had) и каузатива до коллокаций и 3rd Conditionals.",
    badge: "Грамматика ⚡",
    category: "core",
    readTime: "12 мин",
  },
  {
    title: "Плотные Связки (3 Уровня)",
    href: "/dense-structure",
    description: "От базовых оправданий до тонкой дипломатии и естественных связующих оборотов.",
    badge: "Связность",
    category: "core",
    readTime: "14 мин",
  },
  {
    title: "Тренажер & База Чанков",
    href: "/learn-chunks",
    description: "Интерактивная база из 100+ живых фраз. Поиск, фильтры, карточки для запоминания и озвучка носителя.",
    badge: "Интерактив",
    category: "trainer",
  },
  {
    title: "Чанки из Аудита",
    href: "/audit-chunks",
    description: "Персональные чанки-антидоты: устранение 7 фоссилизированных калек и скрытых грамматических пробелов.",
    badge: "Аудит 🎯",
    category: "trainer",
  },
  {
    title: "Архитектура Беглости B2 → C1",
    href: "/longreads?article=fluency-guide",
    description: "Преодоление речевого затыка, серкумлокуция (обход забытых слов) и искоренение мычания «эээ/ммм».",
    badge: "Беглость",
    category: "core",
    readTime: "16 мин",
  },
  {
    title: "Методология & Рутина",
    href: "/longreads?article=methodology",
    description: "Аудит техники шэдоуинга, модель 4 потоков Пола Нейшна и готовый 25-минутный ежедневный протокол.",
    badge: "Система",
    category: "methodology",
    readTime: "8 мин",
  },
  {
    title: "Вопросы & Условия (Wh + If)",
    href: "/question-conditional-chunks",
    description: "9 Wh-вопросов (What, Which, Where...) и 4 вида Conditionals (Zero, 1st, 2nd, 3rd) для Support и Sales.",
    badge: "Переговоры 🎯",
    category: "core",
    readTime: "12 мин",
  },
  {
    title: "Дискурсивные Каркасы (63 Чанка)",
    href: "/discourse-chunks",
    description: "63 полуфиксированных каркаса аргументации B2–C1: ввод позиции, когезия, смягченное несогласие, уступка и синтез.",
    badge: "Дискурс 💎",
    category: "trainer",
    readTime: "18 мин",
  },
  {
    title: "Библиотека Лонгридов",
    href: "/longreads",
    description: "Единый хаб с нативным свитчером: фундаментальные исследования SLA для уровней B2 → C1.",
    badge: "Лонгриды 📚",
    category: "methodology",
    readTime: "10 материалов",
  },
] as const;

export const NAV_ITEMS: readonly NavItem[] = ENGLISH_NAV_ITEMS;

export const POLISH_NAV_ITEMS: readonly NavItem[] = [
  {
    title: "Лайфхаки для укр-ру язычных",
    href: "/polish/lifehacks",
    description: "Чтение за 3 минуты, ударение, звуковые мосты, 40+ слов-близнецов с украинским, 28 ложных друзей, Pan/Pani и взлом грамматики.",
    badge: "Старт 0 → 🚀",
    category: "polish",
    readTime: "12 мин",
  },
  {
    title: "Магазин, Рынок, Кафе & Еда",
    href: "/polish/shop-and-cafe",
    description: "Касса Biedronka/Żabka (расшифровка скороговорки кассира), пекарня, рынок, заказ в кафе, счет, аптека и одежда.",
    badge: "Выживание 🛒",
    category: "polish",
    readTime: "10 мин",
  },
  {
    title: "Живое Общение & Small Talk",
    href: "/polish/everyday-talk",
    description: "Знакомство, обычные темы, погода, планы, живые реакции (Jasne, Spoko, Serio?) и фразы спасения, когда не понял.",
    badge: "Разговор 💬",
    category: "polish",
    readTime: "12 мин",
  },
  {
    title: "Город, Транспорт, Быт & Ужонд",
    href: "/polish/city-and-life",
    description: "Навигация, билеты, звонки курьеру и Paczkomat, этажи (parter vs 1 piętro), врач, аренда жилья и документы.",
    badge: "Жизнь в PL 🏙️",
    category: "polish",
    readTime: "10 мин",
  },
  {
    title: "Тренажер & База Чанков PL",
    href: "/polish/learn-chunks",
    description: "120+ готовых польских фраз с русской транскрипцией, озвучкой pl-PL, поиском, флешкартами и быстрым квизом.",
    badge: "Интерактив ⚡",
    category: "trainer",
  },
] as const;
