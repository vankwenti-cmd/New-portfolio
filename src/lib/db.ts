import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

export async function getSettings() {
    try {
        const data = await fs.readFile(path.join(DATA_DIR, 'settings.json'), 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        return { approvalRequired: false };
    }
}

export async function saveSettings(settings: any) {
    await fs.writeFile(path.join(DATA_DIR, 'settings.json'), JSON.stringify(settings, null, 2));
}

export async function getContent() {
    try {
        const data = await fs.readFile(path.join(DATA_DIR, 'content.json'), 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        return {};
    }
}

export async function saveContent(content: any) {
    await fs.writeFile(path.join(DATA_DIR, 'content.json'), JSON.stringify(content, null, 2));
}

export async function saveRequest(request: any) {
    const file = path.join(DATA_DIR, 'requests.json');
    try {
        const data = await fs.readFile(file, 'utf-8');
        const requests = JSON.parse(data);
        requests.push({ ...request, date: new Date().toISOString() });
        await fs.writeFile(file, JSON.stringify(requests, null, 2));
    } catch (err) {
        await fs.writeFile(file, JSON.stringify([request], null, 2));
    }
}
