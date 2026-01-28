'use client';

import { useState, useEffect } from 'react';
import { Save, LayoutDashboard, FileText, Settings as Variable, ArrowLeft, Loader2, Image as ImageIcon } from 'lucide-react';
import PhotoUpload from '@/components/PhotoUpload';
import Link from 'next/link';

export default function AdminPage() {
    const [settings, setSettings] = useState<{ approvalRequired: boolean }>({ approvalRequired: false });
    const [content, setContent] = useState<any>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        async function fetchData() {
            try {
                const [sRes, cRes] = await Promise.all([
                    fetch('/api/settings'),
                    fetch('/api/content')
                ]);
                const sData = await sRes.json();
                const cData = await cRes.json();
                setSettings(sData);
                setContent(cData);
            } catch (err) {
                console.error("Failed to load data", err);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        setMessage('');
        try {
            await Promise.all([
                fetch('/api/settings', { method: 'POST', body: JSON.stringify(settings) }),
                fetch('/api/content', { method: 'POST', body: JSON.stringify(content) })
            ]);
            setMessage('Changes saved successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('Error saving changes.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Loader2 className="animate-spin" /></div>;

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            {/* Sidebar */}
            <aside style={{ width: '250px', backgroundColor: 'white', padding: '2rem', borderRight: '1px solid #eee', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <LayoutDashboard size={20} /> Admin CMS
                    </h2>
                </div>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ padding: '0.75rem', backgroundColor: '#f0fdf9', color: 'var(--primary)', borderRadius: '4px', fontWeight: 500 }}>
                        General Settings
                    </div>
                    <Link href="/" style={{ padding: '0.75rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ArrowLeft size={16} /> Back to Site
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '3rem', maxWidth: '1000px' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Dashboard</h1>
                    <button className="btn" onClick={handleSave} disabled={saving}>
                        {saving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                        <span style={{ marginLeft: '8px' }}>{saving ? 'Saving...' : 'Save Changes'}</span>
                    </button>
                </header>

                {message && (
                    <div style={{ padding: '1rem', backgroundColor: '#d1fae5', color: '#065f46', borderRadius: '4px', marginBottom: '2rem' }}>
                        {message}
                    </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: '2rem' }}>
                    {/* Content Form */}
                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FileText size={20} /> Website Content
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Hero Title</label>
                                <input
                                    type="text"
                                    value={content.heroTitle || ''}
                                    onChange={(e) => setContent({ ...content, heroTitle: e.target.value })}
                                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Hero Subtitle</label>
                                <input
                                    type="text"
                                    value={content.heroSubtitle || ''}
                                    onChange={(e) => setContent({ ...content, heroSubtitle: e.target.value })}
                                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>About Text</label>
                                <textarea
                                    value={content.aboutText || ''}
                                    onChange={(e) => setContent({ ...content, aboutText: e.target.value })}
                                    rows={5}
                                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', fontFamily: 'inherit' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Contact Email</label>
                                <input
                                    type="email"
                                    value={content.contactEmail || ''}
                                    onChange={(e) => setContent({ ...content, contactEmail: e.target.value })}
                                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Settings & Photo */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                        {/* Download Settings */}
                        <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Variable size={20} /> Download Settings
                            </h3>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: '#f9f9f9', borderRadius: '6px' }}>
                                <div>
                                    <div style={{ fontWeight: 600 }}>Require Approval</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                                        Admin must approve downloads.
                                    </div>
                                </div>
                                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                                    <input
                                        type="checkbox"
                                        checked={settings.approvalRequired}
                                        onChange={(e) => setSettings({ ...settings, approvalRequired: e.target.checked })}
                                        style={{ opacity: 0, width: 0, height: 0 }}
                                    />
                                    <span style={{
                                        position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                                        backgroundColor: settings.approvalRequired ? 'var(--primary)' : '#ccc',
                                        borderRadius: '24px', transition: '.4s'
                                    }}>
                                        <span style={{
                                            position: 'absolute', content: '""', height: '18px', width: '18px', left: '3px', bottom: '3px',
                                            backgroundColor: 'white', borderRadius: '50%', transition: '.4s',
                                            transform: settings.approvalRequired ? 'translateX(26px)' : 'translateX(0)'
                                        }}></span>
                                    </span>
                                </label>
                            </div>
                        </div>

                        {/* Photo Upload */}
                        <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ImageIcon size={20} /> Profile Photo
                            </h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '1rem' }}>
                                Update the professional photo displayed on your request emails or profile.
                            </p>
                            <PhotoUpload
                                currentImage={content.profileImage}
                                onUpdate={(url) => setContent({ ...content, profileImage: url })}
                            />
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
