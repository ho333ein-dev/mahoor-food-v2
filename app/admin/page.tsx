import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { getAdminStats, getMessages, getRfqs } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default function AdminDashboard() {
  const stats = getAdminStats();
  const rfqs = getRfqs().slice(0, 5);
  const messages = getMessages().slice(0, 5);
  const cards = [
    ['Live products', stats.products, '/admin/products'],
    ['Quotation requests', stats.rfqs, '/admin/rfqs'],
    ['New RFQs', stats.newRfqs, '/admin/rfqs'],
    ['Messages', stats.messages, '/admin/rfqs#messages'],
    ['Insights', stats.insights, '/admin/insights'],
    ['Editable pages', stats.pages, '/admin/pages'],
  ] as const;
  return (
    <AdminShell active="/admin">
      <h1>Export desk overview</h1>
      <p className="sub">Live data from the SQLite content database. Requests are stored here; email notifications are not configured in this build.</p>
      <div className="admin-cards">
        {cards.map(([label, value, href]) => (
          <Link className="admin-card" href={href} key={label}><div className="n">{value}</div><div className="l">{label}</div></Link>
        ))}
      </div>
      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}><strong>Latest RFQs</strong><Link href="/admin/rfqs" style={{ fontSize: 12, color: 'var(--gold-2)' }}>Manage all →</Link></div>
        <table className="admin-table">
          <thead><tr><th>Reference</th><th>Buyer</th><th>Country</th><th>Items</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {rfqs.map((r) => <tr key={r.id}><td><strong>{r.ref}</strong></td><td>{r.contactName}{r.company ? ` · ${r.company}` : ''}</td><td>{r.country}</td><td>{r.items.length}</td><td><span className={`badge ${r.status === 'new' ? 'new' : 'done'}`}>{r.status}</span></td><td>{r.createdAt}</td></tr>)}
            {rfqs.length === 0 && <tr><td colSpan={6}>No requests yet.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="admin-panel">
        <strong>Latest messages</strong>
        <table className="admin-table" style={{ marginTop: 14 }}>
          <thead><tr><th>From</th><th>Subject</th><th>Country</th><th>Date</th></tr></thead>
          <tbody>
            {messages.map((m) => <tr key={m.id}><td>{m.name} · {m.email}</td><td>{m.subject || '—'}</td><td>{m.country || '—'}</td><td>{m.createdAt}</td></tr>)}
            {messages.length === 0 && <tr><td colSpan={4}>No messages yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
