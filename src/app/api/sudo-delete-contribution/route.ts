import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from '@/lib/prisma';
import { verifySudoToken, logAction } from '@/lib/sudo-auth';

export async function POST(request: NextRequest) {
  if (!await verifySudoToken(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: 'Contribution id is required' }, { status: 400 });
    }

    await prisma.$transaction(async (tx) => {
      const existing = await tx.contribution.findUnique({ where: { id } });
      if (!existing) {
        throw new Error('Contribution not found');
      }
      await tx.donor.update({
        where: { id: existing.donorId },
        data: { totalContributed: { decrement: existing.amount } },
      });
      await tx.contribution.delete({ where: { id } });
    });

    await logAction('SuperAdmin', 'Deleted Contribution', id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Sudo Delete Contribution Error]', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to delete contribution' },
      { status: 500 }
    );
  }
}
