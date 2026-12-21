import type { Product } from '../types/catalog';

export type Language = 'en' | 'ar';

export function formatPrice(amount: number, lang: Language): string {
  return lang === 'ar' ? `${amount} د.إ` : `AED ${amount}`;
}

export function formatVolume(volume: '60ml' | '100ml', lang: Language): string {
  if (lang === 'en') return volume;
  return volume === '60ml' ? '60 مل' : '100 مل';
}

export interface ProductTranslation {
  displayName: string;
  productType: string;
  audience: string;
  tagline: string;
  shortDescription: string;
  description: string;
  olfactoryFamily: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  evaporation: {
    longevityLabel: string;
    sillageLabel: string;
    concentrationPercent: string;
    peakHour: string;
  };
}

export const PRODUCT_AR: Record<number, ProductTranslation> = {
  26: {
    displayName: 'بلاش · BLUSH',
    productType: 'إكستريت دو بارفان',
    audience: 'نسائي',
    tagline: 'فن الحضور الذي لا يُنسى.',
    shortDescription:
      'همسة من العذوبة والأناقة — كمثرى نضرة، أزهار بيضاء رقيقة، فانيليا دافئة وعنبر فاخر.',
    description:
      'دخلت المكان تاركةً خلفها همسةً من العذوبة والأناقة. لمسة من الكمثرى النضرة، وباقة من الأزهار البيضاء الرقيقة، وعناق دافئ من الفانيليا والعنبر يتراقص على البشرة. لم تحتج إلى أن تنطق بكلمة؛ فحضورها تحدّث عنها، وعطرها روى حكايةً لا تُنسى. بلاش — فن الحضور الذي لا يُنسى.',
    olfactoryFamily: 'زهري عنبري مشرق',
    notes: {
      top: ['كمثرى نضرة', 'برغموت', 'يوسفي', 'فلفل وردي'],
      heart: ['مسك الروم', 'يلانغ يلانغ', 'زهر البرتقال', 'ياسمين', 'أزهار بيضاء'],
      base: ['عنبر دافئ', 'فانيليا', 'مسك أبيض', 'جاوي', 'باتشولي']
    },
    evaporation: {
      longevityLabel: '10–12 ساعة',
      sillageLabel: 'فوحان حريري مشرق',
      concentrationPercent: 'تركيز 28% إكستريت',
      peakHour: 'الساعة 2–5 (قلب الأزهار البيضاء)'
    }
  },
  27: {
    displayName: 'سيندر إنتنس · CINDER INTENSE',
    productType: 'إكستريت دو بارفان',
    audience: 'رجالي',
    tagline: 'وُلد من العتمة، وتفرّد بالقوة.',
    shortDescription:
      'وُلد من العتمة وتفرّد بالقوة — هيل متبّل، عود فاخر، تبغ داكن وبخور متوهّج.',
    description:
      'وُلد من العتمة، وتفرّد بالقوة. توليفة جريئة من الهيل المتبّل، والعود الفاخر، وأوراق التبغ الداكنة، والبخور المتوهّج، تتدثّر بدفء العنبر والجلد الفاخر والأخشاب المدخّنة. داكن، عميق، ولا يُنسى. ليس مجرد عطر، بل حضورٌ يفرض هيبته دون كلمة. دفء العتمة.',
    olfactoryFamily: 'عود مدخّن وجلد متبّل',
    notes: {
      top: ['هيل متبّل', 'فلفل أسود', 'أعشاب عطرية'],
      heart: ['عود فاخر', 'أوراق التبغ', 'بخور دافئ'],
      base: ['عنبر', 'جلد فاخر', 'مسك', 'أخشاب مدخّنة']
    },
    evaporation: {
      longevityLabel: '+12 ساعة',
      sillageLabel: 'فوحان مهيب وقوي',
      concentrationPercent: 'تركيز 32% إكستريت إنتنس',
      peakHour: 'الساعة 4–9 (العود والبخور والجلد)'
    }
  },
  28: {
    displayName: 'سيندر · CINDER',
    productType: 'إكستريت دو بارفان',
    audience: 'رجالي',
    tagline: 'حضورٌ يُشعَر به، وذكرى تبقى.',
    shortDescription:
      'شرارة من التوابل، وروح العود الهندي، وغموض التبغ والبخور الدافئ.',
    description:
      'شرارة من التوابل. روح العود الهندي. وغموض التبغ والبخور. يتغلّف بدفء العنبر والجلد الفاخر والمسك العميق، ليكشف سيندر عن جاذبية داكنة آسرة تبقى طويلاً بعد مغادرتك. حضورٌ يُشعَر به، وذكرى تبقى.',
    olfactoryFamily: 'عود هندي متبّل وعنبر',
    notes: {
      top: ['هيل متبّل', 'فلفل أسود', 'أعشاب عطرية'],
      heart: ['عود هندي', 'تبغ', 'بخور دافئ'],
      base: ['عنبر', 'جلد فاخر', 'مسك', 'قنب عطري']
    },
    evaporation: {
      longevityLabel: '10–12 ساعة',
      sillageLabel: 'أثر دافئ وآسر',
      concentrationPercent: 'تركيز 28% إكستريت',
      peakHour: 'الساعة 3–7 (العود الهندي والتبغ)'
    }
  },
  29: {
    displayName: 'سيرين · SEREIN',
    productType: 'إكستريت دو بارفان',
    audience: 'للجنسين',
    tagline: 'إحساس أنك في المكان الذي تنتمي إليه تماماً.',
    shortDescription:
      'من أول خيوط الصباح حتى آخر لحظات الليل — اتزان وثقة وتفرّد أصيل.',
    description:
      'المدينة لا تزال تستيقظ حين تخطو نحو هواء الصباح المنعش؛ شارع هادئ، وقهوة طازجة، وذهنٌ يمضي بثقة نحو يومه. تمضي الساعات وتتسارع الخطى، فتبقى متّزناً وواثقاً على طبيعتك. ومع حلول المساء وسكون العالم، ينبثق دفءٌ أعمق يلفّ الليل بغموض الجلد المعتّق والأخشاب الداكنة والدخان البعيد. من أول ضوء الصباح حتى آخر لحظات الليل، سيرين أكثر من مجرد عطر — إنه إحساس أنك في المكان الذي تنتمي إليه تماماً.',
    olfactoryFamily: 'حمضيات أروماتية وأخشاب',
    notes: {
      top: ['برغموت', 'نيرولي', 'بيتيتغرين', 'فلفل أسود'],
      heart: ['خزامى', 'هيل', 'توت العرعر', 'أعشاب عطرية'],
      base: ['عود', 'جلد فاخر', 'نجيل الهند', 'طحلب السنديان', 'أخشاب مدخّنة']
    },
    evaporation: {
      longevityLabel: '10–12 ساعة',
      sillageLabel: 'هالة معمارية طوال اليوم',
      concentrationPercent: 'تركيز 28% إكستريت',
      peakHour: 'الساعة 2–6 (الخزامى والهيل ونجيل الهند)'
    }
  },
  279: {
    displayName: 'بلاش · بخاخ شامل للجسم',
    productType: 'بخاخ شامل للجسم',
    audience: 'نسائي',
    tagline: 'فن الحضور الذي لا يُنسى.',
    shortDescription:
      'انتعاش يومي بأسلوب آغار — كمثرى نضرة وأزهار بيضاء وفانيليا وعنبر في رذاذ خفيف 100 مل.',
    description:
      'همسة من العذوبة والأناقة تجمع الكمثرى النضرة والأزهار البيضاء الرقيقة مع دفء الفانيليا والعنبر، صُممت كبخاخ شامل للجسم بحجم 100 مل ليرافقك بانتعاش راقٍ طوال اليوم — لأن الأناقة تبدأ من تفاصيل كل يوم.',
    olfactoryFamily: 'رذاذ زهري ناعم',
    notes: {
      top: ['كمثرى نضرة', 'برغموت', 'يوسفي', 'فلفل وردي'],
      heart: ['مسك الروم', 'يلانغ يلانغ', 'زهر البرتقال', 'ياسمين', 'أزهار بيضاء'],
      base: ['عنبر دافئ', 'فانيليا', 'مسك أبيض', 'جاوي', 'باتشولي']
    },
    evaporation: {
      longevityLabel: '5–7 ساعات',
      sillageLabel: 'رذاذ خفيف ومنعش',
      concentrationPercent: 'بخاخ شامل · 100 مل',
      peakHour: 'الساعة 0.5–3 (الكمثرى والأزهار البيضاء)'
    }
  },
  280: {
    displayName: 'سيندر · بخاخ شامل للجسم',
    productType: 'بخاخ شامل للجسم',
    audience: 'رجالي',
    tagline: 'حضورٌ يُشعَر به، وذكرى تبقى.',
    shortDescription:
      'انتعاش يومي بأسلوب آغار — هيل متبّل وعود هندي وتبغ وعنبر دافئ في رذاذ 100 مل.',
    description:
      'شرارة التوابل وروح العود الهندي وغموض التبغ والبخور مع دفء العنبر والجلد، صُمم كبخاخ شامل للجسم بحجم 100 مل لتجديد حضورك العطري أو تنسيقه بطبقات مع الإكستريت طوال اليوم.',
    olfactoryFamily: 'رذاذ عود متبّل',
    notes: {
      top: ['هيل متبّل', 'فلفل أسود', 'أعشاب عطرية'],
      heart: ['عود هندي', 'تبغ', 'بخور دافئ'],
      base: ['عنبر', 'جلد فاخر', 'مسك', 'قنب عطري']
    },
    evaporation: {
      longevityLabel: '5–7 ساعات',
      sillageLabel: 'هالة دخانية ناعمة',
      concentrationPercent: 'بخاخ شامل · 100 مل',
      peakHour: 'الساعة 1–4 (الهيل والعود الهندي)'
    }
  },
  281: {
    displayName: 'سيرين · بخاخ شامل للجسم',
    productType: 'بخاخ شامل للجسم',
    audience: 'للجنسين',
    tagline: 'إحساس أنك في المكان الذي تنتمي إليه تماماً.',
    shortDescription:
      'انتعاش يومي بأسلوب آغار — برغموت منعش وخزامى ونجيل الهند وأخشاب مدخّنة في رذاذ 100 مل.',
    description:
      'من أول ضوء الصباح حتى المساء، يمنحك بخاخ سيرين الشامل للجسم انتعاشاً نباتياً نقياً من البرغموت والنيرولي والخزامى ونجيل الهند — مثالي للاستخدام اليومي أو للتنسيق مع إكستريت سيرين.',
    olfactoryFamily: 'رذاذ نباتي أروماتي',
    notes: {
      top: ['برغموت', 'نيرولي', 'بيتيتغرين', 'فلفل أسود'],
      heart: ['خزامى', 'هيل', 'توت العرعر', 'أعشاب عطرية'],
      base: ['عود', 'جلد فاخر', 'نجيل الهند', 'طحلب السنديان', 'أخشاب مدخّنة']
    },
    evaporation: {
      longevityLabel: '5–7 ساعات',
      sillageLabel: 'هالة نباتية منعشة',
      concentrationPercent: 'بخاخ شامل · 100 مل',
      peakHour: 'الساعة 0.5–3 (البرغموت والنيرولي والخزامى)'
    }
  }
};

