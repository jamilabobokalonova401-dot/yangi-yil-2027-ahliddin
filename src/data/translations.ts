export type Lang = 'uz' | 'ru' | 'en';

export interface Translations {
  pageTitle: string;
  brandName: string;
  nav: {
    home: string;
    about: string;
    schedule: string;
    tickets: string;
    reviews: string;
    musicOn: string;
    musicOff: string;
    fireworks: string;
    musicTitle: string;
    quizBtn: string;
    quizTitle: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    celebrated: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    buyTicket: string;
    details: string;
    fireworksBtnLabel: string;
  };
  about: {
    title: string;
    description: string;
    button: string;
    slides: { caption: string; alt: string }[];
    info: {
      locationValue: string;
      locationLabel: string;
      dateValue: string;
      dateLabel: string;
      guestsValue: string;
      guestsLabel: string;
      giftsValue: string;
      giftsLabel: string;
    };
  };
  schedule: {
    title: string;
    viewAll: string;
    daysTitle: string;
    daysHint: string;
    days: {
      id: string;
      label: string;
      shortDate: string;
      subtitle: string;
      items: {
        id: string;
        title: string;
        description: string;
        time: string;
        location: string;
      }[];
    }[];
  };
  register: {
    title: string;
    subtitle: string;
    namePlaceholder: string;
    contactPlaceholder: string;
    submit: string;
    errorToast: string;
    successToast: string;
  };
  pricing: {
    title: string;
    quote: string;
    bookNow: string;
    tiers: {
      id: string;
      name: string;
      subtitle: string;
      priceLabel: string;
      note: string;
      features: string[];
    }[];
  };
  testimonials: {
    title: string;
    items: {
      id: string;
      name: string;
      role: string;
      quote: string;
    }[];
    galleryTitles: string[];
  };
  wishes: {
    title: string;
    subtitle: string;
    bonusBtn: string;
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
  bonusModal: {
    title: string;
    subtitle: string;
    chestTab: string;
    quizTab: string;
    chestPrompt: string;
    chestLabel: string;
    chestWonTitle: string;
    chestCodeLabel: string;
    chestAgain: string;
    prizes: { title: string; desc: string; code: string }[];
    quizProgress: string;
    quizScore: string;
    quizDoneTitle: string;
    quizDoneSub: string;
    quizRestart: string;
    quizNext: string;
    quizCorrect: string;
    quizWrong: string;
    questions: {
      q: string;
      options: string[];
      correct: number;
    }[];
  };
  infoModal: {
    aboutTitle: string;
    aboutSub: string;
    aboutDesc: string;
    fullScheduleTitle: string;
    fullScheduleSub: string;
    close: string;
    buyTicket: string;
  };
  footer: {
    addressTitle: string;
    addressText: string;
    aboutTitle: string;
    aboutText: string;
    contactTitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    errorToast: string;
    successToast: string;
    copyright: string;
    creator: string;
  };
  toasts: {
    musicOn: string;
    musicOff: string;
    fireworks: string;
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
      home: 'Bosh sahifa',
      about: 'Tadbir haqida',
      schedule: 'Jadval',
      tickets: 'Chiptalar',
      reviews: 'Fikrlar',
      musicOn: 'Musiqa: On',
      musicOff: 'Musiqa',
      fireworks: 'Salyut',
      musicTitle: 'Jingle Bells bayram musiqasi',
      quizBtn: '🎁 Sandiq',
      quizTitle: '🎁 2027 Sehrli Sandiq & IT Viktorina',
    },
    hero: {
      eyebrow: '31-DEKABR 2026 • 1-YANVAR 2027',
      title: 'Yangi Yil Kechasi',
      celebrated: 'Yangi Yil 2027 Muborak!',
      days: 'Kun',
      hours: 'Soat',
      minutes: 'Daqiqa',
      seconds: 'Soniya',
      buyTicket: 'CHIPTA OLISH',
      details: 'BATAFSIL',
      fireworksBtnLabel: 'Salyut shousini ishga tushirish',
    },
    about: {
      title: 'Tadbir Haqida',
      description:
        'Yangi Yil 2027 — Samarqand va Toshkentdagi dasturchilar, talabalar hamda oilalar uchun mo‘ljallangan yirik bayram kechasi. Sizni unutilmas IT viktorina, jonli musiqa, mazali dasturxon va yarim tungi salyut shousi kutmoqda.',
      button: 'BATAFSIL',
      slides: [
        {
          caption: 'Maxsus tayyorlangan Yangi Yil sovg‘alari',
          alt: 'Bayram sovg‘alarini bezash va tayyorlash',
        },
        {
          caption: 'Shinam va iliq bayram dasturxoni',
          alt: 'Issiq choy va shirinliklar bilan bayram dasturxoni',
        },
        {
          caption: 'Yarim tungi katta salyut shousi',
          alt: 'Yangi yil kechasi oltin va qizil salyutlar',
        },
      ],
      info: {
        locationValue: 'Samarqand / Toshkent',
        locationLabel: 'Manzil',
        dateValue: '31-Dekabr, 20:00',
        dateLabel: 'Sana va vaqt',
        guestsValue: '100+ Dasturchilar',
        guestsLabel: 'Mehmonlar',
        giftsValue: '24 ta Maxsus Yutuq',
        giftsLabel: 'Sovg‘alar',
      },
    },
    schedule: {
      title: 'Tadbir Jadvali',
      viewAll: 'BARCHASI',
      daysTitle: 'Tadbir kunlari',
      daysHint: 'Dasturni ko‘rish uchun sanani tanlang.',
      days: [
        {
          id: 'dec-29',
          label: '29-Dekabr',
          shortDate: '29-Dek, 2026',
          subtitle: 'Ochilish va ijodiy ustaxonalar kuni',
          items: [
            {
              id: '29-1',
              title: 'Sovg‘a Bezash Ustaxonasi',
              description:
                'Dasturchilar va bolalar uchun qo‘l mehnati bilan bayram qutilari va tabriknomalar tayyorlash mashg‘uloti.',
              time: '15:00 – 17:00',
              location: 'Samarqand, IT Park zali',
            },
            {
              id: '29-2',
              title: 'Iliq Choy & Tanishuv Kechasi',
              description:
                'Yangi yil shirinliklari, dolchinli issiq choy va Junior IT Academy jamoasi bilan samimiy suhbatlar.',
              time: '17:30 – 19:30',
              location: 'Samarqand, Qishki terassa',
            },
            {
              id: '29-3',
              title: 'Qishki Fotosessiya & Chiroqlar',
              description:
                'Bengal chiroqlari va bayram bezaklari fonida oilaviy hamda do‘stlar bilan esdalik suratlarga tushish.',
              time: '20:00 – 21:30',
              location: 'Toshkent / Samarqand filiali',
            },
          ],
        },
        {
          id: 'dec-30',
          label: '30-Dekabr',
          shortDate: '30-Dek, 2026',
          subtitle: 'IT o‘yinlar, viktorina va sovrinlar',
          items: [
            {
              id: '30-1',
              title: 'Kod-Kvest & Jamoaviy O‘yin',
              description:
                'Yosh dasturchilar va qatnashchilar uchun qiziqarli mantiqiy topshiriqlar hamda tezkor jamoaviy bellashuv.',
              time: '14:00 – 16:30',
              location: 'Samarqand, Katta auditoriya',
            },
            {
              id: '30-2',
              title: 'Bayram Dasturxoni Tayyorgarligi',
              description:
                'Oila a’zolari uchun shirinliklar bezash tanlovi, jonli akustik musiqa va iliq muhit.',
              time: '17:00 – 19:00',
              location: 'Toshkent, Bayram foyesi',
            },
            {
              id: '30-3',
              title: 'Sovg‘a Almashish — Maxfiy Qorbobo',
              description:
                'Ro‘yxatdan o‘tgan 100+ ishtirokchi o‘rtasida kutilmagan bayram sovg‘alarini topshirish marosimi.',
              time: '19:30 – 21:00',
              location: 'Samarqand, Asosiy sahna',
            },
          ],
        },
        {
          id: 'dec-31',
          label: '31-Dekabr',
          shortDate: '31-Dek, 2026',
          subtitle: 'Asosiy Yangi Yil 2027 tantanasi',
          items: [
            {
              id: '31-1',
              title: 'Bayram Dasturxoni',
              description:
                'Barcha mehmonlar uchun milliy va qishki shirinliklar, issiq ichimliklar hamda quvnoq musiqa oqshomi.',
              time: '20:00 – 21:30',
              location: 'Samarqand / Toshkent zali',
            },
            {
              id: '31-2',
              title: 'Qorbobo & Salyut Shou',
              description:
                'Qorbobo va Qorqiz tabriklari, yarim tungi orzular sanog‘i va osmonni yorituvchi katta salyut shousi.',
              time: '21:30 – 00:30',
              location: 'Markaziy bayram maydoni',
            },
            {
              id: '31-3',
              title: 'IT Viktorina & Sovg‘alar',
              description:
                '24 ta maxsus yutuq o‘ynaladigan interaktiv IT viktorina, diplomlar va g‘oliblar taqdirlanishi.',
              time: '22:00 – 23:30',
              location: 'Junior IT Academy sahnasi',
            },
          ],
        },
      ],
    },
    register: {
      title: 'Hoziroq Ro‘yxatdan O‘ting',
      subtitle: 'Yangi Yil 2027 bayramiga qo‘shilishga tayyormisiz?',
      namePlaceholder: 'Ismingiz',
      contactPlaceholder: 'Email yoki Telegram',
      submit: 'YUBORISH',
      errorToast: 'Iltimos, ismingiz va email yoki Telegram manzilingizni kiriting.',
      successToast: 'Tabriklaymiz! Siz ro‘yxatdan muvaffaqiyatli o‘tdingiz.',
    },
    pricing: {
      title: 'Bayram Chiptalari',
      quote:
        'Har bir chipta bayram dasturxoni, sovg‘alar o‘yini va yarim tungi salyut shousini o‘z ichiga oladi. O‘zingizga mos tarifni tanlang.',
      bookNow: 'BAND QILISH',
      tiers: [
        {
          id: 'bolalar',
          name: 'Bolalar',
          subtitle: '7–15 yosh uchun',
          priceLabel: "50 000 so'm",
          note: '6 yoshgacha — Bepul',
          features: ['Qorbobo sovg‘asi', 'IT o‘yinlar va kvest', 'Shirinliklar dasturxoni'],
        },
        {
          id: 'kattalar',
          name: 'Kattalar',
          subtitle: '16 yoshdan yuqori',
          priceLabel: "120 000 so'm",
          note: 'Eng ommabop tanlov',
          features: ['Katta salyut shousi', 'Bayram dasturxoni', 'IT viktorina & yutuqlar'],
        },
        {
          id: 'oilaviy',
          name: 'Oilaviy VIP',
          subtitle: '4 kishilik to‘liq paket',
          priceLabel: "250 000 so'm",
          note: 'Oldingi qator stoli',
          features: ['4 kishilik VIP joy', '24 yutuq lotereya chiptasi', 'Professional fotosessiya'],
        },
      ],
    },
    testimonials: {
      title: 'Mehmonlar Fikri',
      items: [
        {
          id: 't1',
          name: 'Madina Karimova',
          role: 'Ona va frontend dasturchi · Samarqand',
          quote:
            'Bolalar va kattalar uchun eng chiroyli Yangi Yil tadbirini tashkil qilganingiz uchun rahmat! IT viktorina va Qorbobo sovg‘alari hammamizga unutilmas quvonch berdi.',
        },
        {
          id: 't2',
          name: 'Javohir Rustamov',
          role: 'Junior IT Academy bitiruvchisi · Toshkent',
          quote:
            'Salyut shousi va jonli musiqa ostida 100 dan ortiq dasturchilar bilan birga yangi yilni kutib olish juda ajoyib o‘tdi. Har yili albatta qatnashaman.',
        },
        {
          id: 't3',
          name: 'Nilufar Xoliqova',
          role: 'UI/UX dizayner · Samarqand',
          quote:
            'Sovg‘a bezash ustaxonasi va issiq choy dasturxoni muhiti menga juda yoqdi. Hammasi yuqori did bilan, mehr va tartibda tayyorlangan ekan.',
        },
        {
          id: 't4',
          name: 'Sardorbek Alimov',
          role: 'Python o‘qituvchisi · Buxoro',
          quote:
            'Oila a’zolarim bilan VIP chiptani oldik — joylarimiz sahnaga yaqin, salyutlar esa shundoqqina ko‘rinib turdi. Tashkilotchilarga katta rahmat!',
        },
      ],
      galleryTitles: [
        'Qo‘lda bezalgan sovg‘alar',
        'Yarim tungi salyut shousi',
        'Qishki quvonch lahzalari',
        'Bayram dasturxoni',
      ],
    },
    wishes: {
      title: 'Yangi Yil Tilaklar Devori',
      subtitle: '2027-yil uchun eng samimiy tilaklaringizni qoldiring — ular shu yerda saqlanadi.',
      bonusBtn: 'Sovg‘a Sandig‘i / Viktorina',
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
    bonusModal: {
      title: 'Sovg‘a Sandig‘i & IT Viktorina',
      subtitle: 'Omadingizni sinab ko‘ring va bilimingizni tekshiring',
      chestTab: 'Sovg‘a Sandig‘i',
      quizTab: 'IT Viktorina',
      chestPrompt: 'Uchta sehrli bayram sandig‘idan birini tanlang!',
      chestLabel: 'Sandiq',
      chestWonTitle: 'Tabriklaymiz, siz yutdingiz!',
      chestCodeLabel: 'Promokod:',
      chestAgain: 'Qaytadan sinash',
      prizes: [
        {
          title: '50% VIP Chegirma!',
          desc: 'Oilaviy VIP chipta uchun maxsus bayram chegirmasi.',
          code: 'YY27-VIP50',
        },
        {
          title: 'Qorbobo Maxsus Sovg‘asi',
          desc: 'Tadbirda esdalik sovg‘alar to‘plami va stikerlar.',
          code: 'YY27-GIFT',
        },
        {
          title: 'Issiq Shokolad & Old Qator',
          desc: 'Salyut shousini eng old qatordan tomosha qilish huquqi.',
          code: 'YY27-GOLD',
        },
      ],
      quizProgress: 'Savol',
      quizScore: 'Natija',
      quizDoneTitle: 'Viktorina yakunlandi!',
      quizDoneSub: 'Siz Yangi Yil va IT bo‘yicha a’lo natija ko‘rsatdingiz. Promokod: QUIZ2027',
      quizRestart: 'Qaytadan boshlash',
      quizNext: 'Keyingi savol',
      quizCorrect: 'To‘g‘ri javob!',
      quizWrong: 'Afsus, noto‘g‘ri.',
      questions: [
        {
          q: 'HTML qisqartmasi nimani anglatadi?',
          options: [
            'HyperText Markup Language',
            'High Tech Machine Logic',
            'Home Tool Multi Language',
          ],
          correct: 0,
        },
        {
          q: 'Yangi Yil 2027 kechasidagi asosiy salyut soat nechada boshlanadi?',
          options: ['18:00 da', '23:59 / 00:00 da', '08:00 da'],
          correct: 1,
        },
        {
          q: 'JavaScript’da ma’lumotni brauzer xotirasida doimiy saqlash uchun nima ishlatiladi?',
          options: ['localStorage', 'console.log', 'Math.random'],
          correct: 0,
        },
        {
          q: 'Qaysi CSS xususiyati elementlarni yonma-yon (moslashuvchan) joylashtiradi?',
          options: ['display: flex', 'font-weight', 'opacity'],
          correct: 0,
        },
        {
          q: 'Junior IT Academy’da Yangi Yil 2027 bayrami nechta kun davom etadi?',
          options: ['1 kun', '3 kun (29–31 dekabr)', '10 kun'],
          correct: 1,
        },
      ],
    },
    infoModal: {
      aboutTitle: 'Yangi Yil 2027 Haqida Batafsil',
      aboutSub: 'Junior IT Academy bayram kechasi',
      aboutDesc:
        'Yangi Yil 2027 — bu dasturchilar, o‘quvchilar va oila a’zolarini birlashtiruvchi eng yorqin qishki bayram portali. Uch kun davomida sizni sovg‘a bezash ustaxonalari, qiziqarli IT viktorinalar, jonli musiqa, mazali bayram dasturxoni va yarim tungi ulkan salyut shousi kutmoqda.',
      fullScheduleTitle: 'To‘liq 3 Kunlik Tadbir Jadvali',
      fullScheduleSub: '29, 30 va 31-Dekabr 2026 dasturi',
      close: 'Yopish',
      buyTicket: 'CHIPTA OLISH',
    },
    footer: {
      addressTitle: 'Manzil',
      addressText: 'Samarqand sh., Amir Temur ko‘chasi 14 (Toshkent filiali mavjud)',
      aboutTitle: 'Tadbir haqida',
      aboutText:
        'Yangi Yil 2027 bayram portali — yosh dasturchilar, o‘quvchilar va oila a’zolarini iliq kayfiyat, sovg‘alar va salyutlar bilan birlashtiradi.',
      contactTitle: 'Biz bilan bog‘laning',
      namePlaceholder: 'Ismingiz',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Xabaringiz',
      submit: 'YUBORISH',
      errorToast: 'Iltimos, ism, to‘g‘ri email va xabaringizni to‘liq kiriting.',
      successToast: 'Xabaringiz yuborildi! Tez orada siz bilan bog‘lanamiz.',
      copyright: '© 2026–2027 Yangi Yil 2027',
      creator: 'Yaratuvchi: Ahliddin • Junior IT Academy 2027',
    },
    toasts: {
      musicOn: 'Bayram musiqasi (Jingle Bells) yoqildi!',
      musicOff: 'Bayram musiqasi to‘xtatildi.',
      fireworks: 'Bayram salyuti otildi! Yangi Yil 2027 muborak!',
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
      about: 'О событии',
      schedule: 'Программа',
      tickets: 'Билеты',
      reviews: 'Отзывы',
      musicOn: 'Музыка: Вкл',
      musicOff: 'Музыка',
      fireworks: 'Салют',
      musicTitle: 'Новогодняя мелодия Jingle Bells',
      quizBtn: '🎁 Сундук',
      quizTitle: '🎁 Волшебный сундук 2027 и IT-Викторина',
    },
    hero: {
      eyebrow: '31 ДЕКАБРЯ 2026 • 1 ЯНВАРЯ 2027',
      title: 'Новогодняя Ночь',
      celebrated: 'С Новым 2027 Годом!',
      days: 'Дней',
      hours: 'Часов',
      minutes: 'Минут',
      seconds: 'Секунд',
      buyTicket: 'КУПИТЬ БИЛЕТ',
      details: 'ПОДРОБНЕЕ',
      fireworksBtnLabel: 'Запустить праздничный салют',
    },
    about: {
      title: 'О Событии',
      description:
        'Новый Год 2027 — большой праздник для разработчиков, учеников и семей в Самарканде и Ташкенте. Вас ждут IT-викторина, живая музыка, уютное угощение и грандиозный полуночный салют.',
      button: 'ПОДРОБНЕЕ',
      slides: [
        {
          caption: 'Специальные новогодние подарки',
          alt: 'Упаковка праздничных подарков',
        },
        {
          caption: 'Уютный праздничный стол и тёплый чай',
          alt: 'Праздничный стол с печеньем и чаем',
        },
        {
          caption: 'Большой полуночный салют',
          alt: 'Золотой и красный новогодний салют',
        },
      ],
      info: {
        locationValue: 'Самарканд / Ташкент',
        locationLabel: 'Локация',
        dateValue: '31 Декабря, 20:00',
        dateLabel: 'Дата и время',
        guestsValue: '100+ Разработчиков',
        guestsLabel: 'Гости',
        giftsValue: '24 Особых Приза',
        giftsLabel: 'Подарки',
      },
    },
    schedule: {
      title: 'Программа События',
      viewAll: 'ВСЕ ДНИ',
      daysTitle: 'Дни праздника',
      daysHint: 'Выберите дату, чтобы увидеть программу.',
      days: [
        {
          id: 'dec-29',
          label: '29 Декабря',
          shortDate: '29 Дек, 2026',
          subtitle: 'Открытие и творческие мастер-классы',
          items: [
            {
              id: '29-1',
              title: 'Мастер-класс по упаковке подарков',
              description:
                'Создание праздничных коробок и открыток своими руками для детей и IT-сообщества.',
              time: '15:00 – 17:00',
              location: 'Самарканд, зал IT Park',
            },
            {
              id: '29-2',
              title: 'Тёплый чай и вечер знакомств',
              description:
                'Имбирное печенье, пряный чай и дружеское общение с командой Junior IT Academy.',
              time: '17:30 – 19:30',
              location: 'Самарканд, Зимняя терраса',
            },
            {
              id: '29-3',
              title: 'Зимняя фотосессия и огоньки',
              description:
                'Памятные семейные снимки с бенгальскими огнями среди праздничного декора.',
              time: '20:00 – 21:30',
              location: 'Ташкент / Самарканд',
            },
          ],
        },
        {
          id: 'dec-30',
          label: '30 Декабря',
          shortDate: '30 Дек, 2026',
          subtitle: 'IT-игры, квесты и подарки',
          items: [
            {
              id: '30-1',
              title: 'Код-Квест и командные игры',
              description:
                'Логические задачи и весёлые командные состязания для юных программистов.',
              time: '14:00 – 16:30',
              location: 'Самарканд, Большой зал',
            },
            {
              id: '30-2',
              title: 'Украшение праздничного стола',
              description:
                'Семейный конкурс по декору сладостей, живая акустика и тёплая атмосфера.',
              time: '17:00 – 19:00',
              location: 'Ташкент, Праздничное фойе',
            },
            {
              id: '30-3',
              title: 'Обмен подарками — Тайный Санта',
              description:
                'Вручение неожиданных подарков среди 100+ зарегистрированных участников.',
              time: '19:30 – 21:00',
              location: 'Самарканд, Главная сцена',
            },
          ],
        },
        {
          id: 'dec-31',
          label: '31 Декабря',
          shortDate: '31 Дек, 2026',
          subtitle: 'Главное торжество Нового Года 2027',
          items: [
            {
              id: '31-1',
              title: 'Праздничный стол',
              description:
                'Угощения, зимние сладости, горячие напитки и праздничная музыка для всех гостей.',
              time: '20:00 – 21:30',
              location: 'Самарканд / Ташкент',
            },
            {
              id: '31-2',
              title: 'Дед Мороз и Салют-шоу',
              description:
                'Поздравления от Деда Мороза, обратный отсчёт желаний и большой полуночный салют.',
              time: '21:30 – 00:30',
              location: 'Центральная площадь',
            },
            {
              id: '31-3',
              title: 'IT-Викторина и Призы',
              description:
                'Интерактивная IT-викторина с 24 особыми подарками, дипломами и награждением.',
              time: '22:00 – 23:30',
              location: 'Сцена Junior IT Academy',
            },
          ],
        },
      ],
    },
    register: {
      title: 'Зарегистрируйтесь Сейчас',
      subtitle: 'Готовы присоединиться к празднику Новый Год 2027?',
      namePlaceholder: 'Ваше имя',
      contactPlaceholder: 'Email или Telegram',
      submit: 'ОТПРАВИТЬ',
      errorToast: 'Пожалуйста, введите имя и email или Telegram.',
      successToast: 'Поздравляем! Вы успешно зарегистрированы.',
    },
    pricing: {
      title: 'Билеты на Праздник',
      quote:
        'Каждый билет включает угощение, розыгрыш подарков и полуночный салют. Выберите подходящий тариф.',
      bookNow: 'ЗАБРОНИРОВАТЬ',
      tiers: [
        {
          id: 'bolalar',
          name: 'Детский',
          subtitle: 'Для детей 7–15 лет',
          priceLabel: "50 000 so'm",
          note: 'До 6 лет — Бесплатно',
          features: ['Подарок от Деда Мороза', 'IT-игры и квест', 'Сладкий стол'],
        },
        {
          id: 'kattalar',
          name: 'Взрослый',
          subtitle: 'От 16 лет и старше',
          priceLabel: "120 000 so'm",
          note: 'Самый популярный',
          features: ['Большое салют-шоу', 'Праздничный стол', 'IT-викторина и призы'],
        },
        {
          id: 'oilaviy',
          name: 'Семейный VIP',
          subtitle: 'Пакет на 4 человек',
          priceLabel: "250 000 so'm",
          note: 'Столик в первом ряду',
          features: ['VIP-места на 4 гостей', 'Билет на 24 приза', 'Профессиональное фото'],
        },
      ],
    },
    testimonials: {
      title: 'Отзывы Гостей',
      items: [
        {
          id: 't1',
          name: 'Мадина Каримова',
          role: 'Мама и frontend-разработчик · Самарканд',
          quote:
            'Спасибо за прекрасный праздник для детей и взрослых! IT-викторина и подарки подарили всем незабываемые эмоции.',
        },
        {
          id: 't2',
          name: 'Джавохир Рустамов',
          role: 'Выпускник Junior IT Academy · Ташкент',
          quote:
            'Встречать Новый Год под салют и музыку в компании 100+ разработчиков было потрясающе! Обязательно приду снова.',
        },
        {
          id: 't3',
          name: 'Нилуфар Холикова',
          role: 'UI/UX дизайнер · Самарканд',
          quote:
            'Очень понравился мастер-класс по упаковке подарков и тёплый чай. Всё организовано с любовью и вкусом.',
        },
        {
          id: 't4',
          name: 'Сардорбек Алимов',
          role: 'Преподаватель Python · Бухара',
          quote:
            'Взяли семейный VIP-билет — места у сцены, салют прямо перед глазами. Огромное спасибо организаторам!',
        },
      ],
      galleryTitles: [
        'Подарки ручной работы',
        'Полуночный салют',
        'Зимние улыбки',
        'Праздничный стол',
      ],
    },
    wishes: {
      title: 'Стена Новогодних Пожеланий',
      subtitle: 'Оставьте тёплые пожелания на 2027 год — они сохраняются прямо на странице.',
      bonusBtn: 'Сундук Подарков / Викторина',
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
    bonusModal: {
      title: 'Сундук Подарков и IT-Викторина',
      subtitle: 'Испытайте удачу и проверьте свои IT-знания',
      chestTab: 'Сундук Подарков',
      quizTab: 'IT-Викторина',
      chestPrompt: 'Выберите один из трёх праздничных сундуков!',
      chestLabel: 'Сундук',
      chestWonTitle: 'Поздравляем, ваш приз!',
      chestCodeLabel: 'Промокод:',
      chestAgain: 'Попробовать снова',
      prizes: [
        {
          title: 'Скидка 50% на VIP!',
          desc: 'Специальная праздничная скидка на Семейный VIP-билет.',
          code: 'YY27-VIP50',
        },
        {
          title: 'Особый подарок Деда Мороза',
          desc: 'Набор сувениров и стикеров прямо на празднике.',
          code: 'YY27-GIFT',
        },
        {
          title: 'Горячий шоколад и 1-й ряд',
          desc: 'Просмотр салют-шоу с лучших мест первого ряда.',
          code: 'YY27-GOLD',
        },
      ],
      quizProgress: 'Вопрос',
      quizScore: 'Счёт',
      quizDoneTitle: 'Викторина завершена!',
      quizDoneSub: 'Отличный результат! Ваш призовой промокод: QUIZ2027',
      quizRestart: 'Начать заново',
      quizNext: 'Следующий вопрос',
      quizCorrect: 'Верно!',
      quizWrong: 'К сожалению, неверно.',
      questions: [
        {
          q: 'Как расшифровывается HTML?',
          options: [
            'HyperText Markup Language',
            'High Tech Machine Logic',
            'Home Tool Multi Language',
          ],
          correct: 0,
        },
        {
          q: 'Во сколько начинается главный салют Нового Года 2027?',
          options: ['В 18:00', 'В 23:59 / 00:00', 'В 08:00'],
          correct: 1,
        },
        {
          q: 'Что используется в JavaScript для постоянного хранения данных в браузере?',
          options: ['localStorage', 'console.log', 'Math.random'],
          correct: 0,
        },
        {
          q: 'Какое CSS-свойство удобно выстраивает элементы в ряд?',
          options: ['display: flex', 'font-weight', 'opacity'],
          correct: 0,
        },
        {
          q: 'Сколько дней длится праздник Новый Год 2027 в Junior IT Academy?',
          options: ['1 день', '3 дня (29–31 декабря)', '10 дней'],
          correct: 1,
        },
      ],
    },
    infoModal: {
      aboutTitle: 'Подробнее о Новом Годе 2027',
      aboutSub: 'Праздничный вечер Junior IT Academy',
      aboutDesc:
        'Новый Год 2027 — яркий зимний портал, объединяющий разработчиков, учеников и семьи. Три дня мастер-классов, IT-викторин, живой музыки, угощений и полуночного салюта.',
      fullScheduleTitle: 'Полное расписание на 3 дня',
      fullScheduleSub: 'Программа 29, 30 и 31 декабря 2026',
      close: 'Закрыть',
      buyTicket: 'КУПИТЬ БИЛЕТ',
    },
    footer: {
      addressTitle: 'Адрес',
      addressText: 'г. Самарканд, ул. Амира Темура 14 (есть филиал в Ташкенте)',
      aboutTitle: 'О событии',
      aboutText:
        'Портал Новый Год 2027 объединяет молодых программистов, учеников и семьи в атмосфере тепла, подарков и салютов.',
      contactTitle: 'Связаться с нами',
      namePlaceholder: 'Ваше имя',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Сообщение',
      submit: 'ОТПРАВИТЬ',
      errorToast: 'Пожалуйста, заполните имя, корректный email и сообщение.',
      successToast: 'Сообщение отправлено! Мы скоро свяжемся с вами.',
      copyright: '© 2026–2027 Новый Год 2027',
      creator: 'Yaratuvchi: Ahliddin • Junior IT Academy 2027',
    },
    toasts: {
      musicOn: 'Музыка Jingle Bells включена!',
      musicOff: 'Праздничная музыка остановлена.',
      fireworks: 'Салют запущен! С Новым 2027 Годом!',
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
      about: 'About',
      schedule: 'Schedule',
      tickets: 'Tickets',
      reviews: 'Reviews',
      musicOn: 'Music: On',
      musicOff: 'Music',
      fireworks: 'Fireworks',
      musicTitle: 'Play Jingle Bells melody',
      quizBtn: '🎁 Quiz',
      quizTitle: '🎁 2027 Magic Chest & IT Quiz',
    },
    hero: {
      eyebrow: 'DEC 31, 2026 • JAN 1, 2027',
      title: 'New Year Eve',
      celebrated: 'Happy New Year 2027!',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      buyTicket: 'GET TICKET',
      details: 'LEARN MORE',
      fireworksBtnLabel: 'Launch fireworks show',
    },
    about: {
      title: 'About Event',
      description:
        'New Year 2027 is a grand holiday celebration bringing together developers, students, and families across Samarkand and Tashkent for IT quizzes, live music, warm treats, and midnight fireworks.',
      button: 'LEARN MORE',
      slides: [
        {
          caption: 'Hand-crafted New Year gift boxes',
          alt: 'Wrapping holiday gifts with twine and ribbon',
        },
        {
          caption: 'Cozy holiday feast & spiced tea',
          alt: 'Holiday cookies and warm tea table',
        },
        {
          caption: 'Grand midnight fireworks show',
          alt: 'Golden and coral New Year fireworks',
        },
      ],
      info: {
        locationValue: 'Samarkand / Tashkent',
        locationLabel: 'Location',
        dateValue: 'Dec 31, 20:00',
        dateLabel: 'Date & Time',
        guestsValue: '100+ Developers',
        guestsLabel: 'Guests',
        giftsValue: '24 Special Prizes',
        giftsLabel: 'Gifts',
      },
    },
    schedule: {
      title: 'Event Schedule',
      viewAll: 'VIEW ALL',
      daysTitle: 'Event days',
      daysHint: 'Pick a date to explore activities.',
      days: [
        {
          id: 'dec-29',
          label: 'Dec 29',
          shortDate: 'Dec 29, 2026',
          subtitle: 'Opening night & creative workshops',
          items: [
            {
              id: '29-1',
              title: 'Gift Wrapping Workshop',
              description:
                'Hands-on session crafting festive gift boxes and holiday cards for kids and developers.',
              time: '15:00 – 17:00',
              location: 'Samarkand, IT Park Hall',
            },
            {
              id: '29-2',
              title: 'Warm Tea & Welcome Evening',
              description:
                'Gingerbread cookies, cinnamon tea, and casual conversations with the Junior IT Academy team.',
              time: '17:30 – 19:30',
              location: 'Samarkand, Winter Terrace',
            },
            {
              id: '29-3',
              title: 'Winter Sparkler Photo Session',
              description:
                'Capture cozy portraits with friends and family surrounded by glowing holiday lights.',
              time: '20:00 – 21:30',
              location: 'Tashkent / Samarkand',
            },
          ],
        },
        {
          id: 'dec-30',
          label: 'Dec 30',
          shortDate: 'Dec 30, 2026',
          subtitle: 'IT games, code quest & prizes',
          items: [
            {
              id: '30-1',
              title: 'Code Quest & Team Challenge',
              description:
                'Fun logic puzzles and fast-paced team competitions for young programmers.',
              time: '14:00 – 16:30',
              location: 'Samarkand, Main Auditorium',
            },
            {
              id: '30-2',
              title: 'Holiday Feast Prep',
              description:
                'Family cookie decorating contest, live acoustic music, and cozy winter vibes.',
              time: '17:00 – 19:00',
              location: 'Tashkent, Celebration Foyer',
            },
            {
              id: '30-3',
              title: 'Secret Santa Gift Exchange',
              description:
                'Surprise gift swap among 100+ registered attendees on the main stage.',
              time: '19:30 – 21:00',
              location: 'Samarkand, Main Stage',
            },
          ],
        },
        {
          id: 'dec-31',
          label: 'Dec 31',
          shortDate: 'Dec 31, 2026',
          subtitle: 'Grand New Year 2027 Gala',
          items: [
            {
              id: '31-1',
              title: 'Holiday Feast Table',
              description:
                'Seasonal sweets, warm beverages, and joyful music welcoming all guests.',
              time: '20:00 – 21:30',
              location: 'Samarkand / Tashkent Hall',
            },
            {
              id: '31-2',
              title: 'Santa & Fireworks Show',
              description:
                'Santa greetings, midnight countdown, and dazzling fireworks lighting up the sky.',
              time: '21:30 – 00:30',
              location: 'Central Celebration Plaza',
            },
            {
              id: '31-3',
              title: 'IT Quiz & Special Prizes',
              description:
                'Interactive trivia night featuring 24 special awards, diplomas, and celebration.',
              time: '22:00 – 23:30',
              location: 'Junior IT Academy Stage',
            },
          ],
        },
      ],
    },
    register: {
      title: 'Register Now',
      subtitle: 'Are you ready to join the New Year 2027 celebration?',
      namePlaceholder: 'Your Name',
      contactPlaceholder: 'Email or Telegram',
      submit: 'SUBMIT',
      errorToast: 'Please enter your name and email or Telegram.',
      successToast: 'Congratulations! You are successfully registered.',
    },
    pricing: {
      title: 'Event Pricing',
      quote:
        'Every ticket includes holiday treats, prize giveaways, and the midnight fireworks show. Pick the plan that fits you best.',
      bookNow: 'BOOK NOW',
      tiers: [
        {
          id: 'bolalar',
          name: 'Kids',
          subtitle: 'Ages 7–15',
          priceLabel: "50 000 so'm",
          note: 'Under 6 — Free',
          features: ['Santa gift box', 'IT games & quest', 'Sweet feast table'],
        },
        {
          id: 'kattalar',
          name: 'Adults',
          subtitle: 'Ages 16+',
          priceLabel: "120 000 so'm",
          note: 'Most popular choice',
          features: ['Grand fireworks show', 'Holiday feast table', 'IT quiz & prizes'],
        },
        {
          id: 'oilaviy',
          name: 'Family VIP',
          subtitle: '4-guest full pass',
          priceLabel: "250 000 so'm",
          note: 'Front row table',
          features: ['VIP table for 4', '24-prize raffle entry', 'Pro photo session'],
        },
      ],
    },
    testimonials: {
      title: 'What People Say',
      items: [
        {
          id: 't1',
          name: 'Madina Karimova',
          role: 'Parent & frontend dev · Samarkand',
          quote:
            'Thank you for hosting such a joyful event for kids and adults! The IT quiz and Santa gifts brought unforgettable smiles.',
        },
        {
          id: 't2',
          name: 'Javohir Rustamov',
          role: 'Junior IT Academy alum · Tashkent',
          quote:
            'Celebrating under fireworks and live music with 100+ developers was incredible. Definitely coming back next year!',
        },
        {
          id: 't3',
          name: 'Nilufar Xoliqova',
          role: 'UI/UX designer · Samarkand',
          quote:
            'Loved the gift-wrapping workshop and warm spiced tea. Everything was crafted with care and great taste.',
        },
        {
          id: 't4',
          name: 'Sardorbek Alimov',
          role: 'Python instructor · Bukhara',
          quote:
            'We booked the Family VIP pass — seats right by the stage and a clear view of the fireworks. Huge thanks to the team!',
        },
      ],
      galleryTitles: [
        'Hand-wrapped gifts',
        'Midnight fireworks',
        'Winter joy moments',
        'Holiday feast table',
      ],
    },
    wishes: {
      title: 'New Year Wishes Wall',
      subtitle: 'Leave a warm wish for 2027 — saved right here in your browser.',
      bonusBtn: 'Gift Chest / IT Quiz',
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
    bonusModal: {
      title: 'Gift Chest & IT Quiz',
      subtitle: 'Test your luck and challenge your IT knowledge',
      chestTab: 'Gift Chest',
      quizTab: 'IT Quiz',
      chestPrompt: 'Pick one of the three magical holiday chests!',
      chestLabel: 'Chest',
      chestWonTitle: 'Congratulations, you won!',
      chestCodeLabel: 'Promo code:',
      chestAgain: 'Try again',
      prizes: [
        {
          title: '50% VIP Discount!',
          desc: 'Special holiday discount for the Family VIP ticket.',
          code: 'YY27-VIP50',
        },
        {
          title: 'Santa Special Gift',
          desc: 'Holiday swag bundle and sticker pack at the event.',
          code: 'YY27-GIFT',
        },
        {
          title: 'Hot Cocoa & Front Row',
          desc: 'Priority front-row view for the midnight fireworks show.',
          code: 'YY27-GOLD',
        },
      ],
      quizProgress: 'Question',
      quizScore: 'Score',
      quizDoneTitle: 'Quiz complete!',
      quizDoneSub: 'Awesome job! Here is your reward promo code: QUIZ2027',
      quizRestart: 'Play again',
      quizNext: 'Next question',
      quizCorrect: 'Correct!',
      quizWrong: 'Not quite right.',
      questions: [
        {
          q: 'What does HTML stand for?',
          options: [
            'HyperText Markup Language',
            'High Tech Machine Logic',
            'Home Tool Multi Language',
          ],
          correct: 0,
        },
        {
          q: 'When does the main New Year 2027 fireworks show start?',
          options: ['At 18:00', 'At 23:59 / 00:00', 'At 08:00'],
          correct: 1,
        },
        {
          q: 'Which JavaScript API saves data persistently in the browser?',
          options: ['localStorage', 'console.log', 'Math.random'],
          correct: 0,
        },
        {
          q: 'Which CSS property arranges items neatly in a flexible row?',
          options: ['display: flex', 'font-weight', 'opacity'],
          correct: 0,
        },
        {
          q: 'How many days does the Junior IT Academy New Year 2027 event span?',
          options: ['1 day', '3 days (Dec 29–31)', '10 days'],
          correct: 1,
        },
      ],
    },
    infoModal: {
      aboutTitle: 'About New Year 2027',
      aboutSub: 'Junior IT Academy Celebration',
      aboutDesc:
        'New Year 2027 unites developers, students, and families for three unforgettable days of gift-wrapping workshops, interactive IT quizzes, live music, warm treats, and midnight fireworks.',
      fullScheduleTitle: 'Full 3-Day Schedule',
      fullScheduleSub: 'Dec 29, 30 & 31, 2026 program',
      close: 'Close',
      buyTicket: 'GET TICKET',
    },
    footer: {
      addressTitle: 'Address',
      addressText: '14 Amir Temur St., Samarkand (Tashkent branch available)',
      aboutTitle: 'About Event',
      aboutText:
        'New Year 2027 brings together young developers, students, and families with warmth, gifts, and fireworks.',
      contactTitle: 'Get in Touch',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Message',
      submit: 'SUBMIT',
      errorToast: 'Please fill in your name, a valid email, and a message.',
      successToast: 'Message sent! We will reach out soon.',
      copyright: '© 2026–2027 New Year 2027',
      creator: 'Yaratuvchi: Ahliddin • Junior IT Academy 2027',
    },
    toasts: {
      musicOn: 'Jingle Bells music is now playing!',
      musicOff: 'Holiday music stopped.',
      fireworks: 'Fireworks launched! Happy New Year 2027!',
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
