import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from '@/lib/prisma';
import { verifySudoToken, logAction } from '@/lib/sudo-auth';

export async function POST(request: NextRequest) {
  if (!await verifySudoToken(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { key, value } = await request.json();
    if (!key || value === undefined) {
      return NextResponse.json({ error: 'Key and value are required' }, { status: 400 });
    }

    const systemVar = await prisma.systemVariable.upsert({
      where: { key: String(key) },
      update: { value: String(value) },
      create: { key: String(key), value: String(value) },
    });

    await logAction('SuperAdmin', 'Updated System Variable', undefined, `${key}=${value}`);
    return NextResponse.json(systemVar);
  } catch (error) {
    console.error('[Sudo Update System Variable Error]', error);
    return NextResponse.json({ error: 'Failed to update system variable' }, { status: 500 });
  }
}
