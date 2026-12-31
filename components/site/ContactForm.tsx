'use client';

import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { getDict, type Locale } from '@/lib/i18n';

export function ContactForm({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const staticDemo = process.env.NEXT_PUBLIC_STATIC_DEMO === '1';
  const [form, setForm] = useState({ name: '', email: '', company: '', country: '', subject: '', message: '', consent: false });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { setError(d.labels.errorRequired); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError(locale === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email.'); return; }
    if (!form.consent) { setError(locale === 'ar' ? 'يرجى الموافقة على سياسة الخصوصية.' : 'Please accept the Privacy Policy.'); return; }
    if (staticDemo) {
      const body = ['Name: ' + form.name, 'Email: ' + form.email, form.company ? 'Company: ' + form.company : '', form.country ? 'Country: ' + form.country : '', '', form.message].filter(Boolean).join('\n');
      window.location.href = `mailto:info@mahoorfood.com?subject=${encodeURIComponent(form.subject || 'Website enquiry — ' + form.name)}&body=${encodeURIComponent(body)}`;
      setDone(true);
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'failed');
      setDone(true);
    } catch {
      setError(locale === 'ar' ? 'تعذّر حفظ الرسالة. يرجى الكتابة إلى info@mahoorfood.com.' : 'Your message could not be saved. Please email info@mahoorfood.com.');
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="form-success" role="status">
        <div className="tick"><Check size={22} /></div>
        <h2>{d.labels.contactSuccessTitle}</h2>
        <p>{staticDemo ? (locale === 'ar' ? 'فتحنا رسالة بريد إلكتروني مهيأة إلى info@mahoorfood.com. أرسلها لإكمال التواصل.' : 'We opened a pre-filled email to info@mahoorfood.com. Send it to complete your message.') : d.labels.contactSuccessBody}</p>
      </div>
    );
  }

  return (
    <form className="contact-form-wrap" onSubmit={submit} noValidate>
      <h2>{d.contact.formTitle}</h2>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 10, lineHeight: 1.7 }}>{d.labels.contactIntro}</p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="c-name">{locale === 'ar' ? 'الاسم' : 'Name'} <span className="req">*</span></label>
          <input id="c-name" value={form.name} onChange={(e) => set({ name: e.target.value })} required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="c-email">{locale === 'ar' ? 'البريد الإلكتروني' : 'Email'} <span className="req">*</span></label>
          <input id="c-email" type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="c-company">{d.labels.company}</label>
          <input id="c-company" value={form.company} onChange={(e) => set({ company: e.target.value })} autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="c-country">{d.labels.country}</label>
          <input id="c-country" value={form.country} onChange={(e) => set({ country: e.target.value })} autoComplete="country-name" />
        </div>
        <div className="field full">
          <label htmlFor="c-subject">{locale === 'ar' ? 'الموضوع' : 'Subject'}</label>
          <input id="c-subject" value={form.subject} onChange={(e) => set({ subject: e.target.value })} />
        </div>
        <div className="field full">
          <label htmlFor="c-message">{locale === 'ar' ? 'الرسالة' : 'Message'} <span className="req">*</span></label>
          <textarea id="c-message" value={form.message} onChange={(e) => set({ message: e.target.value })} required />
        </div>
      </div>
      <label className="form-consent">
        <input type="checkbox" checked={form.consent} onChange={(e) => set({ consent: e.target.checked })} required />
        <span>{locale === 'ar' ? 'أوافق على استخدام بياناتي للرد على استفساري وفق سياسة الخصوصية.' : 'I agree that my details may be used to answer this enquiry, as described in the Privacy Policy.'}</span>
      </label>
      {error && <div className="form-error" role="alert">{error}</div>}
      <button type="submit" className="btn btn-ink btn-block" style={{ marginTop: 18 }} disabled={sending}>
        {sending ? (locale === 'ar' ? 'جارٍ الإرسال…' : 'Sending…') : d.actions.submitMessage} <ArrowUpRight size={14} />
      </button>
    </form>
  );
}
