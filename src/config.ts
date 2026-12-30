/**
 * ============================================================
 *  BASMA DESIGN — حكايتنا في شتاء وردي
 *  ملف التخصيص الوحيد / كل البيانات تتعدّل من هنا فقط
 * ============================================================
 *  عدّل الأسماء والتواريخ والرسائل والصور من هذا الملف،
 *  ومش محتاج تلمس أي ملف تاني ✨
 * ============================================================
 */

export type MemoryPhoto = {
  src: string;
  caption: string;
  note: string;
};

export type HiddenOrnament = {
  id: string;
  label: string;
  message: string;
  color: "rose" | "gold" | "blush" | "sage";
};

export type SiteConfig = {
  brandName: string;
  siteTitle: string;
  couple: {
    herName: string;
    hisName: string;
    tagline: string;
  };

  /** كلمة السر (تقدر تكتب عربي أو إنجليزي) */
  password: string;
  passwordHint: string;

  /** تاريخ أول يوم التقينا بصيغة ISO */
  storyStartDate: string;
  /** تاريخ رأس السنة — سيبه "" لو عايز تخفي العدّاد */
  newYearTargetDate: string;

  loadingQuote: string;
  treeMessage: string;
  giftHints: string[];
  hiddenOrnaments: HiddenOrnament[];
  letter: {
    title: string;
    greeting: string;
    body: string[];
    closing: string;
    signature: string;
  };
  finalGift: {
    title: string;
    message: string;
    closingLine: string;
  };

  /** ملاحظات رقيقة تظهر عند الضغط على القلب الصغير العائم */
  cuteNotes: string[];

  memories: MemoryPhoto[];
  video: {
    src: string;
    poster: string;
    caption: string;
  };
  music: {
    src: string;
    title: string;
    artist: string;
  };
  companionLink?: {
    label: string;
    url: string;
  };

  /** مفاتيح إظهار/إخفاء أي قسم */
  sections: {
    loading: boolean;
    passwordGate: boolean;
    tree: boolean;
    enterWorld: boolean;
    names: boolean;
    storyCounter: boolean;
    newYearCountdown: boolean;
    letter: boolean;
    cassette: boolean;
    memories: boolean;
    footprints: boolean;
    video: boolean;
    finalGift: boolean;
    floatingHeart: boolean;
  };
};

