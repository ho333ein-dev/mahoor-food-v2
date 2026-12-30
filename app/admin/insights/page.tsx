import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { getInsights } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default function AdminInsights() {
  const insights = getInsights(true);
  return (
    <AdminShell active="/admin/insights">
      <h1>Insights</h1>
      <p className="sub">{insights.length} bilingual field notes published under /insights and /ar/insights.</p>
      <div className="admin-panel">
        <table className="admin-table">
          <thead><tr><th>ID</th><th>Title</th><th>Category</th><th>Date</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {insights.map((n) => <tr key={n.id}><td>{n.id}</td><td><strong>{n.title}</strong><br /><span style={{ fontSize: 11, color: 'var(--muted)' }}>{n.slug}</span></td><td>{n.category}</td><td>{n.date}</td><td><span className={`badge ${n.published ? 'done' : ''}`}>{n.published ? 'Live' : 'Draft'}</span></td><td><Link href={`/admin/insights/${n.id}`} style={{ color: 'var(--gold-2)', fontSize: 12 }}>Edit →</Link></td></tr>)}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
