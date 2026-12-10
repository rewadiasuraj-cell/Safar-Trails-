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
  {
    slug: 'shimla-tour-packages-from-delhi',
    path: '/shimla-tour-packages-from-delhi',
    destinationName: 'Shimla',
    title: 'Shimla Tour Packages from Delhi',
    seoTitle: 'Shimla Tour Packages from Delhi – 3D/2N Cab | Safar Trails',
    seoDescription:
      'Book Shimla & Kufri weekend tour packages from Delhi by private cab or Kalka Toy Train. Includes Mall Road stay, Kufri snow & meals from ₹8,499.',
    h1: 'Shimla & Kufri Tour Packages from Delhi (2026–2027)',
    badge: 'Ex-Delhi Family & Weekend',
    intro:
      'Just a smooth 7–8 hour highway drive from Delhi NCR via Chandigarh and Parwanoo, Shimla is India’s easiest winter snow and family hill getaway. Pair Kufri snow points, Christ Church, and Mall Road with Narkanda or Chail in a private AC Sedan, Innova Crysta, or Kalka–Shimla Toy Train.',
    distanceAndTime: 'Delhi to Shimla: ~350 km (~7.5 hrs via NH-44 & NH-5)',
    transportOptions: [
      'Doorstep Private Sedan / Ertiga / Innova Crysta from Delhi, Gurugram & Noida',
      'Kalka Shatabdi / Vande Bharat + UNESCO Kalka–Shimla Toy Train coordination',
      'Shimla–Manali 6D/5N combined Himachal circuit by private cab or Volvo',
    ],
    startingPrice: 8499,
    idealDuration: '3 to 6 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'shimla' ||
      pkg.slug.includes('shimla') ||
      pkg.destination.toLowerCase() === 'shimla',
    faqs: [
      {
        question: 'How much does a Shimla weekend package from Delhi cost?',
        answer:
          'A 3D/2N Shimla & Kufri package from Delhi starts around ₹8,499–₹10,999 per person including private cab or Volvo, 3★ hotel stay, breakfast, and dinner.',
      },
      {
        question: 'When does it snow in Shimla and Kufri?',
        answer:
          'Kufri and Narkanda reliably hold snow from late December through February, while Shimla town sees peak snowfall spells in January.',
      },
    ],
  },
  {
    slug: 'uttarakhand-tour-packages-from-delhi',
    path: '/uttarakhand-tour-packages-from-delhi',
    destinationName: 'Uttarakhand',
    title: 'Uttarakhand Tour Packages from Delhi',
    seoTitle: 'Uttarakhand Tour Packages from Delhi – Hills | Safar Trails',
    seoDescription:
      'Book Nainital, Mussoorie, Rishikesh, Jim Corbett & Kainchi Dham tour packages from Delhi. Private cab, lake-view stays & jungle safari from ₹7,999.',
    h1: 'Uttarakhand Tour Packages from Delhi (Nainital, Corbett & Mussoorie)',
    badge: 'Ex-Delhi Hill & Wildlife',
    intro:
      'Explore Devbhoomi Uttarakhand right from Delhi NCR’s doorstep — weekend trips to Nainital & Kainchi Dham Neem Karoli Baba Ashram, Mussoorie & Rishikesh Ganga Aarti, or Jim Corbett tiger jeep safaris with verified hill-route drivers.',
    distanceAndTime: 'Delhi to Nainital / Corbett / Rishikesh: ~240–300 km (~5.5–7 hrs)',
    transportOptions: [
      'Private AC Sedan / Innova Crysta with experienced Uttarakhand hill drivers',
      '9 to 17-seater Tempo Traveller for family & Kainchi Dham group tours',
      'Smooth weekend Friday-night / Saturday-morning departures from Delhi NCR',
    ],
    startingPrice: 7999,
    idealDuration: '3 to 6 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'uttarakhand' ||
      pkg.state.toLowerCase() === 'uttarakhand',
    faqs: [
      {
        question: 'Which Uttarakhand places are best for a 3-day trip from Delhi?',
        answer:
          'Nainital + Kainchi Dham (3D/2N), Rishikesh + Mussoorie (3D/2N), and Jim Corbett + Nainital (4D/3N) are the most popular road trips from Delhi NCR.',
      },
      {
        question: 'Are Jim Corbett jeep safari permits included or arranged?',
        answer:
          'Yes, Safar Trails pre-books official Bijrani, Jhirna, or Dhikala zone safari permits alongside your resort stay and Delhi cab.',
      },
    ],
  },
  {
    slug: 'rajasthan-tour-packages-from-delhi',
    path: '/rajasthan-tour-packages-from-delhi',
    destinationName: 'Rajasthan',
    title: 'Rajasthan Tour Packages from Delhi',
    seoTitle: 'Rajasthan Tour Packages from Delhi – Forts | Safar Trails',
    seoDescription:
      'Book Jaipur, Udaipur, Jodhpur, Jaisalmer & Ranthambore tour packages from Delhi. Heritage havelis, tiger safari & private AC cab from ₹11,999.',
    h1: 'Royal Rajasthan Tour Packages from Delhi (Jaipur, Udaipur & Jaisalmer)',
    badge: 'Ex-Delhi Royal Circuits',
    intro:
      'Travel from Delhi on the Delhi–Mumbai Expressway to Jaipur’s Amer Fort & Ranthambore tiger safaris in just 4 hours, or explore romantic Lake Pichola in Udaipur and golden Thar desert camps in Jaisalmer with one dedicated private chauffeur cab.',
    distanceAndTime: 'Delhi to Jaipur: ~270 km (~4 hrs via NE-4 Expressway)',
    transportOptions: [
      'Private AC Sedan / Innova Crysta for complete 4D to 7D Rajasthan circuits from Delhi',
      'Tempo Traveller & Force Urbania for joint family & wedding guest tours',
      'Vande Bharat / Shatabdi train or flight + local Rajasthan cab options',
    ],
    startingPrice: 11999,
    idealDuration: '4 to 7 Days',
    packageFilter: (pkg) =>
      pkg.state.toLowerCase() === 'rajasthan' ||
      pkg.destinationSlug === 'rajasthan' ||
      pkg.destinationSlug === 'udaipur' ||
      pkg.destinationSlug === 'jaipur' ||
      pkg.destinationSlug === 'jaisalmer',
    faqs: [
      {
        question: 'Which Rajasthan circuit is best from Delhi in 5 to 7 days?',
        answer:
          'For 4–5 days, Jaipur + Ranthambore or Udaipur + Jodhpur are ideal. For 7 days, our Royal Rajasthan circuit covers Jaipur, Jodhpur, Jaisalmer Sam Sand Dunes, and Udaipur.',
      },
      {
        question: 'When is the best season for a Delhi to Rajasthan road trip?',
        answer:
          'October to March is peak winter season with pleasant 20°C–26°C days for exploring forts, palaces, and desert camps.',
      },
    ],
  },
  {
    slug: 'kerala-tour-packages-from-delhi',
    path: '/kerala-tour-packages-from-delhi',
    destinationName: 'Kerala',
    title: 'Kerala Tour Packages from Delhi',
    seoTitle: 'Kerala Tour Packages from Delhi – Houseboat | Safar Trails',
    seoDescription:
      'Book custom Kerala tour packages from Delhi with Cochin flights assistance, Munnar tea hills, Thekkady & Alleppey private houseboat from ₹15,999.',
    h1: 'Kerala Backwaters & Munnar Tour Packages from Delhi',
    badge: 'Ex-Delhi South Escapes',
    intro:
      'Fly direct from New Delhi (DEL) to Kochi (COK) in 3 hours and unwind amidst Munnar’s misty tea plantations, Thekkady spice forests, and a private Alleppey backwater houseboat with freshly cooked Kerala meals and a dedicated AC cab.',
    distanceAndTime: 'Delhi to Kochi: ~3 hr 10 min direct flight (DEL → COK)',
    transportOptions: [
      'Direct morning & afternoon flights from Delhi IGI (DEL) to Kochi (COK) / Trivandrum (TRV)',
      'Private AC Sedan / Innova Crysta from Kochi Airport for Munnar–Thekkady–Alleppey',
      'Private deluxe/premium Alleppey houseboat with all meals included',
    ],
    startingPrice: 15999,
    idealDuration: '5 to 8 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'kerala' || pkg.destination.toLowerCase() === 'kerala',
    faqs: [
      {
        question: 'How much does a 6D/5N Kerala package from Delhi cost?',
        answer:
          'Kerala land packages start at ₹15,999 per person (Munnar, Thekkady, private Alleppey houseboat, breakfast & cab). Return Delhi–Kochi flights typically range from ₹9,500–₹15,000 per person.',
      },
      {
        question: 'Is December–February good for visiting Kerala from Delhi?',
        answer:
          'Yes! Winter is Kerala’s peak dry season with cool 14°C–22°C mornings in Munnar and sunny backwater cruises in Alleppey.',
      },
    ],
  },
  {
    slug: 'dubai-tour-packages-from-delhi',
    path: '/dubai-tour-packages-from-delhi',
    destinationName: 'Dubai',
    title: 'Dubai Tour Packages from Delhi',
    seoTitle: 'Dubai Tour Packages from Delhi – Visa & Safari | Safar Trails',
    seoDescription:
      'Book 5D/4N Dubai holiday packages from Delhi with UAE tourist e-Visa, Burj Khalifa, Desert Safari, Marina Dhow Cruise & Abu Dhabi tour from ₹38,999.',
    h1: 'Dubai Tour Packages from Delhi (With Visa & Flights Assistance)',
    badge: 'Ex-Delhi International',
    intro:
      'Just a 3.5-hour direct flight from New Delhi (DEL) to Dubai (DXB). Our 5D/4N Ex-Delhi Dubai packages cover UAE 30-day e-Visa assistance, 4★ Deira/Bur Dubai/Marina hotels, Burj Khalifa 124th floor, Desert Safari BBQ dinner, Marina Dhow Cruise, and Abu Dhabi Grand Mosque.',
    distanceAndTime: 'Delhi to Dubai: ~3 hr 40 min direct flight (DEL → DXB)',
    transportOptions: [
      'Direct flights from Delhi IGI (DEL) via Emirates, Air India, IndiGo & SpiceJet',
      'UAE 30-Day Single-Entry Tourist e-Visa & travel insurance handled end-to-end',
      'Private Dubai Airport transfers + SIC / private sightseeing AC coaches',
    ],
    startingPrice: 38999,
    idealDuration: '5 to 6 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'dubai' || pkg.destination.toLowerCase() === 'dubai',
    faqs: [
      {
        question: 'How much does a Dubai tour package from Delhi cost with flights and visa?',
        answer:
          'Dubai 5D/4N land packages start at ₹38,999 per person (4★ hotel, breakfast, Burj Khalifa, Desert Safari, Dhow Cruise, Abu Dhabi & airport transfers). With return Delhi–Dubai flights and UAE visa, total cost typically starts around ₹62,000–₹72,000 per person.',
      },
      {
        question: 'When is the best time to visit Dubai from Delhi?',
        answer:
          'November to March is peak winter season in Dubai with pleasant 20°C–27°C weather, Global Village, and Dubai Shopping Festival.',
      },
    ],
  },
  {
    slug: 'chardham-yatra-packages-from-delhi',
    path: '/chardham-yatra-packages-from-delhi',
    destinationName: 'Chardham Yatra',
    title: 'Chardham Yatra Packages from Delhi',
    seoTitle: 'Chardham Yatra Package from Delhi 2027 | Safar Trails',
    seoDescription:
      'Book 10D/9N Chardham Yatra tour packages from Delhi covering Yamunotri, Gangotri, Kedarnath & Badrinath with Innova/Tempo, stays & registration from ₹24,999.',
    h1: 'Chardham Yatra Tour Packages from Delhi (2027)',
    badge: 'Ex-Delhi Pilgrimage',
    intro:
      'Begin your sacred Yamunotri, Gangotri, Kedarnath, and Badrinath pilgrimage with doorstep pickup from Delhi NCR. Safar Trails provides senior-friendly pacing, verified clean stays, mandatory Uttarakhand Yatra registration assistance, Kedarnath helicopter/pony coordination, and experienced mountain drivers.',
    distanceAndTime: 'Delhi → Haridwar → Barkot → Uttarkashi → Guptkashi → Badrinath (10D/9N)',
    transportOptions: [
      'Private AC Sedan / Ertiga / Innova Crysta from Delhi NCR or Haridwar',
      '9, 12 & 17-seater pushback Tempo Traveller for family & senior-citizen groups',
      'Kedarnath helicopter shuttle & VIP darshan coordination assistance',
    ],
    startingPrice: 24999,
    idealDuration: '10 to 12 Days',
    packageFilter: (pkg) =>
      pkg.destinationSlug === 'chardham-yatra' || pkg.slug.includes('chardham'),
    faqs: [
      {
        question: 'What is the cost of a Chardham Yatra package from Delhi in 2027?',
        answer:
          'A complete 10D/9N Ex-Delhi/Haridwar Chardham Yatra package starts at ₹24,999 per person for standard stays and shared/group Tempo, and ₹39,999+ per person for luxury Innova Crysta stays.',
      },
      {
        question: 'Does Safar Trails assist with official Chardham Yatra biometric registration?',
        answer:
          'Yes, our pilgrimage desk assists every traveller with official Uttarakhand Tourism Chardham Yatra registration before departure.',
      },
    ],
  },
];
