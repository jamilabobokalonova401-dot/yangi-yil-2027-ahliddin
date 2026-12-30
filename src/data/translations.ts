export type Lang = 'uz' | 'ru' | 'en';

export interface Translations {
  pageTitle: string;
  brandName: string;
  nav: {
    home: string;
    events: string;
    archa: string;
    wishes: string;
    author: string;
    musicOn: string;
    musicOff: string;
    musicTitle: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    celebrated: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    ctaTicket: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: {
      tag: string;
      title: string;
      desc: string;
      meta: string;
    }[];
  };
  wishes: {
    title: string;
    subtitle: string;
    namePlaceholder: string;
    wishPlaceholder: string;
    submit: string;
    errorToast: string;
    successToast: string;
    emptyState: string;
    likesLabel: string;
    deleteLabel: string;
    seedWishes: {
      id: string;
      name: string;
      text: string;
      likes: number;
      createdAt: string;
    }[];
  };
  ticketModal: {
    title: string;
    subtitle: string;
    chooseTier: string;
    quantity: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    errorName: string;
    errorContact: string;
    submit: string;
    vipBadge: string;
    ticketIdLabel: string;
    guestLabel: string;
    tierLabel: string;
    qtyLabel: string;
    totalLabel: string;
    dateLabel: string;
    venueValue: string;
    downloadPng: string;
    downloadDirectPng: string;
    sealTitle: string;
    sealSubtitle: string;
    boardingTitle: string;
    printBtn: string;
    newTicket: string;
    downloadedToast: string;
    createdToast: string;
  };
  pricing: {
    tiers: {
      id: string;
      name: string;
      subtitle: string;
      price: number;
      priceLabel: string;
      note: string;
      features: string[];
    }[];
  };
  footer: {
    tagline: string;
    linksTitle: string;
    contactTitle: string;
    copyright: string;
    creator: string;
  };
  toasts: {
    musicOn: string;
    musicOff: string;
  };
  author: {
    eyebrow: string;
    snowStop: string;
    snowStart: string;
    snowStoppedToast: string;
    snowStartedToast: string;
    waveBtn: string;
    waveToast: string;
    titlePrefix: string;
    titleHighlight: string;
    meta: string;
    bio: string;
    infoCards: { label: string; value: string }[];
    liveProjectsTitle: string;
    arenaTitle: string;
    arenaDesc: string;
    arenaBtn: string;
    project1Title: string;
    project1Desc: string;
    project1Btn: string;
    project2Title: string;
    project2Desc: string;
    project2Btn: string;
    project3Title: string;
    project3Desc: string;
    project3Btn: string;
    project3Toast: string;
    quote: string;
    hint: string;
  };
  qorbobo: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    greeting: string;
    chips: { label: string; prompt: string }[];
    inputPlaceholder: string;
    sendLabel: string;
    closeLabel: string;
    clearLabel: string;
    typingText: string;
    errorFallback: string;
  };
  teachers: {
    eyebrow: string;
    title: string;
    subtitle: string;
    applauseBtn: string;
    applauseToast: string;
    items: {
      id: 'jamoliddin' | 'abdulaziz' | 'yulduz';
      name: string;
      role: string;
      greeting: string;
      image: string;
      initialApplause: number;
    }[];
  };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  uz: {
    pageTitle: 'YANGI YIL 2027 • BAYRAM PORTALI',
    brandName: 'YANGI YIL',
    nav: {
      home: 'Asosiy',
      events: 'Maskanlar',
      archa: 'Archa',
      wishes: 'Tilaklar',
      author: 'Muallif',
      musicOn: 'Musiqa: On',
      musicOff: 'Musiqa',
      musicTitle: 'Jingle Bells bayram musiqasi',
    },
    hero: {
      eyebrow: '31-DEKABR 2026 • 1-YANVAR 2027',
      title: 'Yangi Yil 2027 Muborak!',
      subtitle:
        'Dasturchilar, talabalar va oilalar uchun eng yorqin qishki bayram portali — jonli taymer, sehrli archa va unutilmas tadbirlar bilan.',
      celebrated: 'Yangi Yil 2027 Muborak!',
      days: 'Kun',
      hours: 'Soat',
      minutes: 'Daqiqa',
      seconds: 'Soniya',
      ctaTicket: 'CHIPTA OLISH (PNG)',
    },
    showcase: {
      eyebrow: '2027 BAYRAM MASKONLARI',
      title: '2027 Bayram Maskonlari & Kechalari',
      subtitle:
        'Qishning eng iliq to‘rt lahazasi — har birini sinchiklab ko‘rib chiqing va o‘zingizga yoqqanini tanlang.',
      cards: [
        {
          tag: '01 / 04',
          title: 'Samarqand Registon Qishki Kechasi',
          desc: 'Registon maydonida yorug‘liklar, jonli musiqa va yarim tungi ulkan salyut shousi bilan Yangi Yil 2027 ni kutib olish.',
          meta: '31-Dekabr · 20:00 · Bepul kirish',
        },
        {
          tag: '02 / 04',
          title: 'Qorbobo Sehrli Ustaxonasi',
          desc: 'Qo‘l mehnati bilan bayram qutilari, tabriknomalar va 24 ta maxsus sovg‘a tayyorlanadigan ijodiy ustaxona.',
          meta: '1–31 Dekabr · 24 ta sovg‘a',
        },
        {
          tag: '03 / 04',
          title: 'Zomin Qorli Archazorlari',
          desc: 'Qorli archazorlar orasida piyoda sayohat, issueq choy va eng chiroyli qishki manzaralar bilan 5 kunlik sarguzasht.',
          meta: 'Qishki sayohat · 5 kun',
        },
        {
          tag: '04 / 04',
          title: 'Junior IT Academy — 2027 Kechasi',
          desc: 'Yosh dasturchilarning katta bayram kechasi: IT viktorina, joriy loyihalar ko‘rgazmasi va maxsus yutuqlar.',
          meta: '2027-yil · IT Bayram',
        },
      ],
    },
    wishes: {
      title: 'Yangi Yil Tilaklar Devori',
      subtitle: '2027-yil uchun eng samimiy tilaklaringizni qoldiring — ular shu yerda saqlanadi.',
      namePlaceholder: 'Ismingiz',
      wishPlaceholder: 'Yangi yil tilagingizni yozing...',
      submit: 'TILAK QOLDIRISH',
      errorToast: 'Iltimos, ismingiz va kamida 4 harfdan iborat tilak kiriting.',
      successToast: 'Tilagingiz devorga muvaffaqiyatli qo‘shildi!',
      emptyState: 'Hozircha tilaklar yo‘q. Birinchi bo‘lib tabrik qoldiring!',
      likesLabel: 'Yoqdi',
      deleteLabel: 'O‘chirish',
      seedWishes: [
        {
          id: 'w1',
          name: 'Ahliddin',
          text: '2027-yil barcha dasturchilar va Junior IT Academy o‘quvchilari uchun katta yutuqlar va yangi loyihalar yili bo‘lsin!',
          likes: 12,
          createdAt: '29-Dek, 2026',
        },
        {
          id: 'w2',
          name: 'Dilnoza',
          text: 'Har bir xonadonga tinchlik, quvonch, baraka va ko‘plab iliq bayram kunlari tilayman!',
          likes: 9,
          createdAt: '29-Dek, 2026',
        },
        {
          id: 'w3',
          name: 'Azizbek',
          text: 'Kodlaringiz xatosiz ishlasin, orzularingiz esa 2027-yilda albatta amalga oshsin!',
          likes: 15,
          createdAt: '29-Dek, 2026',
        },
      ],
    },
    ticketModal: {
      title: 'VIP Elektron Chipta Generator',
      subtitle: 'Oltin VIP 2027 chiptangizni yarating va yuklab oling',
      chooseTier: 'Chipta turini tanlang',
      quantity: 'Chipta soni',
      nameLabel: 'Ism va familiyangiz',
      namePlaceholder: 'Masalan: Jasur Toshmatov',
      contactLabel: 'Telefon raqam yoki Telegram',
      contactPlaceholder: '+998 90 123 45 67 yoki @username',
      errorName: 'Iltimos, ism va familiyangizni kiriting.',
      errorContact: 'Iltimos, telefon raqam, email yoki Telegram manzilingizni kiriting.',
      submit: 'VIP CHIPTA YARATISH',
      vipBadge: 'OLTIN VIP PASS • 2027',
      ticketIdLabel: 'Chipta ID',
      guestLabel: 'Mehmon',
      tierLabel: 'Tarif',
      qtyLabel: 'Soni',
      totalLabel: 'Jami',
      dateLabel: '31-Dekabr 2026 • 20:00',
      venueValue: 'Samarqand / Toshkent',
      downloadPng: '📥 Chiptani Rasm Qilib Yuklash (PNG)',
      downloadDirectPng: '📥 Chiptani Rasm Qilib Yuklash (PNG)',
      sealTitle: 'Ahliddin — Yosh Ijodkor',
      sealSubtitle: 'Junior IT Academy • 2027',
      boardingTitle: 'OLTIN VIP BOARDING PASS',
      printBtn: 'Chop etish',
      newTicket: 'Yangi chipta',
      downloadedToast: 'Oltin VIP 2027 chipta VIP_Chipta_2027.png sifatida yuklab olindi!',
      createdToast: 'Oltin VIP 2027 chipta yaratildi!',
    },
    pricing: {
      tiers: [
        {
          id: 'bolalar',
          name: 'Bolalar',
          subtitle: '7–15 yosh uchun',
          price: 50000,
          priceLabel: "50 000 so'm",
          note: '6 yoshgacha — Bepul',
          features: ['Qorbobo sovg‘asi', 'IT o‘yinlar va kvest', 'Shirinliklar dasturxoni'],
        },
        {
          id: 'kattalar',
          name: 'Kattalar',
          subtitle: '16 yoshdan yuqori',
          price: 120000,
          priceLabel: "120 000 so'm",
          note: 'Eng ommabop tanlov',
          features: ['Katta salyut shousi', 'Bayram dasturxoni', 'IT viktorina & yutuqlar'],
        },
        {
          id: 'oilaviy',
          name: 'Oilaviy VIP',
          subtitle: '4 kishilik to‘liq paket',
          price: 250000,
          priceLabel: "250 000 so'm",
          note: 'Oldingi qator stoli',
          features: ['4 kishilik VIP joy', '24 yutuq lotereya chiptasi', 'Professional fotosessiya'],
        },
      ],
    },
    footer: {
      tagline:
        'Yangi Yil 2027 bayram portali — yosh dasturchilar, o‘quvchilar va oila a’zolarini iliq kayfiyat, sovg‘alar va salyutlar bilan birlashtiradi.',
      linksTitle: 'Bo‘limlar',
      contactTitle: 'Bog‘lanish',
      copyright: '© 2026–2027 Yangi Yil 2027',
      creator: 'Yaratuvchi: Ahliddin • Junior IT Academy 2027',
    },
    toasts: {
      musicOn: 'Bayram musiqasi (Jingle Bells) yoqildi!',
      musicOff: 'Bayram musiqasi to‘xtatildi.',
    },
    author: {
      eyebrow: '2027 · YANGI YIL TABRIGI — MUALLIF HAQIDA',
      snowStop: '❄️ Qorni to‘xtatish',
      snowStart: '❄️ Qorni yoqish',
      snowStoppedToast: 'Qor yog‘ishi to‘xtatildi.',
      snowStartedToast: 'Qor yog‘ishi yoqildi!',
      waveBtn: '🌊 Oltin To‘lqin Yuborish',
      waveToast: 'Oltin to‘lqin yuborildi!',
      titlePrefix: 'Yangi Yil Muborak! —',
      titleHighlight: 'Yosh Ijodkor',
      meta: 'Ahliddin · 13 yosh · 7-sinf · Junior IT Academy',
      bio: 'Dasturlash va zamonaviy texnologiyalarga qiziqadigan yosh dasturchiman. Veb-saytlar, Telegram botlar va dasturlar yaratib, “Yosh Ijodkor” hamda “Olam” nomli qidiruv tizimi loyihalarim ustida ishlayapman. Informatika olimpiadalarida ham qatnashganman.',
      infoCards: [
        { label: 'Loyihalar', value: 'Yosh Ijodkor · Olam' },
        { label: 'Sevimli fanlar', value: 'Informatika va matematika' },
        { label: "Bo'sh vaqt", value: 'Detektiv kitoblar, gitara, GTA 5' },
        { label: 'Sport va musiqa', value: 'Qilichbozlik · Shoxruxbek Ergashev' },
        { label: 'Ilhom manbai', value: "Tabiat qo'ynida yolg'iz sayr" },
        { label: 'Oila', value: '1 opam va 3 ukam bor' },
      ],
      liveProjectsTitle: 'JONLI LOYIHALAR',
      arenaTitle: '🎮 Ahliddin Tactical Arena (CS 1.6 Web)',
      arenaDesc: 'Botlar va multiplayer rejimiga ega 3D brauzer FPS otishma o‘yini.',
      arenaBtn: 'O‘yinni Ochish ↗',
      project1Title: '🌐 Yosh Ijodkor Portfolio',
      project1Desc: 'Barcha veb-sayt va dasturlash loyihalarim portfoliosi.',
      project1Btn: 'Saytni Ochish ↗',
      project2Title: '🤖 Yosh Ijodkor AI',
      project2Desc: 'Shaxsiy aqlli AI yordamchi ilovam.',
      project2Btn: 'AI ni Sinash ↗',
      project3Title: '🔍 Olam Qidiruv Tizimi',
      project3Desc: 'Tezkor va zamonaviy ma’lumot izlash platformasi.',
      project3Btn: 'Ishlab chiqilmoqda',
      project3Toast: 'Olam — mustaqil qidiruv tizimi loyihasi ishlab chiqilmoqda!',
      quote:
        "“O'z oldimga qo'ygan maqsadlarimga qat'iyat bilan intiladigan, jiddiy va keng tasavvurga ega yosh dasturchiman.”",
      hint: 'Sichqonchani yurgizing yoki ekranning istalgan joyiga bosing.',
    },
    qorbobo: {
      buttonLabel: '🎅 Qorbobo AI',
      title: 'Qorbobo AI',
      subtitle: 'Yangi Yil 2027 bayram yordamchisi',
      greeting:
        'Ho-ho-ho! Salom, aziz mehmon! Men Qorbobo AI — Yangi Yil 2027 bayrami, Ahliddin loyihalari va dasturlash bo‘yicha savollaringizga bajonidil javob beraman. 🎄✨',
      chips: [
        { label: '2027 bashorati', prompt: 'Menga 2027-yil uchun iliq va qiziqarli bashorat ber!' },
        { label: 'Ahliddin loyihalari', prompt: 'Ahliddin (Yosh Ijodkor) qanday loyihalar yaratgan?' },
        { label: 'Dasturlash maslahati', prompt: 'Yosh dasturchilar uchun eng yaxshi maslahatlar ber!' },
      ],
      inputPlaceholder: 'Qorboboga savol yozing...',
      sendLabel: 'Yuborish',
      closeLabel: 'Yopish',
      clearLabel: 'Tozalash',
      typingText: 'Qorbobo yozmoqda...',
      errorFallback: 'Kechirasiz, hozir javob olib bo‘lmadi. Qayta urinib ko‘ring.',
    },
    teachers: {
      eyebrow: 'JUNIOR IT ACADEMY · 2027',
      title: 'Junior IT Academy — Ustozlarimiz Tabrigi 2027',
      subtitle:
        'Bilim, ilhom va ishonch bilan yosh dasturchilar yo‘lini yoritib kelayotgan ustozlarimizning samimiy Yangi Yil tilaklari.',
      applauseBtn: '👏 Ustozga Rahmat',
      applauseToast: 'ustozga samimiy rahmat yuborildi!',
      items: [
        {
          id: 'jamoliddin',
          name: 'Jamoliddin',
          role: 'Frontend & Web Dasturlash Ustozi',
          greeting:
            'Aziz shogirdlarim! 2027-yilda har bir g‘oyangiz chiroyli interfeyslarga, har bir kod satringiz esa katta yutuqlarga aylansin. Yangi yilda ilhom, qat’iyat va toza kodlar tilayman!',
          image: '/assets/aistudio/image_a6f63ee5.png',
          initialApplause: 18,
        },
        {
          id: 'abdulaziz',
          name: 'Abdulaziz',
          role: 'Python & Backend Ustozi',
          greeting:
            'Qadrli yosh dasturchilar! 2027-yil sizlar uchun murakkab algoritmlarni oson yechish, kuchli loyihalar yaratish va xatosiz serverlar ishga tushirish yili bo‘lsin. Doimo izlanishda bo‘ling!',
          image: '/assets/aistudio/image_ca17b571.png',
          initialApplause: 15,
        },
        {
          id: 'yulduz',
          name: 'Yulduz',
          role: 'IT & Dizayn Ustozi',
          greeting:
            'Barchangizni kirib kelayotgan Yangi Yil 2027 bilan tabriklayman! Tasavvuringiz keng, didingiz yuksak va ijodiy yo‘lingiz yorqin bo‘lsin. O‘z orzularingizga dadil intiling!',
          image: '/assets/aistudio/image_5127a836.png',
          initialApplause: 21,
        },
      ],
    },
  },
  ru: {
    pageTitle: 'НОВЫЙ ГОД 2027 • ПРАЗДНИЧНЫЙ ПОРТАЛ',
    brandName: 'НОВЫЙ ГОД',
    nav: {
      home: 'Главная',
      events: 'Локации',
      archa: 'Ёлка',
      wishes: 'Пожелания',
      author: 'Автор',
      musicOn: 'Музыка: Вкл',
      musicOff: 'Музыка',
      musicTitle: 'Новогодняя мелодия Jingle Bells',
    },
    hero: {
      eyebrow: '31 ДЕКАБРЯ 2026 • 1 ЯНВАРЯ 2027',
      title: 'С Новым 2027 Годом!',
      subtitle:
        'Самый яркий зимний праздничный портал для разработчиков, студентов и семей — живой таймер, волшебная ёлка и незабываемые события.',
      celebrated: 'С Новым 2027 Годом!',
      days: 'Дней',
      hours: 'Часов',
      minutes: 'Минут',
      seconds: 'Секунд',
      ctaTicket: 'ПОЛУЧИТЬ БИЛЕТ (PNG)',
    },
    showcase: {
      eyebrow: 'ЛОКАЦИИ ПРАЗДНИКА 2027',
      title: 'Праздничные локации и вечера 2027',
      subtitle:
        'Четыре самых тёплых момента зимы — рассмотрите каждый подробно и выберите свой.',
      cards: [
        {
          tag: '01 / 04',
          title: 'Зимняя ночь на Регистане',
          desc: 'Встреча Нового 2027 года на площади Регистан: огни, живая музыка и грандиозный полуночный салют.',
          meta: '31 Декабря · 20:00 · Вход свободный',
        },
        {
          tag: '02 / 04',
          title: 'Волшебная мастерская Qorbobo',
          desc: 'Творческая мастерская, где вручную создаются праздничные коробки, открытки и 24 особенных подарка.',
          meta: '1–31 Декабря · 24 подарка',
        },
        {
          tag: '03 / 04',
          title: 'Снежные ельники Замина',
          desc: 'Пятидневное приключение среди заснеженных ельников: пешие прогулки, горячий чай и лучшие зимние пейзажи.',
          meta: 'Зимнее путешествие · 5 дней',
        },
        {
          tag: '04 / 04',
          title: 'Junior IT Academy — Вечер 2027',
          desc: 'Большой праздничный вечер юных разработчиков: IT-викторина, выставка проектов и особые награды.',
          meta: 'Год 2027 · IT-праздник',
        },
      ],
    },
    wishes: {
      title: 'Стена Новогодних Пожеланий',
      subtitle: 'Оставьте тёплые пожелания на 2027 год — они сохраняются прямо на странице.',
      namePlaceholder: 'Ваше имя',
      wishPlaceholder: 'Напишите пожелание на Новый Год...',
      submit: 'ОТПРАВИТЬ',
      errorToast: 'Введите имя и пожелание (минимум 4 символа).',
      successToast: 'Ваше пожелание добавлено на стену!',
      emptyState: 'Пока пожеланий нет. Будьте первым!',
      likesLabel: 'Нравится',
      deleteLabel: 'Удалить',
      seedWishes: [
        {
          id: 'w1',
          name: 'Ахлиддин',
          text: 'Пусть 2027 год принесёт всем разработчикам и ученикам Junior IT Academy яркие победы и крутые проекты!',
          likes: 12,
          createdAt: '29 Дек, 2026',
        },
        {
          id: 'w2',
          name: 'Дильноза',
          text: 'Желаю каждому дому мира, радости, тепла и побольше праздничных мгновений!',
          likes: 9,
          createdAt: '29 Дек, 2026',
        },
        {
          id: 'w3',
          name: 'Азизбек',
          text: 'Пусть ваш код работает без багов, а все мечты обязательно сбудутся в 2027 году!',
          likes: 15,
          createdAt: '29 Дек, 2026',
        },
      ],
    },
    ticketModal: {
      title: 'Генератор VIP-Билета',
      subtitle: 'Создайте и скачайте золотой билет VIP 2027',
      chooseTier: 'Выберите тариф',
      quantity: 'Количество',
      nameLabel: 'Имя и фамилия',
      namePlaceholder: 'Например: Тимур Каримов',
      contactLabel: 'Телефон или Telegram',
      contactPlaceholder: '+998 90 123 45 67 или @username',
      errorName: 'Пожалуйста, введите имя и фамилию.',
      errorContact: 'Введите телефон, email или Telegram.',
      submit: 'СОЗДАТЬ VIP-БИЛЕТ',
      vipBadge: 'ЗОЛОТОЙ VIP PASS • 2027',
      ticketIdLabel: 'ID билета',
      guestLabel: 'Гость',
      tierLabel: 'Тариф',
      qtyLabel: 'Кол-во',
      totalLabel: 'Итого',
      dateLabel: '31 Декабря 2026 • 20:00',
      venueValue: 'Самарканд / Ташкент',
      downloadPng: '📥 Скачать билет (PNG)',
      downloadDirectPng: '📥 Скачать билет (PNG)',
      sealTitle: 'Ahliddin — Yosh Ijodkor',
      sealSubtitle: 'Junior IT Academy • 2027',
      boardingTitle: 'ЗОЛОТОЙ VIP BOARDING PASS',
      printBtn: 'Печать',
      newTicket: 'Новый билет',
      downloadedToast: 'Золотой VIP-билет 2027 скачан как VIP_Chipta_2027.png!',
      createdToast: 'Золотой VIP-билет 2027 создан!',
    },
    pricing: {
      tiers: [
        {
          id: 'bolalar',
          name: 'Дети',
          subtitle: '7–15 лет',
          price: 50000,
          priceLabel: "50 000 so'm",
          note: 'До 6 лет — Бесплатно',
          features: ['Подарок от Qorbobo', 'IT-игры и квест', 'Сладкий стол'],
        },
        {
          id: 'kattalar',
          name: 'Взрослые',
          subtitle: '16 лет и старше',
          price: 120000,
          priceLabel: "120 000 so'm",
          note: 'Самый популярный выбор',
          features: ['Грандиозный салют', 'Праздничный стол', 'IT-викторина и призы'],
        },
        {
          id: 'oilaviy',
          name: 'Семейный VIP',
          subtitle: 'Полный пакет на 4 гостей',
          price: 250000,
          priceLabel: "250 000 so'm",
          note: 'Стол в первом ряду',
          features: ['VIP-стол на 4', 'Билет в розыгрыш 24 призов', 'Профессиональная фотосессия'],
        },
      ],
    },
    footer: {
      tagline:
        'Портал Новый Год 2027 объединяет молодых программистов, учеников и семьи в атмосфере тепла, подарков и салютов.',
      linksTitle: 'Разделы',
      contactTitle: 'Контакты',
      copyright: '© 2026–2027 Новый Год 2027',
      creator: 'Yaratuvchi: Ahliddin • Junior IT Academy 2027',
    },
    toasts: {
      musicOn: 'Музыка Jingle Bells включена!',
      musicOff: 'Праздничная музыка остановлена.',
    },
    author: {
      eyebrow: '2027 · НОВОГОДНЕЕ ПОЗДРАВЛЕНИЕ — ОБ АВТОРЕ',
      snowStop: '❄️ Остановить снег',
      snowStart: '❄️ Включить снег',
      snowStoppedToast: 'Снегопад остановлен.',
      snowStartedToast: 'Снегопад включён!',
      waveBtn: '🌊 Золотая Волна',
      waveToast: 'Золотая волна отправлена!',
      titlePrefix: 'С Новым Годом! —',
      titleHighlight: 'Yosh Ijodkor',
      meta: 'Ахлиддин · 13 лет · 7 класс · Junior IT Academy',
      bio: 'Я юный программист, увлечённый разработкой и современными технологиями. Создаю веб-сайты, Telegram-ботов и приложения, работаю над проектами “Yosh Ijodkor” и поисковой системой “Olam”. Участвовал в олимпиадах по информатике.',
      infoCards: [
        { label: 'Проекты', value: 'Yosh Ijodkor · Olam' },
        { label: 'Любимые предметы', value: 'Информатика и математика' },
        { label: 'Свободное время', value: 'Детективы, гитара, GTA 5' },
        { label: 'Спорт и музыка', value: 'Фехтование · Шохрухбек Эргашев' },
        { label: 'Вдохновение', value: 'Прогулки на природе' },
        { label: 'Семья', value: '1 старшая сестра и 3 младших брата' },
      ],
      liveProjectsTitle: 'ЖИВЫЕ ПРОЕКТЫ',
      arenaTitle: '🎮 Ahliddin Tactical Arena (CS 1.6 Web)',
      arenaDesc: '3D браузерный FPS-шутер с ботами и режимом мультиплеера.',
      arenaBtn: 'Открыть игру ↗',
      project1Title: '🌐 Yosh Ijodkor Portfolio',
      project1Desc: 'Портфолио всех моих сайтов и программных проектов.',
      project1Btn: 'Открыть сайт ↗',
      project2Title: '🤖 Yosh Ijodkor AI',
      project2Desc: 'Мой личный умный AI-помощник.',
      project2Btn: 'Попробовать AI ↗',
      project3Title: '🔍 Olam Поисковик',
      project3Desc: 'Быстрая и современная платформа для поиска информации.',
      project3Btn: 'В разработке',
      project3Toast: 'Olam — независимая поисковая система в разработке!',
      quote:
        '«Я целеустремлённый и серьёзный юный разработчик с широким воображением, уверенно идущий к своим целям.»',
      hint: 'Двигайте мышкой или нажмите в любом месте экрана.',
    },
    qorbobo: {
      buttonLabel: '🎅 Qorbobo AI',
      title: 'Qorbobo AI',
      subtitle: 'Праздничный помощник Нового Года 2027',
      greeting:
        'Хо-хо-хо! Привет, дорогой гость! Я Qorbobo AI — с радостью расскажу о празднике 2027, проектах Ахлиддина и поделюсь советами по программированию. 🎄✨',
      chips: [
        { label: 'Прогноз на 2027', prompt: 'Дай тёплый и вдохновляющий прогноз на 2027 год!' },
        { label: 'Проекты Ахлиддина', prompt: 'Какие проекты создал Ахлиддин (Yosh Ijodkor)?' },
        { label: 'Совет кодеру', prompt: 'Дай полезные советы начинающим программистам!' },
      ],
      inputPlaceholder: 'Напишите вопрос Деду Морозу...',
      sendLabel: 'Отправить',
      closeLabel: 'Закрыть',
      clearLabel: 'Очистить',
      typingText: 'Qorbobo печатает...',
      errorFallback: 'Извините, не удалось получить ответ. Попробуйте ещё раз.',
    },
    teachers: {
      eyebrow: 'JUNIOR IT ACADEMY · 2027',
      title: 'Junior IT Academy — Поздравление Наставников 2027',
      subtitle:
        'Тёплые новогодние пожелания от наставников, которые с верой и вдохновением ведут юных разработчиков к победам.',
      applauseBtn: '👏 Спасибо учителю',
      applauseToast: '— благодарность отправлена наставнику!',
      items: [
        {
          id: 'jamoliddin',
          name: 'Jamoliddin',
          role: 'Наставник по Frontend и веб-разработке',
          greeting:
            'Дорогие ученики! Пусть в 2027 году каждая ваша идея превращается в красивый интерфейс, а каждая строка кода приносит большие победы. Вдохновения, упорства и чистого кода!',
          image: '/assets/aistudio/image_a6f63ee5.png',
          initialApplause: 18,
        },
        {
          id: 'abdulaziz',
          name: 'Abdulaziz',
          role: 'Наставник по Python и Backend',
          greeting:
            'Юные разработчики! Пусть 2027 год станет временем смелых алгоритмов, сильных проектов и стабильных решений. Никогда не останавливайтесь в поиске новых знаний!',
          image: '/assets/aistudio/image_ca17b571.png',
          initialApplause: 15,
        },
        {
          id: 'yulduz',
          name: 'Yulduz',
          role: 'Наставник по IT и дизайну',
          greeting:
            'Поздравляю всех с наступающим Новым 2027 Годом! Пусть ваше воображение будет безграничным, вкус безупречным, а творческий путь — ярким и светлым!',
          image: '/assets/aistudio/image_5127a836.png',
          initialApplause: 21,
        },
      ],
    },
  },
  en: {
    pageTitle: 'NEW YEAR 2027 • HOLIDAY PORTAL',
    brandName: 'NEW YEAR',
    nav: {
      home: 'Home',
      events: 'Venues',
      archa: 'Tree',
      wishes: 'Wishes',
      author: 'Author',
      musicOn: 'Music: On',
      musicOff: 'Music',
      musicTitle: 'Play Jingle Bells melody',
    },
    hero: {
      eyebrow: 'DEC 31, 2026 • JAN 1, 2027',
      title: 'Happy New Year 2027!',
      subtitle:
        'The brightest winter holiday portal for developers, students, and families — live countdown, a magical tree, and unforgettable events.',
      celebrated: 'Happy New Year 2027!',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      ctaTicket: 'GET TICKET (PNG)',
    },
    showcase: {
      eyebrow: '2027 HOLIDAY VENUES',
      title: '2027 Holiday Venues & Nights',
      subtitle:
        'Four of the warmest moments of winter — explore each one closely and pick your favorite.',
      cards: [
        {
          tag: '01 / 04',
          title: 'Samarkand Registan Winter Night',
          desc: 'Welcome New Year 2027 on Registan Square with dazzling lights, live music, and a grand midnight fireworks show.',
          meta: 'Dec 31 · 20:00 · Free entry',
        },
        {
          tag: '02 / 04',
          title: 'Qorbobo’s Magical Workshop',
          desc: 'A creative workshop where holiday boxes, greeting cards, and 24 special gifts are crafted entirely by hand.',
          meta: 'Dec 1–31 · 24 gifts',
        },
        {
          tag: '03 / 04',
          title: 'Zomin’s Snowy Pine Forests',
          desc: 'A five-day adventure among snowy pine forests: guided walks, hot tea, and the most beautiful winter scenery.',
          meta: 'Winter journey · 5 days',
        },
        {
          tag: '04 / 04',
          title: 'Junior IT Academy — Night 2027',
          desc: 'The grand holiday night for young developers: an IT quiz, a live projects showcase, and special awards.',
          meta: 'Year 2027 · IT Holiday',
        },
      ],
    },
    wishes: {
      title: 'New Year Wishes Wall',
      subtitle: 'Leave a warm wish for 2027 — saved right here in your browser.',
      namePlaceholder: 'Your name',
      wishPlaceholder: 'Write your New Year 2027 wish...',
      submit: 'POST WISH',
      errorToast: 'Please enter your name and a wish (4+ characters).',
      successToast: 'Your wish has been posted to the wall!',
      emptyState: 'No wishes yet. Be the first to share one!',
      likesLabel: 'Like',
      deleteLabel: 'Delete',
      seedWishes: [
        {
          id: 'w1',
          name: 'Ahliddin',
          text: 'Wishing every developer and Junior IT Academy student bold achievements and exciting projects in 2027!',
          likes: 12,
          createdAt: 'Dec 29, 2026',
        },
        {
          id: 'w2',
          name: 'Dilnoza',
          text: 'May 2027 bring peace, laughter, warmth, and bright moments to every home!',
          likes: 9,
          createdAt: 'Dec 29, 2026',
        },
        {
          id: 'w3',
          name: 'Azizbek',
          text: 'May your code run bug-free and all your dreams come true in 2027!',
          likes: 15,
          createdAt: 'Dec 29, 2026',
        },
      ],
    },
    ticketModal: {
      title: 'VIP E-Ticket Generator',
      subtitle: 'Generate and download your golden VIP 2027 pass',
      chooseTier: 'Choose ticket type',
      quantity: 'Quantity',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Alex Karimov',
      contactLabel: 'Phone or Telegram',
      contactPlaceholder: '+998 90 123 45 67 or @username',
      errorName: 'Please enter your full name.',
      errorContact: 'Please enter your phone, email, or Telegram.',
      submit: 'GENERATE VIP TICKET',
      vipBadge: 'GOLDEN VIP PASS • 2027',
      ticketIdLabel: 'Ticket ID',
      guestLabel: 'Guest',
      tierLabel: 'Tier',
      qtyLabel: 'Qty',
      totalLabel: 'Total',
      dateLabel: 'Dec 31, 2026 • 20:00',
      venueValue: 'Samarkand / Tashkent',
      downloadPng: '📥 Download Ticket (PNG)',
      downloadDirectPng: '📥 Download Ticket (PNG)',
      sealTitle: 'Ahliddin — Yosh Ijodkor',
      sealSubtitle: 'Junior IT Academy • 2027',
      boardingTitle: 'GOLDEN VIP BOARDING PASS',
      printBtn: 'Print',
      newTicket: 'New ticket',
      downloadedToast: 'Golden VIP 2027 ticket downloaded as VIP_Chipta_2027.png!',
      createdToast: 'Golden VIP 2027 ticket generated!',
    },
    pricing: {
      tiers: [
        {
          id: 'bolalar',
          name: 'Kids',
          subtitle: 'Ages 7–15',
          price: 50000,
          priceLabel: "50 000 so'm",
          note: 'Under 6 — Free',
          features: ['Santa gift box', 'IT games & quest', 'Sweet feast table'],
        },
        {
          id: 'kattalar',
          name: 'Adults',
          subtitle: 'Ages 16+',
          price: 120000,
          priceLabel: "120 000 so'm",
          note: 'Most popular choice',
          features: ['Grand fireworks show', 'Holiday feast table', 'IT quiz & prizes'],
        },
        {
          id: 'oilaviy',
          name: 'Family VIP',
          subtitle: '4-guest full pass',
          price: 250000,
          priceLabel: "250 000 so'm",
          note: 'Front row table',
          features: ['VIP table for 4', '24-prize raffle entry', 'Pro photo session'],
        },
      ],
    },
    footer: {
      tagline:
        'New Year 2027 brings together young developers, students, and families with warmth, gifts, and fireworks.',
      linksTitle: 'Sections',
      contactTitle: 'Contact',
      copyright: '© 2026–2027 New Year 2027',
      creator: 'Yaratuvchi: Ahliddin • Junior IT Academy 2027',
    },
    toasts: {
      musicOn: 'Jingle Bells music is now playing!',
      musicOff: 'Holiday music stopped.',
    },
    author: {
      eyebrow: '2027 · NEW YEAR GREETING — ABOUT THE AUTHOR',
      snowStop: '❄️ Stop Snow',
      snowStart: '❄️ Start Snow',
      snowStoppedToast: 'Snowfall paused.',
      snowStartedToast: 'Snowfall enabled!',
      waveBtn: '🌊 Send Golden Wave',
      waveToast: 'Golden wave sent!',
      titlePrefix: 'Happy New Year! —',
      titleHighlight: 'Yosh Ijodkor',
      meta: 'Ahliddin · Age 13 · Grade 7 · Junior IT Academy',
      bio: 'I am a young developer passionate about coding and modern technology. I build websites, Telegram bots, and apps while working on my “Yosh Ijodkor” portfolio and the “Olam” search engine. I have also competed in informatics olympiads.',
      infoCards: [
        { label: 'Projects', value: 'Yosh Ijodkor · Olam' },
        { label: 'Favorite Subjects', value: 'Computer Science & Math' },
        { label: 'Free Time', value: 'Detective books, guitar, GTA 5' },
        { label: 'Sports & Music', value: 'Fencing · Shoxruxbek Ergashev' },
        { label: 'Inspiration', value: 'Quiet walks in nature' },
        { label: 'Family', value: '1 older sister & 3 younger brothers' },
      ],
      liveProjectsTitle: 'LIVE PROJECTS',
      arenaTitle: '🎮 Ahliddin Tactical Arena (CS 1.6 Web)',
      arenaDesc: '3D browser FPS shooter featuring bots and multiplayer mode.',
      arenaBtn: 'Open Game ↗',
      project1Title: '🌐 Yosh Ijodkor Portfolio',
      project1Desc: 'Portfolio showcasing all my websites and coding projects.',
      project1Btn: 'Open Site ↗',
      project2Title: '🤖 Yosh Ijodkor AI',
      project2Desc: 'My personal smart AI assistant app.',
      project2Btn: 'Try AI ↗',
      project3Title: '🔍 Olam Search Engine',
      project3Desc: 'Fast and modern information discovery platform.',
      project3Btn: 'In Progress',
      project3Toast: 'Olam — independent search engine is currently in development!',
      quote:
        '“I am a determined, thoughtful young developer with a big imagination, steadily pursuing every goal I set.”',
      hint: 'Move your cursor or click anywhere on the section.',
    },
    qorbobo: {
      buttonLabel: '🎅 Qorbobo AI',
      title: 'Qorbobo AI',
      subtitle: 'New Year 2027 Holiday Assistant',
      greeting:
        'Ho-ho-ho! Welcome, dear guest! I am Qorbobo AI — ask me anything about the 2027 celebration, Ahliddin’s projects, or coding tips. 🎄✨',
      chips: [
        { label: '2027 Forecast', prompt: 'Give me a warm and inspiring forecast for 2027!' },
        { label: 'Ahliddin’s Projects', prompt: 'Tell me about Ahliddin (Yosh Ijodkor) and his projects!' },
        { label: 'Coding Advice', prompt: 'Share 3 practical coding tips for young developers!' },
      ],
      inputPlaceholder: 'Ask Qorbobo AI anything...',
      sendLabel: 'Send',
      closeLabel: 'Close',
      clearLabel: 'Clear',
      typingText: 'Qorbobo is typing...',
      errorFallback: 'Sorry, I could not get a reply right now. Please try again.',
    },
    teachers: {
      eyebrow: 'JUNIOR IT ACADEMY · 2027',
      title: 'Junior IT Academy — Teachers’ New Year 2027 Tribute',
      subtitle:
        'Warm New Year wishes from the mentors guiding young developers with knowledge, patience, and inspiration.',
      applauseBtn: '👏 Thank Mentor',
      applauseToast: 'received your heartfelt applause!',
      items: [
        {
          id: 'jamoliddin',
          name: 'Jamoliddin',
          role: 'Frontend & Web Development Mentor',
          greeting:
            'Dear students! May every idea you imagine in 2027 become a thoughtful interface, and every line of code lead to remarkable achievements. Wishing you creativity, focus, and clean code!',
          image: '/assets/aistudio/image_a6f63ee5.png',
          initialApplause: 18,
        },
        {
          id: 'abdulaziz',
          name: 'Abdulaziz',
          role: 'Python & Backend Mentor',
          greeting:
            'Dear young developers! May 2027 be your year of mastering smart algorithms, building resilient projects, and solving bold challenges. Stay curious and keep shipping!',
          image: '/assets/aistudio/image_ca17b571.png',
          initialApplause: 15,
        },
        {
          id: 'yulduz',
          name: 'Yulduz',
          role: 'IT & Design Mentor',
          greeting:
            'Happy New Year 2027 to every student! May your imagination stay bold, your eye for design grow sharper, and your creative journey shine bright all year long!',
          image: '/assets/aistudio/image_5127a836.png',
          initialApplause: 21,
        },
      ],
    },
  },
};
