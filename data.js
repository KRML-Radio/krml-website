// KRML Mock Data — Monterey Bay Cultural OS

const KRML_DATA = {

  shows: [
    {
      id: "sheroes",
      name: "Sheroes",
      slug: "sheroes",
      description: "Women who made the music, shaped the culture, and refused to wait for permission. Four hours every Saturday.",
      hostIds: ["dj-lucia"],
      airTimes: [{ day: "Saturday", start: "10:00", end: "14:00" }],
      coverImage: null,
      vibeTags: ["feminist", "soul", "rock", "classic", "discovery"],
      featured: true,
      relatedArtistIds: ["joni-mitchell", "pj-harvey", "lianne-la-havas"],
      relatedEventIds: [],
      relatedMerchIds: ["sheroes-tee"]
    },
    {
      id: "long-strange-trip",
      name: "Long Strange Trip",
      slug: "long-strange-trip",
      description: "Deep cuts, live recordings, and the winding roads of psychedelic and jam music. Every Friday night.",
      hostIds: ["dj-pete"],
      airTimes: [{ day: "Friday", start: "20:00", end: "23:00" }],
      coverImage: null,
      vibeTags: ["psychedelic", "jam", "grateful-dead", "exploratory", "late-night"],
      featured: true,
      relatedArtistIds: ["grateful-dead", "tedeschi-trucks"],
      relatedEventIds: ["dead-tribute-carmel"],
      relatedMerchIds: ["long-strange-trip-patch"]
    },
    {
      id: "made-here",
      name: "Made Here",
      slug: "made-here",
      description: "Artists, chefs, farmers, and makers from the Monterey Bay region. The culture being created right now.",
      hostIds: ["dj-rosa"],
      airTimes: [{ day: "Wednesday", start: "18:00", end: "20:00" }],
      coverImage: null,
      vibeTags: ["local", "discovery", "makers", "food", "art"],
      featured: true,
      relatedArtistIds: ["sara-watkins", "del-mccoury"],
      relatedEventIds: ["marina-market-live"],
      relatedMerchIds: []
    },
    {
      id: "coastal-mornings",
      name: "Coastal Mornings",
      slug: "coastal-mornings",
      description: "Start slow. The fog, the kelp, the coffee. Music for mornings in Monterey Bay.",
      hostIds: ["dj-sam"],
      airTimes: [
        { day: "Monday", start: "07:00", end: "10:00" },
        { day: "Tuesday", start: "07:00", end: "10:00" },
        { day: "Wednesday", start: "07:00", end: "10:00" },
        { day: "Thursday", start: "07:00", end: "10:00" },
        { day: "Friday", start: "07:00", end: "10:00" }
      ],
      coverImage: null,
      vibeTags: ["morning", "ambient", "folk", "gentle", "fog"],
      featured: false,
      relatedArtistIds: ["nils-frahm", "sufjan-stevens"],
      relatedEventIds: [],
      relatedMerchIds: ["coastal-mornings-mug"]
    }
  ],

  djs: [
    {
      id: "dj-lucia",
      name: "Lucía Reyes",
      slug: "lucia-reyes",
      bio: "Born in Salinas, raised on Fleetwood Mac and Los Tigres del Norte. Lucía's been on KRML for nine years and still finds records that make you pull over.",
      photo: null,
      showIds: ["sheroes"],
      favoriteArtistIds: ["stevie-nicks", "chavela-vargas"],
      socialLinks: { instagram: "@lucia.on.air" },
      featured: true
    },
    {
      id: "dj-pete",
      name: "Pete Holloway",
      slug: "pete-holloway",
      bio: "Former sound engineer at the Henry Miller Library. Knows every note of every live Dead recording made in California.",
      photo: null,
      showIds: ["long-strange-trip"],
      favoriteArtistIds: ["grateful-dead", "phil-lesh"],
      socialLinks: { instagram: "@pete.longstrange" },
      featured: true
    },
    {
      id: "dj-rosa",
      name: "Rosa Nakamura",
      slug: "rosa-nakamura",
      bio: "Third-generation Monterey. Surfs Point Pinos before her Wednesday show. Made Here is her love letter to this place.",
      photo: null,
      showIds: ["made-here"],
      favoriteArtistIds: ["sara-watkins", "del-mccoury"],
      socialLinks: { instagram: "@rosa.madehere" },
      featured: true
    },
    {
      id: "dj-sam",
      name: "Sam Tidewell",
      slug: "sam-tidewell",
      bio: "Moved from Portland for the fog. Still surprised how good it is. Coastal Mornings is two hours of not pretending you're in a hurry.",
      photo: null,
      showIds: ["coastal-mornings"],
      favoriteArtistIds: ["nils-frahm", "iron-and-wine"],
      socialLinks: { instagram: "@sam.coastal" },
      featured: false
    }
  ],

  artists: [
    {
      id: "sara-watkins",
      name: "Sara Watkins",
      slug: "sara-watkins",
      genres: ["folk", "bluegrass", "americana"],
      shortBio: "Fiddle player, singer, Nickel Creek co-founder. Roots deep enough to reach water.",
      localFlag: false,
      upcomingEventIds: ["sara-watkins-golden-bough"],
      sessionIds: ["session-sara-watkins-2026"],
      relatedShowIds: ["made-here"],
      externalLinks: { website: "https://sarawatkins.com" },
      merchIds: []
    },
    {
      id: "del-mccoury",
      name: "Del McCoury Band",
      slug: "del-mccoury",
      genres: ["bluegrass", "americana"],
      shortBio: "The gold standard. Del's voice is older than most of the trees on Highway 1.",
      localFlag: false,
      upcomingEventIds: ["del-mccoury-sunset-center"],
      sessionIds: [],
      relatedShowIds: ["made-here", "long-strange-trip"],
      externalLinks: {},
      merchIds: []
    },
    {
      id: "the-bird-and-the-bee",
      name: "The Bird and The Bee",
      slug: "the-bird-and-the-bee",
      genres: ["indie-pop", "bossa-nova", "electronic"],
      shortBio: "Inara George and Greg Kurstin. Precision and warmth.",
      localFlag: false,
      upcomingEventIds: ["bird-bee-carmel"],
      sessionIds: [],
      relatedShowIds: ["sheroes"],
      externalLinks: {},
      merchIds: []
    },
    {
      id: "monterey-peninsula-orchestra",
      name: "Monterey Symphony",
      slug: "monterey-symphony",
      genres: ["classical", "orchestral"],
      shortBio: "The resident orchestra of the Monterey Peninsula. Filling Sunset Center since 1947.",
      localFlag: true,
      upcomingEventIds: ["symphony-spring-2026"],
      sessionIds: [],
      relatedShowIds: [],
      externalLinks: { website: "https://montereysymphony.org" },
      merchIds: []
    }
  ],

  venues: [
    {
      id: "sunset-center",
      name: "Sunset Center",
      slug: "sunset-center",
      city: "Carmel-by-the-Sea",
      geo: { lat: 36.5552, lng: -121.9233 },
      description: "The peninsula's premier venue. 718 seats, world-class acoustics, Carmel's cultural anchor.",
      image: null,
      website: "https://sunsetcenter.org",
      eventIds: ["del-mccoury-sunset-center", "symphony-spring-2026"],
      partnerFlag: true
    },
    {
      id: "henry-miller-library",
      name: "Henry Miller Memorial Library",
      slug: "henry-miller-library",
      city: "Big Sur",
      geo: { lat: 36.2318, lng: -121.7764 },
      description: "A bookstore, art space, and outdoor stage in the redwoods south of Carmel. Where KRML and Big Sur meet.",
      image: null,
      website: "https://henrymiller.org",
      eventIds: ["miller-library-summer-series"],
      partnerFlag: true
    },
    {
      id: "golden-bough-playhouse",
      name: "Golden Bough Playhouse",
      slug: "golden-bough-playhouse",
      city: "Carmel-by-the-Sea",
      geo: { lat: 36.5540, lng: -121.9219 },
      description: "Historic theater turned versatile performance space. The neighborhood feeling of a real music room.",
      image: null,
      website: "https://pacificreptheatre.org",
      eventIds: ["sara-watkins-golden-bough", "bird-bee-carmel"],
      partnerFlag: false
    },
    {
      id: "cannery-row-bandstand",
      name: "Cannery Row Bandstand",
      slug: "cannery-row-bandstand",
      city: "Monterey",
      geo: { lat: 36.6177, lng: -121.8997 },
      description: "Outdoor stage on the Row. Free shows, fog optional.",
      image: null,
      website: null,
      eventIds: ["cannery-row-free-friday"],
      partnerFlag: false
    }
  ],

  events: [
    {
      id: "del-mccoury-sunset-center",
      name: "Del McCoury Band",
      slug: "del-mccoury-sunset-center",
      startDateTime: "2026-05-16T20:00:00",
      endDateTime: "2026-05-16T22:30:00",
      venueId: "sunset-center",
      artistIds: ["del-mccoury"],
      description: "Two hours of bluegrass perfection. Del's been at this longer than you've been alive and he still sounds like he's got something to prove.",
      category: "music",
      image: null,
      ticketUrl: "https://sunsetcenter.org/del-mccoury",
      featured: true,
      urgencyTier: "P2_DAILY",
      tags: ["bluegrass", "americana", "headline"],
      locationTags: ["carmel"]
    },
    {
      id: "sara-watkins-golden-bough",
      name: "Sara Watkins — Solo Evening",
      slug: "sara-watkins-golden-bough",
      startDateTime: "2026-05-15T19:30:00",
      endDateTime: "2026-05-15T21:30:00",
      venueId: "golden-bough-playhouse",
      artistIds: ["sara-watkins"],
      description: "Intimate solo show. Just Sara, a fiddle, and a room that won't want it to end.",
      category: "music",
      image: null,
      ticketUrl: "https://goldenboug.org/sara-watkins",
      featured: true,
      urgencyTier: "P1_FLASH",
      tags: ["folk", "intimate", "sold-out-risk"],
      locationTags: ["carmel"]
    },
    {
      id: "bird-bee-carmel",
      name: "The Bird and The Bee",
      slug: "bird-bee-carmel",
      startDateTime: "2026-05-17T20:00:00",
      endDateTime: "2026-05-17T22:00:00",
      venueId: "golden-bough-playhouse",
      artistIds: ["the-bird-and-the-bee"],
      description: "Indie-pop precision in one of Carmel's most comfortable rooms.",
      category: "music",
      image: null,
      ticketUrl: null,
      featured: false,
      urgencyTier: "P2_DAILY",
      tags: ["indie-pop", "evening"],
      locationTags: ["carmel"]
    },
    {
      id: "cannery-row-free-friday",
      name: "Free Friday on the Row",
      slug: "cannery-row-free-friday",
      startDateTime: "2026-05-15T17:00:00",
      endDateTime: "2026-05-15T20:00:00",
      venueId: "cannery-row-bandstand",
      artistIds: [],
      description: "Local artists, free entry, bring a jacket. KRML is broadcasting live.",
      category: "free",
      image: null,
      ticketUrl: null,
      featured: false,
      urgencyTier: "P1_FLASH",
      tags: ["free", "outdoor", "local", "krml-live"],
      locationTags: ["monterey"]
    },
    {
      id: "miller-library-summer-series",
      name: "Big Sur Summer Series Kickoff",
      slug: "miller-library-summer-series",
      startDateTime: "2026-05-23T16:00:00",
      endDateTime: "2026-05-23T21:00:00",
      venueId: "henry-miller-library",
      artistIds: [],
      description: "The redwoods stage reopens for summer. First show of the season — lineup TBA but it's always worth the drive.",
      category: "festival",
      image: null,
      ticketUrl: "https://henrymiller.org/summer",
      featured: true,
      urgencyTier: "P3_FEATURED",
      tags: ["big-sur", "outdoor", "summer", "redwoods"],
      locationTags: ["big-sur"]
    },
    {
      id: "symphony-spring-2026",
      name: "Monterey Symphony — Spring Program",
      slug: "symphony-spring-2026",
      startDateTime: "2026-05-17T19:00:00",
      endDateTime: "2026-05-17T21:30:00",
      venueId: "sunset-center",
      artistIds: ["monterey-peninsula-orchestra"],
      description: "Beethoven 7 and a world premiere by a local composer. Two reasons to be there.",
      category: "classical",
      image: null,
      ticketUrl: "https://montereysymphony.org/spring",
      featured: false,
      urgencyTier: "P2_DAILY",
      tags: ["classical", "symphony", "premiere"],
      locationTags: ["carmel", "monterey"]
    },
    {
      id: "dead-tribute-carmel",
      name: "Ripple: Grateful Dead Tribute",
      slug: "dead-tribute-carmel",
      startDateTime: "2026-05-22T20:00:00",
      endDateTime: "2026-05-22T23:30:00",
      venueId: "golden-bough-playhouse",
      artistIds: [],
      description: "They get it right. Three sets, no curfew, bring your dancing shoes.",
      category: "music",
      image: null,
      ticketUrl: null,
      featured: false,
      urgencyTier: "P3_FEATURED",
      tags: ["grateful-dead", "tribute", "dance"],
      locationTags: ["carmel"]
    },
    {
      id: "marina-market-live",
      name: "Marina Certified Farmers Market — Live Music",
      slug: "marina-market-live",
      startDateTime: "2026-05-16T08:00:00",
      endDateTime: "2026-05-16T12:00:00",
      venueId: null,
      artistIds: [],
      description: "KRML DJs spinning outside the market. Coffee, produce, and good morning music.",
      category: "community",
      image: null,
      ticketUrl: null,
      featured: false,
      urgencyTier: "P2_DAILY",
      tags: ["free", "morning", "market", "community"],
      locationTags: ["marina"]
    }
  ],

  sessions: [
    {
      id: "session-sara-watkins-2026",
      title: "Sara Watkins — KRML Session",
      slug: "session-sara-watkins-2026",
      artistId: "sara-watkins",
      videoUrl: null,
      shortClipUrls: [],
      description: "Sara came in the morning before her Golden Bough show. Three songs, one take each. The kind of session that makes this job feel like a privilege.",
      publishDate: "2026-05-13",
      relatedShowId: "made-here",
      relatedEventId: "sara-watkins-golden-bough",
      merchDropId: null,
      featured: true,
      urgencyTier: "P2_DAILY"
    },
    {
      id: "session-del-mccoury-2025",
      title: "Del McCoury Band — KRML Session",
      slug: "session-del-mccoury-2025",
      artistId: "del-mccoury",
      videoUrl: null,
      shortClipUrls: [],
      description: "Del and the boys set up in Studio A. The crew came in for lunch and ended up staying until 6pm.",
      publishDate: "2025-11-08",
      relatedShowId: "long-strange-trip",
      relatedEventId: "del-mccoury-sunset-center",
      merchDropId: "del-mccoury-collab-patch",
      featured: false,
      urgencyTier: "P3_FEATURED"
    }
  ],

  rightNowItems: [
    {
      id: "rn-sara-tonight",
      title: "Sara Watkins Tonight — 3 Tickets Left",
      slug: "sara-watkins-tonight",
      type: "event_highlight",
      description: "Golden Bough Playhouse, 7:30pm. Solo set. If you've been waiting, stop waiting.",
      timestamp: "2026-05-13T14:00:00",
      expirationTime: "2026-05-15T22:00:00",
      urgencyTier: "P1_FLASH",
      priority: "now",
      autoGenerated: false,
      editorialOverride: true,
      relatedEventId: "sara-watkins-golden-bough",
      relatedArtistId: "sara-watkins",
      relatedVenueId: "golden-bough-playhouse",
      relatedSessionId: null,
      relatedMerchId: null,
      locationTags: ["carmel"],
      vibeTags: ["folk", "intimate", "urgent"]
    },
    {
      id: "rn-free-friday",
      title: "Free Live Music on Cannery Row — Starts 5pm",
      slug: "free-friday-cannery-row",
      type: "event_highlight",
      description: "KRML is broadcasting live from the Cannery Row Bandstand. Free entry, bring a jacket.",
      timestamp: "2026-05-13T10:00:00",
      expirationTime: "2026-05-15T21:00:00",
      urgencyTier: "P1_FLASH",
      priority: "now",
      autoGenerated: false,
      editorialOverride: false,
      relatedEventId: "cannery-row-free-friday",
      relatedArtistId: null,
      relatedVenueId: "cannery-row-bandstand",
      relatedSessionId: null,
      relatedMerchId: null,
      locationTags: ["monterey"],
      vibeTags: ["free", "outdoor", "community"]
    },
    {
      id: "rn-surf-report",
      title: "Surf Report: Chest-High Sets at Asilomar",
      slug: "surf-asilomar-0513",
      type: "surf_report",
      description: "NW swell 4–6ft, 14 seconds. Offshore winds this morning. Goes onshore by noon.",
      timestamp: "2026-05-13T06:30:00",
      expirationTime: "2026-05-13T20:00:00",
      urgencyTier: "P2_DAILY",
      priority: "today",
      autoGenerated: true,
      editorialOverride: false,
      relatedEventId: null,
      relatedArtistId: null,
      relatedVenueId: null,
      relatedSessionId: null,
      relatedMerchId: null,
      locationTags: ["pacific-grove", "asilomar"],
      vibeTags: ["surf", "morning", "conditions"]
    },
    {
      id: "rn-sara-session",
      title: "New KRML Session: Sara Watkins — Watch Now",
      slug: "session-sara-watkins-2026",
      type: "session_drop",
      description: "She came in this morning before her show. Three songs, one take each.",
      timestamp: "2026-05-13T12:00:00",
      expirationTime: "2026-05-20T00:00:00",
      urgencyTier: "P2_DAILY",
      priority: "today",
      autoGenerated: false,
      editorialOverride: true,
      relatedEventId: "sara-watkins-golden-bough",
      relatedArtistId: "sara-watkins",
      relatedVenueId: null,
      relatedSessionId: "session-sara-watkins-2026",
      relatedMerchId: null,
      locationTags: ["monterey"],
      vibeTags: ["folk", "session", "video"]
    },
    {
      id: "rn-del-weekend",
      title: "Del McCoury — This Saturday at Sunset Center",
      slug: "del-mccoury-sunset-center",
      type: "event_highlight",
      description: "Bluegrass royalty on the peninsula's best stage. Saturday, 8pm. Tickets still available.",
      timestamp: "2026-05-13T09:00:00",
      expirationTime: "2026-05-16T23:00:00",
      urgencyTier: "P2_DAILY",
      priority: "today",
      autoGenerated: false,
      editorialOverride: false,
      relatedEventId: "del-mccoury-sunset-center",
      relatedArtistId: "del-mccoury",
      relatedVenueId: "sunset-center",
      relatedSessionId: null,
      relatedMerchId: null,
      locationTags: ["carmel"],
      vibeTags: ["bluegrass", "americana", "headline"]
    },
    {
      id: "rn-big-sur-series",
      title: "Big Sur Summer Series Opens May 23",
      slug: "miller-library-summer-series",
      type: "festival",
      description: "The Henry Miller Library redwood stage returns for summer. First show of the season.",
      timestamp: "2026-05-12T16:00:00",
      expirationTime: "2026-05-23T22:00:00",
      urgencyTier: "P3_FEATURED",
      priority: "this_week",
      autoGenerated: false,
      editorialOverride: false,
      relatedEventId: "miller-library-summer-series",
      relatedArtistId: null,
      relatedVenueId: "henry-miller-library",
      relatedSessionId: null,
      relatedMerchId: null,
      locationTags: ["big-sur"],
      vibeTags: ["outdoor", "summer", "redwoods", "festival"]
    },
    {
      id: "rn-coastal-mornings-dj-pick",
      title: "Sam's Pick: Listening for Fog by Nils Frahm",
      slug: "dj-pick-sam-frahm-0513",
      type: "dj_pick",
      description: "\"Put this on at 7am with the window cracked. Let me know if you make it past the second track without crying.\" — Sam",
      timestamp: "2026-05-13T07:15:00",
      expirationTime: "2026-05-14T07:00:00",
      urgencyTier: "P2_DAILY",
      priority: "today",
      autoGenerated: false,
      editorialOverride: false,
      relatedEventId: null,
      relatedArtistId: "nils-frahm",
      relatedVenueId: null,
      relatedSessionId: null,
      relatedMerchId: null,
      locationTags: [],
      vibeTags: ["morning", "ambient", "fog", "dj-pick"]
    }
  ],

  merchDrops: [
    {
      id: "coastal-mornings-mug",
      name: "Coastal Mornings Mug",
      slug: "coastal-mornings-mug",
      description: "Fog blue. Heavy ceramic. The kind of mug you take a photo of and never caption. \"Coastal Mornings / KRML 94.7\"",
      price: 28,
      images: [],
      dropType: "show_based",
      relatedArtistId: null,
      relatedShowId: "coastal-mornings",
      relatedSessionId: null,
      relatedEventId: null,
      availability: "ongoing",
      dropStart: "2026-03-01",
      dropEnd: null,
      urgencyTier: "P3_FEATURED",
      externalStoreUrl: "https://krml.fourthwall.com/coastal-mornings-mug"
    },
    {
      id: "sheroes-tee",
      name: "Sheroes Tee — Spring 2026",
      slug: "sheroes-tee-spring-2026",
      description: "Vintage wash. Wide cut. \"Sheroes / KRML\" in Lucía's handwriting. 100% organic cotton.",
      price: 42,
      images: [],
      dropType: "show_based",
      relatedArtistId: null,
      relatedShowId: "sheroes",
      relatedSessionId: null,
      relatedEventId: null,
      availability: "limited",
      dropStart: "2026-05-01",
      dropEnd: "2026-06-15",
      urgencyTier: "P2_DAILY",
      externalStoreUrl: "https://krml.fourthwall.com/sheroes-tee"
    },
    {
      id: "long-strange-trip-patch",
      name: "Long Strange Trip Embroidered Patch",
      slug: "long-strange-trip-patch",
      description: "Iron-on embroidered patch. Winding road, fog, a bolt of lightning. Hand-finished.",
      price: 14,
      images: [],
      dropType: "show_based",
      relatedArtistId: null,
      relatedShowId: "long-strange-trip",
      relatedSessionId: null,
      relatedEventId: null,
      availability: "limited",
      dropStart: "2026-04-15",
      dropEnd: "2026-05-30",
      urgencyTier: "P2_DAILY",
      externalStoreUrl: "https://krml.fourthwall.com/long-strange-trip-patch"
    },
    {
      id: "del-mccoury-collab-patch",
      name: "Del McCoury × KRML Session Patch",
      slug: "del-mccoury-krml-patch",
      description: "Made to mark the session. 2\" embroidered patch. Limited to 150 units.",
      price: 18,
      images: [],
      dropType: "session_based",
      relatedArtistId: "del-mccoury",
      relatedShowId: null,
      relatedSessionId: "session-del-mccoury-2025",
      relatedEventId: "del-mccoury-sunset-center",
      availability: "limited",
      dropStart: "2025-11-08",
      dropEnd: "2026-06-01",
      urgencyTier: "P3_FEATURED",
      externalStoreUrl: "https://krml.fourthwall.com/del-mccoury-patch"
    }
  ],

  membershipTiers: [
    {
      id: "soundtrack-club-monthly",
      name: "Soundtrack Club",
      price: 9,
      billingInterval: "month",
      benefits: [
        "Early access to KRML Sessions before public release",
        "Member-only DJ playlists",
        "Discounts at partner venues and restaurants",
        "Monthly cultural note from the KRML team",
        "10% off the shop"
      ],
      featured: true,
      emotionalJob: "Stay part of Monterey Bay, wherever you are."
    },
    {
      id: "sustainer-annual",
      name: "Sustainer",
      price: 90,
      billingInterval: "year",
      benefits: [
        "Everything in Soundtrack Club",
        "Two guest passes to partner events per year",
        "Your name in the credits of KRML Sessions",
        "Invitation to the annual Sustainer gathering",
        "First access to collab merch drops"
      ],
      featured: false,
      emotionalJob: "You're not just a listener. You're part of what keeps this place alive."
    }
  ],

  advertiserOfTheWeek: {
    id: "carmel-valley-ranch-spotlight",
    name: "Carmel Valley Ranch",
    category: "resort",
    tagline: "Farm-to-table dining above Carmel Valley. Vineyard views, wood-fired kitchen, spa.",
    message: "This week on KRML, we're spotlighting Carmel Valley Ranch — an expansive resort hidden in the sun-drenched valley behind Carmel. Book a stay, visit the spa, or come for dinner at Lucia.",
    week: "2026-05-11",
    url: "https://carmelvalleyranch.com",
    cta: "Explore the Ranch",
    location: "Carmel Valley",
    logo: null
  },

  partners: [
    {
      id: "post-ranch",
      name: "Post Ranch Inn",
      slug: "post-ranch",
      logo: null,
      description: "Big Sur's most iconic property. On the cliff above the Pacific.",
      category: "luxury",
      location: "Big Sur",
      website: "https://postranchinn.com",
      partnerType: "hotel",
      activeCampaignIds: [],
      memberPerks: ["Complimentary KRML Soundtrack Club membership for guests"]
    },
    {
      id: "carmel-valley-ranch",
      name: "Carmel Valley Ranch",
      slug: "carmel-valley-ranch",
      logo: null,
      description: "Expansive ranch resort in the sun-drenched valley behind Carmel.",
      category: "resort",
      location: "Carmel Valley",
      website: "https://carmelvalleyranch.com",
      partnerType: "hotel",
      activeCampaignIds: [],
      memberPerks: ["KRML playlist curated for the ranch, updated weekly"]
    },
    {
      id: "sunset-center",
      name: "Sunset Center",
      slug: "sunset-center-partner",
      logo: null,
      description: "Carmel's cultural anchor. Home of the Carmel Bach Festival, chamber music, and more.",
      category: "venue",
      location: "Carmel-by-the-Sea",
      website: "https://sunsetcenter.org",
      partnerType: "venue",
      activeCampaignIds: [],
      memberPerks: ["KRML members: 15% off select Sunset Center tickets"]
    }
  ]

};

