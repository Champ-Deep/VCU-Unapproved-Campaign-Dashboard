import { NextRequest, NextResponse } from 'next/server';
import leads from '@/data/leads.json';
import { Lead } from '@/lib/types';

let leadStore = [...leads] as Lead[];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ids, notes } = body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { error: 'No lead IDs provided' },
        { status: 400 }
      );
    }

    let approvedCount = 0;

    ids.forEach((id: string) => {
      const index = leadStore.findIndex((l) => l.id === id);
      if (index !== -1 && leadStore[index].qualificationStatus === 'unqualified') {
        leadStore[index] = {
          ...leadStore[index],
          qualificationStatus: 'qualified',
          sdrNotes: notes || leadStore[index].sdrNotes,
          crmSyncStatus: 'synced',
          crmSyncTimestamp: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        approvedCount++;
      }
    });

    return NextResponse.json({
      success: true,
      count: approvedCount,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to bulk approve leads' },
      { status: 500 }
    );
  }
}
