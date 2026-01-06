import { NextRequest, NextResponse } from 'next/server';
import campaigns from '@/data/campaigns.json';
import leads from '@/data/leads.json';
import analytics from '@/data/analytics.json';
import { CampaignType } from '@/lib/types';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const campaignType = searchParams.get('campaignType') as CampaignType;
  const format = searchParams.get('format') || 'json';

  if (!campaignType || !['enrollment', 'ce', 'alumni'].includes(campaignType)) {
    return NextResponse.json(
      { error: 'Invalid campaign type' },
      { status: 400 }
    );
  }

  const filteredCampaigns = campaigns.filter((c) => c.type === campaignType);
  const filteredLeads = leads.filter((l) => l.campaignType === campaignType);
  const metrics = analytics.metrics[campaignType];

  if (format === 'csv') {
    // Generate CSV content
    const headers = [
      'Report Type',
      'Campaign Type',
      'Date Generated',
      '',
      'SUMMARY METRICS',
      '',
      'Qualified Leads (MTD)',
      'Cost Per Qualified Lead',
      'Active Campaigns',
      'Conversion Rate',
      '',
      'CAMPAIGN BREAKDOWN',
      '',
      'Campaign Name,Status,Budget,Leads,Qualified Leads,Cost Per Lead',
    ];

    const summaryRows = [
      `Monthly Report,${campaignType},${new Date().toISOString().split('T')[0]}`,
      '',
      '',
      '',
      String(metrics.qualifiedLeads),
      `$${metrics.costPerQualifiedLead}`,
      String(metrics.activeCampaigns),
      `${metrics.conversionRate}%`,
      '',
      '',
      '',
    ];

    const campaignRows = filteredCampaigns.map((c) =>
      `"${c.name}",${c.status},$${c.budget},${c.leads},${c.qualifiedLeads},$${c.costPerLead.toFixed(2)}`
    );

    const leadHeaders = [
      '',
      'QUALIFIED LEADS',
      '',
      'Name,Email,Phone,Campaign,Date Qualified,Notes',
    ];

    const qualifiedLeads = filteredLeads.filter((l) => l.qualificationStatus === 'qualified');
    const leadRows = qualifiedLeads.map((l) =>
      `"${l.firstName} ${l.lastName}",${l.email},${l.phone},"${l.campaignName}",${l.updatedAt.split('T')[0]},"${l.sdrNotes || ''}"`
    );

    const csvContent = [
      ...headers,
      ...summaryRows,
      ...campaignRows,
      ...leadHeaders,
      ...leadRows,
    ].join('\n');

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${campaignType}-monthly-report-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    });
  }

  // Return JSON summary
  return NextResponse.json({
    campaignType,
    generatedAt: new Date().toISOString(),
    summary: {
      qualifiedLeads: metrics.qualifiedLeads,
      costPerQualifiedLead: metrics.costPerQualifiedLead,
      activeCampaigns: metrics.activeCampaigns,
      conversionRate: metrics.conversionRate,
    },
    campaigns: filteredCampaigns,
    leads: filteredLeads.filter((l) => l.qualificationStatus === 'qualified'),
  });
}
