import { getContent, getSettings } from '@/lib/db';
import ResumeDownload from '@/components/ResumeDownload';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const content = await getContent();
  const settings = await getSettings();

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation (Placeholder) */}
      <nav className="container" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>VA.</h1>
        <div>
          <a href="/admin" style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Admin Login</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container" style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '800px' }}>
          <p style={{ color: 'var(--primary)', fontWeight: 600, marginBottom: '1rem' }}>HELLO, I AM</p>
          <h1 style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
            {content.heroTitle || 'Vitalis Asanji'}
          </h1>
          <h2 style={{ fontSize: '2rem', color: 'var(--text-light)', marginBottom: '2rem', fontWeight: 300 }}>
            {content.heroSubtitle || 'Software Engineer'}
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '600px', marginBottom: '3rem' }}>
            {content.aboutText}
          </p>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <ResumeDownload approvalRequired={settings.approvalRequired} />
            <a href={`mailto:${content.contactEmail}`} className="btn-outline" style={{ padding: '0.75rem 1.5rem', borderRadius: '4px', fontWeight: 600 }}>
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #eee', padding: '2rem 0', textAlign: 'center', color: 'var(--text-light)' }}>
        <p>&copy; {new Date().getFullYear()} Vitalis Asanji. All rights reserved.</p>
      </footer>
    </main>
  );
}
