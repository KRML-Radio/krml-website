// KRML Mock Data — Monterey Bay Cultural OS

const KRML_DATA = {

  shows: [

    // ── THURSDAY ──
    {
      id: "pub-talk", name: "Pub Talk", slug: "pub-talk",
      description: "The weekly community gathering spot where we host the Central Coast's essential voices—from local chefs and artists to civic leaders and cultural instigators—who are defining the Monterey Bay vibe. Pull up a stool, grab a pint, and engage in the kind of authentic conversation that turns neighbors into friends. Visit @krmlradio on Instagram for location and guest details.",
      hostIds: [], airTimes: [{ day: "Thursday", start: "17:00", end: "18:00" }],
      coverImage: null, vibeTags: ["community", "conversation", "local", "culture"],
      featured: true, type: "show", sponsor: { name: "Alvarado Street Brewery" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── FRIDAY ──
    {
      id: "modern-jetset", name: "Modern Jetset", slug: "modern-jetset",
      description: "Host Iris Berkeley is your pilot for this weekly hour-long flight of eclectic new and recent releases, plus the vintage vibes that inspire them—all guaranteed fresh and fabulous. Come fly the fancy skies over Monterey Bay!",
      hostIds: ["iris-berkeley"], airTimes: [{ day: "Friday", start: "23:00", end: "00:00" }],
      coverImage: null, vibeTags: ["new-music", "eclectic", "discovery", "late-night"],
      featured: true, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── SATURDAY ──
    {
      id: "mornings-with-marley", name: "Mornings with Marley & Friends", slug: "mornings-with-marley",
      description: "Kick off your weekend with the official sounds of the Monterey Bay's reggae scene. Delivers the essential 'Good Vibez' of the Central Coast, brought to you by the locally-grown California Roots Music & Arts Festival—anchoring itself every Memorial Day weekend at the historic Monterey County Fairgrounds.",
      hostIds: [], airTimes: [{ day: "Saturday", start: "07:00", end: "10:00" }],
      coverImage: null, vibeTags: ["reggae", "morning", "positive", "weekend", "community"],
      featured: true, type: "show", sponsor: { name: "Cali Roots" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "sheroes-radio", name: "Sheroes Radio", slug: "sheroes-radio",
      description: "Inspired by the spirit of community and empowerment found on the Central Coast, Carmel Holt's Sheroes Radio celebrates the womxn defining today's music landscape. A dedicated hour of diverse songs and conversations with 'SHEROES In The Spotlight,' championing new voices and celebrating those who paved the way for a more inclusive future.",
      hostIds: ["carmel-holt"], airTimes: [{ day: "Saturday", start: "10:00", end: "11:00" }],
      coverImage: null, vibeTags: ["womxn", "empowerment", "diverse", "discovery", "inclusion"],
      featured: true, type: "show", sponsor: { name: "The Wahine Project" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: ["sheroes-tee"]
    },
    {
      id: "live-in-the-vines", name: "Live in the Vines Music Hour", slug: "live-in-the-vines",
      description: "A weekly spotlight on the best of the Monterey Bay music scene, featuring live performances from the 'Live in the Vines' concert series at Folktale Winery in Carmel Valley. Catch tracks from beloved acts like The Pacific Groove Band and Sarah Ocean, and hear who's slated for the upcoming season.",
      hostIds: [], airTimes: [{ day: "Saturday", start: "11:00", end: "12:00" }, { day: "Saturday", start: "19:00", end: "20:00", note: "Encore" }],
      coverImage: null, vibeTags: ["local-music", "live", "winery", "carmel-valley"],
      featured: true, type: "show", sponsor: { name: "Folktale Winery" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "underground-garage", name: "Little Steven's Underground Garage", slug: "underground-garage",
      description: "The Central Coast's essential Rock n' Roll dance party! Little Steven Van Zandt of the E Street Band curates a two-hour trip through all 60 years of Rock and Roll—from its deep roots to the best new rock bands in the world. History, anecdotes, fun facts, and occasional interviews.",
      hostIds: ["little-steven"], airTimes: [{ day: "Saturday", start: "20:00", end: "22:00" }],
      coverImage: null, vibeTags: ["rock", "classic", "e-street", "dance", "late-night"],
      featured: false, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "passport-approved", name: "Passport Approved", slug: "passport-approved",
      description: "Global Music Flown into KRML. This independent, tastemaker radio show acts as your worldwide cultural guide, showcasing a wide array of global music talents and breaking essential emerging artists like Mon Rovia, Wet Leg and IDLES—giving the Monterey Bay scene an exclusive pass to the world's freshest sounds.",
      hostIds: [], airTimes: [{ day: "Saturday", start: "22:00", end: "00:00" }],
      coverImage: null, vibeTags: ["global", "world-music", "eclectic", "discovery", "emerging"],
      featured: false, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── SUNDAY ──
    {
      id: "grateful-dead-hour", name: "Grateful Dead Hour", slug: "grateful-dead-hour",
      description: "Tune in for a long, strange trip into the musical world of the Grateful Dead, featuring live performances, rare recordings, and interviews. A weekly journey honoring the iconic band's enduring legacy and deep Bay Area roots—from their early gigs in the region to the thriving Deadhead community right here in the Monterey Bay.",
      hostIds: [], airTimes: [{ day: "Sunday", start: "07:00", end: "08:00" }, { day: "Sunday", start: "20:00", end: "21:00" }],
      coverImage: null, vibeTags: ["grateful-dead", "jam", "psychedelic", "legacy", "bay-area"],
      featured: false, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: ["dead-tribute-carmel"], relatedMerchIds: []
    },
    {
      id: "acoustic-cafe", name: "Acoustic Cafe", slug: "acoustic-cafe",
      description: "Hosted by renowned radio veteran Rob Reinhart, Acoustic Cafe is your expertly curated soundtrack for a serene Sunday morning on the Monterey Coast. Featuring the best acoustic songwriting talents—from Jason Isbell and Norah Jones to The Lumineers—with intimate interviews alongside a melodic collection of music.",
      hostIds: ["rob-reinhart"], airTimes: [{ day: "Sunday", start: "08:00", end: "10:00" }],
      coverImage: null, vibeTags: ["acoustic", "folk", "soft-rock", "sunday", "morning"],
      featured: true, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "putumayo", name: "Putumayo World Music Hour", slug: "putumayo",
      description: "An immersive exploration of the world's rich musical tapestry, blending traditional and contemporary sounds from every corner of the globe. Guided by host Rosalie Howarth—beloved for her decades at KFOG—bringing that same spirit of curation and community to diverse international melodies.",
      hostIds: ["rosalie-howarth"], airTimes: [{ day: "Sunday", start: "10:00", end: "11:00" }],
      coverImage: null, vibeTags: ["world-music", "global", "traditional", "cultural"],
      featured: false, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "etown", name: "eTown", slug: "etown",
      description: "A classic variety show format blending live musical performances with insightful interviews. Backed by Coastal Roots Hospitality—featuring local institutions Montrio, Rio Grill, and Tarpys—a powerful voice for an artistically-rich, socially responsible, and environmentally sustainable world.",
      hostIds: [], airTimes: [{ day: "Sunday", start: "11:00", end: "12:00" }, { day: "Sunday", start: "19:00", end: "20:00", note: "Encore" }],
      coverImage: null, vibeTags: ["variety", "live-music", "sustainability", "community"],
      featured: false, type: "show", sponsor: { name: "Coastal Roots Hospitality" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "just-jazz", name: "Just Jazz KRML", slug: "just-jazz",
      description: "Join 'The Jazz Cat,' Leroy Downs, for a sonic exploration of the genre that is the historic backbone of KRML and the city of Monterey. From the station's roots—immortalized in Clint Eastwood's Play Misty for Me—to the world-class talent at the Monterey Jazz Festival.",
      hostIds: ["leroy-downs"], airTimes: [{ day: "Sunday", start: "17:00", end: "18:00" }],
      coverImage: null, vibeTags: ["jazz", "classic", "monterey", "history"],
      featured: true, type: "show", sponsor: { name: "Wild Fish Restaurant" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "bixby-bridge-blues", name: "Bixby Bridge Blues Hour", slug: "bixby-bridge-blues",
      description: "Your weekly journey through the soulful heart of the Monterey Bay. Deep into the essential roots of the genre, from the Delta foundations of Robert Johnson to modern innovators like Marcus King and Gary Clark Jr. Solid sets of classic and current tracks with plenty of unexpected turns.",
      hostIds: [], airTimes: [{ day: "Sunday", start: "18:00", end: "19:00" }],
      coverImage: null, vibeTags: ["blues", "roots", "classic", "soul"],
      featured: false, type: "show", sponsor: { name: "Destination 831" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── DAILY FEATURES ──
    {
      id: "surf-report", name: "Surfrider Surf Report", slug: "surf-report",
      description: "Your essential daily forecast for the open water. Latest swell direction, tide charts, and ocean conditions—ensuring our community of boaters and surfers knows when the Bay is firing. 100% focused on protecting the breaks and preserving the Monterey Bay.",
      hostIds: [], airTimes: [{ day: "Weekdays", start: "08:45", end: "09:00" }],
      coverImage: null, vibeTags: ["surf", "ocean", "conditions", "daily"],
      featured: false, type: "segment", sponsor: { name: "Surfrider Foundation Monterey County" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "sports-fix", name: "Peter B's Sports Fix", slug: "sports-fix",
      description: "Your essential dispatch for deep dives and high-stakes updates that define the Monterey Bay athletic scene—from high school rivalries and Hartnell, Cabrillo, and MPC to UCSC and CSUMB athletics. An informative, quintessentially KRML take on local sports.",
      hostIds: [], airTimes: [{ day: "Weekdays", start: "09:45", end: "10:00" }],
      coverImage: null, vibeTags: ["sports", "local", "athletics"],
      featured: false, type: "segment", sponsor: { name: "Peter B's" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "concert-calendar", name: "KRML Concert Calendar", slug: "concert-calendar",
      description: "Your backstage pass to the rhythm of the Central Coast. From Santa Cruz to Monterey, spotlighting the legendary sets you can't afford to miss at the Golden State Theatre, The Catalyst Club, and Felton Music Hall.",
      hostIds: [], airTimes: [{ day: "Weekdays", start: "12:45", end: "13:00" }, { day: "Daily", start: "17:45", end: "18:00", note: "except Thursdays" }],
      coverImage: null, vibeTags: ["events", "concerts", "local", "listings"],
      featured: false, type: "segment", sponsor: { name: "Golden State Theatre, The Catalyst Club & Felton Music Hall" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "local-music-spotlight", name: "Local Music Spotlight", slug: "local-music-spotlight",
      description: "A daily discovery of our awesome local music scene, featuring artists and bands from a multitude of genres—from breakout Santa Cruz hardcore bands like Scowl to the diverse melodic voices that define our region.",
      hostIds: [], airTimes: [{ day: "Weekdays", start: "14:15", end: "14:30" }],
      coverImage: null, vibeTags: ["local-music", "discovery", "emerging"],
      featured: false, type: "segment", sponsor: { name: "Monterey Regional Airport" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "box-office-banter", name: "Box Office Banter", slug: "box-office-banter",
      description: "An engaging look into the world of theater, arts, and cultural events. Honoring Carmel's storied legacy as a legendary artist colony, keeping you connected to the vibrant creative scene at the Sunset Cultural Center with exclusive previews and insights.",
      hostIds: [], airTimes: [{ day: "Monday", start: "16:15", end: "16:30" }],
      coverImage: null, vibeTags: ["arts", "theater", "culture", "carmel"],
      featured: false, type: "segment", sponsor: { name: "Sunset Cultural Center" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "meals-and-feels", name: "Meals and Feels", slug: "meals-and-feels",
      description: "Highlighting the stellar work of Meals on Wheels on the Monterey Peninsula. This amazing Pacific Grove team delivers a weekly serving of nutritious notes, deep community connection, and heartfelt compassion from the folks dedicated to nourishing our neighbors.",
      hostIds: [], airTimes: [{ day: "Tuesday", start: "14:45", end: "15:00" }],
      coverImage: null, vibeTags: ["community", "nonprofit", "local"],
      featured: false, type: "segment", sponsor: { name: "Meals on Wheels Monterey Peninsula" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "new-music-tasting", name: "KRML New Music Tasting Flight", slug: "new-music-tasting",
      description: "Discover fresh sounds and emerging artists. A blend of genres and styles, showcasing the latest tracks making waves in the music world and in rotation here on KRML.",
      hostIds: [], airTimes: [{ day: "Tuesday", start: "16:00", end: "16:15" }],
      coverImage: null, vibeTags: ["new-music", "discovery", "emerging"],
      featured: false, type: "segment", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "more-than-a-mouthful", name: "More Than a Mouthful", slug: "more-than-a-mouthful",
      description: "Featuring renowned Chef Todd Fisher, we cut into the world of gastronomy—food trends, cooking tips, and what's fresh at The Meatery in Seaside. A delicious mix of entertainment, education, and mouth-watering conversation.",
      hostIds: ["todd-fisher"], airTimes: [{ day: "Wednesday", start: "12:15", end: "12:30" }],
      coverImage: null, vibeTags: ["food", "chefs", "local", "gastronomy"],
      featured: false, type: "segment", sponsor: { name: "The Meatery" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "wine-down-wednesdays", name: "Wine Down Wednesdays", slug: "wine-down-wednesdays",
      description: "With Kim Stemler of the Monterey County Vintners and Growers Association, exploring how the storied winemaking history of Santa Cruz and Monterey has evolved into a world-class scene featuring local wineries like Scheid, CRU, and Wrath.",
      hostIds: ["kim-stemler"], airTimes: [{ day: "Wednesday", start: "16:15", end: "16:30" }],
      coverImage: null, vibeTags: ["wine", "local", "food-drink", "culture"],
      featured: false, type: "segment", sponsor: { name: "Monterey Beach Hotel" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "friday-found-treasures", name: "Friday Found Treasures", slug: "friday-found-treasures",
      description: "Celebrating the Monterey Bay region's extraordinary culinary excellence alongside Mark C. Anderson of Edible Monterey Bay. Diving deep into the area's vibrant food scene, uncovering hidden gems and showcasing the bold trends that make our local gastronomy truly world-class.",
      hostIds: ["mark-anderson"], airTimes: [{ day: "Friday", start: "12:15", end: "12:30" }],
      coverImage: null, vibeTags: ["food", "local", "culinary", "discovery"],
      featured: false, type: "segment", sponsor: { name: "Edible Monterey Bay" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "canna-conversation", name: "Canna Conversation", slug: "canna-conversation",
      description: "Curious about cannabis? Tune in as we chat about the ever-changing cannabis industry and highlight the best in the biz—Big Sur Canna Botanicals. Latest trends, benefits, products, and specials in the evolving landscape of cannabis.",
      hostIds: [], airTimes: [{ day: "Friday", start: "16:20", end: "16:35" }],
      coverImage: null, vibeTags: ["cannabis", "local", "wellness"],
      featured: false, type: "segment", sponsor: { name: "Big Sur Canna Botanicals" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── COMING SOON ──
    {
      id: "innovation-on-the-edge", name: "Innovation on the Edge", slug: "innovation-on-the-edge",
      description: "Plug into the electric pulse of the Monterey Bay's booming innovation economy. Craig and a rotating crew of visionaries dive into breakthrough trends and high-impact startups transforming the Central Coast—from AI to AgTech—spotlighting local dreamers and disruptors engineering a better world right here.",
      hostIds: [], airTimes: [],
      coverImage: null, vibeTags: ["tech", "startups", "innovation", "local", "future"],
      featured: false, type: "show", sponsor: { name: "El Avance, Santa Cruz Works & Digital Nest" }, comingSoon: true,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    }
  ],

  djs: [
    { id: "jeff-white", name: "Jeff White", slug: "jeff-white", bio: "The man who defines the sound of KRML and truly lives the local vibe. A multiple-time Triple A National Program Director of the Year nominee and multiple Monterey County Weekly's Best Radio DJ winner. When he's not curating the perfect Central Coast soundtrack, he's shaping the community — serving on the Monterey Peninsula Chamber of Commerce Board, fighting to protect our breaks as a former Chair of the Surfrider Foundation, and paddling out to surf the Bay with his family. Jeff is 100% KRML, 100% local.", photo: "/img/jeff-white.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Program Director", category: "dj" },
    { id: "jasmine-jones", name: "Jasmine Jones", slug: "jasmine-jones", bio: "From designing dynamic film sets in New York City to mastering the multifaceted world of KRML, Jasmine is the voice and energy behind your entertaining afternoons. She plays a crucial role in shaping the station's business and sound, bringing her unique creative flair to the Monterey Bay. She has found her true home on the bay and crafts every afternoon set with care and fabulous vibes.", photo: "/img/jasmine-jones.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Afternoons", category: "dj" },
    { id: "iris-berkeley", name: "Iris Berkeley", slug: "iris-berkeley", bio: "Your pilot for Modern Jetset — a weekly hour-long flight of eclectic new and recent releases, plus the vintage vibes that inspire them. Fresh, fabulous, and always on time.", photo: null, showIds: ["modern-jetset"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "carmel-holt", name: "Carmel Holt", slug: "carmel-holt", bio: "Creator of Sheroes Radio. Carmel champions the womxn defining today's music landscape with a weekly hour of diverse songs and conversations — 'SHEROES In The Spotlight.' One of KRML's most beloved programs.", photo: null, showIds: ["sheroes-radio"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "rob-reinhart", name: "Rob Reinhart", slug: "rob-reinhart", bio: "Radio veteran and host of Acoustic Cafe. Rob brings decades of expertise to Sunday mornings on the Monterey Coast, curating sets from Jason Isbell to The Lumineers — the sound of a Central Coast Sunday.", photo: null, showIds: ["acoustic-cafe"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "rosalie-howarth", name: "Rosalie Howarth", slug: "rosalie-howarth", bio: "A seasoned voice beloved for her decades at the Bay Area's legendary KFOG. Rosalie brings that same spirit of curation and community to the Putumayo World Music Hour, connecting Monterey Bay to the world.", photo: null, showIds: ["putumayo"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "leroy-downs", name: "Leroy Downs", slug: "leroy-downs", bio: "'The Jazz Cat.' Committed to curating the best in jazz — both classic and new — honoring KRML's deep roots in the genre immortalized in Clint Eastwood's Play Misty for Me. He connects the Monterey Jazz Festival's legacy to what's happening now.", photo: null, showIds: ["just-jazz"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "little-steven", name: "Little Steven Van Zandt", slug: "little-steven", bio: "Of the E Street Band. Little Steven curates the Underground Garage — a two-hour trip through all 60 years of Rock and Roll, from its deep roots to the best new bands in the world.", photo: null, showIds: ["underground-garage"], favoriteArtistIds: [], socialLinks: { instagram: "@littlestevenug" }, featured: false, category: "host" },
    { id: "todd-fisher", name: "Chef Todd Fisher", slug: "todd-fisher", bio: "Renowned Monterey chef and host of More Than a Mouthful. Todd brings deep knowledge of the Central Coast culinary scene to weekly conversations about food trends, cooking, and what's fresh at The Meatery in Seaside.", photo: null, showIds: ["more-than-a-mouthful"], favoriteArtistIds: [], socialLinks: {}, featured: false, category: "host" },
    { id: "kim-stemler", name: "Kim Stemler", slug: "kim-stemler", bio: "Director of the Monterey County Vintners and Growers Association. Kim explores how the storied winemaking history of Santa Cruz and Monterey has evolved into a world-class scene on Wine Down Wednesdays.", photo: null, showIds: ["wine-down-wednesdays"], favoriteArtistIds: [], socialLinks: {}, featured: false, category: "host" },
    { id: "mark-anderson", name: "Mark C. Anderson", slug: "mark-anderson", bio: "Edible Monterey Bay contributor and host of Friday Found Treasures. Mark uncovers hidden culinary gems and celebrates the extraordinary food culture of the Central Coast every Friday.", photo: null, showIds: ["friday-found-treasures"], favoriteArtistIds: [], socialLinks: {}, featured: false, category: "host" },
    { id: "perri-chaney", name: "Perri Chaney", slug: "perri-chaney", bio: "Our unstoppable Santa Cruz Ambassador, cruising the coast in search of the best local businesses and the next great song. With over 20 years of hospitality experience and an immense love for music — she's an avid singer herself — Perri brings the good times to everything she does. Off-air, catch her playing in the sunshine with her two little boys or enjoying a craft cocktail at a local distillery. She is the definition of Central Coast fun.", photo: "/img/perri-chaney.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Santa Cruz Ambassador", category: "team" },
    { id: "rhonda-howard", name: "Rhonda Howard", slug: "rhonda-howard", bio: "Rho is the undisputed queen of Central Coast cool, blending her special zeal with exceptional taste. When she's not tirelessly working to grow the KRML community, she's on the hunt for the region's next great find, cruising the consignment shops for stylish treasures. A domestic legend, she is also the maker of what many claim are the world's very best chocolate chip cookies — embodying the warm, generous spirit of the Monterey Bay. Rho is the heart that keeps our Central Coast community thriving and fabulous.", photo: "/img/rhonda-howard.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Community", category: "team" },
    { id: "craig-vachon", name: "Craig Vachon", slug: "craig-vachon", bio: "When he's not locked in a fierce battle with his two primary addictions — Rho's legendary chocolate chip cookies and singing at volume on international flights (noise-canceling headphones on, dignity off) — Craig serves as our resident cultural instigator and the self-proclaimed Knucklehead of Monterey Bay. Between his duties as a hobby farmer and his dedicated ballet practice — where reportedly he moves with all the grace and precision of a newborn water buffalo — Craig keeps the Central Coast spirit weird and wonderful.", photo: "/img/craig-vachon.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Cultural Instigator", category: "team" }
  ],

  team: [
    { id: "jeff-white",    name: "Jeff White",    role: "Program Director",      order: 1 },
    { id: "jasmine-jones", name: "Jasmine Jones", role: "Afternoons",            order: 2 },
    { id: "perri-chaney",  name: "Perri Chaney",  role: "Santa Cruz Ambassador", order: 3 },
    { id: "rhonda-howard", name: "Rhonda Howard", role: "Community",             order: 4 },
    { id: "craig-vachon",  name: "Craig Vachon",  role: "Cultural Instigator",   order: 5 }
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
      relatedShowIds: ["live-in-the-vines"],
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
      relatedShowIds: ["live-in-the-vines", "grateful-dead-hour"],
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
      relatedShowIds: ["sheroes-radio"],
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
      relatedShowId: "live-in-the-vines",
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
      relatedShowId: "grateful-dead-hour",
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
      relatedShowId: "mornings-with-marley",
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
      relatedShowId: "sheroes-radio",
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
      relatedShowId: "grateful-dead-hour",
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
      id: "soundtrack-club",
      name: "Soundtrack Club",
      ladder: "Listen",
      price: 9,
      billingInterval: "month",
      benefits: [
        "Early access to KRML Sessions before public release",
        "Member-only DJ playlists",
        "Discounts at partner venues and restaurants",
        "Monthly cultural note from the KRML team",
        "10% off the shop"
      ],
      featured: false,
      emotionalJob: "Stay part of Monterey Bay, wherever you are."
    },
    {
      id: "inner-circle",
      name: "Inner Circle",
      ladder: "Belong",
      price: 20,
      billingInterval: "month",
      benefits: [
        "Everything in Soundtrack Club",
        "Two guest passes to partner events per year",
        "Your name in the credits of KRML Sessions",
        "Invitation to the annual Inner Circle gathering",
        "First access to collab merch drops",
        "KRML archive residency — your Curator Session lives here"
      ],
      featured: true,
      emotionalJob: "You're not just a listener. You're part of what keeps this place alive."
    },
    {
      id: "curator-sessions",
      name: "Curator Sessions",
      ladder: "Create",
      price: 3000,
      billingInterval: "once",
      requiresTier: "inner-circle",
      benefits: [
        "A professionally produced 60-minute KRML recording session",
        "Published in the KRML archive — discoverable and shareable",
        "Full recording, highlight reel, and social clips — yours to keep",
        "Session remains public while Inner Circle membership is active",
        "Private archive copy preserved if membership lapses"
      ],
      featured: false,
      emotionalJob: "Your voice, your story — part of the KRML living archive.",
      archiveNote: "Your KRML session remains part of our living archive while you're an active Inner Circle member."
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
