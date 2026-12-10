import { Package } from '../types';

export interface ExDelhiPageConfig {
  slug: string;
  path: string;
  destinationName: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  badge: string;
  intro: string;
  distanceAndTime: string;
  transportOptions: string[];
  startingPrice: number;
  idealDuration: string;
  packageFilter: (pkg: Package) => boolean;
  faqs: { question: string; answer: string }[];
}

export const EX_DELHI_PAGES: ExDelhiPageConfig[] = [
  {
    slug: 'kashmir-tour-packages-from-delhi',
    path: '/kashmir-tour-packages-from-delhi',
    destinationName: 'Kashmir',
    title: 'Kashmir Tour Packages from Delhi',
    seoTitle: 'Kashmir Tour Packages from Delhi – 5D/4N | Safar Trails',
    seoDescription:
      'Book custom Kashmir tour packages from Delhi with Srinagar flights/assistance, heated Dal Lake houseboat, Gulmarg snow & private cab from ₹16,499.',
    h1: 'Kashmir Tour Packages from Delhi (2026–2027)',
    badge: 'Ex-Delhi Kashmir Specials',
    intro:
      'Fly direct from Delhi (DEL) to Srinagar (SXR) in 90 minutes and step straight into heated Dal Lake houseboats, Gulmarg Gondola snow slopes, and Pahalgam pine valleys — with verified stays, private Kashmiri cab, and 24×7 WhatsApp concierge.',
    distanceAndTime: 'Delhi to Srinagar: ~1 hr 30 min direct flight (DEL → SXR)',
    transportOptions: [
      'Direct morning/afternoon flights from New Delhi IGI Terminal 3/2 (assisted booking)',
      'Srinagar Airport pickup & drop in private heated Sedan or Innova Crysta',
      'Optional Vande Bharat / overnight train to Jammu Tawi + cab',
    ],
    startingPrice: 16499,
    idealDuration: '5 to 7 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'kashmir' || pkg.destination.toLowerCase() === 'kashmir',
    faqs: [
      {
        question: 'How much does a Kashmir tour package from Delhi cost?',
        answer:
          'Land packages ex-Srinagar start at ₹16,499 per person for 5D/4N (heated hotel, Dal Lake houseboat, breakfast, dinner & private cab). Return Delhi–Srinagar flights typically add ₹6,500–₹11,000 per person when booked early.',
      },
      {
        question: 'Is Delhi to Kashmir safe for families and couples in winter?',
        answer:
          'Yes. Safar Trails provides centrally heated hotels/houseboats, verified local drivers, and chained 4x4 Tangmarg–Gulmarg transfers during heavy winter snowfall.',
      },
    ],
  },
  {
    slug: 'manali-tour-packages-from-delhi',
    path: '/manali-tour-packages-from-delhi',
    destinationName: 'Manali',
    title: 'Manali Tour Packages from Delhi',
    seoTitle: 'Manali Tour Packages from Delhi – Volvo & Cab | Safar Trails',
    seoDescription:
      'Book 4D/3N–6D/5N Manali tour packages from Delhi by AC Volvo or private cab. Includes Solang Valley snow, Atal Tunnel, Sissu, heated stay & meals from ₹8,999.',
    h1: 'Manali Tour Packages from Delhi (Volvo & Private Cab)',
    badge: 'Ex-Delhi Bestseller',
    intro:
      'Leave Delhi in the evening and wake up in the Himalayas. Choose overnight AC Semi-Sleeper Volvo from Majnu Ka Tila / RK Ashram or doorstep private Innova Crysta / Tempo Traveller pickup across Delhi NCR for Solang Valley, Atal Tunnel, Sissu, and Shimla–Manali circuits.',
    distanceAndTime: 'Delhi to Manali: ~510 km (~11–12 hrs overnight Volvo or private cab)',
    transportOptions: [
      'Overnight AC Semi-Sleeper Volvo from Delhi (Majnu Ka Tila / ISBT Kashmere Gate)',
      'Doorstep Private Sedan / Ertiga / Innova Crysta from Delhi, Gurugram & Noida',
      '9 to 26-seater AC Tempo Traveller & Force Urbania for family/office groups',
    ],
    startingPrice: 8999,
    idealDuration: '4 to 6 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'manali' ||
      pkg.slug.includes('manali') ||
      pkg.destination.toLowerCase() === 'manali',
    faqs: [
      {
        question: 'What is the cheapest Manali winter package from Delhi?',
        answer:
          'Our 4D/3N Manali Snow, Atal Tunnel & Sissu Winter Package from Delhi starts at ₹8,999 per person including return AC Volvo, heated 3★ stay, breakfast, dinner, and local sightseeing cab.',
      },
      {
        question: 'Can we get doorstep pickup from Noida, Gurugram, or Dwarka?',
        answer:
          'Yes! All private cab and Tempo Traveller packages include doorstep pickup and drop anywhere in Delhi, Dwarka, Gurugram, Noida, and Faridabad.',
      },
    ],
  },
  {
    slug: 'auli-tour-packages-from-delhi',
    path: '/auli-tour-packages-from-delhi',
    destinationName: 'Auli',
    title: 'Auli Tour Packages from Delhi',
    seoTitle: 'Auli Tour Packages from Delhi – Skiing & Snow | Safar Trails',
    seoDescription:
      'Book 4N/5D Auli skiing & snow tour packages from Delhi via Rishikesh & Devprayag. Private mountain cab, heated stays & Gorson Bugyal trek from ₹14,999.',
    h1: 'Auli Winter & Skiing Tour Packages from Delhi',
    badge: 'Ex-Delhi Snow & Ski',
    intro:
      'Drive from Delhi NCR along the scenic Ganga corridor via Rishikesh, Devprayag, and Joshimath straight to India’s premier winter ski slopes at 9,200 ft. Enjoy beginner skiing, Gorson Bugyal snow walks, and panoramic Nanda Devi views with experienced Garhwal hill drivers.',
    distanceAndTime: 'Delhi to Auli (Joshimath): ~500 km (~12–13 hrs via Rishikesh & Devprayag)',
    transportOptions: [
      'Private AC Sedan / Ertiga / Innova Crysta from Delhi NCR or Haridwar/Dehradun',
      '9 to 17-seater Tempo Traveller for group winter ski trips',
      'Local Joshimath–Auli 4x4 Gypsy / Ropeway coordination during heavy snowfall',
    ],
    startingPrice: 14999,
    idealDuration: '4 to 5 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'auli' ||
      pkg.slug.includes('auli') ||
      pkg.destinationSlug === 'uttarakhand',
    faqs: [
      {
        question: 'How do we travel from Delhi to Auli in winter?',
        answer:
          'You can take a private cab directly from Delhi NCR (with an overnight break in Rishikesh/Devprayag if preferred) or take an overnight train/flight to Haridwar/Dehradun where our mountain SUV picks you up.',
      },
      {
        question: 'When is the best snowfall in Auli for a Delhi weekend trip?',
        answer:
          'Late December through February offers the thickest snow cover for skiing and snow play, while March offers sunny snow views.',
      },
    ],
  },
  {
    slug: 'jaisalmer-tour-packages-from-delhi',
    path: '/jaisalmer-tour-packages-from-delhi',
    destinationName: 'Jaisalmer',
    title: 'Jaisalmer Tour Packages from Delhi',
    seoTitle: 'Jaisalmer Tour Packages from Delhi – Desert | Safar Trails',
    seoDescription:
      'Book Jaisalmer & Rajasthan winter desert camp packages from Delhi. Luxury Sam Sand Dunes Swiss tents, camel safari, Sonar Qila & Jodhpur tour from ₹12,499.',
    h1: 'Jaisalmer & Desert Camp Tour Packages from Delhi',
    badge: 'Ex-Delhi Winter Desert',
    intro:
      'Escape the Delhi winter fog for golden Thar sunshine. Travel overnight by train/flight to Jaisalmer or Jodhpur, or take a private Rajasthan road trip covering Sonar Qila, Patwon Ki Haveli, and starlit Sam Sand Dunes luxury Swiss tents with bonfire and folk music.',
    distanceAndTime: 'Delhi to Jaisalmer: ~780 km (~1.5 hr flight / overnight train / 12 hr highway)',
    transportOptions: [
      'Overnight Delhi–Jaisalmer / Jodhpur Express train + private AC cab on arrival',
      'Direct winter flights from Delhi (DEL) to Jaisalmer (JSA) or Jodhpur (JDH)',
      'Private Innova Crysta / Tempo Traveller for Delhi–Jaipur–Jodhpur–Jaisalmer circuits',
    ],
    startingPrice: 12499,
    idealDuration: '4 to 7 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'jaisalmer' ||
      pkg.destinationSlug === 'rajasthan' ||
      pkg.slug.includes('jaisalmer') ||
      pkg.slug.includes('rajasthan'),
    faqs: [
      {
        question: 'What is the best way to reach Jaisalmer from Delhi?',
        answer:
          'For a 4D/3N trip, take a direct flight or overnight train from Delhi to Jodhpur or Jaisalmer, where our private AC cab meets you for city sightseeing and Sam Sand Dunes desert camp.',
      },
      {
        question: 'Are Sam Sand Dunes luxury Swiss camps included?',
        answer:
          'Yes! Our Jaisalmer packages include 1 night in a luxury attached-bath Swiss tent at Sam Sand Dunes with sunset camel safari, bonfire, Kalbeliya folk dance, and Rajasthani buffet dinner.',
      },
    ],
  },
  {
    slug: 'goa-tour-packages-from-delhi',
    path: '/goa-tour-packages-from-delhi',
    destinationName: 'Goa',
    title: 'Goa Tour Packages from Delhi',
    seoTitle: 'Goa Tour Packages from Delhi – Resorts & Cab | Safar Trails',
    seoDescription:
      'Book Goa winter & beach holiday packages from Delhi. Poolside 3★–4★ resorts, Mopa/Dabolim airport transfers, North & South Goa private cab from ₹11,999.',
    h1: 'Goa Beach & Winter Sun Packages from Delhi',
    badge: 'Ex-Delhi Beach Escape',
    intro:
      'Swap Delhi’s winter chill for 29°C Goan beaches in just a 2.5-hour direct flight. Stay near Calangute, Candolim, or serene South Goa beaches with private Mopa (GOX) / Dabolim (GOI) airport transfers and curated North & South Goa sightseeing.',
    distanceAndTime: 'Delhi to Goa: ~2 hr 35 min direct flight (DEL → GOX / GOI)',
    transportOptions: [
      'Direct daily flights from Delhi IGI (DEL) to Mopa (GOX) & Dabolim (GOI)',
      'Private AC airport pickup & drop + full-day North & South Goa chauffeur cab',
      'Optional group Tempo Traveller / Urbania transfers for bachelor & family groups',
    ],
    startingPrice: 11999,
    idealDuration: '4 to 5 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'goa' || pkg.destination.toLowerCase() === 'goa',
    faqs: [
      {
        question: 'What is the starting cost of a Goa package from Delhi?',
        answer:
          'Goa land packages start at ₹11,999 per person for 4D/3N (pool resort, breakfast, airport transfers & North/South Goa cab). Direct Delhi–Goa return flights can be bundled at live airline fares.',
      },
      {
        question: 'Do you cover both Mopa (GOX) and Dabolim (GOI) airports?',
        answer:
          'Yes, Safar Trails provides private AC transfers from both Mopa North Goa Airport and Dabolim Airport.',
      },
    ],
  },
  {
    slug: 'tempo-traveller-tour-packages-from-delhi',
    path: '/tempo-traveller-tour-packages-from-delhi',
    destinationName: 'Himachal & Uttarakhand',
    title: 'Tempo Traveller Tour Packages from Delhi',
    seoTitle: 'Tempo Traveller Tour Packages from Delhi | Safar Trails',
    seoDescription:
      'Book family, corporate & friends group tour packages from Delhi by 9 to 26-seater AC Tempo Traveller & Force Urbania for Manali, Shimla, Auli, Rajasthan & Chardham.',
    h1: 'Group & Tempo Traveller Tour Packages from Delhi',
    badge: 'Group & Family Specials',
    intro:
      'Travelling with 8 to 26 friends, joint family, or office colleagues from Delhi NCR? Bundle a luxury pushback AC Tempo Traveller or Force Urbania with verified group-friendly hotels, meals, and mountain-certified drivers for Manali, Shimla, Auli, Rajasthan, or Chardham Yatra.',
    distanceAndTime: 'Doorstep pickup across Delhi, Dwarka, Gurugram, Noida & Ghaziabad',
    transportOptions: [
      '9, 12, 16, 17, 20 & 26-seater AC Tempo Traveller with pushback seats & luggage carrier',
      'Luxury 12 & 17-seater Force Urbania vans for corporate & premium family groups',
      'All state taxes, hill permits, tolls, parking & experienced mountain drivers included',
    ],
    startingPrice: 8999,
    idealDuration: '3 to 10 Days',
    packageFilter: (pkg) =>
      pkg.tripType.includes('Group') ||
      pkg.tripType.includes('Family') ||
      pkg.tripType.includes('Friends'),
    faqs: [
      {
        question: 'How much does a Tempo Traveller tour package from Delhi cost per person?',
        answer:
          'When split across 10–14 travellers, a complete 4D/3N Manali, Shimla, or Rajasthan group package including Tempo Traveller, hotels, breakfast, and dinner starts around ₹8,499–₹11,999 per person.',
      },
      {
        question: 'Can we rent only the Tempo Traveller without hotels?',
        answer:
          'Yes! You can book either a full package (Tempo Traveller + hotels + meals) or just the Tempo Traveller / Force Urbania at transparent per-km rates starting ₹22/km.',
      },
    ],
  },
];