export function localizeProduct(product: Product, lang: Language) {
  if (lang === 'en') {
    return {
      displayName: product.displayName,
      productType: product.productType,
      audience: product.audience,
      tagline: product.tagline,
      shortDescription: product.shortDescription,
      description: product.description,
      olfactoryFamily: product.olfactoryFamily,
      notes: product.notes,
      evaporation: product.evaporation
    };
  }
  return PRODUCT_AR[product.id];
}

export const CONSTELLATION_AR: Record<
  string,
  { label: string; familyLabel: string; layer: string; botanicalOrigin: string }
> = {
  'juicy-pear': {
    label: 'كمثرى نضرة',
    familyLabel: 'حمضيات وفاكهة',
    layer: 'افتتاحية',
    botanicalOrigin: 'رحيق بستان نضر يفتتح العطر بإشراقة ناعمة ومشرقة'
  },
  bergamot: {
    label: 'برغموت',
    familyLabel: 'حمضيات وفاكهة',
    layer: 'افتتاحية',
    botanicalOrigin: 'قشر برغموت معصور على البارد يجمع الإشراق بالاتزان'
  },
  tuberose: {
    label: 'مسك الروم وياسمين',
    familyLabel: 'أزهار بيضاء',
    layer: 'قلب العطر',
    botanicalOrigin: 'بتلات ليلية مخملية منغمسة في نعومة حريرية دافئة'
  },
  vanilla: {
    label: 'فانيليا وجاوي',
    familyLabel: 'عنبر وراتنجات',
    layer: 'قاعدة العطر',
    botanicalOrigin: 'راتنج بلسمي كريمي يذوب بدفء ذهبي ناعم على البشرة'
  },
  'warm-amber': {
    label: 'عنبر دافئ',
    familyLabel: 'عنبر وراتنجات',
    layer: 'قاعدة العطر',
    botanicalOrigin: 'توهّج راتنجي ذهبي يثبّت التوليفات الزهرية والدخانية معاً'
  },
  cardamom: {
    label: 'هيل متبّل',
    familyLabel: 'توابل وأعشاب',
    layer: 'افتتاحية',
    botanicalOrigin: 'حبات هيل خضراء مطحونة تشعل افتتاحية راقية متّقدة'
  },
  'black-pepper': {
    label: 'فلفل أسود',
    familyLabel: 'توابل وأعشاب',
    layer: 'افتتاحية',
    botanicalOrigin: 'توابل جافة حادة تبرز النقاء الأروماتي وعمق الأخشاب'
  },
  oud: {
    label: 'عود هندي وفاخر',
    familyLabel: 'عود وبخور',
    layer: 'قلب العطر',
    botanicalOrigin: 'قلب خشب العود الراتنجي العميق — روح دار آغار وهويتها'
  },
  'incense-tobacco': {
    label: 'بخور وتبغ',
    familyLabel: 'عود وبخور',
    layer: 'قلب العطر',
    botanicalOrigin: 'بخور احتفالي متوهّج ينسجم مع أوراق التبغ الداكنة المعتّقة'
  },
  leather: {
    label: 'جلد فاخر',
    familyLabel: 'جلود وأخشاب',
    layer: 'قاعدة العطر',
    botanicalOrigin: 'دفء الجلد المعتّق والسويد الفاخر في أمسيات السكون'
  },
  'smoky-woods': {
    label: 'أخشاب مدخّنة',
    familyLabel: 'جلود وأخشاب',
    layer: 'قاعدة العطر',
    botanicalOrigin: 'خشب الأرز المحترق والجمر الهادئ لثبات مسائي مهيب'
  },
  'lavender-vetiver': {
    label: 'خزامى ونجيل الهند',
    familyLabel: 'توابل وأعشاب',
    layer: 'قلب العطر',
    botanicalOrigin: 'نباتات صباحية منعشة متجذّرة في نجيل الهند الترابي النقي'
  }
};

