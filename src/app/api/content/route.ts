import { NextResponse } from 'next/server';
import { getContent, saveContent } from '@/lib/db';

export async function GET() {
    const content = await getContent();
    return NextResponse.json(content);
}

export async function POST(req: Request) {
    const body = await req.json();
    await saveContent(body);
    return NextResponse.json({ success: true });
}
