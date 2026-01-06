import {
  Campaign,
  CreateCampaignInput,
  Lead,
  CampaignType,
  LeadStatus,
  FunnelData,
  MetricsData,
  TrendingDataPoint,
  ApiResponse
} from './types';

const API_BASE = '/api';

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Campaign API
export const campaignApi = {
  getAll: (type?: CampaignType) =>
    fetchApi<Campaign[]>(`/campaigns${type ? `?type=${type}` : ''}`),

  getById: (id: string) =>
    fetchApi<Campaign>(`/campaigns/${id}`),

  create: (data: CreateCampaignInput) =>
    fetchApi<Campaign>('/campaigns', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<Campaign>) =>
    fetchApi<Campaign>(`/campaigns/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchApi<{ success: boolean }>(`/campaigns/${id}`, {
      method: 'DELETE',
    }),
};

// Lead API
export const leadApi = {
  getAll: (params?: { campaignType?: CampaignType; status?: LeadStatus }) => {
    const searchParams = new URLSearchParams();
    if (params?.campaignType) searchParams.set('campaignType', params.campaignType);
    if (params?.status) searchParams.set('status', params.status);
    const query = searchParams.toString();
    return fetchApi<Lead[]>(`/leads${query ? `?${query}` : ''}`);
  },

  getById: (id: string) =>
    fetchApi<Lead>(`/leads/${id}`),

  approve: (id: string, notes?: string) =>
    fetchApi<Lead>(`/leads/${id}/approve`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    }),

  reject: (id: string, notes?: string) =>
    fetchApi<Lead>(`/leads/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    }),

  bulkApprove: (ids: string[], notes?: string) =>
    fetchApi<{ success: boolean; count: number }>('/leads/bulk-approve', {
      method: 'POST',
      body: JSON.stringify({ ids, notes }),
    }),

  bulkReject: (ids: string[], notes?: string) =>
    fetchApi<{ success: boolean; count: number }>('/leads/bulk-reject', {
      method: 'POST',
      body: JSON.stringify({ ids, notes }),
    }),
};

// Analytics API
export const analyticsApi = {
  getFunnel: (campaignType: CampaignType) =>
    fetchApi<FunnelData>(`/analytics/funnel?campaignType=${campaignType}`),

  getMetrics: (campaignType: CampaignType, dateRange: 'mtd' | '30d' | '90d' = 'mtd') =>
    fetchApi<MetricsData>(`/analytics/metrics?campaignType=${campaignType}&dateRange=${dateRange}`),

  getTrending: (campaignType: CampaignType) =>
    fetchApi<TrendingDataPoint[]>(`/analytics/trending?campaignType=${campaignType}`),
};

// Reports API
export const reportsApi = {
  getMonthlyReport: (campaignType: CampaignType) =>
    fetchApi<Blob>(`/reports/monthly?campaignType=${campaignType}`),

  downloadCSV: async (campaignType: CampaignType) => {
    const response = await fetch(`${API_BASE}/reports/monthly?campaignType=${campaignType}&format=csv`);
    if (!response.ok) throw new Error('Failed to download report');

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${campaignType}-report-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  },
};

// Export campaigns to CSV
export function exportCampaignsToCSV(campaigns: Campaign[], filename: string = 'campaigns.csv') {
  const headers = ['Name', 'Type', 'Status', 'Budget', 'Start Date', 'End Date', 'Leads', 'Qualified Leads', 'Cost/Lead'];
  const rows = campaigns.map(c => [
    c.name,
    c.type,
    c.status,
    c.budget.toString(),
    c.startDate,
    c.endDate,
    c.leads.toString(),
    c.qualifiedLeads.toString(),
    c.costPerLead.toFixed(2),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}

// Export leads to CSV
export function exportLeadsToCSV(leads: Lead[], filename: string = 'leads.csv') {
  const headers = ['Name', 'Email', 'Phone', 'Campaign', 'Status', 'Date Added', 'Notes'];
  const rows = leads.map(l => [
    `${l.firstName} ${l.lastName}`,
    l.email,
    l.phone,
    l.campaignName,
    l.qualificationStatus,
    new Date(l.createdAt).toLocaleDateString(),
    l.sdrNotes || '',
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}