export const CHAPTER_AR: Record<
  'blush' | 'cinder-intense' | 'cinder' | 'serein',
  { name: string; shortSvg: string; audience: string; motto: string }
> = {
  blush: {
    name: 'بلاش',
    shortSvg: 'بلاش',
    audience: 'نسائي',
    motto: 'فن الحضور الذي لا يُنسى'
  },
  'cinder-intense': {
    name: 'سيندر إنتنس',
    shortSvg: 'إنتنس',
    audience: 'رجالي',
    motto: 'دفء العتمة'
  },
  cinder: {
    name: 'سيندر',
    shortSvg: 'سيندر',
    audience: 'رجالي',
    motto: 'حضورٌ يُشعَر به، وذكرى تبقى.'
  },
  serein: {
    name: 'سيرين',
    shortSvg: 'سيرين',
    audience: 'للجنسين',
    motto: 'إحساس أنك في المكان الذي تنتمي إليه تماماً'
  }
};

export const SOMMELIER_AR = {
  steps: {
    atmosphere: {
      stepNumber: '01 / 04',
      title: 'اختر الأجواء التي تشبهك',
      prompt: 'أي مشهد حسي يعكس ذائقتك وشعورك بالانتماء؟',
      options: {
        'sunlit-garden': {
          label: 'فناء نباتي مشمس',
          subtitle: 'حجر دافئ وفاكهة نضرة وبتلات بيضاء مشرقة في سكون أنيق.',
          tag: 'مشرق · ناعم'
        },
        'morning-city': {
          label: 'صباح المدينة الهادئ',
          subtitle: 'هواء الفجر المنعش، قهوة طازجة، واتزان واثق طوال اليوم.',
          tag: 'متّزن · منعش'
        },
        'ember-lounge': {
          label: 'مجلس الجمر والغسق',
          subtitle: 'إضاءة كهرمانية خافتة، توابل متّقدة، وبخور وأخشاب داكنة.',
          tag: 'مدخّن · آسر'
        },
        'velvet-evening': {
          label: 'أمسية مخملية خاصة',
          subtitle: 'ثقة هادئة، دفء آسر، وأثر عطري لا يُنسى.',
          tag: 'دافئ · عميق'
        }
      }
    },
    time: {
      stepNumber: '02 / 04',
      title: 'متى ترتدي عطرك؟',
      prompt: 'اختر الإيقاع اليومي الذي سيرافقك فيه هذا العطر.',
      options: {
        morning: {
          label: 'أول الصباح والإشراق',
          subtitle: 'طاقة نقية لبداية يومك بصفاء وحضور هادئ.',
          tag: '06:00 – 11:00'
        },
        midday: {
          label: 'منتصف اليوم والروتين اليومي',
          subtitle: 'أناقة سلسة من اجتماعات النهار حتى المساء.',
          tag: '11:00 – 17:00'
        },
        'golden-hour': {
          label: 'الساعة الذهبية والغروب',
          subtitle: 'دفء انتقالي ناعم مع هدوء المساء.',
          tag: '17:00 – 21:00'
        },
        'after-dark': {
          label: 'سهرات المساء والليل',
          subtitle: 'عمق جريء صُمم للمناسبات الفاخرة والليالي الخاصة.',
          tag: '21:00 – متأخر'
        }
      }
    },
    projection: {
      stepNumber: '03 / 04',
      title: 'درجة الفوحان والتصميم',
      prompt: 'كيف تفضّل أن يعبّر عطرك عن حضورك؟',
      options: {
        whisper: {
          label: 'رذاذ يومي خفيف',
          subtitle: 'بخاخ شامل 100 مل لانتعاش متجدد وقرب ناعم طوال اليوم.',
          tag: '100 مل · بخاخ شامل'
        },
        balanced: {
          label: 'أثر توقيعي متوازن',
          subtitle: 'إكستريت دو بارفان 60 مل بحضور راقٍ ومتوازن طوال اليوم.',
          tag: '60 مل · إكستريت'
        },
        commanding: {
          label: 'حضور مهيب وعالي التركيز',
          subtitle: 'إكستريت عالي التركيز يملأ المكان ويترك بصمة لا تُنسى.',
          tag: '60 مل · فوحان قوي'
        }
      }
    },
    accord: {
      stepNumber: '04 / 04',
      title: 'اختر النغمة العطرية المفضلة',
      prompt: 'أي الخامات النباتية تأسرك وتعيدك إلى معصمك مراراً؟',
      options: {
        'pear-florals': {
          label: 'كمثرى نضرة وأزهار بيضاء وفانيليا',
          subtitle: 'مسك الروم والياسمين وزهر البرتقال مع العنبر الدافئ.',
          tag: 'زهري عنبري'
        },
        'aromatic-vetiver': {
          label: 'برغموت وخزامى ونجيل الهند',
          subtitle: 'نيرولي وتوت العرعر وطحلب السنديان ولمسة جلد مسائية.',
          tag: 'أروماتي خشبي'
        },
        'oud-incense': {
          label: 'هيل وعود هندي وبخور',
          subtitle: 'فلفل أسود وأوراق تبغ معتّقة وبخور شرقي فاخر.',
          tag: 'عود متبّل'
        },
        'amber-leather': {
          label: 'عنبر دافئ وجلد وأخشاب مدخّنة',
          subtitle: 'دفء راتنجي مخملي يرتكز على المسك العميق والأخشاب الداكنة.',
          tag: 'جلدي عنبري'
        }
      }
    }
  }
} as const;

