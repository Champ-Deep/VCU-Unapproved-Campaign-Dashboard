import { NextRequest, NextResponse } from 'next/server';
import campaigns from '@/data/campaigns.json';
import { Campaign } from '@/lib/types';

// In-memory store (shared with parent route - in production, use a proper database)
let campaignStore = [...campaigns] as Campaign[];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const campaign = campaignStore.find((c) => c.id === id);

  if (!campaign) {
    return NextResponse.json(
      { error: 'Campaign not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(campaign);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = campaignStore.findIndex((c) => c.id === id);

  if (index === -1) {
    return NextResponse.json(
      { error: 'Campaign not found' },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    const updatedCampaign: Campaign = {
      ...campaignStore[index],
      ...body,
      id: campaignStore[index].id, // Prevent ID change
      createdAt: campaignStore[index].createdAt, // Preserve creation date
      updatedAt: new Date().toISOString(),
    };

    campaignStore[index] = updatedCampaign;

    return NextResponse.json(updatedCampaign);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = campaignStore.findIndex((c) => c.id === id);

  if (index === -1) {
    return NextResponse.json(
      { error: 'Campaign not found' },
      { status: 404 }
    );
  }

  // Soft delete - change status to 'completed' (in production, use a deleted flag)
  campaignStore.splice(index, 1);

  return NextResponse.json({ success: true });
}
