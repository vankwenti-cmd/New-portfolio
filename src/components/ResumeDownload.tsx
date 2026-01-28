'use client';

import { useState } from 'react';
import styles from './ResumeDownload.module.css';
import { Download, Send } from 'lucide-react';

interface Props {
    approvalRequired: boolean;
}

export default function ResumeDownload({ approvalRequired }: Props) {
    const [showRequestForm, setShowRequestForm] = useState(false);
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    const handleDownload = () => {
        if (approvalRequired) {
            setShowRequestForm(true);
        } else {
            window.location.href = '/api/resume/download';
        }
    };

    const handleRequest = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            const res = await fetch('/api/resume/request', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            if (res.ok) {
                setStatus('sent');
            } else {
                setStatus('error');
            }
        } catch (err) {
            setStatus('error');
        }
    };

    if (status === 'sent') {
        return <p className={styles.message}>Request sent successfully! The admin will review it shortly.</p>;
    }

    return (
        <div className={styles.container}>
            {!showRequestForm ? (
                <button className="btn" onClick={handleDownload}>
                    <Download size={20} style={{ marginRight: '8px' }} />
                    Download Resume
                </button>
            ) : (
                <form onSubmit={handleRequest} className={styles.form}>
                    <p style={{ marginBottom: '0.5rem' }}>Administrator approval required.</p>
                    <input
                        type="email"
                        required
                        placeholder="Enter your email..."
                        className={styles.input}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button type="submit" className="btn" disabled={status === 'sending'}>
                        {status === 'sending' ? 'Sending...' : 'Request Access'}
                        <Send size={16} style={{ marginLeft: '8px' }} />
                    </button>
                </form>
            )}
        </div>
    );
}
