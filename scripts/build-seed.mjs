import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildProduct } from './content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = JSON.parse(fs.readFileSync(path.join(root, 'data/prototype-products.json'), 'utf8'));

const products = source.map((p) => {
  const generated = `/assets/images/products/${p.slug}-01.webp`;
  let images = p.images || [];
  if (p.slug === 'beluga') images = ['/assets/images/products/beluga-01.png'];
  if (p.source === 'catalogue' || images.length === 0) images = [generated];
  for (const img of images) {
    const file = path.join(root, 'public', img.replace(/^\//, ''));
    if (!fs.existsSync(file)) throw new Error(`Missing image for ${p.slug}: ${img}`);
  }
  const built = buildProduct(p);
  const album = [1, 2, 3].map((n) => `/assets/images/products/album/${p.slug}-0${n}.webp`);
  const extras = p.slug === 'beluga-caviar-red-caviar' ? images.filter((im) => /-0[2-4]\.(png|jpe?g)$/i.test(im)) : [];
  return { ...built, images: [...album, ...extras] };
});

const insights = [
  {
    slug: 'qain-saffron-grades-buyers-guide',
    category: 'Sourcing guide',
    title: 'Super Negin, Negin, Pushal or Bunch? Reading Qain saffron grades',
    titleAr: 'سوبر نگین أم نگین أم پوشال أم دسته؟ دليل أصناف زعفران قائنات',
    excerpt:
      'The grade of a saffron lot is written in the shape of its threads. Here is how the four main Qain presentations differ — and what to ask for in a quotation.',
    excerptAr:
      'درجة الزعفران تُقرأ من شكل خيوطه. إليك الفروق بين أشكال قائنات الأربعة الرئيسية وما ينبغي طلبه في عرض السعر.',
    cover: '/assets/images/products/qain-saffron-super-negin-01.webp',
    readTime: '4 min read',
    date: '2026-11-18',
    body: [
      'Saffron is graded by what is attached to the red stigma. In the Qain tradition, the four commercial presentations are Super Negin, Negin, Pushal and Bunch (Dasteh) — and the visual difference between them is the clearest guide for a buyer.',
      'Super Negin is the longest and most uniform cut: deep crimson threads, almost entirely stigma, with the highest crocin reading. It is the most expensive grade and the one used for gifting, premium retail and showcase dishes. Negin follows closely: very high quality, slightly less uniform, considered the best grade after Super Negin.',
      'Pushal keeps the lower part of the style attached to the stigma. It delivers the same family of colour and aroma at a more accessible price, which makes it a practical choice for food service, confectionery and everyday retail. Bunch (Dasteh) is the traditional tied bundle, combining red stigma with pale cream — irregular by nature and culturally recognisable in traditional markets.',
      'When you request a quotation, specify the grade, the expected use, the packing format and the destination market. Colour readings such as crocin are confirmed by laboratory certificate for the specific lot, so ask for the current document pack rather than relying on a generic grade name.',
    ],
    bodyAr: [
      'تُصنَّف درجة الزعفران بحسب ما يتصل بالخيوط الحمراء. وفي تقليد قائنات توجد أربعة أشكال تجارية: سوبر نگین، نگین، پوشال، ودسته — والفرق البصري بينها هو أوضح دليل للمشتري.',
      'سوبر نگین هو أطول الخيوط وأكثرها تجانساً: خيوط قرمزية داكنة شبه خالصة من الميسم، وأعلى قراءة للكروسين. وهو الأغلى ثمناً والأكثر استخداماً في الهدايا والتجزئة الفاخرة. ويليه نگین بجودة عالية جداً وتجانس أقل قليلاً، ويُعدّ أفضل درجة بعد سوبر نگین.',
      'يحتفظ پوشال بالجزء السفلي من القلم متصلاً بالميسم، فيمنح اللون والرائحة نفسها بسعر أيسر، مما يجعله خياراً عملياً لخدمات الطعام والحلويات والتجزئة اليومية. أما دسته فهو الحزمة التقليدية المربوطة التي تجمع الخيط الأحمر مع الأبيض الكريمي، وشكله غير منتظم بطبيعته ومعروف في الأسواق التقليدية.',
      'عند طلب عرض السعر، حدّد الدرجة والاستخدام المتوقع وشكل التعبئة والسوق المستهدفة. تُثبَّت قراءات اللون مثل الكروسين بشهادة مختبر للدفعة نفسها، لذا اطلب حزمة الوثائق الحالية بدلاً من الاعتماد على اسم الدرجة فقط.',
    ],
  },
  {
    slug: 'estahban-dried-figs-three-styles',
    category: 'Origin',
    title: 'Black, three-season yellow or pear: inside Estahban’s fig harvest',
    titleAr: 'الأسود أم الأصفر ثلاثي الفصول أم الكمثري؟ داخل حصاد تين أستهبان',
    excerpt:
      'Estahban figs are not one product but three distinct styles. A short field guide to colour, shape and the drying process behind them.',
    excerptAr:
      'تين أستهبان ليس منتجاً واحداً بل ثلاثة أنماط مختلفة. دليل مختصر للون والشكل وعملية التجفيف وراءها.',
    cover: '/assets/images/products/estahban-dried-figs-black-01.webp',
    readTime: '3 min read',
    date: '2026-10-06',
    body: [
      'Estahban, in Fars province, is one of Iran’s best-known fig regions. The fruit is picked at full ripeness and dried until it becomes soft, concentrated and naturally sweet — but the three styles in the Mahoor Food range behave differently on the plate.',
      'Black figs are the darkest and most intensely sweet: wrinkled skin, a soft seed-filled centre and a syrupy finish that suits cheese boards, gift boxes and pastry. Three-season yellow figs are picked across the season, drying to a golden colour with a rounder, gentler sweetness. Pear figs are elongated and pale golden, with a thinner skin and a more delicate bite.',
      'The catalogue describes the drying process in controlled dryers at 65–70 °C and 25–30% relative humidity, reducing internal moisture to below 18% to inhibit microbial growth. That precision is what allows a naturally dried fruit to travel without compromising texture.',
      'For buyers, the practical question is end use: black for intensity and gifting, yellow for everyday retail and breakfast, pear for visual differentiation. Ask for the crop year, moisture specification and packing format in your quotation.',
    ],
    bodyAr: [
      'تُعدّ أستهبان في محافظة فارس من أشهر مناطق التين في إيران. تُقطف الثمرة عند اكتمال النضج وتُجفَّف حتى تصبح ناعمة ومركّزة وحلوة بطبيعتها — لكن الأنماط الثلاثة في مجموعة ماهور فود تختلف على المائدة.',
      'التين الأسود هو الأغمق والأكثر حلاوة: قشرة مجعّدة وقلب ناعم مليء بالبذور ومذاق دبسي. أما التين الأصفر ثلاثي الفصول فيُقطف على مدى الموسم ويجفّ إلى لون ذهبي بحلاوة ألطف وأكثر استدارة. والتين الكمثري طويل ذهبي فاتح بقشرة أرقّ ومذاق أكثر رقّة.',
      'يصف الكتالوج عملية التجفيف في مجففات مضبوطة عند 65–70 درجة مئوية ورطوبة نسبية 25–30%، لخفض الرطوبة الداخلية إلى أقل من 18% وتثبيط نمو الكائنات الدقيقة. هذه الدقة هي ما يسمح لفاكهة مجففة طبيعياً بالسفر دون فقدان قوامها.',
      'بالنسبة للمشتري، السؤال العملي هو الاستخدام النهائي: الأسود للكثافة والهدايا، والأصفر للتجزئة اليومية والفطور، والكمثري للتمييز البصري. اطلب سنة الحصاد ومواصفة الرطوبة وشكل التعبئة في عرض السعر.',
    ],
  },
  {
    slug: 'iranian-pistachio-varieties',
    category: 'Product knowledge',
    title: 'Akbari, Ahmad Aghaei, Kole Kochi and Fandoghi: the Iranian pistachio shelf',
    titleAr: 'أكبري وأحمدآقايي وكله‌قوچي وفندقي: رفّ الفستق الإيراني',
    excerpt:
      'Four varieties, four different shapes and price positions. How to match the right Iranian pistachio to retail, gifting or manufacturing.',
    excerptAr:
      'أربعة أصناف بأربعة أشكال ومواقع سعرية مختلفة. كيف تختار الفستق الإيراني المناسب للتجزئة أو الهدايا أو التصنيع.',
    cover: '/assets/images/products/pistachio-akbari-01.webp',
    readTime: '4 min read',
    date: '2026-09-12',
    body: [
      'Iranian pistachios are not a single product. The variety changes the shape of the shell, the size of the kernel and the story a retail pack can tell.',
      'Akbari is the long, almond-shaped nut: easy to peel, bright green inside and visually striking. Ahmad Aghaei is also long, with a pleasant sweetness and a hearty aroma. Kole Kochi (Kaleh Ghouchi) is the jumbo of the family — a full kernel in a wide, well-filled shell, made for premium gifting. Fandoghi is the classic round pistachio, sweet and nutty, and the most versatile for retail, confectionery and food manufacturing.',
      'The catalogue notes that the nuts are harvested from selected Iranian gardens and packed with a modern, hygienic process. Grade names such as long, jumbo or round describe the size and shape of the lot; the actual count per ounce, shell colour and moisture are confirmed on the specification sheet.',
      'A practical buying strategy is to carry two varieties: one premium visual variety for gifting and one dependable everyday variety for volume. Ask us for the current crop’s grades and packing options.',
    ],
    bodyAr: [
      'الفستق الإيراني ليس منتجاً واحداً. فالصنف يغيّر شكل القشرة وحجم اللبّ والقصة التي يمكن لعبوة التجزئة أن ترويها.',
      'أكبري هو الحبة الطويلة الشبيهة باللوز: سهلة التقشير، خضراء زاهية من الداخل ولافتة بصرياً. وأحمدآقايي طويل أيضاً بحلاوة محبوبة ورائحة غنية. وكله‌قوچي هو العملاق في العائلة — لبّ ممتلئ في قشرة عريضة ممتلئة، مصمّم للهدايا الفاخرة. أما فندقي فهو الفستق المستدير الكلاسيكي، حلو ومكسراتي، والأكثر تنوعاً للتجزئة والحلويات والتصنيع الغذائي.',
      'يشير الكتالوج إلى أن المكسرات تُقطف من بساتين إيرانية مختارة وتُعبَّأ بعملية حديثة وصحية. أسماء الدرجات مثل الطويل أو الجامبو أو المستدير تصف حجم وشكل الدفعة؛ أما العدد الفعلي في الأونصة ولون القشرة والرطوبة فتُثبَّت في ورقة المواصفات.',
      'الاستراتيجية العملية هي حمل صنفين: صنف بصري فاخر للهدايا وصنف يومي موثوق للكميات. اطلب منّا درجات المحصول الحالي وخيارات التعبئة.',
    ],
  },
  {
    slug: 'caspian-caviar-primer',
    category: 'Product knowledge',
    title: 'Beluga, Sevruga, Siberian and Ozonbrun: a caviar primer for buyers',
    titleAr: 'بلوگا وسيفروگا وسيبيري وأوزونبرون: مقدمة في الكافيار للمشترين',
    excerpt:
      'Four sturgeon caviars, four characters. What each brings to a menu, a gift box or a retail shelf.',
    excerptAr: 'أربعة أنواع من كافيار الحفش بأربعة طابع مختلف. ما يقدّمه كل منها للمائدة أو علبة الهدايا أو رفّ التجزئة.',
    cover: '/assets/images/products/caviar-tiger-sevruga-01.webp',
    readTime: '3 min read',
    date: '2026-08-21',
    body: [
      'Caviar is the most concentrated expression of the Caspian story. At Mahoor Food, the range spans four sturgeon caviars and sturgeon meat, each positioned differently on flavour, appearance and price.',
      'Beluga is the most precious and exquisite: large, dark pearls with an eye-catching shine. Tiger (Sevruga) is the popular, fine-pearled caviar with a unique taste and a more reasonable price than Beluga. Siberian offers a mild taste and a clean, clear appearance at an accessible price. Ozonbrun completes the range as an alternative Iranian sturgeon caviar.',
      'The catalogue also lists sturgeon meat from farmed species such as the elephant fish and ozonbrun, for buyers who want the whole fish on the menu rather than only the roe.',
      'Caviar is a perishable, high-value line: packing format, cold-chain handling and destination-market documents matter as much as the grade. Tell us your market and format and we will confirm what can be supplied for the order.',
    ],
    bodyAr: [
      'الكافيار هو أكثر تعبير مركّز عن حكاية بحر قزوين. في ماهور فود تشمل المجموعة أربعة أنواع من كافيار الحفش ولحم الحفش، لكل منها موقع مختلف في المذاق والمظهر والسعر.',
      'بلوگا هو الأثمن والأكثر إتقاناً: حبات داكنة كبيرة بلمعة لافتة. وتايغر (سيفروگا) هو الكافيار الشعبي بحباته الناعمة ومذاقه المميز وسعره الأكثر ملاءمة من بلوگا. ويقدّم سيبيري مذاقاً لطيفاً ومظهراً نقياً بسعر ميسور. ويكمل أوزونبرون المجموعة ككافيار حفش إيراني بديل.',
      'يذكر الكتالوج أيضاً لحم الحفش من أصناف مستزرعة مثل سمك الفيل والأوزونبرون، للمشترين الذين يريدون السمكة كاملة على القائمة وليس البطارخ فقط.',
      'الكافيار منتج عالي القيمة وسريع التلف: شكل التعبئة وسلسلة التبريد ووثائق السوق المستهدفة لا تقل أهمية عن الدرجة. أخبرنا بسوقك وشكل التعبئة وسنؤكد ما يمكن توريده للطلب.',
    ],
  },
  {
    slug: 'private-label-iranian-food-checklist',
    category: 'Private label',
    title: 'Before you brief a private-label run: a practical checklist',
    titleAr: 'قبل أن تبدأ مشروع علامة خاصة: قائمة تحقق عملية',
    excerpt:
      'The five decisions that shape every white-label quotation — and the information a factory needs before it can price your line.',
    excerptAr: 'خمسة قرارات تصوغ كل عرض سعر للملصق الأبيض — والمعلومات التي يحتاجها المصنع قبل تسعير خطك.',
    cover: '/assets/images/atmosphere/oem_private_label.webp',
    readTime: '4 min read',
    date: '2026-07-30',
    body: [
      'Private label works best when the brief is specific. Whether you are launching a saffron gift line, a frozen shrimp programme or a range of fruit nectars, the same five decisions come first: product grade, pack format, label artwork, destination market and order quantity.',
      'Product grade determines the cost base. For saffron, for example, Super Negin and Pushal are not interchangeable; for shrimp, size and glaze matter; for figs, the style changes the visual and the price. Ask for the specification sheet for the exact grade before you design the pack.',
      'Pack format and label artwork are production inputs, not afterthoughts. The format fixes the fill weight, carton count and shelf-life statement; the artwork must meet the labelling rules of the destination country. Mahoor Food offers white-label and custom-label options, but the final artwork is approved by the buyer and checked against the agreed specification.',
      'Finally, be clear about the commercial term and the documents. Tell your supplier which market, port and Incoterm you are working to, and ask which certificates and test reports are available for that product and destination. A clear brief shortens the path from enquiry to a quotation you can actually use.',
    ],
    bodyAr: [
      'تنجح العلامة الخاصة عندما يكون الموجز محدداً. سواء كنت تطلق خط هدايا الزعفران أو برنامج روبيان مجمّد أو مجموعة رحيق فواكه، فإن القرارات الخمسة نفسها تأتي أولاً: درجة المنتج، شكل العبوة، تصميم الملصق، السوق المستهدفة، وكمية الطلب.',
      'درجة المنتج تحدد أساس التكلفة. فالزعفران مثلاً: سوبر نگین وبوشال ليسا بديلين عن بعضهما؛ وللروبيان يهم الحجم والتزجيج؛ وللتين يغيّر النمط المظهر والسعر. اطلب ورقة مواصفات الدرجة المحددة قبل تصميم العبوة.',
      'شكل العبوة وتصميم الملصق مدخلان إنتاجيان وليسا تفصيلاً ثانوياً. فالشكل يحدد وزن التعبئة وعدد الكراتين وبيان الصلاحية؛ ويجب أن يستوفي التصميم قواعد الملصقات في بلد المقصد. تقدّم ماهور فود خيارات الملصق الأبيض والخاص، لكن التصميم النهائي يعتمده المشتري ويُراجع مقابل المواصفة المتفق عليها.',
      'أخيراً، وضّح الشرط التجاري والوثائق. أخبر المورّد بالسوق والميناء وشرط التسليم الذي تعمل به، واسأل عن الشهادات وتقارير الاختبار المتاحة لهذا المنتج والمقصد. الموجز الواضح يقصّر الطريق من الاستفسار إلى عرض سعر قابل للاستخدام.',
    ],
  },
];

fs.writeFileSync(path.join(root, 'data/seed.json'), JSON.stringify({ products, insights }, null, 2), 'utf8');
console.log(`seed built: ${products.length} products, ${insights.length} insights`);
console.log('with generated images:', products.filter((p) => p.source === 'catalogue').length);
console.log('featured:', products.filter((p) => p.featured).map((p) => p.slug).join(', '));


