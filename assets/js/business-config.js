/**
 * SINGLE SOURCE OF TRUTH FOR BUSINESS CONTENT & SETTINGS
 * Edit this file to update business details, offerings, FAQs, or optional settings
 * without changing HTML or CSS architecture.
 */
window.BUSINESS_CONFIG = {
  identity: {
    googleSheets: {
    // Paste your deployed Google Apps Script Web App URL here:
    webAppUrl: "",
    // Set to true if you also want the "Menu" & "Settings" tabs to load live from Google Sheets
    syncLiveContent: true
  },
    name: "Bhojon",
    tagline: "Swade Gondhe Atulonio",
    yearEstablished: "2025",
    yearsOfExperience: "25 years",
    locationShort: "Brojonath Grand Sons - Salkia, Howrah",
    serviceAreas: ["Salkia", "Howrah"],
    customDomain: "https://www.brojonath.in"
  },

  // Optional Settings: leave "" when unconfigured so the site never displays fake data
  settings: {
    logoUrl: "",
    emailAddress: "",
    googleMapsUrl: "",
    businessHours: "",
    googleAnalyticsId: "",
    searchConsoleVerification: "",
    socialLinks: {
      facebook: "",
      instagram: "",
      youtube: ""
    }
  },

  contact: {
    phone: "+916291917347",
    whatsapp: "916291917347" // Digits with country code for wa.me links
  },

  // Feature Flags for Optional Sections
  sections: {
    portfolio: true,
    pricing: true,
    blog: true,
    faq: true,
    // Keep testimonials hidden until real verified reviews are added below
    testimonials: false
  },

  // Add verified, authorized customer testimonials here and set sections.testimonials = true
  testimonials: [
    /*
    {
      name: "Verified Customer Name",
      role: "Salkia, Howrah",
      quote: "Authorized review text."
    }
    */
  ],

  defaultLanguage: "bn",

  i18n: {
    bn: {
      skipToContent: "মূল অংশে যান",
      nav: {
        about: "আমাদের কথা",
        offerings: "মিষ্টি ও বেকারি",
        whyUs: "কেন আমরা",
        showcase: "বিশেষ সম্ভার",
        pricing: "প্যাকেজ",
        blog: "স্বাদ-কথা",
        faq: "প্রশ্নোত্তর",
        contact: "যোগাযোগ",
        orderCta: "অর্ডার করুন"
      },
      cta: {
        whatsapp: "WhatsApp-এ অর্ডার করুন",
        callNow: "কল করুন (+91 62919 17347)",
        enquire: "দাম ও অর্ডার জানুন"
      },
      hero: {
        badge: "ব্রজনাথ গ্র্যান্ড সন্স • সালকিয়া, হাওড়া",
        headline: "স্বাদে গন্ধে অতুলনীয় — খাঁটি বাঙালি মিষ্টি ও আধুনিক বেকারির বিশ্বস্ত ঠিকানা",
        subtitle: "প্রতিদিনের টাটকা ছানার মিষ্টি, উৎসবের স্পেশাল মিঠাই, কাস্টম কেক ও সুস্বাদু বেকারি স্ন্যাকস—ঐতিহ্যের স্বাদ ও আধুনিক স্বাস্থ্যবিধির মেলবন্ধনে তৈরি সালকিয়া ও হাওড়ার প্রিয় ভোজনের ঠিকানা।",
        primaryCta: "এখনই অর্ডার / এনকোয়ারি করুন",
        secondaryCta: "আমাদের মেনু দেখুন",
        visualTag: "দৈনিক টাটকা ব্যাচ",
        visualLocation: "সালকিয়া, হাওড়া",
        cardTitle: "মিষ্টি • কেক • স্ন্যাকস",
        cardDesc: "WhatsApp বা ফোনে সরাসরি অর্ডার ও কাস্টম বুকিং সুবিধা",
        trustItems: [
          "২৫ বছরের রন্ধন-ঐতিহ্যের অভিজ্ঞতা",
          "প্রতিদিন টাটকা ছানা ও বেকারি ব্যাচ",
          "সালকিয়া ও হাওড়া জুড়ে পরিষেবা"
        ]
      },
      trustStrip: [
        { title: "২৫ বছরের অভিজ্ঞতার ভিত্তি", desc: "ঐতিহ্যবাহী স্বাদ ও নিখুঁত কারিগরিতে সমৃদ্ধ" },
        { title: "খাঁটি উপকরণ ও হাইজিন", desc: "নির্বাচিত দুগ্ধজাত ছানা, ঘি ও মানসম্মত বেকিং উপাদান" },
        { title: "মিষ্টি ও বেকারি এক ছাদের নিচে", desc: "বাঙালি মিঠাই, কেক ও স্ন্যাকসের সম্পূর্ণ সম্ভার" },
        { title: "সহজ কাস্টম ও বাল্ক অর্ডার", desc: "উৎসব, জন্মদিন ও পারিবারিক অনুষ্ঠানের বিশেষ ব্যবস্থা" }
      ],
      about: {
        eyebrow: "আমাদের কথা",
        tag: "আমাদের পরিচয়",
        highlightTitle: "ঐতিহ্যের অভিজ্ঞতা, আধুনিক মানের নিশ্চয়তা",
        heritageNote: "ব্রজনাথ গ্র্যান্ড সন্স-এর ২৫ বছরের রন্ধন-ঐতিহ্যের অভিজ্ঞতায় সমৃদ্ধ, ২০২৫ সালে প্রতিষ্ঠিত আধুনিক 'ভোজন' উদ্যোগ।",
        title: "প্রতিটি কামড়ে বিশুদ্ধতা ও বাংলার আসল স্বাদ",
        description: "[আপনার ব্যবসার বিস্তারিত বর্ণনা এখানে সম্পাদনা করুন] — সালকিয়া ও হাওড়ার মিষ্টি ও বেকারি প্রেমীদের জন্য ভোজন নিয়ে এসেছে খাঁটি বাঙালি মিষ্টি, প্রিমিয়াম মিঠাই, কাস্টম কেক এবং টাটকা বেকারি স্ন্যাকসের অনন্য সম্ভার।",
        mission: "আমাদের লক্ষ্য প্রতিটি পরিবার ও উৎসবের আনন্দে নির্ভেজাল উপকরণ, পরিচ্ছন্ন পরিবেশ এবং সময়মতো পরিষেবার মাধ্যমে সেরার সেরা অভিজ্ঞতা পৌঁছে দেওয়া।",
        cta: "আমাদের সাথে যোগাযোগ করুন",
        pillars: [
          { title: "ঐতিহ্যবাহী বাঙালি কারিগরি", desc: "রসগোল্লা, সন্দেশ থেকে শুরু করে প্রতিটি মিষ্টিতে নিখুঁত পাক ও টেক্সচার।" },
          { title: "আধুনিক বেকারি ও কাস্টম কেক", desc: "জন্মদিন, অ্যানিভার্সারি ও বিশেষ দিনের জন্য টাটকা বেক করা কেক ও পেস্ট্রি।" },
          { title: "পরিচ্ছন্নতা ও স্বচ্ছতা", desc: "প্রতিদিনের চাহিদা অনুযায়ী ছোট ব্যাচে তৈরি তাজা খাবার।" }
        ]
      },
      problems: {
        tag: "গ্রাহকদের সমাধান",
        title: "যে সমস্যাগুলো আমরা সমাধান করি",
        subtitle: "মানসম্মত খাবার খোঁজা থেকে শুরু করে বিশেষ অনুষ্ঠানের অর্ডার—আপনার প্রতিদিনের দুশ্চিন্তা কমাতে আমরা প্রতিশ্রুতিবদ্ধ।",
        items: [
          {
            problem: "বাসি বা কৃত্রিম স্বাদের মিষ্টি ও কেক নিয়ে সংশয়",
            solution: "ভোজন-এ প্রতিদিন ছোট ব্যাচে টাটকা ছানার মিষ্টি ও তাজা বেকারি আইটেম তৈরি করা হয়।"
          },
          {
            problem: "একই সাথে ভালো মিষ্টি ও ভালো বেকারি খুঁজে না পাওয়া",
            solution: "ঐতিহ্যবাহী বাঙালি মিঠাই, কেক, পেস্ট্রি ও স্ন্যাকস সব এক জায়গাতেই পাওয়া যায়।"
          },
          {
            problem: "কাস্টম কেক বা বাল্ক মিষ্টির বক্স অর্ডারে ঝামেলা",
            solution: "সরাসরি WhatsApp বা ফোনের মাধ্যমে আগে থেকেই সহজ বুকিং ও পরামর্শ সুবিধা।"
          },
          {
            problem: "উৎসবে অতিথিদের জন্য পরিচ্ছন্ন ও আকর্ষণীয় গিফট হ্যাম্পার",
            solution: "বিজয়া, পূজা বা পারিবারিক অনুষ্ঠানের জন্য কাস্টমাইজড মিষ্টি ও বেকারি বক্স।"
          }
        ]
      },
      offerings: {
        tag: "পণ্য ও পরিষেবা",
        title: "আমাদের মিষ্টি, বেকারি ও স্ন্যাকস সম্ভার",
        filters: [
          { id: "all", label: "সব দেখুন" },
          { id: "sweets", label: "বাঙালি মিষ্টি" },
          { id: "bakery", label: "কেক ও বেকারি" },
          { id: "snacks", label: "টাটকা স্ন্যাকস" },
          { id: "festive", label: "উৎসব ও হ্যাম্পার" }
        ],
        items: [
          {
            category: "sweets",
            title: "খাঁটি বাঙালি মিষ্টি ও প্রিমিয়াম মিঠাই",
            desc: "রসগোল্লা, সন্দেশ, কালোজাম, ল্যাংচা, পান্তুয়া ও ঐতিহ্যবাহী বাংলার সেরা মিষ্টি।",
            bullets: ["টাটকা ছানার তৈরি", "উৎসব ও নিত্যপ্রয়োজনের উপযোগী", "স্বাস্থ্যকর প্যাকেজিং"]
          },
          {
            category: "bakery",
            title: "কাস্টম কেক ও আর্টিসান পেস্ট্রি",
            desc: "জন্মদিন, বিবাহবার্ষিকী ও বিশেষ দিনের জন্য পছন্দমতো ফ্লেভার ও ডিজাইনের কেক।",
            bullets: ["টাটকা স্পঞ্জ ও ক্রিম", "অ্যাডভান্স কাস্টম বুকিং", "এগলেস অপশনের জন্য জিজ্ঞাসা করুন"]
          },
          {
            category: "bakery",
            title: "প্রতিদিনের বেকারি ও ব্রেড সম্ভার",
            desc: "সকাল ও বিকেলের চায়ের সাথে মানানসই তাজা ব্রেড, কুকিজ, বান ও বেকড আইটেম।",
            bullets: ["নরম ও তাজা বেক", "পরিবার-বান্ধব স্বাদ", "দৈনিক স্টক"]
          },
          {
            category: "snacks",
            title: "টাটকা স্ন্যাকস ও নোনতা খাবার",
            desc: "সন্ধের আড্ডা ও অতিথি আপ্যায়নের জন্য সিঙ্গারা, কচুরি, প্যাটিস ও চপ-স্ন্যাকস।",
            bullets: ["গরম ও মচমচে পরিবেশনা", "বিশুদ্ধ তেলের ব্যবহার", "অফিস ও পার্টির অর্ডার"]
          },
          {
            category: "festive",
            title: "উৎসবের মিঠাই গিফট বক্স",
            desc: "পহেলা বৈশাখ, দুর্গাপূজা, ভাইফোঁটা, দিওয়ালি ও বিয়ের তত্ত্বের বিশেষ অ্যাজোর্টেড বক্স।",
            bullets: ["আকর্ষণীয় প্রিমিয়াম বক্স", "কাস্টম ওজন ও পছন্দ", "বাল্ক অর্ডারে বিশেষ সহায়তা"]
          },
          {
            category: "festive",
            title: "পারিবারিক অনুষ্ঠান ও ইভেন্ট টিফিন",
            desc: "পুজো, অন্নপ্রাশন, হাউস পার্টি ও কর্পোরেট মিটিংয়ের জন্য প্যাকেজড মিষ্টি ও স্ন্যাকস বক্স।",
            bullets: ["সময়মতো প্রস্তুতি", "বাজেট অনুযায়ী কম্বো", "সালকিয়া ও হাওড়া কভারেজ"]
          }
        ]
      },
      whyUs: {
        tag: "আমাদের বিশেষত্ব",
        title: "কেন সালকিয়া ও হাওড়ার মানুষ ভোজন-কে বেছে নেন",
        items: [
          { title: "২৫ বছরের রন্ধন-দক্ষতা", desc: "দীর্ঘ অভিজ্ঞতার ফলে প্রতিটি মিষ্টি ও বেকারি আইটেমে থাকে ধারাবাহিক ও নির্ভরযোগ্য স্বাদ।" },
          { title: "কোনো শর্টকাট নয়", desc: "গুণমানের সাথে আপস না করে খাঁটি উপাদান ও পরিচ্ছন্ন রান্নাঘরে প্রস্তুতি।" },
          { title: "ডিজিটাল-সহজ যোগাযোগ", desc: "দোকানে না এসেও WhatsApp-এ ফ্লেভার, পরিমাণ ও ডেলিভারি/পিকআপের সময় জেনে নেওয়া যায়।" },
          { title: "একই ছাদের নিচে বৈচিত্র্য", desc: "ঐতিহ্যবাহী মিঠাই থেকে আধুনিক কেক ও স্ন্যাকস—সব সদস্যের পছন্দ একসাথে।" },
          { title: "সালকিয়ার পরিচিত ঠিকানা", desc: "ব্রজনাথ গ্র্যান্ড সন্স-এর সহজে খুঁজে পাওয়ার মতো স্থানীয় উপস্থিতি।" },
          { title: "স্বচ্ছ অর্ডার প্রক্রিয়া", desc: "কোনো লুকানো শর্ত ছাড়া অর্ডারের আগেই স্পষ্ট ধারণা ও পরামর্শ।" }
        ]
      },
      process: {
        tag: "অর্ডার প্রক্রিয়া",
        title: "সহজ ৪ ধাপে অর্ডার ও ডেলিভারি/পিকআপ",
        steps: [
          { title: "পছন্দ বাছাই করুন", desc: "আমাদের মিষ্টি, কেক, বেকারি বা উৎসবের বক্স বিভাগ থেকে আপনার প্রয়োজনীয় আইটেম বেছে নিন।" },
          { title: "WhatsApp বা কল করুন", desc: "+916291917347 নম্বরে পরিমাণ, ফ্লেভার ও নির্দিষ্ট তারিখ জানান।" },
          { title: "নিশ্চিতকরণ ও প্রস্তুতি", desc: "সম্ভাব্য রেট ও পিকআপ/ডেলিভারির সময় নিশ্চিত হওয়ার পর তাজা ব্যাচ তৈরি শুরু হয়।" },
          { title: "সতেজ সংগ্রহ / ডেলিভারি", desc: "সালকিয়া স্টোর থেকে সংগ্রহ করুন অথবা সম্মত পদ্ধতিতে ডেলিভারি বুঝে নিন।" }
        ]
      },
      showcase: {
        tag: "বিশেষ সম্ভার",
        title: "উৎসব, অনুষ্ঠান ও কাস্টম কেক স্পেশাল",
        subtitle: "প্রতিটি বিশেষ মুহূর্তকে স্মরণীয় করতে আমাদের কিউরেটেড মিঠাই হ্যাম্পার ও বেকারি সংগ্রহ।",
        items: [
          { badge: "উৎসব স্পেশাল", title: "বাঙালি ঐতিহ্যের অ্যাজোর্টেড মিঠাই থালি বক্স", desc: "বিজয়া, ভাইফোঁটা, দিওয়ালি ও বিয়ের তত্ত্বের জন্য কাস্টম সাজানো প্রিমিয়াম সন্দেশ ও মিষ্টির সম্ভার।" },
          { badge: "সেলিব্রেশন", title: "কাস্টম ডিজাইন জন্মদিন ও অ্যানিভার্সারি কেক", desc: "অ্যাডভান্স বুকিংয়ের মাধ্যমে আপনার পছন্দের থিম, ওজন ও ফ্লেভারে টাটকা বেক করা কেক।" },
          { badge: "ইভেন্ট কম্বো", title: "অফিস ও পারিবারিক অনুষ্ঠানের স্ন্যাকস-মিষ্টি বক্স", desc: "ঝামেলাহীন আপ্যায়নের জন্য মিষ্টি, নোনতা স্ন্যাকস ও বেকারি আইটেমের নিখুঁত প্যাক।" }
        ]
      },
      pricing: {
        tag: "বক্স ও প্যাকেজ",
        title: "ব্যক্তিগত, পারিবারিক ও উৎসবের প্যাকেজ",
        subtitle: "ঋতুভেদে উপকরণের দামের পরিবর্তনের কারণে নির্ভুল রেট জানতে সরাসরি WhatsApp বা ফোনে যোগাযোগ করুন।",
        tiers: [
          {
            badge: "দৈনিক পছন্দ",
            title: "ফ্যামিলি ট্রিট বক্স",
            priceLabel: "আজকের রেট জানতে এনকোয়ারি করুন",
            desc: "প্রতিদিনের চায়ের আড্ডা ও বাড়ির সদস্যদের জন্য তাজা মিষ্টি ও বেকারি স্ন্যাকস।",
            features: ["পছন্দমতো মিক্সড মিষ্টি বা কুকিজ", "একই দিনে টাটকা প্রস্তুতি", "সরাসরি স্টোর পিকআপ সুবিধা"],
            featured: false
          },
          {
            badge: "জনপ্রিয়",
            title: "সেলিব্রেশন ও কেক কম্বো",
            priceLabel: "কাস্টম কোটেশন",
            desc: "জন্মদিন, অ্যানিভার্সারি বা ছোট ঘরোয়া পার্টির জন্য সম্পূর্ণ প্যাকেজ।",
            features: ["কাস্টম ওজন ও ফ্লেভারের কেক", "সাথে মিক্সড স্ন্যাকস ও মিষ্টি", "অগ্রিম বুকিং ও সময়মতো প্রস্তুতি"],
            featured: true
          },
          {
            badge: "উৎসব ও বাল্ক",
            title: "বিয়ে ও উৎসবের বাল্ক অর্ডার",
            priceLabel: "বাল্ক রেট এনকোয়ারি",
            desc: "পুজো, তত্ত্ব, সামাজিক অনুষ্ঠান ও কর্পোরেট গিফটিংয়ের জন্য।",
            features: ["১০ থেকে ১০০+ গিফট বক্স বা টিফিন প্যাক", "কাস্টমাইজড মিঠাই নির্বাচন", "সালকিয়া ও হাওড়া জুড়ে সমন্বয়"],
            featured: false
          }
        ]
      },
      segments: {
        tag: "কাদের জন্য",
        title: "প্রতিটি উপলক্ষে নির্ভরযোগ্য সঙ্গী",
        items: [
          { title: "দৈনিক পরিবার ও মিষ্টিপ্রেমী", desc: "সকাল-বিকেলের তাজা মিষ্টি, পাউরুটি ও নোনতা স্ন্যাকসের জন্য।" },
          { title: "জন্মদিন ও পারিবারিক উদযাপন", desc: "কাস্টমাইজড কেক ও ঘরোয়া পার্টির স্পেশাল স্ন্যাকস বক্সের জন্য।" },
          { title: "বিবাহ, তত্ত্ব ও ধর্মীয় অনুষ্ঠান", desc: "ঐতিহ্যবাহী তত্ত্বের মিষ্টি ও বড় অনুষ্ঠানের প্রসাদ/আপ্যায়নের জন্য।" },
          { title: "স্থানীয় অফিস ও কর্পোরেট টিম", desc: "মিটিং টিফিন ও উৎসবের কর্পোরেট গিফট হ্যাম্পারের জন্য।" }
        ]
      },
      blog: {
        tag: "স্বাদ-কথা ও গাইড",
        title: "বাঙালি মিষ্টি ও বেকারি বিষয়ক কিছু দরকারি তথ্য",
        posts: [
          { tag: "মিষ্টি গাইড", title: "টাটকা ছানার মিষ্টি চেনার ও সংরক্ষণের সঠিক উপায়", desc: "নরম টেক্সচার ও আসল স্বাদ বজায় রাখতে কেনার পর মিষ্টি কীভাবে ও কতক্ষণ সংরক্ষণ করবেন।" },
          { tag: "কেক টিপস", title: "কাস্টম কেক অর্ডার করার আগে যে ৩টি বিষয় খেয়াল রাখবেন", desc: "সঠিক ওজন (পাউন্ড), ফ্লেভার কম্বিনেশন ও অনুষ্ঠানের কত ঘণ্টা আগে বুকিং করা ভালো।" },
          { tag: "উৎসবের প্ল্যানিং", title: "বিয়ের তত্ত্ব বা পুজোর মিষ্টি বক্স প্ল্যান করার সহজ কৌশল", desc: "মৌসুমি আবহাওয়া অনুযায়ী শুকনো সন্দেশ ও রসালো মিষ্টির সঠিক ভারসাম্য বজায় রাখা।" }
        ]
      },
      faq: {
        tag: "সাধারণ জিজ্ঞাসা",
        title: "সচরাচর জিজ্ঞাসিত প্রশ্নাবলি",
        items: [
          {
            q: "ভোজন কোথায় অবস্থিত এবং কোন কোন এলাকায় পরিষেবা পাওয়া যায়?",
            a: "আমাদের ঠিকানা ব্রজনাথ গ্র্যান্ড সন্স — সালকিয়া, হাওড়া। আমরা প্রধানত সালকিয়া এবং হাওড়ার গ্রাহকদের পরিষেবা দিয়ে থাকি।"
          },
          {
            q: "কাস্টম কেক বা বাল্ক মিষ্টির অর্ডার কত আগে দিতে হয়?",
            a: "কাস্টম ডিজাইন কেক ও বড় উৎসবের বাল্ক অর্ডারের জন্য অন্তত ২৪ থেকে ৪৮ ঘণ্টা আগে WhatsApp বা ফোনে যোগাযোগ করার পরামর্শ দেওয়া হয়, যাতে আপনার পছন্দ অনুযায়ী তাজা ব্যাচ তৈরি করা যায়।"
          },
          {
            q: "আমি কীভাবে পণ্যের দাম বা আজকের মেনু জানতে পারব?",
            a: "ওয়েবসাইটের অর্ডার ফর্ম পূরণ করে অথবা সরাসরি +916291917347 নম্বরে কল বা WhatsApp করে আজকের উপলব্ধ আইটেম ও রেট জেনে নিতে পারবেন।"
          },
          {
            q: "আপনাদের এখানে কি এগলেস (ডিম ছাড়া) কেক বা স্পেশাল গিফট বক্স পাওয়া যায়?",
            a: "আপনার প্রয়োজন অনুযায়ী কাস্টম কেক ও অ্যাসর্টেড গিফট বক্সের বিকল্পগুলো জানতে অনুগ্রহ করে অর্ডারের সময় আমাদের সাথে সরাসরি কথা বলে নিশ্চিত হয়ে নিন।"
          },
          {
            q: "ওয়েবসাইট থেকে অর্ডার ফর্ম সাবমিট করলে কীভাবে কনফার্মেশন হয়?",
            a: "ফর্মটি সাবমিট করলে আপনার লেখা বিবরণসহ সরাসরি আমাদের WhatsApp চ্যাট ওপেন হবে। সেখান থেকে সরাসরি কথা বলে অর্ডার কনফার্ম করা হয়।"
          }
        ]
      },
      finalCta: {
        title: "আজকের টাটকা মিষ্টি বা কাস্টম কেক অর্ডার করতে প্রস্তুত?",
        subtitle: "সালকিয়া ও হাওড়ায় যেকোনো পারিবারিক অনুষ্ঠান, উৎসবের গিফট বক্স বা প্রতিদিনের মিষ্টির জন্য সরাসরি যোগাযোগ করুন।"
      },
      contact: {
        tag: "যোগাযোগ ও অর্ডার",
        title: "সরাসরি যোগাযোগ করুন বা অর্ডার এনকোয়ারি পাঠান",
        subtitle: "আমাদের স্টোরে আসুন অথবা WhatsApp / ফোনের মাধ্যমে আপনার পছন্দের মিষ্টি, কেক ও স্ন্যাকস বুক করুন।",
        formTitle: "দ্রুত অর্ডার / এনকোয়ারি ফর্ম",
        staticNotice: "নিরাপদ স্ট্যাটিক ওয়েবসাইট হওয়ায় ফর্মটি জমা দিলে আপনার তথ্য সহ সরাসরি WhatsApp চ্যাট খুলবে।",
        labels: {
          phone: "ফোন নম্বর",
          whatsapp: "WhatsApp অর্ডার",
          address: "স্টোরের ঠিকানা",
          areas: "পরিষেবা এলাকা",
          email: "ইমেইল",
          hours: "দোকানের সময়সূচি",
          maps: "Google Maps"
        }
      },
      form: {
        nameLabel: "আপনার নাম *",
        phoneLabel: "মোবাইল নম্বর *",
        categoryLabel: "কোন ধরনের পণ্য/পরিষেবা প্রয়োজন? *",
        notesLabel: "বিস্তারিত বিবরণ (পরিমাণ, ফ্লেভার বা তারিখ) *",
        submitWhatsapp: "WhatsApp-এ এনকোয়ারি পাঠান",
        submitEmail: "ইমেইলে পাঠান",
        selectDefault: "একটি বিভাগ নির্বাচন করুন",
        errors: {
          name: "অনুগ্রহ করে আপনার নাম লিখুন (কমপক্ষে ২ অক্ষর)।",
          phone: "অনুগ্রহ করে একটি সঠিক ১০-১২ সংখ্যার মোবাইল নম্বর দিন।",
          category: "অনুগ্রহ করে একটি পণ্য বা পরিষেবা বিভাগ নির্বাচন করুন।",
          notes: "অনুগ্রহ করে আপনার প্রয়োজন সম্পর্কে সংক্ষেপে লিখুন।"
        },
        successWhatsapp: "ধন্যবাদ! আপনার বিবরণ সহ WhatsApp চ্যাট খোলা হচ্ছে..."
      },
      footer: {
        tagline: "স্বাদে গন্ধে অতুলনীয় — সালকিয়া, হাওড়ার খাঁটি বাঙালি মিষ্টি, বেকারি ও স্ন্যাকস স্টোর।",
        quickLinks: "দ্রুত লিংক",
        servicesTitle: "আমাদের সম্ভার",
        sweets: "খাঁটি বাঙালি মিষ্টি",
        cakes: "কাস্টম কেক ও বেকারি",
        snacks: "টাটকা স্ন্যাকস",
        hampers: "উৎসবের মিঠাই বক্স",
        locationTitle: "ঠিকানা ও যোগাযোগ",
        rights: "সর্বস্বত্ব সংরক্ষিত।",
        privacy: "গোপনীয়তা নীতি (খসড়া)",
        terms: "শর্তাবলি (খসড়া)"
      },
      legalDrafts: {
        privacyTitle: "গোপনীয়তা নীতি (খসড়া)",
        privacyBody: "<p><strong>খসড়া বিজ্ঞপ্তি:</strong> এটি একটি প্রাথমিক খসড়া। ব্যবসায়িক প্রয়োজনে আইনগত পরামর্শ অনুযায়ী এটি চূড়ান্ত করুন।</p><p>এই ওয়েবসাইটটি সরাসরি কোনো ডেটাবেসে আপনার ব্যক্তিগত তথ্য সংরক্ষণ করে না। অর্ডার ফর্মে দেওয়া নাম, নম্বর ও বিবরণ শুধুমাত্র আপনার ডিভাইস থেকে WhatsApp-এর মাধ্যমে দোকানের সাথে যোগাযোগের বার্তা তৈরি করতে ব্যবহৃত হয়।</p>",
        termsTitle: "শর্তাবলি (খসড়া)",
        termsBody: "<p><strong>খসড়া বিজ্ঞপ্তি:</strong> এটি একটি প্রাথমিক খসড়া। চূড়ান্ত ব্যবহারের আগে ব্যবসার নিয়ম অনুযায়ী সম্পাদনা করুন।</p><p>সব পণ্যের প্রাপ্যতা, মৌসুমি আইটেম ও চূড়ান্ত মূল্য WhatsApp বা স্টোরে সরাসরি কথোপকথনের মাধ্যমে নিশ্চিত করা হয়।</p>"
      }
    },

    en: {
      skipToContent: "Skip to main content",
      nav: {
        about: "About",
        offerings: "Sweets & Bakery",
        whyUs: "Why Us",
        showcase: "Signature Showcase",
        pricing: "Packages",
        blog: "Journal",
        faq: "FAQ",
        contact: "Contact",
        orderCta: "Order Now"
      },
      cta: {
        whatsapp: "Order on WhatsApp",
        callNow: "Call +91 62919 17347",
        enquire: "Enquire Now"
      },
      hero: {
        badge: "Brojonath Grand Sons • Salkia, Howrah",
        headline: "Swade Gondhe Atulonio — Authentic Bengali Sweets & Artisan Bakery in Salkia",
        subtitle: "Daily-fresh chhana mishti, traditional Indian mithai, custom celebration cakes, and crisp bakery snacks—crafted with heritage taste and modern hygiene for families across Salkia & Howrah.",
        primaryCta: "Place Order / Enquire Now",
        secondaryCta: "Explore Menu",
        visualTag: "Daily Fresh Batches",
        visualLocation: "Salkia, Howrah",
        cardTitle: "Mishti • Cakes • Snacks",
        cardDesc: "Direct WhatsApp & phone ordering with custom celebration booking",
        trustItems: [
          "Backed by 25 Years of Culinary Craft",
          "Daily Fresh Bengali Sweets & Bakery",
          "Serving Salkia & Howrah"
        ]
      },
      trustStrip: [
        { title: "25 Years of Craft Heritage", desc: "Time-tested recipes refined for consistent taste" },
        { title: "Pure Ingredients & Hygiene", desc: "Selected dairy chhana, ghee, and quality baking ingredients" },
        { title: "Sweets & Bakery Together", desc: "Traditional Bengali mithai, cakes, and savoury snacks under one roof" },
        { title: "Custom & Festive Orders", desc: "Tailored boxes for birthdays, pujas, and family events" }
      ],
      about: {
        eyebrow: "About Bhojon",
        tag: "Our Story",
        highlightTitle: "Heritage Craftsmanship, Modern Quality Assurance",
        heritageNote: "Established in 2025, enriched by 25 years of culinary experience at Brojonath Grand Sons — Salkia, Howrah.",
        title: "Purity and Authentic Taste in Every Bite",
        description: "[EDIT BUSINESS DESCRIPTION HERE] — Bhojon brings Salkia and Howrah a trusted destination for authentic Bengali sweets, traditional Indian mithai, fresh cakes, and crisp bakery snacks prepared with care.",
        mission: "Our commitment is simple: serve freshly made sweets and baked goods using honest ingredients, clean preparation standards, and warm neighborhood service.",
        cta: "Connect With Us",
        pillars: [
          { title: "Authentic Bengali Sweet Craft", desc: "Balanced sweetness and classic texture from rosogolla to seasonal sandesh." },
          { title: "Artisan Bakery & Custom Cakes", desc: "Freshly baked cakes, pastries, and breads tailored for everyday joy and milestones." },
          { title: "Small-Batch Freshness", desc: "Prepared in daily batches to preserve aroma, softness, and taste." }
        ]
      },
      problems: {
        tag: "Customer Focus",
        title: "Everyday Challenges We Solve for You",
        subtitle: "From doubting freshness to rushing across multiple shops for sweets and cakes, Bhojon simplifies every order.",
        items: [
          {
            problem: "Uncertainty over freshness in local sweet and cake counters",
            solution: "We prepare daily batches of chhana sweets and fresh bakery treats with strict hygiene."
          },
          {
            problem: "Visiting separate shops for traditional mithai and celebration cakes",
            solution: "Get authentic Bengali sweets, custom cakes, breads, and snacks at one trusted address."
          },
          {
            problem: "Friction when inquiring about custom cakes or bulk festival boxes",
            solution: "Quick pre-order consultation and direct booking via WhatsApp or phone."
          },
          {
            problem: "Finding presentable, hygienic gift hampers for guests & rituals",
            solution: "Thoughtfully curated assorted mithai and snack boxes for weddings, pujas, and gifting."
          }
        ]
      },
      offerings: {
        tag: "Products & Services",
        title: "Our Sweets, Bakery & Savoury Collection",
        filters: [
          { id: "all", label: "All Offerings" },
          { id: "sweets", label: "Bengali Sweets" },
          { id: "bakery", label: "Cakes & Bakery" },
          { id: "snacks", label: "Fresh Snacks" },
          { id: "festive", label: "Festive & Bulk" }
        ],
        items: [
          {
            category: "sweets",
            title: "Authentic Bengali Sweets & Traditional Mithai",
            desc: "Classic rosogolla, sandesh, kalojam, pantua, and timeless Indian mithai favorites.",
            bullets: ["Fresh dairy chhana base", "Ideal for daily & ritual use", "Clean food-grade packaging"]
          },
          {
            category: "bakery",
            title: "Custom Celebration Cakes & Pastries",
            desc: "Freshly baked birthday, anniversary, and milestone cakes customized to your flavor and weight.",
            bullets: ["Soft sponge & balanced cream", "Advance custom pre-booking", "Enquire for eggless options"]
          },
          {
            category: "bakery",
            title: "Daily Bakery, Breads & Cookies",
            desc: "Soft loaves, buns, tea-time cookies, and freshly baked accompaniments for every morning.",
            bullets: ["Freshly baked aroma", "Family-friendly recipes", "Daily counter availability"]
          },
          {
            category: "snacks",
            title: "Fresh Snacks & Savoury Bites",
            desc: "Crisp singara, kachori, patties, and evening savoury snacks for tea-time and guests.",
            bullets: ["Crisp & freshly prepared", "Clean cooking practices", "Great for home & office"]
          },
          {
            category: "festive",
            title: "Festive Mithai Gift Hampers",
            desc: "Assorted boxes curated for Poila Boishakh, Durga Puja, Bhai Phonta, Diwali, and weddings.",
            bullets: ["Presentable festive boxes", "Customizable sweet selection", "Dedicated bulk coordination"]
          },
          {
            category: "festive",
            title: "Event & Corporate Snack Boxes",
            desc: "Pre-packed sweet and savoury combo boxes for pujas, annaprashan, and office meetings.",
            bullets: ["On-schedule preparation", "Flexible assortment options", "Salkia & Howrah coverage"]
          }
        ]
      },
      whyUs: {
        tag: "Why Choose Bhojon",
        title: "Why Salkia & Howrah Families Trust Us",
        items: [
          { title: "25 Years of Culinary Experience", desc: "Consistency in taste, texture, and recipe mastery built over decades." },
          { title: "Zero-Compromise Hygiene", desc: "Clean preparation standards and careful ingredient selection." },
          { title: "Digital-First Convenience", desc: "Check availability, confirm custom cakes, or place bulk enquiries directly on WhatsApp." },
          { title: "Complete Variety Under One Roof", desc: "From traditional mishti to modern cakes and savoury snacks for every generation." },
          { title: "Accessible Local Landmark", desc: "Conveniently located at Brojonath Grand Sons in Salkia, Howrah." },
          { title: "Transparent Ordering", desc: "Clear communication on item availability, lead time, and pricing before confirmation." }
        ]
      },
      process: {
        tag: "How It Works",
        title: "Simple 4-Step Ordering & Pickup",
        steps: [
          { title: "Choose Your Items", desc: "Browse our sweets, cakes, bakery, or festive box categories." },
          { title: "Send WhatsApp or Call", desc: "Share item names, quantity, and preferred date at +916291917347." },
          { title: "Confirm & Fresh Prep", desc: "Once rates and timing are confirmed, your fresh batch is scheduled." },
          { title: "Pickup or Local Delivery", desc: "Collect fresh from our Salkia store or coordinate local delivery." }
        ]
      },
      showcase: {
        tag: "Signature Showcase",
        title: "Curated Creations for Special Moments",
        subtitle: "Tailored assortments crafted for celebrations, gifting, and community gatherings.",
        items: [
          { badge: "Festive Special", title: "Heritage Assorted Bengali Mithai Box", desc: "Curated dry sandesh and classic syrupy sweets arranged for Bijoya, Bhai Phonta, and wedding tatta." },
          { badge: "Celebration", title: "Bespoke Birthday & Anniversary Cakes", desc: "Advance-booked custom sponge and cream cakes crafted to match your celebration theme." },
          { badge: "Event Combo", title: "Savoury & Sweet Hospitality Packs", desc: "Balanced pre-packed boxes combining fresh snacks and signature mishti for stress-free hosting." }
        ]
      },
      pricing: {
        tag: "Boxes & Packages",
        title: "Everyday, Celebration & Bulk Enquiry Tiers",
        subtitle: "Because seasonal ingredients and custom weights vary, contact us via WhatsApp or phone for exact live pricing.",
        tiers: [
          {
            badge: "Everyday Choice",
            title: "Family Treat Box",
            priceLabel: "Enquire for Today's Rate",
            desc: "Ideal for daily tea-time, home desserts, and evening snacks.",
            features: ["Mix of fresh sweets or bakery cookies", "Same-day fresh counter stock", "Quick Salkia store pickup"],
            featured: false
          },
          {
            badge: "Most Popular",
            title: "Celebration & Cake Combo",
            priceLabel: "Custom Quote",
            desc: "Complete package for birthdays, anniversaries, and house parties.",
            features: ["Custom cake weight & flavor", "Paired with savoury snacks & sweets", "Scheduled fresh preparation"],
            featured: true
          },
          {
            badge: "Events & Bulk",
            title: "Wedding & Festive Bulk Orders",
            priceLabel: "Bulk Enquiry Rate",
            desc: "Designed for pujas, wedding tatta, and office gifting.",
            features: ["10 to 100+ custom gift boxes", "Tailored mithai & snack assortment", "Dedicated Salkia & Howrah support"],
            featured: false
          }
        ]
      },
      segments: {
        tag: "Who We Serve",
        title: "Crafted for Every Occasion in Howrah",
        items: [
          { title: "Local Households", desc: "Daily fresh mishti, breakfast breads, and evening savoury snacks." },
          { title: "Milestone Celebrations", desc: "Custom cakes and party snack boxes for birthdays and anniversaries." },
          { title: "Weddings & Religious Rituals", desc: "Traditional tatta boxes, prasad platters, and bulk family hosting." },
          { title: "Local Offices & Teams", desc: "Clean refreshment boxes for meetings and festive corporate gifting." }
        ]
      },
      blog: {
        tag: "Culinary Journal",
        title: "Practical Guides on Bengali Sweets & Bakery Care",
        posts: [
          { tag: "Mishti Guide", title: "How to Keep Fresh Chhana Sweets Soft & Flavourful", desc: "Simple storage tips to preserve natural aroma and texture after bringing fresh mishti home." },
          { tag: "Cake Planning", title: "3 Things to Confirm Before Ordering a Custom Cake", desc: "Choosing the right pound weight, flavor pairing, and ideal advance booking window." },
          { tag: "Festive Tips", title: "Planning Assorted Sweet Boxes for Weddings & Pujas", desc: "Balancing dry sandesh varieties and classic mithai based on weather and travel time." }
        ]
      },
      faq: {
        tag: "FAQ",
        title: "Frequently Asked Questions",
        items: [
          {
            q: "Where is Bhojon located and which areas do you serve?",
            a: "We are located at Brojonath Grand Sons — Salkia, Howrah, serving customers across Salkia and Howrah."
          },
          {
            q: "How far in advance should I book a custom cake or bulk festive box?",
            a: "For custom celebration cakes and bulk festival orders, we recommend contacting us 24 to 48 hours ahead via WhatsApp or phone so we can prepare your batch fresh."
          },
          {
            q: "How do I check today's available items and prices?",
            a: "Submit the quick enquiry form on this page or call/WhatsApp +916291917347 for live menu availability and pricing."
          },
          {
            q: "Do you offer eggless cakes or customized gift assortments?",
            a: "Please mention your dietary or assortment preferences when enquiring on WhatsApp or phone so our team can confirm available options."
          },
          {
            q: "How does the website enquiry form work?",
            a: "Because this is a fast, secure static site, submitting the form validates your details and opens a pre-filled WhatsApp chat directly with our team."
          }
        ]
      },
      finalCta: {
        title: "Ready to Order Fresh Bengali Sweets or a Custom Cake?",
        subtitle: "Reach out directly for daily treats, custom celebration cakes, or festive gift boxes in Salkia & Howrah."
      },
      contact: {
        tag: "Contact & Orders",
        title: "Connect Directly or Send an Order Enquiry",
        subtitle: "Visit our Salkia counter or message us on WhatsApp to reserve fresh sweets, cakes, and snacks.",
        formTitle: "Quick Order / Enquiry Form",
        staticNotice: "For instant response without backend delays, submitting this form validates your details and opens a pre-filled WhatsApp chat.",
        labels: {
          phone: "Phone",
          whatsapp: "WhatsApp Orders",
          address: "Address",
          areas: "Service Areas",
          email: "Email",
          hours: "Business Hours",
          maps: "Google Maps"
        }
      },
      form: {
        nameLabel: "Your Name *",
        phoneLabel: "Mobile Number *",
        categoryLabel: "What would you like to order? *",
        notesLabel: "Order Details (Quantity, Flavor, Date) *",
        submitWhatsapp: "Send Enquiry via WhatsApp",
        submitEmail: "Send via Email",
        selectDefault: "Select a category",
        errors: {
          name: "Please enter your name (at least 2 characters).",
          phone: "Please enter a valid 10–12 digit phone number.",
          category: "Please select an item category.",
          notes: "Please add brief details about your enquiry."
        },
        successWhatsapp: "Validated! Opening WhatsApp with your order details..."
      },
      footer: {
        tagline: "Swade Gondhe Atulonio — Authentic Bengali sweets, fresh bakery items, and snacks in Salkia, Howrah.",
        quickLinks: "Quick Links",
        servicesTitle: "Our Offerings",
        sweets: "Authentic Bengali Sweets",
        cakes: "Custom Cakes & Bakery",
        snacks: "Fresh Savoury Snacks",
        hampers: "Festive Gift Boxes",
        locationTitle: "Location & Contact",
        rights: "All rights reserved.",
        privacy: "Privacy Policy (Draft)",
        terms: "Terms & Conditions (Draft)"
      },
      legalDrafts: {
        privacyTitle: "Privacy Policy (Editable Draft)",
        privacyBody: "<p><strong>Draft Notice:</strong> This is an editable draft placeholder. Review and finalize according to your business practices before publishing.</p><p>This static website does not store personal form entries on a private server. Details entered in the enquiry form are formatted locally in your browser to start a WhatsApp conversation initiated by you.</p>",
        termsTitle: "Terms & Conditions (Editable Draft)",
        termsBody: "<p><strong>Draft Notice:</strong> This is an editable draft placeholder. Customize with your store's actual order, cancellation, and pickup policies.</p><p>Product availability, seasonal sweets, and final prices are confirmed directly via WhatsApp, phone call, or in-store consultation.</p>"
      }
    }
  }
};
