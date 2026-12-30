import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { getProductById } from '@/lib/data';
import { DIVISIONS } from '@/data/divisions';
import { saveProductAction } from '@/app/admin/actions';
import type { Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

const text = (v: string) => v;
const lines = (v: string[]) => v.join('\n');
const paras = (v: string[]) => v.join('\n\n');

export default async function AdminProductEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { id } = await params;
  const { saved } = await searchParams;
  const isNew = id === 'new';
  const product: Product | null = isNew ? null : getProductById(Number(id));
  if (!isNew && !product) notFound();
  const p: Partial<Product> = product || { divisionSlug: 'fisheries-caviar', images: [], published: true };
  return (
    <AdminShell active="/admin/products">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }}>
        <div><h1>{isNew ? 'New product' : p.name}</h1><p className="sub" style={{ marginBottom: 0 }}>{isNew ? 'Create a product in the catalogue database.' : `Editing /product/${p.slug} · ${p.images?.length || 0} images in album`}</p></div>
        <Link href="/admin/products" style={{ fontSize: 12, color: 'var(--gold-2)' }}>← All products</Link>
      </div>
      {saved && <div className="form-success" style={{ marginTop: 18, padding: '12px 16px' }}>Saved. Changes are live on the website.</div>}
      <form action={saveProductAction} className="admin-panel" encType="multipart/form-data">
        <input type="hidden" name="id" value={product?.id || ''} />
        <div className="admin-form">
          <label>Slug (URL)<input name="slug" defaultValue={p.slug || ''} required /></label>
          <label>Division<select name="divisionSlug" defaultValue={p.divisionSlug}>{DIVISIONS.map((d) => <option value={d.slug} key={d.slug}>{d.name}</option>)}</select></label>
          <label>Name (English)<input name="name" defaultValue={p.name || ''} required /></label>
          <label>Name (Arabic)<input name="nameAr" defaultValue={p.nameAr || ''} dir="rtl" /></label>
          <label>Family (English)<input name="family" defaultValue={p.family || ''} /></label>
          <label>Family (Arabic)<input name="familyAr" defaultValue={p.familyAr || ''} dir="rtl" /></label>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center', paddingTop: 18 }}>
            <label style={{ flexDirection: 'row', display: 'flex', gap: 8, alignItems: 'center' }}><input type="checkbox" name="featured" defaultChecked={!!p.featured} style={{ width: 'auto' }} /> Featured on homepage</label>
            <label style={{ flexDirection: 'row', display: 'flex', gap: 8, alignItems: 'center' }}><input type="checkbox" name="published" defaultChecked={p.published !== false} style={{ width: 'auto' }} /> Published</label>
          </div>
        </div>

        <h3 style={{ margin: '26px 0 10px', fontFamily: 'var(--serif)', fontSize: 24 }}>English content</h3>
        <div className="admin-form">
          <label className="full">Short introduction<textarea name="short" defaultValue={p.short || ''} required /></label>
          <label className="full">Body paragraphs (blank line between paragraphs)<textarea name="body" defaultValue={paras(p.body || [])} style={{ minHeight: 160 }} /></label>
          <label>Characteristics (one per line)<textarea name="characteristics" defaultValue={lines(p.characteristics || [])} /></label>
          <label>Forms (one per line)<textarea name="forms" defaultValue={lines(p.forms || [])} /></label>
          <label>Processing<textarea name="processing" defaultValue={p.processing || ''} /></label>
          <label>Applications (one per line)<textarea name="applications" defaultValue={lines(p.applications || [])} /></label>
          <label>Packaging<textarea name="packaging" defaultValue={p.packaging || ''} /></label>
          <label>Origin<input name="origin" defaultValue={p.origin || ''} /></label>
          <label>Storage<textarea name="storage" defaultValue={p.storage || ''} /></label>
          <label>Shelf life<textarea name="shelfLife" defaultValue={p.shelfLife || ''} /></label>
          <label className="full">Quality documents<textarea name="quality" defaultValue={p.quality || ''} /></label>
        </div>

        <h3 style={{ margin: '26px 0 10px', fontFamily: 'var(--serif)', fontSize: 24 }}>Arabic content</h3>
        <div className="admin-form" dir="rtl">
          <label className="full">Short introduction (Arabic)<textarea name="shortAr" defaultValue={p.shortAr || ''} /></label>
          <label className="full">Body paragraphs (blank line between paragraphs)<textarea name="bodyAr" defaultValue={paras(p.bodyAr || [])} style={{ minHeight: 140 }} /></label>
          <label>Forms (one per line)<textarea name="formsAr" defaultValue={lines(p.formsAr || [])} /></label>
          <label>Applications (one per line)<textarea name="applicationsAr" defaultValue={lines(p.applicationsAr || [])} /></label>
          <label>Packaging<textarea name="packagingAr" defaultValue={p.packagingAr || ''} /></label>
          <label>Origin<input name="originAr" defaultValue={p.originAr || ''} /></label>
          <label>Storage<textarea name="storageAr" defaultValue={p.storageAr || ''} /></label>
        </div>

        <h3 style={{ margin: '26px 0 10px', fontFamily: 'var(--serif)', fontSize: 24 }}>Album & SEO</h3>
        <div className="admin-form">
          <label className="full">Image paths (one per line — album order)<textarea name="imagesText" defaultValue={lines(p.images || [])} style={{ minHeight: 120 }} /></label>
          <label className="full">Upload new images (appended to album, max 8MB each, JPG/PNG/WebP/AVIF)<input type="file" name="imageFiles" accept="image/jpeg,image/png,image/webp,image/avif" multiple style={{ padding: 8 }} /></label>
          <label>SEO title<input name="seoTitle" defaultValue={p.seoTitle || ''} placeholder={p.name || ''} /></label>
          <label>SEO description<textarea name="seoDescription" defaultValue={p.seoDescription || ''} placeholder={p.short || ''} /></label>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 26, flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-gold btn-sm">Save product</button>
          {!isNew && p.slug && <Link href={`/product/${p.slug}`} target="_blank" className="btn btn-outline btn-sm">View live page ↗</Link>}
        </div>
      </form>
    </AdminShell>
  );
}
