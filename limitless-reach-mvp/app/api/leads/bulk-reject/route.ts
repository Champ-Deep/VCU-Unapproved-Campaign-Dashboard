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

    let rejectedCount = 0;

    ids.forEach((id: string) => {
      const index = leadStore.findIndex((l) => l.id === id);
      if (index !== -1 && leadStore[index].qualificationStatus === 'unqualified') {
        leadStore[index] = {
          ...leadStore[index],
          qualificationStatus: 'rejected',
          sdrNotes: notes || leadStore[index].sdrNotes,
          updatedAt: new Date().toISOString(),
        };
        rejectedCount++;
      }
    });

    return NextResponse.json({
      success: true,
      count: rejectedCount,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to bulk reject leads' },
      { status: 500 }
    );
  }
}
