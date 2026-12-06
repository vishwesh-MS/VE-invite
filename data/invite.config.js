/**
 * ============================================================================
 * DIGITAL WEDDING RECEPTION INVITATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Groom: Vijaykrishna
 * Bride: Elakkiyadharani
 *
 * All `$PLACEHOLDER` values below are awaiting final real details.
 */
window.INVITE = {
  meta: {
    title: "Vijaykrishna & Elakkiyadharani — Wedding Invitation",
    description:
      "Wedding invitation of Vijaykrishna & Elakkiyadharani. $EVENT_DATE • $VENUE_NAME, $CITY.",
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
    monogram: "V ❦ E",
    monogramLeft: "V",
    monogramRight: "E",
    monogramMark: "❦",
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
    startIso: "",
    endIso: "",
    timezone: "$TIMEZONE",
    timezoneAbbr: "$TZ",
    dateDisplay: {
      en: "$EVENT_DATE",
      ta: "$EVENT_DATE",
    },
    timeDisplay: {
      en: "$START_TIME – $END_TIME ($TIMEZONE)",
      ta: "$START_TIME – $END_TIME ($TIMEZONE)",
    },
    dressCode: {
      en: "$DRESS_CODE",
      ta: "$DRESS_CODE",
    },
  },

  // Set enabled: true when Ceremony details are provided.
  ceremony: {
    enabled: false,
    title: {
      en: "$CEREMONY_NAME",
      ta: "$CEREMONY_NAME",
    },
    dateDisplay: {
      en: "$CEREMONY_DATE",
      ta: "$CEREMONY_DATE",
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
      en: "$MUSIC_TITLE",
      ta: "$MUSIC_TITLE",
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
      blessingQuote: "$BLESSING_QUOTE",
      blessingPrefix: "Cordially Invited By",
      andConnector: "&",
      parentsGroomRole: "Parents of {name}",
      parentsBrideRole: "Parents of {name}",
      inviteSentence:
        "request the honor of your gracious presence and blessings at the {event} of",
      verseTitle: "Sacred Promise",
      verseLines: [
        "$VERSE_LINE_1",
        "$VERSE_LINE_2",
        "$VERSE_LINE_3",
      ],
      verseQuote: "$VERSE_QUOTE",
      storyEyebrow: "Our Story",
      storyTitle: "$STORY_TITLE",
      storyParagraphs: [
        "$STORY_PARAGRAPH_1",
        "$STORY_PARAGRAPH_2",
      ],
      storyQuote: "$STORY_QUOTE",
      countdownEyebrow: "Counting Down",
      countdownTitle: "Until We Gather",
      countdownQuote: "$COUNTDOWN_QUOTE",
      countdownLabels: {
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
      },
      countdownLiveTitle: "Celebrating Today",
      countdownLiveSubtitle: "The celebration has begun.",
      countdownPastTitle: "Thank You For Celebrating With Us",
      countdownPastSubtitle: "Your blessings and warmth mean the world to us.",
      detailsEyebrow: "Celebration Details",
      detailsTitle: "When & Where",
      detailsDateLabel: "Date",
      detailsTimeLabel: "Time",
      detailsVenueLabel: "Venue",
      detailsDressLabel: "Dress Code",
      directionsBtn: "Get Directions",
      timelineEyebrow: "Flow Of The Evening",
      timelineTitle: "Evening Schedule",
      timelineQuote: "$TIMELINE_QUOTE",
      venueEyebrow: "Venue",
      venueTitle: "Venue & Map",
      venueNote: "$VENUE_NOTE",
      openInMapsBtn: "Open in Google Maps",
      mapFallbackText: "$GOOGLE_MAPS_COORDINATES_OR_LINK",
      pullQuote: "$PULL_QUOTE",
      pullQuoteAttribution: "$PULL_QUOTE_ATTRIBUTION",
      actionsEyebrow: "Celebrate With Us",
      actionsTitle: "Directions & Share",
      shareBtn: "Share Invitation",
      shareCopied: "Invitation link copied!",
      shareTitle: "{groom} & {bride} — {event}",
      shareText: "You are warmly invited to the {event} of {groom} & {bride} on {date} in {city}.",
      complimentsHeading: "With best compliments from",
      footerClosing: "$FOOTER_CLOSING",
      footerEasterHint: "Tap the crest to celebrate",
      musicPlayLabel: "Play background music",
      musicMuteLabel: "Mute background music",
    },

    /*
     * TAMIL COPY — NATIVE-SPEAKER REVIEW RECOMMENDED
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
      blessingQuote: "$BLESSING_QUOTE",
      blessingPrefix: "அன்புடன் அழைப்பவர்கள்",
      andConnector: "மற்றும்",
      parentsGroomRole: "{name} அவர்களின் பெற்றோர்",
      parentsBrideRole: "{name} அவர்களின் பெற்றோர்",
      inviteSentence:
        "தாங்கள் குடும்பத்துடன் வருகை தந்து சிறப்பித்திட அன்புடன் அழைக்கிறோம்:",
      verseTitle: "மங்கல வாழ்த்து",
      verseLines: [
        "$VERSE_LINE_1",
        "$VERSE_LINE_2",
        "$VERSE_LINE_3",
      ],
      verseQuote: "$VERSE_QUOTE",
      storyEyebrow: "நம் பயணம்",
      storyTitle: "$STORY_TITLE",
      storyParagraphs: [
        "$STORY_PARAGRAPH_1",
        "$STORY_PARAGRAPH_2",
      ],
      storyQuote: "$STORY_QUOTE",
      countdownEyebrow: "மங்கல வேளை நெருங்குகிறது",
      countdownTitle: "நாம் கூடும் தருணம்",
      countdownQuote: "$COUNTDOWN_QUOTE",
      countdownLabels: {
        days: "நாட்கள்",
        hours: "மணி",
        minutes: "நிமிடம்",
        seconds: "விநாடி",
      },
      countdownLiveTitle: "இன்று கொண்டாட்ட நாள்",
      countdownLiveSubtitle: "விழா இனிதே தொடங்கியது.",
      countdownPastTitle: "வந்து சிறப்பித்தமைக்கு மிக்க நன்றி",
      countdownPastSubtitle: "உங்கள் வாழ்த்துகளும் அன்பும் எங்கள் நெஞ்சில் என்றும் நிலைத்திருக்கும்.",
      detailsEyebrow: "விழா விவரங்கள்",
      detailsTitle: "நாளும் இடமும்",
      detailsDateLabel: "நாள்",
      detailsTimeLabel: "நேரம்",
      detailsVenueLabel: "இடம்",
      detailsDressLabel: "உடை",
      directionsBtn: "வழித்தடம் காண்க",
      timelineEyebrow: "மாலை நிகழ்வுகள்",
      timelineTitle: "நிகழ்ச்சி நிரல்",
      timelineQuote: "$TIMELINE_QUOTE",
      venueEyebrow: "மண்டபம்",
      venueTitle: "இடம் & வரைபடம்",
      venueNote: "$VENUE_NOTE",
      openInMapsBtn: "கூகுள் மேப்பில் திறக்கவும்",
      mapFallbackText: "$GOOGLE_MAPS_COORDINATES_OR_LINK",
      pullQuote: "$PULL_QUOTE",
      pullQuoteAttribution: "$PULL_QUOTE_ATTRIBUTION",
      actionsEyebrow: "அன்புடன் அழைக்கிறோம்",
      actionsTitle: "வழித்தடம் & பகிர்வு",
      shareBtn: "அழைப்பிதழைப் பகிர்க",
      shareCopied: "அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது!",
      shareTitle: "{groom} & {bride} — {event}",
      shareText: "{date} அன்று {city}-ல் நடைபெறும் {groom} & {bride} {event} விழாவிற்கு அன்புடன் அழைக்கிறோம்.",
      complimentsHeading: "நல்வாழ்த்துகளுடன்",
      footerClosing: "$FOOTER_CLOSING",
      footerEasterHint: "மலர் தூவச் சின்னத்தைத் தட்டவும்",
      musicPlayLabel: "பின்னணி இசையை இயக்கவும்",
      musicMuteLabel: "இசையை நிறுத்தவும்",
    },
  },

  dummyFields: [
    "meta.canonicalUrl",
    "couple.groomFull ($GROOM_SURNAME)",
    "couple.brideFull ($BRIDE_SURNAME)",
    "couple.monogram",
    "couple.hashtag ($HASHTAG)",
    "parents.groom ($GROOM_PARENTS)",
    "parents.bride ($BRIDE_PARENTS)",
    "event.name ($EVENT_NAME)",
    "event.startIso",
    "event.endIso",
    "event.timezone ($TIMEZONE)",
    "event.dateDisplay ($EVENT_DATE)",
    "event.timeDisplay ($START_TIME - $END_TIME)",
    "event.dressCode ($DRESS_CODE)",
    "ceremony",
    "venue.name ($VENUE_NAME)",
    "venue.addressLine1 ($VENUE_ADDRESS)",
    "venue.cityLine ($VENUE_CITY_PIN)",
    "venue.lat / venue.lng / mapsUrl",
    "timeline",
    "compliments",
    "music.src",
    "copy quotes ($BLESSING_QUOTE, $VERSE_*, $STORY_*, $PULL_QUOTE, etc.)",
  ],
};
