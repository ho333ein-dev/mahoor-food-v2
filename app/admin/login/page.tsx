import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { loginAction } from '../actions';

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const session = await getSession();
  if (session) redirect('/admin');
  const { error } = await searchParams;
  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <span className="kicker">Mahoor Food · Admin</span>
        <h1>Export desk sign in</h1>
        <p>Manage products, pages, insights and quotation requests.</p>
        {error && <div className="form-error" role="alert">The email or password is incorrect.</div>}
        <form action={loginAction} style={{ marginTop: 18 }}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="username" defaultValue="admin@mahoorfood.com" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" required autoComplete="current-password" />
          </div>
          <button type="submit" className="btn btn-ink btn-block" style={{ marginTop: 18 }}>Sign in</button>
        </form>
        <p className="admin-note">Default credentials are set in <code>.env</code> (<code>ADMIN_EMAIL</code> / <code>ADMIN_PASSWORD</code>). Change them before production.</p>
        <p className="admin-note"><Link href="/" style={{ textDecoration: 'underline' }}>← Back to website</Link></p>
      </div>
    </div>
  );
}
