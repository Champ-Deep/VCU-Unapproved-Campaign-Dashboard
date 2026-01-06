import { NextRequest, NextResponse } from 'next/server';
import leads from '@/data/leads.json';
import { Lead } from '@/lib/types';

let leadStore = [...leads] as Lead[];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const lead = leadStore.find((l) => l.id === id);

  if (!lead) {
    return NextResponse.json(
      { error: 'Lead not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(lead);
}
