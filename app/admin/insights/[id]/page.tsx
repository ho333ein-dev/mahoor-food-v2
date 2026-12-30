import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { getInsightById } from '@/lib/data';
import { saveInsightAction } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

export default async function AdminInsightEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { id } = await params;
  const { saved } = await searchParams;
  const insight = getInsightById(Number(id));
  if (!insight) notFound();
  return (
    <AdminShell active="/admin/insights">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20 }}>
        <div><h1>{insight.title}</h1><p className="sub" style={{ marginBottom: 0 }}>Editing {insight.slug}</p></div>
        <Link href="/admin/insights" style={{ fontSize: 12, color: 'var(--gold-2)' }}>← All insights</Link>
      </div>
      {saved && <div className="form-success" style={{ marginTop: 18, padding: '12px 16px' }}>Saved.</div>}
      <form action={saveInsightAction} className="admin-panel" encType="multipart/form-data">
        <input type="hidden" name="id" value={insight.id} />
        <div className="admin-form">
          <label>Category<input name="category" defaultValue={insight.category} /></label>
          <label>Read time<input name="readTime" defaultValue={insight.readTime} /></label>
          <label>Date<input name="date" type="date" defaultValue={insight.date} /></label>
          <label>Cover image path<input name="cover" defaultValue={insight.cover} /></label>
          <label className="full">Replace cover (optional upload)<input type="file" name="coverFile" accept="image/jpeg,image/png,image/webp,image/avif" style={{ padding: 8 }} /></label>
          <label className="full">Title (English)<input name="title" defaultValue={insight.title} /></label>
          <label className="full">Title (Arabic)<input name="titleAr" defaultValue={insight.titleAr} dir="rtl" /></label>
          <label className="full">Excerpt (English)<textarea name="excerpt" defaultValue={insight.excerpt} /></label>
          <label className="full">Excerpt (Arabic)<textarea name="excerptAr" defaultValue={insight.excerptAr} dir="rtl" /></label>
          <label className="full">Body (English)<textarea name="body" defaultValue={insight.body.join('\n\n')} style={{ minHeight: 220 }} /></label>
          <label className="full">Body (Arabic)<textarea name="bodyAr" defaultValue={insight.bodyAr.join('\n\n')} style={{ minHeight: 220 }} dir="rtl" /></label>
          <label style={{ flexDirection: 'row', display: 'flex', gap: 8, alignItems: 'center' }}><input type="checkbox" name="published" defaultChecked={insight.published} style={{ width: 'auto' }} /> Published</label>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <button type="submit" className="btn btn-gold btn-sm">Save insight</button>
          <Link href={`/insights/${insight.slug}`} target="_blank" className="btn btn-outline btn-sm">View live page ↗</Link>
        </div>
      </form>
    </AdminShell>
  );
}
