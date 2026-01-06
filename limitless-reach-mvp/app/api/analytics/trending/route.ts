import { NextRequest, NextResponse } from 'next/server';
import analytics from '@/data/analytics.json';
import { CampaignType } from '@/lib/types';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const campaignType = searchParams.get('campaignType') as CampaignType;

  if (!campaignType || !['enrollment', 'ce', 'alumni'].includes(campaignType)) {
    return NextResponse.json(
      { error: 'Invalid campaign type' },
      { status: 400 }
    );
  }

  const trending = analytics.trending[campaignType];

  if (!trending) {
    return NextResponse.json(
      { error: 'Trending data not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(trending);
}
