export type Locale = 'en' | 'mr';

export type EventIcon = 'welcome' | 'godh' | 'games' | 'cake' | 'dinner';

export interface ProgrammeItem {
  id: string;
  icon: EventIcon;
  time: string;
  title: string;
  description: string;
}

export interface CalendarInfo {
  start: string;
  end: string;
  title: string;
  details: string;
  location: string;
}

export interface InviteContent {
  meta: { title: string };
  monogram: string;
  mother: string;
  father: string;
  surname: string;
  eyebrow: string;
  expecting: string;
  tagline: string;
  heroDate: string;
  scrollHint: string;
  family: {
    heading: string;
    note: string;
    maternalTitle: string;
    maternalNames: string[];
    paternalTitle: string;
    paternalNames: string[];
  };
  parents: {
    heading: string;
    subheading: string;
    momRole: string;
    momFacts: string[];
    dadRole: string;
    dadFacts: string[];
    babyTitle: string;
    babyStatus: string;
    progress: number;
    eta: string;
    surprise: string;
  };
  reveal: {
    heading: string;
    hint: string;
    tapToReveal: string;
    dateISO: string;
    day: string;
    weekday: string;
    monthYear: string;
    time: string;
    countdownIntro: string;
    todayIsTheDay: string;
    labels: { days: string; hours: string; minutes: string; seconds: string };
  };
  events: {
    heading: string;
    subheading: string;
    items: ProgrammeItem[];
    venueTitle: string;
    venueName: string;
    address: string;
    mapUrl: string;
    dressCodeTitle: string;
    dressCode: string;
    swatches: { name: string; color: string }[];
    openMap: string;
    addToCalendar: string;
    googleCalendar: string;
    rsvp: string;
    rsvpBy: string;
    calendar: CalendarInfo;
  };
  rsvp: { phone: string; message: string };
  wishes: {
    heading: string;
    text: string;
    button: string;
    message: string;
  };
  closing: {
    thankYou: string;
    line: string;
    signature: string;
    madeWithLove: string;
  };
  ui: {
    tapToOpen: string;
    youAreInvited: string;
    preloader: string;
    mute: string;
    unmute: string;
    language: string;
  };
}

const en: InviteContent = {
  meta: { title: 'Aarav & Riya Deshmukh — Godh Bharai & Baby Shower' },
  monogram: 'A·R',
  mother: 'Riya',
  father: 'Aarav',
  surname: 'Deshmukh',
  eyebrow: 'Together with our families',
  expecting: 'Our little blossom is on the way',
  tagline: 'Godh Bharai & Baby Shower',
  heroDate: 'Sunday · 17 January 2027 · 4:30 PM',
  scrollHint: 'Scroll',
  family: {
    heading: 'With Love & Blessings',
    note: 'With hearts full of joy, we invite you to shower our little blossom with love, laughter and blessings. Your presence will make our celebration complete.',
    maternalTitle: 'Maternal Family',
    maternalNames: ['Shri Prakash & Smt. Meena Kulkarni', 'Kavya & Siddharth Joshi'],
    paternalTitle: 'Paternal Family',
    paternalNames: ['Shri Mohan & Smt. Sunita Deshmukh', 'Rohit & Neha Deshmukh'],
  },
  parents: {
    heading: 'Meet the Parents-to-be',
    subheading: 'Two hearts, one little blossom',
    momRole: 'Mom-to-be',
    momFacts: ['Craving: mango ice cream', 'Loves: lullabies & lavender'],
    dadRole: 'Dad-to-be',
    dadFacts: ['Title: Chief Diaper Officer', 'Loves: terrible dad jokes'],
    babyTitle: 'Baby Deshmukh',
    babyStatus: 'Loading with love…',
    progress: 90,
    eta: 'Arriving March 2027',
    surprise: 'Boy or girl? A sweet surprise!',
  },
  reveal: {
    heading: 'Save the Date',
    hint: 'Scratch the heart to reveal the date',
    tapToReveal: 'Tap to reveal',
    dateISO: '2027-01-17T16:30:00+05:30',
    day: '17',
    weekday: 'Sunday',
    monthYear: 'January 2027',
    time: '4:30 PM onwards',
    countdownIntro: 'Counting down the moments until we celebrate',
    todayIsTheDay: 'Today is the day!',
    labels: { days: 'Days', hours: 'Hours', minutes: 'Mins', seconds: 'Secs' },
  },
  events: {
    heading: 'Celebration Programme',
    subheading: 'An afternoon of blessings, laughter and love',
    items: [
      { id: 'welcome', icon: 'welcome', time: '4:00 PM', title: 'Welcome & Blessings', description: 'Welcome drinks, warm hugs and blessings for the mother-to-be.' },
      { id: 'godh', icon: 'godh', time: '4:45 PM', title: 'Godh Bharai Ceremony', description: 'The traditional filling of the lap with blessings, fruits and sweets.' },
      { id: 'games', icon: 'games', time: '5:30 PM', title: 'Games & Memories', description: 'Guess the Baby Name, Memory Lane and sweet surprises.' },
      { id: 'cake', icon: 'cake', time: '6:30 PM', title: 'Cake Cutting & Photographs', description: 'Cut the cake and capture the day together.' },
      { id: 'dinner', icon: 'dinner', time: '7:15 PM', title: 'High Tea & Dinner', description: 'An evening of good food and good company.' },
    ],
    venueTitle: 'Venue',
    venueName: 'The Celestia Garden Lawns',
    address: 'Lane 5, Koregaon Park, Pune, Maharashtra 411001',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune',
    dressCodeTitle: 'Dress Code',
    dressCode: 'Blush, ivory & champagne',
    swatches: [
      { name: 'Blush', color: '#F6D9D3' },
      { name: 'Ivory', color: '#FFFAF2' },
      { name: 'Champagne', color: '#E3CB92' },
    ],
    openMap: 'View on Map',
    addToCalendar: 'Add to Calendar',
    googleCalendar: 'Google Calendar',
    rsvp: 'RSVP on WhatsApp',
    rsvpBy: 'Kindly RSVP by 10 January 2027',
    calendar: {
      start: '2027-01-17T16:30:00+05:30',
      end: '2027-01-17T20:30:00+05:30',
      title: 'Godh Bharai & Baby Shower — Aarav & Riya',
      details: 'Join us to shower our little blossom with love and blessings.',
      location: 'The Celestia Garden Lawns, Koregaon Park, Pune',
    },
  },
  rsvp: {
    phone: '919876543210',
    message: 'Hello Aarav & Riya! I will be joining your Godh Bharai & Baby Shower on 17 January 2027. 🌸',
  },
  wishes: {
    heading: 'Leave a Blessing for Baby',
    text: 'Send a warm wish or a sweet note for our little blossom. We will treasure every word.',
    button: 'Send a Blessing',
    message: 'Dear Aarav & Riya, sending lots of love and blessings for your little blossom! 💛',
  },
  closing: {
    thankYou: 'Thank You',
    line: "Can't wait to celebrate with you",
    signature: 'With love, Aarav & Riya',
    madeWithLove: 'Made with love',
  },
  ui: {
    tapToOpen: 'Tap to open',
    youAreInvited: 'You are invited',
    preloader: 'Preparing something beautiful…',
    mute: 'Mute music',
    unmute: 'Play music',
    language: 'Change language',
  },
};

