import { NextResponse } from 'next/server';
import { saveRequest } from '@/lib/db';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        // Simulate email notification
        console.log(`[Admin Notification] New Resume Request from: ${body.email}`);

        await saveRequest({
            email: body.email || 'Anonymous',
            timestamp: Date.now()
        });

        return NextResponse.json({ success: true, message: 'Request sent to admin.' });
    } catch (err) {
        return NextResponse.json({ error: 'Failed to process request.' }, { status: 500 });
    }
}
