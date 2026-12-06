/* =====================================================================
   DATA FILE — সব কনটেন্ট এখানে। বাস্তব তথ্য পেলে শুধু এই ফাইল বদলালেই হবে।
   ⚠ DEMO = true মানে নিচের অনেক তথ্য নমুনা (sample)। চূড়ান্ত তথ্য আসলে বদলান।
   ✔ আসল (client confirmed): শুরু ২০১০, নিয়মিত অনুষ্ঠান: লক্ষ প্রাণের সুর, গানের সেরা গান,
     চ্যানেল তালিকা, ঠিকানা/ফোন/ইমেইল।
   ===================================================================== */
const SITE = {
  founded: 2010,
  email: "52telemedia@gmail.com",
  phone: "+880 1845-552581",
  phoneTel: "+8801845552581",
  address: {
    bn: "২৬, পুরানা পল্টন (৪র্থ তলা), ঢাকা-১০০০, বাংলাদেশ",
    en: "26 Purana Paltan (4th Floor), Dhaka-1000, Bangladesh"
  },
  social: {
    facebook: "https://www.facebook.com/52telemedia/",
    youtube: "https://www.youtube.com/@52Telemedia",
    instagram: "#"                                          // DEMO
  }
};

// ✔ আসল সংখ্যা — YouTube channel @52Telemedia (Dec 2026 snapshot): 58.4K subscribers, 737 videos, top video 19M views
const STATS = [
  { value: new Date().getFullYear() - SITE.founded, suffix: "+", bn: "", en: "Years of Experience" },
  { value: 737, suffix: "+", bn: "", en: "Videos Published" },
  { value: 58, suffix: "K+", bn: "", en: "YouTube Subscribers" },
  { value: 19, suffix: "M+", bn: "", en: "Views on Our Top Video" }
];

const SERVICES = [
  { icon: "tv",   bn: "টিভি অনুষ্ঠান নির্মাণ", en: "TV Programme Production",
    dbn: "রিয়েলিটি শো, গানের প্রতিযোগিতা ও নিয়মিত অনুষ্ঠান — পরিকল্পনা থেকে সম্প্রচার পর্যন্ত।",
    den: "Reality shows, music contests and regular programmes — from concept to broadcast." },
  { icon: "ad",   bn: "টিভিসি ও বিজ্ঞাপন", en: "TVC & Advertising",
    dbn: "ব্র্যান্ডের গল্প বলার মতো ক্রিয়েটিভ টিভি কমার্শিয়াল ও ডিজিটাল বিজ্ঞাপন।",
    den: "Creative TV commercials and digital ads that tell your brand's story." },
  { icon: "doc",  bn: "ডকুমেন্টারি", en: "Documentary",
    dbn: "তথ্যচিত্র, ইনস্টিটিউশনাল ও সামাজিক বিষয়ভিত্তিক ডকুমেন্টারি।",
    den: "Factual, institutional and social-issue documentaries." },
  { icon: "film", bn: "চলচ্চিত্র", en: "Film",
    dbn: "শর্ট ফিল্ম ও ফিচার ফিল্মের প্রযোজনা ও নির্মাণ।",
    den: "Production of short and feature films." },
  { icon: "music",bn: "মিউজিক্যাল ভিডিও", en: "Musical Video",
    dbn: "গান ও অ্যালবামের ভিডিও নির্মাণ, রেকর্ডিং ও পোস্ট-প্রোডাকশন।",
    den: "Music video direction, recording and post-production." },
  { icon: "edit", bn: "পোস্ট-প্রোডাকশন", en: "Post-Production",
    dbn: "এডিটিং, কালার গ্রেডিং, সাউন্ড ডিজাইন ও গ্রাফিক্স-অ্যানিমেশন।",
    den: "Editing, colour grading, sound design, graphics and animation." }
];

// ✔ আসল: দুটি নিয়মিত অনুষ্ঠান। season চিপ = YouTube playlist (list = playlist ID, count = video সংখ্যা, Dec 2026)
const PL = "https://www.youtube.com/playlist?list=";
const SIGNATURE = [
  { name: { bn: "", en: "Lokkho Praner Sur" },
    tag:  { bn: "", en: "Regular Programme" },
    desc: { bn: "", en: "An Islamic song competition that gives new voices a national stage. Full episodes of Season 5 (2017) and earlier seasons are on our YouTube channel." },
    seasons: [
      { label: "2014", count: "12 videos", list: "PLuAcOyZ_Buli8Ul69ySNKeQKafmdNcZqn" },
      { label: "2017 · Season 5", count: "7 episodes", list: "PLuAcOyZ_BulhcRj5YzuYm3T4ZcMR6fFix" }
    ],
    cls: "sig1" },
  { name: { bn: "", en: "Ganer Sera Gan" },
    tag:  { bn: "", en: "Regular Programme" },
    desc: { bn: "", en: "Our annual song programme, broadcast on SA TV. Seasons from 2016 to 2024, with hundreds of performances on YouTube." },
    seasons: [
      { label: "2016", count: "24", list: "PLuAcOyZ_BulgJ2K9Nx1vcRGLBzblt0o4o" },
      { label: "2017", count: "90", list: "PLuAcOyZ_BulgfMTqTMJKr7VHdz-UZCMj0" },
      { label: "2018", count: "113", list: "PLuAcOyZ_BulgW-y-14-biZuHEzxZfWLQU" },
      { label: "2019", count: "133", list: "PLuAcOyZ_Bulj2tEHF-aICk54mEewp6Ctq" },
      { label: "2021", count: "97", list: "PLuAcOyZ_BuljB2zgngwXmv1H9KbTT7UDU" },
      { label: "2022", count: "32", list: "PLuAcOyZ_Bulj9tejBJ2jWD58fq-HaGZHm" },
      { label: "2023", count: "123", list: "PLuAcOyZ_Bulgg-qfosyu8FNpF6-33NSRI" },
      { label: "2024", count: "19", list: "PLuAcOyZ_Bulg6MKg4BFKwQIh8s506GywA" }
    ],
    cls: "sig2" }
];