export const siteConfig: SiteConfig = {
  brandName: "BASMA DESIGN",
  siteTitle: "حكايتنا في شتاء وردي",
  companionLink: {
    label: "مفاجأتنا التانية ✨",
    url: "https://basma500.vercel.app/",
  },

  couple: {
    herName: "بسمة",
    hisName: "عمر",
    tagline: "في كل شتاء، ومع كل سنة جديدة… أختارك أنتِ من جديد",
  },

  password: "حب",
  passwordHint: "أجمل كلمة في الدنيا… حرفين بس (حب أو love)",

  storyStartDate: "2023-12-25T00:00:00",
  newYearTargetDate: "2027-01-01T00:00:00",

  loadingQuote: "بعض الحكايات تُكتب في النجوم… وحكايتنا كُتبت في الثلج",

  treeMessage:
    "أنتِ النور الذي يجعل كل شتاء عندي عيدًا… كل ضوء في هذه الشجرة يحمل ذكرى منّا، وهمسًا لا يتوقف باسمك.",

  giftHints: [
    "لحنٌ صغيرٌ احتفظتُ به ليك وحدك",
    "ذكرياتنا ملفوفة بشريط حريري ودفء لا ينتهي",
    "آخر هدية تحمل الكلام الذي طالما أخفيته لك…",
  ],

  hiddenOrnaments: [
    {
      id: "o1",
      label: "أول نظرة",
      message: "أول مرة رأيتك، هدأت الدنيا وصار كل شيء أجمل بلا سبب",
      color: "rose",
    },
    {
      id: "o2",
      label: "مكان الأمان",
      message: "معاك حتى الصمت يصير مكانًا دافئًا أرتاح فيه",
      color: "gold",
    },
    {
      id: "o3",
      label: "ضحكتك",
      message: "ضحكتك هي الموسيقى التي أشتاق إليها في كل يوم",
      color: "blush",
    },
    {
      id: "o4",
      label: "أمنية الشتاء",
      message: "لو أُعطيت أمنية واحدة كل كريسماس… سأختار أن أكون معك",
      color: "sage",
    },
    {
      id: "o5",
      label: "سحر الأيام",
      message: "حوّلتِ تفاصيلي العادية إلى حكاية تستحق أن تُروى",
      color: "gold",
    },
    {
      id: "o6",
      label: "قلبي",
      message: "كل دقة في قلبي تحمل اسمك، بهدوء ويقين",
      color: "rose",
    },
  ],

  letter: {
    title: "رسالة ليك",
    greeting: "إلى أجمل ما في حياتي،",
    body: [
      "لم أردّ أن أقدّم لك هدية هذا الكريسماس وحدها… أردتُ أن أقدّم لك عالمًا صغيرًا، هادئًا، ملفوفًا بالثلج والورد، يجمع كل ضحكة شاركناها وكل لحظة شعرتُ فيها كم أنا محظوظ بوجودك.",
      "أنتِ الدفء الذي يسبق الشتاء، والنور الذي يجعل الليل ألطف، والحكاية التي لا أشتاق إلى غيرها.",
      "مهما تبدّلت السنوات وتغيّرت التفاصيل، سيبقى مكاني المفضّل إلى جانبك… اليوم، وكل يوم قادم.",
    ],
    closing: "دائمًا لك،",
    signature: "بسمة ♥",
  },

  finalGift: {
    title: "آخر هدية ليك",
    message:
      "أنتِ اليوم وغدًا وكل كريسماس قادم… شكرًا لأنك جعلتِ حياتي أجمل حكاية عرفتها.",
    closingLine: "كريسماس سعيد… وسنةٌ كاملةٌ معًا",
  },

  cuteNotes: [
    "كل تفصيلة صغيرة معاك تستحق أن تُحفظ",
    "أنتِ أجمل ما حدث لشتائي هذا العام",
    "مهما كان الجو باردًا، جنبك دائمًا دفء",
    "أشتاق إليك حتى في اللحظات التي نكون فيها معًا",
    "السنة القادمة أُعدّها لتكون لنا وحدنا",
    "شكرًا لأنك تجعلين الأيام العادية جميلة",
  ],

  memories: [
    {
      src: "./memories/2aec4b5fcf16af51d1bee1e2ee1eddd7.jpg",
      caption: "لحظةٌ أودّ أن لا تنتهي",
      note: "كل صورة معاك تُبقي قلبي دافئًا",
    },
    {
      src: "./memories/2dbe4700976d2d57e15a00ba8c904119.jpg",
      caption: "ضحكتك… أجمل ما في الإطار",
      note: "تمنّيت أن أعيش هذه اللحظة مرتين",
    },
    {
      src: "./memories/5a1499234a19ac0238e3a0567bf5b97f.jpg",
      caption: "عندك أشعر بالبيت",
      note: "تفصيلة صغيرة منّا، محفوظة في القلب",
    },
    {
      src: "./memories/66713ce60dde3a674b13122eca9bf077.jpg",
      caption: "في عالمنا الصغير",
      note: "الدنيا تهدأ حين أكون إلى جانبك",
    },
    {
      src: "./memories/70f723584c484c949b1958f336c77e0b.jpg",
      caption: "فصلٌ جميل من حكايتنا",
      note: "ذكرى أخرى تجعلني أبتسم",
    },
    {
      src: "./memories/a982e09d997f0228b5910c72da146100.jpg",
      caption: "المفضّلة عندي",
      note: "سأختار هذه اللحظة معك مرةً تلو الأخرى",
    },
  ],

  video: {
    src: "./media/video.mp4",
    poster: "./memories/2dbe4700976d2d57e15a00ba8c904119.jpg",
    caption: "لحظات من عالمنا الصغير، كما كانت",
  },

  music: {
    src: "./media/song.wav",
    title: "ليلة الكريسماس الهادئة — صندوق الموسيقى",
    artist: "عزف كريسماس خاص لحكايتنا ♥",
  },

  sections: {
    loading: true,
    passwordGate: true,
    tree: true,
    enterWorld: true,
    names: true,
    storyCounter: true,
    newYearCountdown: true,
    letter: true,
    cassette: true,
    memories: true,
    footprints: true,
    video: true,
    finalGift: true,
    floatingHeart: true,
  },
};
