'use client';

import { useState } from 'react';
import { Camera, Image as ImageIcon, Check } from 'lucide-react';

export default function PhotoUpload({ currentImage, onUpdate }: { currentImage?: string, onUpdate: (url: string) => void }) {
    const [isUploading, setIsUploading] = useState(false);
    const [preview, setPreview] = useState(currentImage);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setIsUploading(true);
            // Simulate upload delay
            setTimeout(() => {
                const fakeUrl = URL.createObjectURL(e.target.files![0]);
                setPreview(fakeUrl);
                onUpdate(fakeUrl); // In real app, this would be the server URL
                setIsUploading(false);
            }, 1500);
        }
    };

    return (
        <div style={{ border: '2px dashed #ddd', borderRadius: '8px', padding: '2rem', textAlign: 'center', cursor: 'pointer', position: 'relative', backgroundColor: '#fafafa' }}>
            <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
            />

            {isUploading ? (
                <div style={{ color: 'var(--primary)' }}>Uploading...</div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    {preview ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={preview} alt="Profile" style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }} />
                    ) : (
                        <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <ImageIcon size={40} color="#999" />
                        </div>
                    )}
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Camera size={16} />
                        {preview ? 'Change Photo' : 'Upload Photo'}
                    </span>
                </div>
            )}
        </div>
    );
}