export const STORY_AR = {
  eyebrow: 'الدار · الإمارات العربية المتحدة',
  headline: 'تعبيرٌ أصيل عن الهوية.',
  intro:
    'في دار آغار للعطور، نؤمن بأن العطر أكثر من مجرد رائحة؛ إنه تعبيرٌ عن الهوية، وانعكاس للذوق الشخصي، وذكرى تبقى طويلاً بعد انقضاء اللحظة.',
  paragraphs: [
    'استلهاماً من روح الإمارات العربية المتحدة، يدفعنا شغفنا إلى ابتكار تجارب عطرية فاخرة تتسم بالتفرّد والأناقة والعناية الدقيقة بكل تفصيل.',
    'تجمع تشكيلتنا هويات عطرية متميزة، لكل منها طابعها الخاص وشخصيتها المستقلة، لتمنح كل فرد فرصة اكتشاف العطر الذي يعكس حقيقته.',
    'في آغار للعطور، نؤمن بأن لكل إنسان بصمته الخاصة، وأن العطر هو أرقى وسيلة للتعبير عنها.'
  ],
  vision:
    'أن نصبح اسماً فارقاً في عالم العطور الفاخرة، نبتكر تجارب عطرية استثنائية تترك أثراً لا يُنسى وتصبح جزءاً من هوية كل من يختار آغار للعطور.',
  mission:
    'رسالتنا هي ابتكار عطور تعكس التفرّد والذوق الرفيع عبر توليفات مميزة وهويات عطرية متنوعة تتجاوز المألوف في صناعة العطور.',
  experienceHeadline: 'يُشعَر به، ويُذكَر.',
  experienceCopy:
    'من خلال مجموعة غنية من الهويات العطرية، نمنح الجميع فرصة اكتشاف عطرهم التوقيعي والتعبير عن تفرّدهم — لأن العطر الحقيقي لا يُرتدى فحسب، بل يُشعَر به ويُذكَر.',
  allOverSprayDescription:
    'انتعاش يومي بأسلوب آغار — لمسة عطرية منعشة صُممت لترافقك طوال اليوم، لأن الأناقة تبدأ من تفاصيل كل يوم.',
  values: [
    { number: '01', title: 'الفخامة', description: 'اكتشاف الأناقة الراقية في كل تفصيل.' },
    { number: '02', title: 'التفرّد', description: 'الاحتفاء بكل شخصية عبر عطور ذات بصمة خاصة.' },
    { number: '03', title: 'الجودة', description: 'تقدير التفاصيل الدقيقة التي تصنع كل تجربة عطرية.' },
    { number: '04', title: 'الأصالة', description: 'التمسّك بهويتنا ورؤيتنا الصادقة.' },
    { number: '05', title: 'الإبداع', description: 'استكشاف توليفات فريدة وتركيبات عطرية لا تُنسى.' }
  ]
};