// Utility: get urgency label
function getUrgencyLabel(tier) {
  const labels = { P1_FLASH: "Now", P2_DAILY: "Today", P3_FEATURED: "This Week" };
  return labels[tier] || "";
}

// Utility: check low-energy mode (no editorial update in 3 hours)
function isLowEnergyMode(items) {
  const now = new Date();
  const threeHoursAgo = new Date(now - 3 * 60 * 60 * 1000);
  const recentEditorial = items.filter(
    i => !i.autoGenerated && new Date(i.timestamp) > threeHoursAgo
  );
  return recentEditorial.length === 0;
}

// Utility: filter active (non-expired) items
function getActiveRightNowItems(items) {
  const now = new Date();
  return items.filter(i => new Date(i.expirationTime) > now);
}

// Utility: sort by urgency then timestamp
function sortRightNow(items) {
  const order = { P1_FLASH: 0, P2_DAILY: 1, P3_FEATURED: 2 };
  return [...items].sort((a, b) => {
    if (order[a.urgencyTier] !== order[b.urgencyTier]) {
      return order[a.urgencyTier] - order[b.urgencyTier];
    }
    return new Date(b.timestamp) - new Date(a.timestamp);
  });
}

// Utility: get venue by id
function getVenue(id) {
  return KRML_DATA.venues.find(v => v.id === id) || null;
}

// Utility: get event by id
function getEvent(id) {
  return KRML_DATA.events.find(e => e.id === id) || null;
}

// Utility: get artist by id
function getArtist(id) {
  return KRML_DATA.artists.find(a => a.id === id) || null;
}

// Utility: format date/time
function formatEventTime(isoString) {
  const d = new Date(isoString);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = days[d.getDay()];
  const month = months[d.getMonth()];
  const date = d.getDate();
  let hours = d.getHours();
  const mins = d.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12 || 12;
  return `${day} ${month} ${date} · ${hours}:${mins}${ampm}`;
}

// Analytics hook (stub for Cultural Pulse)
function krmlTrack(event, props = {}) {
  const payload = { event, timestamp: new Date().toISOString(), ...props };
  if (typeof window !== "undefined" && window.__krml_analytics) {
    window.__krml_analytics.push(payload);
  }
  // Future: flush to analytics endpoint
}

if (typeof window !== "undefined") {
  window.__krml_analytics = [];
  window.KRML_DATA = KRML_DATA;
  window.krmlTrack = krmlTrack;
}
