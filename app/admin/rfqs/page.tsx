import { AdminShell } from '@/components/admin/AdminShell';
import { getMessages, getRfqs } from '@/lib/data';
import { updateMessageStatusAction, updateRfqStatusAction } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

export default function AdminRfqs() {
  const rfqs = getRfqs();
  const messages = getMessages();
  return (
    <AdminShell active="/admin/rfqs">
      <h1>RFQs & messages</h1>
      <p className="sub">Every request submitted through the website is stored here. No automatic email is sent; contact buyers from the details below.</p>
      {rfqs.length === 0 && <div className="admin-panel">No RFQs yet. Submit one from the public RFQ page to test the flow.</div>}
      {rfqs.map((r) => (
        <div className="admin-panel" key={r.id}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <strong style={{ fontFamily: 'var(--serif)', fontSize: 28 }}>{r.ref}</strong>
                <span className={`badge ${r.status === 'new' ? 'new' : 'done'}`}>{r.status}</span>
                <span style={{ color: 'var(--muted)', fontSize: 12 }}>{r.createdAt}</span>
              </div>
              <div style={{ marginTop: 8, fontSize: 13.5, lineHeight: 1.7 }}>
                <strong>{r.contactName}</strong>{r.company ? ` · ${r.company}` : ''}<br />
                <a href={`mailto:${r.email}`} style={{ color: 'var(--gold-2)' }}>{r.email}</a>{r.phone ? ` · ${r.phone}` : ''}<br />
                Destination: {r.country}{r.destinationPort ? ` → ${r.destinationPort}` : ''}{r.incoterm ? ` · ${r.incoterm}` : ''}
              </div>
              {r.message && <p style={{ marginTop: 10, fontSize: 13, color: '#44504b', maxWidth: 700, whiteSpace: 'pre-wrap' }}>{r.message}</p>}
            </div>
            <form action={updateRfqStatusAction} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input type="hidden" name="id" value={r.id} />
              <select name="status" defaultValue={r.status} style={{ border: '1px solid var(--line)', padding: '8px 10px', fontSize: 12, background: '#fff' }}>
                <option value="new">new</option><option value="in_progress">in progress</option><option value="quoted">quoted</option><option value="closed">closed</option>
              </select>
              <button type="submit" className="btn btn-ink btn-sm">Update</button>
            </form>
          </div>
          <table className="admin-table" style={{ marginTop: 16 }}>
            <thead><tr><th>Product</th><th>Quantity</th><th>Packaging preference</th><th>Notes</th></tr></thead>
            <tbody>
              {r.items.map((it) => <tr key={it.productSlug}><td><strong>{it.productName}</strong><br /><span style={{ fontSize: 11, color: 'var(--muted)' }}>{it.productSlug}</span></td><td>{it.quantity || '—'}</td><td>{it.packaging || '—'}</td><td>{it.notes || '—'}</td></tr>)}
            </tbody>
          </table>
        </div>
      ))}

      <h2 id="messages" style={{ marginTop: 46, fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 500 }}>Contact messages</h2>
      <div className="admin-panel">
        <table className="admin-table">
          <thead><tr><th>Date</th><th>From</th><th>Country</th><th>Subject</th><th>Message</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {messages.map((m) => (
              <tr key={m.id}>
                <td style={{ whiteSpace: 'nowrap' }}>{m.createdAt}</td>
                <td><strong>{m.name}</strong><br /><a href={`mailto:${m.email}`} style={{ color: 'var(--gold-2)' }}>{m.email}</a>{m.company ? <><br />{m.company}</> : null}</td>
                <td>{m.country || '—'}</td><td>{m.subject || '—'}</td>
                <td style={{ maxWidth: 420, whiteSpace: 'pre-wrap' }}>{m.message}</td>
                <td><span className={`badge ${m.status === 'new' ? 'new' : 'done'}`}>{m.status}</span></td>
                <td>
                  <form action={updateMessageStatusAction} style={{ display: 'flex', gap: 6 }}>
                    <input type="hidden" name="id" value={m.id} />
                    <select name="status" defaultValue={m.status} style={{ border: '1px solid var(--line)', padding: '6px 8px', fontSize: 11, background: '#fff' }}>
                      <option value="new">new</option><option value="read">read</option><option value="replied">replied</option>
                    </select>
                    <button type="submit" className="btn btn-ink btn-sm">Save</button>
                  </form>
                </td>
              </tr>
            ))}
            {messages.length === 0 && <tr><td colSpan={7}>No messages yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
