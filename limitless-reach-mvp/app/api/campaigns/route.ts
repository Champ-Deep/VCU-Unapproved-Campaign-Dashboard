import { NextRequest, NextResponse } from 'next/server';
import campaigns from '@/data/campaigns.json';
import { Campaign, CampaignType, CreateCampaignInput } from '@/lib/types';

// In-memory store for modifications (resets on server restart)
let campaignStore = [...campaigns] as Campaign[];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') as CampaignType | null;

  let result = campaignStore;

  if (type) {
    result = result.filter((c) => c.type === type);
  }

  // Sort by updatedAt descending
  result.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as CreateCampaignInput;

    // Validate required fields
    if (!body.name || !body.type || !body.budget || !body.startDate || !body.endDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newCampaign: Campaign = {
      id: `camp_${Date.now()}`,
      name: body.name,
      type: body.type,
      targetAudience: body.targetAudience || '',
      budget: body.budget,
      startDate: body.startDate,
      endDate: body.endDate,
      status: body.status || 'scheduled',
      leads: 0,
      qualifiedLeads: 0,
      costPerLead: 0,
      costPerEnrollment: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    campaignStore.push(newCampaign);

    return NextResponse.json(newCampaign, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