export const UI_COPY = {
  en: {
    brandName: 'AGAR',
    brandFull: 'AGAR PERFUMES',
    brandSub: 'Sensory Lab · Dubai',
    brandOrigin: 'Dubai · United Arab Emirates',
    concentrationDescriptor: 'Dubai · Extrait de Parfum',
    shippingNote:
      'Shipping Across the GCC & All Arab Countries. Complimentary delivery across the UAE. Estimated delivery: 3 business days within the UAE and 5 to 7 business days across GCC countries.',
    copyright: '© 2026 AGAR Perfumes. All rights reserved.',
    nav: {
      constellation: 'Constellation',
      collection: 'Collection',
      sommelier: 'Sommelier',
      house: 'The House',
      contact: 'Contact',
      bag: 'Bag',
      languageToggleAria: 'Switch language to Arabic'
    },
    hero: {
      titleLead: 'Where every fragrance',
      titleItalic: 'tells a story.',
      desc: 'An avant-garde botanical sensory lab rooted in Dubai. Explore four distinct olfactory chapters—from luminous white florals to smoldering Hindi oud—crafted as long-wearing Extraits de Parfum and airy All Over Sprays.',
      ctaConstellation: 'Explore Scent Constellation',
      ctaSommelier: 'Find Your Signature',
      metricChapters: 'Olfactory Chapters',
      metricFormulations: 'Formulations',
      metricDeliveryValue: 'UAE',
      metricDeliveryLabel: 'Complimentary Delivery',
      chapterPrefix: 'Chapter',
      inspectSheet: 'Inspect Sensory Sheet',
      addBagShort: '+ Bag',
      previewAura: 'Preview Chapter Aura',
      chShort: 'CH.'
    },
    constellation: {
      eyebrow: 'Interactive Olfactory Cartography',
      titleLead: 'The Scent Note',
      titleItalic: 'Constellation',
      desc: 'Hover or tap any botanical ingredient around the compass to illuminate the glowing olfactory threads connecting it to AGAR’s four chapters, and preview matching formulations live.',
      reset: 'Reset Compass',
      quickSelect: 'Quick-Select Botanical Notes',
      noteSuffix: 'Note',
      matchSingular: 'match',
      matchPlural: 'matches',
      selectedChapter: 'Selected Chapter',
      allActive: 'All Four Chapters Active',
      exploreTitle: 'Explore by Ingredient',
      exploreDesc:
        'Select any note on the compass to trace its presence across AGAR’s Extrait de Parfum and All Over Spray formulations.',
      illuminated: 'Illuminated Formulations',
      viewAll: 'View all 7',
      sheetBtn: 'Sheet',
      labSeal: 'LAB'
    },
    collection: {
      eyebrow: 'Apothecary Index · 07 Formulations',
      titleLead: 'The Complete',
      titleItalic: 'Collection',
      searchPlaceholder: 'Search scent or note...',
      sortFeatured: 'Sort: Featured',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortVolume: 'Format: 100ml First',
      tabs: {
        All: 'All',
        Perfumes: 'Extrait de Parfum (60ml)',
        'All Over Spray': 'All Over Spray',
        Women: 'Women',
        Men: 'Men',
        Unisex: 'Unisex'
      },
      filterByNote: 'Filter by note:',
      clearAll: 'Clear all',
      noMatchTitle: 'No formulations match that exact filter.',
      noMatchDesc: 'Try clearing your note or category filter to explore all 7 AGAR creations.',
      resetFilters: 'Reset Collection Filters',
      sensorySheet: 'Sensory Sheet',
      bag: 'Bag'
    },
    evaporation: {
      title: '0–12h Skin Evaporation Curve',
      hourLabel: 'Hour',
      hourUnit: 'h',
      slidePrompt: 'Slide to preview skin evolution',
      peakPrefix: 'Peak:',
      top: 'Top',
      heart: 'Heart',
      base: 'Base',
      stageTop: 'Opening Bloom (Top Notes)',
      stageHeart: 'Core Character (Heart Notes)',
      stageBase: 'Drydown Signature (Base Notes)',
      atPrefix: 'At'
    },
    modal: {
      sensorySheet: 'Sensory Sheet',
      inStock: 'In Stock',
      selectFormat: 'Select Concentration & Volume',
      topNotes: 'Top Notes',
      heartNotes: 'Heart Notes',
      baseNotes: 'Base Notes',
      addToBag: 'Add to Bag'
    },
    sommelier: {
      eyebrow: 'Guided Perfume Sommelier',
      titleLead: 'Find Your',
      titleItalic: 'Signature',
      desc: 'Four sensory questions to calibrate your olfactory affinity across AGAR’s Extrait de Parfum and All Over Spray formulations.',
      complete: 'Consultation Complete',
      stepPrefix: 'Step',
      calibrated: 'Calibrated',
      previous: 'Previous',
      startOver: 'Start Over',
      affinityMatch: 'Affinity Match',
      prescription: 'Your Signature Prescription',
      addBtn: 'Add',
      inspectCurve: 'Inspect Curve & Notes',
      complementary: 'Complementary Affinity Matches',
      retake: 'Retake Sensory Consultation'
    },
    house: {
      vision: 'Our Vision',
      mission: 'Our Mission',
      fourStories: 'Four Olfactory Stories',
      chaptersTitle: 'Chapters of the House',
      chaptersDesc:
        'Tap any chapter to open its sensory sheet, 0–12h evaporation curve, and companion 100ml All Over Spray.',
      pillars: 'Five Pillars of AGAR Perfumery'
    },
    contact: {
      eyebrow: 'Private Concierge · Dubai',
      titleLead: 'Connect with',
      titleItalic: 'the House',
      desc: 'For bespoke gifting, GCC shipping inquiries, or private sensory consultations, our Dubai atelier is at your service.',
      primaryConcierge: 'Primary Concierge',
      atelierInquiries: 'Atelier Inquiries',
      origin: 'Origin',
      shippingTab: 'Shipping',
      termsTab: 'Terms & Care',
      shippingTitle: 'Shipping Across the GCC & All Arab Countries',
      shippingBody:
        'Complimentary delivery across the United Arab Emirates. Estimated delivery is 3 business days within the UAE and 5 to 7 business days across GCC countries.',
      termsP1:
        'Customers are requested to notify AGAR Perfume within 48 hours of receiving their order in the event of damage or an incorrect item, providing proof of purchase. AGAR Perfume covers return or replacement costs for defects or errors for which it is responsible.',
      termsP2:
        'All intellectual property rights relating to the AGAR Perfumes brand, logo, designs, and photography are reserved. Personal information is protected in accordance with applicable laws.',
      receivedTitle: 'Message Received',
      receivedDesc:
        'Thank you for reaching out to AGAR Perfumes. Our Dubai concierge will respond to your inquiry shortly.',
      sendAnother: 'Send Another Note',
      formTitle: 'Write to the Sensory Lab',
      formRequired: 'Fields marked with * are required.',
      nameLabel: 'Name*',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email*',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Fragrance consultation, GCC order, or gifting',
      messageLabel: 'Message*',
      messagePlaceholder: 'Tell us how we can assist...',
      submitBtn: 'Send Inquiry'
    },
    cart: {
      bagTitle: 'Shopping Bag',
      checkoutTitle: 'Express Checkout',
      confirmedTitle: 'Order Confirmed',
      reference: 'Reference',
      itemSingular: 'item',
      itemPlural: 'items',
      complimentaryUae: 'Complimentary UAE Delivery',
      thankYou: 'Thank you,',
      guest: 'Guest',
      confirmedCopyPrefix: 'Your simulated AGAR Perfumes reservation',
      confirmedCopySuffix: 'has been recorded for delivery to',
      continueBtn: 'Continue Exploring',
      deliveryBanner: 'Complimentary UAE delivery (3 business days) · GCC 5–7 business days.',
      fullName: 'Full Name*',
      recipientPlaceholder: 'Recipient name',
      email: 'Email*',
      city: 'City*',
      country: 'Country*',
      address: 'Delivery Address*',
      addressPlaceholder: 'Building, street, apartment / villa',
      emptyTitle: 'Your apothecary bag is empty.',
      emptyDesc:
        'Explore the Scent Constellation or take the Perfume Sommelier consultation to find your signature.',
      exploreBtn: 'Explore Collection',
      uaeDelivery: 'UAE Delivery',
      complimentary: 'Complimentary',
      subtotal: 'Subtotal',
      proceedCheckout: 'Proceed to Checkout',
      confirmReservation: 'Confirm Reservation',
      countries: [
        'United Arab Emirates',
        'Saudi Arabia',
        'Qatar',
        'Kuwait',
        'Bahrain',
        'Oman'
      ]
    },
    wishlist: {
      title: 'Saved Fragrances',
      specimenSingular: 'saved specimen',
      specimenPlural: 'saved specimens',
      emptyTitle: 'No saved fragrances yet.',
      emptyDesc:
        'Tap the heart on any AGAR formulation to curate your personal scent wardrobe.',
      remove: 'Remove'
    },
    footer: {
      chapters: 'Signature Chapters',
      allOverSprays: 'All Over Sprays (100ml)',
      sensoryLab: 'Sensory Lab',
      clientCare: 'Client Care',
      shippingDelivery: 'Shipping & Delivery',
      termsConditions: 'Terms & Conditions',
      versionBadge: 'V3 · Avant-Garde Botanical Sensory Lab'
    },
    toasts: {
      addedToBag: (name: string, vol: string) => `Added ${name} (${vol}) to bag`,
      savedWishlist: (name: string) => `Saved ${name} to wishlist`,
      removedWishlist: (name: string) => `Removed ${name} from saved`
    }
  },
  ar: {
    brandName: 'آغار',
    brandFull: 'آغار للعطور',
    brandSub: 'مختبر الحواس · دبي',
    brandOrigin: 'دبي · الإمارات العربية المتحدة',
    concentrationDescriptor: 'دبي · إكستريت دو بارفان',
    shippingNote:
      'الشحن متاح إلى جميع دول الخليج والدول العربية. توصيل مجاني داخل الإمارات العربية المتحدة. مدة التوصيل المتوقعة: 3 أيام عمل داخل الإمارات ومن 5 إلى 7 أيام عمل لدول الخليج.',
    copyright: '© 2026 آغار للعطور. جميع الحقوق محفوظة.',
    nav: {
      constellation: 'كوكبة النوتات',
      collection: 'التشكيلة',
      sommelier: 'خبير العطور',
      house: 'الدار',
      contact: 'تواصل معنا',
      bag: 'الحقيبة',
      languageToggleAria: 'Switch language to English'
    },
    hero: {
      titleLead: 'لكل عطر حكاية،',
      titleItalic: 'ولكل حكاية أثر.',
      desc: 'مختبر عطري نباتي معاصر ينبض من دبي. استكشف أربعة فصول عطرية متفرّدة — من إشراقة الأزهار البيضاء إلى عمق العود الهندي المتوهّج — بتركيز إكستريت دو بارفان فاخر وبخاخات شاملة للجسم.',
      ctaConstellation: 'استكشف كوكبة النوتات',
      ctaSommelier: 'اكتشف عطرك التوقيعي',
      metricChapters: 'فصول عطرية',
      metricFormulations: 'تركيبات فاخرة',
      metricDeliveryValue: 'الإمارات',
      metricDeliveryLabel: 'توصيل مجاني',
      chapterPrefix: 'الفصل',
      inspectSheet: 'استعرض البطاقة العطرية',
      addBagShort: '+ الحقيبة',
      previewAura: 'استعرض هالة الفصل العطري',
      chShort: 'فصل'
    },
    constellation: {
      eyebrow: 'خريطة عطرية تفاعلية',
      titleLead: 'كوكبة النوتات',
      titleItalic: 'العطرية',
      desc: 'مرّر المؤشر أو انقر على أي مكوّن نباتي حول البوصلة لإضاءة الخيوط العطرية التي تربطه بفصول آغار الأربعة ومعاينة العطور المطابقة مباشرة.',
      reset: 'إعادة ضبط البوصلة',
      quickSelect: 'اختيار سريع للنوتات النباتية',
      noteSuffix: '',
      matchSingular: 'عطر مطابق',
      matchPlural: 'عطور مطابقة',
      selectedChapter: 'الفصل المختار',
      allActive: 'جميع الفصول الأربعة مفعّلة',
      exploreTitle: 'استكشف حسب المكوّن',
      exploreDesc:
        'اختر أي نوتة من البوصلة لتتبع حضورها عبر تركيبات إكستريت دو بارفان والبخاخ الشامل للجسم من آغار.',
      illuminated: 'التركيبات المضيئة',
      viewAll: 'عرض الكل (7)',
      sheetBtn: 'البطاقة',
      labSeal: 'آغار'
    },
    collection: {
      eyebrow: 'فهرس المختبر · 07 تركيبات',
      titleLead: 'التشكيلة',
      titleItalic: 'الكاملة',
      searchPlaceholder: 'ابحث عن عطر أو نوتة...',
      sortFeatured: 'الترتيب: المختارة',
      sortPriceAsc: 'السعر: من الأقل للأعلى',
      sortPriceDesc: 'السعر: من الأعلى للأقل',
      sortVolume: 'الحجم: 100 مل أولاً',
      tabs: {
        All: 'الكل',
        Perfumes: 'إكستريت دو بارفان (60 مل)',
        'All Over Spray': 'بخاخ شامل للجسم',
        Women: 'نسائي',
        Men: 'رجالي',
        Unisex: 'للجنسين'
      },
      filterByNote: 'تصفية حسب النوتة:',
      clearAll: 'مسح الكل',
      noMatchTitle: 'لا توجد تركيبات تطابق هذا الفلتر.',
      noMatchDesc: 'جرّب مسح التصفية لاستكشاف جميع إبداعات آغار السبعة.',
      resetFilters: 'إعادة ضبط التصفية',
      sensorySheet: 'البطاقة العطرية',
      bag: 'الحقيبة'
    },
    evaporation: {
      title: 'منحنى تطور العطر على البشرة (0–12 ساعة)',
      hourLabel: 'الساعة',
      hourUnit: 'س',
      slidePrompt: 'حرّك المؤشر لاستعراض تطور العطر',
      peakPrefix: 'الذروة:',
      top: 'الافتتاحية',
      heart: 'القلب',
      base: 'القاعدة',
      stageTop: 'إشراقة الافتتاحية (النوتات العليا)',
      stageHeart: 'جوهر العطر (نوتات القلب)',
      stageBase: 'بصمة الثبات (نوتات القاعدة)',
      atPrefix: 'عند الساعة'
    },
    modal: {
      sensorySheet: 'البطاقة العطرية',
      inStock: 'متوفر',
      selectFormat: 'اختر التركيز والحجم',
      topNotes: 'النوتات العليا',
      heartNotes: 'قلب العطر',
      baseNotes: 'قاعدة العطر',
      addToBag: 'أضف إلى الحقيبة'
    },
    sommelier: {
      eyebrow: 'استشارة خبير العطور',
      titleLead: 'اكتشف عطرك',
      titleItalic: 'التوقيعي',
      desc: 'أربعة أسئلة حسية دقيقة لمعايرة توافقك العطري عبر تركيبات إكستريت دو بارفان والبخاخ الشامل للجسم من آغار.',
      complete: 'اكتملت الاستشارة',
      stepPrefix: 'الخطوة',
      calibrated: 'نسبة المعايرة',
      previous: 'السابق',
      startOver: 'البدء من جديد',
      affinityMatch: 'نسبة التوافق',
      prescription: 'توصيتك العطرية الخاصة',
      addBtn: 'أضف',
      inspectCurve: 'استعرض المنحنى والنوتات',
      complementary: 'توافقات عطرية مكمّلة',
      retake: 'إعادة الاستشارة العطرية'
    },
    house: {
      vision: 'رؤيتنا',
      mission: 'رسالتنا',
      fourStories: 'أربع حكايات عطرية',
      chaptersTitle: 'فصول الدار',
      chaptersDesc:
        'انقر على أي فصل لاستعراض بطاقته العطرية ومنحنى تطوره خلال 12 ساعة وبخاخه الشامل بحجم 100 مل.',
      pillars: 'ركائز دار آغار الخمس'
    },
    contact: {
      eyebrow: 'خدمة الكونسيرج · دبي',
      titleLead: 'تواصل مع',
      titleItalic: 'الدار',
      desc: 'للهدايا الخاصة، واستفسارات الشحن لدول الخليج، أو الاستشارات العطرية الشخصية، فريقنا في دبي في خدمتك.',
      primaryConcierge: 'الكونسيرج الرئيسي',
      atelierInquiries: 'استفسارات الدار',
      origin: 'المقر',
      shippingTab: 'الشحن والتوصيل',
      termsTab: 'الشروط والعناية',
      shippingTitle: 'الشحن إلى جميع دول الخليج والدول العربية',
      shippingBody:
        'توصيل مجاني داخل دولة الإمارات العربية المتحدة. مدة التوصيل المتوقعة 3 أيام عمل داخل الإمارات ومن 5 إلى 7 أيام عمل لدول الخليج.',
      termsP1:
        'يُرجى إخطار آغار للعطور خلال 48 ساعة من استلام الطلب في حال وجود تلف أو خطأ في الطلب مع تقديم إثبات الشراء، وتتكفّل آغار للعطور بتكاليف الإرجاع أو الاستبدال عن أي عيب أو خطأ تقع مسؤوليته عليها.',
      termsP2:
        'جميع حقوق الملكية الفكرية المتعلقة بعلامة آغار للعطور والشعار والتصاميم والصور محفوظة. وتلتزم الدار بحماية البيانات الشخصية وفقاً للقوانين المعمول بها.',
      receivedTitle: 'تم استلام رسالتك',
      receivedDesc:
        'شكراً لتواصلك مع دار آغار للعطور. سيتواصل معك فريق الكونسيرج في دبي قريباً.',
      sendAnother: 'إرسال رسالة أخرى',
      formTitle: 'راسل مختبر الحواس',
      formRequired: 'الحقول المشار إليها بعلامة * مطلوبة.',
      nameLabel: 'الاسم*',
      namePlaceholder: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني*',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'الموضوع',
      subjectPlaceholder: 'استشارة عطرية، طلب خليجي، أو إهداء خاص',
      messageLabel: 'الرسالة*',
      messagePlaceholder: 'أخبرنا كيف يمكننا مساعدتك...',
      submitBtn: 'إرسال الرسالة'
    },
    cart: {
      bagTitle: 'حقيبة التسوق',
      checkoutTitle: 'إتمام الطلب السريع',
      confirmedTitle: 'تم تأكيد الطلب',
      reference: 'الرقم المرجعي',
      itemSingular: 'قطعة',
      itemPlural: 'قطع',
      complimentaryUae: 'توصيل مجاني داخل الإمارات',
      thankYou: 'شكراً لك،',
      guest: 'ضيفنا الكريم',
      confirmedCopyPrefix: 'تم تسجيل حجزك التجريبي لدى آغار للعطور برقم',
      confirmedCopySuffix: 'للتوصيل إلى',
      continueBtn: 'متابعة الاستكشاف',
      deliveryBanner: 'توصيل مجاني داخل الإمارات (3 أيام عمل) · دول الخليج 5–7 أيام عمل.',
      fullName: 'الاسم الكامل*',
      recipientPlaceholder: 'اسم المستلم',
      email: 'البريد الإلكتروني*',
      city: 'المدينة*',
      country: 'الدولة*',
      address: 'عنوان التوصيل*',
      addressPlaceholder: 'المبنى، الشارع، الشقة / الفيلا',
      emptyTitle: 'حقيبتك العطرية فارغة.',
      emptyDesc:
        'استكشف كوكبة النوتات أو خض استشارة خبير العطور للعثور على عطرك التوقيعي.',
      exploreBtn: 'استكشف التشكيلة',
      uaeDelivery: 'التوصيل داخل الإمارات',
      complimentary: 'مجاني',
      subtotal: 'المجموع الفرعي',
      proceedCheckout: 'متابعة إتمام الطلب',
      confirmReservation: 'تأكيد الحجز',
      countries: [
        'الإمارات العربية المتحدة',
        'المملكة العربية السعودية',
        'قطر',
        'الكويت',
        'البحرين',
        'عُمان'
      ]
    },
    wishlist: {
      title: 'العطور المحفوظة',
      specimenSingular: 'عطر محفوظ',
      specimenPlural: 'عطور محفوظة',
      emptyTitle: 'لا توجد عطور محفوظة بعد.',
      emptyDesc: 'انقر على أيقونة القلب لحفظ تركيباتك المفضلة من آغار.',
      remove: 'إزالة'
    },
    footer: {
      chapters: 'الفصول العطرية',
      allOverSprays: 'بخاخات شاملة للجسم (100 مل)',
      sensoryLab: 'مختبر الحواس',
      clientCare: 'خدمة العملاء',
      shippingDelivery: 'الشحن والتوصيل',
      termsConditions: 'الشروط والأحكام',
      versionBadge: 'الإصدار 3 · مختبر الحواس النباتي'
    },
    toasts: {
      addedToBag: (name: string, vol: string) => `تمت إضافة ${name} (${vol}) إلى الحقيبة`,
      savedWishlist: (name: string) => `تم حفظ ${name} في المفضلة`,
      removedWishlist: (name: string) => `تمت إزالة ${name} من المفضلة`
    }
  }
} as const;

export const QUICK_NOTE_FILTERS_I18N: Array<{ en: string; ar: string }> = [
  { en: 'Oud', ar: 'عود' },
  { en: 'Bergamot', ar: 'برغموت' },
  { en: 'Cardamom', ar: 'هيل' },
  { en: 'Amber', ar: 'عنبر' },
  { en: 'Leather', ar: 'جلد' },
  { en: 'Vanilla', ar: 'فانيليا' },
  { en: 'Tuberose', ar: 'مسك الروم' },
  { en: 'Incense', ar: 'بخور' },
  { en: 'Lavender', ar: 'خزامى' },
  { en: 'Vetiver', ar: 'نجيل الهند' }
];
