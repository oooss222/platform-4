// Данные категорий с подкатегориями
const categories = [
  {
    id: 1,
    name: "Транспорт",
    slug: "transport",
    icon: "fas fa-car",
    image: "E:/platform/images/transport.png",
    subcategories: [
      { name: "Легковые авто", image: "E:/platform/images/cars.png", icon: "fas fa-car-side" },
      { name: "Мототранспорт", image: "E:/platform/images/motorcycles.jpg", icon: "fas fa-motorcycle" },
      { name: "Коммерческий транспорт", image: "E:/platform/images/commercial.jpg", icon: "fas fa-truck" },
      { name: "Прицепы и контейнеры", image: "E:/platform/images/trailers.jpg", icon: "fas fa-box" },
      { name: "Запчасти", image: "E:/platform/images/parts.jpg", icon: "fas fa-cogs" },
      { name: "Услуги", image: "E:/platform/images/transport-services.jpg", icon: "fas fa-wrench" }
    ]
  },
  {
    id: 2,
    name: "Недвижимость",
    slug: "real-estate",
    icon: "fas fa-house",
    image: "E:/platform/images/estate.jpeg",
    subcategories: [
      { name: "Продажа", image: "E:/platform/images/sale.jpg", icon: "fas fa-store" },
      { name: "Аренда (долгосрочная)", image: "E:/platform/images/long-term-rental.jpg", icon: "fas fa-home" },
      { name: "Аренда (посуточная)", image: "E:/platform/images/short-term-rental.jpg", icon: "fas fa-calendar-day" }
    ]
  },
  {
    id: 3,
    name: "Услуги",
    slug: "services",
    icon: "fas fa-tools",
    image: "E:/platform/images/services.png",
    subcategories: [
      { name: "Услуги сантехника", image: "E:/platform/images/plumber.png", icon: "fas fa-faucet" },
      { name: "Услуги электрика", image: "E:/platform/images/electrician.png", icon: "fas fa-bolt" },
      { name: "Услуги ремонта бытовой техники и электроники", image: "E:/platform/images/repair.png", icon: "fas fa-tools" },
      { name: "Курсы обучения", image: "E:/platform/images/education.png", icon: "fas fa-book" },
      { name: "Дизайнеры, реклама, полиграфия", image: "E:/platform/images/design.png", icon: "fas fa-paint-brush" },
      { name: "Перевозки и аренда транспорта", image: "E:/platform/images/rental-car.png", icon: "fas fa-truck" }
    ]
  },
  {
    id: 4,
    name: "Бытовая техника и электроника",
    slug: "electronics",
    icon: "fas fa-laptop",
    image: "E:/platform/images/electronics.jpg",
    subcategories: [
      { name: "TV", image: "E:/platform/images/tv.jpg", icon: "fas fa-tv" },
      { name: "Техника для дома и кухни", image: "E:/platform/images/appliances.jpg", icon: "fas fa-blender" },
      { name: "Видеонаблюдение и камеры", image: "E:/platform/images/cctv.jpg", icon: "fas fa-camera" },
      { name: "Климатическая техника", image: "E:/platform/images/climate.jpg", icon: "fas fa-fan" },
      { name: "Обогреватели", image: "E:/platform/images/heaters.jpg", icon: "fas fa-fire" }
    ]
  },
  {
    id: 5,
    name: "Телефоны и связь",
    slug: "phones",
    icon: "fas fa-mobile-alt",
    image: "E:/platform/images/phones.png",
    subcategories: [
      { name: "Мобильные телефоны", image: "E:/platform/images/mobile-phones.jpg", icon: "fas fa-mobile-alt" },
      { name: "Аксессуары", image: "E:/platform/images/accessories.jpg", icon: "fas fa-headphones" },
      { name: "Ремонт и сервис телефонов", image: "E:/platform/images/phone-repair.jpg", icon: "fas fa-tools" }
    ]
  },
  {
    id: 6,
    name: "Компьютеры и оргтехника",
    slug: "computers",
    icon: "fas fa-desktop",
    image: "E:/platform/images/computers.png",
    subcategories: [
      { name: "Ноутбуки", image: "E:/platform/images/laptops.jpg", icon: "fas fa-laptop" },
      { name: "ПК", image: "E:/platform/images/pcs.jpg", icon: "fas fa-computer" },
      { name: "Приставки", image: "E:/platform/images/consoles.jpg", icon: "fas fa-gamepad" },
      { name: "Планшеты и букридеры", image: "E:/platform/images/tablets.jpg", icon: "fas fa-tablet-alt" },
      { name: "Принтеры и сканеры", image: "E:/platform/images/printers.jpg", icon: "fas fa-print" },
      { name: "Мониторы и проекторы", image: "E:/platform/images/monitors.jpg", icon: "fas fa-desktop" },
      { name: "Информационное и сетевое оборудование", image: "E:/platform/images/network.jpg", icon: "fas fa-network-wired" }
    ]
  },
  {
    id: 7,
    name: "Вакансии",
    slug: "jobs",
    icon: "fas fa-briefcase",
    image: "E:/platform/images/jobs.png",
    subcategories: [
      { name: "Административный персонал", image: "E:/platform/images/admin.jpg", icon: "fas fa-user-tie" },
      { name: "HR и кадры", image: "E:/platform/images/hr.jpg", icon: "fas fa-users" },
      { name: "IT, телеком, компьютеры", image: "E:/platform/images/it.jpg", icon: "fas fa-code" },
      { name: "Банки, страхование, лизинг", image: "E:/platform/images/banking.jpg", icon: "fas fa-university" },
      { name: "Бухгалтерия и финансы", image: "E:/platform/images/finance.jpg", icon: "fas fa-calculator" },
      { name: "Домашний персонал и обслуживание", image: "E:/platform/images/household.jpg", icon: "fas fa-home" }
    ]
  },
  {
    id: 8,
    name: "Мебель",
    slug: "furniture",
    icon: "fas fa-couch",
    image: "E:/platform/images/furniture.png",
    subcategories: [
      { name: "Мебель для спальни", image: "E:/platform/images/bedroom.jpg", icon: "fas fa-bed" },
      { name: "Офисная мебель", image: "E:/platform/images/office-furniture.jpg", icon: "fas fa-chair" },
      { name: "Мебель для гостиной", image: "E:/platform/images/living-room.jpg", icon: "fas fa-couch" },
      { name: "Мебель для прихожей", image: "E:/platform/images/hallway.jpg", icon: "fas fa-door-open" },
      { name: "Мебель на заказ", image: "E:/platform/images/custom-furniture.jpg", icon: "fas fa-hammer" }
    ]
  }
];

