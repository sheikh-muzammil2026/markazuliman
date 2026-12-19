/**
 * ==============================================================================
 * CENTRALIZED INSTITUTIONAL CONFIGURATION & WHITE-LABEL BRANDING
 * ==============================================================================
 * Developed by: MTM Tech BD (https://mtmtechbd.com)
 *
 * SINGLE SOURCE OF TRUTH — HOW TO REBRAND FOR A NEW MADRASAH IN 2 MINUTES:
 * 1. Update ONLY this file (`src/config/siteConfig.js`) with the new institution's
 *    identity, contacts, address, SEO, logo/signatures, campus GPS, and copy.
 * 2. Update ONLY `src/app/globals.css` with the new institution's palette tokens
 *    and `.woff2` font declarations.
 *
 * Zero page or component files need to be modified when cloning for a new client.
 * ==============================================================================
 */

export const siteConfig = {
  dbName: process.env.MONGODB_DB_NAME || "markazulimandhaka",

  // ---------------------------------------------------------------------------
  // 1. INSTITUTION IDENTITY (Multilingual: Bengali, English, Arabic)
  // ---------------------------------------------------------------------------
  name: {
    bn: "মারকাযুল ঈমান ঢাকা",
    en: "Markazul Iman Dhaka",
    ar: "مركز الإيمان دكا",
    short: "(MID)",
    shortBn: "(মারকাযুল ঈমান)",
    initials: "MID",
    fullBn: "মারকাযুল ঈমান ঢাকা — একটি বহুমুখী দ্বীনি শিক্ষা কেন্দ্র",
    fullEn: "Markazul Iman Dhaka — A Multipurpose Islamic Education Center",
    fullAr: "مركز الإيمان دكا - مركز تعليمي ديني متعدد التخصصات",
    headerBn: "মারকাযুল ঈমান ঢাকা",
    headerEn: "Markazul Iman Dhaka",
    upperEn: "MARKAZUL IMAN DHAKA",
  },

  slogan: {
    bn: "একটি বহুমুখী দ্বীনি শিক্ষা কেন্দ্র",
    en: "One Institute Provides Path of the Here and Hereafter",
    ar: "مؤسسة واحدة تجمع بين خير الدنيا والآخرة",
    taglineBn: "ইসলামী জ্ঞানের আলোয় আলোকিত হোক প্রতিটি জীবন",
    taglineEn: "Illuminating Every Life with the Light of Islamic Knowledge",
    taglineAr: "لتنير كل حياة بنور العلم الإسلامي",
  },

  description: {
    bn: "মারকাযুল ঈমান ঢাকা একটি বহুমুখী দ্বীনি শিক্ষা প্রতিষ্ঠান, যা ইসলামী শিক্ষা, সংস্কৃতি ও মূল্যবোধ প্রতিষ্ঠায় কাজ করে। আধুনিক সিলেবাসের পাশাপাশি কুরআন, হাদিস ও ফিকহ শিক্ষার সমন্বয়ে শিশু থেকে পঞ্চম শ্রেণি (কিতাব ও কিন্ডারগার্টেন), প্রি-হিফজ, হিফজ এবং আফটার স্কুল মাকতাব পরিচালিত হয়।",
    en: "Markazul Iman Dhaka is a multipurpose Islamic education center dedicated to Islamic education, culture, and values—offering residential, non-residential, and day-care programs from Play to Class 5 (Kitab & Kindergarten), Pre-Hifz, Hifz, and After-School Maktab with separate boys' and girls' branches.",
    ar: "مركز الإيمان دكا مؤسسة تعليمية دينية متعددة التخصصات تعنى بالتربية الإسلامية والقيم والأخلاق، وتقدم أقسام السكن الداخلي والخارجي والرعاية النهارية.",
    shortBn:
      "পশ্চিম নাখালপাড়া, তেজগাঁও, ঢাকায় অবস্থিত আবাসিক, অনাবাসিক ও ডে-কেয়ার সুবিধাসম্পন্ন কিন্ডারগার্টেন, হিফজ ও বহুমুখী দ্বীনি শিক্ষা কেন্দ্র।",
    shortEn:
      "A multipurpose Islamic education center in West Nakhalpara, Tejgaon, Dhaka offering Kindergarten, Kitab, Pre-Hifz, Hifz, and After-School Maktab programs.",
  },

  establishedYear: {
    bn: "—", // TODO: Provide established year
    en: "",
    displayBn: "",
    displayEn: "",
  },

  eiin: "", // TODO: Provide EIIN if available
  registrationNo: {
    bn: "", // TODO: Provide registration number if available
    en: "",
  },

  academicSession: {
    currentBn: "২০২৬",
    currentEn: "2026",
    currentAr: "٢٠٢٦",
    upcomingBn: "২০২৭",
    upcomingEn: "2027",
    upcomingAr: "٢٠٢٧",
  },

  idPrefixes: {
    staff: "ID NO-MID ST-",
    teacher: "MID-T-",
    certificateRefExample: "MID/2026/COM-001",
  },

  // ---------------------------------------------------------------------------
  // 2. SEO, AUTH & STORAGE CONFIGURATION
  // ---------------------------------------------------------------------------
  auth: {
    trustedOrigins: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "https://markazuliman-ol8d.vercel.app",
      "https://markazulimandhaka.com",
      "https://www.markazulimandhaka.com",
      "https://markazulimandhaka.vercel.app",
    ],
  },

  storageKeys: {
    authSyncChannel: "madrasah-auth-sync",
    authSyncTimestampKey: "madrasah-auth-sync-timestamp",
    chunkReloadKey: "madrasah_chunk_reload_ts",
    globalChunkReloadKey: "madrasah_global_chunk_reload_ts",
    lifecycleReloadKey: "madrasah_lifecycle_reload_ts",
    actionSkewReloadKey: "madrasah_action_skew_reload_ts",
  },

  seo: {
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL || "https://markazulimandhaka.com", // TODO: Confirm domain
    defaultTitle: "Markazul Iman Dhaka | মারকাযুল ঈমান ঢাকা",
    titleTemplate: "%s | Markazul Iman Dhaka",
    ogImage: "/bannerWithLogo.jpeg",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: "Markazul Iman Dhaka Banner",
    locale: "bn_BD",
    keywords: [
      "markazulimandhaka",
      "Markazul Iman Dhaka",
      "মারকাযুল ঈমান ঢাকা",
      "নাখালপাড়া মাদ্রাসা",
      "তেজগাঁও হিফজ মাদ্রাসা",
      "কিন্ডারগার্টেন ও হিফজ মাদ্রাসা ঢাকা",
      "After School Maktab Dhaka",
      "Hifz Madrasah Tejgaon Dhaka",
      "Islamic School Nakhalpara",
      "আফটার স্কুল মাকতাব ঢাকা",
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. BRANDING, MEDIA & FONT ASSETS
  // ---------------------------------------------------------------------------
  assets: {
    logo: "/logo.jpeg", // Replace with Markazul Iman logo file
    favicon: "/favicon.ico",
    favicon16: "/favicon-16x16.png",
    favicon32: "/favicon-32x32.png",
    appleTouchIcon: "/apple-touch-icon.png",
    manifest: "/site.webmanifest",
    banner: "/banner.png",
    bannerJpeg: "/banner.jpeg",
    bannerRoutine: "/banner_routine.png",
    bannerWithLogo: "/bannerWithLogo.jpeg",
    principalSignature: "/principal-signature.png",
    certificateSignature: "/principal-signature-certificate.jpeg",
    controllerSignature: "/controller-signature.png",
    controllerSignatureAlt: "/controller-signature-alt.png",
    sealImage: "/logo.jpeg",
    defaultAvatar: "/default-avatar.png",
    loginBackground: "/loginBackground.png",
    registerBackground: "/bg-register.png",
    fonts: {
      bornomalaRegular: "/fonts/Bornomala-Regular.woff2",
      bornomalaBold: "/fonts/Bornomala-Bold.woff2",
      ubuntuSans: "/fonts/UbuntuSans.woff2",
    },
  },

  heroSlides: [
    {
      image: "/slide-1.jpeg",
      titleBn: "একটি বহুমুখী দ্বীনি শিক্ষা কেন্দ্র",
      titleAr: "مركز تعليمي ديني متعدد التخصصات",
      titleEn: "One Institute Provides Path of the Here and Hereafter",
      subtitleBn: "ইসলামী জ্ঞানের আলোয় আলোকিত হোক প্রতিটি জীবন",
      subtitleAr: "لتنير كل حياة بنور العلم الإسلامي",
      subtitleEn: "Illuminating Every Life with the Light of Islamic Knowledge",
    },
    {
      image: "/slide-2.jpeg",
      titleBn: "আবাসিক, অনাবাসিক ও ডে-কেয়ার",
      titleAr: "سكن داخلي وخارجي ورعاية نهارية",
      titleEn: "Residential, Non-Residential & Day-Care Facilities",
      subtitleBn: "পৃথক বালক ও বালিকা শাখায় সুশৃঙ্খল পাঠদান",
      subtitleAr: "فروع منفصلة للبنين والبنات",
      subtitleEn: "Dedicated Separate Branches for Boys and Girls",
    },
    {
      image: "/slide-3.jpeg",
      titleBn: "পঞ্চম শ্রেণির মধ্যে হিফজ সম্পন্ন করার প্রয়াস",
      titleAr: "تكامل بين التعليم الأكاديمي وتحفيظ القرآن الكريم",
      titleEn: "Integrated Kitab, Pre-Hifz & Hifzul Quran Programs",
      subtitleBn: "দ্বিতীয় শ্রেণির মধ্যে পূর্ণ কুরআন খতম ও পঞ্চম শ্রেণির মধ্যে হাফেজ",
      subtitleAr: "من التمهيدي حتى الصف الخامس مع برامج التحفيظ والمكتب",
      subtitleEn: "Play to Class 5 (Kitab), Pre-Hifz, Hifz & After-School Maktab",
    },
    {
      image: "/slide-4.jpeg",
      titleBn: "পৃথক বালক ও বালিকা শাখা",
      titleAr: "فروع منفصلة للبنين والبنات",
      titleEn: "Separate Branches for Boys & Girls",
      subtitleBn: "নিরাপদ, শিক্ষাবান্ধব, উন্মুক্ত ও পরিচ্ছন্ন পরিবেশে পৃথক বালক ও বালিকা শাখা।",
      subtitleAr: "فروع منفصلة للبنين والبنات في بيئة آمنة ونظيفة ومشجعة على التعليم",
      subtitleEn: "Separate boys' and girls' branches in a safe, clean, and learning-friendly environment.",
    },
  ],

  // ---------------------------------------------------------------------------
  // 4. CONTACT & LOCATION INFO
  // ---------------------------------------------------------------------------
  contacts: {
    phone: ["01611-375282", "01644-968911", "01842-702022"],
    phoneBn: ["০১৬১১-৩৭৫২৮২", "০১৬৪৪-৯৬৮৯১১", "০১৮৪২-৭০২০২২"],
    primaryPhone: "01644-968911",
    primaryPhoneIntl: "+880 1644-968911",
    primaryPhoneBn: "০১৬৪৪-৯৬৮৯১১",
    officePhone: "01611-375282",
    officePhoneBn: "০১৬১১-৩৭৫২৮২",
    directorPhone: "01842-702022",
    directorPhoneBn: "০১৮৪২-৭০২০২২",
    whatsapp: "01644-968911",
    whatsappRaw: "8801644968911",
    whatsappBn: "০১৬৪৪-৯৬৮৯১১",
    email: "", // TODO: Provide official email
    website: "https://markazulimandhaka.com", // TODO: Confirm domain
    domain: "markazulimandhaka.com",
    portalEmailDomain:
      process.env.NEXT_PUBLIC_PORTAL_EMAIL_DOMAIN ||
      "portal.markazulimandhaka.local",
  },

  address: {
    bn: "বাড়ি# ৪৮৪, রোড# ১২, পশ্চিম নাখালপাড়া, তেজগাঁও, ঢাকা-১২১৫।",
    prospectusBn: "বাড়ি# ৪৮৪, রোড# ১২, পশ্চিম নাখালপাড়া, তেজগাঁও, ঢাকা।",
    maktabBranchBn:
      "২৭১/ সি (৯নং ও ১০নং গলির সামনে), পশ্চিম নাখালপাড়া, তেজগাঁও, ঢাকা।",
    en: "House #484, Lane #12, West Nakhalpara, Tejgaon, Dhaka-1215.",
    ar: "منزل ٤٨٤، طريق ١٢، ناخالبارا الغربية، تيجغاون، دكا-١٢١٥.",
    shortBn: "পশ্চিম নাখালপাড়া, তেজগাঁও, ঢাকা",
    shortEn: "West Nakhalpara, Tejgaon, Dhaka",
    shortAr: "تيجغاون، دكا",
    campusAddressBn: "পশ্চিম নাখালপাড়া, তেজগাঁও, ঢাকা-১২১৫",
    district: "ঢাকা",
    districtEn: "Dhaka",
    division: "ঢাকা",
    divisionEn: "Dhaka",
    country: "বাংলাদেশ",
    countryEn: "Bangladesh",
  },

  campus: {
    latitude: 23.7662, // TODO: Verify exact GPS lat
    longitude: 90.3982, // TODO: Verify exact GPS lng
    radiusMeters: 200,
    maxAllowedAccuracyMeters: 500,
    accuracyToleranceMeters: 50,
    nameBn: "মারকাযুল ঈমান ঢাকা ক্যাম্পাস",
    nameEn: "Markazul Iman Dhaka Campus",
    timezone: "Asia/Dhaka",
  },

  officeHours: {
    bn: "শনিবার - বৃহস্পতিবার: সকাল ৮:০০ - বিকাল ৫:০০ (শুক্রবার বন্ধ)", // TODO: Confirm exact hours
    en: "Saturday - Thursday: 8:00 AM - 5:00 PM (Friday Closed)",
    ar: "السبت - الخميس: ٨:٠٠ ص - ٥:٠٠ م (الجمعة عطلة)",
  },

  googleMapEmbedUrl: "", // TODO: Paste exact Google Maps embed iframe src URL

  // ---------------------------------------------------------------------------
  // 5. SOCIAL MEDIA & DEVELOPER CREDIT
  // ---------------------------------------------------------------------------
  socials: {
    facebook: "https://www.facebook.com/markazulimandhaka",
    facebookHandle: "markazulimandhaka",
    facebookLabel: "Markazul Iman Dhaka",
    youtube: "", // TODO: Provide YouTube URL if available
    youtubeHandle: "",
    youtubeLabel: "Markazul Iman Dhaka",
    whatsapp: "https://wa.me/8801644968911",
  },

  // ---------------------------------------------------------------------------
  // 5B. OFFICIAL GOVERNING BODY & ZAKAT / SADAQAH DONATION DETAILS
  // ---------------------------------------------------------------------------
  governingBody: [
    {
      id: "director",
      roleBn: "পরিচালক",
      roleEn: "Director",
      nameBn: "হাফেজ মুফতি তালহা মাহবুব",
      credentialBn: "",
      tier: "top",
    },
    // TODO: Add President, Secretary, Treasurer, Principal/Vice-Principal if applicable
  ],

  donation: {
    accountName: "Markazul Iman Dhaka",
    accountNumber: "", // TODO: Provide bank account number
    bankName: "", // TODO: Provide bank name
    branchName: "", // TODO: Provide branch name
    bankFull: "",
    mobileBankingLabel: "", // TODO: e.g., bKash Merchant / Nagad Personal
    mobileBankingShortLabel: "bKash / Nagad",
    mobileBankingNumber: "",
    mobileBankingNumberBn: "",
  },

  // ---------------------------------------------------------------------------
  // 5C. INTERNAL FINANCE & BANK FUND ACCOUNTS (Admin Accounting Module)
  // ---------------------------------------------------------------------------
  finance: {
    openingDate: "2026-10-01",
    openingMonth: "2026-10",
    defaultAccountNumber: "", // TODO: Provide default bank account number
    reportYearsBn: ["২০২৫", "২০২৬", "২০২৭", "২০২৮"],
    funds: [
      {
        fundKey: "general_fund",
        accountNumber: "", // TODO: Provide account number
        name: "Markazul Iman Dhaka",
        nameBn: "জেনারেল ব্যাংক হিসাব",
        openingBalance: 0,
        isDefault: true,
        headKeywords: ["জেনারেল"],
      },
      // TODO: Add Future, Donation, Zakat, or Yeatim fund accounts if applicable
    ],
  },

  developer: {
    name: "MTM Tech BD",
    shortName: "MTM Tech",
    url: "https://mtmtechbd.com",
    creditText: {
      bn: "কারিগরি সহযোগিতায়",
      en: "Developed by",
      ar: "تطوير بواسطة",
    },
  },

  // ---------------------------------------------------------------------------
  // 6. ADMISSION CONFIGURATION & NOTICES
  // ---------------------------------------------------------------------------
  admissionConfig: {
    isOpen: true,
    academicYearBn: "২০২৭",
    academicYearEn: "2027",
    formRoute: "/admission/form",
    badgeText: {
      bn: "ভর্তি চলছে",
      en: "Admission Going On",
      ar: "باب القبول والتسجيل مفتوح",
    },
    urgentNoticeBn:
      "মারকাযুল ঈমান ঢাকায় শিশু থেকে পঞ্চম শ্রেণি (কিতাব ও কিন্ডারগার্টেন), প্রি-হিফজ, হিফজ এবং ব্যাচভিত্তিক আফটার স্কুল মাকতাবে ভর্তি চলছে! পৃথক বালক ও বালিকা শাখা।",
    urgentNoticeEn:
      "Admissions are now open at Markazul Iman Dhaka for Play to Class 5 (Kitab & Kindergarten), Pre-Hifz, Hifz, and batch-based After-School Maktab! Separate boys' and girls' branches.",
    urgentNoticeAr:
      "القبول مفتوح في مركز الإيمان دكا لقسم الكتاب والتحفيظ والمكتب بعد المدرسة.",
  },

  // ---------------------------------------------------------------------------
  // 7. ACADEMICS, PRINT, ID CARD & ASSISTANT DEFAULTS
  // ---------------------------------------------------------------------------
  academics: {
    strictClassOrder: [
      "প্লে",
      "নার্সারি",
      "প্রথম",
      "দ্বিতীয়",
      "তৃতীয়",
      "চতুর্থ",
      "পঞ্চম",
      "কায়দা/আমপারা",
      "নাজেরা",
      "প্রি-হিফজ",
      "হিফজ",
      "হিফজ রিভিশন",
    ],
    defaultExamLabelBn: "২য় সাময়িক পরীক্ষা",
    afterSchoolMaktabBatches: [
      { id: 1, labelBn: "১ম ব্যাচ", timeBn: "সকাল ৮টা থেকে ৯টা", timeEn: "8:00 AM - 9:00 AM" },
      { id: 2, labelBn: "২য় ব্যাচ", timeBn: "সকাল ৯টা থেকে ১০টা", timeEn: "9:00 AM - 10:00 AM" },
      { id: 3, labelBn: "৩য় ব্যাচ", timeBn: "দুপুর ২টা থেকে ৩টা", timeEn: "2:00 PM - 3:00 PM" },
      { id: 4, labelBn: "৪র্থ ব্যাচ", timeBn: "দুপুর ৩টা থেকে ৪টা", timeEn: "3:00 PM - 4:00 PM" },
      { id: 5, labelBn: "৫ম ব্যাচ", timeBn: "বিকেল ৪টা থেকে ৫টা", timeEn: "4:00 PM - 5:00 PM" },
    ],
  },

  roles: {
    principal: "পরিচালক",
    principalEn: "Director",
    controller: "পরীক্ষা নিয়ন্ত্রক",
    controllerEn: "Controller of Examinations",
    preparer: "প্রস্তুতকারী / অফিস সহকারী",
    guardian: "অভিভাবকের স্বাক্ষর",
    accountant: "হিসাবরক্ষক",
  },

  idCard: {
    orgCode: "MID",
    lostReturnNoteEn:
      "If found, please return this card to the Madrasah Office or contact the official number listed below.",
    lostReturnNoteBn:
      "কার্ডটি হারানো অবস্থায় পাওয়া গেলে অনুগ্রহ করে মাদরাসা অফিসে জমা দিন অথবা নিচের নম্বরে যোগাযোগ করুন।",
    whatsappDefaultMessage:
      "আসসালামু আলাইকুম, আমি মারকাযুল ঈমান ঢাকা সম্পর্কে জানতে চাই।",
  },

  assistant: {
    chatbotWelcomeBn:
      "আস-সালামু আলাইকুম! আমি মারকাযুল ঈমান ঢাকার এআই সহকারী। ভর্তি, কিতাব ও হিফজ বিভাগ, আফটার স্কুল মাকতাব বা আবাসন সম্পর্কে যেকোনো প্রশ্ন করুন।",
    fatwaHeaderBadgeBn: "শরয়ী ফতোয়া অনুসন্ধান ও রেফারেন্স সেবা",
  },

  // ---------------------------------------------------------------------------
  // 7B. HOME PAGE CONTENT (Highlights, Department Wings, CTA Banner)
  // ---------------------------------------------------------------------------
  home: {
    departmentsSummaryBn:
      "কুরআন, হাদিস, ফিকহ ও আধুনিক শিক্ষার সমন্বয়ে পরিচালিত আবাসিক, অনাবাসিক ও ডে-কেয়ার সুবিধাসম্পন্ন ৬টি সুসংগঠিত বিভাগ।",
    departmentGroups: {
      hifz: {
        titleBn: "কুরআন ও হিফজ বিভাগসমূহ",
        subtitleEn: "Pre-Hifz, Hifzul Quran, Revision & After-School Hifz",
      },
      academic: {
        titleBn: "কিতাব, আফটার স্কুল মাকতাব ও বিশেষ কোর্স",
        subtitleEn:
          "Play–Class 5 (Kitab & Kindergarten), After-School Maktab & Seasonal Courses",
      },
    },
    highlights: [
      {
        iconName: "GraduationCap",
        tag: "সমন্বিত সিলেবাস",
        title: "ইসলামী ও জেনারেল শিক্ষার সমন্বয়",
        description:
          "ইসলামী ও জেনারেল উভয় শিক্ষায়ই সমন্বিত আধুনিক সিলেবাসে পাঠদান।",
      },
      {
        iconName: "Languages",
        tag: "ভাষা দক্ষতা",
        title: "Arabic ও English Spoken আবশ্যক",
        description:
          "Arabic ও English Spoken আবশ্যক এবং তিন ভাষার হাতের লেখার আলাদা ক্লাসের ব্যবস্থা।",
      },
      {
        iconName: "BookMarked",
        tag: "হিফজ লক্ষ্য",
        title: "৫ম শ্রেণির মধ্যে হিফজ সম্পন্ন করার প্রয়াস",
        description:
          "দ্বিতীয় শ্রেণির মধ্যে পূর্ণ কুরআন মাজীদ খতম এবং পঞ্চম শ্রেণির মধ্যে হিফজ শেষ করার লক্ষ্য।",
      },
      {
        iconName: "ShieldCheck",
        tag: "পৃথক শাখা",
        title: "পৃথক বালক ও বালিকা শাখা",
        description:
          "নিরাপদ, শিক্ষাবান্ধব, উন্মুক্ত ও পরিচ্ছন্ন পরিবেশে পৃথক বালক ও বালিকা শাখা।",
      },
      {
        iconName: "HeartHandshake",
        tag: "আদব ও আখলাক",
        title: "ভালোবাসা ও যত্নে আনন্দময় পাঠদান",
        description:
          "কঠোরতা নয়—ভালোবাসা, যত্ন ও আনন্দময় পরিবেশে আদব, আখলাক ও শিষ্টাচারের আমলী শিক্ষাদান।",
      },
      {
        iconName: "PenTool",
        tag: "নিয়মিত মূল্যায়ন",
        title: "C.W., H.W. ও সেমিস্টার ভিত্তিক শীট",
        description:
          "ডায়েরি লিখন সহ সেমিস্টার ভিত্তিক শীট, সিলেবাস ও সাজেশন প্রদান।",
      },
    ],
    cta: {
      badgeBn: "ভর্তি চলছে • আবাসিক, অনাবাসিক ও ডে-কেয়ার",
      titleBn:
        "দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে আপনার সন্তানের উজ্জ্বল ভবিষ্যৎ গড়ুন",
      descriptionBn:
        "শিশু থেকে ৫ম শ্রেণি (কিতাব ও কিন্ডারগার্টেন), প্রি-হিফজ, হিফজ ও ব্যাচভিত্তিক আফটার স্কুল মাকতাবে ভর্তি সংক্রান্ত বিস্তারিত তথ্য ও অনলাইন আবেদন।",
    },
  },

  // ---------------------------------------------------------------------------
  // 7C. HOSTEL / RESIDENTIAL PAGE CONFIGURATION
  // ---------------------------------------------------------------------------
  hostel: {
    visitingHoursBn: "সাক্ষাতের সময়: নির্ধারিত সময় অনুযায়ী", // TODO: Update exact visiting hours
    mealFeeBannerBn: "আবাসিক খাবার বাবদ: অফিস থেকে জেনে নিন", // TODO: Update exact monthly meal fee
    highlights: [
      {
        iconName: "ShieldCheck",
        titleBn: "নিরাপদ ও পরিচ্ছন্ন পরিবেশ",
        badgeBn: "পৃথক শাখা",
        descriptionBn:
          "নিরাপদ, শিক্ষাবান্ধব, উন্মুক্ত ও পরিচ্ছন্ন পরিবেশে পৃথক বালক ও বালিকা শাখায় আবাসন ব্যবস্থা।",
      },
      {
        iconName: "MapPin",
        titleBn: "সহজ যোগাযোগ ও অবস্থান",
        badgeBn: "পশ্চিম নাখালপাড়া, ঢাকা",
        descriptionBn:
          "তেজগাঁও পশ্চিম নাখালপাড়ায় অবস্থিত নিরিবিলি ও স্বাস্থ্যকর ক্যাম্পাস।",
      },
      {
        iconName: "HeartHandshake",
        titleBn: "নিবিড় তত্ত্বাবধান ও আদব শিক্ষা",
        badgeBn: "আবাসিক কেয়ার",
        descriptionBn:
          "ভালোবাসা, যত্ন ও আনন্দময় পরিবেশে আদব, আখলাক ও শিষ্টাচারের আমলী শিক্ষাদান।",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 8. PDF THEME BRIDGE (For @react-pdf/renderer documents which cannot read CSS vars)
  // Keep in sync with `src/app/globals.css` `:root` palette when rebranding.
  // ---------------------------------------------------------------------------
  pdfTheme: {
    primary: "#0D47A1",
    primaryDark: "#0A3880",
    accent: "#2196F3",
    accentHover: "#1976D2",
    borderSoft: "#90CAF9",
    surfaceTint: "#E3F2FD",
    surfaceSubtle: "#F8FAFC",
    textBody: "#1E293B",
    textMuted: "#475569",
    white: "#FFFFFF",
    black: "#000000",
    goldAccent: "#C5A059",
    danger: "#DC2626",
    success: "#047857",
    fonts: {
      bnRegular: "/fonts/Bornomala-Regular.woff2",
      bnBold: "/fonts/Bornomala-Bold.woff2",
      enRegular: "/fonts/UbuntuSans.woff2",
    },
  },

  // ---------------------------------------------------------------------------
  // 9. MARKSHEET COLOR THEMES (Mirrors `src/app/globals.css` CSS variables)
  // ---------------------------------------------------------------------------
  marksheetThemes: {
    semester: {
      borderOuter: "#C5A059",
      borderInner: "#C5A059",
      surface: "#FDFBF7",
      badgeBg: "#082C66",
      badgeText: "#FFFDF7",
      accentText: "#082C66",
    },
    ct: {
      borderOuter: "#0D47A1",
      borderInner: "#2196F3",
      borderSoft: "#90CAF9",
      surface: "#E3F2FD",
      surfaceSubtle: "#F5FAFF",
      badgeBg: "#0D47A1",
      badgeText: "#FFFFFF",
      accentText: "#0D47A1",
    },
    modelTest: {
      primary: "#6D1B3B",
      dark: "#4A1027",
      accent: "#AD3B63",
      borderSoft: "#E2B8C7",
      surface: "#FCF2F5",
      surfaceSubtle: "#FDF8FA",
      badgeText: "#FEF3C7",
    },
  },
};

// -----------------------------------------------------------------------------
// 10. OFFICIAL PROSPECTUS DATA (Single Source of Truth derived from siteConfig)
// -----------------------------------------------------------------------------
siteConfig.prospectus = {
  hero: {
    bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    nameBn: siteConfig.name.headerBn,
    nameEn: siteConfig.name.headerEn,
    motto: "One Institute Provides path of the here and hereafter",
    ethos: "ইসলামী জ্ঞানের আলোয় আলোকিত হোক প্রতিটি জীবন।",
    verse: {
      labelBn: "পবিত্র কুরআনের বাণী",
      labelEn: "Foundational Verse",
      text: "“পড়ো তোমার রবের নামে, যিনি সৃষ্টি করেছেন”",
      reference: "সূরা আল আলাক্ব, আয়াত-০১।",
    },
    hadith: {
      labelBn: "হাদিসে নববী (সা.)",
      labelEn: "Prophetic Hadith",
      text: "“মানুষ যখন মারা যায় তখন তিনটি পথ ব্যতীত তার আমলের সকল পথ বন্ধ হয়ে যায়। সাদকায়ে জারিয়া, এমন ইলম যার মাধ্যমে উপকৃত হওয়া যায় অথবা নেক সন্তান যে তার জন্য দোয়া করে।”",
      reference: "সহীহ মুসলিম-৪০৭৭ (ইফা)।",
    },
    quickNav: [
      { id: "vision", labelBn: "কিছু কথা ও অভিভাবকদের প্রতি" },
      { id: "departments", labelBn: "বিভাগসমূহ" },
      { id: "features", labelBn: "কেন সেরা নির্বাচন" },
      { id: "committee", labelBn: "পরিচালনা" },
      { id: "fees", labelBn: "বয়সসীমা ও ফি" },
      { id: "policies", labelBn: "ভর্তি ও নিয়মাবলী" },
      { id: "donation", labelBn: "যাকাত ও যোগাযোগ" },
    ],
  },

  principalMessage: {
    badge: {
      bn: "পরিচালকের বাণী",
      en: "Director's Message",
      ar: "كلمة المدير",
    },
    heading: {
      bn: "কিছু কথা",
      en: "A Few Words",
      ar: "كلمة ترحيبية",
    },
    principal: {
      name: {
        bn: "হাফেজ মুফতি তালহা মাহবুব",
        en: "Hafez Mufti Talha Mahbub",
        ar: "الحافظ المفتي طلحة محبوب",
      },
      designation: {
        bn: "পরিচালক",
        en: "Director",
        ar: "مدير المركز",
      },
      photo: "",
      signature: siteConfig.assets.principalSignature,
    },
    greeting: "আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ।",
    body: "প্রিয় মুসলিম ভাই ও বোন! মারকাযুল ঈমান ঢাকা একটি বহুমুখী দ্বীনি শিক্ষা প্রতিষ্ঠান, যা ইসলামী শিক্ষা, সংস্কৃতি ও মূল্যবোধ প্রতিষ্ঠায় কাজ করে। আমাদের লক্ষ্য হলো, ইসলামের মৌলিক শিক্ষা ও চেতনা জনগণের মাঝে ছড়িয়ে দেওয়া, যাতে তারা ইসলামী শরিয়াহ ও সুন্নাহ অনুযায়ী জীবন যাপন করতে পারে। বর্তমান বিশ্বায়নের যুগে উচ্চমানের শিক্ষা, তথ্য প্রযুক্তি, ভাষা-জ্ঞান, নেতৃত্বগুণ ও মানবিক গুণাবলির প্রয়োজন। তাই কুরআন, হাদিস, ফিকহসহ আধুনিক শিক্ষার সমন্বয় করা হয়েছে আমাদের সিলেবাসে। আমরা শিক্ষার পাশাপাশি নৈতিক ও মানবিক গুণাবলির উন্নয়নেও গুরুত্ব দিই এবং সেমিনার, কর্মশালা, ইসলাহি মজলিসের মাধ্যমে ইসলামী শিক্ষার আলো সমাজে পৌঁছানোর চেষ্টা করি। আমাদের দর্শন হলো— “ইসলামী জ্ঞানের আলোয় আলোকিত হোক প্রতিটি জীবন,” এবং বিশ্বাস করি, ইসলামী শিক্ষা শুধু ব্যক্তিগত নয়, বরং একটি শান্তিপূর্ণ সমাজ প্রতিষ্ঠায় অপরিহার্য।",
  },

  guardianAndVision: {
    sectionTitleBn: "অভিভাবকদের প্রতি",
    sectionSubtitleEn: "Message for Guardians & Institutional Vision",
    guardianMessage: {
      badgeBn: "প্রিয় মুসলিম মা ও বাবা",
      badgeEn: "Dear Muslim Parents",
      greeting: "আসসালামু আলাইকুম।",
      body: "আপনার সন্তান আপনার শ্রেষ্ঠ সম্পদ ও শ্রেষ্ঠ নেয়ামত। কন্যা সন্তান তো নেয়ামতের ক্ষেত্রে একধাপ এগিয়ে। এ নেয়ামত সম্পর্কে ময়দানে হাশরে আপনি জিজ্ঞাসিত হবেন। আপনার মেয়েকে ডাক্তার, ইঞ্জিনিয়ার হিসেবে গড়ে তুলতে ইসলামে নিষেধ নেই। ইসলামের দাবি হলো ধর্মের মৌলিক জ্ঞানে শিক্ষিত হওয়া। আমাদের এখানে ৫ম শ্রেণি পর্যন্ত পাঠ গ্রহণের পর আপনি আপনার মেয়েকে ভালো স্কুলে ভর্তি করাতে পারবেন। আর ইসলামিক স্কলার বানাতে চাইলে আমাদের মাদরাসায়ও পড়াতে পারবেন।",
    },
    aimObjective: {
      titleBn: "আফটার স্কুল মাকতাব — কেন এই আয়োজন?",
      titleEn: "Why After-School Maktab?",
      text: "একজন মুসলিম হিসেবে নিজেকে ও সন্তানকে আদর্শ মানুষ হিসেবে গড়ে তুলতে ইসলামী শিক্ষার বিকল্প নেই। এ শিক্ষা থেকেই প্রত্যেক মুসলমান ঈমান-আকিদা, পবিত্রতা, সালাত, বিশুদ্ধ কুরআন তিলাওয়াত, ইবাদাত, লেনদেন, জরুরি মাসায়েল, আল্লাহর আদেশ-নিষেধ ও ইসলামী শিষ্টাচার ইত্যাদি দ্বীনের মৌলিক বিষয় সম্পর্কে জ্ঞান অর্জন লাভ করতে পারে। তাই শিশু-কিশোর, যুবক-বয়স্ক সকলের কাছে এই শিক্ষা পৌঁছে দিতে আমাদের এই আয়োজন।",
    },
    locationFeature: {
      titleBn: "অবস্থানগত বৈশিষ্ট্য",
      titleEn: "Campus Environment & Location",
      text: "ঢাকার তেজগাঁও পশ্চিম নাখালপাড়ায় অবস্থিত নিরাপদ, শিক্ষাবান্ধব, উন্মুক্ত ও পরিচ্ছন্ন পরিবেশে পৃথক বালক ও বালিকা শাখায় পরিচালিত “মারকাযুল ঈমান ঢাকা”।",
      addressLine: siteConfig.address.prospectusBn,
    },
  },

  departments: {
    titleBn: "আমাদের বিভাগসমূহ",
    subtitleEn: "Academic Departments & Specialized Programs",
    programModes: ["আবাসিক", "অনাবাসিক", "ডে-কেয়ার"],
    categories: [
      { id: "all", labelBn: "সকল বিভাগ" },
      { id: "hifz", labelBn: "কুরআন ও হিফজ" },
      { id: "academic", labelBn: "কিতাব বিভাগ" },
      { id: "special", labelBn: "বিশেষ কোর্স" },
    ],
    items: [
      {
        id: "after-school-maktab",
        numberBn: "০১",
        category: "special",
        titleBn: "আফটার স্কুল মাকতাব",
        subLabelBn: "স্কুল শিক্ষার্থীদের জন্য দৈনিক ১ ঘণ্টা (৫টি ব্যাচ)",
        titleEn: "After-School Maktab",
        descriptionBn:
          "হরফ থেকে শুরু করে বিশুদ্ধভাবে কায়দা ও পূর্ণ কুরআন শিক্ষাদান, অর্থসহ ৬টি কালিমা, ৩০টি সূরা, ৪০টি মাসনুন দোয়া, আল্লাহর ৯৯টি নাম, দৈনন্দিন কাজের সুন্নাহ পদ্ধতি, ৪০টি হাদিস ও সীরাতুন নাবী (সা.) পাঠদান এবং ইসলামের ৫ রোকনসহ প্রয়োজনীয় ফিকহ শিক্ষা। সকাল ৮টা থেকে বিকেল ৫টা পর্যন্ত ৫টি আলাদা ব্যাচে পাঠদান।",
        modes: ["অনাবাসিক"],
        iconName: "BookOpen",
      },
      {
        id: "after-school-hifz",
        numberBn: "০২",
        category: "hifz",
        titleBn: "আফটার স্কুল হিফজ",
        subLabelBn: "স্কুলের পাশাপাশি ধারাবাহিক হিফজ",
        titleEn: "After-School Hifz",
        descriptionBn:
          "স্কুলগামী শিক্ষার্থীদের জন্য নিজস্ব পাঠ্যক্রমের পাশাপাশি নির্ধারিত সময়ে বিশুদ্ধভাবে ও ধারাবাহিকভাবে কুরআন হিফজ করার বিশেষ ব্যবস্থা।",
        modes: ["অনাবাসিক"],
        iconName: "BookMarked",
      },
      {
        id: "adult-quran-deen",
        numberBn: "০৩",
        category: "special",
        titleBn: "বড়দের কুরআন ও দ্বীন শিক্ষা কোর্স",
        subLabelBn: "যুবক, বয়স্ক ও কর্মব্যস্তদের জন্য",
        titleEn: "Adult Quran & Deen Course",
        descriptionBn:
          "কর্মব্যস্তদের জন্য রাত্রিকালীন ফরজে আইন মাকতাবসহ যুবক ও বয়স্কদের বিশুদ্ধ কুরআন তিলাওয়াত, ঈমান-আকিদা, পবিত্রতা, সালাত, লেনদেন ও জরুরি মাসায়েল শিক্ষার বিশেষ কোর্স।",
        modes: ["অনাবাসিক"],
        iconName: "Users",
      },
      {
        id: "alem-alema",
        numberBn: "০৪",
        category: "academic",
        titleBn: "আলেম ও আলেমা কোর্স",
        subLabelBn: "ধারাবাহিকভাবে তাকমীল ফিল হাদীস পর্যন্ত",
        titleEn: "Alem & Alema Course",
        descriptionBn:
          "শিশু থেকে ৫ম শ্রেণি পর্যন্ত কিতাব বিভাগের পর ধারাবাহিকভাবে তাকমীল ফিল হাদীস (মাস্টার্স) পর্যন্ত পাঠদানের লক্ষ্য নিয়ে পরিচালিত।",
        modes: ["আবাসিক", "অনাবাসিক", "ডে-কেয়ার"],
        iconName: "GraduationCap",
      },
      {
        id: "short-term-course",
        numberBn: "০৫",
        category: "special",
        titleBn: "স্বল্পকালীন ও মৌসুমি দ্বীন শিক্ষা কোর্স",
        subLabelBn: "ভ্যাকেশন কোর্স, রমযান কোর্স ও মাস্তুরাত মাকতাব",
        titleEn: "Short-Term & Seasonal Courses",
        descriptionBn:
          "এসএসসি ও এইচএসসি পরীক্ষা পরবর্তী ভ্যাকেশন কোর্স, মাহে রমযান উপলক্ষে মাসব্যাপী কুরআন ও নামায শিক্ষা কোর্স এবং প্রশিক্ষণপ্রাপ্ত মুয়াল্লিমার তত্ত্বাবধানে মহিলাদের মাস্তুরাত মাকতাব।",
        modes: ["অনাবাসিক"],
        iconName: "Sparkles",
      },
      {
        id: "pre-hifz-hifz",
        numberBn: "০৬",
        category: "hifz",
        titleBn: "প্রি-হিফজ, হিফজ ও হিফজ রিভিশন",
        subLabelBn: "পঞ্চম শ্রেণির মধ্যে হিফজ শেষ করার লক্ষ্য",
        titleEn: "Pre-Hifz, Hifz & Revision",
        descriptionBn:
          "দ্বিতীয় শ্রেণির মধ্যে পূর্ণ কুরআন মাজীদ খতম এবং পঞ্চম শ্রেণির মধ্যে হাফেজে কুরআন হওয়ার লক্ষ্য নিয়ে নিবিড় তত্ত্বাবধানে প্রি-হিফজ, হিফজ ও হিফজ রিভিশন।",
        modes: ["আবাসিক", "অনাবাসিক", "ডে-কেয়ার"],
        iconName: "School",
      },
    ],
  },

  features: {
    titleBn: "আপনার সন্তানের উন্নতির জন্য কেন মারকাযুল ঈমান হবে সেরা নির্বাচন",
    subtitleEn: "Why Markazul Iman Dhaka Is the Best Choice",
    academicGroup: {
      titleBn: "একাডেমিক ও পাঠদান বৈশিষ্ট্য",
      subtitleEn: "Academic & Teaching Features",
      items: [
        {
          iconName: "GraduationCap",
          text: "ইসলামী ও জেনারেল উভয় শিক্ষায়ই সমন্বিত আধুনিক সিলেবাসে পাঠদান।",
        },
        {
          iconName: "Languages",
          text: "Arabic ও English Spoken আবশ্যক এবং তিন ভাষার হাতের লেখার আলাদা ক্লাসের ব্যবস্থা।",
        },
        {
          iconName: "BookMarked",
          text: "দ্বিতীয় শ্রেণির মধ্যে পূর্ণ কুরআন মাজীদ খতম এবং পঞ্চম শ্রেণির মধ্যে হিফজ শেষ করার লক্ষ্য।",
        },
        {
          iconName: "PenTool",
          text: "C.W. ও H.W. প্রদান, ডায়েরি লিখন সহ সেমিস্টার ভিত্তিক শীট, সিলেবাস ও সাজেশন প্রদান।",
        },
        {
          iconName: "Mic",
          text: "শিক্ষার্থীর মেধা বিকাশে ও সামাজিক মূল্যবোধ তৈরির লক্ষ্যে সাংস্কৃতিক কর্মশালার আয়োজন।",
        },
        {
          iconName: "HeartHandshake",
          text: "কঠোরতা নয়—ভালোবাসা, যত্ন ও আনন্দময় পরিবেশে আদব, আখলাক ও শিষ্টাচারের আমলী শিক্ষাদান।",
        },
        {
          iconName: "ShieldCheck",
          text: "নিরাপদ, শিক্ষাবান্ধব, উন্মুক্ত ও পরিচ্ছন্ন পরিবেশে পৃথক বালক ও বালিকা শাখা।",
        },
      ],
    },
    campusGroup: {
      titleBn: "আফটার স্কুল মাকতাব কোর্সসমূহ",
      subtitleEn: "After-School Maktab Curriculum Highlights",
      items: [
        {
          iconName: "BookOpen",
          text: "হরফ থেকে শুরু করে বিশুদ্ধভাবে কায়দা ও পূর্ণ কুরআন শিক্ষাদান।",
        },
        {
          iconName: "Award",
          text: "অর্থসহ ৬টি কালিমা, ৩০টি সূরা, ৪০টি মাসনুন দোয়া ও আল্লাহর ৯৯টি নাম (আল-আসমাউল হুসনা)।",
        },
        {
          iconName: "Globe",
          text: "দৈনন্দিন কাজের সুন্নাহ পদ্ধতি ও অর্থসহ ৪০টি হাদিস ও সীরাতুন নাবী (সা.) পাঠদান।",
        },
        {
          iconName: "Library",
          text: "ইসলামের ৫ রোকন: ঈমান, সালাত, সাওম, যাকাত ও হজের বিধানসহ প্রয়োজনীয় ফিকহ।",
        },
        {
          iconName: "HandHeart",
          text: "ইসলামী শিষ্টাচার, নৈতিকতা ও ইসলামিক সামাজিক মূল্যবোধ শিক্ষাদান।",
        },
      ],
    },
  },

  governingBody: {
    titleBn: "পরিচালনা পর্ষদ",
    subtitleEn: "Governing Body & Institutional Leadership",
    subtitleBn: `${siteConfig.name.headerBn}-এর নীতি-নির্ধারণ ও সুশৃঙ্খল পরিচালনায় নিয়োজিত দায়িত্বশীলবৃন্দ`,
    members: siteConfig.governingBody,
  },

  feeStructure: {
    titleBn: "শ্রেণি বিন্যাস ও সংক্ষিপ্ত সিলেবাস",
    subtitleEn: "Class Structure & Brief Syllabus",
    headers: ["শ্রেণি", "সাধারণ বিষয়", "আরবি ও কুরআন"],
    rows: [
      {
        className: "প্লে",
        sessionNew: "বাংলা, গণিত, ইংরেজি, ড্রয়িং",
        monthlyNew: "কায়দা, দোয়া, আদাব শিক্ষা",
      },
      {
        className: "নার্সারি",
        sessionNew: "বাংলা, গণিত, ইংরেজি, হাতের লেখা",
        monthlyNew: "নূরানী শেষ করে আম্মাপারা সবক",
      },
      {
        className: "প্রথম শ্রেণি",
        sessionNew: "N.C.T.B কর্তৃক সকল বিষয়, হাতের লেখা",
        monthlyNew: "IS ও কুরআন দেখে পড়বে (প্রি হিফজ)",
      },
      {
        className: "দ্বিতীয় শ্রেণি",
        sessionNew: "N.C.T.B কর্তৃক সকল বিষয়, হাতের লেখা",
        monthlyNew: "IS ও কুরআন দেখে পড়বে (প্রি হিফজ/হিফজ)",
      },
      {
        className: "তৃতীয় শ্রেণি",
        sessionNew: "N.C.T.B কর্তৃক সকল বিষয়, হাতের লেখা",
        monthlyNew: "IS ও কুরআন দেখে পড়বে (হিফজ)",
      },
    ],
    additionalFees: [], // TODO: Provide admission/session/monthly/hostel fee figures
    lateFeeNote:
      "বি.দ্র: সকল ক্লাসে ইংরেজি ও আরবি স্পিকিং শিক্ষাদান করা হয় এবং ৫ম শ্রেণির মধ্যে হিফজ সম্পন্ন করার চেষ্টা করা হয়।",
  },

  policies: {
    titleBn: "ভর্তি, পোশাক ও নিয়মাবলী",
    subtitleEn: "Admission Requirements, Uniform & Institutional Rules",
    sections: [
      {
        id: "admission-docs",
        titleBn: "আবেদনের সাথে যা দিতে হবে",
        titleEn: "Required Documents for Admission",
        iconName: "FileCheck2",
        type: "list",
        items: [
          "সদ্য তোলা দুই কপি পাসপোর্ট সাইজের রঙিন ছবি",
          "জন্মসনদ পত্রের ফটোকপি",
          "পিতা-মাতার এনআইডি কার্ডের ফটোকপি ও ১ কপি ছবি",
        ], // TODO: Confirm exact required documents
      },
    ],
  },

  donationAndContact: {
    donation: {
      titleBn: "যাকাত ও সাদাকাহ তহবিল",
      titleEn: "Zakat & Sadaqah Fund",
      appealBn:
        "আপনার যাকাত ও সাদাকাহ মারকাযুল ঈমান ঢাকায় দান করুন — ইয়াতিম ও অসহায় শিক্ষার্থীদের দ্বীনি শিক্ষায় এগিয়ে আসুন।",
      ...siteConfig.donation,
    },
    contact: {
      titleBn: "ঠিকানা ও যোগাযোগ",
      titleEn: "Address & Official Contact",
      addressBn: siteConfig.address.prospectusBn,
      phonesEn: siteConfig.contacts.phone,
      phonesBn: siteConfig.contacts.phoneBn,
      websiteLabel: `www.${siteConfig.contacts.domain}`,
      websiteUrl: siteConfig.contacts.website,
      email: siteConfig.contacts.email,
      facebookLabel:
        siteConfig.socials.facebookLabel || siteConfig.socials.facebookHandle,
      facebookUrl: siteConfig.socials.facebook,
      youtubeLabel:
        siteConfig.socials.youtubeLabel || siteConfig.socials.youtubeHandle,
      youtubeUrl: siteConfig.socials.youtube,
    },
  },
};

/**
 * Localized helper function to retrieve translated field cleanly
 * @param {Object|string} fieldObject - e.g. siteConfig.name
 * @param {string} lang - 'bn' | 'en' | 'ar'
 * @param {string} fallback - 'bn'
 * @returns {string}
 */
export function getSiteText(fieldObject, lang = "bn", fallback = "bn") {
  if (!fieldObject) return "";
  if (typeof fieldObject === "string") return fieldObject;
  return fieldObject[lang] || fieldObject[fallback] || fieldObject.bn || "";
}

/**
 * Builds Next.js App Router metadata dynamically from siteConfig.
 * @param {Object} [overrides]
 */
export function getSiteMetadata(overrides = {}) {
  const baseUrl = siteConfig.seo.siteUrl;
  const title = overrides.title || {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  };
  const description = overrides.description || siteConfig.description.shortBn;

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    keywords: overrides.keywords || siteConfig.seo.keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: typeof title === "string" ? title : siteConfig.seo.defaultTitle,
      description,
      url: baseUrl,
      siteName: siteConfig.name.headerEn,
      images: [
        {
          url: siteConfig.seo.ogImage,
          width: siteConfig.seo.ogImageWidth,
          height: siteConfig.seo.ogImageHeight,
          alt: siteConfig.seo.ogImageAlt,
        },
      ],
      locale: siteConfig.seo.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.name.fullEn,
      description,
      images: [siteConfig.seo.ogImage],
    },
    alternates: {
      canonical: baseUrl,
    },
  };
}

/**
 * Resolves `{{path.to.value}}` placeholders inside locale strings using siteConfig.
 */
export function interpolateSiteTokens(value) {
  if (typeof value !== "string" || !value.includes("{{")) {
    return value;
  }
  return value.replace(/\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g, (_, tokenPath) => {
    const parts = tokenPath.split(".");
    let cur = siteConfig;
    for (const part of parts) {
      if (cur && typeof cur === "object" && part in cur) {
        cur = cur[part];
      } else {
        return "";
      }
    }
    return cur == null ? "" : String(cur);
  });
}

export default siteConfig;