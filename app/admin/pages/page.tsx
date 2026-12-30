import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { getPages } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default function AdminPages() {
  const pages = getPages();
  return (
    <AdminShell active="/admin/pages">
      <h1>Pages</h1>
      <p className="sub">Edit the long-form bilingual content used by About, Export services, Private label, Quality and Catalogues.</p>
      <div className="admin-panel">
        <table className="admin-table">
          <thead><tr><th>ID</th><th>Slug</th><th>Title</th><th>Title (Arabic)</th><th>Paragraphs</th><th></th></tr></thead>
          <tbody>
            {pages.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td><td><code>{p.slug}</code></td><td><strong>{p.title}</strong></td><td dir="rtl">{p.titleAr}</td><td>{p.body.length} EN · {p.bodyAr.length} AR</td>
                <td><Link href={`/admin/pages/${p.id}`} style={{ color: 'var(--gold-2)', fontSize: 12 }}>Edit →</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
