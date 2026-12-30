export const EVENT_IMAGES = {
  heroGift: '/src/assets/images/hero_gift_wrapping_1798567312088.jpg',
  registerDark: '/src/assets/images/register_dark_gifts_1798567311265.jpg',
  santaWoman: '/src/assets/images/santa_woman_gift_1798567314245.jpg',
  feastTable: '/src/assets/images/event_feast_table_1798567314248.jpg',
  fireworksNight: '/src/assets/images/event_fireworks_night_1798567313571.jpg',
  winterGuest: '/src/assets/images/event_winter_guest_1798567313099.jpg',
};

export interface AboutSlide {
  image: string;
  alt: string;
  caption: string;
}

export const ABOUT_SLIDES: AboutSlide[] = [
  {
    image: EVENT_IMAGES.heroGift,
    alt: 'Bayram sovg‘alarini bezash va tayyorlash',
    caption: 'Maxsus tayyorlangan Yangi Yil sovg‘alari',
  },
  {
    image: EVENT_IMAGES.feastTable,
    alt: 'Issiq choy va shirinliklar bilan bayram dasturxoni',
    caption: 'Shinam va iliq bayram dasturxoni',
  },
  {
    image: EVENT_IMAGES.fireworksNight,
    alt: 'Yangi yil kechasi oltin va qizil salyutlar',
    caption: 'Yarim tungi katta salyut shousi',
  },
];

export interface ScheduleItem {
  id: string;
  title: string;
  description: string;
  time: string;
  location: string;
  image: string;
  alt: string;
}

export interface ScheduleDay {
  id: string;
  label: string;
  shortDate: string;
  subtitle: string;
  items: ScheduleItem[];
}

