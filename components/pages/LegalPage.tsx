import { getDict, type Locale } from '@/lib/i18n';
import { PageHero } from '@/components/site/PageHero';

export function LegalPage({ locale, kind }: { locale: Locale; kind: 'privacy' | 'terms' }) {
  const d = getDict(locale);
  const privacy = kind === 'privacy';
  const title = locale === 'ar' ? (privacy ? 'سياسة الخصوصية' : 'شروط الاستخدام') : privacy ? 'Privacy policy' : 'Terms of use';
  const hero = locale === 'ar' ? (privacy ? 'كيف نتعامل مع بيانات الاستفسار.' : 'The rules for using this website.') : privacy ? 'How we handle enquiry data.' : 'The rules for using this website.';
  return (
    <>
      <PageHero locale={locale} kicker={privacy ? d.nav.privacy : d.nav.terms} title={hero} excerpt={title} image="/assets/images/atmosphere/texture_paper_slate.webp" crumbs={[{ name: title }]} size="compact" />
      <section className="section section-paper"><div className="container"><div className="legal-body">{privacy ? <Privacy locale={locale} /> : <Terms locale={locale} />}</div></div></section>
    </>
  );
}

function Privacy({ locale }: { locale: Locale }) {
  if (locale === 'ar') return <><h2>ما البيانات التي نجمعها؟</h2><p>عند إرسال رسالة أو طلب عرض سعر، نجمع الاسم والبريد الإلكتروني واسم الشركة والبلد ورقم الهاتف والمنتجات والكميات التي تختارها، إضافة إلى نص استفسارك.</p><h2>لماذا نستخدمها؟</h2><p>نستخدم هذه البيانات فقط لحفظ طلبك في لوحة إدارة ماهور فود والرد على استفسارك التجاري أو التواصل معك بشأنه. لا تُباع البيانات ولا تُستخدم لقائمة تسويق تلقائية في هذه النسخة.</p><h2>أين تُحفظ؟</h2><p>تُحفظ الرسائل والطلبات في قاعدة بيانات الموقع لدى المشغّل. يجب على مالك الموقع تفعيل النسخ الاحتياطي والحماية وتحديد مدة الاحتفاظ قبل الإطلاق الإنتاجي.</p><h2>حقوقك</h2><p>يمكنك طلب معرفة البيانات المحفوظة عنك أو تصحيحها أو حذفها عبر info@mahoorfood.com.</p></>;
  return <><h2>What we collect</h2><p>When you send a message or request a quotation, we collect the name, business email, company, country, phone number, selected products and quantities, and the enquiry text you provide.</p><h2>Why we use it</h2><p>We use this information to save your enquiry in the Mahoor Food admin dashboard and respond to your commercial request. This build does not send an automatic marketing email and does not sell your data.</p><h2>Where it is stored</h2><p>Messages and RFQs are stored in the website database operated by the site owner. The owner should enable backups, security controls and a retention period before production launch.</p><h2>Your rights</h2><p>You can ask what information is stored about you, request a correction or request deletion by emailing info@mahoorfood.com.</p></>;
}

function Terms({ locale }: { locale: Locale }) {
  if (locale === 'ar') return <><h2>معلومات الكتالوج</h2><p>المعلومات المنشورة في الكتالوج وصفحات المنتجات مبنية على المواد المتاحة لنا. الدرجات والكميات والأسعار والمهل والوثائق تُؤكَّد لكل عرض سعر ولا تنشئ هذه الصفحة التزاماً تجارياً.</p><h2>طلبات عرض السعر</h2><p>إرسال طلب عرض سعر لا يعني قبول الطلب أو حجز الكمية أو إبرام عقد. لا يصبح أي طلب ملزماً إلا بعد تأكيد المواصفات والسعر وشروط التسليم كتابةً.</p><h2>دقة معلومات المشتري</h2><p>تقع مسؤولية إدخال بيانات التواصل والمقصد والكمية على مقدم الطلب. لا ترسل معلومات سرية أو بيانات بطاقات عبر هذا النموذج.</p><h2>الروابط الخارجية</h2><p>قد يتضمن الموقع روابط إلى الكتالوجات الرسمية أو مواقع خارجية. ماهور فود لا يتحكم بمحتوى أو توافر المواقع الخارجية.</p></>;
  return <><h2>Catalogue information</h2><p>The catalogue and product pages are based on the source material available to us. Grades, quantities, prices, lead times and documents are confirmed for each quotation and these pages do not create a commercial commitment.</p><h2>Requests for quotation</h2><p>Submitting an RFQ does not accept an order, reserve stock or create a contract. A request becomes binding only after the specification, price and delivery terms are confirmed in writing.</p><h2>Buyer information</h2><p>You are responsible for the accuracy of contact, destination and quantity details submitted through the form. Do not send confidential information or payment-card data through this website.</p><h2>External links</h2><p>The website may link to the official catalogues or external websites. Mahoor Food does not control the content or availability of external websites.</p></>;
}
