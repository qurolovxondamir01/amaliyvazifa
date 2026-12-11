const remoteLocation = "Masofaviy";
const jobTypes = {
  "Full-time": "To‘liq bandlik",
  "Part-time": "Qisman bandlik",
  Contract: "Shartnoma asosida",
};
const experienceLevels = {
  "Entry level": "Boshlang‘ich daraja",
  "Mid level": "O‘rta daraja",
  "Senior level": "Yuqori daraja",
};

const jobs = [
  {
    title: "Tajribali mahsulot dizayneri",
    company: "Linear",
    logo: "linear",
    location: remoteLocation,
    type: "Full-time",
    level: "Senior level",
    min: 140,
    max: 185,
    days: 2,
    keywords: "dizayn foydalanuvchi tajribasi ux ui mahsulot figma",
    summary:
      "Dasturiy ta’minot jamoalariga ishni rejalash, mahsulot yaratish va uni foydalanuvchilarga yetkazishda yordam beradigan jarayonlarni loyihalang.",
    website: "https://linear.app/careers",
  },
  {
    title: "Kontent marketingi menejeri",
    company: "Notion",
    logo: "notion",
    location: "Nyu-York, NY",
    type: "Full-time",
    level: "Mid level",
    min: 105,
    max: 135,
    days: 3,
    keywords: "marketing matn yozish tahrir kontent",
    summary:
      "Jamoalarga bilim almashish va samarali ishlashning yangi usullarini ko‘rsatadigan maqolalar va tahririy loyihalar yarating.",
    website: "https://www.notion.com/careers",
  },
  {
    title: "Veb-interfeys muhandisi",
    company: "Vercel",
    logo: "vercel",
    location: remoteLocation,
    type: "Full-time",
    level: "Mid level",
    min: 130,
    max: 170,
    days: 4,
    keywords: "frontend front-end veb dasturlash dasturchi react javascript",
    summary:
      "Tez ishlaydigan, hamma uchun qulay interfeyslar hamda veb mahsulot yaratuvchi dasturchilar uchun sodda vositalar yarating.",
    website: "https://vercel.com/careers",
  },
  {
    title: "Brend dizayneri",
    company: "Figma",
    logo: "figma",
    location: "San-Fransisko, CA",
    type: "Contract",
    level: "Mid level",
    min: 110,
    max: 145,
    days: 5,
    keywords: "dizayn brend vizual uslub figma illyustratsiya ijod",
    summary:
      "Brendning jonli va o‘ziga xos vizual uslubini kampaniyalar, tadbirlar va raqamli mahsulotlarda aks ettiring.",
    website: "https://www.figma.com/careers/",
  },
  {
    title: "Hisoblar bilan ishlash bo‘yicha mutaxassis",
    company: "Stripe",
    logo: "stripe",
    location: "Chikago, IL",
    type: "Full-time",
    level: "Entry level",
    min: 68,
    max: 82,
    days: 6,
    keywords: "hisoblar bank operatsiyalari mijozlarga yordam moliya to‘lov",
    summary:
      "Korxonalarga to‘lovlarni qabul qilishni boshlashda yordam bering va ular kengaygani sari ish jarayonlarini yaxshilang.",
    website: "https://stripe.com/jobs",
  },
  {
    title: "Veb-interfeys dasturchisi",
    company: "Webflow",
    logo: "webflow",
    location: remoteLocation,
    type: "Contract",
    level: "Mid level",
    min: 95,
    max: 130,
    days: 7,
    keywords: "frontend front-end veb dasturlash muhandis javascript css",
    summary:
      "Dizaynerlar uchun veb-saytlarni yaratish va yuritishni yengillashtiradigan, qayta foydalanish mumkin bo‘lgan komponentlar ishlab chiqing.",
    website: "https://webflow.com/careers",
  },
  {
    title: "Hamjamiyat koordinatori",
    company: "Buffer",
    logo: "buffer",
    location: remoteLocation,
    type: "Part-time",
    level: "Entry level",
    min: 48,
    max: 62,
    days: 8,
    keywords: "hamjamiyat tadbirlar ijtimoiy tarmoqlar marketing",
    summary:
      "Kontent yaratuvchilar va kichik biznes vakillaridan iborat hamjamiyat uchun tadbirlar uyushtiring va muloqotni yo‘lga qo‘ying.",
    website: "https://buffer.com/journey",
  },
  {
    title: "Video kontent prodyuseri",
    company: "Loom",
    logo: "loom",
    location: "Ostin, TX",
    type: "Part-time",
    level: "Mid level",
    min: 65,
    max: 95,
    days: 9,
    keywords: "video ijod kontent marketing montaj",
    summary:
      "Jamoalar bir vaqtda onlayn bo‘lmasdan ham muloqot qilishi va bilim almashishi uchun tushunarli, foydali videolar yarating.",
    website: "https://www.atlassian.com/company/careers",
  },
];

