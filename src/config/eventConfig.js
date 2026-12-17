/**
 * Central Event Configuration
 * ---------------------------
 * Update event details, ceremony timings, venue coordinates, gallery images,
 * and music settings here without modifying any UI component code.
 */
export const eventConfig = {
  event: {
    title: 'GRIHA PRAVESHAM',
    subtitle: 'Housewarming Ceremony',
    teluguTitle: 'గృహ ప్రవేశం',
    teluguSubtitle: 'గృహ ప్రవేశ మహోత్సవం',
    invocation: '॥ శ్రీ గణేశాయ నమః ॥',
    welcomeLine: 'Welcome to Our Auspicious New Beginning',
    taglineTop: 'With Divine Blessings',
    taglineInvite: 'We cordially invite you to celebrate',
    newHomeLine: 'Our New Home, Our New Beginning',
    hostedBy: 'Tatikonda Family',
  },

  family: {
    members: ['Tatikonda Suresh', 'Tatikonda Vimala', 'Tatikonda Navaneeth'],
    closingMembers: ['Tatikonda Suresh', 'Tatikonda Vimala', 'Navaneeth'],
    closingSignature: 'With love from the Tatikonda Family',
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
     * Leave empty ('') until finalised — UI will avoid displaying invented timings.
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
    name: 'Gangasthan Phase 1, Gangastan, Nizamabad, Telangana',
    fullAddress: 'Gangasthan Phase 1, Gangastan, Nizamabad, Telangana 503003',
    googleMapsUrl: 'https://maps.app.goo.gl/WM1rFkuUWTbhkmdC9',
    /**
     * Optional Google Maps embed iframe URL.
     * Leave empty ('') unless a verified Google Maps embed URL is provided.
     */
    mapEmbedUrl: '',
  },

  invitationMessages: {
    english:
      'With immense joy, gratitude and the blessings of the Almighty, we cordially invite you and your family to grace the auspicious occasion of our Griha Pravesham. Your presence and blessings will make our new beginning even more memorable.',
    telugu:
      'మా నూతన గృహ ప్రవేశ మహోత్సవానికి మీరు కుటుంబ సమేతంగా విచ్చేసి మమ్ములను ఆశీర్వదించవలసిందిగా సాదరంగా ఆహ్వానిస్తున్నాము.',
    closingHeading: 'Your Presence Is Our Greatest Blessing',
    closingSubheading:
      'Join us as we celebrate the beginning of a beautiful new chapter in our lives.',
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
        cardBg: 'linear-gradient(145deg, #FFF5E4 0%, #FFE4BE 100%)',
        border: '#E88C24',
        accent: '#801B40',
        badgeBg: '#801B40',
        badgeText: '#FFF8E7',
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
        cardBg: 'linear-gradient(145deg, #F0FAFA 0%, #E0F2F2 100%)',
        border: '#006D77',
        accent: '#006D77',
        badgeBg: '#006D77',
        badgeText: '#FFF8E7',
        titleColor: '#005058',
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
        cardBg: 'linear-gradient(145deg, #F0FAF6 0%, #DFF3EA 100%)',
        border: '#064E3B',
        accent: '#064E3B',
        badgeBg: '#064E3B',
        badgeText: '#F8E7A1',
        titleColor: '#064E3B',
        subColor: '#A67C24',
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
        cardBg: 'linear-gradient(145deg, #F3F2FC 0%, #E8DDF5 100%)',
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
        cardBg: 'linear-gradient(145deg, #F6EFFC 0%, #F7D8E4 100%)',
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
      englishName: 'Cow and Calf Entry (Gopuja)',
      teluguName: 'గోపూజ',
      description:
        'Welcoming the sacred cow and calf as a traditional symbol of prosperity and divine blessings.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(145deg, #F4FAF4 0%, #FFF3DC 100%)',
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
      englishName: 'Milk Boiling Ceremony (Paalu Ponginchadam)',
      teluguName: 'పాలు పొంగించడం',
      description:
        'Traditionally boiling milk until it overflows, symbolising abundance, happiness and prosperity.',
      time: '',
      theme: {
        cardBg: 'linear-gradient(145deg, #FFF7EC 0%, #FBE4D4 100%)',
        border: '#C98E7D',
        accent: '#E88C24',
        badgeBg: '#B85D38',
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
        cardBg: 'linear-gradient(145deg, #FDF0F5 0%, #F7D8E4 100%)',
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
        cardBg: 'linear-gradient(145deg, #FFF1EA 0%, #FCE0D2 100%)',
        border: '#801B40',
        accent: '#E88C24',
        badgeBg: '#801B40',
        badgeText: '#FFF8E7',
        titleColor: '#801B40',
        subColor: '#C26212',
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
        cardBg: 'linear-gradient(145deg, #F3ECF9 0%, #FBE9CF 100%)',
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
        cardBg: 'linear-gradient(145deg, #FDF1F6 0%, #E7F5EE 100%)',
        border: '#C98E7D',
        accent: '#064E3B',
        badgeBg: '#064E3B',
        badgeText: '#F7D8E4',
        titleColor: '#801B40',
        subColor: '#064E3B',
      },
    },
  ],

  /**
   * Home Photo Gallery Slots.
   * Place actual WebP/AVIF/JPG photographs in `public/images/home/` and set `src`
   * (e.g. './images/home/front-elevation.webp').
   * Empty slots (`src: ''`) are clearly marked as temporary placeholders;
   * set `hideEmptySlots: true` to hide unpopulated slots completely.
   */
  gallery: {
    title: 'A Glimpse of Our New Home',
    teluguTitle: 'మా నూతన గృహం',
    hideEmptySlots: false,
    photos: [
      {
        id: 'front-elevation',
        label: 'Front Elevation of the House',
        teluguLabel: 'గృహ ముందు భాగం',
        src: '',
        alt: 'Front elevation of the Tatikonda Family new home',
      },
      {
        id: 'main-entrance',
        label: 'Main Entrance',
        teluguLabel: 'ప్రధాన ద్వారం',
        src: '',
        alt: 'Main entrance of the new home',
      },
      {
        id: 'living-room',
        label: 'Living Room',
        teluguLabel: 'లివింగ్ రూమ్',
        src: '',
        alt: 'Living room interior',
      },
      {
        id: 'pooja-room',
        label: 'Pooja Room',
        teluguLabel: 'పూజా మందిరం',
        src: '',
        alt: 'Sacred pooja room',
      },
      {
        id: 'interiors',
        label: 'Beautiful Interiors',
        teluguLabel: 'అందమైన అంతర్గత అలంకరణ',
        src: '',
        alt: 'Interiors of the new home',
      },
      {
        id: 'decorations',
        label: 'Housewarming Decorations',
        teluguLabel: 'గృహప్రవేశ అలంకరణలు',
        src: '',
        alt: 'Traditional housewarming floral decorations',
      },
    ],
  },

  music: {
    title: 'Traditional Veena & Flute Instrumental',
    src: './audio/traditional-veena.wav',
    defaultVolume: 0.3,
  },
};
