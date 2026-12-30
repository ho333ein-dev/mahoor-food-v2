export type Division = {
  slug: string;
  name: string;
  nameAr: string;
  index: string;
  tagline: string;
  taglineAr: string;
  intro: string;
  introAr: string;
  image: string;
  families: string[];
  familiesAr: string[];
};

export const DIVISIONS: Division[] = [
  {
    slug: 'fisheries-caviar',
    name: 'Fisheries & Caviar',
    nameAr: 'الثروة البحرية والكافيار',
    index: '01',
    tagline: 'Cold-water fish, shrimp and Caspian caviar',
    taglineAr: 'أسماك المياه الباردة والروبيان وكافيار بحر قزوين',
    intro:
      'Frozen whole fish and ready-to-cook cuts from Iran’s mountain springs and southern waters, alongside farmed shrimp, sturgeon meat and a graded caviar selection.',
    introAr:
      'أسماك كاملة مجمّدة وقطع جاهزة للطهي من الينابيع الجبلية والمياه الجنوبية في إيران، إلى جانب الروبيان المستزرع ولحم الحفش ومجموعة كافيار مصنّفة.',
    image: '/assets/images/atmosphere/division_fisheries_caviar_v2.webp',
    families: ['Frozen Fish', 'Shrimp', 'Caviar & Sturgeon'],
    familiesAr: ['أسماك مجمّدة', 'روبيان', 'كافيار وأسماك الحفش'],
  },
  {
    slug: 'dried-fruits-nuts',
    name: 'Dried Fruits & Nuts',
    nameAr: 'الفواكه المجففة والمكسرات',
    index: '02',
    tagline: 'Estahban figs, Iranian pistachios and orchard fruit',
    taglineAr: 'تين أستهبان والفستق الإيراني وفواكه البساتين',
    intro:
      'A dried-fruit and nut portfolio shaped by Iranian orchards: Mamai almonds, four pistachio varieties, Estahban figs in three styles, dried apricots and freeze-dried fruit.',
    introAr:
      'مجموعة من الفواكه المجففة والمكسرات من بساتين إيران: بادام مامایی، وأربعة أصناف من الفستق، وتين أستهبان بثلاثة أنواع، والمشمش المجفف والفواكه المجففة بالتجميد.',
    image: '/assets/images/atmosphere/division_dried_fruits_nuts_v2.webp',
    families: ['Nuts', 'Dried Fruits'],
    familiesAr: ['مكسرات', 'فواكه مجففة'],
  },
  {
    slug: 'saffron-speciality',
    name: 'Saffron & Speciality',
    nameAr: 'الزعفران والمنتجات الخاصة',
    index: '03',
    tagline: 'Qain saffron grades, barberry and Persian specialities',
    taglineAr: 'أصناف زعفران قائنات والزركش والمنتجات الفارسية الخاصة',
    intro:
      'Qain saffron in five presentations — from Super Negin to bunch — plus two barberry styles, organic saffron and traditional Persian gaz.',
    introAr:
      'زعفران قائنات بخمسة أشكال — من سوپر نگین إلى الدسته — إلى جانب نوعين من الزركش والزعفران العضوي والگز الفارسي التقليدي.',
    image: '/assets/images/atmosphere/division_saffron_speciality_v2.webp',
    families: ['Saffron', 'Specialities'],
    familiesAr: ['زعفران', 'منتجات خاصة'],
  },
  {
    slug: 'canned-processed-foods',
    name: 'Canned & Processed Foods',
    nameAr: 'الأغذية المعلبة والمصنعة',
    index: '04',
    tagline: 'Pastes, pickles, compotes, honey, biscuits and tuna',
    taglineAr: 'المعاجين والمخللات والكمبوت والعسل والبسكويت والتونة',
    intro:
      'Shelf-stable Iranian pantry lines for retail and food service: tomato and pomegranate pastes, pickles, compotes, honey, jam, biscuits, canned vegetables and tuna.',
    introAr:
      'منتجات مؤن إيرانية طويلة الصلاحية لتجارة التجزئة وخدمات الطعام: معجون الطماطم والرمان، المخللات، الكمبوت، العسل، المربى، البسكويت، الخضروات المعلبة والتونة.',
    image: '/assets/images/atmosphere/division_canned_processed_foods_v2.webp',
    families: ['Canned & Preserved'],
    familiesAr: ['معلبات ومحفوظات'],
  },
  {
    slug: 'juices-nectars',
    name: 'Juices & Nectars',
    nameAr: 'العصائر والرحيق',
    index: '05',
    tagline: 'Fruit juices and nectars in twenty expressions',
    taglineAr: 'عصائر ورحيق الفواكه بعشرين تعبيراً',
    intro:
      'A wide flavour range spanning citrus, orchard fruit, berries and tropical notes — juices and nectars prepared for retail packs, food service and private-label programmes.',
    introAr:
      'تشكيلة واسعة من النكهات تشمل الحمضيات وفواكه البساتين والتوت والفواكه الاستوائية — عصائر ورحيق مهيأة لعبوات التجزئة وخدمات الطعام وبرامج العلامة الخاصة.',
    image: '/assets/images/atmosphere/division_juices_nectars_v2.webp',
    families: ['Juices & Nectars'],
    familiesAr: ['عصائر ورحيق'],
  },
];

export const divisionBySlug = (slug: string) => DIVISIONS.find((d) => d.slug === slug);
