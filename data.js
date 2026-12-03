// 140 проверенных вопросов к тесту «Архитектура информационных систем»
// Выверено строго по Лекциям 1–7 и методичкам ЛР №1–№6

const BLOCKS = [
  { id: 1, title: "Лекция 1", topic: "Стили архитектуры и принципы", range: "1–20", color: "#14b8a6" },
  { id: 2, title: "Лекция 2", topic: "Моделирование и контракты", range: "21–40", color: "#38bdf8" },
  { id: 3, title: "Лекция 3", topic: "Масштабирование и надёжность", range: "41–60", color: "#818cf8" },
  { id: 4, title: "Лекция 4", topic: "API, брокеры и события", range: "61–80", color: "#a78bfa" },
  { id: 5, title: "Лекция 5", topic: "Контейнеры и Kubernetes", range: "81–100", color: "#2dd4bf" },
  { id: 6, title: "Лекция 6", topic: "Безопасность, FinOps и SRE", range: "101–120", color: "#f59e0b" },
  { id: 7, title: "Лекция 7", topic: "ADR, IaC, CI/CD и эволюция", range: "121–140", color: "#fb7185" }
];

const CONFUSABLES = [
  { pair: "SLI / SLO / SLA", diff: "SLI — фактическое измерение; SLO — внутренняя цель команды (№5); SLA — внешний юридический договор со штрафами (№119)." },
  { pair: "Drift / Erosion", diff: "Drift (№21) — код отклонился от документации (Лекция 2). Erosion (№121) — прогрессирующее разрушение структуры из-за локальных изменений (Лекция 7)." },
  { pair: "Readiness / Liveness / Startup", diff: "Readiness (№80, №96) — убирает Pod из трафика без рестарта. Liveness — перезапускает зависший контейнер. Startup — ждёт долгий старт." },
  { pair: "BACKWARD / FORWARD / FULL", diff: "BACKWARD (№60, №76) — новый Consumer читает старого Producer. FORWARD — старый Consumer читает нового Producer. FULL — оба направления." },
  { pair: "Pact / Pact Broker", diff: "Pact (№77) — фреймворк контрактного тестирования. Pact Broker (№36) — центральный реестр JSON-контрактов и матрицы совместимости." },
  { pair: "OpenAPI / AsyncAPI / CloudEvents", diff: "OpenAPI — синхронный HTTP/REST; AsyncAPI (№35, №75) — каналы и Pub/Sub; CloudEvents (№14) — единый формат конверта события CNCF." },
  { pair: "Namespaces / cgroups", diff: "Namespaces (№82, PID) — логическая изоляция видимости. cgroups (№81) — физические квоты CPU/RAM (против Noisy Neighbor)." },
  { pair: "Data Plane / Control Plane", diff: "Data Plane (№79) — sidecar-прокси (Envoy), пропускающие трафик. Control Plane (Istiod) — правила, политики, сертификаты." },
  { pair: "RBAC / ABAC", diff: "RBAC — доступ по ролям (риск Role Explosion). ABAC (№109) — динамическая функция от атрибутов f(S, R, A, E)." },
  { pair: "OAuth 2.0 / OIDC / PKCE", diff: "OAuth 2.0 — делегирование доступа (Access Token). OIDC (№107) — аутентификация с ID Token. PKCE (№105) — защита Authorization Code для SPA/Mobile." },
  { pair: "PEP / PDP", diff: "PEP (№103, Enforcement) — перехватывает запрос и применяет решение. PDP (Decision) — вычисляет решение по политикам." },
  { pair: "maxSurge / maxUnavailable", diff: "maxSurge (№134) — сколько дополнительных Pod можно поднять сверх replicas. maxUnavailable — сколько Pod может быть временно недоступно." },
  { pair: "ESB / API Gateway / BFF", diff: "ESB (№9) — центральная шина SOA. API Gateway — единая точка входа микросервисов. BFF (№78) — выделенный шлюз под Web/Mobile." },
  { pair: "CDC: два значения", diff: "Change Data Capture (№71) — чтение WAL БД (Debezium). Consumer-Driven Contracts (№77) — контракты от потребителя (Pact)." },
  { pair: "RFC 7807 / RFC 7636 / RFC 7517 / RFC 7519", diff: "7807 — Problem Details (№37, ЛР №2); 7636 — PKCE (№105); 7517 — JWKS (№108); 7519 — JWT; 6749 — OAuth 2.0." }
];