// Tayyor va brauzerda joylangan e’lonlarni bir ro‘yxatga yig‘amiz.
for (const job of jobs) job.id = job.logo;
for (const job of readData("listings", [])) {
  job.days = Math.max(0, Math.floor((Date.now() - new Date(job.date)) / 86400000));
  jobs.push(job);
}

const logos = {
  linear:
    '<path fill="currentColor" d="M2.8 14.9a9.8 9.8 0 0 0 6.3 6.3l-6.3-6.3Zm-.7-3.7c0 .6 0 1.3.1 1.8l8.8 8.8c.6.1 1.2.1 1.8.1L2.1 11.2Zm.8-3c-.2.5-.4 1-.5 1.5l11.9 11.9c.5-.1 1-.3 1.5-.5L2.9 8.2Zm.7-1.2 13.4 13.4A9.9 9.9 0 1 0 3.6 7Z"/>',
  notion:
    '<path fill="#fff" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" d="M3.3 4.7 16.9 3l4 3.3v13.4l-14.4 1.4-3.2-3.4z"/><path fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" d="m3.3 4.7 3.2 3.2 14.4-1.6M6.5 7.9v13.2"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M10 17.5v-7.2l6.1 6.6v-7"/>',
  vercel: '<path fill="currentColor" d="M12 4.6 22 21H2z"/>',
  figma:
    '<path fill="#f24e1e" d="M8.7 2.3H12v6.5H8.7a3.25 3.25 0 1 1 0-6.5Z"/><path fill="#ff7262" d="M12 2.3h3.3a3.25 3.25 0 1 1 0 6.5H12Z"/><path fill="#a259ff" d="M8.7 8.8H12v6.5H8.7a3.25 3.25 0 1 1 0-6.5Z"/><circle cx="15.25" cy="12.05" r="3.25" fill="#1abcfe"/><path fill="#0acf83" d="M8.7 15.3H12v3.3a3.25 3.25 0 1 1-3.3-3.3Z"/>',
  stripe:
    '<path fill="currentColor" d="M10.2 8.7c0-.9.8-1.3 2.1-1.3 1.6 0 3.4.5 4.8 1.3V4.2a12.7 12.7 0 0 0-4.8-.9c-3.9 0-6.5 2-6.5 5.5 0 5.3 7.3 4.4 7.3 6.7 0 1-.9 1.4-2.3 1.4-1.8 0-4.1-.8-5.6-1.7v4.5a13.4 13.4 0 0 0 5.6 1.2c4 0 6.8-2 6.8-5.6 0-5.8-7.4-4.7-7.4-6.6Z"/>',
  webflow:
    '<path fill="currentColor" d="m23 6.2-6.8 13h-6.3l2.8-5.4h-.1a10.5 10.5 0 0 1-8 5.4H1.5v-5.4s2.5-.2 4-1.7h-4V6.2h6v4.5h.1l2.3-4.5h4.8v4.5h.1l2.3-4.5H23Z"/>',
  buffer:
    '<path fill="currentColor" d="M12 3 2 8l10 5 10-5-10-5Zm-8.2 8.9L2 13l10 5 10-5-1.8-1.1L12 16l-8.2-4.1Zm0 5L2 18l10 5 10-5-1.8-1.1L12 21l-8.2-4.1Z"/>',
  loom: '<path stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4m0-13.4L5.3 18.7M8.4 3.2l7.2 17.6M3.2 8.4l17.6 7.2m0-7.2L3.2 15.6M15.6 3.2 8.4 20.8"/><circle cx="12" cy="12" r="3.1" fill="#f4f0ff"/>',
};

const salaryText = (job) => `$${job.min}–${job.max} ming`;

function useCompanyLogo(logo, name) {
  if (!logos[name]) {
    const job = jobs.find(item => item.logo === name);
    logo.textContent = job?.company.slice(0, 2).toUpperCase() || "WL";
    return;
  }
  logo.classList.add(name);
  logo.innerHTML = `<svg viewBox="0 0 24 24" fill="none">${logos[name]}</svg>`;
}
