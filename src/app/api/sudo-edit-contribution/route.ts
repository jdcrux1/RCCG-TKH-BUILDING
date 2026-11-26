import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from '@/lib/prisma';
import { verifySudoToken, logAction } from '@/lib/sudo-auth';

export async function POST(request: NextRequest) {
  if (!await verifySudoToken(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id, amount } = await request.json();
    if (!id || amount === undefined || amount === null) {
      return NextResponse.json({ error: 'Contribution id and amount are required' }, { status: 400 });
    }

    const newAmount = BigInt(amount);
    if (newAmount < BigInt(0)) {
      return NextResponse.json({ error: 'Amount cannot be negative' }, { status: 400 });
    }

    const updated = await prisma.$transaction(async (tx) => {
      const existing = await tx.contribution.findUnique({ where: { id } });
      if (!existing) {
        throw new Error('Contribution not found');
      }
      const delta = newAmount - existing.amount;
      const record = await tx.contribution.update({
        where: { id },
        data: { amount: newAmount },
      });
      if (delta !== BigInt(0)) {
        await tx.donor.update({
          where: { id: existing.donorId },
          data: { totalContributed: { increment: delta } },
        });
      }
      return record;
    });

    await logAction('SuperAdmin', 'Edited Contribution', id, `Amount: ${newAmount.toString()}`);
    return NextResponse.json(updated);
  } catch (error) {
    console.error('[Sudo Edit Contribution Error]', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to edit contribution' },
      { status: 500 }
    );
  }
}
