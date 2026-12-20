/**
 * Central Event Configuration (Single Source of Truth)
 * ----------------------------------------------------
 * Update family names, event date, timings, venue address, ceremony details,
 * sharing copy, and music settings here.
 */

const venueTitle = 'Gangasthan Phase 2';
const venueAddressLines = [
  'Near Uttara Tirupati,',
  'Beside Prashanth Meadows,',
  'Nizamabad, Telangana – 503003.',
];
const venueFullAddress = [
  'Gangasthan Phase 2,',
  ...venueAddressLines,
].join('\n');
const venueSingleLineAddress = [
  'Gangasthan Phase 2,',
  ...venueAddressLines,
].join(' ');
const venueSearchQuery =
  'Gangasthan Phase 2, Near Uttara Tirupati, Beside Prashanth Meadows, Nizamabad, Telangana 503003';

export const eventDetails = {
  event: {
    title: 'GRIHA PRAVESHAM',
    subtitle: 'Housewarming Ceremony',
    teluguTitle: 'గృహ ప్రవేశం',
    teluguSubtitle: 'గృహ ప్రవేశ మహోత్సవం',
    invocation: '॥ శ్రీ గణేశాయ నమః ॥',
    welcomeLine: 'Welcome to Our New Beginning',
    taglineTop: 'With the Divine Blessings of the Almighty',
    taglineInvite: 'We Cordially Invite You to Our',
    newHomeLines: [
      'A New Home,',
      'A New Beginning,',
      'A Lifetime of Beautiful Memories.',
    ],
    hostedBy: 'Tatikonda & Muthyala Families',
  },

  family: {
    members: [
      'Tatikonda Suresh',
      'Tatikonda Vimala',
      'Tatikonda Navaneeth',
      'Muthyala Amaranth',
      'Muthyala Mounika',
    ],
    groups: [
      {
        id: 'tatikonda-parents',
        text: 'Tatikonda Suresh & Tatikonda Vimala',
      },
      {
        id: 'tatikonda-navaneeth',
        text: 'Tatikonda Navaneeth',
      },
      {
        id: 'muthyala-family',
        text: 'Muthyala Amaranth & Muthyala Mounika',
      },
    ],
    closingMembers: [
      'Tatikonda Suresh',
      'Tatikonda Vimala',
      'Tatikonda Navaneeth',
      'Muthyala Amaranth',
      'Muthyala Mounika',
    ],
    closingSignature: 'Tatikonda & Muthyala Families',
    teluguThanks: '🙏 ధన్యవాదాలు 🙏',
  },

  schedule: {
    // ISO date (YYYY-MM-DD) in Asia/Kolkata timezone
    isoDate: '2026-12-23',
    displayDate: '23rd December 2026',
    displayDateFull: 'Wednesday, 23rd December 2026',
    displayDay: 'Wednesday',
    medallionDate: '23 • DECEMBER • 2026',
    timezone: 'Asia/Kolkata',
    /**
     * Optional Muhurtham timing.
     * Leave empty ('') until finalised — UI avoids displaying unconfirmed timings.
     * Example once confirmed:
     *   muhurthamTime: '08:45 AM IST',
     *   muhurthamTime24h: '08:45',
     *   muhurthamEndTime24h: '12:30',
     */
    muhurthamTime: '',
    muhurthamTime24h: '',
    muhurthamEndTime24h: '',
  },

  venue: {
    heading: 'VENUE',
    name: venueTitle,
    addressLines: venueAddressLines,
    fullAddress: venueFullAddress,
    singleLineAddress: venueSingleLineAddress,
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      venueSearchQuery
    )}`,
    /**
     * Optional verified Google Maps embed iframe URL.
     * Leave empty ('') until a verified embed pin is supplied.
     */
    mapEmbedUrl: '',
  },

  invitationMessages: {
    english:
      'With immense joy and gratitude, we cordially invite you and your family to grace the auspicious occasion of our Griha Pravesham. Your presence, love and blessings will make this beautiful new beginning even more special and memorable.',
    telugu:
      'శ్రీ గణేశుని ఆశీస్సులతో మా నూతన గృహ ప్రవేశ మహోత్సవానికి మీరు కుటుంబ సమేతంగా విచ్చేసి మమ్ములను ఆశీర్వదించవలసిందిగా సాదరంగా ఆహ్వానిస్తున్నాము.',
    closingHeading: 'Your Presence Is Our Greatest Blessing',
    closingSubheading:
      'A house becomes a home when it is filled with love, laughter and the blessings of our loved ones.',
    closingParagraph:
      'We eagerly look forward to celebrating this beautiful occasion with you and your family.',
    closingNote: 'With Love & Gratitude',
  },

  /**
   * All 11 Auspicious Ceremonies in exact traditional sequence.
   * Keep `time: ''` empty until actual ceremony timings are confirmed;
   * timings remain hidden on cards while empty.
   */
  ceremonies: [
    {
      number: '01',
      key: 'ganapathi-pooja',
      englishName: 'Ganapathi Pooja',
      teluguName: 'గణపతి పూజ',
      description:
        'Seeking the blessings of Lord Ganesha for an auspicious beginning and the removal of obstacles.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #FFF7E8 0%, #FFE6C2 100%)',
        border: '#E88C24',
        accent: '#801B40',
        badgeBg: '#801B40',
        badgeText: '#F8E7A1',
        titleColor: '#801B40',
        subColor: '#A65410',
      },
    },
    {
      number: '02',
      key: 'punyahavachanam',
      englishName: 'Punyahavachanam',
      teluguName: 'పుణ్యాహవాచనం',
      description:
        'A sacred purification ritual invoking divine blessings and sanctifying the new home.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #F0FAFA 0%, #D9F0F0 100%)',
        border: '#006D77',
        accent: '#006D77',
        badgeBg: '#006D77',
        badgeText: '#FFF8E7',
        titleColor: '#004E56',
        subColor: '#006D77',
      },
    },
    {
      number: '03',
      key: 'vastu-pooja',
      englishName: 'Vastu Pooja',
      teluguName: 'వాస్తు పూజ',
      description:
        'Offering prayers for peace, positivity, harmony and prosperity in the new home.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #EFF9F4 0%, #D8EFE4 100%)',
        border: '#064E3B',
        accent: '#064E3B',
        badgeBg: '#064E3B',
        badgeText: '#F8E7A1',
        titleColor: '#064E3B',
        subColor: '#9C6D14',
      },
    },
    {
      number: '04',
      key: 'navagraha-pooja',
      englishName: 'Navagraha Pooja',
      teluguName: 'నవగ్రహ పూజ',
      description:
        'Seeking the blessings of the nine celestial deities for wellbeing and harmony.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #F2F3FC 0%, #E8DDF5 100%)',
        border: '#183B75',
        accent: '#183B75',
        badgeBg: '#183B75',
        badgeText: '#F8E7A1',
        titleColor: '#183B75',
        subColor: '#512B81',
      },
    },
    {
      number: '05',
      key: 'griha-pravesham',
      englishName: 'Griha Pravesham',
      teluguName: 'గృహ ప్రవేశం',
      description:
        'Auspiciously entering the new home with prayers, happiness and divine blessings.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #F6EFFC 0%, #F7D8E4 100%)',
        border: '#512B81',
        accent: '#512B81',
        badgeBg: '#512B81',
        badgeText: '#F8E7A1',
        titleColor: '#512B81',
        subColor: '#801B40',
      },
    },
    {
      number: '06',
      key: 'gopuja',
      englishName: 'Cow and Calf Entry – Gopuja',
      teluguName: 'గోపూజ',
      description:
        'Welcoming the sacred cow and calf as a traditional symbol of prosperity and divine blessings.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #F4FAF4 0%, #FFF1D6 100%)',
        border: '#064E3B',
        accent: '#E88C24',
        badgeBg: '#064E3B',
        badgeText: '#FFF8E7',
        titleColor: '#064E3B',
        subColor: '#B86614',
      },
    },
    {
      number: '07',
      key: 'paalu-ponginchadam',
      englishName: 'Milk Boiling Ceremony',
      teluguName: 'పాలు పొంగించడం',
      description:
        'Traditionally boiling milk until it overflows, symbolising abundance, happiness and prosperity.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #FFF7EC 0%, #FBE1D0 100%)',
        border: '#C98E7D',
        accent: '#E88C24',
        badgeBg: '#A64B2A',
        badgeText: '#FFF8E7',
        titleColor: '#8D3B1E',
        subColor: '#C26717',
      },
    },
    {
      number: '08',
      key: 'satyanarayana-vratham',
      englishName: 'Satyanarayana Swamy Vratham',
      teluguName: 'శ్రీ సత్యనారాయణ స్వామి వ్రతం',
      description:
        'Offering prayers to Lord Satyanarayana for peace, happiness and family wellbeing.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #FDF0F5 0%, #F7D8E4 100%)',
        border: '#C52C72',
        accent: '#801B40',
        badgeBg: '#801B40',
        badgeText: '#F8E7A1',
        titleColor: '#801B40',
        subColor: '#C52C72',
      },
    },
    {
      number: '09',
      key: 'homam',
      englishName: 'Homam / Havan',
      teluguName: 'హోమం',
      description:
        'A sacred fire ritual performed with prayers and offerings for divine blessings.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #FFF2EA 0%, #FBDCCE 100%)',
        border: '#801B40',
        accent: '#E88C24',
        badgeBg: '#801B40',
        badgeText: '#FFF8E7',
        titleColor: '#801B40',
        subColor: '#BA5C10',
      },
    },
    {
      number: '10',
      key: 'poornahuthi',
      englishName: 'Poornahuthi',
      teluguName: 'పూర్ణాహుతి',
      description:
        'The concluding sacred offering marking the completion of the Homam.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #F3ECF9 0%, #FBE8C9 100%)',
        border: '#512B81',
        accent: '#B8860B',
        badgeBg: '#512B81',
        badgeText: '#F8E7A1',
        titleColor: '#512B81',
        subColor: '#9C6C14',
      },
    },
    {
      number: '11',
      key: 'ashirvachanam',
      englishName: 'Ashirvachanam',
      teluguName: 'ఆశీర్వచనం',
      description:
        'Receiving heartfelt blessings from priests and elders for a joyful and prosperous new beginning.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(155deg, #FDF1F6 0%, #E5F4EC 100%)',
        border: '#C98E7D',
        accent: '#064E3B',
        badgeBg: '#064E3B',
        badgeText: '#F7D8E4',
        titleColor: '#801B40',
        subColor: '#064E3B',
      },
    },
  ],

  music: {
    title: 'Traditional Background Music',
    src: './audio/background-music.mp3',
    defaultVolume: 0.35,
  },
};

export const eventConfig = eventDetails;
export default eventDetails;