// ✔ আসল ভিডিও — YouTube channel @52Telemedia থেকে (id = YouTube video ID, views = Dec 2026 snapshot)
// type: gsg = Ganer Sera Gan | lps = Lokkho Praner Sur | song = Songs
const TYPES = {
  all:  { bn: "", en: "All" },
  gsg:  { bn: "", en: "Ganer Sera Gan" },
  lps:  { bn: "", en: "Lokkho Praner Sur" },
  song: { bn: "", en: "Songs" }
};
const PROJECTS = [
  { type: "song", id: "icpBdwiE8x4", title: { en: "Roj Bihane Ekta Pakhi" },        sub: "Mollik Academy", views: "19M" },
  { type: "lps",  id: "8m92wrxlGX8", title: { en: "Lokkho Praner Sur 2017 — Episode 01" }, sub: "Season 5 · Full episode", badge: "28 min" },
  { type: "song", id: "0EX4gh90KOE", title: { en: "Daw Khoda Daw" },                sub: "Asad Bin Hafiz · Mashiur Rahman", views: "2.3M" },
  { type: "gsg",  id: "QNXRxnit2ZU", title: { en: "Tomar Name Modhur Gane" },       sub: "Jaima Nur · SA TV · 2019", views: "294K" },
  { type: "song", id: "hmIipE36FC0", title: { en: "Tik Tik Tik Je Ghorita" },       sub: "Mollik Academy", views: "223K" },
  { type: "gsg",  id: "rPm6B_5EmDE", title: { en: "Tora Dekhe Ja Amina Mayer Kole" }, sub: "Mollik Academy · 2021", views: "107K" },
  { type: "lps",  id: "PNmrprNnqNo", title: { en: "Lokkho Praner Sur 2017 — Episode 02" }, sub: "Season 5 · Full episode", badge: "30 min" },
  { type: "gsg",  id: "ai_HQ7zRBgg", title: { en: "Gibat Kora Manushgulo" },        sub: "Mollik Academy · SA TV", views: "66K" },
  { type: "gsg",  id: "dyOV3vLVHpA", title: { en: "Fuler Moto Ful Hote Chai" },     sub: "Mollik Academy · SA TV · 2019", views: "59K" },
  { type: "lps",  id: "4npMH6m2h5k", title: { en: "Lokkho Praner Sur 2017 — Episode 03" }, sub: "Season 5 · Full episode", badge: "30 min" },
  { type: "song", id: "PmeHsRu0GtQ", title: { en: "Sonali Sedin Kobe Khulbe Duyar" }, sub: "Mollik Academy", views: "43K" },
  { type: "lps",  id: "w7DiQ1Fk1-Y", title: { en: "Allah Tumi Mohan — Lokkho Praner Sur 2017" }, sub: "Sarwar Kibria", views: "1K" }
];

// ✔ আসল তালিকা (client confirmed)। লোগো পেলে logo: "assets/xxx.png" দিন।
const CHANNELS = [
  { name: "SA TV",        logo: "assets/channels/sa-tv.png" },
  { name: "Boishakhi TV", logo: "assets/channels/boishakhi-tv.png" },
  { name: "Ekushey TV",   logo: "assets/channels/ekushey-tv.png" },
  { name: "Channel 9",    logo: "assets/channels/channel-9.png" },
  { name: "Banglavision", logo: "assets/channels/banglavision.png" },
  { name: "RTV",          logo: "assets/channels/rtv.png" }
]; // logo ফাইল না থাকলে নাম লেখা দেখাবে (png/jpg/svg যেকোনো, নাম ঠিক রাখুন)

// ম্যানেজমেন্ট টিম (৪ জন) — নাম/ছবি DEMO। পদবির তালিকা পরিবর্তনযোগ্য।
// photo: "assets/team/name.jpg" দিলে ছবি দেখাবে, না দিলে আদ্যক্ষর।
const TEAM = [
  { name: { bn: "নিয়ামুল হোসেন", en: "Niamul Hossain" }, role: { bn: "চেয়ারম্যান", en: "Chairman" }, photo: "" },
  { name: { bn: "মোরশেদুল ইসলাম", en: "Morshedul Islam" }, role: { bn: "ব্যবস্থাপনা পরিচালক", en: "Managing Director" }, photo: "" },
  { name: { bn: "নাম পরিবর্তন হবে", en: "Name Here" }, role: { bn: "নির্বাহী পরিচালক", en: "Executive Director" }, photo: "" },
  { name: { bn: "নাম পরিবর্তন হবে", en: "Name Here" }, role: { bn: "পরিচালক (প্রোডাকশন)", en: "Director, Production" }, photo: "" }
];
