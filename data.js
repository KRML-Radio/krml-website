// KRML site content (shows, people, shop, membership, partners) and shared code.
// Only put real, confirmed content here. Never add samples: leave a list empty instead.

// ── WAITING FOR KRML TO CONFIRM ──
// These are hidden on every page. To bring one back, change false to true. Nothing else is needed.
// Pages mark the parts with data-when-confirmed="name" (shown when true) and
// data-until-confirmed="name" (shown while false).
const KRML_CONFIRMED = {
  sessions: false,          // the Sessions on the homepage and /watch/, and the links to them (check videoUrl first: none has a video)
  otherWaysToListen: false, // Mobile App and Alexa / Sonos in the homepage player
  artists: false,           // the Artists section on Shows & Schedule, and the links to it
  shopClaims: false,        // on /shop/: shipping, materials, "We don't restock", "DJ designed", and early access for members
  innovationOnTheEdge: false // the show "Innovation on the Edge", under Coming soon on Shows & Schedule
};

const KRML_DATA = {

  shows: [

    // ── THURSDAY ──
    {
      id: "pub-talk", name: "Pub Talk", slug: "pub-talk",
      description: "The weekly community gathering spot where we host the Central Coast's essential voices (from local chefs and artists to civic leaders and cultural instigators) who are defining the Monterey Bay vibe. Pull up a stool, grab a pint, and engage in the kind of authentic conversation that turns neighbors into friends. Visit @krmlradio on Instagram for location and guest details.",
      line: "Pull up a stool, grab a pint, and engage in the kind of authentic conversation that turns neighbors into friends.",
      hostIds: [], airTimes: [{ day: "Thursday", start: "17:00", end: "18:00" }],
      coverImage: null, vibeTags: ["community", "conversation", "local", "culture"],
      featured: true, type: "show", sponsor: { name: "Alvarado Street Brewery" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── FRIDAY ──
    {
      id: "modern-jetset", name: "Modern Jetset", slug: "modern-jetset",
      description: "Host Iris Berkeley is your pilot for this weekly hour-long flight of eclectic new and recent releases, plus the vintage vibes that inspire them, all guaranteed fresh and fabulous. Come fly the fancy skies over Monterey Bay!",
      line: "A weekly hour-long flight of eclectic new and recent releases.",
      hostIds: ["iris-berkeley"], airTimes: [{ day: "Friday", start: "23:00", end: "00:00" }],
      coverImage: null, vibeTags: ["new-music", "eclectic", "discovery", "late-night"],
      featured: true, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── SATURDAY ──
    {
      id: "mornings-with-marley", name: "Mornings with Marley & Friends", slug: "mornings-with-marley",
      description: "Kick off your weekend with the official sounds of the Monterey Bay's reggae scene. Delivers the essential 'Good Vibez' of the Central Coast, brought to you by the locally-grown California Roots Music & Arts Festival, anchoring itself every Memorial Day weekend at the historic Monterey County Fairgrounds.",
      line: "Kick off your weekend with the official sounds of the Monterey Bay's reggae scene.",
      hostIds: [], airTimes: [{ day: "Saturday", start: "07:00", end: "10:00" }],
      coverImage: null, vibeTags: ["reggae", "morning", "positive", "weekend", "community"],
      featured: true, type: "show", sponsor: { name: "Cali Roots" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "sheroes-radio", name: "Sheroes Radio", slug: "sheroes-radio",
      description: "Inspired by the spirit of community and empowerment found on the Central Coast, Carmel Holt's Sheroes Radio celebrates the womxn defining today's music landscape. A dedicated hour of diverse songs and conversations with 'SHEROES In The Spotlight,' championing new voices and celebrating those who paved the way for a more inclusive future.",
      line: "Carmel Holt celebrates the womxn defining today's music landscape.",
      hostIds: ["carmel-holt"], airTimes: [{ day: "Saturday", start: "10:00", end: "11:00" }],
      coverImage: null, vibeTags: ["womxn", "empowerment", "diverse", "discovery", "inclusion"],
      featured: true, type: "show", sponsor: { name: "The Wahine Project" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "live-in-the-vines", name: "Live in the Vines Music Hour", slug: "live-in-the-vines",
      description: "A weekly spotlight on the best of the Monterey Bay music scene, featuring live performances from the 'Live in the Vines' concert series at Folktale Winery in Carmel Valley. Catch tracks from beloved acts like The Pacific Groove Band and Sarah Ocean, and hear who's slated for the upcoming season.",
      line: "A weekly spotlight on the best of the Monterey Bay music scene.",
      hostIds: [], airTimes: [{ day: "Saturday", start: "11:00", end: "12:00" }, { day: "Saturday", start: "19:00", end: "20:00", note: "Encore" }],
      coverImage: null, vibeTags: ["local-music", "live", "winery", "carmel-valley"],
      featured: true, type: "show", sponsor: { name: "Folktale Winery" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "underground-garage", name: "Little Steven's Underground Garage", slug: "underground-garage",
      description: "The Central Coast's essential Rock n' Roll dance party! Little Steven Van Zandt of the E Street Band curates a two-hour trip through all 60 years of Rock and Roll, from its deep roots to the best new rock bands in the world. History, anecdotes, fun facts, and occasional interviews.",
      line: "The Central Coast's essential Rock n' Roll dance party!",
      hostIds: ["little-steven"], airTimes: [{ day: "Saturday", start: "20:00", end: "22:00" }],
      coverImage: null, vibeTags: ["rock", "classic", "e-street", "dance", "late-night"],
      featured: false, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "passport-approved", name: "Passport Approved", slug: "passport-approved",
      description: "Global Music Flown into KRML. This independent, tastemaker radio show acts as your worldwide cultural guide, showcasing a wide array of global music talents and breaking essential emerging artists like Mon Rovia, Wet Leg and IDLES, giving the Monterey Bay scene an exclusive pass to the world's freshest sounds.",
      line: "Global Music Flown into KRML.",
      hostIds: [], airTimes: [{ day: "Saturday", start: "22:00", end: "00:00" }],
      coverImage: null, vibeTags: ["global", "world-music", "eclectic", "discovery", "emerging"],
      featured: false, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── SUNDAY ──
    {
      id: "grateful-dead-hour", name: "Grateful Dead Hour", slug: "grateful-dead-hour",
      description: "Tune in for a long, strange trip into the musical world of the Grateful Dead, featuring live performances, rare recordings, and interviews. A weekly journey honoring the iconic band's enduring legacy and deep Bay Area roots, from their early gigs in the region to the thriving Deadhead community right here in the Monterey Bay.",
      line: "A long, strange trip into the musical world of the Grateful Dead.",
      hostIds: [], airTimes: [{ day: "Sunday", start: "07:00", end: "08:00" }, { day: "Sunday", start: "20:00", end: "21:00" }],
      coverImage: null, vibeTags: ["grateful-dead", "jam", "psychedelic", "legacy", "bay-area"],
      featured: false, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "acoustic-cafe", name: "Acoustic Cafe", slug: "acoustic-cafe",
      description: "Hosted by renowned radio veteran Rob Reinhart, Acoustic Cafe is your expertly curated soundtrack for a serene Sunday morning on the Monterey Coast. Featuring the best acoustic songwriting talents (from Jason Isbell and Norah Jones to The Lumineers) with intimate interviews alongside a melodic collection of music.",
      line: "Your expertly curated soundtrack for a serene Sunday morning.",
      hostIds: ["rob-reinhart"], airTimes: [{ day: "Sunday", start: "08:00", end: "10:00" }],
      coverImage: null, vibeTags: ["acoustic", "folk", "soft-rock", "sunday", "morning"],
      featured: true, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "putumayo", name: "Putumayo World Music Hour", slug: "putumayo",
      description: "An immersive exploration of the world's rich musical tapestry, blending traditional and contemporary sounds from every corner of the globe. Guided by host Rosalie Howarth (beloved for her decades at KFOG), bringing that same spirit of curation and community to diverse international melodies.",
      line: "Traditional and contemporary sounds from every corner of the globe.",
      hostIds: ["rosalie-howarth"], airTimes: [{ day: "Sunday", start: "10:00", end: "11:00" }],
      coverImage: null, vibeTags: ["world-music", "global", "traditional", "cultural"],
      featured: false, type: "show", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "etown", name: "eTown", slug: "etown",
      description: "A classic variety show format blending live musical performances with insightful interviews. Backed by Coastal Roots Hospitality (featuring local institutions Montrio, Rio Grill, and Tarpys), a powerful voice for an artistically-rich, socially responsible, and environmentally sustainable world.",
      line: "Live musical performances with insightful interviews.",
      hostIds: [], airTimes: [{ day: "Sunday", start: "11:00", end: "12:00" }, { day: "Sunday", start: "19:00", end: "20:00", note: "Encore" }],
      coverImage: null, vibeTags: ["variety", "live-music", "sustainability", "community"],
      featured: false, type: "show", sponsor: { name: "Coastal Roots Hospitality" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "just-jazz", name: "Just Jazz KRML", slug: "just-jazz",
      description: "Join 'The Jazz Cat,' Leroy Downs, for a sonic exploration of the genre that is the historic backbone of KRML and the city of Monterey. From the station's roots (immortalized in Clint Eastwood's Play Misty for Me) to the world-class talent at the Monterey Jazz Festival.",
      line: "A sonic exploration of the genre that is the historic backbone of KRML.",
      hostIds: ["leroy-downs"], airTimes: [{ day: "Sunday", start: "17:00", end: "18:00" }],
      coverImage: null, vibeTags: ["jazz", "classic", "monterey", "history"],
      featured: true, type: "show", sponsor: { name: "Wild Fish Restaurant" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "bixby-bridge-blues", name: "Bixby Bridge Blues Hour", slug: "bixby-bridge-blues",
      description: "Your weekly journey through the soulful heart of the Monterey Bay. Deep into the essential roots of the genre, from the Delta foundations of Robert Johnson to modern innovators like Marcus King and Gary Clark Jr. Solid sets of classic and current tracks with plenty of unexpected turns.",
      line: "Your weekly journey through the soulful heart of the Monterey Bay.",
      hostIds: [], airTimes: [{ day: "Sunday", start: "18:00", end: "19:00" }],
      coverImage: null, vibeTags: ["blues", "roots", "classic", "soul"],
      featured: false, type: "show", sponsor: { name: "Destination 831" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── DAILY FEATURES ──
    {
      id: "surf-report", name: "Surfrider Surf Report", slug: "surf-report",
      description: "Your essential daily forecast for the open water. Latest swell direction, tide charts, and ocean conditions, ensuring our community of boaters and surfers knows when the Bay is firing. 100% focused on protecting the breaks and preserving the Monterey Bay.",
      line: "Your essential daily forecast for the open water.",
      hostIds: [], airTimes: [{ day: "Weekdays", start: "08:45", end: "08:50" }],
      coverImage: null, vibeTags: ["surf", "ocean", "conditions", "daily"],
      featured: false, type: "segment", sponsor: { name: "Surfrider Foundation Monterey County" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "sports-fix", name: "Peter B's Sports Fix", slug: "sports-fix",
      description: "Your essential dispatch for deep dives and high-stakes updates that define the Monterey Bay athletic scene, from high school rivalries and Hartnell, Cabrillo, and MPC to UCSC and CSUMB athletics. An informative, quintessentially KRML take on local sports.",
      line: "An informative, quintessentially KRML take on local sports.",
      hostIds: [], airTimes: [{ day: "Weekdays", start: "09:45", end: "10:00" }],
      coverImage: null, vibeTags: ["sports", "local", "athletics"],
      featured: false, type: "segment", sponsor: { name: "Peter B's" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "concert-calendar", name: "KRML Concert Calendar", slug: "concert-calendar",
      description: "Your backstage pass to the rhythm of the Central Coast. From Santa Cruz to Monterey, spotlighting the legendary sets you can't afford to miss at the Golden State Theatre, The Catalyst Club, and Felton Music Hall.",
      line: "Your backstage pass to the rhythm of the Central Coast.",
      hostIds: [], airTimes: [{ day: "Weekdays", start: "12:45", end: "12:50" }, { day: "Daily", start: "17:45", end: "17:50", note: "except Thursdays", except: ["Thursday"] }],
      coverImage: null, vibeTags: ["events", "concerts", "local", "listings"],
      featured: false, type: "segment", sponsor: { name: "Golden State Theatre, The Catalyst Club & Felton Music Hall" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "local-music-spotlight", name: "Local Music Spotlight", slug: "local-music-spotlight",
      description: "A daily discovery of our awesome local music scene, featuring artists and bands from a multitude of genres, from breakout Santa Cruz hardcore bands like Scowl to the diverse melodic voices that define our region.",
      line: "A daily discovery of our awesome local music scene.",
      hostIds: [], airTimes: [{ day: "Weekdays", start: "14:15", end: "14:20" }],
      coverImage: null, vibeTags: ["local-music", "discovery", "emerging"],
      featured: false, type: "segment", sponsor: { name: "Monterey Regional Airport" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "box-office-banter", name: "Box Office Banter", slug: "box-office-banter",
      description: "An engaging look into the world of theater, arts, and cultural events. Honoring Carmel's storied legacy as a legendary artist colony, keeping you connected to the vibrant creative scene at the Sunset Cultural Center with exclusive previews and insights.",
      line: "An engaging look into the world of theater, arts, and cultural events.",
      hostIds: [], airTimes: [{ day: "Monday", start: "16:15", end: "16:20" }],
      coverImage: null, vibeTags: ["arts", "theater", "culture", "carmel"],
      featured: false, type: "segment", sponsor: { name: "Sunset Cultural Center" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "meals-and-feels", name: "Meals and Feels", slug: "meals-and-feels",
      description: "Highlighting the stellar work of Meals on Wheels on the Monterey Peninsula. This amazing Pacific Grove team delivers a weekly serving of nutritious notes, deep community connection, and heartfelt compassion from the folks dedicated to nourishing our neighbors.",
      line: "The stellar work of Meals on Wheels on the Monterey Peninsula.",
      hostIds: [], airTimes: [{ day: "Tuesday", start: "14:45", end: "14:50" }],
      coverImage: null, vibeTags: ["community", "nonprofit", "local"],
      featured: false, type: "segment", sponsor: { name: "Meals on Wheels Monterey Peninsula" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "new-music-tasting", name: "KRML New Music Tasting Flight", slug: "new-music-tasting",
      description: "Discover fresh sounds and emerging artists. A blend of genres and styles, showcasing the latest tracks making waves in the music world and in rotation here on KRML.",
      line: "Discover fresh sounds and emerging artists.",
      hostIds: [], airTimes: [{ day: "Tuesday", start: "16:00", end: "16:05" }],
      coverImage: null, vibeTags: ["new-music", "discovery", "emerging"],
      featured: false, type: "segment", sponsor: null, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "more-than-a-mouthful", name: "More Than a Mouthful", slug: "more-than-a-mouthful",
      description: "Featuring renowned Chef Todd Fisher, we cut into the world of gastronomy: food trends, cooking tips, and what's fresh at The Meatery in Seaside. A delicious mix of entertainment, education, and mouth-watering conversation.",
      line: "Food trends, cooking tips, and what's fresh at The Meatery in Seaside.",
      hostIds: ["todd-fisher"], airTimes: [{ day: "Wednesday", start: "12:15", end: "12:20" }],
      coverImage: null, vibeTags: ["food", "chefs", "local", "gastronomy"],
      featured: false, type: "segment", sponsor: { name: "The Meatery" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "wine-down-wednesdays", name: "Wine Down Wednesdays", slug: "wine-down-wednesdays",
      description: "With Kim Stemler of the Monterey County Vintners and Growers Association, exploring how the storied winemaking history of Santa Cruz and Monterey has evolved into a world-class scene featuring local wineries like Scheid, CRU, and Wrath.",
      line: "Exploring the storied winemaking history of Santa Cruz and Monterey.",
      hostIds: ["kim-stemler"], airTimes: [{ day: "Wednesday", start: "16:15", end: "16:20" }],
      coverImage: null, vibeTags: ["wine", "local", "food-drink", "culture"],
      featured: false, type: "segment", sponsor: { name: "Monterey Beach Hotel" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "friday-found-treasures", name: "Friday Found Treasures", slug: "friday-found-treasures",
      description: "Celebrating the Monterey Bay region's extraordinary culinary excellence alongside Mark C. Anderson of Edible Monterey Bay. Diving deep into the area's vibrant food scene, uncovering hidden gems and showcasing the bold trends that make our local gastronomy truly world-class.",
      line: "The Monterey Bay region's extraordinary culinary excellence.",
      hostIds: ["mark-anderson"], airTimes: [{ day: "Friday", start: "12:15", end: "12:20" }],
      coverImage: null, vibeTags: ["food", "local", "culinary", "discovery"],
      featured: false, type: "segment", sponsor: { name: "Edible Monterey Bay" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },
    {
      id: "canna-conversation", name: "Canna Conversation", slug: "canna-conversation",
      description: "Curious about cannabis? Tune in as we chat about the ever-changing cannabis industry and highlight the best in the biz, Big Sur Canna Botanicals. Latest trends, benefits, products, and specials in the evolving landscape of cannabis.",
      line: "We chat about the ever-changing cannabis industry.",
      hostIds: [], airTimes: [{ day: "Friday", start: "16:20", end: "16:25" }],
      coverImage: null, vibeTags: ["cannabis", "local", "wellness"],
      featured: false, type: "segment", sponsor: { name: "Big Sur Canna Botanicals" }, comingSoon: false,
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    },

    // ── COMING SOON ──
    {
      id: "innovation-on-the-edge", name: "Innovation on the Edge", slug: "innovation-on-the-edge",
      description: "Plug into the electric pulse of the Monterey Bay's booming innovation economy. Craig and a rotating crew of visionaries dive into breakthrough trends and high-impact startups transforming the Central Coast (from AI to AgTech), spotlighting local dreamers and disruptors engineering a better world right here.",
      hostIds: [], airTimes: [],
      coverImage: null, vibeTags: ["tech", "startups", "innovation", "local", "future"],
      featured: false, type: "show", sponsor: { name: "El Avance, Santa Cruz Works & Digital Nest" }, comingSoon: true, whenConfirmed: "innovationOnTheEdge",
      relatedArtistIds: [], relatedEventIds: [], relatedMerchIds: []
    }
  ],

  djs: [
    { id: "jeff-white", name: "Jeff White", slug: "jeff-white", bio: "The man who defines the sound of KRML and truly lives the local vibe. A multiple-time Triple A National Program Director of the Year nominee and multiple Monterey County Weekly's Best Radio DJ winner. When he's not curating the perfect Central Coast soundtrack, he's shaping the community, serving on the Monterey Peninsula Chamber of Commerce Board, fighting to protect our breaks as a former Chair of the Surfrider Foundation, and paddling out to surf the Bay with his family. Jeff is 100% KRML, 100% local.", photo: "/img/jeff-white.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Program Director", category: "dj" },
    { id: "jasmine-jones", name: "Jasmine Jones", slug: "jasmine-jones", bio: "From designing dynamic film sets in New York City to mastering the multifaceted world of KRML, Jasmine is the voice and energy behind your entertaining afternoons. She plays a crucial role in shaping the station's business and sound, bringing her unique creative flair to the Monterey Bay. She has found her true home on the bay and crafts every afternoon set with care and fabulous vibes.", photo: "/img/jasmine-jones.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Afternoons", category: "dj" },
    { id: "iris-berkeley", name: "Iris Berkeley", slug: "iris-berkeley", bio: "Your pilot for Modern Jetset, a weekly hour-long flight of eclectic new and recent releases, plus the vintage vibes that inspire them. Fresh, fabulous, and always on time.", photo: null, showIds: ["modern-jetset"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "carmel-holt", name: "Carmel Holt", slug: "carmel-holt", bio: "Creator of Sheroes Radio. Carmel champions the womxn defining today's music landscape with a weekly hour of diverse songs and conversations: 'SHEROES In The Spotlight.' One of KRML's most beloved programs.", photo: null, showIds: ["sheroes-radio"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "rob-reinhart", name: "Rob Reinhart", slug: "rob-reinhart", bio: "Radio veteran and host of Acoustic Cafe. Rob brings decades of expertise to Sunday mornings on the Monterey Coast, curating sets from Jason Isbell to The Lumineers. It's the sound of a Central Coast Sunday.", photo: null, showIds: ["acoustic-cafe"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "rosalie-howarth", name: "Rosalie Howarth", slug: "rosalie-howarth", bio: "A seasoned voice beloved for her decades at the Bay Area's legendary KFOG. Rosalie brings that same spirit of curation and community to the Putumayo World Music Hour, connecting Monterey Bay to the world.", photo: null, showIds: ["putumayo"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "leroy-downs", name: "Leroy Downs", slug: "leroy-downs", bio: "'The Jazz Cat.' Committed to curating the best in jazz (both classic and new), honoring KRML's deep roots in the genre immortalized in Clint Eastwood's Play Misty for Me. He connects the Monterey Jazz Festival's legacy to what's happening now.", photo: null, showIds: ["just-jazz"], favoriteArtistIds: [], socialLinks: {}, featured: true, category: "host" },
    { id: "little-steven", name: "Little Steven Van Zandt", slug: "little-steven", bio: "Of the E Street Band. Little Steven curates the Underground Garage, a two-hour trip through all 60 years of Rock and Roll, from its deep roots to the best new bands in the world.", photo: null, showIds: ["underground-garage"], favoriteArtistIds: [], socialLinks: { instagram: "@littlestevenug" }, featured: false, category: "host" },
    { id: "todd-fisher", name: "Chef Todd Fisher", slug: "todd-fisher", bio: "Renowned Monterey chef and host of More Than a Mouthful. Todd brings deep knowledge of the Central Coast culinary scene to weekly conversations about food trends, cooking, and what's fresh at The Meatery in Seaside.", photo: null, showIds: ["more-than-a-mouthful"], favoriteArtistIds: [], socialLinks: {}, featured: false, category: "host" },
    { id: "kim-stemler", name: "Kim Stemler", slug: "kim-stemler", bio: "Director of the Monterey County Vintners and Growers Association. Kim explores how the storied winemaking history of Santa Cruz and Monterey has evolved into a world-class scene on Wine Down Wednesdays.", photo: null, showIds: ["wine-down-wednesdays"], favoriteArtistIds: [], socialLinks: {}, featured: false, category: "host" },
    { id: "mark-anderson", name: "Mark C. Anderson", slug: "mark-anderson", bio: "Edible Monterey Bay contributor and host of Friday Found Treasures. Mark uncovers hidden culinary gems and celebrates the extraordinary food culture of the Central Coast every Friday.", photo: null, showIds: ["friday-found-treasures"], favoriteArtistIds: [], socialLinks: {}, featured: false, category: "host" },
    { id: "perri-chaney", name: "Perri Chaney", slug: "perri-chaney", bio: "Our unstoppable Santa Cruz Ambassador, cruising the coast in search of the best local businesses and the next great song. With over 20 years of hospitality experience and an immense love for music (she's an avid singer herself), Perri brings the good times to everything she does. Off-air, catch her playing in the sunshine with her two little boys or enjoying a craft cocktail at a local distillery. She is the definition of Central Coast fun.", photo: "/img/perri-chaney.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Santa Cruz Ambassador", category: "team" },
    { id: "rhonda-howard", name: "Rhonda Howard", slug: "rhonda-howard", bio: "Rho is the undisputed queen of Central Coast cool, blending her special zeal with exceptional taste. When she's not tirelessly working to grow the KRML community, she's on the hunt for the region's next great find, cruising the consignment shops for stylish treasures. A domestic legend, she is also the maker of what many claim are the world's very best chocolate chip cookies, embodying the warm, generous spirit of the Monterey Bay. Rho is the heart that keeps our Central Coast community thriving and fabulous.", photo: "/img/rhonda-howard.jpg", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Community", category: "team" },
    { id: "craig-vachon", name: "Craig Vachon", slug: "craig-vachon", bio: "When he's not locked in a fierce battle with his two primary addictions, Rho's legendary chocolate chip cookies and singing at volume on international flights (noise-canceling headphones on, dignity off), Craig serves as our resident cultural instigator and the self-proclaimed Knucklehead of Monterey Bay. Between his duties as a hobby farmer and his dedicated ballet practice (where reportedly he moves with all the grace and precision of a newborn water buffalo), Craig keeps the Central Coast spirit weird and wonderful.", photo: "/img/craig-vachon.jpg", photoPosition: "center bottom", showIds: [], favoriteArtistIds: [], socialLinks: {}, featured: true, role: "Cultural Instigator", category: "team" }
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
      upcomingEventIds: [],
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
      upcomingEventIds: [],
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
      upcomingEventIds: [],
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
      upcomingEventIds: [],
      sessionIds: [],
      relatedShowIds: [],
      externalLinks: { website: "https://montereysymphony.org" },
      merchIds: []
    }
  ],

  // The Venues section on /go/. photo.position is the one place to move a photo in its frames: "0% 0%" is its top left,
  // "100% 100%" its bottom right. The files are img/venues/<file>-1600.webp and -800.webp (scripts/venue_photos.py).
  // color shows when there is no photo. venuesSectionOnly: event cards keep the venue's name as the sheet has it.
  venues: [
    {
      id: "sunset-center",
      name: "Sunset Center",
      slug: "sunset-center",
      city: "Carmel-by-the-Sea",
      geo: { lat: 36.5552, lng: -121.9233 },
      description: "The peninsula's premier venue. 718 seats, world-class acoustics, Carmel's cultural anchor.",
      website: "https://sunsetcenter.org",
      color: "#2B3349",
      photo: { file: "sunset-center", position: "88% 45%" }
    },
    {
      id: "henry-miller-library",
      name: "Henry Miller Memorial Library",
      slug: "henry-miller-library",
      city: "Big Sur",
      geo: { lat: 36.2318, lng: -121.7764 },
      description: "A bookstore, art space, and outdoor stage in the redwoods south of Carmel. Where KRML and Big Sur meet.",
      website: "https://henrymiller.org",
      otherNames: ["Henry Miller Library"],
      color: "#1A5A52"
    },
    {
      id: "golden-bough-playhouse",
      name: "Golden Bough Playhouse",
      slug: "golden-bough-playhouse",
      city: "Carmel-by-the-Sea",
      geo: { lat: 36.5540, lng: -121.9219 },
      description: "Historic theater turned versatile performance space. The neighborhood feeling of a real music room.",
      website: "https://pacificreptheatre.org",
      otherNames: ["Golden Bough"],
      color: "#503F36"
    },
    {
      id: "cannery-row-bandstand",
      name: "Cannery Row Bandstand",
      slug: "cannery-row-bandstand",
      city: "Monterey",
      geo: { lat: 36.6177, lng: -121.8997 },
      description: "Outdoor stage on the Row. Free shows, fog optional.",
      website: null,
      color: "#173A58"
    },
    {
      id: "golden-state-theatre",
      name: "Golden State Theatre",
      slug: "golden-state-theatre",
      city: "Monterey",
      website: "https://www.goldenstatetheatre.com",
      venuesSectionOnly: true,
      color: "#173A58",
      photo: { file: "golden-state-theatre", position: "60% 45%" }
    },
    {
      id: "kuumbwa-jazz-center",
      name: "Kuumbwa Jazz Center",
      slug: "kuumbwa-jazz-center",
      city: "Santa Cruz",
      website: "https://www.kuumbwajazz.org",
      venuesSectionOnly: true,
      otherNames: ["Kuumbwa Jazz", "Kuumbwa"],
      color: "#1A5A52",
      photo: { file: "kuumbwa-jazz-center", position: "100% 8%" }
    },
    {
      id: "rio-theatre",
      name: "Rio Theatre",
      slug: "rio-theatre",
      city: "Santa Cruz",
      website: "https://www.riotheatre.com",
      venuesSectionOnly: true,
      color: "#503F36",
      photo: { file: "rio-theatre", position: "40% 50%" }
    }
  ],

  // Events are NOT edited here. They load at page time from the Content-Sheet's
  // "Website" feed (published CSV, Published rows only): see loadEvents() below.
  // Each event: { id, name, slug, summary, description, startDateTime, endDateTime,
  //   allDay, venueId, venueName, address, locationTags, audience, ticketUrl,
  //   capacity, series, tags, image, source: { name, url } | null, featured,
  //   urgencyTier }. source is set only for Good Times, Santa Cruz Works and
  //   Partner venue listings and drives the "Listing from …" credit line.
  events: [],

  sessions: [
    {
      id: "session-sara-watkins-2026",
      title: "Sara Watkins Session",
      slug: "session-sara-watkins-2026",
      artistId: "sara-watkins",
      videoUrl: null,
      shortClipUrls: [],
      description: "Sara came in the morning before her Golden Bough show. Three songs, one take each. The kind of session that makes this job feel like a privilege.",
      publishDate: "2026-05-13",
      relatedShowId: "live-in-the-vines",
      relatedEventId: null,
      merchDropId: null,
      featured: true,
      urgencyTier: "P2_DAILY"
    },
    {
      id: "session-del-mccoury-2025",
      title: "Del McCoury Band Session",
      slug: "session-del-mccoury-2025",
      artistId: "del-mccoury",
      videoUrl: null,
      shortClipUrls: [],
      description: "Del and the boys set up in Studio A. The crew came in for lunch and ended up staying until 6pm.",
      publishDate: "2025-11-08",
      relatedShowId: "grateful-dead-hour",
      relatedEventId: null,
      merchDropId: null,
      featured: false,
      urgencyTier: "P3_FEATURED"
    }
  ],

  // What's happening right now, written by the station. Shown on /stay/. Empty = /stay/ hides the block
  // and /culture/ says the archive is empty. Each item: { id, title, type, description, timestamp,
  // expirationTime, urgencyTier, autoGenerated, locationTags, vibeTags }.
  rightNowItems: [],

  // Every product in the store (krml-94-7-shop.fourthwall.com). Names, prices, descriptions and photos come from
  // its product page. price is the store's starting price, and priceFrom marks products whose larger sizes cost more. imageScale evens out how big products look next to each
  // other, and imageOnWhite marks photos with their own white background.
  merchDrops: [
    {
      id: "krml-ts",
      name: "KRML T's",
      slug: "krml-ts",
      description: "Show your love for the Locals' Radio Station. Serving Monterey Bay and beyond.",
      price: 28,
      priceFrom: true,
      images: ["https://imgproxy.fourthwall.dev/LcJJikRXxl9ZqgDqW8QkiPBOteyVCUziFgukypXauS8/w:720/sm:1/enc/REtJvWx9OVAeR1ow/jftS2tyZaACL4qtS/Z6A3tYdVhrhFpyea/mxLigRUipX-JRHrO/NtK15k6aJqoeGU6A/qVwcvMW-Vl0uPS2i/_jcQZ3gHhQqmLebg/3ntlv6FZHD872doz/VMyrqo9DEfeEeSMa/fGIFnk5-4cXNBO1q/lYRVOPiUjRozkqyf/gYsB9ACeQPQ4Gu0D/tjsM9KeCM6YuGVJN/VHGtnJj2FORJWcF5/98xIq2Oset8.jpg"],
      imageSize: [720, 960],
      imageScale: 1.05,
      imageOnWhite: true,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krml-ts"
    },
    {
      id: "warm-krml-hoodie",
      name: "Warm KRML Hoodie",
      slug: "warm-krml-hoodie",
      description: "Show your love for the Locals' Radio Station. Serving Monterey Bay and beyond.",
      price: 39.95,
      priceFrom: true,
      images: ["https://imgproxy.fourthwall.dev/M97ZLsuTqqTHJRWG82mlsql-OFaK-oIhO7lBUSEUPac/w:720/sm:1/enc/ytIYwWzmQGsnsjL4/0qEs9l9LKrON5HgT/IqpU0UlNHoSwcsco/gy6H9S5tgk_EHcC7/dDztKbdHyM5XA7AI/K-1G-Xnu5fHLxS_S/qT9phxNap5FE9g1J/iApu2H_D0h7u1ZWb/gTc7tNJaem6CLo32/eFViXqRRYCEcxAgt/AoNJdSUHJBkg6piA/GDyKxiGXLrfR7ZhY/K-3Seqq84OyKY_6R/ByNkJMOCZ0zb3scI/Wl0MhU0RQWE.jpg"],
      imageSize: [720, 960],
      imageScale: 1.05,
      imageOnWhite: true,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/warm-krml-hoodie"
    },
    {
      id: "krmls-pride-embroidered-cap",
      name: "KRML's Pride (Embroidered Cap)",
      slug: "krmls-pride-embroidered-cap",
      description: "You are so cool, you own a few of these caps. Showing your love for the Locals' Radio Station. Serving Monterey Bay communities and beyond.",
      price: 19.99,
      images: ["https://imgproxy.fourthwall.dev/tU8YCo7I_yGS6o6FDfJ2_tzqU5JmTsa3DtaPmx8CQjY/w:720/sm:1/enc/sMt0kSSQF8T5ogMl/0IsAA2ESN0vmCyHy/T-wHIqWMz3DELsKC/fWMj_b4Ipb6s8m7E/XW9Gzkj4IYgIa0AP/2l634kxy-JzDr9g0/PSyVhWZK8qHvVMSf/9QwaLqaUyAB8J2C5/E3SW-jUGLt1ZtzUz/J3vYMgRP08wN6uNd/UaYpUeYqbfUFYCZY/ISaJli-fv7t1frMj/AEagxdSeXc5TsVPz/3cLi3lD2CY2z61FV/SzpkXIzg2Rg.jpg"],
      imageSize: [720, 960],
      imageScale: 1.3,
      imageOnWhite: true,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krmls-pride-embroidered-cap"
    },
    {
      id: "krml-serves-the-tea-or-coffee",
      name: "KRML serves the tea (or coffee)",
      slug: "krml-serves-the-tea-or-coffee",
      description: "Our best selling mug. Show your love for the Locals' Radio Station. Serving Monterey Bay communities and beyond.",
      price: 12.95,
      images: ["https://imgproxy.fourthwall.dev/lBkCXqJ8oh6lY_pMq-zQxIF4zI9nWGsDyDhB0GOxp2w/w:720/sm:1/enc/42bskiEvJCpBjVa3/86SDFvCnLsdWg3-Y/C3U-rLntpYvYCOoS/I042jBL--0MMwm9d/dqYbV07Dsh6K_4ta/Nl-y0xc5hv91xK3w/thMd6SqTp1nW_c6b/IWga5UqLL68Qbodl/GLuzzGxSaRFLjaYA/b1fuUCdULGoQqWmj/ZjbUKIQ5aaGmFo9Y/Gn0A07F302QdmwAg/SdPiEumfVwaP_RRU/Yh0DVv2YHjrHH-hk/eZv8zuhwtVM.jpg"],
      imageSize: [720, 960],
      imageScale: 1.25,
      imageOnWhite: true,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krml-serves-the-tea-or-coffee"
    },
    {
      id: "krml-tote-bag",
      name: "KRML Tote Bag",
      slug: "krml-tote-bag",
      description: "Show your love for the Locals' Radio Station. Serving Monterey Bay and beyond.",
      price: 24.35,
      images: ["https://imgproxy.fourthwall.dev/Q8z6zm26lXUPDZM6Op8DsoruxSguYLSeg-VFmrKK6jA/w:720/sm:1/enc/JmAdLJA35YH_LOye/z540OFer1Qvc9_49/34NPYR6rruGG69dy/FKdSsoKm9DJ-WhJc/qedF2g3eQJjvDE9z/HfEPcMpMJEdq6sXu/sznhS2KPW84d5zAU/LKnSK-wYky-A8_Tl/nfBpzmJQ_91dsBX0/Udo3ylNP0E2flFVc/uUYGD5A743rHqNxW/6wlCwWfIxZi3v0_X/N0cQAkq9QC0jjhlU/xcXkxit8M3yo0t0-/R7Ta4ufyuYo.jpg"],
      imageSize: [720, 960],
      imageScale: 0.95,
      imageOnWhite: true,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krml-tote-bag"
    },
    {
      id: "krml-sticker",
      name: "KRML Sticker",
      slug: "krml-sticker",
      description: "Show your love for the Locals' Radio Station. Serving Monterey Bay communities and beyond.",
      price: 4.99,
      images: ["https://imgproxy.fourthwall.dev/Bj89X4Ms38wUrszG1mVkLR9pVM5Ff4-4qlwOLAz1ZhU/w:720/sm:1/enc/_-KRUNBpr9otwwBj/l7T6ZuOlPa5NMWNg/Q0nB3eCyMTGRDqV3/R8ulEGN5mhnR-VUT/IPoguXQgPe36F9M-/3U26Mx7G4todYAvk/R3bzlUnaAq4fs7Jq/FMc58_0aPZ_TE90P/trtu_XF2tgzVTypY/LP8Npz7AohhfZzQ9/tPShpHXwls5dF3MJ/2fpY3AQfYVcdVTr-/e8wkuDYv57uZcqTU/KWRbKoxSglRuiHCY/sX-dQMC_ysc.webp"],
      imageSize: [720, 960],
      imageScale: 0.95,
      imageOnWhite: false,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krml-sticker"
    },
    {
      id: "krml-womens-crop-tee",
      name: "KRML Women's Crop Tee",
      slug: "krml-womens-crop-tee",
      description: "Show your KRML love with this women’s premium crop top featuring our KRML logo. A relaxed-fit, cropped streetwear essential for everyday wear, radio fans, and custom merch looks.",
      price: 28,
      images: ["https://imgproxy.fourthwall.dev/1gIvO6s9llZTZmSMU36zYbxSPSolO5YzoLIWm1t06WU/w:720/sm:1/enc/hW1ezps-7XEwbCyS/9AALyDMclVmckf0i/9RnVq1QR2DCKo-WR/FH_2lIW6CWkK1Sn3/iguOlSF_z6ytYamt/Am8bDyeI8LinZQ8v/ykIisIkV_gDcfoFL/p8-zeoZVJ_KblKaY/70nxAAY_Bbwxam17/a2ltqUesU9b-lAXr/gr8DsskL155olRnj/MwRgUMcSxzkOPZXB/J4Dc5Sk1uQShl2_e/t2vwme6M-KJvdC6O/dxBJPn4-MEU.jpg"],
      imageSize: [720, 960],
      imageScale: 1.2,
      imageOnWhite: true,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krml-womens-crop-tee"
    },
    {
      id: "krml-94-7-stainless-steel-tumbler",
      name: "KRML 94.7 Stainless Steel Tumbler",
      slug: "krml-94-7-stainless-steel-tumbler",
      description: "Eco-friendly 20 oz stainless steel tumbler with KRML 94.7 logo and tree graphic. Includes reusable straw and lid for sustainable beverage enjoyment. Show your love for the Locals' Radio Station. Serving Monterey Bay communities and beyond.",
      price: 26.99,
      images: ["https://imgproxy.fourthwall.dev/rtzEjB_fF5IqBNVvI4gbl5SWwaSpmNReK147SlK4JEg/w:720/sm:1/enc/IAUlE9iN5rXOABdB/wYFFcc27_CDsGsAB/zOuEttuIkYJ3Slci/FdV-3Z--MjTZAKeD/89XFGtN7UWFBMRYo/0EziuWYMVNY9J-RX/iA_SRTteJdngSnTs/LOReOUuusyqR7_eQ/OxjFWvNSRn_Jtd9w/7fncBc2sCfEaKjDx/tkkZ2HGC956k8H_2/xm9-psKrofgy4HsH/q5BtWJBE76yaVQPK/bbgMW2QyamyZySCd/Php4i0k87wY.webp"],
      imageSize: [720, 960],
      imageScale: 1,
      imageOnWhite: false,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krml-94-7-stainless-steel-tumbler"
    },
    {
      id: "krml-94-7-hardcover-bound-notebook-the-locals-journal",
      name: "KRML 94.7 Hardcover Bound Notebook",
      slug: "krml-94-7-hardcover-bound-notebook-the-locals-journal",
      description: "Get creative with the KRML 94.7 Hardcover Bound Notebook. 80 lined cream-colored pages in a 5.5\" x 8.5\" ultraHyde hardcover journal with a unique Redwood-inspired design. Show your love for the Locals' Radio Station. Serving the Monterey Bay communities and beyond.",
      price: 24,
      images: ["https://imgproxy.fourthwall.dev/89qg7AnQNim-pvCN-BX49eZuKbEmc_OT-2sfloLfrBQ/w:720/sm:1/enc/CuRs9MX8acEyGn0b/NbeoFoKc9CJFNvSs/IUJXGObvM5Qnos5C/GIniM9rwyh8AsnTE/H0-0_r_dokw6DYai/1ZXGwlrkmPRhrKds/uLx-zQ4VJm2GP2uK/VDuhbTkJdPg86M5e/m6OOWUJ9FH1Zw6BK/-4nYwhGvjcnxYDvc/OK_A3zpj4c3ekTdD/AE2idXW_KsYqLc53/5WS6EbNHCyjcNRsO/J94kfCE02pggafyg/Y9SsGkExX8k.webp"],
      imageSize: [720, 720],
      imageScale: 0.9,
      imageOnWhite: false,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krml-94-7-hardcover-bound-notebook-the-locals-journal"
    },
    {
      id: "krml-94-7-tree-logo-spiral-journal",
      name: "KRML 94.7 Tree Logo Spiral Journal",
      slug: "krml-94-7-tree-logo-spiral-journal",
      description: "Immerse yourself in creativity with the KRML Spiral Bound Journal. Featuring a durable laminated cover and 150 lined pages, this compact customizable journal is perfect for notes, plans, and sketches. Show your support for KRML 94.7 with this official merch.",
      price: 19.99,
      images: ["https://imgproxy.fourthwall.dev/U63Z0KUmkcB316pNKLGhq9TrnVXACpC90HAS3SZhKy8/w:720/sm:1/enc/7-B1ee6D7ZtNF1f6/AgLP4rxVsZ8cxsHA/1Ozvdbn7Fgjhus49/V0ykxVsBw2bJuB3K/8lKgHv37neFrqQWU/Eexb8eceJ-BrnuDc/e4nvNB7IBBwY3wjr/eh0em8KIZ7q2mfJQ/nSb1_w1NAZvAvYWp/pAYoPFHCdXDNnX8d/uX62HAWCrIUWqDDP/-BBQFtSYqjhoHCTI/0O6WAfZpydQZWa4G/dxuQRyGOqnCsHFCr/o4j_CHMB4PA.webp"],
      imageSize: [720, 720],
      imageScale: 1.05,
      imageOnWhite: false,
      dropType: "",
      relatedArtistId: null,
      relatedShowId: null,
      relatedSessionId: null,
      relatedEventId: null,
      availability: "",
      dropStart: null,
      dropEnd: null,
      urgencyTier: "",
      externalStoreUrl: "https://krml-94-7-shop.fourthwall.com/products/krml-94-7-tree-logo-spiral-journal"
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
        "Early access to Sessions before public release",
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
        "Your name in the credits of Sessions",
        "Invitation to the annual Inner Circle gathering",
        "First access to collab merch drops",
        "KRML archive residency, where your Curator Session lives"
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
        "Published in the KRML archive, discoverable and shareable",
        "Full recording, highlight reel, and social clips, yours to keep",
        "Session remains public while Inner Circle membership is active",
        "Private archive copy preserved if membership lapses"
      ],
      featured: false,
      emotionalJob: "Your voice, your story, part of the KRML living archive.",
      archiveNote: "Your KRML session remains part of our living archive while you're an active Inner Circle member."
    }
  ],

  // The homepage "This Week" strip and the /partners/ spotlight. null = both are hidden. Set it back to
  // null when the week is over. Fields: { name, category, tagline, message, week, url, cta, location }.
  advertiserOfTheWeek: null,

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

// "17:00" -> "5pm", "08:45" -> "8:45am" (airTimes in the shows list)
function formatAirTime(time) {
  const [h, m] = time.split(":").map(Number);
  return (h % 12 || 12) + (m ? ":" + String(m).padStart(2, "0") : "") + (h >= 12 ? "pm" : "am");
}

// Everything on air on one day ("Monday"), earliest first: [{ show, start, end, note }]
function getShowsOnDay(dayName) {
  const weekday = dayName !== "Saturday" && dayName !== "Sunday";
  return KRML_DATA.shows
    .filter(show => !show.comingSoon)
    .flatMap(show => show.airTimes
      .filter(a => (a.day === dayName || a.day === "Daily" || (a.day === "Weekdays" && weekday)) && !(a.except || []).includes(dayName))
      .map(a => ({ show, start: a.start, end: a.end, note: a.except ? "" : a.note || "" })))
    .sort((a, b) => a.start.localeCompare(b.start));
}

// What is on air now, then what comes next, in Pacific time wherever the visitor is:
// [{ show, start, end, note, startsAt, endsAt, day }], day 0 = today. Only shows from the list above.
function getNowAndNext(limit = 4, now = new Date()) {
  const days = { Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };
  const list = [];
  for (let day = -1; day <= 7; day++) {                  // from yesterday, for a show that runs past midnight
    const d = pacificParts(pacificDayAt(now, day, 12));
    const at = (time, addDays = 0) => pacificToDate(d.y, d.mo, d.d + addDays, ...time.split(":").map(Number));
    getShowsOnDay(days[d.weekday]).forEach(item => {
      const endsNextDay = item.end <= item.start;        // "00:00" is midnight at the end of the day
      list.push({ ...item, day, startsAt: at(item.start), endsAt: at(item.end, endsNextDay ? 1 : 0) });
    });
  }
  return list.filter(item => item.endsAt > now).sort((a, b) => a.startsAt - b.startsAt).slice(0, limit);
}

// The host of a show, or undefined
function getShowHost(show) {
  return KRML_DATA.djs.find(d => show.hostIds.includes(d.id));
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

// Utility: format date/time (always shown in Pacific time, wherever the reader is)
function formatEventTime(isoString, allDay = false) {
  const p = pacificParts(new Date(isoString));
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dateStr = `${p.weekday} ${months[p.mo - 1]} ${p.d}`;
  if (allDay) return dateStr;
  const ampm = p.h >= 12 ? "pm" : "am";
  const hours = p.h % 12 || 12;
  return `${dateStr} · ${hours}:${String(p.mi).padStart(2, "0")}${ampm}`;
}

// "Fri Jan 8 · 7:00pm" for an event (date only for all-day events)
function formatEventWhen(event) {
  return formatEventTime(event.startDateTime, event.allDay);
}

// Escape any text before putting it into HTML. Sheet values are always plain text.
function escapeHTML(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// "Venue · City" (or the sheet's venue name / address) as plain text
function getEventVenueLabel(event) {
  const venue = event.venueId ? getVenue(event.venueId) : null;
  if (venue) return venue.name + (venue.city ? " · " + venue.city : "");
  return event.venueName || event.address || "Monterey Bay";
}

// Only these Series values show as a tag on cards ("Community", "None" etc. are hidden)
const EVENT_TAG_SERIES = ["Road to January 21", "KRML Sessions"];
function getEventSeriesTag(event) {
  const s = String((event && event.series) || "").trim().toLowerCase();
  return EVENT_TAG_SERIES.find(x => x.toLowerCase() === s) || "";
}

// Series tag for cards; "Road to January 21" links to the grand opener page
function getEventSeriesTagHTML(event, className = "tag") {
  const label = getEventSeriesTag(event);
  if (!label) return "";
  if (label === "Road to January 21") {
    return `<a class="${className} tag--series-link" href="/grand-opener/" onclick="event.stopPropagation(); krmlTrack('series_tag_click',{series:'road-to-january-21'})">${escapeHTML(label)}</a>`;
  }
  return `<span class="${className}">${escapeHTML(label)}</span>`;
}

// Short audience note for cards, or "" for public events
function getEventAudienceLabel(event) {
  if (!event.audience || event.audience === "Public") return "";
  if (event.audience === "Public with member early access") return "Member early access";
  return event.audience;
}

/**
 * Credit line for events listed by an outside organization.
 * Returns "" when the event has no source, so those events render unchanged.
 * twoLines (homepage cards): the link goes on its own line.
 */
function getEventSourceCredit(event, className = "event-source", twoLines = false) {
  const src = event && event.source;
  if (!src || !src.name) return "";
  const id = String(event.id || "").replace(/[^a-z0-9_-]/gi, "");
  const link = /^https?:\/\//i.test(src.url || "")
    ? `${twoLines ? "<br>" : " · "}<a href="${escapeHTML(src.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation(); krmlTrack('event_source_click', {id:'${id}'})">View full listing</a>`
    : "";
  return `<p class="${className}">Listing from ${escapeHTML(src.name)}${link}</p>`;
}

// ============================================================
// EVENTS FEED: Content-Sheet "Website" tab, published as CSV
// ============================================================
const KRML_EVENTS_FEED_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSCpu6ehLVf5VuQAIXTzrY_MAXSc8uljLm6n6Z_D6Aqb3iJhS_xVabKtKV-1N62Jeq_kMESNhwJxmwP/pub?gid=2&single=true&output=csv";
const KRML_TZ = "America/Los_Angeles";
const EVENT_CREDIT_SOURCES = ["Good Times", "Santa Cruz Works", "Partner venue"];
const EVENT_AUDIENCES = ["Public", "Members only", "Public with member early access"];
// Towns looked for in an event's venue and address, for the location list on /go/ (Carmel Valley before Carmel)
const EVENT_PLACES = ["Carmel Valley", "Carmel", "Big Sur", "Pacific Grove", "Monterey", "Marina", "Seaside", "Salinas", "Santa Cruz",
  "Scotts Valley", "Capitola", "Aptos", "Felton", "Watsonville"];
// The town of venues whose events often come without one. Only for that list: the Venues section has its own in KRML_DATA.venues
const EVENT_VENUE_TOWNS = {
  "Cat & Cloud Training Lab & Roastery": "Santa Cruz",
  "Idea Fab Labs": "Santa Cruz",
  "Kuumbwa Jazz Center": "Santa Cruz",
  "Rio Theatre": "Santa Cruz",
  "Santa Cruz Civic Auditorium": "Santa Cruz"
};

// The town of an event, or "" when it isn't known. The last town named counts, because an address ends with it:
// "101 Monterey Ave, Capitola" is in Capitola.
function findEventTown(venueName, address, city) {
  const text = [venueName, address, city].join(", ");
  let town = "", at = -1;
  EVENT_PLACES.forEach(place => {
    const found = [...text.matchAll(new RegExp("\\b" + place + "\\b", "gi"))].pop();
    if (found && found.index > at) { town = place; at = found.index; }
  });
  const venue = String(venueName || "").toLowerCase();
  return town || EVENT_VENUE_TOWNS[Object.keys(EVENT_VENUE_TOWNS).find(v => venue.includes(v.toLowerCase()))] || "";
}

// The venue from KRML_DATA.venues an event is at, or null. Small differences in the name are fine: "The Rio Theatre",
// "Rio Theater" and "Rio Theatre, Santa Cruz" are all the Rio Theatre.
function findListedVenue(event) {
  const plain = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ")
    .replace(/['\u2019]/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/^(at )?(the )?/, "").replace(/\btheatre\b/g, "theater");
  const name = plain(event.venueName);
  return KRML_DATA.venues.find(v => [v.name, ...(v.otherNames || [])].some(n => (name + " ").startsWith(plain(n) + " "))) || null;
}

// RFC 4180-style CSV parser: quoted fields, "" escapes, commas and line breaks inside quotes
function parseCSV(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  let s = String(text || "");
  if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1); // byte-order mark
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQuotes) {
      if (c === '"') {
        if (s[i + 1] === '"') { field += '"'; i++; } else { inQuotes = false; }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(field); field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(field); rows.push(row);
      row = []; field = "";
    } else {
      field += c;
    }
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.some(v => v.trim() !== ""));
}

// Pacific-time helpers
const pacificFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: KRML_TZ, hourCycle: "h23", weekday: "short",
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
});
function pacificParts(date) {
  const p = {};
  pacificFormatter.formatToParts(date).forEach(x => { p[x.type] = x.value; });
  return { y: +p.year, mo: +p.month, d: +p.day, h: (+p.hour) % 24, mi: +p.minute, weekday: p.weekday };
}
// Pacific wall-clock time -> Date (handles PST/PDT)
function pacificToDate(y, mo, d, h = 0, mi = 0) {
  const wanted = Date.UTC(y, mo - 1, d, h, mi);
  let t = wanted;
  for (let i = 0; i < 3; i++) {
    const p = pacificParts(new Date(t));
    const shown = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi);
    if (shown === wanted) break;
    t += wanted - shown;
  }
  return new Date(t);
}
// A Pacific calendar day, offset by addDays, at the given hour
function pacificDayAt(date, addDays = 0, hour = 0) {
  const p = pacificParts(date);
  const u = new Date(Date.UTC(p.y, p.mo - 1, p.d + addDays));
  return pacificToDate(u.getUTCFullYear(), u.getUTCMonth() + 1, u.getUTCDate(), hour, 0);
}
function pacificDayKey(date) {
  const p = pacificParts(date);
  return p.y + "-" + p.mo + "-" + p.d;
}

// Dates: "Fri Jan 8, 2027", "Jan 8, 2027", "January 8 2027", "2027-01-08", "1/8/2027"
function parseSheetDate(value) {
  const s = String(value || "").trim();
  const months = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  let m, y, mo, d;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
  else if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) { y = +m[3]; mo = +m[1]; d = +m[2]; }
  else if ((m = s.match(/^(?:[A-Za-z]+\.?,?\s+)?([A-Za-z]{3,})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/))) {
    mo = months[m[1].slice(0, 3).toLowerCase()]; d = +m[2]; y = +m[3];
  }
  if (!y || !mo || !d) return null;
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  return { y, mo, d };
}

// Times: "7:00 PM", "7pm", "7:30 p.m.", "19:00", "noon"
function parseSheetTime(value) {
  const s = String(value || "").trim().toLowerCase().replace(/\./g, "").replace(/\s+/g, " ");
  if (!s) return null;
  if (s === "noon") return { h: 12, mi: 0 };
  if (s === "midnight") return { h: 0, mi: 0 };
  const m = s.match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*(am|pm|a|p)?$/);
  if (!m) return null;
  let h = +m[1];
  const mi = +(m[2] || 0);
  if (m[3]) {
    if (h < 1 || h > 12) return null;
    if (m[3][0] === "p" && h !== 12) h += 12;
    if (m[3][0] === "a" && h === 12) h = 0;
  } else if (m[2] === undefined) {
    return null; // a bare "7" is ambiguous
  }
  if (h > 23 || mi > 59) return null;
  return { h, mi };
}

// Only http(s) links are ever used
function safeHttpUrl(value) {
  const s = String(value || "").trim();
  return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : null;
}

// The address of an event's picture. Takes a direct https link, or a Google Drive share link, which is
// turned into the address of the picture itself (the file must be shared with anyone who has the link).
// .github/scripts/event_pictures.py has the same rules: change both.
const EVENT_DRIVE_HOSTS = ["drive.google.com", "docs.google.com", "drive.usercontent.google.com"];
function eventPictureAddress(link) {
  const s = safeHttpUrl(link);
  if (!s || !/^https:/i.test(s)) return null;
  let url;
  try { url = new URL(s); } catch (e) { return null; }
  if (!EVENT_DRIVE_HOSTS.includes(url.hostname)) return s;
  const inPath = url.pathname.match(/\/file\/(?:u\/\d+\/)?d\/([\w-]{10,})/);
  const id = inPath ? inPath[1] : /\/(open|uc|thumbnail|download)$/.test(url.pathname) ? url.searchParams.get("id") : null;
  if (!id || !/^[\w-]{10,}$/.test(id)) return null; // a folder or a document, not a picture
  const key = url.searchParams.get("resourcekey");
  return "https://drive.google.com/thumbnail?id=" + id + "&sz=w1200" + (key && /^[\w-]+$/.test(key) ? "&resourcekey=" + key : "");
}

function slugify(value) {
  return String(value || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 60) || "event";
}

// The site uses no em dashes. Event text comes from the Content-Sheet as typed, so dashes are
// cleaned on load: in titles a dash between two parts becomes a colon ("Jazz Night: Duo Set"),
// elsewhere it becomes a comma. En dashes in ranges with no spaces (7\u20139pm) are kept.
// check_dashes: allowed (this pattern finds dashes to remove)
const EVENT_DASH = /\s*(?:\u2014|&[m]dash;)\s*|\s+\u2013\s+/g;
function cleanEventDashes(text, isTitle) {
  if (!text) return text;
  let first = true;
  return String(text).replace(EVENT_DASH, () => {
    const sep = isTitle && first ? ": " : ", ";
    first = false;
    return sep;
  }).replace(/^[,:]\s*|[,:]\s*$/g, "");
}

// One CSV row (as { header: value }) -> event, or null if it can't be shown
function mapSheetRowToEvent(rec) {
  const get = key => String(rec[key] == null ? "" : rec[key]).trim();
  // Published rows are shown; Cancelled rows are shown as cancelled; everything else is skipped
  const status = get("status").toLowerCase();
  if (status !== "published" && status !== "cancelled" && status !== "canceled") return null;
  const name = cleanEventDashes(get("title"), true);
  const date = parseSheetDate(get("start date"));
  if (!name || !date) return null;

  const startTime = parseSheetTime(get("start time"));
  const endTime = parseSheetTime(get("end time"));
  const start = pacificToDate(date.y, date.mo, date.d, startTime ? startTime.h : 0, startTime ? startTime.mi : 0);
  let end = null;
  if (startTime && endTime) {
    end = pacificToDate(date.y, date.mo, date.d, endTime.h, endTime.mi);
    if (end <= start) end = pacificToDate(date.y, date.mo, date.d + 1, endTime.h, endTime.mi); // runs past midnight
  }

  const venueName = get("venue");
  const address = get("address");
  const venue = venueName
    ? KRML_DATA.venues.find(v => !v.venuesSectionOnly && v.name.toLowerCase() === venueName.toLowerCase()) || null
    : null;
  const place = findEventTown(venueName, address, venue ? venue.city : "");

  const audienceRaw = get("audience");
  const audience = EVENT_AUDIENCES.find(a => a.toLowerCase() === audienceRaw.toLowerCase()) || audienceRaw || "Public";

  const capacityNum = parseInt(get("capacity").replace(/[^0-9]/g, ""), 10);
  const series = get("series");

  const sourceRaw = get("source");
  const creditName = EVENT_CREDIT_SOURCES.find(s => s.toLowerCase() === sourceRaw.toLowerCase());
  const source = creditName
    ? { name: creditName === "Partner venue" ? (venueName || "Partner venue") : creditName, url: safeHttpUrl(get("source link")) }
    : null;

  return {
    id: slugify(name) + "-" + date.y + "-" + String(date.mo).padStart(2, "0") + "-" + String(date.d).padStart(2, "0"),
    name,
    slug: slugify(name),
    summary: cleanEventDashes(get("short summary")),
    description: cleanEventDashes(get("description")),
    startDateTime: start.toISOString(),
    endDateTime: end ? end.toISOString() : null,
    allDay: !startTime,
    venueId: venue ? venue.id : null,
    venueName,
    address,
    locationTags: place ? [place] : [],
    audience,
    ticketUrl: safeHttpUrl(get("rsvp link")),
    capacity: Number.isFinite(capacityNum) ? capacityNum : null,
    series,
    tags: series ? [series] : [],
    // Only with "Image rights OK" ticked. Pages show it with getEventPictureHTML()
    image: get("image rights ok").toUpperCase() === "TRUE" ? eventPictureAddress(get("image link")) : null,
    imageLink: get("image link"), // as typed in the sheet, to find the saved copy
    source,
    category: "",
    artistIds: [],
    featured: false,
    cancelled: status !== "published",
    urgencyTier: "P3_FEATURED"
  };
}

// Whole CSV -> sorted events (Published rows only)
function eventsFromCSV(text, now = new Date()) {
  const rows = parseCSV(text);
  if (!rows.length) return [];
  // "Short summary (1 line, for cards)" -> "short summary"
  const headers = rows[0].map(h => h.trim().toLowerCase().replace(/\s*\(.*\)\s*$/, ""));
  if (!headers.includes("status") || !headers.includes("title") || !headers.includes("start date")) {
    throw new Error("Events feed is missing the Status, Title or Start date column");
  }
  const seen = {};
  const todayKey = pacificDayKey(now);
  return rows.slice(1)
    .map(cells => {
      const rec = {};
      headers.forEach((h, i) => { rec[h] = cells[i]; });
      return mapSheetRowToEvent(rec);
    })
    .filter(Boolean)
    .map(e => {
      seen[e.id] = (seen[e.id] || 0) + 1;
      if (seen[e.id] > 1) e.id += "-" + seen[e.id];
      e.urgencyTier = pacificDayKey(new Date(e.startDateTime)) === todayKey ? "P2_DAILY" : "P3_FEATURED";
      return e;
    })
    .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime));
}

// Fetch the feed once per page. Resolves to KRML_DATA.events (possibly empty) and never rejects.
// A page may set window.KRML_EVENTS_FEED_URL before loading data.js to use another feed.
// Backups, tried in order when the live feed fails: the nightly copy written by
// .github/workflows/events-backup.yml (events-backup branch), then the copy in this repo.
const KRML_EVENTS_BACKUP_URLS = [
  "https://raw.githubusercontent.com/KRML-Radio/krml-website/events-backup/content/events-backup.csv",
  "/content/events-backup.csv"
];
let krmlEventsPromise = null;
function loadEvents() {
  if (krmlEventsPromise) return krmlEventsPromise;
  const url = (typeof window !== "undefined" && window.KRML_EVENTS_FEED_URL) || KRML_EVENTS_FEED_URL;
  // Live feed first; if it fails, the nightly backup, then the copy deployed with the site
  const sources = [url].concat(KRML_EVENTS_BACKUP_URLS);
  const fetchCSV = src => {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 10000) : null;
    return fetch(src, controller ? { signal: controller.signal } : undefined)
      .then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status + " from " + src);
        return res.text();
      })
      .finally(() => { if (timer) clearTimeout(timer); });
  };
  const trySource = i => fetchCSV(sources[i])
    .then(text => {
      KRML_DATA.events = eventsFromCSV(text);
      KRML_DATA.eventsStatus = i === 0 ? "loaded" : "backup";
      if (getUpcomingEvents().some(e => e.image)) loadEventPictureList(); // not awaited: the cards don't wait for it
      if (i > 0) console.warn("KRML: events feed unavailable, showing the backup from " + sources[i]);
    })
    .catch(err => {
      if (i + 1 < sources.length) return trySource(i + 1);
      KRML_DATA.events = [];
      KRML_DATA.eventsStatus = "error";
      console.warn("KRML: events feed and backups unavailable:", err && err.message);
    });
  krmlEventsPromise = trySource(0).then(() => KRML_DATA.events);
  return krmlEventsPromise;
}

// ------------------------------------------------------------
// Event pictures (decision 0016). The nightly job saves a small copy of each picture on the
// events-backup branch, with a list of which link belongs to which copy. The copy is shown if there
// is one, otherwise the original link, and if neither loads the card looks like one without a picture.
// A page may set window.KRML_EVENT_PICTURES_URL before loading data.js to use another list.
// ------------------------------------------------------------
const KRML_EVENT_PICTURES_URL = "https://raw.githubusercontent.com/KRML-Radio/krml-website/events-backup/content/event-images.json";
let krmlEventCopies = null;                 // link in the sheet -> address of its copy, once the list is in
const krmlEventBorders = new Map();         // link in the sheet -> color of a plain border, for the banner on /go/
let krmlEventPicturesAsked = false;
const krmlEventPicturesFailed = new Set();  // addresses that didn't load on this page

function loadEventPictureList() {
  if (krmlEventPicturesAsked) return;
  krmlEventPicturesAsked = true;
  const listUrl = new URL(window.KRML_EVENT_PICTURES_URL || KRML_EVENT_PICTURES_URL, location.href);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000); // then the original links are used
  fetch(listUrl, { signal: controller.signal })
    .then(res => res.ok ? res.json() : {})
    .catch(() => ({}))
    .then(list => {
      clearTimeout(timer);
      krmlEventCopies = new Map();
      Object.entries((list && list.images) || {}).forEach(([link, file]) => {
        if (/^[0-9a-f]{24}\.webp$/.test(file)) krmlEventCopies.set(link, new URL("event-images/" + file, listUrl).href);
      });
      Object.entries((list && list.borders) || {}).forEach(([link, color]) => {
        if (/^#[0-9a-f]{6}$/.test(color)) krmlEventBorders.set(link, color);
      });
      document.querySelectorAll("img[data-event-picture]:not([src])").forEach(showEventPicture);
      window.dispatchEvent(new CustomEvent("krml:event-pictures"));
    });
}

// The best address that hasn't failed: the saved copy, then the original. null without a picture.
function getEventPicture(event) {
  if (!event || !event.image) return null;
  const copy = krmlEventCopies && krmlEventCopies.get(event.imageLink);
  return [copy, event.image].find(a => a && !krmlEventPicturesFailed.has(a)) || null;
}

// The picture for a card, over the whole .event-card-image box. withoutPicture is what the card shows when
// there is none. The picture stays invisible until it has loaded, so a broken one is never seen.
function getEventPictureHTML(event, withoutPicture = "") {
  if (!getEventPicture(event)) return withoutPicture;
  const src = krmlEventCopies ? ` src="${escapeHTML(getEventPicture(event))}"` : ""; // no list yet: it is filled in later
  return `<img class="event-img" data-event-picture="${escapeHTML(event.id)}" alt="${escapeHTML(event.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="visibility:hidden"${src}>`
    + (withoutPicture ? `<template>${withoutPicture}</template>` : "");
}

function showEventPicture(img) {
  const address = getEventPicture(getEvent(img.dataset.eventPicture));
  if (address) { img.src = address; return; }
  const without = img.nextElementSibling;
  if (without && without.tagName === "TEMPLATE") without.replaceWith(without.content);
  img.remove();
}

// A picture fills its frame, and favors its upper part so heads stay in view. When that would cut off more than
// about a fifth of it (square and tall pictures, mostly), the whole picture is shown on plain fog instead.
// The frame keeps its size. Checked again when the frame changes, because the banner's shape does.
// The banner on /go/ (data-event-banner) has its own limit, so photos fill it: only a picture that would lose more than 40%,
// such as a tall poster, is whole there, on the dark color of the text panel. A picture with a plain border, such as a logo,
// is always whole in the banner, on the color of that border. The nightly job finds it, so only the saved copy has one.
const EVENT_PICTURE_MAX_CUT = 0.19;
const EVENT_BANNER_MAX_CUT = 0.4;
function getEventPictureBorder(img) {
  const event = img.parentElement.hasAttribute("data-event-banner") && getEvent(img.dataset.eventPicture);
  if (!event || !krmlEventCopies || krmlEventCopies.get(event.imageLink) !== img.src) return "";
  return krmlEventBorders.get(event.imageLink) || "";
}
function fitEventPicture(img) {
  if (!img.naturalWidth || !img.clientWidth || !img.clientHeight) return;
  const picture = img.naturalWidth / img.naturalHeight;
  const frame = img.clientWidth / img.clientHeight;
  const banner = img.parentElement.hasAttribute("data-event-banner");
  const border = getEventPictureBorder(img);
  const whole = !!border || 1 - Math.min(picture / frame, frame / picture) > (banner ? EVENT_BANNER_MAX_CUT : EVENT_PICTURE_MAX_CUT);
  img.style.objectFit = whole ? "contain" : "cover";
  img.style.objectPosition = whole ? "center" : "50% 10%";
  img.parentElement.style.background = border || (whole ? (banner ? "var(--color-charcoal)" : "var(--color-fog)") : "");
  img.classList.toggle("event-img--whole", whole);
  img.classList.toggle("event-img--border", !!border);
}
const krmlEventPictureFrames = typeof ResizeObserver !== "undefined"
  ? new ResizeObserver(entries => entries.forEach(e => fitEventPicture(e.target))) : null;

// load and error don't bubble, so they are caught on the way down
document.addEventListener("load", e => {
  const img = e.target;
  if (!img.matches || !img.matches("img[data-event-picture]")) return;
  fitEventPicture(img);
  img.style.visibility = "";
  if (krmlEventPictureFrames) krmlEventPictureFrames.observe(img);
}, true);
document.addEventListener("error", e => {
  const img = e.target;
  if (!img.matches || !img.matches("img[data-event-picture]")) return;
  krmlEventPicturesFailed.add(img.getAttribute("src"));
  showEventPicture(img);
  window.dispatchEvent(new CustomEvent("krml:event-pictures"));
}, true);

// When an event stops being shown: its end, else its start; all-day events last the whole day
function getEventCutoff(event) {
  if (event.endDateTime) return new Date(event.endDateTime);
  if (event.allDay) return pacificDayAt(new Date(event.startDateTime), 1, 0);
  return new Date(event.startDateTime);
}

// Events that aren't over yet, soonest first
function getUpcomingEvents(now = new Date()) {
  return KRML_DATA.events.filter(e => getEventCutoff(e) >= now);
}

// Date windows used by the Tonight / Weekend / This Week filters (Pacific time)
function getEventWindowEnd(filter, now = new Date()) {
  if (filter === "tonight") return pacificDayAt(now, 1, 4); // until 4am tomorrow
  if (filter === "weekend") {
    const order = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const wd = order.indexOf(pacificParts(now).weekday);
    const toMonday = ((8 - wd) % 7) || 7;
    return pacificDayAt(now, toMonday, 4); // through Sunday night
  }
  if (filter === "week") return pacificDayAt(now, 7, 4);
  return null;
}
function getEventsInWindow(filter, now = new Date()) {
  const end = getEventWindowEnd(filter, now);
  if (!end) return getUpcomingEvents(now);
  const endDay = pacificDayAt(end, 0, 0); // all-day events only count for days fully inside the window
  const start = filter === "weekend" ? pacificDayAt(end, -3, 0) : null; // the weekend starts on Friday, not today
  return getUpcomingEvents(now).filter(e => {
    const at = new Date(e.startDateTime);
    return at < (e.allDay ? endDay : end) && (!start || at >= start);
  });
}

// Is anything on? A cancelled event is still listed, but it doesn't make a night "on"
function hasEventsOn(events) {
  return events.some(e => !e.cancelled);
}

// The date button to start on: the first one with events, or null when the next 7 days are empty
function getFirstEventsFilter(now = new Date()) {
  return ["tonight", "weekend", "week"].find(f => hasEventsOn(getEventsInWindow(f, now))) || null;
}

const EVENT_FILTER_WORDS = { tonight: "tonight", weekend: "this weekend", week: "this week", all: "right now" };

// ============================================================
// CANCELLED EVENTS + ADD TO CALENDAR
// ============================================================
// "Cancelled" pill for cards and calendar rows ("" for normal events)
function getEventCancelledLabel(event, className = "event-cancelled") {
  return event && event.cancelled ? `<span class="${className}">Cancelled</span>` : "";
}

// Title text, struck through (with a screen-reader note) when cancelled
function getEventTitleHTML(event) {
  const name = escapeHTML(event.name);
  return event.cancelled ? `<s class="event-title-cancelled">${name}</s>` : name;
}

// End used for calendars: the sheet's End time, else 2 hours after the start
function getEventCalendarEnd(event) {
  return event.endDateTime ? new Date(event.endDateTime) : new Date(new Date(event.startDateTime).getTime() + 2 * 3600000);
}

function calendarUTCStamp(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function calendarDayStamp(date, addDays = 0) {
  const p = pacificParts(date);
  const u = new Date(Date.UTC(p.y, p.mo - 1, p.d + addDays));
  return u.getUTCFullYear() + String(u.getUTCMonth() + 1).padStart(2, "0") + String(u.getUTCDate()).padStart(2, "0");
}

function getEventLocationText(event) {
  const label = getEventVenueLabel(event);
  return [label === "Monterey Bay" ? "" : label, event.address].filter(Boolean).join(", ") || "Monterey Bay, CA";
}

function getEventPageUrl(event) {
  return "https://krml.com/go/#event-" + event.id;
}

// Google Calendar "add event" link (times in UTC; all-day events as dates)
function getGoogleCalendarUrl(event) {
  const start = new Date(event.startDateTime);
  const dates = event.allDay
    ? calendarDayStamp(start) + "/" + calendarDayStamp(start, 1)
    : calendarUTCStamp(start) + "/" + calendarUTCStamp(getEventCalendarEnd(event));
  const details = [event.summary || event.description, "More: " + getEventPageUrl(event)].filter(Boolean).join("\n\n");
  return "https://calendar.google.com/calendar/render?action=TEMPLATE"
    + "&text=" + encodeURIComponent(event.name)
    + "&dates=" + dates
    + "&ctz=" + encodeURIComponent(KRML_TZ)
    + "&details=" + encodeURIComponent(details)
    + "&location=" + encodeURIComponent(getEventLocationText(event));
}

function icsEscape(value) {
  return String(value || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

// Long .ics lines are folded at 75 characters
function icsFold(line) {
  const out = [];
  while (line.length > 75) { out.push(line.slice(0, 75)); line = " " + line.slice(75); }
  out.push(line);
  return out.join("\r\n");
}

function getEventICS(event) {
  const start = new Date(event.startDateTime);
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//KRML 94.7//krml.com//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:" + event.id + "@krml.com",
    "DTSTAMP:" + calendarUTCStamp(new Date()),
    event.allDay ? "DTSTART;VALUE=DATE:" + calendarDayStamp(start) : "DTSTART:" + calendarUTCStamp(start),
    event.allDay ? "DTEND;VALUE=DATE:" + calendarDayStamp(start, 1) : "DTEND:" + calendarUTCStamp(getEventCalendarEnd(event)),
    "SUMMARY:" + icsEscape(event.name),
    "DESCRIPTION:" + icsEscape([event.summary || event.description, getEventPageUrl(event)].filter(Boolean).join("\n\n")),
    "LOCATION:" + icsEscape(getEventLocationText(event)),
    "URL:" + getEventPageUrl(event),
    "STATUS:" + (event.cancelled ? "CANCELLED" : "CONFIRMED"),
    "END:VEVENT", "END:VCALENDAR"
  ];
  return lines.map(icsFold).join("\r\n") + "\r\n";
}

// Builds the .ics file in the browser and downloads it
function downloadEventICS(id) {
  const event = getEvent(id);
  if (!event) return;
  const blob = new Blob([getEventICS(event)], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = (event.slug || "krml-event") + ".ics";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  krmlTrack("event_add_to_calendar", { id, type: "ics" });
}

// "Add to calendar: Google · Apple/Outlook (.ics)" links; none for cancelled events.
// twoLines (homepage cards): the links go on their own line, without the colon.
function getAddToCalendarHTML(event, className = "event-addcal", twoLines = false) {
  if (!event || event.cancelled) return "";
  const id = String(event.id).replace(/[^a-z0-9_-]/gi, "");
  return `<p class="${className}" onclick="event.stopPropagation()">Add to calendar${twoLines ? "<br>" : ":"}
    <a href="${escapeHTML(getGoogleCalendarUrl(event))}" target="_blank" rel="noopener" onclick="krmlTrack('event_add_to_calendar',{id:'${id}',type:'google'})">Google</a> ·
    <a href="#" role="button" onclick="event.preventDefault(); downloadEventICS('${id}')">Apple / Outlook (.ics)</a></p>`;
}

// ============================================================
// NEWSLETTER (Bay Notes, via Kit) + EVENT SUBMISSIONS
// ============================================================
// Kit form embed: <script async data-uid="33fc4bf636" src="https://krml.kit.com/33fc4bf636/index.js">
// Set KRML_KIT_FORM_UID to "" to show a TODO placeholder instead of the form.
const KRML_KIT_FORM_UID = "33fc4bf636";
const KRML_KIT_FORM_SRC = "https://krml.kit.com/" + KRML_KIT_FORM_UID + "/index.js";
// Kit newsletter archive ("" = none yet; the /newsletter/ page hides the archive link)
const KRML_NEWSLETTER_ARCHIVE_URL = "https://krml.kit.com/profile";
// "Submit an event" Google Form (opens in a new tab)
const KRML_SUBMIT_EVENT_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfWJjfbkOFvPwEzVbr1fOyTWq7Z-uZlBECWvVEuJbIZE_mspg/viewform";

// Phone menu and keyboard: focus goes into the menu when it opens and back to its button when it closes.
// Runs after the page's own openMobileNav and closeMobileNav.
function followMenuFocus(e) {
  const menu = document.getElementById("mobile-overlay");
  const opener = document.querySelector(".site-nav-menu");
  if (!menu || !opener) return;
  const closing = e.type === "keydown" ? e.key === "Escape" : e.target === menu || !!e.target.closest(".mobile-drawer-close");
  if (e.type === "click" && opener.contains(e.target)) menu.querySelector(".mobile-drawer-close").focus({ preventScroll: true });
  else if (closing && (menu.contains(document.activeElement) || e.target === menu)) opener.focus({ preventScroll: true });
}

// Fills every <div data-newsletter-slot> with the Kit signup form.
// Kit's script replaces each <script data-uid="…"> it finds with the form.
function mountNewsletterForms(root) {
  (root || document).querySelectorAll("[data-newsletter-slot]:not([data-mounted])").forEach(slot => {
    slot.setAttribute("data-mounted", "1");
    if (!KRML_KIT_FORM_UID) {
      slot.innerHTML = '<p class="newsletter-todo">TODO: newsletter signup goes here (Kit embed code not set in data.js)</p>';
      return;
    }
    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-uid", KRML_KIT_FORM_UID);
    s.src = KRML_KIT_FORM_SRC;
    s.onerror = () => { slot.style.minHeight = "0"; }; // Kit is blocked: don't keep its space empty
    slot.appendChild(s);
  });
}

// After an RSVP click (links marked data-rsvp), offer Bay Notes once per visit
function showNewsletterPrompt(source) {
  try { if (sessionStorage.getItem("krml_nl_prompt")) return; sessionStorage.setItem("krml_nl_prompt", "1"); } catch (e) {}
  if (document.getElementById("nlPrompt")) return;
  const box = document.createElement("div");
  box.id = "nlPrompt";
  box.className = "nl-prompt";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-labelledby", "nlPromptTitle");
  box.innerHTML = `
    <button type="button" class="nl-prompt-close" aria-label="Close" onclick="document.getElementById('nlPrompt').remove()">×</button>
    <p class="nl-prompt-eyebrow">You're going? Nice.</p>
    <p class="nl-prompt-title" id="nlPromptTitle">Get Bay Notes, KRML's weekly email about what's on around the Bay.</p>
    <div data-newsletter-slot></div>
    <p class="nl-prompt-legal">Unsubscribe anytime. <a href="/privacy/">Privacy</a></p>`;
  document.body.appendChild(box);
  mountNewsletterForms(box);
  krmlTrack("newsletter_prompt_shown", { source: source || "rsvp" });
}

if (typeof document !== "undefined") {
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[data-rsvp]");
    if (a) setTimeout(() => showNewsletterPrompt("rsvp"), 300);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mountNewsletterForms());
  else mountNewsletterForms();
}

// "$24.35", or "From $28" when larger sizes cost more
function formatMerchPrice({ price, priceFrom }) {
  return (priceFrom ? "From $" : "$") + (Number.isInteger(price) ? price : price.toFixed(2));
}

// A product's photo on a sand square (homepage and /shop/). The link or heading around it says the name, so alt is empty.
function getMerchPhotoHTML(drop) {
  const [width, height] = drop.imageSize || [720, 720];
  return `<span class="merch-photo${drop.imageOnWhite ? " merch-photo--on-white" : ""}"><img src="${escapeHTML(drop.images[0])}" alt="" width="${width}" height="${height}" loading="lazy" decoding="async" style="--fit:${drop.imageScale || 1}"></span>`;
}

// Friendly empty state used on /go/, the homepage and /stay/. The Bay Notes line is beside the section's title there, not in this box
function getEventsEmptyStateHTML(className = "events-empty") {
  return `<div class="${className}" role="status">
    <p class="${className}-title">New events are coming soon.</p>
  </div>`;
}

// For a link to the Bay Notes signup on the same page: the browser scrolls there, and this moves the keyboard focus too
function focusSignup(e) {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;      // opened in a new tab or window
  const signup = document.getElementById("newsletter");
  signup.tabIndex = -1;
  signup.style.outline = "none";
  signup.focus({ preventScroll: true });
}

// ── WEBSITE FORMS (contact, session pitch, news tip, session inquiry, partner contact) ──
// One Google Apps Script web app sends them by email (source: docs/apps-script/forms.gs).
// The script picks the recipient itself; the addresses below are only shown to visitors
// when sending fails. FORM_ENDPOINT "" = not deployed yet: forms show the email fallback.
const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbwyktLfL7KRVk1nVlRzZtgsgUPYxizWPvi5rRgM80EWmvGySEE1TxczeqSnsOtdDWCJ/exec";
const KRML_FORM_FALLBACK_EMAIL = {
  general_contact: "krml@krml.com",
  session_pitch: "craig@krml.com",
  news_tip: "craig@krml.com",
  session_inquiry: "craig@krml.com",
  partner_contact: "salesteam@krml.com",
};

// Sends a <form> to FORM_ENDPOINT. Calls onSuccess() only after the script answers {ok:true};
// otherwise keeps what the visitor typed and shows an error in the form's [data-form-status].
// Never pass form contents to krmlTrack.
async function submitSiteForm(form, type, onSuccess) {
  if (!form.reportValidity()) return;
  const button = form.querySelector('[type="submit"]');
  const status = form.querySelector("[data-form-status]");
  const email = KRML_FORM_FALLBACK_EMAIL[type] || "krml@krml.com";
  const showError = (lead, next) => {
    if (!status) return;
    status.innerHTML = escapeHTML(lead) + " What you typed is still here. " + escapeHTML(next) +
      ' <a href="mailto:' + email + '">' + email + "</a>.";
    status.hidden = false;
  };
  if (status) { status.hidden = true; status.textContent = ""; }
  if (!FORM_ENDPOINT) {
    showError("Sorry, this form can't send messages yet.", "Please email it to");
    krmlTrack("form_submit_error", { form: type, reason: "no_endpoint" });
    return;
  }
  const fields = {};
  new FormData(form).forEach((value, key) => { fields[key] = String(value); });
  const label = button ? button.textContent : "";
  if (button) { button.disabled = true; button.textContent = "Sending…"; }
  form.setAttribute("aria-busy", "true");
  try {
    // text/plain keeps this a "simple" request, so the browser sends no CORS preflight
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ form: type, fields }),
    });
    const result = await res.json();
    if (!result || result.ok !== true) throw new Error("not sent");
    form.reset();
    krmlTrack("form_submit_success", { form: type });
    onSuccess();
  } catch (err) {
    showError("Sorry, your message didn't send.", "Please try again, or email");
    krmlTrack("form_submit_error", { form: type, reason: "send_failed" });
  } finally {
    if (button) { button.disabled = false; button.textContent = label; }
    form.removeAttribute("aria-busy");
  }
}

// ── ANALYTICS (Umami Cloud) ──
// Umami counts page views itself, so page_view is never forwarded. Of everything passed to
// krmlTrack, only the names listed here go to Umami, and only as the plain name on the right:
// no properties, names, emails or message text. Everything else stays in window.__krml_analytics.
const KRML_UMAMI_SRC = "https://cloud.umami.is/script.js";
const KRML_UMAMI_WEBSITE_ID = "32d69557-839c-40f7-a85a-312b70abbf41";
const KRML_UMAMI_DOMAINS = "krml.com,www.krml.com"; // nothing is counted on other addresses
const KRML_UMAMI_EVENTS = {
  // Leaves for the Fourthwall membership checkout
  membership_join_click: "join_click",
  membership_tier_click: "join_click",
  watch_membership_click: "join_click",
  meaning_cta_click: "join_click",
  grand_opener_join_click: "join_click",
  concierge_membership_click: "join_click",
  // Looks at membership on this site
  nav_membership_click: "membership_click",
  drawer_membership_click: "membership_click",
  membership_hero_cta: "membership_click",
  membership_hero_archive: "membership_click",
  final_cta_click: "membership_click",
  watch_learn_more: "membership_click",
  // Every button labeled RSVP. A button that says "tickets" would be "ticket_click"; there is none yet
  grand_opener_rsvp_click: "rsvp_click",
  event_ticket_click: "rsvp_click",
  featured_ticket_click: "rsvp_click",
  concierge_ticket_click: "rsvp_click",
  newsletter_prompt_shown: "newsletter_prompt",
  // Pressing play on any page; not stop, not trying again, not links to /listen/
  player_play: "listen_click",
  merch_shop_click: "shop_click",
  merch_alldrops_click: "shop_click",
  event_add_to_calendar: "add_to_calendar",
  // Only after the form was really sent
  form_submit_success: "form_submit",
};

let krmlUmamiQueue = []; // clicks made before Umami has loaded; null once it has failed

function getUmamiEventName(event, props) {
  if (!Object.prototype.hasOwnProperty.call(KRML_UMAMI_EVENTS, event)) return "";
  const name = KRML_UMAMI_EVENTS[event];
  // Curator Sessions has no checkout yet, so its button isn't a join
  if (name === "join_click" && props && props.tier === "curator-sessions") return "membership_click";
  return name;
}

// Umami may be blocked, slow or broken: nothing here may throw or hold up the page
function sendToUmami(name) {
  try {
    if (window.umami && typeof window.umami.track === "function") {
      Promise.resolve(window.umami.track(name)).catch(() => {});
    } else if (krmlUmamiQueue && krmlUmamiQueue.length < 20) {
      krmlUmamiQueue.push(name);
    }
  } catch (e) {}
}

function loadUmami() {
  if (document.querySelector("script[data-website-id]")) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = KRML_UMAMI_SRC;
  s.setAttribute("data-website-id", KRML_UMAMI_WEBSITE_ID);
  s.setAttribute("data-domains", KRML_UMAMI_DOMAINS);
  s.setAttribute("data-exclude-search", "true");
  s.setAttribute("data-exclude-hash", "true");
  s.onload = () => {
    const waiting = krmlUmamiQueue || [];
    krmlUmamiQueue = null;
    waiting.forEach(sendToUmami);
  };
  s.onerror = () => { krmlUmamiQueue = null; };
  document.head.appendChild(s);
}

// Analytics hook: every interaction calls this; see KRML_UMAMI_EVENTS for what is sent on
function krmlTrack(event, props = {}) {
  const payload = { event, timestamp: new Date().toISOString(), ...props };
  if (typeof window === "undefined") return;
  if (window.__krml_analytics) window.__krml_analytics.push(payload);
  const name = getUmamiEventName(event, props);
  if (name) sendToUmami(name);
}

if (typeof document !== "undefined") {
  // After the page has loaded, so a slow Umami can't hold it up; earlier clicks wait in the queue
  if (document.readyState === "complete") loadUmami();
  else window.addEventListener("load", loadUmami);
  // The phone menu is the same markup on every page, so its Membership link is tracked here
  document.addEventListener("click", e => {
    if (e.target.closest && e.target.closest("a.mobile-drawer-link[href='/membership/']")) krmlTrack("drawer_membership_click");
  });
}

// ── LIVE PLAYER ──
// One audio element for the whole page. Every button with data-krml-play starts and stops it, and
// every part of the page that shows the player follows the same state:
//   idle -> connecting -> playing, or error (press play to try again), or tap (another tab made the sound and is
//   gone, and the browser won't let this one start by itself).
// Nothing is requested from AmperWave until someone presses play. Stopping drops the connection,
// so pressing play again starts at the live moment.
// Markup: [data-krml-play] button, [data-player-icon] its svg, [data-play-label] its text if it has any,
// [data-player-line] the bar's text line, [data-player-show] the small line above it on some pages,
// [data-player-live] LIVE badges. Pages can also listen for the "krml:player" event.
// false: every link is a normal page load again, which stops the music, and each tab plays by itself (decision 0011)
const KRML_KEEP_PLAYING = true;
const KRML_STREAM_URL = "https://live.amperwave.net/direct/krml-krmlamaac-ibc1";
const KRML_SONG_URL = "https://api-nowplaying.amperwave.net/api/v1/prtplus/nowplaying/1/2225/nowplaying.json";
const KRML_SONG_EVERY_MS = 30000;
const KRML_SONG_MAX_AGE_MS = 20 * 60000;   // an older entry isn't what's on now
const KRML_CONNECT_TIMEOUT_MS = 20000;
const KRML_TAKEOVER_TIMEOUT_MS = 8000;     // some browsers hold back a tab nobody has looked at, without saying so
const KRML_PLAYER_LINES = {
  idle: "KRML 94.7",
  connecting: "Connecting…",
  playing: "KRML 94.7",
  error: "No signal. Press play.",
  tap: "Tap to keep listening",
};
const KRML_PLAYER_BUTTONS = {
  idle: "Play KRML",
  connecting: "Pause KRML",
  playing: "Pause KRML",
  error: "Play KRML",
  tap: "Play KRML",
};
// Screen readers hear one of two names for the bar's button: Play KRML or Pause KRML. This says what happened
const KRML_PLAYER_NEWS = {
  idle: "Stopped",
  connecting: "Connecting",
  playing: "Playing KRML 94.7 live",
  error: KRML_PLAYER_LINES.error,
  tap: "KRML has stopped. Tap to keep listening.",
};
// The page that owns the audio when this page is shown in its frame, otherwise null
const KRML_OWNER = (() => {
  try { return window.frameElement && window.frameElement.id === "krmlFrame" && window.parent.krmlFrame ? window.parent : null; }
  catch (e) { return null; }
})();
const KRML_PLAY_ICON = '<polygon points="5,3 19,12 5,21"/>';
const KRML_PAUSE_ICON = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';

let krmlAudio = null;
let krmlVolume = 0.8;
let krmlPlayerState = "idle";
let krmlSoundHere = false;    // this tab makes the sound, or is about to; false when it follows another tab
let krmlPlayRun = 0;          // answers from an earlier play() are ignored
let krmlSong = null;          // { artist, title } or null
let krmlSongTimer = null;
let krmlSongRun = 0;          // answers from an earlier run are ignored
let krmlConnectTimer = null;

function krmlPlayerActive() {
  return krmlPlayerState === "connecting" || krmlPlayerState === "playing";
}

function getSongLine() {
  if (!krmlSong) return KRML_PLAYER_LINES.playing;
  return krmlSong.artist ? krmlSong.artist + ", “" + krmlSong.title + "”" : krmlSong.title;
}

// What the player shows now; pages in the frame (see KEEP PLAYING BETWEEN PAGES) follow this
function getKrmlPlayerView() {
  return { state: krmlPlayerState, song: krmlSong };
}

// Text always goes in through textContent, so nothing from the song feed can become HTML
function renderKrmlPlayer() {
  const state = krmlPlayerState;
  const playing = state === "playing";
  const each = (selector, fn) => document.querySelectorAll(selector).forEach(fn);
  each("[data-krml-play]", button => {
    const label = button.querySelector("[data-play-label]");
    if (label) {
      if (!label.dataset.playLabel) label.dataset.playLabel = label.textContent.trim();
      label.textContent = { connecting: "Connecting…", playing: "Stop listening", error: "Try again", tap: KRML_PLAYER_LINES.tap }[state] || label.dataset.playLabel;
    } else {
      button.setAttribute("aria-label", KRML_PLAYER_BUTTONS[state]);
    }
  });
  each("[data-player-icon]", svg => { svg.innerHTML = playing ? KRML_PAUSE_ICON : KRML_PLAY_ICON; });
  each("[data-player-live]", badge => { badge.hidden = !playing; });
  each("[data-player-show]", el => { el.textContent = playing ? "Live · KRML 94.7" : "KRML 94.7"; });
  each("[data-player-line]", el => { el.textContent = playing ? getSongLine() : KRML_PLAYER_LINES[state]; });
  each(".audio-player", bar => showTapButton(bar, state === "tap"));
  document.dispatchEvent(new CustomEvent("krml:player", { detail: { state, song: playing ? krmlSong : null } }));
  if (krmlFrame.page) krmlFrame.page.krmlFollowPlayer(getKrmlPlayerView());
}

// The bar's text makes way for a real button when the browser needs a tap to go on
function showTapButton(bar, show) {
  const button = bar.querySelector(".krml-tap");
  if (show === !!button) return;
  bar.toggleAttribute("data-krml-tap", show);
  if (!show) {
    const hadFocus = button === document.activeElement;
    button.remove();
    if (hadFocus) bar.querySelector("[data-krml-play]").focus();
    return;
  }
  if (!document.getElementById("krmlTapStyle")) {
    const style = document.createElement("style");
    style.id = "krmlTapStyle";
    style.textContent = ".audio-player[data-krml-tap] .player-info{display:none}"
      + ".krml-tap{margin-right:auto;padding:0 16px;min-height:40px;border:0;border-radius:999px;background:var(--color-gold,#C9A66B);color:var(--color-charcoal,#1F1F1F);font:600 .875rem/1.5 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Helvetica,Arial,sans-serif;white-space:nowrap;cursor:pointer}";
    document.head.appendChild(style);
  }
  const tap = document.createElement("button");
  tap.type = "button";
  tap.className = "krml-tap";
  tap.dataset.krmlPlay = "keep_listening";
  tap.innerHTML = "<span data-play-label></span>";
  tap.firstChild.textContent = tap.firstChild.dataset.playLabel = KRML_PLAYER_LINES.tap;
  bar.querySelector(".player-info").after(tap);
}

function announceForScreenReaders(text) {
  const status = document.getElementById("krmlPlayerStatus");
  if (status) status.textContent = text;
}

function setKrmlPlayerState(state) {
  if (state === krmlPlayerState) return;
  krmlPlayerState = state;
  clearTimeout(krmlConnectTimer);
  if (state === "connecting" && krmlSoundHere) krmlConnectTimer = setTimeout(failKrmlPlayer, KRML_CONNECT_TIMEOUT_MS);
  renderKrmlPlayer();
  tellTabs();
  // Screen readers hear the state, not every song
  announceForScreenReaders(KRML_PLAYER_NEWS[state]);
}

function getKrmlAudio() {
  if (krmlAudio) return krmlAudio;
  const audio = krmlAudio = new Audio();
  audio.preload = "none";
  // Late events from sound this tab no longer makes must not touch the player: it may follow another tab by now
  const active = () => krmlSoundHere && krmlPlayerActive();
  audio.addEventListener("playing", () => {
    if (!active()) return;
    setKrmlPlayerState("playing");
    if (!krmlSongRun) startSongUpdates();
  });
  audio.addEventListener("waiting", () => { if (active() && krmlPlayerState === "playing") setKrmlPlayerState("connecting"); });
  audio.addEventListener("error", () => { if (active()) failKrmlPlayer(); });
  audio.addEventListener("ended", () => { if (active()) failKrmlPlayer(); });
  // Paused by something else (headphones, a call, the lock screen): disconnect too, so it isn't behind later
  audio.addEventListener("pause", () => {
    if (!active() || !audio.paused) return;
    if (audio.ended || audio.error) failKrmlPlayer();
    else stopKrmlPlayer();
  });
  return audio;
}

// track is the krmlTrack of the page whose button was pressed. Going on after "Tap to keep listening" is the
// same listen, so it isn't counted again.
function startKrmlPlayer(source, track = krmlTrack) {
  if (krmlPlayerActive()) return;
  track({ error: "player_retry", tap: "player_resume" }[krmlPlayerState] || "player_play", { source: source || "" });
  krmlSoundHere = true;
  playKrmlHere(failKrmlPlayer);
  claimKrmlSound();
}

// onRefused is called when the browser won't play without a tap
function playKrmlHere(onRefused) {
  const run = ++krmlPlayRun;
  const audio = getKrmlAudio();
  setKrmlPlayerState("connecting");
  audio.src = KRML_STREAM_URL;
  audio.volume = krmlVolume;
  // AbortError only means someone pressed stop first
  Promise.resolve(audio.play()).catch(err => {
    const name = err && err.name;
    if (name === "AbortError" || run !== krmlPlayRun || !krmlSoundHere || !krmlPlayerActive()) return;
    if (name === "NotAllowedError") onRefused();
    else failKrmlPlayer();
  });
}

// Drops the connection. pause() alone would keep downloading and fall behind.
function disconnectKrmlPlayer() {
  krmlSoundHere = false;
  krmlPlayRun++;
  clearTimeout(krmlConnectTimer);
  stopSongUpdates();
  if (!krmlAudio) return;
  krmlAudio.pause();
  krmlAudio.removeAttribute("src");
  krmlAudio.load();
}

function stopKrmlPlayer() {
  if (!krmlPlayerActive()) return;
  krmlTrack("player_stop");
  postToTabs({ type: "stop" });
  goQuiet("idle");
}

function failKrmlPlayer() {
  krmlTrack("player_error");
  goQuiet("error");
}

function goQuiet(state) {
  setKrmlPlayerState(state);
  leaveKrmlQueue();
  if (krmlSoundHere) disconnectKrmlPlayer();
  // Kept a moment, so the other tabs hear about it before the browser could offer them the sound
  if (krmlTabs.lead) krmlTabs.timer = setTimeout(releaseKrmlSound, 1000);
}

function setKrmlVolume(value) {
  applyKrmlVolume(value);
  postToTabs({ type: "volume", volume: krmlVolume });
}

function applyKrmlVolume(value) {
  krmlVolume = Math.min(1, Math.max(0, Number(value) || 0));
  if (krmlAudio) krmlAudio.volume = krmlVolume;
}

// ── ONE KRML ACROSS OPEN TABS (decision 0012) ──
// The tab that makes the sound (the lead) holds a Web Lock and tells the others what it does over a
// BroadcastChannel. The others show the same player and send stop and volume to it. While KRML plays they wait
// in line for the lock, so when the lead is closed or crashes the browser itself gives it to the next tab,
// which goes on playing. Pressing play always takes the lock, because a press is what lets a tab make sound.
// Pages in the frame aren't tabs: they follow their owner page. A browser without these two features (or an
// address without https) plays KRML in each tab by itself.
const KRML_SOUND_LOCK = "krml-sound";
const krmlTabs = {
  channel: null,   // null when tabs can't work together
  lead: false,     // this tab holds the lock
  release: null,   // gives the lock back
  timer: null,
  waiting: null,   // AbortController while in line for the lock
  refused: false,  // the browser didn't let this tab start by itself; out of the line until KRML plays again
  term: 0,         // goes up with every new lead, so late news from an earlier one is ignored
};

function postToTabs(message) {
  if (krmlTabs.channel) krmlTabs.channel.postMessage(message);
}

function tellTabs() {
  if (krmlTabs.lead) postToTabs({ type: "state", term: krmlTabs.term, state: krmlPlayerState, song: krmlSong, volume: krmlVolume });
}

function joinKrmlTabs() {
  if (!KRML_KEEP_PLAYING || typeof BroadcastChannel !== "function" || !navigator.locks) return;
  try {
    krmlTabs.channel = new BroadcastChannel("krml-tabs");
    krmlTabs.channel.onmessage = e => hearKrmlTab(e.data);
    postToTabs({ type: "hello" });                       // the lead, if there is one, answers with its state
  } catch (e) {
    krmlTabs.channel = null;
  }
}

function hearKrmlTab(message) {
  if (message.type === "hello") {
    tellTabs();
  } else if (message.type === "volume") {
    applyKrmlVolume(message.volume);
    renderKrmlPlayer();
  } else if (message.type === "stop") {
    if (krmlPlayerActive()) goQuiet("idle");
  } else if (message.type === "state" && !krmlSoundHere && !krmlTabs.lead && message.term >= krmlTabs.term) {
    krmlTabs.term = message.term;
    applyKrmlVolume(message.volume);
    krmlSong = message.song;
    if (message.state === krmlPlayerState) renderKrmlPlayer();
    else setKrmlPlayerState(message.state);
    if (message.state === "playing") krmlTabs.refused = false;
    if (krmlPlayerActive()) waitForKrmlSound();
    else if (message.state !== "tap") leaveKrmlQueue();
  }
}

function leadKrmlTabs() {
  krmlTabs.lead = true;
  krmlTabs.term++;
  return new Promise(resolve => { krmlTabs.release = resolve; });
}

function releaseKrmlSound() {
  clearTimeout(krmlTabs.timer);
  krmlTabs.lead = false;
  if (krmlTabs.release) krmlTabs.release();
  krmlTabs.release = null;
}

// Play was pressed here: take the sound over from whichever tab has it
function claimKrmlSound() {
  if (!krmlTabs.channel) return;
  krmlTabs.refused = false;
  leaveKrmlQueue();
  if (krmlTabs.lead) { clearTimeout(krmlTabs.timer); return; } // stopped a moment ago in this same tab
  navigator.locks.request(KRML_SOUND_LOCK, { steal: true }, () => {
    if (!krmlSoundHere) return;                          // already stopped again
    const held = leadKrmlTabs();
    tellTabs();
    return held;
  }).catch(loseKrmlSound);
}

function waitForKrmlSound() {
  if (krmlTabs.waiting || krmlTabs.refused || krmlTabs.lead) return;
  const turn = krmlTabs.waiting = new AbortController();
  navigator.locks.request(KRML_SOUND_LOCK, { signal: turn.signal }, () => {
    if (krmlTabs.waiting !== turn) return;               // KRML was stopped, or play was pressed here
    krmlTabs.waiting = null;
    const held = leadKrmlTabs();
    takeOverKrmlSound();
    return held;
  }).catch(err => { if (!turn.signal.aborted) loseKrmlSound(err); });
}

function leaveKrmlQueue() {
  const turn = krmlTabs.waiting;
  krmlTabs.waiting = null;
  if (turn) turn.abort();
}

// The tab that made the sound is gone, and this one is next
function takeOverKrmlSound() {
  const refused = () => {
    if (!krmlSoundHere || krmlPlayerState === "playing") return;
    krmlTabs.refused = true;
    disconnectKrmlPlayer();
    setKrmlPlayerState("tap");
    releaseKrmlSound();                                  // another open tab may be allowed to
  };
  krmlSoundHere = true;
  krmlSong = null;
  const before = krmlPlayerState;
  playKrmlHere(refused);
  if (before === "connecting") tellTabs();
  clearTimeout(krmlConnectTimer);
  krmlConnectTimer = setTimeout(refused, KRML_TAKEOVER_TIMEOUT_MS);
}

// Another tab took the lock, or the browser doesn't allow locks here
function loseKrmlSound(err) {
  if (!err || err.name !== "AbortError") {               // go on alone
    krmlTabs.channel.close();
    krmlTabs.channel = null;
    return;
  }
  krmlTabs.lead = false;
  krmlTabs.release = null;
  clearTimeout(krmlTabs.timer);
  if (krmlSoundHere) {
    disconnectKrmlPlayer();
    setKrmlPlayerState("idle");
  }
  postToTabs({ type: "hello" });
}

// This page is going away. Other tabs aren't told that KRML stopped: one of them goes on.
function leaveKrmlTabs() {
  if (krmlPlayerActive() && krmlSoundHere) krmlTrack("player_stop");
  if (krmlSoundHere) disconnectKrmlPlayer();
  leaveKrmlQueue();
  releaseKrmlSound();
  if (krmlTabs.channel) krmlTabs.channel.close();
  krmlTabs.channel = null;
  setKrmlPlayerState("idle");
}

// Newest entry of the song feed, or null when it is empty, unreadable or too old
function readSong(feed, now = Date.now()) {
  const item = feed && Array.isArray(feed.performances) ? feed.performances[0] : null;
  if (!item) return null;
  const clean = v => typeof v === "string" ? cleanEventDashes(v.replace(/\s+/g, " ").trim(), false) : "";
  const title = clean(item.title);
  const started = Date.parse(item.time);
  if (!title || (started && now - started > KRML_SONG_MAX_AGE_MS)) return null;
  return { artist: clean(item.artist), title };
}

let krmlSongRuns = 0;
function startSongUpdates() {
  const run = krmlSongRun = ++krmlSongRuns;
  const update = async () => {
    let song = null;
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 10000);
    try {
      const res = await fetch(KRML_SONG_URL, { cache: "no-store", credentials: "omit", signal: abort.signal });
      if (res.ok) song = readSong(await res.json());
    } catch (e) {}
    clearTimeout(timeout);
    if (run !== krmlSongRun) return; // stopped meanwhile
    krmlSong = song;
    if (krmlPlayerState === "playing") { renderKrmlPlayer(); tellTabs(); }
    krmlSongTimer = setTimeout(update, KRML_SONG_EVERY_MS);
  };
  update();
}

function stopSongUpdates() {
  krmlSongRun = 0;
  krmlSong = null;
  clearTimeout(krmlSongTimer);
}

if (typeof document !== "undefined") {
  document.addEventListener("click", e => {
    const button = e.target.closest && e.target.closest("[data-krml-play]");
    if (!button) return;
    if (krmlPlayerActive()) window.krmlPlayer.stop();
    else window.krmlPlayer.start(button.dataset.krmlPlay);
  });
  // Leaving the site ends the stream; coming back with the Back button shows what other tabs play, or a stopped player
  if (!KRML_OWNER) {
    joinKrmlTabs();
    window.addEventListener("pagehide", leaveKrmlTabs);
    window.addEventListener("pageshow", e => { if (e.persisted) joinKrmlTabs(); });
  }
  const addPlayerStatus = () => {
    const status = document.createElement("div");
    status.id = "krmlPlayerStatus";
    status.setAttribute("role", "status");
    status.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
    document.body.appendChild(status);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addPlayerStatus);
  else addPlayerStatus();
}

// Show or hide the parts of this page that wait for confirmation (KRML_CONFIRMED at the top)
if (typeof document !== "undefined") {
  document.querySelectorAll("[data-when-confirmed]").forEach(el => { el.hidden = !KRML_CONFIRMED[el.dataset.whenConfirmed]; });
  document.querySelectorAll("[data-until-confirmed]").forEach(el => { el.hidden = KRML_CONFIRMED[el.dataset.untilConfirmed]; });
}

// ── KEEP PLAYING BETWEEN PAGES (decision 0011) ──
// While KRML plays, the page where play was pressed stays open as the owner of the audio, and the next
// krml.com pages load in a full-window frame above it. If nothing is playing, links load pages normally.
// - Only the owner writes browser history: one pushState per page. Every page gets a new iframe, whose first
//   page adds no history of its own, so back and forward behave the same in every browser.
// - The new page loads behind the one on screen and takes its place when it is ready, player and all.
// - Each history entry has state.krml = { doc, id, owner }: the owner page it belongs to, and whether it is
//   the owner page itself. Entries without it are the page's own.
// - Links to other websites open in a new tab while playing, and never load in the frame.
// - If a page can't be shown in the frame, it loads normally and the music stops.
const KRML_FRAME_TIMEOUT_MS = 15000;
const krmlFrame = {
  doc: Math.random().toString(36).slice(2),
  path: typeof location === "undefined" ? "" : location.pathname,
  element: null,   // the iframe on screen, or null when the owner page is showing
  next: null,      // the iframe that is loading behind it; it takes over once its page is ready
  page: null,      // window of the page on screen in the frame
  entry: null,     // id of the history entry on screen
  scroll: {},      // entry id -> how far down the page was
  timer: null,
  lastFocus: null,
  title: "",
};

// The originals: Umami wraps history.pushState, and the frame's page already counts its own view
const setHistory = (method, state, url) => History.prototype[method].call(history, state, "", url);
const isSamePage = (a, b) => a.pathname === b.pathname && a.search === b.search;

function newFrameEntry(owner) {
  krmlFrame.entry = Math.random().toString(36).slice(2);
  return { doc: krmlFrame.doc, id: krmlFrame.entry, owner };
}

function saveFrameScroll() {
  if (krmlFrame.next) return;                            // the new entry's page isn't on screen yet
  if (krmlFrame.entry) krmlFrame.scroll[krmlFrame.entry] = (krmlFrame.page || window).scrollY;
}

function giveUpOnFrame(url) {
  clearTimeout(krmlFrame.timer);
  if (url && url !== location.href) location.assign(url);
  else location.reload();
}

// Shows url in the frame. The address must already be, or be about to become, url.
// Every page gets a new iframe behind the one on screen, so nothing blinks and the player stays put.
function loadInFrame(url) {
  clearTimeout(krmlFrame.timer);
  krmlFrame.timer = setTimeout(giveUpOnFrame, KRML_FRAME_TIMEOUT_MS);
  if (krmlFrame.next) krmlFrame.next.remove();
  const el = krmlFrame.next = document.createElement("iframe");
  el.id = "krmlFrame";
  el.title = "KRML";
  el.allow = "autoplay; fullscreen; encrypted-media; clipboard-write";
  // Hidden until the page is ready, so there is no blank flash
  el.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483647;background:#F5F3EF;visibility:hidden";
  el.addEventListener("load", onFrameLoad);
  el.src = url;
  document.body.appendChild(el);
}

// A link was followed (from the owner page or from the page in the frame)
function openInFrame(url) {
  try {
    if (!krmlFrame.element && !krmlFrame.next) {
      krmlFrame.title = document.title;
      krmlFrame.lastFocus = document.activeElement;
      setHistory("replaceState", { ...history.state, krml: newFrameEntry(true) });
    }
    const here = !krmlFrame.next && krmlFrame.page && krmlFrame.page.location;
    saveFrameScroll();
    if (here && url.href === here.href) { loadInFrame(url.href); return; } // the page's own link: load it again
    if (here && url.hash && isSamePage(url, here)) here.replace(url.href);  // a #section on the same page
    else loadInFrame(url.href);
    setHistory("pushState", { krml: newFrameEntry(false) }, url.href);
  } catch (e) {
    giveUpOnFrame(url.href);
  }
}

// Called by data.js in the frame when its page is ready
function onFramePageReady(page) {
  if (!krmlFrame.next || page !== krmlFrame.next.contentWindow) return;
  const before = krmlFrame.element;
  krmlFrame.element = krmlFrame.next;
  krmlFrame.next = null;
  const first = !document.documentElement.hasAttribute("data-krml-framed");
  clearTimeout(krmlFrame.timer);
  krmlFrame.page = page;
  syncFrameAddress(page);
  if (first) {
    // The owner page is taken off the screen, out of the tab order and away from screen readers
    document.documentElement.setAttribute("data-krml-framed", "");
    // A video left playing there would be heard without being seen
    document.querySelectorAll("iframe[src]").forEach(f => {
      if (/^https:\/\/([a-z-]+\.)*(youtube(-nocookie)?|vimeo|spotify|soundcloud)\.com\//.test(f.src)) f.replaceWith(f.cloneNode());
    });
  }
  page.krmlFollowPlayer(getKrmlPlayerView());
  const y = krmlFrame.scroll[krmlFrame.entry];
  const target = !y && page.location.hash && page.document.getElementById(decodeURIComponent(page.location.hash.slice(1)));
  if (y) page.scrollTo({ top: y, behavior: "instant" });
  krmlFrame.element.style.visibility = "";
  if (before) before.remove();
  page.focus();
  const start = target || page.document.body;
  if (!start.hasAttribute("tabindex")) { start.tabIndex = -1; start.style.outline = "none"; }
  start.focus({ preventScroll: true });
  page.krmlAnnounce(page.document.title);
}

// Redirect pages move on by themselves, so the address and title follow the page that is really shown
function syncFrameAddress(page) {
  if (page.location.href !== location.href) setHistory("replaceState", history.state, page.location.href);
  document.title = krmlFrame.element.title = page.document.title;
}

function onFrameLoad(e) {
  if (e.target !== krmlFrame.element && e.target !== krmlFrame.next) return;
  let page = null, ours = false;
  try {
    page = e.target.contentWindow;
    if (page.location.href === "about:blank") return;
    // A redirect page moves on by itself (the timer still runs); any other page must have the player
    ours = !!page.document.querySelector('meta[http-equiv="refresh"]') || typeof page.krmlFollowPlayer === "function";
  } catch (e) {}
  if (!ours) { giveUpOnFrame(); return; }                // another website, an error, or a page without the player
  if (page === krmlFrame.page) {                         // images are in: put a long page back where it was
    const y = krmlFrame.scroll[krmlFrame.entry];
    if (y && page.scrollY < y) page.scrollTo({ top: y, behavior: "instant" });
  }
}

// Back to the owner page itself
function closeFrame() {
  if (!krmlFrame.element && !krmlFrame.next) return;
  clearTimeout(krmlFrame.timer);
  const shown = document.documentElement.hasAttribute("data-krml-framed");
  [krmlFrame.element, krmlFrame.next].forEach(el => el && el.remove());
  krmlFrame.element = krmlFrame.next = krmlFrame.page = null;
  document.documentElement.removeAttribute("data-krml-framed");
  document.title = krmlFrame.title;
  renderKrmlPlayer();
  if (!shown) return;
  window.scrollTo({ top: krmlFrame.scroll[krmlFrame.entry] || 0, behavior: "instant" });
  if (krmlFrame.lastFocus) krmlFrame.lastFocus.focus({ preventScroll: true });
  setTimeout(() => announceForScreenReaders(document.title), 100);
  // Seeing this page again is a page view, as it is for pages that load again in the frame
  try { if (window.umami) window.umami.track(); } catch (e) {}
}

function onHistoryMove(e) {
  const mark = e.state && e.state.krml;
  const isOwner = mark ? mark.owner && mark.doc === krmlFrame.doc : location.pathname === krmlFrame.path;
  if (isOwner && !krmlFrame.element && !krmlFrame.next) return;             // the page's own history: leave it to the page
  saveFrameScroll();
  krmlFrame.entry = mark ? mark.id : null;
  if (isOwner) { closeFrame(); return; }
  e.stopImmediatePropagation();                          // not for the owner page's scripts, nor its Umami
  if (!krmlPlayerActive()) { location.reload(); return; } // the address has already changed
  try {
    const page = !krmlFrame.next && krmlFrame.page;
    if (page && isSamePage(location, page.location)) {
      page.History.prototype.replaceState.call(page.history, page.history.state, "", location.href);
      page.scrollTo({ top: krmlFrame.scroll[krmlFrame.entry] || 0, behavior: "instant" });
    } else {
      if (!krmlFrame.element) krmlFrame.title = document.title;
      loadInFrame(location.href);
    }
  } catch (err) {
    giveUpOnFrame();
  }
}

// Decides what a link does. Runs on the link itself, after the page's own click handlers.
function followLink(e) {
  const a = e.currentTarget;
  const owner = KRML_OWNER || window;
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (a.hasAttribute("download") || (a.target && a.target !== "_self")) return;
  const url = new URL(a.href, location.href);
  if (!/^https?:$/.test(url.protocol)) return;           // mailto:, tel:, blob:
  const playing = krmlPlayerActive();
  if (!KRML_OWNER && !playing) return;                   // nothing playing: a normal page load
  const isPage = url.origin === location.origin && /(\/|\.html|\/[^/.]*)$/.test(url.pathname);
  if (!KRML_KEEP_PLAYING && isPage) return;              // turned off: a normal page load
  if (!KRML_OWNER && url.hash && isPage && isSamePage(url, location)) return; // a #section on the owner page
  if (KRML_OWNER && !playing && !(url.hash && isPage && isSamePage(url, location))) {
    setLinkTarget(a, "_top");                            // stopped: go back to normal page loads
  } else if (isPage) {
    e.preventDefault();
    owner.krmlFrame.open(url);
  } else {
    setLinkTarget(a, "_blank");
  }
}

// Only for this click, and before the browser follows the link
function setLinkTarget(a, target) {
  const before = { target: a.getAttribute("target"), rel: a.getAttribute("rel") };
  a.target = target;
  if (target === "_blank") a.rel = "noopener";
  setTimeout(() => ["target", "rel"].forEach(k => before[k] === null ? a.removeAttribute(k) : a.setAttribute(k, before[k])), 0);
}

if (typeof document !== "undefined") {
  // Listening on the link itself means a stopPropagation() on the page can't hide the click
  window.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (a) a.addEventListener("click", followLink, { once: true });
  }, true);
  // A form that would send the visitor to another website must not do that inside the frame
  window.addEventListener("submit", e => {
    if (e.defaultPrevented || !krmlPlayerActive() || e.target.target) return;
    if (new URL(e.target.action, location.href).origin !== location.origin) e.target.target = "_blank";
  });

  if (KRML_OWNER) {
    // This page is in the frame: it shows and controls the owner's player and has none of its own
    window.krmlFollowPlayer = view => {
      const before = krmlPlayerState;
      krmlPlayerState = view.state;
      krmlSong = view.song;
      renderKrmlPlayer();
      if (before !== view.state && window.krmlFrameReady) announceForScreenReaders(KRML_PLAYER_NEWS[view.state]);
    };
    window.krmlAnnounce = text => setTimeout(() => { window.krmlFrameReady = true; announceForScreenReaders(text); }, 100);
    window.krmlFollowPlayer(KRML_OWNER.krmlPlayer.getView());
    // The blog's category filter writes its own address
    history.pushState = (state, title, url) => {
      KRML_OWNER.krmlFrame.pushed(new URL(url, location.href));
      setHistory("replaceState", state, url);
    };
    const ready = () => setTimeout(() => {
      KRML_OWNER.krmlFrame.ready(window);
      new MutationObserver(() => KRML_OWNER.krmlFrame.sync(window)).observe(document.head, { childList: true, subtree: true, characterData: true });
    }, 0);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
    else ready();
  } else if (window.top === window) {
    const style = document.createElement("style");
    style.textContent = "html[data-krml-framed]{overflow:hidden}html[data-krml-framed] body>:not(#krmlFrame){display:none!important}";
    document.head.appendChild(style);
    krmlFrame.open = openInFrame;
    krmlFrame.ready = onFramePageReady;
    krmlFrame.sync = page => { if (page === krmlFrame.page) syncFrameAddress(page); };
    krmlFrame.pushed = url => {
      saveFrameScroll();
      setHistory("pushState", { krml: newFrameEntry(false) }, url.href);
    };
    window.krmlFrame = krmlFrame;
    // After a refresh this page is the real one at its address, whatever the entry said before
    if (history.state && history.state.krml) {
      const { krml, ...rest } = history.state;
      setHistory("replaceState", Object.keys(rest).length ? rest : null);
    }
    window.addEventListener("popstate", onHistoryMove);
  }
}

if (typeof window !== "undefined") {
  window.__krml_analytics = [];
  window.krmlPlayer = KRML_OWNER ? {
    start: source => KRML_OWNER.krmlPlayer.start(source, krmlTrack),
    stop: () => KRML_OWNER.krmlPlayer.stop(),
    setVolume: value => KRML_OWNER.krmlPlayer.setVolume(value),
    getVolume: () => KRML_OWNER.krmlPlayer.getVolume(),
    getState: () => KRML_OWNER.krmlPlayer.getState(),
  } : { start: startKrmlPlayer, stop: stopKrmlPlayer, setVolume: setKrmlVolume, getVolume: () => krmlVolume, getState: () => krmlPlayerState, getView: getKrmlPlayerView };
  window.KRML_DATA = KRML_DATA;
  window.krmlTrack = krmlTrack;
  window.getEventSourceCredit = getEventSourceCredit;
  window.getEventSeriesTag = getEventSeriesTag;
  window.getEventSeriesTagHTML = getEventSeriesTagHTML;
  window.loadEvents = loadEvents;
  window.getAddToCalendarHTML = getAddToCalendarHTML;
  window.downloadEventICS = downloadEventICS;
  window.mountNewsletterForms = mountNewsletterForms;
  document.addEventListener("click", followMenuFocus);
  document.addEventListener("keydown", followMenuFocus);
  window.showNewsletterPrompt = showNewsletterPrompt;
  window.submitSiteForm = submitSiteForm;
}
