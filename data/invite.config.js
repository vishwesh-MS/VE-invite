/**
 * ============================================================================
 * DIGITAL WEDDING RECEPTION INVITATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit ONLY this file to customize the couple, parents, event timing, venue,
 * theme tokens, and bilingual copy (English & Tamil).
 *
 * Injection workflow:
 *   1. Replace any stand-in values below with your real details.
 *   2. Remove the corresponding dot-path from `dummyFields` at the bottom.
 *   3. Check the browser DevTools console on load to see remaining dummyFields.
 */
window.INVITE = {
  meta: {
    title: "Aravind & Keerthana — Wedding Reception Invitation",
    description:
      "With warm blessings from both families, join us on Sunday, 14 March 2027 at Sri Lakshmi Kalyana Mandapam, Madurai for the wedding reception of Aravind Karthikeyan & Keerthana Subramanian.",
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
    groomFirst: "Aravind",
    groomFirstTa: "அரவிந்த்",
    groomFull: "Aravind Karthikeyan",
    groomFullTa: "அரவிந்த் கார்த்திகேயன்",
    brideFirst: "Keerthana",
    brideFirstTa: "கீர்த்தனா",
    brideFull: "Keerthana Subramanian",
    brideFullTa: "கீர்த்தனா சுப்ரமணியன்",
    monogram: "A ❦ K",
    monogramLeft: "A",
    monogramRight: "K",
    monogramMark: "❦",
    hashtag: "#AravindWedsKeerthana",
  },

  parents: {
    groom: {
      en: "Mr. Karthikeyan & Mrs. Lalitha",
      ta: "திரு. கார்த்திகேயன் & திருமதி. லலிதா",
    },
    bride: {
      en: "Mr. Subramanian & Mrs. Revathi",
      ta: "திரு. சுப்ரமணியன் & திருமதி. ரேவதி",
    },
  },

  event: {
    name: {
      en: "Wedding Reception",
      ta: "திருமண வரவேற்பு",
    },
    startIso: "2027-03-14T18:30:00+05:30",
    endIso: "2027-03-14T21:30:00+05:30",
    timezone: "Asia/Kolkata",
    timezoneAbbr: "IST",
    dateDisplay: {
      en: "Sunday, 14 March 2027",
      ta: "ஞாயிறு, 14 மார்ச் 2027",
    },
    timeDisplay: {
      en: "6:30 PM to 9:30 PM IST",
      ta: "மாலை 6:30 முதல் இரவு 9:30 வரை",
    },
    dressCode: {
      en: "Festive traditional",
      ta: "பாரம்பரிய விழா உடை",
    },
  },

  // Set enabled: true to render a Muhurtham ceremony card before the Reception card.
  ceremony: {
    enabled: false,
    title: {
      en: "Muhurtham Ceremony",
      ta: "முகூர்த்த விழா",
    },
    dateDisplay: {
      en: "Sunday, 14 March 2027",
      ta: "ஞாயிறு, 14 மார்ச் 2027",
    },
    timeDisplay: {
      en: "7:30 AM to 9:00 AM IST",
      ta: "காலை 7:30 முதல் 9:00 வரை",
    },
    venueName: {
      en: "Sri Lakshmi Kalyana Mandapam",
      ta: "ஸ்ரீ லக்ஷ்மி கல்யாண மண்டபம்",
    },
    note: {
      en: "Followed by a traditional morning feast.",
      ta: "தொடர்ந்து காலை விருந்து உபசரிப்பு நடைபெறும்.",
    },
  },

  venue: {
    name: {
      en: "Sri Lakshmi Kalyana Mandapam",
      ta: "ஸ்ரீ லக்ஷ்மி கல்யாண மண்டபம்",
    },
    addressLine1: {
      en: "12 Temple Car Street",
      ta: "12, தேரோடும் வீதி",
    },
    cityLine: {
      en: "Madurai, Tamil Nadu 625001",
      ta: "மதுரை, தமிழ்நாடு 625001",
    },
    cityShort: {
      en: "Madurai",
      ta: "மதுரை",
    },
    lat: 9.9195,
    lng: 78.1193,
    mapZoom: 16,
  },

  timeline: [
    {
      time: { en: "6:30 PM", ta: "மாலை 6:30" },
      title: { en: "Guests arrive", ta: "விருந்தினர் வரவேற்பு" },
      detail: {
        en: "Warm sandalwood welcomes, jasmine garlands, and evening melodies.",
        ta: "சந்தனம், மல்லிகை மாலை மற்றும் மங்கல இசையுடன் இனிமையான வரவேற்பு.",
      },
    },
    {
      time: { en: "7:00 PM", ta: "மாலை 7:00" },
      title: { en: "Couple's entrance", ta: "மணமக்கள் வருகை" },
      detail: {
        en: "{groom} and {bride} step onto the mandapam stage amid warm blessings.",
        ta: "பெரியோர்களின் ஆசியுடன் மணமக்கள் {groom} மற்றும் {bride} மேடைக்கு வருகை தருகிறார்கள்.",
      },
    },
    {
      time: { en: "7:30 PM", ta: "மாலை 7:30" },
      title: { en: "Blessings and photographs", ta: "வாழ்த்துகளும் புகைப்படங்களும்" },
      detail: {
        en: "Share your warm wishes, laughter, and timeless portraits together.",
        ta: "மணமக்களை நேரில் வாழ்த்தி இனிய நினைவுப் படங்கள் எடுத்து மகிழும் தருணம்.",
      },
    },
    {
      time: { en: "8:00 PM", ta: "இரவு 8:00" },
      title: { en: "Dinner", ta: "இரவு விருந்து" },
      detail: {
        en: "A traditional South Indian festive feast served on a banana leaf.",
        ta: "வாழை இலையில் அறுசுவை நிறைந்த பாரம்பரியத் தென்னிந்திய விருந்து.",
      },
    },
    {
      time: { en: "9:30 PM", ta: "இரவு 9:30" },
      title: { en: "Farewell", ta: "மங்கல நிறைவு" },
      detail: {
        en: "Sweet thamboolam bags and heartfelt gratitude for gracing our evening.",
        ta: "மங்கலத் தாம்பூலத்துடன் உங்கள் வருகைக்கு மனமார்ந்த நன்றிகள்.",
      },
    },
  ],

  compliments: [
    {
      en: "Sri S. Natarajan & Family, Madurai",
      ta: "திரு. எஸ். நடராஜன் குடும்பத்தினர், மதுரை",
    },
    {
      en: "Smt. Meenakshi Sundaram & Family, Tiruchirappalli",
      ta: "திருமதி. மீனாட்சி சுந்தரம் குடும்பத்தினர், திருச்சிராப்பள்ளி",
    },
    {
      en: "Sri V. Balasubramanian & Family, Chennai",
      ta: "திரு. வி. பாலசுப்ரமணியன் குடும்பத்தினர், சென்னை",
    },
  ],

  music: {
    src: "assets/audio/theme.mp3",
    title: {
      en: "Evening Nadaswaram & Veena",
      ta: "மாலை மங்கல இசை",
    },
  },

  copy: {
    en: {
      langLabel: "தமிழ்",
      langAria: "Switch language to Tamil",
      backToCover: "Cover",
      backToCoverAria: "Return to the cover page",
      scrollHint: "Scroll to explore",
      loaderText: "Preparing your invitation",
      skipLoader: "Skip",
      coverEyebrow: "With Warm Blessings",
      coverGreetingNamed: "Dear {guest},",
      coverGreetingGeneric: "Dear Family & Friends,",
      coverInviteLine: "With the joy of both families, we warmly invite you to the {event} of",
      wedsWord: "weds",
      openInviteBtn: "Open Invitation",
      openInviteSub: "Tap to open the full invitation",
      blessingQuote: "May every lamp lit tonight brighten a lifetime of quiet kindness.",
      blessingPrefix: "Cordially Invited By",
      andConnector: "&",
      parentsGroomRole: "Parents of {name}",
      parentsBrideRole: "Parents of {name}",
      inviteSentence:
        "request the honor of your gracious presence and blessings at the {event} of",
      verseTitle: "Sacred Promise",
      verseLines: [
        "Two quiet rivers learn the same gentle song,",
        "Two homes widen to hold one shared dawn,",
        "One steady light walks with them all life long.",
      ],
      verseQuote: "Where respect leads, affection deepens into home.",
      storyEyebrow: "Our Evening",
      storyTitle: "Two Hearts, One Gracious Horizon",
      storyParagraphs: [
        "What began as respectful conversations between two families soon blossomed into an effortless understanding—rooted in shared values, quiet humor, and a love for unhurried evenings.",
        "On an auspicious March evening in Madurai, beneath the glow of brass lamps and familiar melodies, {groom} and {bride} step forward together to celebrate a bond strengthened by family.",
      ],
      storyQuote: "True companionship is built in gentle moments remembered forever.",
      countdownEyebrow: "Counting Down To Dusk",
      countdownTitle: "Until We Gather",
      countdownQuote: "Every passing hour brings dear faces closer to one table.",
      countdownLabels: {
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
      },
      countdownLiveTitle: "Celebrating Today",
      countdownLiveSubtitle: "The lamps are lit, and the mandapam awaits your warm presence.",
      countdownPastTitle: "Thank You For Celebrating With Us",
      countdownPastSubtitle: "Your blessings and warmth remain the brightest memory of our evening.",
      detailsEyebrow: "Celebration Details",
      detailsTitle: "When & Where",
      detailsDateLabel: "Date",
      detailsTimeLabel: "Time",
      detailsVenueLabel: "Venue",
      detailsDressLabel: "Dress Code",
      directionsBtn: "Get Directions",
      timelineEyebrow: "Flow Of The Evening",
      timelineTitle: "Evening Schedule",
      timelineQuote: "An unhurried evening woven with music, blessings, and shared laughter.",
      venueEyebrow: "The Mandapam",
      venueTitle: "Venue & Map",
      venueNote: "Valet parking and wheelchair access are available at the main Temple Car Street entrance.",
      openInMapsBtn: "Open in Google Maps",
      mapFallbackText: "Interactive map preview is unavailable right now. Use the button below for turn-by-turn directions.",
      pullQuote: "“Two lives, one sacred courtyard—lit by family, laughter, and quiet grace.”",
      pullQuoteAttribution: "With gratitude for your presence",
      actionsEyebrow: "Celebrate With Us",
      actionsTitle: "Directions & Share",
      shareBtn: "Share Invitation",
      shareCopied: "Invitation link copied!",
      shareTitle: "{groom} & {bride} — {event}",
      shareText: "You are warmly invited to the {event} of {groom} & {bride} on {date} in {city}.",
      complimentsHeading: "With best compliments from",
      footerClosing: "Your presence is the finest blessing we could ask for.",
      footerEasterHint: "Tap the crest to celebrate",
      musicPlayLabel: "Play background music",
      musicMuteLabel: "Mute background music",
    },

    /*
     * TAMIL COPY — NATIVE-SPEAKER REVIEW RECOMMENDED
     * Written in respectful, natural formal-invitational Tamil; please have an elder
     * or native Tamil speaker review family honorifics and tone before sharing widely.
     */
    ta: {
      langLabel: "English",
      langAria: "Switch language to English",
      backToCover: "முகப்பு",
      backToCoverAria: "முகப்புப் பக்கத்திற்குத் திரும்புக",
      scrollHint: "கீழே பார்க்கவும்",
      loaderText: "அழைப்பிதழ் தயாராகிறது",
      skipLoader: "தவிர்",
      coverEyebrow: "நல்வாழ்த்துகளுடன்",
      coverGreetingNamed: "அன்பார்ந்த {guest} அவர்களுக்கு,",
      coverGreetingGeneric: "அன்பார்ந்த உறவினர்கள் & நண்பர்களுக்கு,",
      coverInviteLine: "இரு குடும்பத்தாரும் மகிழ்வுடன் அழைக்கும் {event}",
      wedsWord: "❦",
      openInviteBtn: "அழைப்பிதழைத் திறக்கவும்",
      openInviteSub: "முழு அழைப்பிதழைக் காணத் தட்டவும்",
      blessingQuote: "இன்று ஏற்றப்படும் ஒவ்வொரு சுடரும், வாழ்நாள் முழுமைக்கும் ஒளி தரட்டும்.",
      blessingPrefix: "அன்புடன் அழைப்பவர்கள்",
      andConnector: "மற்றும்",
      parentsGroomRole: "{name} அவர்களின் பெற்றோர்",
      parentsBrideRole: "{name} அவர்களின் பெற்றோர்",
      inviteSentence:
        "தாங்கள் குடும்பத்துடன் வருகை தந்து சிறப்பித்திட அன்புடன் அழைக்கிறோம்:",
      verseTitle: "மங்கல வாழ்த்து",
      verseLines: [
        "இரு நதிகள் ஒரே இனிய தாளத்தில் இணைவது போல,",
        "இரு இல்லங்கள் ஒரே விடியலை அன்புடன் ஏந்திட,",
        "ஒரே ஒளி இவர்களோடு வாழ்நாள் எல்லாம் தொடரட்டும்.",
      ],
      verseQuote: "மதிப்பும் அன்பும் இணையும் இடமே அழகிய இல்லமாகும்.",
      storyEyebrow: "நம் இனிய மாலை",
      storyTitle: "இரு இதயங்கள், ஒரே இனிய பயணம்",
      storyParagraphs: [
        "இரு குடும்பங்களின் மதிப்பும் மரியாதையும் நிறைந்த உரையாடலாய் தொடங்கிய உறவு, ஒரே சிந்தனையும் புன்னகையும் கொண்ட ஆழமான புரிதலாய் மலர்ந்தது.",
        "மதுரையின் மங்கல மார்ச் மாலைப் பொழுதில், குத்துவிளக்கு ஒளியிலும் இனிய இசையிலும் {groom} மற்றும் {bride} தங்களது புதிய பயணத்தை உங்கள் ஆசியுடன் கொண்டாடுகின்றனர்.",
      ],
      storyQuote: "நெஞ்சில் நிலைக்கும் மென்மையான தருணங்களே உண்மையான துணையை உருவாக்குகின்றன.",
      countdownEyebrow: "மங்கல வேளை நெருங்குகிறது",
      countdownTitle: "நாம் கூடும் தருணம்",
      countdownQuote: "கடக்கும் ஒவ்வொரு மணித்துளியும் நம் அன்பர்களை அருகில் கொண்டு வருகிறது.",
      countdownLabels: {
        days: "நாட்கள்",
        hours: "மணி",
        minutes: "நிமிடம்",
        seconds: "விநாடி",
      },
      countdownLiveTitle: "இன்று கொண்டாட்ட நாள்",
      countdownLiveSubtitle: "மங்கல விளக்குகள் ஏற்றப்பட்டு, மண்டபம் உங்கள் வருகைக்காகக் காத்திருக்கிறது.",
      countdownPastTitle: "வந்து சிறப்பித்தமைக்கு மிக்க நன்றி",
      countdownPastSubtitle: "உங்கள் வாழ்த்துகளும் அன்பும் எங்கள் மாலையின் மிக அழகிய நினைவாகும்.",
      detailsEyebrow: "விழா விவரங்கள்",
      detailsTitle: "நாளும் இடமும்",
      detailsDateLabel: "நாள்",
      detailsTimeLabel: "நேரம்",
      detailsVenueLabel: "இடம்",
      detailsDressLabel: "உடை",
      directionsBtn: "வழித்தடம் காண்க",
      timelineEyebrow: "மாலை நிகழ்வுகள்",
      timelineTitle: "நிகழ்ச்சி நிரல்",
      timelineQuote: "இசை, ஆசி மற்றும் இனிய உரையாடல்களால் நெய்யப்பட்ட மாலைப் பொழுது.",
      venueEyebrow: "மண்டபம்",
      venueTitle: "இடம் & வரைபடம்",
      venueNote: "பிரதான தேரோடும் வீதி நுழைவாயிலில் வாகன நிறுத்தம் மற்றும் சக்கர நாற்காலி வசதி உள்ளது.",
      openInMapsBtn: "கூகுள் மேப்பில் திறக்கவும்",
      mapFallbackText: "வரைபடத்தை நேரடியாகக் காண இயலவில்லை எனில், கீழே உள்ள பொத்தானைத் தட்டவும்.",
      pullQuote: "“இரு உயிர்கள், ஒரே மங்கல முற்றம்—குடும்பத்தின் அன்பாலும் புன்னகையாலும் ஒளிர்கிறது.”",
      pullQuoteAttribution: "உங்கள் வருகைக்கு மனமார்ந்த நன்றியுடன்",
      actionsEyebrow: "அன்புடன் அழைக்கிறோம்",
      actionsTitle: "வழித்தடம் & பகிர்வு",
      shareBtn: "அழைப்பிதழைப் பகிர்க",
      shareCopied: "அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது!",
      shareTitle: "{groom} & {bride} — {event}",
      shareText: "{date} அன்று {city}-ல் நடைபெறும் {groom} & {bride} {event} விழாவிற்கு அன்புடன் அழைக்கிறோம்.",
      complimentsHeading: "நல்வாழ்த்துகளுடன்",
      footerClosing: "தங்கள் வருகையே எங்கள் இல்லம் பெறும் மிகச் சிறந்த ஆசி.",
      footerEasterHint: "மலர் தூவச் சின்னத்தைத் தட்டவும்",
      musicPlayLabel: "பின்னணி இசையை இயக்கவும்",
      musicMuteLabel: "இசையை நிறுத்தவும்",
    },
  },

  /*
   * DEVELOPER CHECKLIST — STAND-IN FIELDS REMAINING
   * Remove each path once replaced with final verified details.
   */
  dummyFields: [
    "meta.canonicalUrl",
    "couple.groomFirst",
    "couple.groomFull",
    "couple.brideFirst",
    "couple.brideFull",
    "couple.monogram",
    "couple.hashtag",
    "parents.groom",
    "parents.bride",
    "event.startIso",
    "event.endIso",
    "event.dateDisplay",
    "event.timeDisplay",
    "venue.name",
    "venue.addressLine1",
    "venue.cityLine",
    "venue.lat",
    "venue.lng",
    "timeline",
    "compliments",
    "music.src",
    "copy.ta (needs native-speaker review)",
  ],
};