const CARDS = [
  // ===================== БЛОК 1 (1–20) =====================
  {
    id: 1, block: 1,
    question: "Стандарт описания архитектуры и его российский аналог?",
    answer: "ISO/IEC/IEEE 42010:2011; ГОСТ Р 57100-2016",
    hint: "Интересы стейкхолдеров и представления → 42010; российский ГОСТ → 57100.",
    source: "Лекция 1, стр. 1; Лекция 2, стр. 2",
    tags: ["repeat"],
    distractors: [
      "ISO/IEC 25010:2011; ГОСТ Р ИСО/МЭК 25010-2015",
      "NIST SP 800-207; ГОСТ Р 57580-2017",
      "IEEE 802.11; ГОСТ Р 52002-2003"
    ]
  },
  {
    id: 2, block: 1,
    question: "Кто проектирует распределённую систему целиком, определяет технологический стек и интеграцию сервисов?",
    answer: "Архитектор решений (Solution Architect)",
    hint: "Одно приложение → Software; вся распределённая система → Solution; вся компания → Enterprise.",
    source: "Лекция 1, стр. 2",
    tags: [],
    distractors: [
      "Корпоративный архитектор (Enterprise Architect)",
      "Архитектор ПО (Software Architect)",
      "Разработчик ПО (Software Developer)"
    ]
  },
  {
    id: 3, block: 1,
    question: "Стандарт модели качества SQuaRE с восемью характеристиками?",
    answer: "ISO/IEC 25010:2011; ГОСТ Р ИСО/МЭК 25010-2015",
    hint: "Атрибуты качества (SQuaRE) → 25010; описание архитектуры → 42010.",
    source: "Лекция 1, стр. 3; стандарт ISO/IEC 25010:2011",
    tags: [],
    distractors: [
      "ISO/IEC/IEEE 42010:2011; ГОСТ Р 57100-2016",
      "ISO/IEC 27001:2013; ГОСТ Р ИСО/МЭК 27001",
      "ISO/IEC 12207:2017; ГОСТ Р ИСО/МЭК 12207"
    ]
  },
  {
    id: 4, block: 1,
    question: "Чему равна доступность системы при MTBF = 990 ч и MTTR = 10 ч?",
    answer: "99% (A = 0,99)",
    formula: "A = MTBF / (MTBF + MTTR) = 990 / (990 + 10) = 990 / 1000 = 0,99 = 99%",
    hint: "Работает / (работает + восстанавливается).",
    source: "Лекция 1, стр. 3",
    tags: ["calc"],
    distractors: ["98% (A = 0,98)", "99,9% (A = 0,999)", "90% (A = 0,90)"]
  },
  {
    id: 5, block: 1,
    question: "Внутренняя целевая метрика надёжности для команды, обычно строже SLA?",
    answer: "SLO (Service Level Objective)",
    hint: "Objective → внутренняя цель команды; Indicator → факт; Agreement → договор с клиентом.",
    source: "Лекция 1, стр. 3; Лекция 6, стр. 20",
    tags: [],
    distractors: [
      "SLI (Service Level Indicator)",
      "SLA (Service Level Agreement)",
      "ASR (Architecturally Significant Requirement)"
    ]
  },
  {
    id: 6, block: 1,
    question: "Максимум двунаправленных связей между 10 модулями?",
    answer: "45",
    formula: "C(N) = N(N − 1) / 2 = 10 × 9 / 2 = 45",
    hint: "Каждая пара модулей связана; делим на 2, чтобы не считать связи дважды.",
    source: "Лекция 1, стр. 5",
    tags: ["calc"],
    distractors: ["90", "55", "100"]
  },
  {
    id: 7, block: 1,
    question: "Антипаттерн неструктурированного монолита со стёртыми границами модулей?",
    answer: "Big Ball of Mud («большой комок грязи»)",
    hint: "Границ нет, связность растёт квадратично → комок грязи.",
    source: "Лекция 1, стр. 5",
    tags: [],
    distractors: [
      "Distributed Monolith (распределённый монолит)",
      "God Object (божественный объект)",
      "Spaghetti Code (спагетти-код)"
    ]
  },
  {
    id: 8, block: 1,
    question: "Концепция DDD для изоляции модулей внутри модульного монолита?",
    answer: "Bounded Context (ограниченный контекст)",
    hint: "Один модуль — собственные границы модели и логическая схема БД.",
    source: "Лекция 1, стр. 6, 8",
    tags: ["repeat"],
    distractors: [
      "Shared Kernel (общее ядро)",
      "Aggregate Root (корень агрегата)",
      "Anti-Corruption Layer (ACL)"
    ]
  },
  {
    id: 9, block: 1,
    question: "Центральная шина маршрутизации и трансформации сообщений в классической SOA?",
    answer: "ESB (Enterprise Service Bus)",
    hint: "SOA + центральная корпоративная шина («умные каналы») → ESB.",
    source: "Лекция 1, стр. 9",
    tags: [],
    distractors: [
      "API Gateway (шлюз API)",
      "Service Mesh (сервисная сетка)",
      "Message Broker (брокер сообщений)"
    ]
  },
  {
    id: 10, block: 1,
    question: "Среднее время нахождения сообщения в ESB (модель M/M/1) при μ = 100 и λ = 80 запросов/с?",
    answer: "0,05 с (50 мс)",
    formula: "T = 1 / (μ − λ) = 1 / (100 − 80) = 1 / 20 = 0,05 с = 50 мс",
    hint: "Запас пропускной способности μ − λ = 20; берём 1 / 20.",
    source: "Лекция 1, стр. 9–10",
    tags: ["calc"],
    distractors: ["0,01 с (10 мс)", "0,20 с (200 мс)", "0,08 с (80 мс)"]
  },
  {
    id: 11, block: 1,
    question: "Принцип микросервисной архитектуры, запрещающий прямой доступ к таблицам БД другого сервиса?",
    answer: "Database-per-Service (изолированная БД каждого сервиса)",
    hint: "Прямые SQL JOIN между базами запрещены — взаимодействие только через API.",
    source: "Лекция 1, стр. 12, 14",
    tags: [],
    distractors: [
      "Polyglot Persistence (полиглотность хранилищ)",
      "Shared Database (разделяемая БД)",
      "CQRS (разделение чтения и записи)"
    ]
  },
  {
    id: 12, block: 1,
    question: "Общая доступность последовательной синхронной цепочки из 4 сервисов с доступностью 0,99 каждый?",
    answer: "≈ 0,96 (96,06%)",
    formula: "Aсист = 0,99⁴ = 0,96059601 ≈ 0,96 (или 96,06%)",
    hint: "Последовательная цепочка → возводим 0,99 в 4-ю степень.",
    source: "Лекция 1, стр. 12–13",
    tags: ["calc"],
    distractors: ["≈ 0,99 (99%)", "≈ 0,92 (92,16%)", "≈ 0,97 (97,03%)"]
  },
  {
    id: 13, block: 1,
    question: "Закон теории массового обслуживания, связывающий L, λ и W формулой L = λW?",
    answer: "Закон Литтла (Little's Law)",
    hint: "Число запросов внутри (L) = интенсивность прихода (λ) × время пребывания (W).",
    source: "Лекция 1, стр. 16, 24",
    tags: [],
    distractors: [
      "Закон Амдала (Amdahl's Law)",
      "Закон Конвея (Conway's Law)",
      "Универсальный закон масштабируемости (USL)"
    ]
  },
  {
    id: 14, block: 1,
    question: "Стандарт CNCF для унификации структуры и метаданных событий?",
    answer: "CloudEvents",
    hint: "Единый «конверт» события для маршрутизации между разными облаками и брокерами.",
    source: "Лекция 1, стр. 17",
    tags: [],
    distractors: ["AsyncAPI", "OpenTelemetry", "Apache Avro"]
  },
  {
    id: 15, block: 1,
    question: "Чему равна метрика нестабильности Роберта Мартина I при Ce = 0 и Ca = 5?",
    answer: "0 (максимальная стабильность)",
    formula: "I = Ce / (Ca + Ce) = 0 / (5 + 0) = 0",
    hint: "Нет исходящих зависимостей (Ce = 0) → ядро максимально стабильно.",
    source: "Лекция 1, стр. 18–19",
    tags: ["calc"],
    distractors: ["1 (максимальная нестабильность)", "0,2", "0,5"]
  },
  {
    id: 16, block: 1,
    question: "Архитектурный шаблон разделения операций изменения состояния и операций чтения данных?",
    answer: "CQRS (Command Query Responsibility Segregation)",
    hint: "Command — запись и инварианты; Query — быстрое чтение денормализованной проекции.",
    source: "Лекция 1, стр. 20",
    tags: [],
    distractors: [
      "Event Sourcing (ориентация на события)",
      "Saga (распределённые транзакции)",
      "Transactional Outbox"
    ]
  },
  {
    id: 17, block: 1,
    question: "В какое состояние переходит Circuit Breaker после истечения таймера в OPEN?",
    answer: "HALF-OPEN (полуоткрытое состояние)",
    hint: "OPEN → ждёт таймер → HALF-OPEN (пропускает пробные запросы) → CLOSED при успехе.",
    source: "Лекция 1, стр. 24–25",
    tags: ["repeat"],
    distractors: [
      "CLOSED (закрытое состояние)",
      "FAIL-FAST (быстрый отказ)",
      "FALLBACK (резервный ответ)"
    ]
  },
  {
    id: 18, block: 1,
    question: "Цикломатическая сложность графа потока управления при E = 5, N = 5, P = 1?",
    answer: "2",
    formula: "v(G) = E − N + 2P = 5 − 5 + 2·1 = 2",
    hint: "Рёбра минус узлы плюс удвоенное число связных компонент.",
    source: "Лекция 1, стр. 27–28",
    tags: ["calc"],
    distractors: ["1", "3", "5"]
  },
  {
    id: 19, block: 1,
    question: "Тип команды в Team Topologies, создающий внутреннюю self-service платформу для снижения когнитивной нагрузки?",
    answer: "Platform Team (платформенная команда)",
    hint: "Предоставляет XaaS-инструменты и минимизирует внешнюю нагрузку (C_extraneous).",
    source: "Лекция 1, стр. 31–32",
    tags: [],
    distractors: [
      "Stream-aligned Team (команда потока ценности)",
      "Enabling Team (вспомогательная команда)",
      "Complicated-subsystem Team (команда сложной подсистемы)"
    ]
  },
  {
    id: 20, block: 1,
    question: "Какой Markdown-формат оформления ADR используется в ЛР №1?",
    answer: "MADR (Markdown Architectural Decision Records)",
    hint: "Прямо указан в методичке ЛР №1: спецификация MADR.",
    source: "ЛР №1, стр. 1, 8, 10",
    tags: ["lab"],
    distractors: ["CML (Context Mapping Language)", "AsciiDoc ADR", "PlantUML ADR"]
  },

  // ===================== БЛОК 2 (21–40) =====================
  {
    id: 21, block: 2,
    question: "Расхождение между документированной (задуманной) архитектурой и фактическим кодом?",
    answer: "Архитектурный дрейф (Architectural Drift)",
    hint: "Замысел и реализация «уплывают» друг от друга (в Лекции 2 — Drift; в №121 по Лекции 7 — Erosion).",
    source: "Лекция 2, стр. 1–2",
    tags: [],
    distractors: [
      "Архитектурная эрозия (Architectural Erosion)",
      "Дрейф конфигурации (Configuration Drift)",
      "Потеря контекста (Context Loss)"
    ]
  },
  {
    id: 22, block: 2,
    question: "Чему равна нестабильность пакета I при Ca = 3 и Ce = 1?",
    answer: "0,25",
    formula: "I = Ce / (Ca + Ce) = 1 / (3 + 1) = 1 / 4 = 0,25",
    hint: "В числителе всегда исходящие зависимости Ce (efferent).",
    source: "Лекция 1, стр. 18; Лекция 7, стр. 23",
    tags: ["calc", "repeat"],
    distractors: ["0,75", "0,33", "0,50"]
  },
  {
    id: 23, block: 2,
    question: "Область фазового пространства метрик Роберта Мартина при A ≈ 0 и I ≈ 0?",
    answer: "Зона боли (Zone of Pain)",
    hint: "Конкретный (A→0) и стабильный (I→0) модуль: на нём завязана вся система, менять больно.",
    source: "Лекция 7, стр. 24, 26",
    tags: [],
    distractors: [
      "Зона бесполезности (Zone of Uselessness)",
      "Главная последовательность (Main Sequence)",
      "Периферийные адаптеры (Квадрант IV)"
    ]
  },
  {
    id: 24, block: 2,
    question: "Российский стандарт, идентичный международному ISO/IEC/IEEE 42010:2011?",
    answer: "ГОСТ Р 57100-2016",
    hint: "42010 международный → ГОСТ Р 57100-2016 российский.",
    source: "Лекция 2, стр. 2; ГОСТ Р 57100-2016",
    tags: ["repeat"],
    distractors: [
      "ГОСТ Р ИСО/МЭК 25010-2015",
      "ГОСТ 34.602-89",
      "ГОСТ Р 56939-2016"
    ]
  },
  {
    id: 25, block: 2,
    question: "Что означает «+1» в модели архитектурных представлений Филиппа Круптена 4+1?",
    answer: "Сценарии использования (Scenarios / Use Cases)",
    hint: "Пятый объединяющий элемент, валидирующий четыре представления (Logical, Process, Development, Physical).",
    source: "Лекция 2, стр. 3–4",
    tags: [],
    distractors: [
      "Физическое представление (Physical View)",
      "Представление процесса (Process View)",
      "Точка зрения безопасности (Security Viewpoint)"
    ]
  },
  {
    id: 26, block: 2,
    question: "Второй уровень иерархии модели C4, раскрывающий приложения, микросервисы и базы данных?",
    answer: "Container (уровень контейнеров)",
    hint: "Context → Container → Component → Code. Контейнер в C4 — любая развёртываемая единица.",
    source: "Лекция 2, стр. 5, 7",
    tags: [],
    distractors: [
      "System Context (системный контекст)",
      "Component (уровень компонентов)",
      "Code (уровень кода)"
    ]
  },
  {
    id: 27, block: 2,
    question: "Строгая семантическая граница однозначного смысла доменной модели и Единого языка в DDD?",
    answer: "Bounded Context (ограниченный контекст)",
    hint: "За пределами этой границы один и тот же бизнес-термин может менять значение.",
    source: "Лекция 2, стр. 12, 14",
    tags: ["repeat"],
    distractors: [
      "Context Map (карта контекстов)",
      "Ubiquitous Language (единый язык)",
      "Core Domain (основной поддомен)"
    ]
  },
  {
    id: 28, block: 2,
    question: "Изолирующий буфер-переводчик между современной моделью клиента и устаревшей legacy-системой?",
    answer: "Anti-Corruption Layer, ACL (предохранительный / антикоррупционный слой)",
    note: "В Лекции 2 (стр. 15–16) препод переводит ACL именно как «Предохранительный слой».",
    hint: "Слой-адаптер переводит чужие/устаревшие термины в чистый Единый язык клиента.",
    source: "Лекция 2, стр. 15–16; ЛР №1, стр. 5",
    tags: ["fixed"],
    distractors: [
      "Open Host Service (OHS)",
      "Conformist (конформист)",
      "Shared Kernel (общее ядро)"
    ]
  },
  {
    id: 29, block: 2,
    question: "Категория поддоменов DDD, для которых рекомендуется покупать готовые SaaS/COTS (например, авторизацию)?",
    answer: "Generic Domain (общий поддомен)",
    hint: "Типовая задача без конкурентного преимущества → купить SaaS или взять Open Source (Keycloak).",
    source: "Лекция 2, стр. 14",
    tags: [],
    distractors: [
      "Core Domain (основной поддомен)",
      "Supporting Domain (вспомогательный поддомен)",
      "Bounded Context (ограниченный контекст)"
    ]
  },
  {
    id: 30, block: 2,
    question: "Графический символ требуемого интерфейса (Required Interface) в UML 2.x?",
    answer: "Открытый полукруг — socket («розетка»)",
    hint: "Требуемый (Required) — полукруг/розетка (socket); предоставляемый (Provided) — кружок (lollipop).",
    source: "Лекция 2, стр. 16; стандарт UML 2.x",
    tags: [],
    distractors: [
      "Закрашенный кружок — lollipop («леденец»)",
      "Закрашенный ромб — композиция",
      "Пунктирная стрелка с треугольным наконечником"
    ]
  },
  {
    id: 31, block: 2,
    question: "Каким цветом традиционно обозначается технологический слой (Technology Layer) в ArchiMate?",
    answer: "Зелёный",
    note: "На схемах Лекции 2 (стр. 20–22): бизнес — жёлтый, приложения — голубой, технологии — зелёный. (По стандарту это цветовое соглашение.)",
    hint: "Бизнес — жёлтый, приложения — голубой, технологии — зелёный.",
    source: "Лекция 2, стр. 20–22",
    tags: ["fixed"],
    distractors: ["Жёлтый", "Голубой (синий)", "Фиолетовый"]
  },
  {
    id: 32, block: 2,
    question: "Межслойное отношение предоставления / использования функциональности в ArchiMate?",
    answer: "Serving (обслуживание; ранее — Used By)",
    note: "На схеме Лекции 2 (стр. 22) межслойные стрелки подписаны по-русски «Использует».",
    hint: "Нижний технологический/прикладной сервис обслуживает (Serving) верхний слой.",
    source: "Лекция 2, стр. 21–22; стандарт ArchiMate 3",
    tags: ["fixed"],
    distractors: [
      "Realization (реализация)",
      "Composition (композиция)",
      "Flow (поток)"
    ]
  },
  {
    id: 33, block: 2,
    question: "Контур изменения привилегий на DFD-диаграмме (например, между Интернетом и внутренней сетью)?",
    answer: "Trust Boundary (граница доверия)",
    hint: "При пересечении этого периметра меняется уровень доверия к данным и субъектам.",
    source: "Лекция 6, стр. 13–14",
    tags: [],
    distractors: [
      "Consistency Boundary (граница согласованности)",
      "Bounded Context (ограниченный контекст)",
      "Data Store (хранилище данных)"
    ]
  },
  {
    id: 34, block: 2,
    question: "Категория угроз STRIDE, описывающая несанкционированное изменение или фальсификацию данных?",
    answer: "Tampering (фальсификация / подмена данных)",
    hint: "T в STRIDE → Tampering (атака на целостность, Integrity).",
    source: "Лекция 6, стр. 13",
    tags: [],
    distractors: [
      "Spoofing (подмена подлинности)",
      "Repudiation (отказ от авторства)",
      "Information Disclosure (разглашение информации)"
    ]
  },
  {
    id: 35, block: 2,
    question: "Спецификация описания асинхронных интерфейсов для Kafka, MQTT, WebSocket?",
    answer: "AsyncAPI",
    hint: "OpenAPI — синхронный REST; AsyncAPI — асинхронные каналы, топики и события.",
    source: "Лекция 2, стр. 29",
    tags: ["repeat"],
    distractors: ["OpenAPI", "CloudEvents", "GraphQL SDL"]
  },
  {
    id: 36, block: 2,
    question: "Центральный реестр хранения JSON-контрактов и матрицы совместимости в экосистеме Pact?",
    answer: "Pact Broker",
    hint: "Pact — фреймворк контрактных тестов; Pact Broker — сервер-реестр контрактов (can-i-deploy).",
    source: "Лекция 2, стр. 31; Лекция 4, стр. 22–23",
    tags: [],
    distractors: ["Schema Registry", "API Gateway", "Swagger UI"]
  },
  {
    id: 37, block: 2,
    question: "Стандарт RFC для структурирования ошибок Problem Details (`application/problem+json`)?",
    answer: "RFC 7807",
    note: "В методичке ЛР №2 (стр. 1–3, 6–7) везде используется строго RFC 7807! (Более новая редакция IETF — RFC 9457, но на тесте ждём 7807.)",
    hint: "ЛР №2 строго требует RFC 7807 для ProblemDetails (в новых RFC заменён на 9457).",
    source: "ЛР №2, стр. 1, 2, 3, 6, 7",
    tags: ["lab", "fixed"],
    distractors: ["RFC 6749", "RFC 7519", "RFC 7636"]
  },
  {
    id: 38, block: 2,
    question: "Какой алгоритм использует фильтр Redis RequestRateLimiter в Spring Cloud Gateway?",
    answer: "Token Bucket (алгоритм маркерной корзины)",
    hint: "Корзина пополняется токенами в Redis; каждый запрос забирает токен; поддерживает всплески (Burst).",
    source: "Лекция 3, стр. 7; ЛР №2, стр. 2, 4",
    tags: ["lab"],
    distractors: [
      "Leaky Bucket (дырявое ведро)",
      "Sliding Window (скользящее окно)",
      "Fixed Window Counter"
    ]
  },
  {
    id: 39, block: 2,
    question: "HTTP-код ответа при исчерпании лимита запросов (Rate Limit)?",
    answer: "429 Too Many Requests",
    hint: "Слишком много запросов → 429.",
    source: "Лекция 3, стр. 7; ЛР №2, стр. 6–7",
    tags: ["repeat"],
    distractors: ["503 Service Unavailable", "403 Forbidden", "400 Bad Request"]
  },
  {
    id: 40, block: 2,
    question: "Какую версию HTTP фиксируют в Java HttpClient при обращении к Python Uvicorn в ЛР №2?",
    answer: "HTTP/1.1 (HttpClient.Version.HTTP_1_1)",
    hint: "Java HttpClient по умолчанию пробует HTTP/2 (h2c upgrade), а Uvicorn его не поддерживает → фиксируем HTTP/1.1.",
    source: "ЛР №2 (связка Java HttpClient → Uvicorn)",
    tags: ["lab"],
    distractors: ["HTTP/2 (HTTP_2)", "HTTP/3 (QUIC)", "HTTP/1.0"]
  },

  // ===================== БЛОК 3 (41–60) =====================
  {
    id: 41, block: 3,
    question: "Предел ускорения по закону Амдала при доле параллельного кода p = 0,8 и N → ∞?",
    answer: "5 раз",
    formula: "Smax = 1 / (1 − p) = 1 / (1 − 0,8) = 1 / 0,2 = 5",
    hint: "20% последовательного кода жёстко ограничивают ускорение в 5 раз.",
    source: "Лекция 3, стр. 2",
    tags: ["calc"],
    distractors: ["4 раза", "8 раз", "20 раз"]
  },
  {
    id: 42, block: 3,
    question: "Оптимальное число узлов по USL (закону Гюнтера) при α = 0,1 и β = 0,009?",
    answer: "10 узлов",
    formula: "N* = √((1 − α) / β) = √(0,9 / 0,009) = √100 = 10",
    hint: "Сначала (1 − α) / β = 100, затем квадратный корень → 10.",
    source: "Лекция 3, стр. 2",
    tags: ["calc"],
    distractors: ["100 узлов", "9 узлов", "30 узлов"]
  },
  {
    id: 43, block: 3,
    question: "Какое явление возникает в модели USL при превышении оптимального числа узлов?",
    answer: "Отрицательная масштабируемость (Retrograde Scalability)",
    hint: "Добавление новых узлов снижает общую пропускную способность из-за накладных расходов на когерентность.",
    source: "Лекция 3, стр. 2",
    tags: [],
    distractors: [
      "Линейная масштабируемость",
      "Каскадный сбой (Cascading Failure)",
      "Эффект горячих точек (Hotspots)"
    ]
  },
  {
    id: 44, block: 3,
    question: "Закон Литтла: λ = 200 запросов/с, среднее время обработки W = 0,05 с. Сколько запросов одновременно в системе?",
    answer: "10 запросов",
    formula: "L = λ · W = 200 × 0,05 = 10",
    hint: "Поток × время обработки = среднее число запросов внутри системы.",
    source: "Лекция 1, стр. 16, 24",
    tags: ["calc"],
    distractors: ["40 запросов", "4000 запросов", "5 запросов"]
  },
  {
    id: 45, block: 3,
    question: "Какое свойство CAP-теоремы неизбежно приходится учитывать в распределённых системах из-за обрывов сети?",
    answer: "P — Partition Tolerance (устойчивость к сетевому разделению)",
    hint: "Сетевые разделения неизбежны, поэтому на практике выбирают между CP и AP.",
    source: "Лекция 3, стр. 3",
    tags: [],
    distractors: [
      "C — Consistency (строгая согласованность)",
      "A — Availability (доступность)",
      "L — Latency (низкая задержка)"
    ]
  },
  {
    id: 46, block: 3,
    question: "Класс теоремы PACELC для систем, выбирающих доступность при разделении и малую задержку в норме?",
    answer: "PA/EL",
    formula: "Partition → Availability (PA); Else → Latency (EL)",
    hint: "При аварии — A (Availability), в штатном режиме — L (Latency). Примеры: Cassandra, Riak.",
    source: "Лекция 3, стр. 4–5",
    tags: [],
    distractors: ["PC/EC", "PA/EC", "PC/EL"]
  },
  {
    id: 47, block: 3,
    question: "При числе реплик N = 5 и кворуме записи W = 3 каков минимальный кворум чтения R для строгой согласованности?",
    answer: "R = 3",
    formula: "R + W > N → R + 3 > 5 → R > 2 → Rmin = 3",
    hint: "Кворумы чтения и записи должны пересекаться: строго больше N (не равно N!).",
    source: "Формула кворумов (R + W > N)",
    tags: ["calc"],
    distractors: ["R = 2", "R = 4", "R = 1"]
  },
  {
    id: 48, block: 3,
    question: "Гарантия того, что пользователь сразу увидит собственные изменения при асинхронной репликации (Replication Lag)?",
    answer: "Read-Your-Writes (чтение собственных записей)",
    hint: "После записи маршрутизатор временно направляет чтения этого пользователя на Master-узел.",
    source: "Лекция 3, стр. 5",
    tags: [],
    distractors: [
      "Eventual Consistency (согласованность в конечном счёте)",
      "Last Write Wins (LWW)",
      "Two-Phase Commit (2PC)"
    ]
  },
  {
    id: 49, block: 3,
    question: "Логические точки (токены) одного физического сервера на кольце консистентного хеширования?",
    answer: "Virtual Nodes (vnodes, виртуальные узлы)",
    hint: "Один физический сервер представлен множеством виртуальных точек на кольце для равномерной балансировки.",
    source: "Лекция 3, стр. 5 (консистентное хеширование)",
    tags: [],
    distractors: [
      "Range Shards (диапазонные шарды)",
      "Hotspots (горячие точки)",
      "In-Sync Replicas (ISR)"
    ]
  },
  {
    id: 50, block: 3,
    question: "Какая доля ключей в среднем перемещается при добавлении 1 узла в кластер консистентного хеширования из N = 9 узлов?",
    answer: "10% (1/10 ключей)",
    formula: "Доля = 1 / (Nстарое + 1) = 1 / (9 + 1) = 1 / 10 = 0,1 = 10%",
    hint: "После добавления узлов становится 10 → новому узлу достаётся в среднем 1/10 ключей.",
    source: "Лекция 3, стр. 5",
    tags: ["calc"],
    distractors: ["90% (9/10 ключей)", "11,1% (1/9 ключей)", "50% (1/2 ключей)"]
  },
  {
    id: 51, block: 3,
    question: "Массовые одновременные повторные запросы после сбоя, для защиты от которых применяют Exponential Backoff с Jitter?",
    answer: "Retry Storm (шторм повторов)",
    hint: "Backoff увеличивает паузу (1с, 2с, 4с…), Jitter добавляет случайный разброс во времени.",
    source: "Лекция 3, стр. 6",
    tags: [],
    distractors: [
      "Cache Stampede (эффект табуна)",
      "Cache Avalanche (лавина истечений)",
      "Thread Exhaustion (исчерпание потоков)"
    ]
  },
  {
    id: 52, block: 3,
    question: "В какое состояние переходит Circuit Breaker из OPEN по истечении времени охлаждения?",
    answer: "HALF-OPEN (полуоткрытое состояние)",
    hint: "Пропускает несколько тестовых запросов; при успехе → CLOSED, при ошибке → снова OPEN.",
    source: "Лекция 3, стр. 6",
    tags: ["repeat"],
    distractors: ["CLOSED (закрыт)", "OPEN (остаётся открыт)", "DEGRADED (деградация)"]
  },
  {
    id: 53, block: 3,
    question: "Вид паттерна Bulkhead без выделения отдельного пула потоков, ограничивающий число параллельных вызовов?",
    answer: "Semaphore Isolation (изоляция семафорами)",
    hint: "Счётчик разрешений в общем пуле потоков (в отличие от Thread Pool Isolation).",
    source: "Лекция 3, стр. 7",
    tags: [],
    distractors: [
      "Thread Pool Isolation (изоляция пулов потоков)",
      "Rate Limiting (ограничение нагрузки)",
      "Circuit Breaker (предохранитель)"
    ]
  },
  {
    id: 54, block: 3,
    question: "Какой HTTP-код возвращает Token Bucket при исчерпании лимита токенов?",
    answer: "429 Too Many Requests",
    hint: "Нет токенов в корзине → запрос отбрасывается со статусом 429.",
    source: "Лекция 3, стр. 7",
    tags: ["repeat"],
    distractors: ["503 Service Unavailable", "504 Gateway Timeout", "401 Unauthorized"]
  },
  {
    id: 55, block: 3,
    question: "Стратегия кэширования: запись только в кэш (быстрый ответ) с последующим асинхронным сбросом в БД?",
    answer: "Write-Behind (Write-Back)",
    hint: "Молниеносная запись, но есть риск потери данных при отказе кэш-сервера до сброса в БД.",
    source: "Лекция 3, стр. 8",
    tags: [],
    distractors: [
      "Write-Through (сквозная запись)",
      "Cache-Aside (ленивое кэширование)",
      "Cache Warming (предиктивный прогрев)"
    ]
  },
  {
    id: 56, block: 3,
    question: "Вероятностная структура данных перед кэшем для защиты БД от запросов к несуществующим ключам (Cache Penetration)?",
    answer: "Bloom Filter (фильтр Блума)",
    hint: "Отвечает «точно нет» или «возможно есть», отсеивая заведомо несуществующие ID.",
    source: "Лекция 3, стр. 8",
    tags: [],
    distractors: [
      "LRU Cache (вытеснение по давности)",
      "Mutex (программная блокировка)",
      "Consistent Hash Ring (кольцо хешей)"
    ]
  },
  {
    id: 57, block: 3,
    question: "HTTP-заголовок стандарта W3C Trace Context, передающий Trace ID и родительский Span ID?",
    answer: "traceparent",
    hint: "Trace + parent → контекст родительского спана в распределённой трассировке.",
    source: "Лекция 3, стр. 9; W3C Trace Context",
    tags: [],
    distractors: ["Idempotency-Key", "X-Forwarded-For", "Authorization"]
  },
  {
    id: 58, block: 3,
    question: "Методология метрик сервисного уровня: Rate, Errors, Duration?",
    answer: "RED",
    hint: "RED — сервисный уровень; USE (Utilization, Saturation, Errors) — инфраструктурный.",
    source: "Лекция 3, стр. 9",
    tags: [],
    distractors: ["USE", "Golden Signals", "DREAD"]
  },
  {
    id: 59, block: 3,
    question: "Параметр Kafka, задающий минимальное число синхронных реплик (ISR) для подтверждения записи?",
    answer: "min.insync.replicas (значение 2 при replication.factor = 3)",
    hint: "Работает в паре с acks=all; в ЛР №3 обязательно replication.factor = 3 и min.insync.replicas = 2.",
    source: "ЛР №3, стр. 2, 8",
    tags: ["lab"],
    distractors: [
      "replication.factor",
      "enable.idempotence",
      "auto.offset.reset"
    ]
  },
  {
    id: 60, block: 3,
    question: "Какой режим совместимости Schema Registry задаётся для обратной совместимости в ЛР №3?",
    answer: "BACKWARD",
    hint: "Новый Consumer читает сообщения старого Producer; в ЛР №3 строго политика BACKWARD.",
    source: "ЛР №3, стр. 4, 8; Лекция 4, стр. 19, 21",
    tags: ["lab", "repeat"],
    distractors: ["FORWARD", "FULL", "NONE"]
  },

  // ===================== БЛОК 4 (61–80) =====================
  {
    id: 61, block: 4,
    question: "Третий (высший) уровень модели зрелости REST Ричардсона?",
    answer: "HATEOAS (Hypermedia as the Engine of Application State)",
    hint: "Уровень 0 — POX, 1 — Ресурсы, 2 — HTTP-глаголы, 3 — HATEOAS (гиперссылки в ответе).",
    source: "Лекция 4, стр. 2",
    tags: [],
    distractors: [
      "HTTP Verbs (HTTP-глаголы и статус-коды)",
      "Resources (концепция ресурсов)",
      "The Swamp of POX"
    ]
  },
  {
    id: 62, block: 4,
    question: "Паттерн пагинации по уникальному идентификатору последней прочитанной записи?",
    answer: "Cursor-based Pagination (курсорная пагинация)",
    hint: "WHERE id > cursor LIMIT N — стабильная производительность и защита от сдвига выборки.",
    source: "Лекция 4, стр. 3",
    tags: [],
    distractors: [
      "Offset/Limit Pagination",
      "Page-based Pagination",
      "Key-Value Caching"
    ]
  },
  {
    id: 63, block: 4,
    question: "HTTP-заголовок для защиты POST-запросов от случайного повторного выполнения при сетевых сбоях?",
    answer: "Idempotency-Key",
    hint: "Один уникальный ключ на бизнес-операцию → повторный POST не создаст второе списание.",
    source: "Лекция 4, стр. 3",
    tags: [],
    distractors: ["Cache-Control", "ETag", "traceparent"]
  },
  {
    id: 64, block: 4,
    question: "Язык описания интерфейсов (IDL) и бинарный формат сериализации по умолчанию в gRPC?",
    answer: "Protocol Buffers (Protobuf; контракты в .proto)",
    hint: "gRPC = транспорт HTTP/2 + бинарная сериализация Protocol Buffers (.proto).",
    source: "Лекция 4, стр. 3, 18",
    tags: [],
    distractors: ["Apache Avro (.avsc)", "OpenAPI (YAML/JSON)", "GraphQL SDL"]
  },
  {
    id: 65, block: 4,
    question: "На каком уровне OSI должен работать балансировщик для распределения отдельных HTTP/2-запросов gRPC?",
    answer: "L7 (прикладной уровень OSI)",
    hint: "gRPC держит persistent TCP-соединения → L4 балансирует неравномерно; нужен L7-прокси (Envoy, NGINX).",
    source: "Лекция 4, стр. 4",
    tags: [],
    distractors: [
      "L4 (транспортный уровень OSI)",
      "L3 (сетевой уровень OSI)",
      "L2 (канальный уровень OSI)"
    ]
  },
  {
    id: 66, block: 4,
    question: "Паттерн в GraphQL, решающий проблему N+1 за счёт группировки (batching) и кэширования в рамках одного HTTP-запроса?",
    answer: "DataLoader (Data Loader)",
    hint: "Склеивает десятки мелких обращений резолверов к БД в один пакетный запрос.",
    source: "Лекция 4, стр. 5",
    tags: [],
    distractors: ["Query Complexity Limiting", "Apollo Client", "GraphiQL"]
  },
  {
    id: 67, block: 4,
    question: "Тип обменника (Exchange) в RabbitMQ, рассылающий сообщения во все привязанные очереди, игнорируя routing key?",
    answer: "Fanout Exchange",
    hint: "Direct — точное совпадение, Topic — по шаблону (* и #), Fanout — «веером» во все очереди.",
    source: "Лекция 4, стр. 6",
    tags: [],
    distractors: ["Topic Exchange", "Direct Exchange", "Headers Exchange"]
  },
  {
    id: 68, block: 4,
    question: "Механизм (обменник) RabbitMQ для сообщений с исчерпанными попытками обработки или истёкшим TTL?",
    answer: "Dead Letter Exchange (DLX)",
    hint: "Необработанные «мёртвые письма» маршрутизируются в DLX для разбора инцидентов.",
    source: "Лекция 4, стр. 6",
    tags: [],
    distractors: ["Fanout Exchange", "Quorum Queue", "Publisher Confirms"]
  },
  {
    id: 69, block: 4,
    question: "Встроенный протокол консенсуса в современных версиях Apache Kafka, заменивший ZooKeeper?",
    answer: "KRaft (Kafka Raft)",
    hint: "Kafka + Raft → KRaft, убирает внешнюю зависимость от Apache ZooKeeper.",
    source: "Лекция 4, стр. 7; ЛР №3, стр. 2",
    tags: [],
    distractors: ["Paxos", "etcd", "Gossip-протокол"]
  },
  {
    id: 70, block: 4,
    question: "Семантика доставки сообщений «один или более раз» с возможными дубликатами (требует идемпотентности потребителя)?",
    answer: "At-Least-Once (не менее одного раза)",
    hint: "At-Most-Once — возможны потери; At-Least-Once — возможны дубли; Exactly-Once — строго один раз.",
    source: "Лекция 4, стр. 8",
    tags: [],
    distractors: [
      "At-Most-Once (не более одного раза)",
      "Exactly-Once (строго один раз)",
      "Best-Effort Delivery"
    ]
  },
  {
    id: 71, block: 4,
    question: "Технология чтения журнала транзакций (WAL) для реализации Transactional Outbox (например, Debezium)?",
    answer: "CDC (Change Data Capture — захват изменений данных)",
    hint: "Debezium асинхронно читает WAL PostgreSQL и публикует события в Kafka.",
    source: "Лекция 4, стр. 9",
    tags: [],
    distractors: [
      "Consumer-Driven Contracts (CDC)",
      "Two-Phase Commit (2PC)",
      "Event Replay"
    ]
  },
  {
    id: 72, block: 4,
    question: "Главный объект агрегата в DDD, через методы которого исключительно допускается доступ извне?",
    answer: "Aggregate Root (корень агрегата)",
    hint: "Нельзя менять OrderItem напрямую — только через методы корня Order.",
    source: "Лекция 4, стр. 10",
    tags: [],
    distractors: [
      "Bounded Context (ограниченный контекст)",
      "Value Object (объект-значение)",
      "Consistency Boundary (граница согласованности)"
    ]
  },
  {
    id: 73, block: 4,
    question: "Периодически сохраняемые агрегированные состояния в Event Sourcing для ускорения восстановления?",
    answer: "Snapshots (снимки состояния)",
    hint: "Позволяют накатывать только события после последнего снимка вместо всей истории с Offset 0.",
    source: "Лекция 4, стр. 10",
    tags: [],
    distractors: [
      "Projections (проекции чтения)",
      "Offsets (смещения)",
      "Audit Logs (журналы аудита)"
    ]
  },
  {
    id: 74, block: 4,
    question: "Модель согласованности между разделёнными моделями записи и чтения в событийном CQRS?",
    answer: "Eventual Consistency (согласованность в конечном счёте)",
    hint: "Read-модель обновляется фоновым проектором асинхронно с небольшой задержкой.",
    source: "Лекция 4, стр. 13; Лекция 1, стр. 21",
    tags: [],
    distractors: [
      "Strong Consistency (строгая согласованность)",
      "Linearizability (линеаризуемость)",
      "ACID Isolation"
    ]
  },
  {
    id: 75, block: 4,
    question: "Спецификация Contract-First для описания каналов, операций Publish/Subscribe и структуры сообщений?",
    answer: "AsyncAPI",
    hint: "Для брокеров (Kafka, RabbitMQ) вместо HTTP-эндпоинтов OpenAPI используется AsyncAPI.",
    source: "Лекция 4, стр. 17–18",
    tags: ["repeat"],
    distractors: ["OpenAPI", "Protocol Buffers", "JSON Schema"]
  },
  {
    id: 76, block: 4,
    question: "Режим эволюции схем, при котором новый Consumer корректно читает сообщения старого Producer?",
    answer: "BACKWARD (обратная совместимость)",
    hint: "Новый читает старое → «назад» (BACKWARD). Первыми обновляются потребители.",
    source: "Лекция 4, стр. 19, 21",
    tags: ["repeat"],
    distractors: [
      "FORWARD (прямая совместимость)",
      "FULL (полная совместимость)",
      "NONE (без проверки)"
    ]
  },
  {
    id: 77, block: 4,
    question: "Отраслевой фреймворк для контрактного тестирования Consumer-Driven Contracts (CDC)?",
    answer: "Pact",
    hint: "Потребитель генерирует Pact-файл, провайдер верифицирует API против него в CI.",
    source: "Лекция 4, стр. 22; Лекция 2, стр. 31",
    tags: [],
    distractors: ["ArchUnit", "Testcontainers", "Postman / Newman"]
  },
  {
    id: 78, block: 4,
    question: "Паттерн выделенных легковесных шлюзов отдельно для разных типов клиентов (например, Web и Mobile)?",
    answer: "BFF (Backend for Frontend)",
    hint: "Убирает бутылочное горлышко единого API Gateway и оптимизирует ответы под каждый клиент.",
    source: "Лекция 4, стр. 26–27",
    tags: [],
    distractors: [
      "API Gateway (единый шлюз)",
      "Service Mesh (сервисная сетка)",
      "ESB (корпоративная шина)"
    ]
  },
  {
    id: 79, block: 4,
    question: "Плоскость архитектуры Service Mesh, в которой работают прозрачные sidecar-прокси (например, Envoy)?",
    answer: "Data Plane (плоскость данных)",
    hint: "Data Plane пропускает сетевой трафик через sidecar; Control Plane (Istiod) управляет политиками.",
    source: "Лекция 4, стр. 29",
    tags: [],
    distractors: [
      "Control Plane (плоскость управления)",
      "Management Plane",
      "Ingress Layer"
    ]
  },
  {
    id: 80, block: 4,
    question: "Какой зонд (Probe) Kubernetes определяет готовность контейнера принимать пользовательский трафик?",
    answer: "Readiness Probe (зонд готовности)",
    hint: "Не прошёл Readiness → исключить под из балансировки Service.",
    source: "Лекция 4, стр. 33; Лекция 5, стр. 15, 31",
    tags: ["repeat"],
    distractors: [
      "Liveness Probe (зонд жизнеспособности)",
      "Startup Probe (зонд запуска)",
      "PreStop Hook (перехватчик остановки)"
    ]
  },

  // ===================== БЛОК 5 (81–100) =====================
  {
    id: 81, block: 5,
    question: "Механизм ядра Linux для физического квотирования CPU и RAM контейнеров (защита от Noisy Neighbor)?",
    answer: "cgroups (Control Groups — контрольные группы)",
    hint: "Namespaces — логическая изоляция видимости; cgroups — лимиты ресурсов CPU/RAM.",
    source: "Лекция 5, стр. 1–2",
    tags: [],
    distractors: [
      "Namespaces (пространства имён)",
      "OverlayFS (слоистая ФС)",
      "eBPF (фильтрация пакетов)"
    ]
  },
  {
    id: 82, block: 5,
    question: "Пространство имён Linux (Namespace), в котором первый процесс контейнера получает PID 1?",
    answer: "PID Namespace (pid)",
    hint: "PID = Process ID — изоляция дерева идентификаторов процессов.",
    source: "Лекция 5, стр. 1",
    tags: [],
    distractors: [
      "NET Namespace (net)",
      "MNT Namespace (mnt)",
      "UTS Namespace (uts)"
    ]
  },
  {
    id: 83, block: 5,
    question: "Механизм OverlayFS, при котором файл из нижнего read-only слоя копируется в верхний writable-слой перед изменением?",
    answer: "Copy-on-Write (CoW)",
    hint: "Нижние слои образа остаются неизменными, изменения пишутся в копию в верхнем слое.",
    source: "Лекция 5, стр. 4",
    tags: [],
    distractors: [
      "Write-Behind (асинхронная запись)",
      "Multi-Stage Build (многоэтапная сборка)",
      "Persistent Volume (постоянный том)"
    ]
  },
  {
    id: 84, block: 5,
    question: "Подход к Dockerfile со стадией Builder и переносом только скомпилированного артефакта в финальный образ?",
    answer: "Multi-Stage Build (многоэтапная сборка)",
    hint: "Компиляторы и исходники остаются в builder, финальный образ в десятки раз меньше и безопаснее.",
    source: "Лекция 5, стр. 5; ЛР №4, стр. 2–3",
    tags: [],
    distractors: [
      "Copy-on-Write (CoW)",
      "Umbrella Chart (зонтичный чарт)",
      "Rolling Update (постепенное обновление)"
    ]
  },
  {
    id: 85, block: 5,
    question: "Специализированные минимальные контейнерные образы без shell (sh/bash), пакетного менеджера и системных утилит?",
    answer: "Distroless",
    hint: "Исключает оболочку и утилиты (ls, grep), радикально снижая Attack Surface.",
    source: "Лекция 5, стр. 5",
    tags: [],
    distractors: ["Alpine Linux", "Ubuntu Minimal", "Scratch-less"]
  },
  {
    id: 86, block: 5,
    question: "Базовый паттерн Kubernetes: непрерывно сравнивать Actual State с Desired State и устранять расхождения?",
    answer: "Reconciliation Loop (цикл согласования / Control Loop)",
    hint: "Бесконечный цикл контроллеров: наблюдать → сравнить → выполнить мутации.",
    source: "Лекция 5, стр. 6–7; Лекция 4, стр. 32",
    tags: [],
    distractors: [
      "Event Loop (цикл событий)",
      "Leader Election (выбор лидера)",
      "Graceful Shutdown (плавное завершение)"
    ]
  },
  {
    id: 87, block: 5,
    question: "Распределённое key-value хранилище Control Plane Kubernetes, использующее алгоритм консенсуса Raft?",
    answer: "etcd",
    hint: "Хранит всё состояние, конфигурации и секреты кластера Kubernetes.",
    source: "Лекция 5, стр. 8",
    tags: [],
    distractors: ["kube-apiserver", "Redis", "ZooKeeper"]
  },
  {
    id: 88, block: 5,
    question: "Локальный агент на каждом Worker Node Kubernetes, следящий за контейнерами и отчитывающийся API-серверу?",
    answer: "kubelet",
    hint: "Работает на каждом рабочем узле; kube-proxy — сеть, kube-scheduler — планирование на Control Plane.",
    source: "Лекция 5, стр. 8",
    tags: [],
    distractors: ["kube-proxy", "kube-scheduler", "kube-controller-manager"]
  },
  {
    id: 89, block: 5,
    question: "Минимальная неделимая единица планирования и развёртывания в Kubernetes с общим IP-адресом и томами?",
    answer: "Pod (под)",
    hint: "Kubernetes планирует не отдельные контейнеры, а поды (внутри могут быть основной контейнер и Sidecar).",
    source: "Лекция 5, стр. 9",
    tags: [],
    distractors: ["ReplicaSet", "Deployment", "Node (узел)"]
  },
  {
    id: 90, block: 5,
    question: "Объект Kubernetes для БД и брокеров, гарантирующий стабильные DNS-имена, порядок запуска и постоянные тома (PVC)?",
    answer: "StatefulSet",
    hint: "Stateful — с сохранением состояния: индексы 0..N, постоянные имена и независимый PVC на каждую реплику.",
    source: "Лекция 5, стр. 10–11",
    tags: [],
    distractors: ["Deployment", "DaemonSet", "ReplicaSet"]
  },
  {
    id: 91, block: 5,
    question: "Системный компонент Kubernetes, собирающий метрики CPU/RAM в памяти и отдающий их контроллеру HPA?",
    answer: "Metrics Server",
    hint: "HPA циклически опрашивает Metrics Server; без него HPA не видит нагрузку CPU/RAM.",
    source: "Лекция 5, стр. 14, 29; ЛР №4, стр. 2, 6",
    tags: [],
    distractors: ["KEDA", "kube-scheduler", "Prometheus Alertmanager"]
  },
  {
    id: 92, block: 5,
    question: "Практика Pull-доставки через внутрикластерный оператор (ArgoCD / Flux) с Git как единственным источником истины?",
    answer: "GitOps",
    hint: "Оператор сам вытягивает изменения из Git-репозитория и синхронизирует кластер (prune / selfHeal).",
    source: "Лекция 5, стр. 11",
    tags: [],
    distractors: ["FinOps", "DevSecOps", "Push-based CI/CD"]
  },
  {
    id: 93, block: 5,
    question: "Стандарт сетевых плагинов Kubernetes, реализуемый Calico и Cilium?",
    answer: "CNI (Container Network Interface)",
    hint: "N = Network; настраивает плоскую сеть подов без NAT (часто с eBPF).",
    source: "Лекция 5, стр. 12",
    tags: [],
    distractors: [
      "CRI (Container Runtime Interface)",
      "CSI (Container Storage Interface)",
      "OCI (Open Container Initiative)"
    ]
  },
  {
    id: 94, block: 5,
    question: "Тип Kubernetes Service с виртуальным IP-адресом, доступным исключительно внутри кластера?",
    answer: "ClusterIP",
    hint: "ClusterIP — внутри кластера; NodePort — порт на узлах; LoadBalancer — внешний облачный балансировщик.",
    source: "Лекция 5, стр. 13",
    tags: [],
    distractors: ["NodePort", "LoadBalancer", "ExternalName"]
  },
  {
    id: 95, block: 5,
    question: "Декларативный объект Kubernetes для L7-маршрутизации внешнего HTTP/HTTPS-трафика по host и URL-путям?",
    answer: "Ingress",
    hint: "Позволяет публиковать десятки сервисов через один внешний балансировщик; правила выполняет Ingress Controller.",
    source: "Лекция 5, стр. 13–14; ЛР №4, стр. 6",
    tags: [],
    distractors: ["NetworkPolicy", "ClusterIP Service", "ConfigMap"]
  },
  {
    id: 96, block: 5,
    question: "Какой зонд при провале исключает Pod из балансировки Service, не перезапуская контейнер?",
    answer: "Readiness Probe (зонд готовности)",
    hint: "Readiness управляет трафиком; Liveness принудительно перезапускает зависший контейнер.",
    source: "Лекция 5, стр. 15, 31; ЛР №4, стр. 5",
    tags: ["repeat"],
    distractors: [
      "Liveness Probe (зонд жизнеспособности)",
      "Startup Probe (зонд запуска)",
      "PodDisruptionBudget (PDB)"
    ]
  },
  {
    id: 97, block: 5,
    question: "Ресурс Kubernetes, задающий минимальное число доступных реплик при плановом выселении узла (Drain)?",
    answer: "PodDisruptionBudget (PDB)",
    hint: "Бюджет добровольных прерываний (minAvailable / maxUnavailable) защищает сервис при обслуживании узлов.",
    source: "Лекция 5, стр. 15, 31–32; ЛР №4, стр. 5–6",
    tags: [],
    distractors: [
      "HorizontalPodAutoscaler (HPA)",
      "NetworkPolicy",
      "ResourceQuota"
    ]
  },
  {
    id: 98, block: 5,
    question: "Класс обслуживания (QoS) Pod в Kubernetes, когда requests = limits для CPU и RAM всех контейнеров?",
    answer: "Guaranteed",
    hint: "Вытесняется при OOM в самую последнюю очередь (сначала BestEffort → Burstable → Guaranteed).",
    source: "Лекция 5, стр. 15",
    tags: [],
    distractors: ["Burstable", "BestEffort", "Dedicated"]
  },
  {
    id: 99, block: 5,
    question: "Helm-чарт-агрегатор, не содержащий собственных манифестов бизнес-логики и управляющий зависимыми чартами?",
    answer: "Umbrella Chart (зонтичный чарт)",
    hint: "Один корневой «зонт» объединяет вложенные микросервисы и внешние зависимости (например, Kafka).",
    source: "Лекция 5, стр. 33; ЛР №4, стр. 3–4, 10",
    tags: [],
    distractors: ["Library Chart", "Release Snapshot", "Helm Hook"]
  },
  {
    id: 100, block: 5,
    question: "Специфическая проблема FaaS (Serverless): задержка при первом вызове функции после простоя?",
    answer: "Cold Start (холодный старт)",
    hint: "После Scale to Zero нужно заново выделить контейнер, загрузить код и открыть соединения; лечится Provisioned Concurrency.",
    source: "Лекция 5, стр. 24; Лекция 4, стр. 33–34",
    tags: [],
    distractors: [
      "Warm Start (горячий старт)",
      "Long Tail Latency (длинный хвост)",
      "Vendor Lock-in"
    ]
  },

  // ===================== БЛОК 6 (101–120) =====================
  {
    id: 101, block: 6,
    question: "Распространение злоумышленника с одного скомпрометированного узла на соседние внутри периметра?",
    answer: "Lateral Movement (горизонтальное перемещение)",
    hint: "Главный дефект периметральной модели «замка со рвом» (Castle-and-Moat).",
    source: "Лекция 6, стр. 1–2",
    tags: [],
    distractors: [
      "Elevation of Privilege (повышение привилегий)",
      "Man-in-the-Middle (MitM)",
      "Blast Radius (радиус поражения)"
    ]
  },
  {
    id: 102, block: 6,
    question: "Стандарт NIST, формализующий архитектуру нулевого доверия (Zero Trust Architecture)?",
    answer: "NIST SP 800-207",
    hint: "Zero Trust Architecture → NIST SP 800-207.",
    source: "Лекция 6, стр. 1, 3",
    tags: [],
    distractors: ["ISO/IEC 27001", "RFC 6749", "OWASP API Top 10"]
  },
  {
    id: 103, block: 6,
    question: "Компонент триады Zero Trust (NIST SP 800-207), перехватывающий запрос и исполняющий решение о доступе?",
    answer: "PEP (Policy Enforcement Point — точка применения политик)",
    hint: "Enforcement — применяет/перехватывает (например, Sidecar Envoy); Decision (PDP) — принимает решение.",
    source: "Лекция 6, стр. 3",
    tags: [],
    distractors: [
      "PDP (Policy Decision Point)",
      "IdP (Identity Provider)",
      "CA (Certificate Authority)"
    ]
  },
  {
    id: 104, block: 6,
    question: "Протокол двусторонней проверки сертификатов X.509 и сквозного шифрования East-West трафика?",
    answer: "mTLS (Mutual TLS)",
    hint: "Mutual = взаимная проверка сертификатов клиента и сервера (в Service Mesh через Envoy).",
    source: "Лекция 6, стр. 3",
    tags: [],
    distractors: ["HTTPS / односторонний TLS", "OAuth 2.0", "SPIFFE"]
  },
  {
    id: 105, block: 6,
    question: "Криптографическое расширение OAuth 2.0 с code_verifier и code_challenge для защиты публичных клиентов?",
    answer: "PKCE (Proof Key for Code Exchange, RFC 7636)",
    hint: "Защищает SPA и мобильные приложения от атаки перехвата кода авторизации.",
    source: "Лекция 6, стр. 8–9; ЛР №5, стр. 2",
    tags: [],
    distractors: [
      "OIDC (OpenID Connect)",
      "JWKS (JSON Web Key Set)",
      "SAML 2.0"
    ]
  },
  {
    id: 106, block: 6,
    question: "Поток авторизации (Grant Type) OAuth 2.0 для межсервисного взаимодействия (M2M) без участия пользователя?",
    answer: "Client Credentials Flow / Grant (client_credentials)",
    hint: "Микросервис получает токен по своим client_id и client_secret без пользователя.",
    source: "Лекция 6, стр. 9, 12; ЛР №5, стр. 8",
    tags: [],
    distractors: [
      "Authorization Code Flow",
      "Implicit Grant",
      "Refresh Token Flow"
    ]
  },
  {
    id: 107, block: 6,
    question: "Надстройка (профиль) поверх OAuth 2.0 для стандартизации аутентификации с выдачей ID Token?",
    answer: "OpenID Connect (OIDC)",
    hint: "OAuth 2.0 — делегирование прав (Access Token); OIDC — аутентификация личности (ID Token).",
    source: "Лекция 6, стр. 9",
    tags: [],
    distractors: ["PKCE", "SAML 2.0", "Kerberos"]
  },
  {
    id: 108, block: 6,
    question: "Стандартизированный эндпоинт набора открытых ключей для криптографической проверки подписи JWT?",
    answer: "JWKS (JSON Web Key Set, RFC 7517)",
    hint: "Указывается через jwks_uri / jwksUri, позволяет автоматически ротировать открытые ключи RS256/ES256.",
    source: "Лекция 6, стр. 10, 12; ЛР №5, стр. 5",
    tags: [],
    distractors: [
      "JWT (JSON Web Token, RFC 7519)",
      "SPIFFE CA",
      "LDAP / Active Directory"
    ]
  },
  {
    id: 109, block: 6,
    question: "Модель контроля доступа, вычисляемая динамически как функция f(S, R, A, E) по атрибутам субъекта, ресурса, действия и среды?",
    answer: "ABAC (Attribute-Based Access Control)",
    hint: "Решает проблему Role Explosion в RBAC; реализуется, например, в Open Policy Agent (OPA / Rego).",
    source: "Лекция 6, стр. 11",
    tags: [],
    distractors: [
      "RBAC (Role-Based Access Control)",
      "ACL (Access Control List)",
      "MAC (Mandatory Access Control)"
    ]
  },
  {
    id: 110, block: 6,
    question: "Паттерн проксирования пользовательского Bearer-токена через API Gateway во внутренние микросервисы?",
    answer: "Token Relay",
    hint: "Шлюз валидирует JWT и проксирует заголовок Authorization: Bearer дальше в Order Service (ЛР №5).",
    source: "ЛР №5, стр. 2, 7–8",
    tags: ["lab", "fixed"],
    distractors: [
      "Client Credentials Flow",
      "Token Revocation",
      "Single Sign-On (SSO)"
    ]
  },
  {
    id: 111, block: 6,
    question: "Точное имя файла экспорта пространства ecommerce-realm в каталоге `/keycloak/` для ЛР №5?",
    answer: "realm-export.json",
    note: "Важно! Не ecommerce-realm.json, а строго realm-export.json (поднимается флагом --import-realm).",
    hint: "В ЛР №5 везде указано точное имя: /keycloak/realm-export.json.",
    source: "ЛР №5, стр. 12, 13, 14",
    tags: ["lab", "fixed"],
    distractors: [
      "ecommerce-realm.json",
      "keycloak-realm.json",
      "realm-config.json"
    ]
  },
  {
    id: 112, block: 6,
    question: "Категория угроз STRIDE против свойства неотказуемости (когда субъект отрицает факт операции из-за отсутствия доказательств)?",
    answer: "Repudiation (отказ от авторства)",
    hint: "R в STRIDE → Repudiation; закрывается неизменяемыми журналами аудита и ЭЦП.",
    source: "Лекция 6, стр. 13",
    tags: [],
    distractors: [
      "Spoofing (подмена подлинности)",
      "Tampering (фальсификация данных)",
      "Denial of Service (отказ в обслуживании)"
    ]
  },
  {
    id: 113, block: 6,
    question: "Рейтинг DREAD и уровень риска при оценках D=9, R=10, E=8, A=7, Disc=6?",
    answer: "8 (высокий риск)",
    formula: "Score = (9 + 10 + 8 + 7 + 6) / 5 = 40 / 5 = 8,0 (≥ 7,0 → высокий риск)",
    hint: "Среднее арифметическое 5 факторов; высокий ≥ 7, средний 4..7, низкий < 4.",
    source: "Лекция 6, стр. 14–15",
    tags: ["calc"],
    distractors: ["7 (высокий риск)", "8 (средний риск)", "40 (критический риск)"]
  },
  {
    id: 114, block: 6,
    question: "Уязвимость OWASP API Top 10: токен валиден, но сервис не проверяет, принадлежит ли запрошенный объект пользователю?",
    answer: "BOLA (Broken Object Level Authorization, API1)",
    hint: "Подмена ID в URL (/invoices/1042 → 1043) со своим валидным токеном → API1 BOLA.",
    source: "Лекция 6, стр. 15",
    tags: [],
    distractors: [
      "Broken Authentication (API2)",
      "Mass Assignment / BOPLA (API3)",
      "Unrestricted Resource Consumption (API4)"
    ]
  },
  {
    id: 115, block: 6,
    question: "Изолированный объект передачи данных для отделения API от моделей ORM и защиты от Mass Assignment (API3)?",
    answer: "DTO (Data Transfer Object)",
    hint: "Явно ограничивает список изменяемых полей вместо слепой десериализации JSON в ORM-сущность.",
    source: "Лекция 6, стр. 15",
    tags: [],
    distractors: [
      "Aggregate Root (корень агрегата)",
      "JWT Claim",
      "Anti-Corruption Layer (ACL)"
    ]
  },
  {
    id: 116, block: 6,
    question: "HTTP-код ответа при срабатывании Rate Limiting на шлюзе API?",
    answer: "429 Too Many Requests",
    hint: "Повтор вопроса о коде ограничения частоты запросов (№39, №54, №116).",
    source: "Лекция 6, стр. 16–18; ЛР №5, стр. 12",
    tags: ["repeat"],
    distractors: ["403 Forbidden", "401 Unauthorized", "502 Bad Gateway"]
  },
  {
    id: 117, block: 6,
    question: "Сканер безопасности из образа `zaproxy/zap-stable` со скриптами `zap-baseline.py` и `zap-api-scan.py`?",
    answer: "OWASP ZAP (Zed Attack Proxy)",
    hint: "В ЛР №5 используется именно OWASP ZAP (Zed Attack Proxy) для пассивного и активного аудита API.",
    source: "ЛР №5, стр. 1, 10–11",
    tags: ["lab"],
    distractors: ["Trivy", "SonarQube", "Semgrep"]
  },
  {
    id: 118, block: 6,
    question: "Методология финансового управления облаком, связывающая инженерные решения с контролем OpEx?",
    answer: "FinOps",
    hint: "Финансы + эксплуатация облака (Compute, Storage Tiering, Network Egress).",
    source: "Лекция 6, стр. 19",
    tags: [],
    distractors: ["GitOps", "SRE", "TOGAF"]
  },
  {
    id: 119, block: 6,
    question: "Официальный юридический договор с клиентом о гарантированном уровне сервиса и финансовых штрафах?",
    answer: "SLA (Service Level Agreement)",
    hint: "Agreement = юридический контракт; устанавливается мягче внутреннего SLO (SLA < SLO).",
    source: "Лекция 6, стр. 20",
    tags: [],
    distractors: [
      "SLO (Service Level Objective)",
      "SLI (Service Level Indicator)",
      "Error Budget (бюджет ошибок)"
    ]
  },
  {
    id: 120, block: 6,
    question: "Сервис израсходовал 50% Error Budget за 10% временного окна. Чему равен Burn Rate?",
    answer: "5",
    formula: "Burn Rate = 0,50 / 0,10 = 5,0",
    hint: "Доля потраченного бюджета / доля прошедшего времени = 0,50 / 0,10 = 5 (точный пример в коде Лекции 6, стр. 25).",
    source: "Лекция 6, стр. 21, 24–25",
    tags: ["calc"],
    distractors: ["0,2", "50", "14,4"]
  },

  // ===================== БЛОК 7 (121–140) =====================
  {
    id: 121, block: 7,
    question: "Прогрессирующее расхождение между исходным архитектурным замыслом и реализацией из-за локальных изменений?",
    answer: "Архитектурная эрозия (Architectural Erosion)",
    note: "Не путать с №21 (там по Лекции 2 — Architectural Drift); здесь дословное определение из Лекции 7 стр. 1 — Architectural Erosion.",
    hint: "Drift — отклонение; Erosion — прогрессирующее разрушение структуры (Лекция 7, стр. 1).",
    source: "Лекция 7, стр. 1",
    tags: [],
    distractors: [
      "Архитектурный дрейф (Architectural Drift)",
      "Дрейф конфигурации (Configuration Drift)",
      "Архитектурный страх"
    ]
  },
  {
    id: 122, block: 7,
    question: "Автор канонического шаблона ADR (Architecture Decision Record) 2011 года?",
    answer: "Майкл Найгард (Michael Nygard)",
    hint: "Nygard (2011) → Title, Status, Context, Alternatives, Decision, Consequences.",
    source: "Лекция 7, стр. 1; ЛР №6, стр. 1, 3",
    tags: [],
    distractors: [
      "Саймон Браун (Simon Brown)",
      "Мартин Фаулер (Martin Fowler)",
      "Филипп Круптен (Philippe Kruchten)"
    ]
  },
  {
    id: 123, block: 7,
    question: "Статус записи ADR, заменённой новым архитектурным решением?",
    answer: "Superseded (замещено)",
    hint: "ADR неизменяем (Append-Only): старое решение переводят в Superseded со ссылкой на новое.",
    source: "Лекция 7, стр. 2; ЛР №6, стр. 3",
    tags: [],
    distractors: [
      "Deprecated (устарело)",
      "Rejected (отклонено)",
      "Proposed (предложено)"
    ]
  },
  {
    id: 124, block: 7,
    question: "Инструмент визуализации базы знаний ADR в виде веб-портала с графом связей и временной шкалой?",
    answer: "log4brains",
    hint: "adr-tools — CLI для создания файлов; log4brains — интерактивный веб-портал с графом связей.",
    source: "Лекция 7, стр. 3; ЛР №6, стр. 1",
    tags: [],
    distractors: ["adr-tools", "Structurizr Lite", "Kroki"]
  },
  {
    id: 125, block: 7,
    question: "Свойство декларативного IaC: многократное применение одной спецификации даёт идентичное итоговое состояние?",
    answer: "Идемпотентность (Idempotency)",
    hint: "Повторный terraform apply не дублирует ресурсы, а приводит среду к тому же состоянию.",
    source: "Лекция 7, стр. 5",
    tags: [],
    distractors: [
      "Неизменяемость (Immutability)",
      "Согласованность (Consistency)",
      "Атомарность (Atomicity)"
    ]
  },
  {
    id: 126, block: 7,
    question: "Предметно-ориентированный декларативный язык конфигурации Terraform и OpenTofu?",
    answer: "HCL (HashiCorp Configuration Language)",
    hint: "Файлы *.tf пишутся на языке HCL.",
    source: "Лекция 7, стр. 5",
    tags: [],
    distractors: ["YAML", "Rego", "CML (Context Mapping Language)"]
  },
  {
    id: 127, block: 7,
    question: "Протокол взаимодействия ядра Terraform / OpenTofu с исполняемыми плагинами-провайдерами?",
    answer: "gRPC",
    hint: "Ядро → gRPC → провайдер-плагин → REST/K8s/SQL API целевой инфраструктуры.",
    source: "Лекция 7, стр. 6",
    tags: [],
    distractors: ["REST / HTTP", "AMQP", "GraphQL"]
  },
  {
    id: 128, block: 7,
    question: "Механизм защиты файла состояния `terraform.tfstate` от одновременных конфликтующих изменений?",
    answer: "State Locking (взаимная блокировка состояния)",
    hint: "Реализуется в удалённом бэкенде через DynamoDB / YDB / Consul против Race Condition.",
    source: "Лекция 7, стр. 7; ЛР №6, стр. 5",
    tags: [],
    distractors: [
      "Remote Refresh",
      "Execution Plan",
      "Configuration Drift"
    ]
  },
  {
    id: 129, block: 7,
    question: "Утилита статического анализа (линтинга) манифестов Terraform, рекомендуемая методичкой ЛР №6?",
    answer: "tflint (TFLint)",
    hint: "Прямо указана в методичке ЛР №6 (требования к окружению, Этап 2 и Stage 1 CI/CD).",
    source: "ЛР №6, стр. 1, 5, 9, 11",
    tags: ["lab"],
    distractors: ["Trivy", "ArchUnit", "SonarQube"]
  },
  {
    id: 130, block: 7,
    question: "Предикативные условия в CI/CD, провал хотя бы одного из которых останавливает pipeline и блокирует merge?",
    answer: "Quality Gates (барьеры качества)",
    hint: "Не пройден барьер → блокировка PR / сборки (Quality Gate Failed).",
    source: "Лекция 7, стр. 10–11",
    tags: [],
    distractors: [
      "Smoke Tests (дымовые тесты)",
      "Feature Toggles (флаги функционала)",
      "Deployment Hooks"
    ]
  },
  {
    id: 131, block: 7,
    question: "Объективный автоматизированный механизм проверки сохранения конкретного архитектурного свойства при изменениях?",
    answer: "Architectural Fitness Function (архитектурная фитнес-функция)",
    hint: "Введена Нилом Фордом, Ребеккой Парсонс и Патриком Куа в теории эволюционной архитектуры.",
    source: "Лекция 7, стр. 12; ЛР №6, стр. 7",
    tags: [],
    distractors: [
      "Contract Test (контрактный тест)",
      "Chaos Experiment (эксперимент хаоса)",
      "ADR (запись решения)"
    ]
  },
  {
    id: 132, block: 7,
    question: "Java-библиотека архитектурных тестов на основе разбора байт-кода классов через ASM?",
    answer: "ArchUnit",
    hint: "Arch + Unit → проверка слоёв, границ доменов и отсутствия циклов в Java.",
    source: "Лекция 7, стр. 13; ЛР №6, стр. 7–8",
    tags: [],
    distractors: ["pytest-archon", "Resilience4j", "Pact JVM"]
  },
  {
    id: 133, block: 7,
    question: "Python-плагин статической проверки архитектуры на основе парсинга AST и графа импортов?",
    answer: "pytest-archon",
    hint: "В Лекции 7 и ЛР №6 для Python используется именно pytest-archon.",
    source: "Лекция 7, стр. 13–15; ЛР №6, стр. 7, 9",
    tags: [],
    distractors: ["ArchUnit", "Flake8", "mypy"]
  },
  {
    id: 134, block: 7,
    question: "Параметр Rolling Update в Kubernetes, задающий максимум дополнительных Pod сверх целевого числа replicas?",
    answer: "maxSurge",
    hint: "Surge — временный избыток подов; maxUnavailable — допустимое число временно недоступных.",
    source: "Лекция 7, стр. 16",
    tags: [],
    distractors: ["maxUnavailable", "minAvailable", "minReplicas"]
  },
  {
    id: 135, block: 7,
    question: "Паттерн безопасной миграции схемы БД без даунтайма в три фазы: Expand, Migrate, Contract?",
    answer: "Expand and Contract (расширение и сужение / Parallel Change)",
    hint: "Добавить новое поле → перенести данные фоном → удалить старое поле.",
    source: "Лекция 7, стр. 16",
    tags: [],
    distractors: [
      "Strangler Fig (душитель)",
      "Branch by Abstraction",
      "Transactional Outbox"
    ]
  },
  {
    id: 136, block: 7,
    question: "Стратегия развёртывания с двумя идентичными средами и атомарным переключением 100% трафика с мгновенным откатом?",
    answer: "Blue-Green Deployment (сине-зелёное развёртывание)",
    hint: "Blue обслуживает, Green готовится и тестируется, затем балансировщик переключает весь трафик.",
    source: "Лекция 7, стр. 16–17",
    tags: [],
    distractors: [
      "Canary Deployment (канареечный релиз)",
      "Rolling Update (постепенное обновление)",
      "Traffic Shadowing (теневое копирование)"
    ]
  },
  {
    id: 137, block: 7,
    question: "Четвёртый «золотой сигнал» Google SRE (Golden Signals), отражающий степень использования ресурсов?",
    answer: "Saturation (степень насыщения)",
    hint: "Четыре золотых сигнала: Latency, Traffic, Errors, Saturation.",
    source: "Лекция 7, стр. 18; Лекция 3, стр. 9",
    tags: [],
    distractors: [
      "Latency (задержка)",
      "Traffic (объём трафика)",
      "Utilization (утилизация)"
    ]
  },
  {
    id: 138, block: 7,
    question: "Паттерн инкрементальной замены монолита микросервисами через фасадный API Gateway?",
    answer: "Strangler Fig («Фиговое дерево-душитель»)",
    hint: "Фасадный шлюз постепенно переводит маршруты (/api/v1/payments) со старого монолита на новые сервисы.",
    source: "Лекция 7, стр. 21–22",
    tags: [],
    distractors: [
      "Branch by Abstraction (ветвление через абстракцию)",
      "Big Bang Rewrite (стратегия большого взрыва)",
      "Expand and Contract"
    ]
  },
  {
    id: 139, block: 7,
    question: "Паттерн поэтапной замены подсистемы прямо в основной ветке (trunk) через интерфейс и feature flags?",
    answer: "Branch by Abstraction (ветвление через абстракцию)",
    hint: "Позволяет избежать Merge Hell долгоживущих веток за счёт слоя абстракции и Feature Toggles.",
    source: "Лекция 7, стр. 22",
    tags: [],
    distractors: [
      "Strangler Fig (душитель)",
      "Anti-Corruption Layer (ACL)",
      "Canary Deployment"
    ]
  },
  {
    id: 140, block: 7,
    question: "Чему равна метрика нестабильности Роберта Мартина I при Ca = 3 и Ce = 1?",
    answer: "0,25",
    formula: "I = Ce / (Ca + Ce) = 1 / (3 + 1) = 1 / 4 = 0,25",
    hint: "Точный повтор расчёта №22.",
    source: "Лекция 7, стр. 23",
    tags: ["calc", "repeat"],
    distractors: ["0,75", "0,50", "0,33"]
  }
];