// Данные объявлений с полными полями (по 2-3 объявления для каждой категории)
const listingsData = [
  // Транспорт
  {
    id: 1,
    title: "Toyota Camry 2020",
    price: "25000 сом",
    location: "Душанбе",
    isNew: false,
    categorySlug: "transport",
    phone: "+992 444 987 654",
    whatsapp: "992444987654",
    description: "Toyota Camry 2020 года, пробег 50,000 км, в отличном состоянии, полный привод.",
    image: "E:/platform/images/toyota-camry.jpg",
    subcategory: "Легковые авто"
  },
  {
    id: 2,
    title: "Мотоцикл Yamaha R3",
    price: "5000 сом",
    location: "Худжанд",
    isNew: true,
    categorySlug: "transport",
    phone: "+992 555 123 456",
    whatsapp: "992555123456",
    description: "Новый мотоцикл Yamaha R3, 2023 года, в упаковке, с гарантией.",
    image: "E:/platform/images/yamaha-r3.jpg",
    subcategory: "Мототранспорт"
  },
  {
    id: 3,
    title: "Запчасти для BMW",
    price: "200 сом",
    location: "Бохтар",
    isNew: true,
    categorySlug: "transport",
    phone: "+992 666 789 123",
    whatsapp: "992666789123",
    description: "Оригинальные запчасти для BMW X5, новые, в наличии фары и бамперы.",
    image: "E:/platform/images/bmw-parts.jpg",
    subcategory: "Запчасти"
  },
  // Недвижимость
  {
    id: 4,
    title: "Квартира в новостройке на продажу",
    price: "50000 сом",
    location: "Куляб",
    isNew: true,
    categorySlug: "real-estate",
    phone: "+992 333 456 789",
    whatsapp: "992333456789",
    description: "Новая квартира в новостройке, 2 комнаты, 70 кв.м, с ремонтом.",
    image: "E:/platform/images/apartment-sale.jpg",
    subcategory: "Продажа"
  },
  {
    id: 5,
    title: "Квартира в аренду (долгосрочная)",
    price: "500 сом/мес",
    location: "Душанбе",
    isNew: false,
    categorySlug: "real-estate",
    phone: "+992 777 456 123",
    whatsapp: "992777456123",
    description: "Квартира в аренду, 1 комната, 40 кв.м, мебель и техника включены.",
    image: "E:/platform/images/long-term-rental.jpg",
    subcategory: "Аренда (долгосрочная)"
  },
  {
    id: 6,
    title: "Квартира посуточно",
    price: "50 сом/день",
    location: "Худжанд",
    isNew: true,
    categorySlug: "real-estate",
    phone: "+992 888 123 456",
    whatsapp: "992888123456",
    description: "Квартира посуточно, 2 комнаты, центр города, Wi-Fi, все удобства.",
    image: "E:/platform/images/short-term-rental.jpg",
    subcategory: "Аренда (посуточная)"
  },
  // Услуги
  {
    id: 7,
    title: "Услуги электрика",
    price: "100 сом/час",
    location: "Душанбе",
    isNew: false,
    categorySlug: "services",
    phone: "+992 222 654 321",
    whatsapp: "992222654321",
    description: "Профессиональные услуги электрика, ремонт и установка электрооборудования.",
    image: "E:/platform/images/electrician-service.jpg",
    subcategory: "Услуги электрика"
  },
  {
    id: 8,
    title: "Курсы программирования",
    price: "300 сом/курс",
    location: "Бохтар",
    isNew: true,
    categorySlug: "services",
    phone: "+992 999 456 789",
    whatsapp: "992999456789",
    description: "Курсы программирования (Python, JavaScript), для начинающих и продвинутых.",
    image: "E:/platform/images/programming-course.jpg",
    subcategory: "Курсы обучения"
  },
  // Бытовая техника и электроника
  {
    id: 9,
    title: "Телевизор LG 55 дюймов",
    price: "1200 сом",
    location: "Худжанд",
    isNew: true,
    categorySlug: "electronics",
    phone: "+992 111 789 123",
    whatsapp: "992111789123",
    description: "Телевизор LG 55 дюймов, новый, 4K, Smart TV, в упаковке.",
    image: "E:/platform/images/lg-tv.jpg",
    subcategory: "TV"
  },
  {
    id: 10,
    title: "Кондиционер Samsung",
    price: "800 сом",
    location: "Душанбе",
    isNew: false,
    categorySlug: "electronics",
    phone: "+992 222 123 456",
    whatsapp: "992222123456",
    description: "Кондиционер Samsung, б/у, в отличном состоянии, 12,000 BTU.",
    image: "E:/platform/images/samsung-ac.jpg",
    subcategory: "Климатическая техника"
  },
  // Телефоны и связь
  {
    id: 11,
    title: "Смартфон Samsung Galaxy S23",
    price: "1500 сом",
    location: "Душанбе",
    isNew: true,
    categorySlug: "phones",
    phone: "+992 123 456 789",
    whatsapp: "992123456789",
    description: "Смартфон Samsung Galaxy S23 в идеальном состоянии, полный комплект, 128 ГБ памяти.",
    image: "E:/platform/images/samsung-s23.jpg",
    subcategory: "Мобильные телефоны"
  },
  {
    id: 12,
    title: "Чехол для iPhone 14",
    price: "50 сом",
    location: "Куляб",
    isNew: true,
    categorySlug: "phones",
    phone: "+992 333 789 123",
    whatsapp: "992333789123",
    description: "Новый чехол для iPhone 14, силиконовый, оригинальный дизайн.",
    image: "E:/platform/images/iphone-case.jpg",
    subcategory: "Аксессуары"
  },
  // Компьютеры и оргтехника
  {
    id: 13,
    title: "Ноутбук Dell XPS 13",
    price: "2000 сом",
    location: "Худжанд",
    isNew: false,
    categorySlug: "computers",
    phone: "+992 987 654 321",
    whatsapp: "992987654321",
    description: "Ноутбук Dell XPS 13, б/у, в хорошем состоянии, 16 ГБ RAM, 512 ГБ SSD.",
    image: "E:/platform/images/dell-xps13.jpg",
    subcategory: "Ноутбуки"
  },
  {
    id: 14,
    title: "PlayStation 5",
    price: "1000 сом",
    location: "Душанбе",
    isNew: true,
    categorySlug: "computers",
    phone: "+992 444 321 987",
    whatsapp: "992444321987",
    description: "Игровая приставка PlayStation 5, новая, с двумя контроллерами.",
    image: "E:/platform/images/ps5.jpg",
    subcategory: "Приставки"
  },
  // Вакансии
  {
    id: 15,
    title: "Вакансия: Программист",
    price: "3000 сом/мес",
    location: "Душанбе",
    isNew: true,
    categorySlug: "jobs",
    phone: "+992 666 321 987",
    whatsapp: "992666321987",
    description: "Вакансия программиста, знание JavaScript и Python, полный рабочий день.",
    image: "E:/platform/images/programmer-job.jpg",
    subcategory: "IT, телеком, компьютеры"
  },
  {
    id: 16,
    title: "Вакансия: Бухгалтер",
    price: "2500 сом/мес",
    location: "Худжанд",
    isNew: false,
    categorySlug: "jobs",
    phone: "+992 777 654 321",
    whatsapp: "992777654321",
    description: "Вакансия бухгалтера, опыт работы от 3 лет, знание 1С.",
    image: "E:/platform/images/accountant-job.jpg",
    subcategory: "Бухгалтерия и финансы"
  },
  // Мебель
  {
    id: 17,
    title: "Диван угловой",
    price: "800 сом",
    location: "Бохтар",
    isNew: false,
    categorySlug: "furniture",
    phone: "+992 555 123 456",
    whatsapp: "992555123456",
    description: "Угловой диван, б/у, в отличном состоянии, тканевая обивка, серый цвет.",
    image: "E:/platform/images/corner-sofa.jpg",
    subcategory: "Мебель для гостиной"
  },
  {
    id: 18,
    title: "Кровать двуспальная",
    price: "600 сом",
    location: "Душанбе",
    isNew: true,
    categorySlug: "furniture",
    phone: "+992 888 456 789",
    whatsapp: "992888456789",
    description: "Новая двуспальная кровать, деревянная, с матрасом, современный дизайн.",
    image: "E:/platform/images/bed.jpg",
    subcategory: "Мебель для спальни"
  
  }
  
];