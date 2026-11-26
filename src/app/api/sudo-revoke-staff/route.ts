import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from '@/lib/prisma';
import { verifySudoToken, logAction } from '@/lib/sudo-auth';

export async function POST(request: NextRequest) {
  if (!await verifySudoToken(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id, isActive } = await request.json();
    if (!id || typeof isActive !== 'boolean') {
      return NextResponse.json({ error: 'Valid staff id and isActive boolean are required' }, { status: 400 });
    }

    const staff = await prisma.staff.update({
      where: { id },
      data: { isActive },
    });

    await logAction('SuperAdmin', isActive ? 'Restored Staff' : 'Revoked Staff', id);
    return NextResponse.json(staff);
  } catch (error) {
    console.error('[Sudo Revoke Staff Error]', error);
    return NextResponse.json({ error: 'Failed to update staff status' }, { status: 500 });
  }
}