const mr: InviteContent = {
  meta: { title: 'आरव आणि रिया देशमुख — गोदभराई आणि बेबी शॉवर' },
  monogram: 'आ·रि',
  mother: 'रिया',
  father: 'आरव',
  surname: 'देशमुख',
  eyebrow: 'आमच्या कुटुंबीयांसह',
  expecting: 'आमच्या घरी एक छोटीशी कळी उमलणार आहे',
  tagline: 'गोदभराई आणि बेबी शॉवर',
  heroDate: 'रविवार · १७ जानेवारी २०२७ · सायं. ४:३०',
  scrollHint: 'खाली पहा',
  family: {
    heading: 'प्रेम आणि आशीर्वादांसह',
    note: 'आनंदाने भरलेल्या मनाने, आमच्या छोट्या कळीवर प्रेम, हास्य आणि आशीर्वादांचा वर्षाव करण्यासाठी आपणास सप्रेम आमंत्रण. आपल्या उपस्थितीने आमचा आनंद द्विगुणित होईल.',
    maternalTitle: 'मातृपक्ष',
    maternalNames: ['श्री. प्रकाश व सौ. मीना कुलकर्णी', 'काव्या व सिद्धार्थ जोशी'],
    paternalTitle: 'पितृपक्ष',
    paternalNames: ['श्री. मोहन व सौ. सुनीता देशमुख', 'रोहित व नेहा देशमुख'],
  },
  parents: {
    heading: 'होणाऱ्या आई-बाबांना भेटा',
    subheading: 'दोन हृदये, एक छोटीशी कळी',
    momRole: 'होणारी आई',
    momFacts: ['आवड: आंब्याचे आईस्क्रीम', 'प्रिय: अंगाईगीते आणि लॅव्हेंडर'],
    dadRole: 'होणारे बाबा',
    dadFacts: ['पद: मुख्य डायपर अधिकारी', 'आवड: भन्नाट बाबा-विनोद'],
    babyTitle: 'बाळ देशमुख',
    babyStatus: 'प्रेमाने तयार होत आहे…',
    progress: 90,
    eta: 'मार्च २०२७ मध्ये आगमन',
    surprise: 'मुलगा की मुलगी? एक गोड सरप्राइज!',
  },
  reveal: {
    heading: 'तारीख राखून ठेवा',
    hint: 'तारीख पाहण्यासाठी हृदय खरडा',
    tapToReveal: 'पाहण्यासाठी स्पर्श करा',
    dateISO: '2027-01-17T16:30:00+05:30',
    day: '१७',
    weekday: 'रविवार',
    monthYear: 'जानेवारी २०२७',
    time: 'सायंकाळी ४:३० पासून',
    countdownIntro: 'आपल्या उत्सवाला उरलेले क्षण',
    todayIsTheDay: 'आजचा दिवस आपला आहे!',
    labels: { days: 'दिवस', hours: 'तास', minutes: 'मिनिटे', seconds: 'सेकंद' },
  },
  events: {
    heading: 'कार्यक्रम पत्रिका',
    subheading: 'आशीर्वाद, हास्य आणि प्रेमाची एक सुंदर संध्याकाळ',
    items: [
      { id: 'welcome', icon: 'welcome', time: 'सायं. ४:००', title: 'स्वागत आणि आशीर्वाद', description: 'स्वागत पेय, प्रेमळ भेटी आणि होणाऱ्या आईला आशीर्वाद.' },
      { id: 'godh', icon: 'godh', time: 'सायं. ४:४५', title: 'गोदभराई समारंभ', description: 'आशीर्वाद, फळे आणि मिठाईने ओटी भरण्याचा पारंपरिक विधी.' },
      { id: 'games', icon: 'games', time: 'सायं. ५:३०', title: 'खेळ आणि आठवणी', description: 'बाळाचे नाव ओळखा, आठवणींचा प्रवास आणि गोड आश्चर्ये.' },
      { id: 'cake', icon: 'cake', time: 'सायं. ६:३०', title: 'केक कापणे आणि छायाचित्रे', description: 'केक कापून हा दिवस एकत्र कॅमेऱ्यात टिपूया.' },
      { id: 'dinner', icon: 'dinner', time: 'सायं. ७:१५', title: 'चहापान आणि स्नेहभोजन', description: 'उत्तम जेवण आणि आपल्या माणसांची सोबत.' },
    ],
    venueTitle: 'स्थळ',
    venueName: 'द सेलेस्टिया गार्डन लॉन्स',
    address: 'लेन ५, कोरेगाव पार्क, पुणे, महाराष्ट्र ४११००१',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune',
    dressCodeTitle: 'पोशाख',
    dressCode: 'गुलाबी, आयव्हरी आणि शॅम्पेन रंग',
    swatches: [
      { name: 'गुलाबी', color: '#F6D9D3' },
      { name: 'आयव्हरी', color: '#FFFAF2' },
      { name: 'शॅम्पेन', color: '#E3CB92' },
    ],
    openMap: 'नकाशा पहा',
    addToCalendar: 'कॅलेंडरमध्ये जोडा',
    googleCalendar: 'गुगल कॅलेंडर',
    rsvp: 'व्हॉट्सअ‍ॅपवर कळवा',
    rsvpBy: 'कृपया १० जानेवारी २०२७ पर्यंत कळवावे',
    calendar: {
      start: '2027-01-17T16:30:00+05:30',
      end: '2027-01-17T20:30:00+05:30',
      title: 'गोदभराई आणि बेबी शॉवर — आरव आणि रिया',
      details: 'आमच्या छोट्या कळीवर प्रेम आणि आशीर्वादांचा वर्षाव करण्यासाठी या.',
      location: 'द सेलेस्टिया गार्डन लॉन्स, कोरेगाव पार्क, पुणे',
    },
  },
  rsvp: {
    phone: '919876543210',
    message: 'नमस्कार आरव आणि रिया! मी १७ जानेवारी २०२७ रोजी तुमच्या गोदभराई आणि बेबी शॉवरला नक्की येईन. 🌸',
  },
  wishes: {
    heading: 'बाळासाठी आशीर्वाद द्या',
    text: 'आमच्या छोट्या कळीसाठी एक गोड शुभेच्छा किंवा आशीर्वाद पाठवा. प्रत्येक शब्द आम्ही जपून ठेवू.',
    button: 'आशीर्वाद पाठवा',
    message: 'प्रिय आरव आणि रिया, तुमच्या छोट्या कळीसाठी भरभरून प्रेम आणि आशीर्वाद! 💛',
  },
  closing: {
    thankYou: 'धन्यवाद',
    line: 'आपल्यासोबत आनंद साजरा करण्यासाठी आतुर',
    signature: 'सप्रेम, आरव आणि रिया',
    madeWithLove: 'प्रेमाने बनवलेले',
  },
  ui: {
    tapToOpen: 'उघडण्यासाठी स्पर्श करा',
    youAreInvited: 'आपणास आमंत्रण',
    preloader: 'काहीतरी सुंदर तयार होत आहे…',
    mute: 'संगीत बंद करा',
    unmute: 'संगीत सुरू करा',
    language: 'भाषा बदला',
  },
};

export const invite: Record<Locale, InviteContent> = { en, mr };
