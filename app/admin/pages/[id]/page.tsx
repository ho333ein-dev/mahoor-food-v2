import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { getPageById } from '@/lib/data';
import { savePageAction } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

export default async function AdminPageEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { id } = await params;
  const { saved } = await searchParams;
  const page = getPageById(Number(id));
  if (!page) notFound();
  return (
    <AdminShell active="/admin/pages">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20 }}>
        <div><h1>{page.title}</h1><p className="sub" style={{ marginBottom: 0 }}>Editing page <code>{page.slug}</code></p></div>
        <Link href="/admin/pages" style={{ fontSize: 12, color: 'var(--gold-2)' }}>← All pages</Link>
      </div>
      {saved && <div className="form-success" style={{ marginTop: 18, padding: '12px 16px' }}>Saved. The page is updated on the website.</div>}
      <form action={savePageAction} className="admin-panel" encType="multipart/form-data">
        <input type="hidden" name="id" value={page.id} />
        <div className="admin-form">
          <label className="full">Title (English)<input name="title" defaultValue={page.title} required /></label>
          <label className="full">Title (Arabic)<input name="titleAr" defaultValue={page.titleAr} dir="rtl" /></label>
          <label className="full">Excerpt (English)<textarea name="excerpt" defaultValue={page.excerpt} /></label>
          <label className="full">Excerpt (Arabic)<textarea name="excerptAr" defaultValue={page.excerptAr} dir="rtl" /></label>
          <label className="full">Hero image path<input name="heroImage" defaultValue={page.heroImage} /></label>
          <label className="full">Replace hero image (optional upload)<input type="file" name="heroFile" accept="image/jpeg,image/png,image/webp,image/avif" style={{ padding: 8 }} /></label>
          <label className="full">Body (English — blank line between paragraphs)<textarea name="body" defaultValue={page.body.join('\n\n')} style={{ minHeight: 260 }} /></label>
          <label className="full">Body (Arabic — blank line between paragraphs)<textarea name="bodyAr" defaultValue={page.bodyAr.join('\n\n')} style={{ minHeight: 260 }} dir="rtl" /></label>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <button type="submit" className="btn btn-gold btn-sm">Save page</button>
          <Link href={page.slug === 'about' ? '/about' : `/${page.slug}`} target="_blank" className="btn btn-outline btn-sm">View live page ↗</Link>
        </div>
      </form>
    </AdminShell>
  );
}
