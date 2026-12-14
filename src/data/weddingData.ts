import haldiImage from '../assets/images/haldi_bride_genda_phool_1797245651611.jpg';

export function withBase(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = relativePath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

export interface ScheduleItem {
  time: string;
  label: string;
  note?: string;
}

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface CeremonyEvent {
  id: 'haldi' | 'nikah' | 'lunch';
  indexLabel: string;
  title: string;
  subtitle: string;
  audienceNote?: string;
  dayName: string;
  dateDisplay: string;
  timeSummary: string;
  timeOfDay: string;
  themeTitle: string;
  themeDescription: string;
  dressCode: string;
  palette: PaletteSwatch[];
  venueName: string;
  venueSubtitle?: string;
  venueAddress: string;
  mapsQuery: string;
  mapsUrl: string;
  imageUrl: string;
  imageAlt: string;
  schedule: ScheduleItem[];
  calendarStart: string;
  calendarEnd: string;
  calendarDescription: string;
}

export const WEDDING_INFO = {
  monogram: 'S & Z',
  bride: {
    name: 'Suraiya Perween',
    shortName: 'Suraiya',
    role: 'Dulhan',
    parentsLabel: 'Daughter of',
    parents: 'Md. Asif',
    address: 'Azad Basti, Simidiri, Chakradharpur-833102, Jharkhand',
  },
  groom: {
    name: 'Md. Zahid Reyaz',
    shortName: 'Zahid',
    role: 'Dulha',
    parentsLabel: 'Son of',
    parents: 'Late Md. Reyaz',
    address: 'Ansari Colony, Behind Bharat Bhawan, Chakradharpur-833102, Jharkhand',
  },
  hosts: 'Mrs. & Mr. Md. Asif',
  complimentsFrom: 'Md. Asif',
  complimentsLocation: 'Azad Basti, CKP',
  contactPhoneDisplay: '9060806781',
  contactPhoneHref: 'tel:+919060806781',
  rsvpLabel: 'All Relatives & Friends',
  closingFamily: 'Md. Asif & Family',
  closingNote: "We can't wait to celebrate with you and seek your duas",
  warmInviteLine:
    'Aapki shirkat aur duaon ke bina hamari khushiyan adhoori hain. Aapke aane ka intezar rahega.',
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahEnglish: 'In the name of ALLAH, the Most Merciful and Beneficent',
  quranVerseArabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
  quranVerseEnglish: 'And We created you in pairs',
  quranCitation: 'Surah An-Naba · 78:8',
  sunnahDuaArabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
  sunnahDuaTransliteration:
    "BarakAllahu Lakuma Wa Baraka Alaikuma Wa Jama'a Bainakuma Fi Khair",
  sunnahDuaEnglish:
    'May Allah bless you both, shower His blessings upon you, and unite you together in goodness.',
  // Monday, 28th December 2026, 1:00 PM IST (UTC+5:30)
  nikahTargetIso: '2026-12-28T13:00:00+05:30',
  nikahDateLong: 'Monday, 28th December 2026',
  celebrationSpan: '26 & 28 December 2026',
  city: 'Chakradharpur, Jharkhand',
};

const MAHATMA_GANDHI_ADDRESS =
  'Mahatma Gandhi Sabhagar (Community Hall), Opp. SERSA Stadium, Chakradharpur-833102, West Singhbhum, Jharkhand';
const MAHATMA_GANDHI_MAPS =
  'https://www.google.com/maps/search/?api=1&query=Mahatma+Gandhi+Sabhagar%2C+Opp.+SERSA+Stadium%2C+Chakradharpur%2C+Jharkhand+833102';
const AZAD_BASTI_ADDRESS =
  'Residence of Md. Asif, Azad Basti, Simidiri, Chakradharpur-833102, Jharkhand';
const AZAD_BASTI_MAPS =
  'https://www.google.com/maps/search/?api=1&query=Azad+Basti+Simidiri+Chakradharpur+Jharkhand+833102';

export const CEREMONIES: CeremonyEvent[] = [
  {
    id: 'haldi',
    indexLabel: '01',
    title: 'Rasm-e-Haldi',
    subtitle: 'An evening of warm blessings, fragrant haldi & golden glow',
    dayName: 'Saturday',
    dateDisplay: '26th December 2026',
    timeSummary: '5:00 PM Onwards',
    timeOfDay: 'Golden Evening Festivity',
    themeTitle: 'Marigold & Warm Glow',
    themeDescription:
      'An intimate, joyful evening filled with marigold blooms, warm glowing lanterns, laughter, and fragrant turmeric blessings celebrating the bride.',
    dressCode: 'Warm Festive Hues — Marigold Gold, Blush Rose & Soft Ivory',
    palette: [
      { name: 'Marigold', hex: '#E39B25' },
      { name: 'Blush Rose', hex: '#E4A3B2' },
      { name: 'Sage Leaf', hex: '#9AB099' },
      { name: 'Antique Gold', hex: '#D4AF37' },
    ],
    venueName: 'Residence of Md. Asif',
    venueSubtitle: 'Azad Basti, Simidiri · Chakradharpur',
    venueAddress: AZAD_BASTI_ADDRESS,
    mapsQuery: 'Azad Basti, Simidiri, Chakradharpur, Jharkhand 833102',
    mapsUrl: AZAD_BASTI_MAPS,
    imageUrl: haldiImage,
    imageAlt:
      'Graceful faceless storybook illustration of the bride in yellow and pink traditional attire surrounded by lush orange and yellow marigold garlands, brass flower bowls, and glowing evening lanterns',
    schedule: [
      {
        time: '05:00 PM',
        label: 'Rasm-e-Haldi',
        note: 'Warm blessings, fragrant haldi & golden glow',
      },
      {
        time: '07:00 PM',
        label: 'Family Gatherings & Refreshments',
        note: 'Evening celebrations with relatives & close friends',
      },
    ],
    calendarStart: '20261226T113000Z',
    calendarEnd: '20261226T153000Z',
    calendarDescription:
      'Rasm-e-Haldi of Suraiya Perween on Saturday, 26th December 2026 at 5:00 PM. Azad Basti, Simidiri, Chakradharpur-833102, Jharkhand. Contact: Md. Asif (9060806781).',
  },
  {
    id: 'nikah',
    indexLabel: '02',
    title: 'Arrival of Barat & Nikah Ceremony',
    subtitle: 'The sacred union solemnized in prayer, grace & barakah',
    dayName: 'Monday',
    dateDisplay: '28th December 2026',
    timeSummary: 'Barat 1:00 PM · Nikah 2:00 PM',
    timeOfDay: 'Sacred Afternoon Ceremony',
    themeTitle: 'Blush Rose, Ivory & Antique Gold',
    themeDescription:
      'Beginning with a royal rose-petal welcome beneath the ceremonial archway for the Arrival of Barat, followed by the sacred solemnization of the Nikah in prayer, grace, and barakah.',
    dressCode: 'Traditional Grace — Pearl Ivory, Blush Rose, Wine Burgundy & Gold',
    palette: [
      { name: 'Pearl Ivory', hex: '#FDFAF5' },
      { name: 'Blush Rose', hex: '#F5CFD7' },
      { name: 'Velvet Wine', hex: '#6E1F2F' },
      { name: 'Antique Gold', hex: '#D4AF37' },
    ],
    venueName: 'Mahatma Gandhi Sabhagar (Community Hall)',
    venueSubtitle: 'Opp. SERSA Stadium · Chakradharpur',
    venueAddress: MAHATMA_GANDHI_ADDRESS,
    mapsQuery: 'Mahatma Gandhi Sabhagar, Opp. SERSA Stadium, Chakradharpur, Jharkhand 833102',
    mapsUrl: MAHATMA_GANDHI_MAPS,
    imageUrl: withBase('assets/aistudio/WhatsApp_Image_2026-12-14_at_4.42.52_PM_73386b37.jpeg'),
    imageAlt:
      'Faceless Indian Muslim wedding couple framed by ivory drapes, blush florals, and warm lanterns, the groom in an ivory gold-embroidered sherwani standing beside the seated bride',
    schedule: [
      {
        time: '01:00 PM',
        label: 'Arrival of Barat',
        note: 'Royal rose-petal welcome beneath the ceremonial archway',
      },
      {
        time: '02:00 PM',
        label: 'Nikah Ceremony',
        note: 'The sacred union solemnized in prayer, grace & barakah',
      },
    ],
    calendarStart: '20261228T073000Z',
    calendarEnd: '20261228T113000Z',
    calendarDescription:
      'With the blessings of Almighty Allah, Mrs. & Mr. Md. Asif cordially invite you to the Nikah Ceremony of Suraiya Perween & Md. Zahid Reyaz. Arrival of Barat & Lunch at 1:00 PM, Nikah at 2:00 PM. Contact: Md. Asif (9060806781).',
  },
  {
    id: 'lunch',
    indexLabel: '03',
    title: 'Wedding Lunch & Hospitality',
    subtitle: 'Royal hospitality & celebratory banquet with family and friends',
    dayName: 'Monday',
    dateDisplay: '28th December 2026',
    timeSummary: '1:00 PM Onwards',
    timeOfDay: 'Celebratory Banquet',
    themeTitle: 'Velvet Wine & Gold Foil Grandeur',
    themeDescription:
      'Join our families for warm hospitality, heartfelt duas, and a celebratory wedding banquet honouring the union of Suraiya Perween and Md. Zahid Reyaz.',
    dressCode: 'Festive Elegance — Velvet Wine, Champagne Gold & Rich Traditional Attire',
    palette: [
      { name: 'Velvet Wine', hex: '#6E1F2F' },
      { name: 'Deep Burgundy', hex: '#4A111E' },
      { name: 'Foil Gold', hex: '#D4AF37' },
      { name: 'Warm Cream', hex: '#F9ECD0' },
    ],
    venueName: 'Mahatma Gandhi Sabhagar (Community Hall)',
    venueSubtitle: 'Opp. SERSA Stadium · West Singhbhum, Jharkhand',
    venueAddress: MAHATMA_GANDHI_ADDRESS,
    mapsQuery: 'Mahatma Gandhi Sabhagar, Opp. SERSA Stadium, Chakradharpur, Jharkhand 833102',
    mapsUrl: MAHATMA_GANDHI_MAPS,
    imageUrl: withBase('assets/aistudio/WhatsApp_Image_2026-12-14_at_4.41.39_PM_22056bb1.jpeg'),
    imageAlt:
      'Faceless Indian Muslim wedding couple on a champagne-gold draped floral stage, the groom in an antique-gold embroidered sherwani beside the seated bride in a deep burgundy gold-zari bridal lehenga',
    schedule: [
      {
        time: '01:00 PM',
        label: 'Wedding Lunch',
        note: 'Royal hospitality & celebratory banquet with family and friends',
      },
      {
        time: '02:00 PM',
        label: 'Collective Dua & Blessings',
        note: 'Prayers and warm wishes for the newlywed couple',
      },
    ],
    calendarStart: '20261228T073000Z',
    calendarEnd: '20261228T113000Z',
    calendarDescription:
      'Wedding Lunch & Nikah Celebration of Suraiya Perween & Md. Zahid Reyaz at Mahatma Gandhi Sabhagar (Community Hall), Opp. SERSA Stadium, Chakradharpur-833102, West Singhbhum, Jharkhand. Lunch 1:00 PM, Nikah 2:00 PM.',
  },
];

export const ALL_EVENTS_ICS_PATH = withBase('calendars/suraiya-zahid-all-events.ics');

export function getEventIcsPath(eventId: CeremonyEvent['id']): string {
  return withBase(`calendars/suraiya-zahid-${eventId}.ics`);
}

export function isAppleMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export function getGoogleCalendarUrl(event: CeremonyEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — Suraiya Perween & Md. Zahid Reyaz`,
    dates: `${event.calendarStart}/${event.calendarEnd}`,
    details: event.calendarDescription,
    location: event.venueAddress,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getAllEventsGoogleCalendarUrl(): string {
  const summaryLines = [
    'With the blessings of Almighty Allah, Mrs. & Mr. Md. Asif cordially invite you to the wedding celebrations of Suraiya Perween & Md. Zahid Reyaz.',
    '',
    '1. Rasm-e-Haldi: Saturday, 26th December 2026 · 5:00 PM · Azad Basti, Simidiri, Chakradharpur-833102, Jharkhand',
    '2. Arrival of Barat & Wedding Lunch: Monday, 28th December 2026 · 1:00 PM · Mahatma Gandhi Sabhagar (Community Hall), Opp. SERSA Stadium, Chakradharpur-833102, West Singhbhum, Jharkhand',
    '3. Nikah Ceremony: Monday, 28th December 2026 · 2:00 PM · Mahatma Gandhi Sabhagar (Community Hall), Opp. SERSA Stadium, Chakradharpur-833102, West Singhbhum, Jharkhand',
    '',
    'Contact: Md. Asif (9060806781)',
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Nikah Ceremony — Suraiya Perween & Md. Zahid Reyaz',
    dates: '20261228T073000Z/20261228T113000Z',
    details: summaryLines,
    location: MAHATMA_GANDHI_ADDRESS,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Returns a direct Calendar App redirect link with ZERO file downloads:
 * - On iOS (iPhone/iPad): uses webcal:// so Apple's native Calendar app opens directly.
 * - On Android & Desktop: opens Google Calendar directly (Android opens the native Calendar app).
 */
export function getDirectCalendarLink(event?: CeremonyEvent): {
  href: string;
  external: boolean;
} {
  if (isAppleMobileDevice() && typeof window !== 'undefined' && window.location.host) {
    const path = event ? getEventIcsPath(event.id) : ALL_EVENTS_ICS_PATH;
    const resolvedUrl = new URL(path, window.location.href);
    return {
      href: `webcal://${resolvedUrl.host}${resolvedUrl.pathname}`,
      external: false,
    };
  }

  return {
    href: event ? getGoogleCalendarUrl(event) : getAllEventsGoogleCalendarUrl(),
    external: true,
  };
}
