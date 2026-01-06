import { NextRequest, NextResponse } from 'next/server';
import analytics from '@/data/analytics.json';
import { CampaignType } from '@/lib/types';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const campaignType = searchParams.get('campaignType') as CampaignType;
  const dateRange = searchParams.get('dateRange') || 'mtd';

  if (!campaignType || !['enrollment', 'ce', 'alumni'].includes(campaignType)) {
    return NextResponse.json(
      { error: 'Invalid campaign type' },
      { status: 400 }
    );
  }

  const metrics = analytics.metrics[campaignType];

  if (!metrics) {
    return NextResponse.json(
      { error: 'Metrics not found' },
      { status: 404 }
    );
  }

  // In a real app, dateRange would filter the metrics
  // For MVP, we return the same mock data
  return NextResponse.json(metrics);
}