export const SCHEDULE_DAYS: ScheduleDay[] = [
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
        image: EVENT_IMAGES.heroGift,
        alt: 'Sovg‘a bezash jarayoni',
      },
      {
        id: '29-2',
        title: 'Iliq Choy & Tanishuv Kechasi',
        description:
          'Yangi yil shirinliklari, dolchinli issiq choy va Junior IT Academy jamoasi bilan samimiy suhbatlar.',
        time: '17:30 – 19:30',
        location: 'Samarqand, Qishki terassa',
        image: EVENT_IMAGES.feastTable,
        alt: 'Bayram shirinliklari va choy',
      },
      {
        id: '29-3',
        title: 'Qishki Fotosessiya & Chiroqlar',
        description:
          'Bengal chiroqlari va bayram bezaklari fonida oilaviy hamda do‘stlar bilan esdalik suratlarga tushish.',
        time: '20:00 – 21:30',
        location: 'Toshkent / Samarqand filiali',
        image: EVENT_IMAGES.winterGuest,
        alt: 'Bengal chiroqlari bilan suratga tushish',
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
        image: EVENT_IMAGES.winterGuest,
        alt: 'Bayramona ishtirokchi',
      },
      {
        id: '30-2',
        title: 'Bayram Dasturxoni Tayyorgarligi',
        description:
          'Oila a’zolari uchun shirinliklar bezash tanlovi, jonli akustik musiqa va iliq muhit.',
        time: '17:00 – 19:00',
        location: 'Toshkent, Bayram foyesi',
        image: EVENT_IMAGES.feastTable,
        alt: 'Shirinliklar dasturxoni',
      },
      {
        id: '30-3',
        title: 'Sovg‘a Almashish — Maxfiy Qorbobo',
        description:
          'Ro‘yxatdan o‘tgan 100+ ishtirokchi o‘rtasida kutilmagan bayram sovg‘alarini topshirish marosimi.',
        time: '19:30 – 21:00',
        location: 'Samarqand, Asosiy sahna',
        image: EVENT_IMAGES.heroGift,
        alt: 'Sovg‘a qutilari',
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
        image: EVENT_IMAGES.feastTable,
        alt: 'Bayram dasturxoni',
      },
      {
        id: '31-2',
        title: 'Qorbobo & Salyut Shou',
        description:
          'Qorbobo va Qorqiz tabriklari, yarim tungi orzular sanog‘i va osmonni yorituvchi katta salyut shousi.',
        time: '21:30 – 00:30',
        location: 'Markaziy bayram maydoni',
        image: EVENT_IMAGES.fireworksNight,
        alt: 'Yangi yil salyut shousi',
      },
      {
        id: '31-3',
        title: 'IT Viktorina & Sovg‘alar',
        description:
          '24 ta maxsus yutuq o‘ynaladigan interaktiv IT viktorina, diplomlar va g‘oliblar taqdirlanishi.',
        time: '22:00 – 23:30',
        location: 'Junior IT Academy sahnasi',
        image: EVENT_IMAGES.winterGuest,
        alt: 'G‘oliblar va bayram kayfiyati',
      },
    ],
  },
];

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  priceLabel: string;
  note: string;
  features: string[];
  popular?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'bolalar',
    name: 'Bolalar',
    subtitle: '7–15 yosh uchun',
    price: 50000,
    priceLabel: "50 000 so'm",
    note: '6 yoshgacha — Bepul',
    features: [
      'Qorbobo sovg‘asi',
      'IT o‘yinlar va kvest',
      'Shirinliklar dasturxoni',
    ],
  },
  {
    id: 'kattalar',
    name: 'Kattalar',
    subtitle: '16 yoshdan yuqori',
    price: 120000,
    priceLabel: "120 000 so'm",
    note: 'Eng ommabop tanlov',
    features: [
      'Katta salyut shousi',
      'Bayram dasturxoni',
      'IT viktorina & yutuqlar',
    ],
    popular: true,
  },
  {
    id: 'oilaviy',
    name: 'Oilaviy VIP',
    subtitle: '4 kishilik to‘liq paket',
    price: 250000,
    priceLabel: "250 000 so'm",
    note: 'Oldingi qator stoli',
    features: [
      '4 kishilik VIP joy',
      '24 yutuq lotereya chiptasi',
      'Professional fotosessiya',
    ],
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Madina Karimova',
    role: 'Ona va frontend dasturchi · Samarqand',
    quote:
      'Bolalar va kattalar uchun eng chiroyli Yangi Yil tadbirini tashkil qilganingiz uchun rahmat! IT viktorina va Qorbobo sovg‘alari hammamizga unutilmas quvonch berdi.',
    avatar: EVENT_IMAGES.winterGuest,
  },
  {
    id: 't2',
    name: 'Javohir Rustamov',
    role: 'Junior IT Academy bitiruvchisi · Toshkent',
    quote:
      'Salyut shousi va jonli musiqa ostida 100 dan ortiq dasturchilar bilan birga yangi yilni kutib olish juda ajoyib o‘tdi. Har yili albatta qatnashaman.',
    avatar: EVENT_IMAGES.santaWoman,
  },
  {
    id: 't3',
    name: 'Nilufar Xoliqova',
    role: 'UI/UX dizayner · Samarqand',
    quote:
      'Sovg‘a bezash ustaxonasi va issiq choy dasturxoni muhiti menga juda yoqdi. Hammasi yuqori did bilan, mehr va tartibda tayyorlangan ekan.',
    avatar: EVENT_IMAGES.heroGift,
  },
  {
    id: 't4',
    name: 'Sardorbek Alimov',
    role: 'Python o‘qituvchisi · Buxoro',
    quote:
      'Oila a’zolarim bilan VIP chiptani oldik — joylarimiz sahnaga yaqin, salyutlar esa shundoqqina ko‘rinib turdi. Tashkilotchilarga katta rahmat!',
    avatar: EVENT_IMAGES.fireworksNight,
  },
];

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: string;
  title: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    image: EVENT_IMAGES.heroGift,
    alt: 'Bayram sovg‘alarini o‘rash',
    title: 'Qo‘lda bezalgan sovg‘alar',
  },
  {
    id: 'g2',
    image: EVENT_IMAGES.fireworksNight,
    alt: 'Yangi Yil tungi salyutlari',
    title: 'Yarim tungi salyut shousi',
  },
  {
    id: 'g3',
    image: EVENT_IMAGES.winterGuest,
    alt: 'Bengal chiroqlari va qishki tabassum',
    title: 'Qishki quvonch lahzalari',
  },
  {
    id: 'g4',
    image: EVENT_IMAGES.feastTable,
    alt: 'Shirinliklar va issiq choy dasturxoni',
    title: 'Bayram dasturxoni',
  },
];
