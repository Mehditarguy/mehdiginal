// ─────────────────────────────────────────────────────────────
//  Everything on the site comes from this file.
//
//  PROJECTS
//    id       : also the link to the project → mehditarguy.github.io/mehdiginal/#samsung
//               pick projects for one link     → mehditarguy.github.io/mehdiginal/?work=samsung,energy-plus
//    featured : true  → shows as one of the big parallelograms (keep it to 3)
//    roles    : what you did, shown on the card, e.g. ["Directed", "VFX"]
//    cover    : "assets/covers/texto.jpg"  (landscape ~1600×1000 works best;
//               leave "" to show the placeholder colour instead)
//    coverPos : optional focus point for the crop, e.g. "62% 40%" (default center)
//    color    : placeholder colour shown until the cover exists
//    video    : main video, or null. One of:
//                 { type: "youtube" | "vimeo", id: "…", ratio: "16/9" | "9/16" | "1/1", label: "…" }
//                 { type: "file", src: "assets/videos/x.mp4", ratio: "…", label: "…" }
//                 { type: "instagram", id: "DVMYiSFCMmc", label: "…" }   (id = the part after /p/ or /reel/)
//               add  mockup: { image, ratio, screen: [left%, top%, width%, height%] }  to play a file inside a photo
//    extras   : more videos, same format — shown as switch buttons under the player
//    links    : [{ label, url }] shown in the project panel
//    outro    : { text, url, handle, stats: [{ value, label }] } shown under the video
//               (stats with an empty value are hidden)
//    tags / keywords : what the search bar matches against — add generously
//
//  CLIENTS
//    logo    : "assets/logos/samsung.png"  (white on transparent; "" shows the name instead)
//    info    : one line shown when hovering the logo
//    project : id of the project that opens when the logo is clicked
// ─────────────────────────────────────────────────────────────

window.SITE = {
  name: "El Mehdi Et-Targuy",
  role: "Video editor · Motion designer · Creative director",
  email: "mahditarguy3@gmail.com",
  phone: "+212 707 900 546",
  instagram: "mehdiginal"
};

