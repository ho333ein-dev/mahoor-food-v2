// Editorial content for the Mahoor Food v2 catalogue.
// Only verified facts from the existing website, the two official catalogues and the prototype dataset are used.
// Items that are still open with the client are listed in CLIENT_CONFIRMATION.md and never shown as facts on the site.

const generic = (family) => {
  const map = {
    'Frozen Fish': {
      processing:
        'Farmed fish is harvested, cleaned and frozen for export. The final cut, glazing and packing are confirmed for each order.',
      forms: ['Whole frozen', 'Gutted', 'Ready-to-cook cuts (head/tail options agreed per order)'],
      applications: ['Importers and distributors', 'Food service and hotels', 'Further processing'],
      packaging:
        'Bulk export cartons; white-label or custom label options are available. Pack size and labelling are agreed per quotation.',
      origin: 'Iran',
      storage: 'Keep frozen. Maintain the cold chain through storage, loading and delivery.',
      shelfLife: 'Confirmed for each production lot on the specification sheet.',
    },
    Shrimp: {
      processing:
        'Farmed shrimp are cleaned and frozen; peeling, deveining and vacuum packing follow the buyer’s agreed specification.',
      forms: ['Frozen', 'Peeled', 'Headless and tailless', 'Vacuum packed to the chosen size'],
      applications: ['Importers and distributors', 'Retail frozen cabinets', 'Food service'],
      packaging: 'Vacuum-packed frozen export formats; pack weight confirmed with the order.',
      origin: 'Iran',
      storage: 'Keep frozen. Maintain the cold chain through storage, loading and delivery.',
      shelfLife: 'Confirmed for each production lot on the specification sheet.',
    },
    'Caviar & Sturgeon': {
      processing:
        'Caviar is graded and packed under controlled conditions and is not heat-treated. Sturgeon meat is prepared from farmed fish.',
      forms: ['Caviar in sealed export packs', 'Frozen sturgeon meat'],
      applications: ['Gourmet retail', 'Food service', 'Gifting and luxury hospitality'],
      packaging: 'Sealed export formats; pack size and labelling are agreed per quotation.',
      origin: 'Iran',
      storage: 'Keep refrigerated or frozen as stated on the specification sheet.',
      shelfLife: 'Confirmed on the specification sheet; caviar is a perishable product.',
    },
    Nuts: {
      processing:
        'Orchard nuts are harvested, sorted and packed. Final grade, size and shell presentation are confirmed on the specification sheet.',
      forms: ['In-shell', 'Kernels', 'Bulk or retail-ready packs'],
      applications: ['Retail packs', 'Confectionery and pastry', 'Food manufacturing', 'Gifting'],
      packaging: 'Bulk export cartons or retail-ready packs; pack size confirmed per quotation.',
      origin: 'Iran',
      storage: 'Store in a cool, dry place away from direct sunlight.',
      shelfLife: 'Confirmed for each production lot on the specification sheet.',
    },
    'Dried Fruits': {
      processing:
        'Fruit is selected and dried under controlled conditions. Final moisture, grade and sorting are confirmed on the specification sheet.',
      forms: ['Dried whole fruit', 'Sorted export grades', 'Retail-ready packs'],
      applications: ['Retail packs', 'Food manufacturing', 'Confectionery', 'Horeca and breakfast service'],
      packaging: 'Bulk export cartons or retail-ready packs; pack size confirmed per quotation.',
      origin: 'Iran',
      storage: 'Store in a cool, dry place away from direct sunlight.',
      shelfLife: 'Confirmed for each production lot on the specification sheet.',
    },
    Saffron: {
      processing:
        'Saffron is hand-harvested and graded by stigma presentation. Each lot is packed to protect the threads from light and moisture.',
      forms: ['Super Negin', 'Negin', 'Pushal', 'Bunch (Dasteh)', 'Organic line'],
      applications: ['Retail and gifting', 'Food service', 'Confectionery, pastry and beverages'],
      packaging: 'Sealed, light-protected export packs; pack size confirmed per quotation.',
      origin: 'Qain, South Khorasan, Iran',
      storage: 'Store in a cool, dry place, away from light and moisture.',
      shelfLife: 'Confirmed for each lot and pack format on the specification sheet.',
    },
    Specialities: {
      processing:
        'Prepared in traditional formats; final sorting, moisture and packing are confirmed on the specification sheet.',
      forms: ['Dried barberry', 'Traditional confectionery'],
      applications: ['Retail packs', 'Food service', 'Confectionery and gifting'],
      packaging: 'Retail or bulk packs; pack size confirmed per quotation.',
      origin: 'Iran',
      storage: 'Store in a cool, dry place away from sunlight.',
      shelfLife: 'Confirmed for each production lot on the specification sheet.',
    },
    'Canned & Preserved': {
      processing:
        'Prepared from selected raw material and preserved according to the product type. Process parameters are confirmed on the specification sheet.',
      forms: ['Cans', 'Glass jars', 'Bulk catering packs'],
      applications: ['Retail', 'Food service', 'Catering', 'Private label'],
      packaging: 'Retail or bulk formats; pack size and labelling are confirmed per quotation.',
      origin: 'Iran',
      storage: 'Store in a cool, dry place. Refrigerate after opening where the label requires it.',
      shelfLife: 'Confirmed on the pack and specification sheet.',
    },
    'Juices & Nectars': {
      processing:
        'Prepared from fruit juice, purée or concentrate to the agreed recipe. Pasteurisation and pack format are confirmed per order.',
      forms: ['Fruit juice', 'Fruit nectar', 'Bottles, cartons or bulk'],
      applications: ['Retail', 'Food service and HoReCa', 'Private label'],
      packaging: 'Bottles, cartons or bulk; pack format confirmed per quotation.',
      origin: 'Iran',
      storage: 'Store in a cool, dry place. Refrigerate after opening.',
      shelfLife: 'Confirmed on the specification sheet and pack.',
    },
  };
  return map[family] || map['Canned & Preserved'];
};

