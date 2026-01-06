import { NextRequest, NextResponse } from 'next/server';
import leads from '@/data/leads.json';
import { Lead } from '@/lib/types';

let leadStore = [...leads] as Lead[];

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = leadStore.findIndex((l) => l.id === id);

  if (index === -1) {
    return NextResponse.json(
      { error: 'Lead not found' },
      { status: 404 }
    );
  }

  try {
    const body = await request.json().catch(() => ({}));
    const notes = body.notes || null;

    const updatedLead: Lead = {
      ...leadStore[index],
      qualificationStatus: 'qualified',
      sdrNotes: notes || leadStore[index].sdrNotes,
      crmSyncStatus: 'synced',
      crmSyncTimestamp: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    leadStore[index] = updatedLead;

    return NextResponse.json(updatedLead);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to approve lead' },
      { status: 500 }
    );
  }
}
