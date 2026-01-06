import { NextRequest, NextResponse } from 'next/server';
import leads from '@/data/leads.json';
import { Lead, CampaignType, LeadStatus } from '@/lib/types';

// In-memory store for modifications
let leadStore = [...leads] as Lead[];

// Export for other route files to access
export { leadStore };

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const campaignType = searchParams.get('campaignType') as CampaignType | null;
  const status = searchParams.get('status') as LeadStatus | null;

  let result = leadStore;

  if (campaignType) {
    result = result.filter((l) => l.campaignType === campaignType);
  }

  if (status) {
    result = result.filter((l) => l.qualificationStatus === status);
  }

  // Sort by createdAt descending (newest first)
  result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return NextResponse.json(result);
}