window.PROJECTS = [
  {
    id: "texto",
    featured: true,
    title: "Texto",
    roles: ["Directed", "Motion graphics"], // shown on the card
    client: "Texto · my own tool",
    year: "2026",
    type: "Product launch",
    role: "Creative direction · Storyboard · Motion design · Editing · Sound design · Tool development",
    description: "The full launch campaign for Texto, a one-click text animation panel for After Effects that I also built. The main promo in 16:9 and 9:16, a tutorial, 6 social videos and 8 looping GIFs, from concept and storyboard to animation, edit, sound design and delivery.",
    tags: ["Motion", "Kinetic text", "Launch", "Trailer", "Tutorial", "Product"],
    keywords: "after effects ae plugin script aescripts typography product software saas tool 2d animation storyboard art direction mascot character instagram 16:9 9:16",
    cover: "assets/covers/texto.jpg",
    color: "#7a3cff",
    video: { type: "youtube", id: "jZbyyv1m_No", ratio: "16/9", label: "Launch video" },
    // shown under the last video
    outro: {
      text: "All the Texto tutorials live on Instagram.",
      url: "https://www.instagram.com/texto.ae/",
      handle: "@texto.ae",
      stats: [
        { value: "", label: "views on Instagram" }, // TODO: e.g. "2.4M"
        { value: "", label: "copies sold" }         // TODO: e.g. "1,000+" (or change the label)
      ]
    },
    links: [{ label: "Texto on aescripts", url: "https://aescripts.com/texto/" }]
  },
  {
    id: "samsung",
    featured: true,
    title: "Galaxy S26 Ultra",
    roles: ["Directed", "VFX"], // shown on the card
    client: "Samsung",
    year: "2026",
    type: "Short-form launch",
    description: "Short-form launch content for the Samsung Galaxy S26 Ultra with creator Chadidi, cut for Instagram and YouTube Shorts, with VFX work woven into the edit. Part of an ongoing one-year contract. I directed both videos, the teaser and the VFX piece.",
    tags: ["Short-form", "Reels", "Launch", "Brand", "VFX"],
    keywords: "phone tech smartphone galaxy ai shorts youtube instagram 9:16 vertical product visual effects compositing",
    cover: "assets/covers/samsung.jpg",
    coverPos: "62% 40%", // keep the camera bump in frame when the card is narrow
    color: "#1f4cff",
    video: { type: "file", src: "assets/videos/samsung-vfx.mp4", ratio: "9/16", label: "VFX video" },
    extras: [
      { type: "file", src: "assets/videos/samsung-teaser.mp4", ratio: "29/52", label: "Teaser" } // 464×832
    ],
    outro: {
      text: "",
      stats: [
        { value: "112K+", label: "likes on the VFX video" }, // from the post, Dec 2026
        { value: "", label: "views" }                    // TODO: view count from Instagram insights
      ]
    },
    links: [{ label: "Watch on Instagram", url: "https://www.instagram.com/p/DVMYiSFCMmc/" }]
  },
  {
    id: "inventhelp",
    title: "InventHelp Is",
    roles: ["Motion graphics", "Editing"], // shown on the card
    client: "InventHelp",
    year: "2026",
    type: "Brand promo",
    description: "A modern rebuild of InventHelp's four-minute promo: a new visual system, nine animated title cards, faster pacing, client testimonials and a tribute to George Foreman.",
    tags: ["Motion", "Brand", "Explainer", "Corporate"],
    keywords: "inventions patents george foreman title cards lower thirds testimonials 16:9 commercial",
    cover: "assets/covers/inventhelp.jpg",
    coverPos: "50% 55%", // group + mascot
    color: "#ff8a00",
    video: { type: "file", src: "assets/videos/inventhelp.mp4", ratio: "16/9", label: "Promo · 16:9" }
  },
  {
    id: "ain-atlas-mge",
    title: "Ain Atlass × MGE",
    roles: ["Directed", "VFX"], // shown on the card
    client: "Ain Atlass × MGE",
    year: "2025",
    type: "Event reel · VFX",
    description: "Event reel for Ain Atlass at MGE with creators @haritch_, @tabia_rabiaa, @redline.jpeg, @mehdihil and @chadidi.yt, finished with a VFX water splash around the bottle.",
    tags: ["VFX", "Brand", "Event", "Reels", "Creator"],
    // @handles in the description that match these get a hover card. Follower counts as of Dec 2026.
    creators: [
      { handle: "haritch_", name: "HaRiT CH", info: "Moroccan gaming YouTuber since 2012 · 100K+ on Instagram" },
      { handle: "tabia_rabiaa", name: "Rim Dibane", info: "Gaming & comedy creator · Free Fire partner · 600K+ on Instagram" },
      { handle: "redline.jpeg", name: "Redline", info: "Content creator" }, // TODO: add details
      { handle: "mehdihil", name: "Mehdi Hilm", info: "Content creator · 400K+ YouTube subscribers" },
      { handle: "chadidi.yt", name: "Aymane Chadidi", info: "Free Fire YouTuber · 2M+ YouTube subscribers · 700K+ on Instagram" }
    ],
    keywords: "visual effects compositing water splash liquid bottle drink gaming expo event influencers 9:16 vertical",
    cover: "assets/covers/ain-atlass.jpg",
    coverPos: "42% 50%", // bottle + "Strong as I am"
    color: "#b23cff",
    video: { type: "file", src: "assets/videos/ain-atlass.mp4", ratio: "9/16", label: "Event reel" },
    outro: {
      text: "",
      stats: [
        { value: "150K+", label: "views" },
        { value: "+25%", label: "engagement" }
      ]
    },
    links: [{ label: "Watch on Instagram", url: "https://www.instagram.com/reel/DLxaAfsoPYU/" }]
  },
  {
    id: "freefire",
    featured: true,
    title: "Free Fire World Cup",
    roles: ["Directed", "Lead editor"], // shown on the card
    client: "Free Fire World Cup",
    year: "2025",
    type: "Esports coverage",
    description: "Free Fire World Cup coverage: a main YouTube video and a run of Shorts from the event.",
    tags: ["Gaming", "Esports", "Event", "Short-form", "Reels"],
    keywords: "free fire garena world cup esports tournament trophy champions gaming youtube shorts chadidi 16:9 9:16",
    cover: "assets/covers/freefire.jpg",
    color: "#ffc400",
    video: { type: "youtube", id: "OG9JZu4rmD4", ratio: "16/9", label: "Main video" },
    extras: [
      { type: "file", src: "assets/videos/freefire-short-1.mp4", ratio: "9/16", label: "Short 1" },
      { type: "file", src: "assets/videos/freefire-short-2.mp4", ratio: "9/16", label: "Short 2" },
      { type: "file", src: "assets/videos/freefire-short-3.mp4", ratio: "9/16", label: "Short 3" },
      { type: "file", src: "assets/videos/freefire-short-4.mp4", ratio: "9/16", label: "Short 4" },
      { type: "file", src: "assets/videos/freefire-short-5.mp4", ratio: "9/16", label: "Short 5" },
      { type: "file", src: "assets/videos/freefire-short-6.mp4", ratio: "9/16", label: "Short 6" },
      { type: "file", src: "assets/videos/freefire-short-7.mp4", ratio: "9/16", label: "Short 7" },
      { type: "file", src: "assets/videos/freefire-short-8.mp4", ratio: "9/16", label: "Short 8" },
      { type: "file", src: "assets/videos/freefire-short-9.mp4", ratio: "9/16", label: "Short 9" },
      { type: "file", src: "assets/videos/freefire-short-10.mp4", ratio: "9/16", label: "Short 10" },
      { type: "file", src: "assets/videos/freefire-short-11.mp4", ratio: "9/16", label: "Short 11" }
    ],
    outro: {
      text: "",
      stats: [{ value: "10M+", label: "views" }]
    }
  },
  {
    id: "energy-plus",
    title: "Energy Plus × Chadidi",
    roles: ["Directed", "Lead editor", "VFX"], // shown on the card
    client: "Energy Plus",
    year: "2025",
    type: "Gym promo",
    description: "A gym promo for Energy Plus Tétouan with creator Chadidi, opening on holographic VFX screens before cutting into the workout.",
    tags: ["VFX", "Brand", "Reels", "Creator"],
    keywords: "gym fitness energy plus tetouan chadidi hologram visual effects sport 9:16",
    cover: "assets/covers/chadidi-energy.jpg", // Unsplash, free license: unsplash.com/photos/m4Jqyv5VwqY
    color: "#00c2ff",
    video: { type: "file", src: "assets/videos/chadidi-energy.mp4", ratio: "9/16", label: "Promo · 9:16" },
    links: [{ label: "Watch on Instagram", url: "https://www.instagram.com/reel/DJg6RdLoO-c/" }]
  },
  {
    id: "amplify",
    title: "Amplifye",
    roles: ["Motion graphics"], // shown on the card
    client: "Amplifye",
    year: "2026",
    type: "App teaser",
    description: "A vertical teaser for Amplifye, an app for music creators: real creators at work, then the app's screens brought to life in 3D.",
    tags: ["Motion", "Launch", "Reels", "Product"],
    keywords: "music app ui screens 3d phone mockup creators beats teaser 9:16",
    cover: "assets/covers/amplify.jpg",
    color: "#00c27a",
    video: { type: "file", src: "assets/videos/amplify.mp4", ratio: "9/16", label: "Teaser · 9:16" }
  },
  {
    id: "grab-and-go",
    title: "Grab & Go",
    roles: ["Motion graphics"], // shown on the card
    client: "Nurture",
    year: "2026",
    type: "Digital billboards",
    description: "An animated 2280×500 digital billboard for Nurture's grab-and-go range: juices, soups, deli and dressings, each with its own colour world and 3D type.",
    tags: ["Motion", "Out of home", "Brand"],
    keywords: "billboard dooh ooh advertising wide banner retail food juice soup deli 3d type",
    cover: "assets/covers/billboards.jpg", // the four scenes stacked
    color: "#9ad300",
    video: {
      type: "file", src: "assets/videos/billboards.mp4", ratio: "2280/500", label: "Billboard · 2280×500",
      // plays on the blank screen of a generated shop photo; the screen is wider than the billboard, so it fills (crops top/bottom)
      mockup: { image: "assets/mockups/grab-go-shop.jpg", ratio: "1672/941", screen: [15.37, 17.32, 69.5, 17.85], fit: "cover" }
    }
  }
];

// Logo slots under the projects. TODO: drop logo files in assets/logos/.
window.CLIENTS = [
  { name: "Chadidi", logo: "", project: "freefire",
    info: "Moroccan gaming creator · 700M+ views across 400+ videos" },
  { name: "Samsung", logo: "assets/logos/samsung.png", project: "samsung",
    info: "Galaxy S26 Ultra launch content · ongoing 1-year contract" },
  { name: "InventHelp", logo: "assets/logos/inventhelp.png", project: "inventhelp",
    info: "US invention services · 4-minute brand promo" },
  { name: "Swisslake", logo: "assets/logos/swisslake.png",
    info: "YourStay apartments · guest arrival guides" },
  { name: "Aïn Atlas", logo: "assets/logos/ain-atlas.png", project: "ain-atlas-mge",
    info: "Moroccan mineral water · MGE event reel, 150K+ views" }
];
