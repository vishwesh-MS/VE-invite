/**
 * ============================================================================
 * DIGITAL WEDDING INVITATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Transcribed & verified from the physical Wedding Invitation:
 *   - Invocation: Sri Muneeswaran Thunai
 *   - Groom: V. Vijay Krishna, B.Tech. (S/o Mr. K. Veeramoorthy & Mrs. V. Nanammal)
 *   - Bride: E. Elakkiyadharani, B.Com., MBA. (D/o Mr. P. Elango & Mrs. E. Latha)
 *   - Date & Time: Sunday, 24 January 2027, 7:30 AM – 9:00 AM IST
 *   - Venue: Arulmigu Muthamizh Murugavel Temple, Sindhu Nagar,
 *            Mannivakkam Extension, Chennai - 600 048
 *   - Compliments: Friends & Relatives
 */
window.INVITE = {
  meta: {
    title: "V. Vijay Krishna & E. Elakkiyadharani — Wedding Invitation",
    description:
      "Sri Muneeswaran Thunai. Request the honour of your presence on Sunday, 24 January 2027 (7:30 AM – 9:00 AM) at Arulmigu Muthamizh Murugavel Temple, Mannivakkam Extension, Chennai for the marriage of V. Vijay Krishna & E. Elakkiyadharani.",
    canonicalUrl: "",
    ogImage: "assets/preview.png",
    ogImageSvg: "assets/preview.svg",
    themeColor: "#14422D",
  },

  defaultTheme: "emerald-card",

  themes: window.INVITE_THEMES || {
    "emerald-card": {
      label: { en: "Emerald & Maroon", ta: "மரகதப் பச்சை" },
      swatch: "#14422D",
      colors: {
        maroon: "#14422D",
        maroonDeep: "#0B281B",
        maroonRich: "#1E583D",
        gold: "#C8A34B",
        goldBright: "#E7CC80",
        goldMuted: "#7E5E1D",
        ivory: "#FBF6EC",
        ivorySoft: "#F3EBD8",
        saffron: "#9A2635",
        saffronGlow: "#D96B27",
        ink: "#162A1F",
        inkMuted: "#42594C",
      },
    },
  },

  theme: {
    colors: {
      maroon: "#14422D",
      maroonDeep: "#0B281B",
      maroonRich: "#1E583D",
      gold: "#C8A34B",
      goldBright: "#E7CC80",
      goldMuted: "#7E5E1D",
      ivory: "#FBF6EC",
      ivorySoft: "#F3EBD8",
      saffron: "#9A2635",
      saffronGlow: "#D96B27",
      ink: "#162A1F",
      inkMuted: "#42594C",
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
      card: "0 18px 46px rgba(10, 26, 18, 0.28)",
      soft: "0 10px 28px rgba(16, 42, 31, 0.14)",
      glow: "0 0 32px rgba(200, 163, 75, 0.28)",
    },
  },

  couple: {
    groomFirst: "V. Vijay Krishna",
    groomFirstTa: "வி. விஜய் கிருஷ்ணா",
    groomFull: "V. Vijay Krishna",
    groomFullTa: "வி. விஜய் கிருஷ்ணா",
    groomQual: "B.Tech.",
    brideFirst: "E. Elakkiyadharani",
    brideFirstTa: "இ. இலக்கியதாரணி",
    brideFull: "E. Elakkiyadharani",
    brideFullTa: "இ. இலக்கியதாரணி",
    brideQual: "B.Com., MBA.",
    monogram: "V ∞ E",
    monogramLeft: "V",
    monogramRight: "E",
    monogramMark: "∞",
    hashtag: "#VijayKrishnaWedsElakkiyadharani",
  },

  parents: {
    groom: {
      en: "Mr. K. Veeramoorthy & Mrs. V. Nanammal",
      ta: "திரு. கே. வீரமூர்த்தி & திருமதி. வி. நானம்மாள்",
    },
    bride: {
      en: "Mr. P. Elango & Mrs. E. Latha",
      ta: "திரு. பி. இளங்கோ & திருமதி. ஈ. லதா",
    },
  },

  event: {
    name: {
      en: "Wedding",
      ta: "திருமணம்",
    },
    startIso: "2027-01-24T07:30:00+05:30",
    endIso: "2027-01-24T09:00:00+05:30",
    timezone: "Asia/Kolkata",
    timezoneAbbr: "IST",
    dateDisplay: {
      en: "Sunday, 24 January 2027",
      ta: "ஞாயிறு, 24 ஜனவரி 2027",
    },
    timeDisplay: {
      en: "7:30 AM – 9:00 AM IST",
      ta: "காலை 7:30 – 9:00 மணி",
    },
  },

  ceremony: {
    enabled: false,
  },

  venue: {
    name: {
      en: "Arulmigu Muthamizh Murugavel Temple",
      ta: "அருள்மிகு முத்தமிழ் முருகவேல் திருக்கோவில்",
    },
    addressLine1: {
      en: "Sindhu Nagar, Mannivakkam Extension",
      ta: "சிந்து நகர், மணிவாக்கம் விரிவாக்கம்",
    },
    cityLine: {
      en: "Chennai – 600 048",
      ta: "சென்னை – 600 048",
    },
    cityShort: {
      en: "Chennai",
      ta: "சென்னை",
    },
    lat: 12.8895,
    lng: 80.067,
    mapsQuery: "Arulmigu Muthamizh Murugavel Temple, Sindhu Nagar, Mannivakkam Extension, Chennai 600048",
    mapsUrl: "",
    mapZoom: 16,
  },

  music: {
    src: "assets/audio/theme.mp3",
    title: {
      en: "Instrumental Background Music",
      ta: "மங்கல இசை",
    },
  },

  copy: {
    en: {
      langLabel: "தமிழ்",
      langAria: "Switch language to Tamil",
      themeLabel: "Theme",
      themeAria: "Choose color theme",
      backToCover: "Cover",
      backToCoverAria: "Return to the cover page",
      loaderText: "Preparing your invitation",
      skipLoader: "Skip",
      coverEyebrow: "௨ · Sri Muneeswaran Thunai",
      coverBlessingSub: "ஸ்ரீ முனீஸ்வரன் துணை · பெரியோர்களின் நல்லாசியுடன்",
      coverTitleTop: "WEDDING",
      coverTitleScript: "Invitation",
      coverGreetingNamed: "Dear {guest},",
      coverGreetingGeneric: "Dear Family & Friends,",
      wedsWord: "&",
      openInviteBtn: "Open Invitation",
      blessingPrefix: "௨ · Sri Muneeswaran Thunai",
      blessingTitleLead: "An Invitation",
      blessingTitleScript: "from the Heart",
      blessingSub: "பெரியோர்களின் நல்லாசியுடன்",
      groomFamilyLabel: "Groom's Parents",
      brideFamilyLabel: "Bride's Parents",
      inviteSentence:
        "Request the honour of your presence with family and friends on the auspicious occasion of the marriage of our younger son",
      countdownEyebrow: "24 January 2027",
      countdownTitle: "Until We Gather",
      countdownQuote: "Your presence is the greatest blessing.",
      countdownLabels: {
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
      },
      countdownLiveTitle: "Celebrating Today",
      countdownLiveSubtitle: "Wishing the couple a joyful new beginning.",
      countdownPastTitle: "Thank You For Being With Us",
      countdownPastSubtitle: "Your warm wishes mean everything to us.",
      detailsEyebrow: "Wedding Details",
      detailsTitle: "When & Where",
      detailsDateLabel: "Date",
      detailsTimeLabel: "Time",
      detailsVenueLabel: "Venue",
      directionsBtn: "Get Directions",
      venueEyebrow: "Venue",
      venueTitle: "Location & Map",
      openInMapsBtn: "Open in Google Maps",
      mapFallbackText: "Use the button below to view directions on Google Maps.",
      pullQuote: "“One journey, shared in love and grace.”",
      actionsEyebrow: "With Warmth",
      actionsTitle: "Directions & Share",
      shareBtn: "Share Invitation",
      shareCopied: "Invitation link copied!",
      shareTitle: "{groom} & {bride} — Wedding Invitation",
      shareText:
        "You are warmly invited to the wedding of {groom} & {bride} on {date} at {venue}, {city}.",
      complimentsHeading: "With best compliments from",
      footerClosing: "We look forward to celebrating with you.",
      footerEasterHint: "Tap the crest to celebrate",
      musicPlayLabel: "Play background music",
      musicMuteLabel: "Mute background music",
    },

    ta: {
      langLabel: "English",
      langAria: "Switch language to English",
      themeLabel: "நிறம்",
      themeAria: "வண்ண அமைப்பைத் தேர்ந்தெடுக்கவும்",
      backToCover: "முகப்பு",
      backToCoverAria: "முகப்புப் பக்கத்திற்குத் திரும்புக",
      loaderText: "அழைப்பிதழ் தயாராகிறது",
      skipLoader: "தவிர்",
      coverEyebrow: "௨ · ஸ்ரீ முனீஸ்வரன் துணை",
      coverBlessingSub: "பெரியோர்களின் நல்லாசியுடன்",
      coverTitleTop: "திருமண",
      coverTitleScript: "அழைப்பிதழ்",
      coverGreetingNamed: "அன்பார்ந்த {guest} அவர்களுக்கு,",
      coverGreetingGeneric: "அன்பார்ந்த உறவினர்கள் & நண்பர்களுக்கு,",
      wedsWord: "&",
      openInviteBtn: "அழைப்பிதழைத் திறக்கவும்",
      blessingPrefix: "௨ · ஸ்ரீ முனீஸ்வரன் துணை",
      blessingTitleLead: "இதயப்பூர்வமான",
      blessingTitleScript: "அழைப்பு",
      blessingSub: "பெரியோர்களின் நல்லாசியுடன்",
      groomFamilyLabel: "மணமகனின் பெற்றோர்",
      brideFamilyLabel: "மணமகளின் பெற்றோர்",
      inviteSentence:
        "எங்கள் இளைய புதல்வனின் திருமண விழாவில் தாங்கள் குடும்பத்துடன் கலந்துகொண்டு வாழ்த்திட அன்புடன் அழைக்கிறோம்:",
      countdownEyebrow: "24 ஜனவரி 2027",
      countdownTitle: "நாம் கூடும் நாள்",
      countdownQuote: "தங்கள் வருகையே எங்கள் மகிழ்ச்சி.",
      countdownLabels: {
        days: "நாட்கள்",
        hours: "மணி",
        minutes: "நிமிடம்",
        seconds: "விநாடி",
      },
      countdownLiveTitle: "இன்று திருமண நன்நாள்",
      countdownLiveSubtitle: "மணமக்களுக்கு இனிய நல்வாழ்த்துகள்.",
      countdownPastTitle: "வந்து வாழ்த்தியமைக்கு நன்றி",
      countdownPastSubtitle: "உங்கள் அன்பும் ஆசியும் என்றும் எங்களுடன்.",
      detailsEyebrow: "திருமண விவரங்கள்",
      detailsTitle: "நாளும் இடமும்",
      detailsDateLabel: "நாள்",
      detailsTimeLabel: "நேரம்",
      detailsVenueLabel: "இடம்",
      directionsBtn: "வழித்தடம் காண்க",
      venueEyebrow: "இடம்",
      venueTitle: "இடம் & வரைபடம்",
      openInMapsBtn: "கூகுள் மேப்பில் திறக்கவும்",
      mapFallbackText: "வழித்தடம் காணக் கீழே உள்ள பொத்தானைத் தட்டவும்.",
      pullQuote: "“அன்பும் அருளும் நிறைந்த இனிய பயணம்.”",
      actionsEyebrow: "அன்புடன்",
      actionsTitle: "வழித்தடம் & பகிர்வு",
      shareBtn: "அழைப்பிதழைப் பகிர்க",
      shareCopied: "அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது!",
      shareTitle: "{groom} & {bride} — திருமண அழைப்பிதழ்",
      shareText:
        "{date} அன்று {city}, {venue}-ல் நடைபெறும் {groom} & {bride} திருமண விழாவிற்கு அன்புடன் அழைக்கிறோம்.",
      complimentsHeading: "நல்வாழ்த்துகளுடன்",
      footerClosing: "தங்கள் அன்பான வருகையை எதிர்நோக்குகிறோம்.",
      footerEasterHint: "மலர் தூவச் சின்னத்தைத் தட்டவும்",
      musicPlayLabel: "பின்னணி இசையை இயக்கவும்",
      musicMuteLabel: "இசையை நிறுத்தவும்",
    },
  },

  // Only optional items remain if you'd like to fine-tune later
  dummyFields: [
    "meta.canonicalUrl",
    "venue.mapsUrl (optional exact pin link)",
    "music.src (optional background audio)",
  ],
};
