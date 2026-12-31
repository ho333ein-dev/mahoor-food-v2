'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Check, Trash2 } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import { useRfq } from './RfqProvider';

type FormState = {
  company: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  destinationPort: string;
  incoterm: string;
  message: string;
  consent: boolean;
};

const emptyForm: FormState = { company: '', contactName: '', email: '', phone: '', country: '', destinationPort: '', incoterm: '', message: '', consent: false };

export function RfqClient({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const staticDemo = process.env.NEXT_PUBLIC_STATIC_DEMO === '1';
  const { lines, ready, update, remove, clear, count } = useRfq();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ref, setRef] = useState('');

  const set = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (lines.length === 0) { setError(locale === 'ar' ? 'أضف منتجاً واحداً على الأقل إلى قائمة الطلب.' : 'Add at least one product to your RFQ list.'); return; }
    if (lines.some((l) => !l.quantity.trim())) { setError(locale === 'ar' ? 'يرجى تحديد كمية لكل منتج في القائمة.' : 'Please add a quantity for every product in your list.'); return; }
    if (!form.contactName.trim() || !form.email.trim() || !form.country.trim()) { setError(d.labels.errorRequired); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError(locale === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid business email.'); return; }
    if (!form.consent) { setError(locale === 'ar' ? 'يرجى الموافقة على استخدام بياناتك للرد على هذا الاستفسار.' : 'Please agree to the use of your details to answer this enquiry.'); return; }
    if (staticDemo) {
      const itemText = lines.map((l, i) => `${i + 1}. ${l.name} — Qty: ${l.quantity}${l.packaging ? ` — Packing: ${l.packaging}` : ''}${l.notes ? ` — Notes: ${l.notes}` : ''}`).join('\n');
      const body = [
        'Request for quotation', '',
        'Buyer: ' + [form.company, form.contactName].filter(Boolean).join(' / '),
        'Email: ' + form.email,
        form.phone ? 'Phone: ' + form.phone : '',
        'Destination: ' + [form.country, form.destinationPort].filter(Boolean).join(' -> '),
        form.incoterm ? 'Incoterm: ' + form.incoterm : '',
        '', 'Products:', itemText,
        '', form.message ? 'Message: ' + form.message : '',
      ].filter(Boolean).join('\n');
      const subject = `RFQ — ${form.company || form.contactName} — ${lines.length} product(s)`;
      window.location.href = `mailto:info@mahoorfood.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setRef('STATIC');
      setSubmitting(false);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, items: lines.map((l) => ({ productSlug: l.slug, productName: l.name, quantity: l.quantity, packaging: l.packaging, notes: l.notes })) }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Request failed');
      setRef(data.ref);
      clear();
    } catch (err) {
      setError(locale === 'ar' ? 'تعذّر إرسال الطلب. يرجى المحاولة مرة أخرى أو الكتابة إلى info@mahoorfood.com.' : 'The request could not be saved. Please try again or email info@mahoorfood.com.');
    } finally {
      setSubmitting(false);
    }
  }

  if (ref) {
    return (
      <div className="form-success" role="status">
        <div className="tick"><Check size={22} /></div>
        <h2>{ref === 'STATIC' ? (locale === 'ar' ? 'طلبك جاهز في بريدك' : 'Your request is ready in your email app') : d.labels.rfqSuccessTitle}</h2>
        <p>{ref === 'STATIC' ? (locale === 'ar' ? 'فتحنا رسالة بريد إلكتروني مهيأة إلى info@mahoorfood.com. أرسلها لإكمال الطلب.' : 'We opened a pre-filled email to info@mahoorfood.com. Send it to complete your request.') : d.labels.rfqSuccessBody.replace('{ref}', ref)}</p>
        {ref !== 'STATIC' && <div className="ref">{ref}</div>}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 26 }}>
          <Link href={localePath(locale, '/catalog')} className="btn btn-ink">{d.actions.continueShopping}</Link>
          <a href="mailto:info@mahoorfood.com" className="btn btn-outline">{d.home.contactLine.replace('Prefer to write directly? ', '')}</a>
        </div>
      </div>
    );
  }

  return (
    <div className="rfq-layout">
      <div>
        <span className="kicker">{d.labels.rfqReview}</span>
        <h2 className="display" style={{ fontSize: 'clamp(32px, 3.6vw, 52px)', margin: '14px 0 22px' }}>{d.labels.rfqList}</h2>
        {!ready ? (
          <div className="rfq-empty"><p>Loading your list…</p></div>
        ) : lines.length === 0 ? (
          <div className="rfq-empty">
            <div className="big">{d.labels.rfqEmpty}</div>
            <p>{locale === 'ar' ? 'تصفّح الكتالوج وأضف المنتجات التي تريد تسعيرها.' : 'Browse the catalogue and add the products you would like us to quote.'}</p>
            <Link href={localePath(locale, '/catalog')} className="btn btn-ink">{d.actions.exploreCatalog} <ArrowUpRight size={14} /></Link>
          </div>
        ) : (
          <>
            <div className="rfq-list">
              {lines.map((line) => (
                <div className="rfq-item" key={line.slug}>
                  <Link href={localePath(locale, `/product/${line.slug}`)} className="rfq-thumb">
                    <Image src={line.image} alt={line.name} width={192} height={236} />
                  </Link>
                  <div>
                    <div className="rfq-item-head">
                      <div>
                        <div className="rfq-item-meta">{line.divisionName}</div>
                        <h3 className="rfq-item-title"><Link href={localePath(locale, `/product/${line.slug}`)}>{line.name}</Link></h3>
                      </div>
                      <button type="button" className="rfq-remove" onClick={() => remove(line.slug)}><Trash2 size={11} style={{ display: 'inline', marginRight: 4 }} />{d.actions.remove}</button>
                    </div>
                    <div className="rfq-item-fields">
                      <div className="field">
                        <label htmlFor={`qty-${line.slug}`}>{d.labels.quantity} <span className="req">*</span></label>
                        <input id={`qty-${line.slug}`} value={line.quantity} required placeholder={locale === 'ar' ? 'مثال: 2 طن / 500 كرتون' : 'e.g. 2 tonnes / 500 cartons'} onChange={(e) => update(line.slug, { quantity: e.target.value })} />
                      </div>
                      <div className="field">
                        <label htmlFor={`pack-${line.slug}`}>{d.labels.packagingPreference}</label>
                        <input id={`pack-${line.slug}`} value={line.packaging} placeholder={locale === 'ar' ? 'عبوتك أو تعبئتك المفضلة' : 'Your preferred pack or label'} onChange={(e) => update(line.slug, { packaging: e.target.value })} />
                      </div>
                      <div className="field full">
                        <label htmlFor={`notes-${line.slug}`}>{d.labels.notes}</label>
                        <input id={`notes-${line.slug}`} value={line.notes} placeholder={locale === 'ar' ? 'درجة، حجم، وجهة محددة…' : 'Grade, size, destination requirement…'} onChange={(e) => update(line.slug, { notes: e.target.value })} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="summary-bar"><span>{count} {d.labels.products}</span><span>{locale === 'ar' ? 'الخطوة 1 من 2' : 'Step 1 of 2'}</span></div>
          </>
        )}

        {lines.length > 0 && (
          <div className="product-note">
            {locale === 'ar'
              ? 'الأسعار والمهل وكميات الحد الأدنى تُؤكَّد لكل طلب بعد مراجعة المواصفات. لن تُضاف أي تكاليف تلقائياً.'
              : 'Prices, lead times and minimum order quantities are confirmed for each request after the specification is reviewed. No charge or commitment is created by submitting this list.'}
          </div>
        )}
      </div>

      {lines.length > 0 && (
        <form className="rfq-form-wrap" onSubmit={submit} noValidate>
          <span className="kicker">{d.rfq.kicker}</span>
          <h2 style={{ marginTop: 14 }}>{d.labels.rfqDetails}</h2>
          <p>{d.labels.rfqIntro}</p>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="rfq-company">{d.labels.company}</label>
              <input id="rfq-company" value={form.company} onChange={(e) => set({ company: e.target.value })} autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="rfq-name">{d.labels.contactName} <span className="req">*</span></label>
              <input id="rfq-name" value={form.contactName} onChange={(e) => set({ contactName: e.target.value })} required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="rfq-email">{d.labels.email} <span className="req">*</span></label>
              <input id="rfq-email" type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} required autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="rfq-phone">{d.labels.phone}</label>
              <input id="rfq-phone" type="tel" value={form.phone} onChange={(e) => set({ phone: e.target.value })} autoComplete="tel" />
            </div>
            <div className="field">
              <label htmlFor="rfq-country">{d.labels.country} <span className="req">*</span></label>
              <input id="rfq-country" value={form.country} onChange={(e) => set({ country: e.target.value })} required autoComplete="country-name" />
            </div>
            <div className="field">
              <label htmlFor="rfq-port">{d.labels.port}</label>
              <input id="rfq-port" value={form.destinationPort} onChange={(e) => set({ destinationPort: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="rfq-incoterm">{d.labels.incoterm}</label>
              <select id="rfq-incoterm" value={form.incoterm} onChange={(e) => set({ incoterm: e.target.value })}>
                <option value="">—</option>
                <option value="FOB">FOB</option>
                <option value="CIF">CIF</option>
                <option value="CFR">CFR</option>
                <option value="EXW">EXW</option>
                <option value="To be discussed">To be discussed</option>
              </select>
            </div>
            <div className="field full">
              <label htmlFor="rfq-message">{d.labels.message}</label>
              <textarea id="rfq-message" value={form.message} onChange={(e) => set({ message: e.target.value })} placeholder={locale === 'ar' ? 'أخبرنا عن سوقك، وتوقيت الشحن، والمستندات المطلوبة…' : 'Tell us about your market, timing, target price basis and documents needed…'} />
            </div>
          </div>
          <label className="form-consent">
            <input type="checkbox" checked={form.consent} onChange={(e) => set({ consent: e.target.checked })} required />
            <span>{locale === 'ar' ? 'أوافق على استخدام بياناتي للرد على هذا الاستفسار وفق سياسة الخصوصية.' : 'I agree that my details may be used to answer this enquiry, as described in the Privacy Policy.'}</span>
          </label>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button type="submit" className="btn btn-ink btn-block" style={{ marginTop: 18 }} disabled={submitting}>
            {submitting ? (locale === 'ar' ? 'جارٍ الإرسال…' : 'Saving…') : d.actions.submitRfq} <ArrowUpRight size={14} />
          </button>
          <p className="admin-note" style={{ marginTop: 12 }}>{locale === 'ar' ? 'يُحفظ الطلب في لوحة إدارة ماهور فود. لا يُرسل بريد تلقائي في هذه النسخة.' : 'Your request is saved to the Mahoor Food admin dashboard. No automatic email is sent in this build.'}</p>
        </form>
      )}
    </div>
  );
}
