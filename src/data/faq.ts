import type { Localized } from "./site";

export interface FaqItem { q: Localized; a: Localized; }

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: { uz: "AI kontent sifati studiya darajasida bo'ladimi?", en: "Is AI content really studio quality?", ru: "AI-контент правда студийного качества?" },
    a: {
      uz: "Ha — to'g'ri tizim bilan. Bizning filmlarimiz millionlab organik ko'rish olgan. AI vosita; sifatni ssenariy, did va montaj beradi, bularni biz qo'shamiz.",
      en: "Yes — with the right system. Our films have earned millions of organic views. AI is the tool; quality comes from scripting, taste and editing, which we bring.",
      ru: "Да — при правильной системе. Наши фильмы набрали миллионы органических просмотров. AI — инструмент; качество дают сценарий, вкус и монтаж, и это наша работа.",
    },
  },
  {
    q: { uz: "Natijani qachon ko'ramiz?", en: "When will we see results?", ru: "Когда мы увидим результаты?" },
    a: {
      uz: "Birinchi kontent 1-hafta ichida efirga chiqadi. Barqaror o'sish odatda 4–8 haftada ko'rinadi — halol javob shu; bir kunda mo''jiza va'da qilmaymiz.",
      en: "First content goes live within week one. Meaningful traction typically shows in 4–8 weeks — that's the honest answer; we don't promise overnight miracles.",
      ru: "Первый контент выходит в течение первой недели. Ощутимая динамика обычно видна за 4–8 недель — это честный ответ; чудес за один день мы не обещаем.",
    },
  },
  {
    q: { uz: "Shartnoma majburiyati bormi?", en: "Is there a lock-in contract?", ru: "Есть ли жёсткий контракт?" },
    a: {
      uz: "Oylik hamkorlik. Natija bizni ushlab turadi, qog'oz emas. Istalgan oyda to'xtatishingiz mumkin — oldindan ogohlantirish kifoya.",
      en: "Monthly partnership. Results retain you, not paperwork. Pause any month with simple notice.",
      ru: "Месячное партнёрство. Вас удерживают результаты, а не бумаги. Остановиться можно в любой месяц, просто предупредив.",
    },
  },
  {
    q: { uz: "Qaysi sohalar bilan ishlaysizlar?", en: "Which industries do you work with?", ru: "С какими сферами вы работаете?" },
    a: {
      uz: "Restoran va F&B, klinikalar, o'quv markazlar, e-commerce, ko'chmas mulk, lokal xizmatlar va shaxsiy brendlar. Vizual mahsuloti bor har qanday biznes — bizning maydonimiz.",
      en: "Restaurants & F&B, clinics, education centers, e-commerce, real estate, local services and personal brands. Any business with a visual product is our field.",
      ru: "Рестораны и F&B, клиники, образовательные центры, e-commerce, недвижимость, локальные услуги и личные бренды. Любой бизнес с визуальным продуктом — наше поле.",
    },
  },
  {
    q: { uz: "Reklama byudjeti narxga kiradimi?", en: "Is ad spend included in pricing?", ru: "Рекламный бюджет входит в цену?" },
    a: {
      uz: "Yo'q — tariflar xizmat narxi. Reklama byudjeti alohida va to'liq sizning nazoratingizda; biz uni samarali sarflashni ta'minlaymiz.",
      en: "No — plans cover our service. Ad budget is separate and fully in your control; our job is making it spend efficiently.",
      ru: "Нет — тарифы покрывают услуги. Рекламный бюджет отдельный и полностью под вашим контролем; наша задача — тратить его эффективно.",
    },
  },
  {
    q: { uz: "Nega an'anaviy agentlik emas, Vertex?", en: "Why Vertex over a traditional agency?", ru: "Почему Vertex, а не обычное агентство?" },
    a: {
      uz: "Tezlik va iqtisod. AI-first jarayon bir xil byudjetda 5–10 baravar ko'p kreativ variant beradi — marketingda esa g'olibni topish ehtimoli test soniga bog'liq.",
      en: "Speed and economics. An AI-first process delivers 5–10× more creative variations on the same budget — and in marketing, finding winners is a function of how much you can test.",
      ru: "Скорость и экономика. AI-first процесс даёт в 5–10 раз больше креативов на тот же бюджет — а в маркетинге вероятность найти победителя зависит от количества тестов.",
    },
  },
];
