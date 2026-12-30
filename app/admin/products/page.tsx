import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { getProducts } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default function AdminProducts() {
  const products = getProducts(true);
  return (
    <AdminShell active="/admin/products">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }}>
        <div><h1>Products</h1><p className="sub" style={{ marginBottom: 0 }}>{products.length} products across 5 divisions. Edit copy, images, SEO fields and publishing state.</p></div>
        <Link href="/admin/products/new" className="btn btn-ink btn-sm">+ New product</Link>
      </div>
      <div className="admin-panel" style={{ marginTop: 24 }}>
        <table className="admin-table">
          <thead><tr><th></th><th>ID</th><th>Name</th><th>Division</th><th>Family</th><th>Album</th><th>Featured</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.images[0] ? <img className="thumb" src={p.images[0]} alt="" /> : '—'}</td>
                <td>{p.id}</td>
                <td><strong>{p.name}</strong><br /><span style={{ color: 'var(--muted)', fontSize: 11 }}>{p.nameAr || '—'}</span></td>
                <td>{p.divisionSlug}</td>
                <td>{p.family}</td>
                <td>{p.images.length} images</td>
                <td>{p.featured ? 'Yes' : '—'}</td>
                <td><span className={`badge ${p.published ? 'done' : ''}`}>{p.published ? 'Live' : 'Draft'}</span></td>
                <td><Link href={`/admin/products/${p.id}`} style={{ color: 'var(--gold-2)', fontSize: 12 }}>Edit →</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
