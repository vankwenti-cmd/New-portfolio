import { NextResponse } from 'next/server';
import { getSettings } from '@/lib/db';
import fs from 'fs/promises';
import path from 'path';

export async function GET() {
    const settings = await getSettings();

    if (settings.approvalRequired) {
        return NextResponse.json({ error: 'Approval required to download resume.' }, { status: 403 });
    }

    try {
        const filePath = path.join(process.cwd(), 'data', 'resume.pdf');
        const fileBuffer = await fs.readFile(filePath);

        return new NextResponse(fileBuffer, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'attachment; filename="Vitalis_Asanji_Resume.pdf"',
            },
        });
    } catch (err) {
        return NextResponse.json({ error: 'Resume file not found.' }, { status: 404 });
    }
}