const arFamily = {
  'Frozen Fish': {
    body: 'يُنتَج هذا المنتج ضمن خط الأسماك المجمّدة لدى ماهور فود، ويناسب المستوردين وموزّعي التجزئة وقطاع الضيافة. تُحدَّد الدرجة والحجم والتقطيع النهائي في ورقة المواصفات المرفقة بكل طلب.',
    forms: 'أسماك كاملة مجمّدة، منظّفة، وقطع جاهزة للطهي',
    apps: 'الاستيراد والتوزيع، خدمات الطعام، التصنيع الغذائي',
    packaging: 'كراتين تصدير بالجملة؛ تتوفر خيارات الملصق الأبيض أو الملصق الخاص.',
    storage: 'يُحفظ مجمّداً مع الحفاظ على سلسلة التبريد حتى التسليم.',
  },
  Shrimp: {
    body: 'روبيان مستزرع من إيران، يُنظَّف ويُجمَّد ثم يُعبَّأ وفق المواصفات المتفق عليها. تتوفر خيارات التقشير وإزالة الرأس والذيل والتعبئة بالتفريغ.',
    forms: 'روبيان مجمّد، مقشّر، بدون رأس وذيل، معبّأ بالتفريغ',
    apps: 'الاستيراد والتوزيع، قطاع التجزئة، خدمات الطعام',
    packaging: 'عبوات تصدير مجمّدة بالتفريغ؛ يُحدَّد الوزن لكل طلب.',
    storage: 'يُحفظ مجمّداً مع الحفاظ على سلسلة التبريد.',
  },
  'Caviar & Sturgeon': {
    body: 'يُصنَّف الكافيار ويُعبَّأ ضمن ظروف مضبوطة، ولا يخضع للمعالجة الحرارية. أما لحم الحفش فيُجهَّز من أسماك مستزرعة.',
    forms: 'كافيار في عبوات تصدير محكمة، لحم حفش مجمّد',
    apps: 'التجزئة الفاخرة، خدمات الطعام، الهدايا والضيافة',
    packaging: 'عبوات تصدير محكمة؛ يُحدَّد الحجم والملصق لكل طلب.',
    storage: 'يُحفظ مبرّداً أو مجمّداً حسب ورقة المواصفات.',
  },
  Nuts: {
    body: 'تُقطف المكسرات وتُفرز وتُعبَّأ بعناية. تُحدَّد الدرجة والحجم وشكل القشرة في ورقة المواصفات الخاصة بكل شحنة.',
    forms: 'بقشرها، لبّ، عبوات بالجملة أو جاهزة للتجزئة',
    apps: 'التجزئة، الحلويات والمعجنات، التصنيع الغذائي، الهدايا',
    packaging: 'كراتين تصدير بالجملة أو عبوات تجزئة؛ يُحدَّد الحجم لكل طلب.',
    storage: 'يُحفظ في مكان بارد وجاف بعيداً عن أشعة الشمس المباشرة.',
  },
  'Dried Fruits': {
    body: 'تُختار الفواكه وتُجفَّف ضمن ظروف مضبوطة. تُحدَّد نسبة الرطوبة والدرجة والفرز النهائي في ورقة المواصفات.',
    forms: 'فواكه مجففة كاملة، درجات تصدير مفروزة، عبوات جاهزة للتجزئة',
    apps: 'التجزئة، التصنيع الغذائي، الحلويات، قطاع الضيافة',
    packaging: 'كراتين تصدير بالجملة أو عبوات تجزئة؛ يُحدَّد الحجم لكل طلب.',
    storage: 'يُحفظ في مكان بارد وجاف بعيداً عن أشعة الشمس المباشرة.',
  },
  Saffron: {
    body: 'يُقطف الزعفران يدوياً ويُصنَّف حسب شكل الخيوط. تُعبَّأ كل دفعة لحماية الخيوط من الضوء والرطوبة.',
    forms: 'سوبر نگین، نگین، پوشال، دسته، وخط عضوي',
    apps: 'التجزئة والهدايا، خدمات الطعام، الحلويات والمشروبات',
    packaging: 'عبوات تصدير محكمة واقية من الضوء؛ يُحدَّد الحجم لكل طلب.',
    storage: 'يُحفظ في مكان بارد وجاف بعيداً عن الضوء والرطوبة.',
  },
  Specialities: {
    body: 'يُجهَّز المنتج وفق الأشكال التقليدية، وتُحدَّد الدرجة والرطوبة والتعبئة النهائية في ورقة المواصفات.',
    forms: 'زركش مجفف، حلويات تقليدية',
    apps: 'التجزئة، خدمات الطعام، الحلويات والهدايا',
    packaging: 'عبوات تجزئة أو بالجملة؛ يُحدَّد الحجم لكل طلب.',
    storage: 'يُحفظ في مكان بارد وجاف بعيداً عن الضوء.',
  },
  'Canned & Preserved': {
    body: 'يُحضَّر المنتج من مواد أولية مختارة ويُحفظ حسب نوعه. تُحدَّد معايير التصنيع في ورقة المواصفات.',
    forms: 'علب، برطمانات زجاجية، عبوات catering بالجملة',
    apps: 'التجزئة، خدمات الطعام، التموين، العلامة الخاصة',
    packaging: 'عبوات تجزئة أو بالجملة؛ يُحدَّد الحجم والملصق لكل طلب.',
    storage: 'يُحفظ في مكان بارد وجاف. يُبرَّد بعد الفتح حسب ما يقتضيه الملصق.',
  },
  'Juices & Nectars': {
    body: 'يُحضَّر المنتج من عصير الفاكهة أو الهريس أو المركّز وفق الوصفة المتفق عليها. تُحدَّد البسترة وشكل العبوة لكل طلب.',
    forms: 'عصير فاكهة، رحيق فاكهة، عبوات زجاجية أو كرتونية أو بالجملة',
    apps: 'التجزئة، خدمات الطعام والضيافة، العلامة الخاصة',
    packaging: 'عبوات زجاجية أو كرتونية أو بالجملة؛ يُحدَّد الشكل لكل طلب.',
    storage: 'يُحفظ في مكان بارد وجاف. يُبرَّد بعد الفتح.',
  },
};

