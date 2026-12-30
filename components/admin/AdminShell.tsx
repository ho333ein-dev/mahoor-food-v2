import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { logoutAction } from '@/app/admin/actions';

const links = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/rfqs', label: 'RFQs & messages' },
  { href: '/admin/pages', label: 'Pages' },
  { href: '/admin/insights', label: 'Insights' },
];

export async function AdminShell({ active, children }: { active: string; children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect('/admin/login');
  return (
    <div className="admin-shell">
      <div className="admin-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">MAHOOR <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '.18em', verticalAlign: 'middle' }}>ADMIN</span></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 12 }}>
          <span style={{ color: 'rgba(244,239,228,.6)' }}>{session.name} · {session.email}</span>
          <Link href="/" target="_blank">View site ↗</Link>
          <form action={logoutAction}><button type="submit" style={{ background: 'transparent', border: '1px solid rgba(244,239,228,.35)', color: 'var(--gold-light)', padding: '7px 11px', fontSize: 11, fontFamily: 'var(--mono)', letterSpacing: '.08em' }}>Sign out</button></form>
        </div>
      </div>
      <div className="admin-body">
        <aside className="admin-side">
          {links.map((l) => <Link key={l.href} href={l.href} className={active === l.href ? 'is-active' : ''}>{l.label}</Link>)}
          <div style={{ marginTop: 'auto', padding: '12px 8px', fontSize: 11, color: 'rgba(244,239,228,.4)', lineHeight: 1.6 }}>SQLite · self-hosted CMS<br />Uploads in <code>/public/uploads</code></div>
        </aside>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
