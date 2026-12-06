/**
 * ============================================================================
 * DIGITAL WEDDING INVITATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Groom: Vijaykrishna
 * Bride: Elakkiyadharani
 * Date: Sunday, 24 January 2027 (24-1-2027)
 *
 * Verses & quotes are drawn from classical Tamil cultural heritage
 * (Thirukkural, Kurunthogai 40, and traditional Mangala Vaazhthu).
 * Real-world details awaiting input remain marked with `$` placeholders.
 */
window.INVITE = {
  meta: {
    title: "Vijaykrishna & Elakkiyadharani — Wedding Invitation",
    description:
      "Wedding invitation of Vijaykrishna & Elakkiyadharani on Sunday, 24 January 2027. $VENUE_NAME, $CITY.",
    canonicalUrl: "",
    ogImage: "assets/preview.png",
    ogImageSvg: "assets/preview.svg",
    themeColor: "#4A0E1C",
  },

  theme: {
    colors: {
      maroon: "#4A0E1C",
      maroonDeep: "#2D0710",
      maroonRich: "#641729",
      gold: "#C9A24D",
      goldBright: "#E7CA7E",
      goldMuted: "#8F6D26",
      ivory: "#FBF6EC",
      ivorySoft: "#F3E8D3",
      saffron: "#D96B27",
      saffronGlow: "#F39A4A",
      ink: "#291015",
      inkMuted: "#5E3B42",
    },
    fonts: {
      display: "'Cormorant Garamond', 'Noto Serif Tamil', Georgia, serif",
      script: "'Great Vibes', 'Cormorant Garamond', cursive",
      body: "'Plus Jakarta Sans', 'Mukta Malar', system-ui, -apple-system, sans-serif",
      tamilDisplay: "'Noto Serif Tamil', 'Cormorant Garamond', serif",
      tamilBody: "'Mukta Malar', 'Noto Serif Tamil', system-ui, sans-serif",
    },
    radius: {
      sm: "8px",
      md: "16px",
      lg: "26px",
      pill: "999px",
    },
    shadow: {
      card: "0 18px 46px rgba(24, 4, 9, 0.28)",
      soft: "0 10px 28px rgba(45, 7, 16, 0.14)",
      glow: "0 0 32px rgba(201, 162, 77, 0.28)",
    },
  },

  couple: {
    groomFirst: "Vijaykrishna",
    groomFirstTa: "விஜய்கிருஷ்ணா",
    groomFull: "Vijaykrishna $GROOM_SURNAME",
    groomFullTa: "விஜய்கிருஷ்ணா $GROOM_SURNAME",
    brideFirst: "Elakkiyadharani",
    brideFirstTa: "இலக்கியதாரணி",
    brideFull: "Elakkiyadharani $BRIDE_SURNAME",
    brideFullTa: "இலக்கியதாரணி $BRIDE_SURNAME",
    monogram: "V ∞ E",
    monogramLeft: "V",
    monogramRight: "E",
    monogramMark: "∞",
    hashtag: "$HASHTAG",
  },

  parents: {
    groom: {
      en: "$GROOM_PARENTS",
      ta: "$GROOM_PARENTS",
    },
    bride: {
      en: "$BRIDE_PARENTS",
      ta: "$BRIDE_PARENTS",
    },
  },

  event: {
    name: {
      en: "$EVENT_NAME",
      ta: "$EVENT_NAME",
    },
    // Date confirmed (24-1-2027); add THH:MM:SS+05:30 once exact start/end times are set.
    startIso: "2027-01-24",
    endIso: "",
    timezone: "$TIMEZONE",
    timezoneAbbr: "$TZ",
    dateDisplay: {
      en: "Sunday, 24 January 2027",
      ta: "ஞாயிறு, 24 ஜனவரி 2027",
    },
    timeDisplay: {
      en: "$START_TIME – $END_TIME ($TIMEZONE)",
      ta: "$START_TIME – $END_TIME ($TIMEZONE)",
    },
  },

  // Set enabled: true if a separate Ceremony / Muhurtham card is needed.
  ceremony: {
    enabled: false,
    title: {
      en: "$CEREMONY_NAME",
      ta: "$CEREMONY_NAME",
    },
    dateDisplay: {
      en: "Sunday, 24 January 2027",
      ta: "ஞாயிறு, 24 ஜனவரி 2027",
    },
    timeDisplay: {
      en: "$CEREMONY_TIME",
      ta: "$CEREMONY_TIME",
    },
    venueName: {
      en: "$CEREMONY_VENUE",
      ta: "$CEREMONY_VENUE",
    },
    note: {
      en: "$CEREMONY_NOTE",
      ta: "$CEREMONY_NOTE",
    },
  },

  venue: {
    name: {
      en: "$VENUE_NAME",
      ta: "$VENUE_NAME",
    },
    addressLine1: {
      en: "$VENUE_ADDRESS",
      ta: "$VENUE_ADDRESS",
    },
    cityLine: {
      en: "$VENUE_CITY_PIN",
      ta: "$VENUE_CITY_PIN",
    },
    cityShort: {
      en: "$CITY",
      ta: "$CITY",
    },
    lat: null,
    lng: null,
    mapsUrl: "",
    mapZoom: 16,
  },

  timeline: [
    {
      time: { en: "$TIMELINE_TIME_1", ta: "$TIMELINE_TIME_1" },
      title: { en: "$TIMELINE_LABEL_1", ta: "$TIMELINE_LABEL_1" },
      detail: { en: "$TIMELINE_DETAIL_1", ta: "$TIMELINE_DETAIL_1" },
    },
    {
      time: { en: "$TIMELINE_TIME_2", ta: "$TIMELINE_TIME_2" },
      title: { en: "$TIMELINE_LABEL_2", ta: "$TIMELINE_LABEL_2" },
      detail: { en: "$TIMELINE_DETAIL_2", ta: "$TIMELINE_DETAIL_2" },
    },
    {
      time: { en: "$TIMELINE_TIME_3", ta: "$TIMELINE_TIME_3" },
      title: { en: "$TIMELINE_LABEL_3", ta: "$TIMELINE_LABEL_3" },
      detail: { en: "$TIMELINE_DETAIL_3", ta: "$TIMELINE_DETAIL_3" },
    },
    {
      time: { en: "$TIMELINE_TIME_4", ta: "$TIMELINE_TIME_4" },
      title: { en: "$TIMELINE_LABEL_4", ta: "$TIMELINE_LABEL_4" },
      detail: { en: "$TIMELINE_DETAIL_4", ta: "$TIMELINE_DETAIL_4" },
    },
  ],

  compliments: [
    {
      en: "$COMPLIMENTS_1",
      ta: "$COMPLIMENTS_1",
    },
    {
      en: "$COMPLIMENTS_2",
      ta: "$COMPLIMENTS_2",
    },
    {
      en: "$COMPLIMENTS_3",
      ta: "$COMPLIMENTS_3",
    },
  ],

  music: {
    src: "assets/audio/theme.mp3",
    title: {
      en: "Mangala Nadaswaram & Veena",
      ta: "மங்கல நாதஸ்வரம் & வீணை இசை",
    },
  },

  copy: {
    en: {
      langLabel: "தமிழ்",
      langAria: "Switch language to Tamil",
      backToCover: "Cover",
      backToCoverAria: "Return to the cover page",
      loaderText: "Preparing your invitation",
      skipLoader: "Skip",
      coverEyebrow: "With Warm Blessings",
      coverGreetingNamed: "Dear {guest},",
      coverGreetingGeneric: "Dear Family & Friends,",
      coverInviteLine: "With the joy of both families, we warmly invite you to the {event} of",
      wedsWord: "weds",
      openInviteBtn: "Open Invitation",
      openInviteSub: "Tap to open the full invitation",
      blessingQuote:
        "“If domestic life possesses love and virtue, those are its true character and lasting reward.” — Thirukkural 45",
      blessingPrefix: "Cordially Invited By",
      andConnector: "&",
      parentsGroomRole: "Parents of {name}",
      parentsBrideRole: "Parents of {name}",
      inviteSentence:
        "request the honor of your gracious presence and blessings at the {event} of",
      verseTitle: "Kurunthogai 40 · Sangam Heritage",
      verseLines: [
        "Who were my mother and yours, and how were our fathers kin?",
        "How did the two of us ever come to know each other?",
        "Like rain pouring onto red earth, our loving hearts have blended as one.",
      ],
      verseQuote: "May you attain all sixteen blessings and live a grand, prosperous life.",
      storyEyebrow: "Tamil Heritage",
      storyTitle: "Where Two Homes Become One",
      storyParagraphs: [
        "In the timeless warmth of Tamil tradition, the glowing kuthuvilakku lamp, fresh jasmine garlands, and auspicious Nadaswaram melodies welcome two families into enduring kinship.",
        "Cherishing elders, guests, and graceful hospitality, {groom} and {bride} step forward together into a shared life blessed by loved ones.",
      ],
      storyQuote:
        "“To honor ancestors, the divine, guests, kin, and oneself is the noblest path of household life.” — Thirukkural 43",
      countdownEyebrow: "Counting Down To 24 January 2027",
      countdownTitle: "Until We Gather",
      countdownQuote:
        "May this auspicious day blossom gracefully with timeless music and shared joy.",
      countdownLabels: {
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
      },
      countdownLiveTitle: "Celebrating Today",
      countdownLiveSubtitle: "The lamps are lit, and the celebration has begun.",
      countdownPastTitle: "Thank You For Celebrating With Us",
      countdownPastSubtitle: "Your blessings and warmth remain our dearest memory.",
      detailsEyebrow: "Celebration Details",
      detailsTitle: "When & Where",
      detailsDateLabel: "Date",
      detailsTimeLabel: "Time",
      detailsVenueLabel: "Venue",
      directionsBtn: "Get Directions",
      timelineEyebrow: "Flow Of The Evening",
      timelineTitle: "Schedule",
      timelineQuote:
        "With unified thoughts and joined hearts, may every moment unfold in quiet grace.",
      venueEyebrow: "Venue",
      venueTitle: "Venue & Map",
      venueNote: "$VENUE_NOTE",
      openInMapsBtn: "Open in Google Maps",
      mapFallbackText: "$GOOGLE_MAPS_COORDINATES_OR_LINK",
      pullQuote:
        "“True auspiciousness is the grace of a virtuous home, adorned by warmth and blessed kinship.”",
      pullQuoteAttribution: "Thirukkural 60",
      actionsEyebrow: "Celebrate With Us",
      actionsTitle: "Directions & Share",
      shareBtn: "Share Invitation",
      shareCopied: "Invitation link copied!",
      shareTitle: "{groom} & {bride} — {event}",
      shareText:
        "You are warmly invited to the {event} of {groom} & {bride} on {date} in {city}.",
      complimentsHeading: "With best compliments from",
      footerClosing: "Welcome everyone with joy — may all attain peace, grace, and prosperity.",
      footerEasterHint: "Tap the crest to celebrate",
      musicPlayLabel: "Play background music",
      musicMuteLabel: "Mute background music",
    },

    /*
     * TAMIL COPY — CLASSICAL TAMIL CULTURAL VERSES & MANGALA VAAZHTHU
     */
    ta: {
      langLabel: "English",
      langAria: "Switch language to English",
      backToCover: "முகப்பு",
      backToCoverAria: "முகப்புப் பக்கத்திற்குத் திரும்புக",
      loaderText: "அழைப்பிதழ் தயாராகிறது",
      skipLoader: "தவிர்",
      coverEyebrow: "விநாயகர் துணை · நல்வாழ்த்துகளுடன்",
      coverGreetingNamed: "அன்பார்ந்த {guest} அவர்களுக்கு,",
      coverGreetingGeneric: "அன்பார்ந்த உறவினர்கள் & நண்பர்களுக்கு,",
      coverInviteLine: "இரு குடும்பத்தாரும் மகிழ்வுடன் அழைக்கும் {event}",
      wedsWord: "∞",
      openInviteBtn: "அழைப்பிதழைத் திறக்கவும்",
      openInviteSub: "முழு அழைப்பிதழைக் காணத் தட்டவும்",
      blessingQuote: "“அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை பண்பும் பயனும் அது.” — திருக்குறள் 45",
      blessingPrefix: "அன்புடன் அழைப்பவர்கள்",
      andConnector: "மற்றும்",
      parentsGroomRole: "{name} அவர்களின் பெற்றோர்",
      parentsBrideRole: "{name} அவர்களின் பெற்றோர்",
      inviteSentence:
        "தாங்கள் குடும்பத்துடன் வருகை தந்து சிறப்பித்திட அன்புடன் அழைக்கிறோம்:",
      verseTitle: "குறுந்தொகை 40 · செம்புலப்பெயனீரார்",
      verseLines: [
        "யாயும் ஞாயும் யாராகியரோ எந்தையும் நுந்தையும் எம்முறைக் கேளிர்",
        "யானும் நீயும் எவ்வழி அறிதும்",
        "செம்புலப் பெயல்நீர் போல அன்புடை நெஞ்சம் தாம் கலந்தனவே.",
      ],
      verseQuote: "பதினாறும் பெற்றுப் பெருவாழ்வு வாழ்க!",
      storyEyebrow: "தமிழர் மரபு",
      storyTitle: "இரு இல்லங்கள் இணையும் மங்கலப் பயணம்",
      storyParagraphs: [
        "குத்துவிளக்கின் மங்கலச் சுடரும், நறுமண மல்லிகையும், இனிய நாதஸ்வர இசையும் சூழ இரு குடும்பங்களின் அன்பும் மதிப்பும் ஒரே இல்லமாய் இணைகின்றன.",
        "தென்புலத்தார், தெய்வம், விருந்தினர் மற்றும் சுற்றம் போற்றும் நல்நெறியில் {groom} மற்றும் {bride} தங்கள் புதிய வாழ்க்கைப் பயணத்தைத் தொடங்குகின்றனர்.",
      ],
      storyQuote:
        "“தென்புலத்தார் தெய்வம் விருந்தொக்கல் தானென்றாங்கு ஐம்புலத்தாறு ஓம்பல் தலை.” — திருக்குறள் 43",
      countdownEyebrow: "24 ஜனவரி 2027 நோக்கி",
      countdownTitle: "நாம் கூடும் நன்நாள்",
      countdownQuote: "செந்தமிழும் மங்கல இசையும் சூழ, இந்த நன்நாள் இனிதே சிறக்கட்டும்!",
      countdownLabels: {
        days: "நாட்கள்",
        hours: "மணி",
        minutes: "நிமிடம்",
        seconds: "விநாடி",
      },
      countdownLiveTitle: "இன்று கொண்டாட்ட நாள்",
      countdownLiveSubtitle: "மங்கல விளக்குகள் ஏற்றப்பட்டு விழா இனிதே தொடங்கியது.",
      countdownPastTitle: "வந்து சிறப்பித்தமைக்கு மிக்க நன்றி",
      countdownPastSubtitle: "உங்கள் வாழ்த்துகளும் அன்பும் எங்கள் நெஞ்சில் என்றும் நிலைத்திருக்கும்.",
      detailsEyebrow: "விழா விவரங்கள்",
      detailsTitle: "நாளும் இடமும்",
      detailsDateLabel: "நாள்",
      detailsTimeLabel: "நேரம்",
      detailsVenueLabel: "இடம்",
      directionsBtn: "வழித்தடம் காண்க",
      timelineEyebrow: "நிகழ்வுகள்",
      timelineTitle: "நிகழ்ச்சி நிரல்",
      timelineQuote:
        "ஒருமித்த சிந்தனையோடு இரு மனங்கள் இணைந்து, ஒவ்வொரு தருணமும் மங்கலமாய் மலரட்டும்.",
      venueEyebrow: "மண்டபம்",
      venueTitle: "இடம் & வரைபடம்",
      venueNote: "$VENUE_NOTE",
      openInMapsBtn: "கூகுள் மேப்பில் திறக்கவும்",
      mapFallbackText: "$GOOGLE_MAPS_COORDINATES_OR_LINK",
      pullQuote: "“மங்கலம் என்ப மனைமாட்சி மற்றுஅதன் நன்கலம் நன்மக்கட் பேறு.”",
      pullQuoteAttribution: "திருக்குறள் 60",
      actionsEyebrow: "அன்புடன் அழைக்கிறோம்",
      actionsTitle: "வழித்தடம் & பகிர்வு",
      shareBtn: "அழைப்பிதழைப் பகிர்க",
      shareCopied: "அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது!",
      shareTitle: "{groom} & {bride} — {event}",
      shareText:
        "{date} அன்று {city}-ல் நடைபெறும் {groom} & {bride} {event} விழாவிற்கு அன்புடன் அழைக்கிறோம்.",
      complimentsHeading: "நல்வாழ்த்துகளுடன்",
      footerClosing: "எல்லாரும் வருக! எல்லா நலமும் பெறுக!",
      footerEasterHint: "மலர் தூவச் சின்னத்தைத் தட்டவும்",
      musicPlayLabel: "பின்னணி இசையை இயக்கவும்",
      musicMuteLabel: "இசையை நிறுத்தவும்",
    },
  },

  dummyFields: [
    "meta.canonicalUrl",
    "couple.groomFull ($GROOM_SURNAME)",
    "couple.brideFull ($BRIDE_SURNAME)",
    "couple.monogram (confirm initials)",
    "couple.hashtag ($HASHTAG)",
    "parents.groom ($GROOM_PARENTS)",
    "parents.bride ($BRIDE_PARENTS)",
    "event.name ($EVENT_NAME)",
    "event.startIso (exact start time)",
    "event.endIso (exact end time)",
    "event.timezone ($TIMEZONE)",
    "event.timeDisplay ($START_TIME - $END_TIME)",
    "ceremony",
    "venue.name ($VENUE_NAME)",
    "venue.addressLine1 ($VENUE_ADDRESS)",
    "venue.cityLine ($VENUE_CITY_PIN)",
    "venue.lat / venue.lng / mapsUrl",
    "copy.venueNote ($VENUE_NOTE)",
    "timeline",
    "compliments",
    "music.src",
  ],
};