export const OVERRIDES = {
  // ---------------------------------------------------------------- Fisheries
  beluga: {
    featured: false,
    short: 'Whole frozen beluga sturgeon from northern Iran, presented as a culinary centrepiece.',
    body: [
      'Beluga is the large sturgeon of the Caspian basin and one of the most recognisable fish in Iranian cuisine. The line is sourced from farms in northern Iran, where the fish is raised for its delicate, firm flesh.',
      'Mahoor Food supplies the fish as a ready-to-cook frozen product, gutted and without head or tail, in weights from 7 to 20 kg. White-label and custom-label options are available for importers and food-service programmes.',
    ],
    chars: ['Firm, delicate sturgeon flesh', 'Gutted, without head and tail', 'Weights from 7 to 20 kg', 'White-label or custom label'],
    forms: ['Ready-to-cook frozen beluga, gutted, headless and tailless'],
    origin: 'Northern Iran',
  },
  salmon: {
    featured: true,
    short: 'Farmed Iranian salmon raised in the cold mountain springs of Chaharmahal & Bakhtiari.',
    body: [
      'Our salmon is farmed in Chaharmahal & Bakhtiari — the “Roof of Iran” — where the Sardab spring provides a steady 5–7 °C water temperature all year. That cold, consistent water is what gives the fish its firm texture and clean, rich flavour.',
      'The salmon is derived from Norwegian stock and supplied whole frozen or as a ready-to-cook, gutted fish with head and tail options. Whole fish are typically 2–3 kg. White-label and custom labels are available for your market.',
    ],
    chars: ['Cold spring water at 5–7 °C', 'Norwegian-derived stock', 'Whole fish typically 2–3 kg', 'Whole frozen or gutted ready-to-cook'],
    forms: ['Whole frozen salmon', 'Gutted, with or without head and tail', 'White-label or custom-label packs'],
    origin: 'Chaharmahal & Bakhtiari, Iran',
  },
  seabass: {
    short: 'Farmed seabass from the clean waters of the Persian Gulf, supplied whole or ready-to-cook.',
    body: [
      'Seabass is a boneless fish with white, delicate flesh and a clean, mild flavour, well suited to high-volume food service and retail.',
      'Our seabass is farmed in the Persian Gulf and supplied whole frozen or as a ready-to-cook fish, gutted with or without head and tail. White-label and custom labels are available.',
    ],
    chars: ['Boneless, white flesh', 'Mild, delicate flavour', 'Suitable for grilling and pan-frying', 'White-label available'],
    forms: ['Whole frozen seabass', 'Gutted, with or without head and tail'],
    origin: 'Persian Gulf, Iran',
  },
  trout: {
    short: 'Farmed rainbow trout raised in the cold spring water of Chaharmahal & Bakhtiari.',
    body: [
      'Our trout is farmed in Chaharmahal & Bakhtiari using mountain spring water, which gives the fish a clean flavour and firm pink flesh.',
      'Trout is supplied whole frozen or as a ready-to-cook fish, gutted with or without head and tail, in white-label or custom-label packaging for importers and food-service buyers.',
    ],
    chars: ['Cold-water farmed trout', 'Firm pink flesh', 'Whole or gutted', 'White-label and custom label'],
    forms: ['Whole frozen trout', 'Gutted, with or without head and tail'],
    origin: 'Chaharmahal & Bakhtiari, Iran',
  },
  'vannamei-shrimp': {
    featured: true,
    short: 'Farmed Vannamei shrimp, peeled, headless and frozen for export programmes.',
    body: [
      'Vannamei (Litopenaeus vannamei) is the western white shrimp: a mild, sweet shrimp with a firm bite and a clean colour. It is one of the most widely traded farmed shrimp in the world and a reliable line for retail and food service.',
      'Our shrimp is farmed in Iran, cleaned and frozen as peeled, headless and tailless shrimp. Vacuum packing follows your chosen size and pack weight; product sizes and carton details are confirmed in the quotation.',
    ],
    chars: ['Litopenaeus vannamei', 'Peeled, headless and tailless', 'Frozen and vacuum packed', 'Sizes matched to your order'],
    forms: ['Frozen peeled shrimp', 'Headless and tailless', 'Vacuum packed to order'],
    origin: 'Iran',
  },
  'beluga-caviar-red-caviar': {
    featured: true,
    short: 'A caviar pairing: prized Beluga pearls alongside ruby-red salmon caviar.',
    body: [
      'Our caviar selection brings together Beluga — known as the most precious and exquisite caviar in the world, with a unique taste and eye-catching dark pearls — and red caviar sourced from raised salmon.',
      'Both caviars are supplied in sealed export formats. Pack size, labelling and the health and origin documents required for your destination are confirmed with the quotation.',
    ],
    chars: ['Beluga caviar pearls', 'Red salmon caviar', 'Sealed export packs', 'Handled as a high-value chilled/frozen line'],
    forms: ['Beluga caviar', 'Red caviar', 'Combined range'],
    applications: ['Gourmet retail', 'Food service', 'Luxury gifting'],
    origin: 'Iran',
  },
  'sturgeon-meat': {
    short: 'Fresh-quality frozen sturgeon meat from farmed Iranian sturgeon.',
    body: [
      'Alongside caviar, the meat of the sturgeon is one of the most prized delicacies of the Caspian basin. The catalogue presents fresh, high-quality sturgeon meat from farmed species including the elephant fish and ozonbrun.',
      'The meat is supplied frozen for food service and specialist retail. Cut, packing and documentation are agreed in the quotation.',
    ],
    chars: ['Farmed sturgeon species', 'Ivory-pink flesh', 'Frozen export format', 'Suitable for premium food service'],
    forms: ['Frozen sturgeon meat'],
    origin: 'Iran',
  },
  'caviar-tiger-sevruga': {
    short: 'Tiger (Sevruga) caviar: the popular, finely flavoured caviar at a more accessible price than Beluga.',
    body: [
      'Tiger (Sevruga) caviar is one of the most popular caviars on the world market. Its smaller pearls carry a distinct, balanced flavour and a more accessible price point than Beluga.',
      'It is presented in sealed export packs for gourmet retail, hospitality and gifting.',
    ],
    chars: ['Fine Sevruga pearls', 'Popular international style', 'More accessible price position than Beluga', 'Sealed export packs'],
    forms: ['Sealed caviar packs'],
    origin: 'Iran',
  },
  'caviar-siberian': {
    short: 'Siberian caviar with a mild taste and clear, clean appearance.',
    body: [
      'Siberian caviar has a mild taste and a clear, clean appearance. Its balanced profile and accessible price make it a practical entry point for buyers new to the caviar category.',
      'Supplied in sealed export packs with product and origin documents confirmed for your market.',
    ],
    chars: ['Mild flavour', 'Clear, clean appearance', 'Accessible price position', 'Sealed export packs'],
    forms: ['Sealed caviar packs'],
    origin: 'Iran',
  },
  'caviar-ozonbrun': {
    short: 'Ozonbrun caviar, an alternative sturgeon caviar from the Iranian Caspian range.',
    body: [
      'Ozonbrun caviar completes our caviar range, alongside Beluga, Tiger (Sevruga) and Siberian. It offers buyers another Iranian sturgeon origin to compare on flavour, colour and price.',
      'Packed in sealed export formats; specifications and documents are confirmed per order.',
    ],
    chars: ['Iranian sturgeon caviar', 'Dark pearl colour', 'Sealed export packs', 'Alternative to Beluga and Sevruga'],
    forms: ['Sealed caviar packs'],
    origin: 'Iran',
  },

  // ------------------------------------------------------------- Dried fruits
  'mamai-almonds': {
    featured: true,
    short: 'Mamai almonds: large kernels, bright colour and a naturally sweet taste.',
    body: [
      'Mamai almonds are a premium Iranian almond, selected for their large kernels, bright colour and naturally sweet flavour. The catalogue notes a high kernel-to-skin ratio and carefully controlled moisture, which supports shelf life and eating quality.',
      'Supplied in bulk export cartons or retail-ready packs; grading and pack sizes are confirmed in the quotation.',
    ],
    chars: ['Large almond kernels', 'Bright, uniform colour', 'Naturally sweet taste', 'Carefully controlled moisture'],
    forms: ['In-shell', 'Kernels', 'Retail packs'],
    origin: 'Iran',
  },
  'pistachio-akbari': {
    short: 'Akbari pistachios: long, almond-shaped nuts with bright green kernels.',
    body: [
      'Akbari is one of the most popular Iranian pistachio varieties: elongated and almond-shaped, easy to peel, with a bright green kernel and an exceptional taste. It is grown in Iran and recognised for its stylish appearance.',
      'Available in-shell in grades such as long/jumbo. Grade, size and pack weight are confirmed in the quotation.',
    ],
    chars: ['Long, almond-shaped nut', 'Bright green kernel', 'Easy to peel', 'Popular gifting and retail variety'],
    forms: ['In-shell', 'Long / jumbo grades', 'Retail or bulk packs'],
    origin: 'Iran',
  },
  'pistachio-ahmad-aghaei': {
    short: 'Ahmad Aghaei pistachios: long kernels with a pleasant sweetness and aromatic finish.',
    body: [
      'Ahmad Aghaei is known as a long Iranian pistachio, valued for its pleasant sweetness and hearty aroma. The slim, elongated nut opens well and is a favourite in premium retail and gifting.',
      'Available in-shell; grades and packing are confirmed per order.',
    ],
    chars: ['Long, slender kernel', 'Pleasant sweetness', 'Aromatic profile', 'Premium retail variety'],
    forms: ['In-shell', 'Retail or bulk packs'],
    origin: 'Iran',
  },
  'pistachio-kole-kochi-kaleh-ghouchi': {
    short: 'Kole Kochi (Kaleh Ghouchi) pistachios: jumbo nuts with a full kernel.',
    body: [
      'Kole Kochi — also written Kaleh Ghouchi — is a jumbo Iranian pistachio with a full kernel and a wonderful taste. Its broad, well-filled shell makes it one of the most visually generous nuts in the range.',
      'Available in-shell; jumbo grade and pack weights are confirmed in the quotation.',
    ],
    chars: ['Jumbo size', 'Full, plump kernel', 'Wide split shell', 'Premium gifting presentation'],
    forms: ['In-shell', 'Jumbo grade', 'Retail or bulk packs'],
    origin: 'Iran',
  },
  'pistachio-fandoghi': {
    short: 'Fandoghi pistachios: the classic round Iranian pistachio.',
    body: [
      'Fandoghi is the classic round Iranian pistachio, recognisable by its rounder shell and sweet, nutty kernel. It is a dependable everyday variety for retail, confectionery and food manufacturing.',
      'Available in-shell or as kernels; grades and packing are confirmed per order.',
    ],
    chars: ['Round nut shape', 'Sweet, nutty kernel', 'Versatile everyday variety', 'Retail, confectionery and food manufacturing'],
    forms: ['In-shell', 'Kernels', 'Retail or bulk packs'],
    origin: 'Iran',
  },
  'estahban-dried-figs-black': {
    featured: true,
    short: 'Black Estahban figs, dried under controlled heat for a rich, syrupy sweetness.',
    body: [
      'Estahban, in Fars province, is known for its figs. The black fig is the darkest and most intensely sweet of the three styles in our range, with a wrinkled skin and soft, seed-filled centre.',
      'The catalogue describes a controlled drying process at 65–70 °C and 25–30% relative humidity, bringing internal moisture below 18% to inhibit microbial growth. The result is a rich, syrupy fig for retail, gifting and food manufacturing.',
    ],
    chars: ['Estahban origin', 'Dark wrinkled skin', 'Soft, seed-filled centre', 'Controlled drying at 65–70 °C'],
    forms: ['Dried whole figs', 'Retail or bulk packs'],
    origin: 'Estahban, Fars, Iran',
  },
  'estahban-dried-figs-three-season-yellow': {
    short: 'Three-season yellow Estahban figs, golden and gently sweet.',
    body: [
      'The three-season yellow fig is picked across the season and dried to a golden, honeyed colour. It is rounder and lighter in flavour than the black fig, with a soft bite and a naturally sweet finish.',
      'Dried under controlled conditions (65–70 °C, 25–30% RH) to below 18% internal moisture, then sorted for export.',
    ],
    chars: ['Golden yellow colour', 'Round, open calyx', 'Gentle sweetness', 'Sorted for export'],
    forms: ['Dried whole figs', 'Retail or bulk packs'],
    origin: 'Estahban, Fars, Iran',
  },
  'estahban-dried-figs-pear': {
    short: 'Pear-shaped Estahban figs — elongated, pale golden and delicate.',
    body: [
      'The pear fig takes its name from its elongated shape. It is pale golden with a thin, tender skin and a delicate sweetness, making it a distinctive addition to a dried-fruit platter or gift pack.',
      'Dried under controlled conditions and sorted for export; pack sizes confirmed in the quotation.',
    ],
    chars: ['Elongated pear shape', 'Pale golden skin', 'Delicate sweetness', 'Distinctive gifting fruit'],
    forms: ['Dried whole figs', 'Retail or bulk packs'],
    origin: 'Estahban, Fars, Iran',
  },
  'dried-apricots': {
    short: 'Sun-coloured dried apricots with a natural sweet-tart flavour.',
    body: [
      'Our dried apricots are prepared from selected Iranian apricots using traditional and modern drying methods. They keep a vivid orange colour, a soft bite and a natural sweet-tart flavour.',
      'The catalogue notes careful health testing and international standards. Available in retail packs or bulk cartons; grade and moisture are confirmed on the specification sheet.',
    ],
    chars: ['Vivid orange colour', 'Soft bite', 'Sweet-tart flavour', 'Traditional and modern drying'],
    forms: ['Dried apricot halves', 'Retail or bulk packs'],
    origin: 'Iran',
  },
  'freeze-dried-fruit-incl-dried-kiwi': {
    short: 'Freeze-dried fruit, including dried kiwi — crisp, light and intensely fruity.',
    body: [
      'Freeze-drying removes water from the fruit by sublimation, preserving the cellular structure and keeping the flavour bright. The range includes freeze-dried kiwi alongside other fruit pieces.',
      'The catalogue notes that freeze-drying preserves vitamins, antioxidants and minerals, and that dried kiwi can retain up to twice the vitamin C of fresh kiwi. Ideal for retail snacking, breakfast cereals, confectionery and food manufacturing.',
    ],
    chars: ['Freeze-dried, not heat-dried', 'Crisp texture and concentrated flavour', 'Includes dried kiwi', 'Retail snacking and food manufacturing'],
    forms: ['Freeze-dried fruit pieces', 'Retail or bulk packs'],
    origin: 'Iran',
  },

  // --------------------------------------------------------------- Saffron
  'qain-saffron-super-negin': {
    featured: true,
    short: 'Qain Super Negin saffron: long, uniform crimson stigmas — the highest-grade presentation.',
    body: [
      'Super Negin is the most prestigious saffron grade: long, uniform stigmas with a deep crimson colour and a high crocin reading. The threads are hand-harvested and graded in Qain, South Khorasan, a historic saffron-growing region.',
      'The catalogue presents Super Negin as the most expensive and best grade, with longer, more uniform stigmas and higher crocin. Packed in light-protected export formats for retail, gifting and food service.',
    ],
    chars: ['Long, uniform stigmas', 'Deep crimson colour', 'High crocin content', 'Hand-harvested in Qain'],
    forms: ['Super Negin threads', 'Retail, gifting and bulk packs'],
    origin: 'Qain, South Khorasan, Iran',
  },
  'qain-saffron-negin': {
    short: 'Qain Negin saffron: high quality second only to Super Negin.',
    body: [
      'Negin saffron is known for its very high quality and is considered the best grade after Super Negin. The threads are vivid red with a strong aroma and clean, uniform appearance.',
      'Sourced from Qain and packed in sealed, light-protected formats.',
    ],
    chars: ['Very high quality', 'Second grade after Super Negin', 'Vivid red threads', 'Strong natural aroma'],
    forms: ['Negin threads', 'Retail, gifting and bulk packs'],
    origin: 'Qain, South Khorasan, Iran',
  },
  'qain-saffron-pushal': {
    short: 'Qain Pushal saffron: stigma with its lower style attached, a balanced value grade.',
    body: [
      'Pushal saffron is a combination of the red stigma and its lower parts. Its quality sits after Negin, with a more accessible price point while retaining the colour and aroma that make Iranian saffron distinctive.',
      'A practical grade for food service, confectionery and retail packs where colour and value are balanced.',
    ],
    chars: ['Stigma with lower style attached', 'Quality after Negin', 'More accessible price', 'Good colour yield'],
    forms: ['Pushal threads', 'Retail and bulk packs'],
    origin: 'Qain, South Khorasan, Iran',
  },
  'qain-saffron-bunch-dasteh': {
    short: 'Qain saffron in traditional bunch (Dasteh) form, with stigma and cream attached.',
    body: [
      'Bunch — or Dasteh — saffron is a traditional presentation: a small tied bundle combining the stigma and the cream-coloured style. The appearance is irregular, which is part of its artisan character.',
      'It is a culturally recognisable format for traditional markets, gifting and specialty retail.',
    ],
    chars: ['Traditional tied bunch', 'Stigma and cream combined', 'Irregular artisan appearance', 'Traditional market and gifting format'],
    forms: ['Tied bunches (Dasteh)'],
    origin: 'Qain, South Khorasan, Iran',
  },
  'organic-saffron': {
    short: 'Organic saffron from Qain, grown for clean-label and premium retail lines.',
    body: [
      'Our organic saffron line follows the same hand-harvesting and grading discipline as the rest of the Qain range. It is positioned for clean-label, premium and specialist retail.',
      'Ask our team for the current organic certification documents for your destination market. Packing and grading are confirmed in the quotation.',
    ],
    chars: ['Organic line', 'Hand-harvested in Qain', 'Clean-label positioning', 'Certification documents on request'],
    forms: ['Threads', 'Retail and gifting packs'],
    origin: 'Qain, South Khorasan, Iran',
  },
  'barberry-puffy-pofaki': {
    short: 'Puffy (Pofaki) barberry: light in colour, airy and gently sour.',
    body: [
      'Puffy barberry — Pofaki — is the light-coloured, airy dried barberry. It has a delicate sourness and a soft texture, making it a favourite for Persian rice dishes and stuffing.',
      'Supplied sorted in retail or bulk packs.',
    ],
    chars: ['Light colour', 'Puffy, airy texture', 'Gently sour', 'Traditional Persian savoury use'],
    forms: ['Dried barberry', 'Retail or bulk packs'],
    origin: 'Iran',
  },
  'barberry-shiny-red-anari': {
    short: 'Shiny red (Anari) barberry: deep ruby colour with a pronounced sourness.',
    body: [
      'Anari barberry is the dark, shiny red barberry with a pronounced sour taste. Its deep colour gives rice, stews and stuffings a vivid ruby finish.',
      'Sorted and packed for retail and food service; moisture and pack weights are confirmed per order.',
    ],
    chars: ['Deep ruby colour', 'Glossy skin', 'Pronounced sourness', 'Strong colour in cooked dishes'],
    forms: ['Dried barberry', 'Retail or bulk packs'],
    origin: 'Iran',
  },
  'persian-gaz': {
    short: 'Traditional Persian gaz confection, a classic expression of Isfahan’s sweet craft.',
    body: [
      'Persian gaz is a traditional confection associated with Isfahan, made with pistachio and natural flavourings. It is a recognisable gift and retail line for Middle Eastern and international specialty stores.',
      'Available in retail formats; recipe, format and pack weights are confirmed in the quotation.',
    ],
    chars: ['Traditional Persian confection', 'Pistachio-based', 'Gifting and specialty retail', 'Isfahan sweet tradition'],
    forms: ['Retail packs', 'Gift formats'],
    origin: 'Iran',
  },

  // ------------------------------------------------------- Canned & Preserved
  'tomato-paste': {
    featured: true,
    short: 'Concentrated tomato paste made from selected ripe Iranian tomatoes.',
    body: [
      'Our tomato paste is made from selected Iranian tomatoes, cooked down to a deep red, concentrated paste. It gives body, colour and acidity to sauces, stews, soups and ready meals.',
      'Supplied in retail jars or bulk catering/canning formats. Brix, salt content and pack size are confirmed on the specification sheet.',
    ],
    chars: ['Deep red colour', 'Concentrated tomato flavour', 'Selected Iranian tomatoes', 'Retail and bulk formats'],
    forms: ['Cans', 'Jars', 'Bulk catering packs'],
    origin: 'Iran',
  },
  'pomegranate-paste': {
    featured: true,
    short: 'Traditional pomegranate paste — dark, tangy and deeply fruity.',
    body: [
      'Pomegranate paste is a cornerstone of Persian cooking, made by reducing pomegranate juice into a dark, glossy, tangy paste. It is essential to dishes such as fesenjan and adds depth to marinades, glazes and sauces.',
      'Supplied in retail jars or bulk formats. Acidity, concentration and pack size are confirmed in the specification sheet.',
    ],
    chars: ['Dark, glossy paste', 'Tangy pomegranate flavour', 'Traditional Persian pantry staple', 'Retail and bulk formats'],
    forms: ['Jars', 'Bulk packs'],
    origin: 'Iran',
  },
  'pickles-cucumber': {
    short: 'Crunchy pickled cucumbers in the traditional Iranian style.',
    body: [
      'Our pickled cucumbers are prepared in the traditional Iranian way, keeping a firm crunch and a savoury, tangy brine. They are a familiar accompaniment to grilled meats, rice and sandwiches.',
      'Packed in retail jars or catering formats; brine recipe and pack weights are confirmed per order.',
    ],
    chars: ['Firm, crunchy texture', 'Tangy traditional brine', 'Ready-to-serve accompaniment', 'Retail and catering packs'],
    forms: ['Glass jars', 'Catering packs'],
    origin: 'Iran',
  },
  'pickles-by-the-litre': {
    short: 'Pickled cucumbers by the litre, a practical format for food service.',
    body: [
      'The litre format is designed for restaurants, catering kitchens and family tables: the same traditional pickled cucumber in a larger, easy-to-spoon jar.',
      'Available in catering pack sizes; brine and pack details are confirmed in the quotation.',
    ],
    chars: ['Traditional pickled cucumber', 'Litre format', 'Food-service friendly', 'Tangy, crunchy profile'],
    forms: ['Litre jars', 'Catering packs'],
    origin: 'Iran',
  },
  'mixed-pickles': {
    short: 'Mixed pickles: vegetables preserved in a spiced, tangy brine.',
    body: [
      'Mixed pickles bring together a colourful medley of vegetables in a spiced, tangy brine. The mix adds crunch and acidity to cheese boards, sandwiches, grilled dishes and appetiser plates.',
      'Available in retail jars and catering packs; vegetable mix and pack sizes are confirmed per order.',
    ],
    chars: ['Mixed vegetable medley', 'Crunchy texture', 'Tangy spiced brine', 'Retail and catering formats'],
    forms: ['Glass jars', 'Catering packs'],
    origin: 'Iran',
  },
  'pickled-pepper': {
    short: 'Pickled peppers with a clean chilli heat and bright acidity.',
    body: [
      'Pickled peppers deliver a gentle, clean heat and a bright acidic finish. They are a useful garnish and ingredient for sandwiches, pizzas, salads and mezze.',
      'Packed in retail jars or catering formats; heat level and pack size confirmed per order.',
    ],
    chars: ['Clean chilli heat', 'Bright acidity', 'Whole or sliced peppers', 'Retail and catering packs'],
    forms: ['Glass jars', 'Catering packs'],
    origin: 'Iran',
  },
  'pickled-garlic': {
    short: 'Pickled garlic cloves: mellow, savoury and ready to use.',
    body: [
      'Pickled garlic takes the sharp edge off fresh garlic, leaving mellow, savoury cloves that are ready to eat. It pairs with cured meats, olives and cheese, and adds depth to dressings.',
      'Supplied in retail jars and catering packs; brine and pack weights are confirmed per order.',
    ],
    chars: ['Mellow pickled cloves', 'Savoury, tangy brine', 'Ready to eat', 'Retail and catering packs'],
    forms: ['Glass jars', 'Catering packs'],
    origin: 'Iran',
  },
  honey: {
    short: 'Natural Iranian honey, supplied in retail or bulk formats.',
    body: [
      'Our honey is sourced from Iranian producers and supplied as a natural sweetener for retail, food service and food manufacturing. Its floral origin and moisture are confirmed for each lot.',
      'Available in jars or bulk containers; packaging and labelling are agreed in the quotation.',
    ],
    chars: ['Natural honey', 'Iranian origin', 'Retail jars or bulk', 'Lot-specific specification'],
    forms: ['Glass jars', 'Bulk containers'],
    origin: 'Iran',
  },
  jam: {
    short: 'Fruit jam made with Iranian fruit for breakfast and pastry use.',
    body: [
      'Our fruit jam is made with selected Iranian fruit for a bright, sweet spread. It is suited to breakfast service, pastry fillings and retail packs.',
      'Available in glass jars or catering formats; fruit variety and pack weights are confirmed per order.',
    ],
    chars: ['Fruit jam', 'Breakfast and pastry use', 'Retail jars or catering', 'Iranian fruit'],
    forms: ['Glass jars', 'Catering packs'],
    origin: 'Iran',
  },
  'wafer-biscuit': {
    short: 'Crisp wafer biscuits for retail and food service.',
    body: [
      'Our wafer biscuits are light, crisp and layered, designed for retail packs, tea service and vending. They are a dependable shelf-stable line for distributors.',
      'Available in retail packs or bulk; flavours and pack format are confirmed in the quotation.',
    ],
    chars: ['Light, crisp layers', 'Shelf-stable', 'Retail and food-service formats', 'Private-label capable'],
    forms: ['Retail packs', 'Bulk cartons'],
    origin: 'Iran',
  },
  biscuit: {
    short: 'Classic baked biscuits for retail and tea service.',
    body: [
      'Our biscuits are baked for a crisp bite and a clean, buttery finish, making them a familiar companion for tea and coffee. They are supplied for retail and food-service channels.',
      'Pack formats and flavour options are confirmed in the quotation.',
    ],
    chars: ['Crisp baked texture', 'Tea and coffee pairing', 'Retail and food-service packs', 'Private-label capable'],
    forms: ['Retail packs', 'Bulk cartons'],
    origin: 'Iran',
  },
  'creamy-biscuit': {
    short: 'Cream-filled biscuits with a soft centre and a crisp shell.',
    body: [
      'Creamy biscuits pair a crisp baked shell with a smooth cream filling. They are a popular retail snack and a useful line for distributors serving convenience and grocery channels.',
      'Available in retail packs; cream flavour and pack sizes are confirmed per order.',
    ],
    chars: ['Crisp shell, soft cream centre', 'Retail snack format', 'Shelf-stable', 'Private-label capable'],
    forms: ['Retail packs', 'Bulk cartons'],
    origin: 'Iran',
  },
  'canned-tuna': {
    short: 'Canned tuna for retail and food service, prepared from selected tuna.',
    body: [
      'Our canned tuna is prepared from selected tuna and packed for retail and food-service use. It is a convenient protein for salads, sandwiches, pasta and rice dishes.',
      'Available in cans or catering packs; packing medium (oil, brine or water), chunk style and pack weights are confirmed in the quotation.',
    ],
    chars: ['Selected tuna', 'Shelf-stable can format', 'Retail and catering packs', 'Packing medium confirmed per order'],
    forms: ['Cans', 'Catering packs'],
    origin: 'Iran',
  },
  'beans-with-mushroom': {
    short: 'Canned beans with mushrooms in a savoury sauce.',
    body: [
      'Beans with mushroom is a ready-to-heat pantry line combining beans and mushrooms in a savoury sauce. It works as a quick side dish, a base for stews or a store-cupboard staple.',
      'Supplied in retail cans or catering formats; recipe and pack weights are confirmed per order.',
    ],
    chars: ['Beans and mushrooms', 'Ready-to-heat', 'Shelf-stable', 'Retail and catering packs'],
    forms: ['Cans', 'Catering packs'],
    origin: 'Iran',
  },
  'mixed-vegetables': {
    short: 'Canned mixed vegetables, picked for colour and crunch.',
    body: [
      'Our mixed vegetables combine a colourful selection of vegetables in a light brine, ready to heat or add to soups, stews and rice dishes.',
      'Available in retail cans or catering packs; vegetable mix and pack weights are confirmed per order.',
    ],
    chars: ['Colourful vegetable mix', 'Light brine', 'Ready-to-heat', 'Retail and catering packs'],
    forms: ['Cans', 'Catering packs'],
    origin: 'Iran',
  },
  'canned-peas': {
    short: 'Canned green peas, tender and ready to serve.',
    body: [
      'Our canned peas are tender green peas packed in a light brine, ready to drain and serve. They are a practical store-cupboard vegetable for retail and food service.',
      'Available in retail cans or catering packs; pack sizes are confirmed in the quotation.',
    ],
    chars: ['Tender green peas', 'Light brine', 'Ready to drain and serve', 'Retail and catering packs'],
    forms: ['Cans', 'Catering packs'],
    origin: 'Iran',
  },
  'apple-compote': {
    short: 'Apple compote: soft apple pieces in a light syrup.',
    body: [
      'Apple compote is a gently cooked fruit dessert of soft apple pieces in a light syrup. It is ready to serve chilled as a dessert or breakfast topping.',
      'Supplied in retail jars or cans; syrup strength and pack weights are confirmed per order.',
    ],
    chars: ['Soft apple pieces', 'Light syrup', 'Ready to serve', 'Retail and food-service formats'],
    forms: ['Jars', 'Cans'],
    origin: 'Iran',
  },
  'cherry-compote': {
    short: 'Cherry compote: plump cherries in a light syrup.',
    body: [
      'Cherry compote features plump cherries suspended in a light syrup — a classic dessert and cake filling.',
      'Supplied in retail jars or cans; syrup strength and pack weights are confirmed per order.',
    ],
    chars: ['Plump cherries', 'Light syrup', 'Dessert and pastry use', 'Retail and food-service formats'],
    forms: ['Jars', 'Cans'],
    origin: 'Iran',
  },
  'peach-compote': {
    short: 'Peach compote: golden peach halves in a light syrup.',
    body: [
      'Peach compote brings golden peach halves in a light syrup, ready to serve as a dessert or use in tarts and breakfast bowls.',
      'Supplied in retail jars or cans; pack format and syrup strength are confirmed per order.',
    ],
    chars: ['Golden peach halves', 'Light syrup', 'Ready to serve', 'Retail and food-service formats'],
    forms: ['Jars', 'Cans'],
    origin: 'Iran',
  },
  'pear-compote': {
    short: 'Pear compote: tender pear pieces in a light syrup.',
    body: [
      'Pear compote is made from tender pear pieces in a light syrup, with a clean, delicate sweetness. A versatile dessert line for retail and food service.',
      'Supplied in retail jars or cans; pack weights and syrup strength are confirmed per order.',
    ],
    chars: ['Tender pear pieces', 'Delicate sweetness', 'Light syrup', 'Retail and food-service formats'],
    forms: ['Jars', 'Cans'],
    origin: 'Iran',
  },

  // --------------------------------------------------------------- Juices
  'raspberry-juice': { short: 'Raspberry juice with a bright berry flavour.', body: ['Raspberry juice brings a bright, tart berry flavour to the range. It is suited to retail packs, beverage programmes and food-service formats.', 'Pack format, sweetness and process are confirmed in the quotation.'], chars: ['Bright berry flavour', 'Tart, clean finish', 'Retail and food-service formats'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'mango-juice': { short: 'Mango juice: tropical sweetness in a vivid golden pour.', body: ['Mango juice is a vivid, tropical line with a rich aroma and a naturally sweet finish. It is a popular flavour for retail and food service.', 'Supplied in bottles, cartons or bulk; pack format and recipe are confirmed per order.'], chars: ['Vivid golden colour', 'Tropical aroma', 'Naturally sweet finish', 'Retail and food-service formats'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'watermelon-juice': { short: 'Watermelon juice: a light, summery pour.', body: ['Watermelon juice is a light, refreshing line with a clean melon sweetness. It suits summer retail programmes and beverage menus.', 'Pack format, sweetness and process are confirmed in the quotation.'], chars: ['Light, refreshing profile', 'Clean melon sweetness', 'Summer seasonal appeal'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'kiwi-juice': { short: 'Kiwi juice: bright, tangy and green-gold.', body: ['Kiwi juice is a tangy, bright line with a distinctive green-gold colour and a fresh acidity.', 'Supplied in bottles, cartons or bulk; recipe and pack format are confirmed per order.'], chars: ['Bright acidity', 'Green-gold colour', 'Fresh flavour'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'apple-juice': { short: 'Apple juice: a clean, crisp orchard classic.', body: ['Apple juice is a crisp, clean line with a balanced sweetness — a dependable staple for retail, hotels and family menus.', 'Available in bottles, cartons or bulk; pack format and recipe are confirmed per order.'], chars: ['Crisp apple flavour', 'Balanced sweetness', 'Retail staple'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'mango-nectar': { short: 'Mango nectar: a silky, tropical nectar.', body: ['Mango nectar is a silky, tropical alternative to juice, blended for a smooth body and a rich mango aroma.', 'Pack format, sweetness and recipe are confirmed in the quotation.'], chars: ['Silky body', 'Rich mango aroma', 'Tropical profile'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'apple-nectar': { short: 'Apple nectar: soft, sweet and gently orchard-fresh.', body: ['Apple nectar is a softer, sweeter expression of apple, with a smooth body that suits family and food-service menus.', 'Supplied in bottles, cartons or bulk; recipe and pack format are confirmed per order.'], chars: ['Soft apple profile', 'Smooth body', 'Family and food-service format'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'orange-nectar': { short: 'Orange nectar: a sunny citrus nectar.', body: ['Orange nectar is a bright citrus line with a smooth, sweet body and a sunny colour.', 'Available in bottles, cartons or bulk; pack format and recipe are confirmed per order.'], chars: ['Sunny citrus colour', 'Smooth, sweet body', 'Breakfast and food-service appeal'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'grape-nectar': { short: 'Grape nectar: deep, rounded and sweet.', body: ['Grape nectar is a deep, rounded line with a sweet, grape-forward aroma.', 'Supplied in bottles, cartons or bulk; recipe and pack format are confirmed per order.'], chars: ['Deep grape colour', 'Rounded sweetness', 'Aromatic profile'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'cherry-nectar': { short: 'Cherry nectar: rich ruby colour and a soft sweetness.', body: ['Cherry nectar has a rich ruby colour and a soft, rounded sweetness.', 'Available in bottles, cartons or bulk; recipe and pack format are confirmed per order.'], chars: ['Rich ruby colour', 'Soft sweetness', 'Dessert-friendly flavour'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'lemon-nectar': { short: 'Lemon nectar: bright, zesty and refreshing.', body: ['Lemon nectar is a bright, zesty line with a clean citrus finish — refreshing chilled and useful in food service.', 'Supplied in bottles, cartons or bulk; recipe and pack format are confirmed per order.'], chars: ['Bright citrus acidity', 'Zesty aroma', 'Refreshing profile'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'mojito-juice': { short: 'Mojito juice: mint-lime freshness in a ready-to-serve pour.', body: ['Mojito juice brings a mint-and-lime freshness to the juice range, inspired by the classic mojito serve.', 'Available in bottles, cartons or bulk; recipe and pack format are confirmed per order.'], chars: ['Mint and lime notes', 'Ready-to-serve', 'Food-service and retail formats'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'strawberry-juice': { short: 'Strawberry juice: sweet berry colour and a soft aroma.', body: ['Strawberry juice is a sweet, berry-forward line with a bright red colour and a soft aroma.', 'Supplied in bottles, cartons or bulk; recipe and pack format are confirmed per order.'], chars: ['Bright red colour', 'Sweet berry aroma', 'Soft finish'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'orange-juice': { short: 'Orange juice: classic breakfast citrus.', body: ['Orange juice is the classic breakfast citrus — a bright, clean line for retail and hospitality.', 'Available in bottles, cartons or bulk; pack format and recipe are confirmed per order.'], chars: ['Classic orange flavour', 'Bright colour', 'Breakfast staple'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
  'pineapple-juice': { short: 'Pineapple juice: golden, tropical and tangy.', body: ['Pineapple juice is a golden, tropical line with a tangy-sweet balance.', 'Supplied in bottles, cartons or bulk; recipe and pack format are confirmed per order.'], chars: ['Golden colour', 'Tangy-sweet balance', 'Tropical profile'], forms: ['Bottles', 'Cartons', 'Bulk'], origin: 'Iran' },
};

export function buildProduct(p) {
  const d = generic(p.family);
  const o = OVERRIDES[p.slug] || {};
  const short = o.short || `${p.name} from Mahoor Food’s ${p.family} range.`;
  const body = o.body || [
    `${p.name} is presented within Mahoor Food’s ${p.family} collection for international importers and distributors.`,
    d.processing,
  ];
  const chars = o.chars || [p.family, 'Export-ready presentation', 'Packing confirmed on request'];
  const forms = o.forms || d.forms;
  const applications = o.applications || d.applications;
  const packaging = o.packaging || d.packaging;
  const origin = o.origin || d.origin;
  const storage = o.storage || d.storage;
  const shelfLife = o.shelfLife || d.shelfLife;
  const processing = o.processing || d.processing;
  const quality = o.quality || 'Product specification sheet and available origin/health documents are shared with each quotation.';
  const ar = arFamily[p.family] || arFamily['Canned & Preserved'];
  const nameAr = p.nameAr;
  const toArr = (v) => (Array.isArray(v) ? v : String(v || '').split(/[،,]/).map((x) => x.trim()).filter(Boolean));
  const shortAr = o.shortAr || `${nameAr} من مجموعة ماهور فود — ${p.familyAr}.`;
  const bodyArRaw = o.bodyAr || `يُقدَّم ${nameAr} ضمن مجموعة ${p.familyAr} لدى ماهور فود للتجارة الدولية. ${ar.body}`;
  const bodyAr = Array.isArray(bodyArRaw) ? bodyArRaw : [bodyArRaw];
  const formsAr = toArr(o.formsAr || ar.forms);
  const applicationsAr = toArr(o.applicationsAr || ar.apps);
  const packagingAr = o.packagingAr || ar.packaging;
  const originArMap = {
    'Qain, South Khorasan, Iran': 'قائن، خراسان الجنوبية، إيران',
    'Chaharmahal & Bakhtiari, Iran': 'تشهارمحال وبختياري، إيران',
    'Estahban, Fars, Iran': 'أستهبان، فارس، إيران',
    'Persian Gulf, Iran': 'الخليج الفارسي، إيران',
    'Northern Iran': 'شمال إيران',
    'Iran': 'إيران',
  };
  const originAr = o.originAr || originArMap[origin] || 'إيران';
  const storageAr = o.storageAr || ar.storage;
  return {
    slug: p.slug,
    name: p.name,
    nameAr,
    divisionSlug: p.divisionSlug,
    family: p.family,
    familyAr: p.familyAr,
    source: p.source,
    featured: o.featured === true,
    images: p.images,
    short, body, characteristics: chars, forms, processing, applications, packaging, origin, storage, shelfLife, quality,
    shortAr, bodyAr, formsAr, applicationsAr, packagingAr, originAr, storageAr,
  };
}

export const AR_DIVISION_SLUGS = {
  'fisheries-caviar': 'fisheries-caviar',
  'dried-fruits-nuts': 'dried-fruits-nuts',
  'saffron-speciality': 'saffron-speciality',
  'canned-processed-foods': 'canned-processed-foods',
  'juices-nectars': 'juices-nectars',
};

