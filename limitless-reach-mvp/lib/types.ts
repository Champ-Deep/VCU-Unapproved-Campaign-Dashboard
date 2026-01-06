// User Types
export type UserRole = 'admin' | 'sdr' | 'dashboard_viewer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthUser extends User {
  token: string;
}

// Campaign Types
export type CampaignType = 'enrollment' | 'ce' | 'alumni';
export type CampaignStatus = 'scheduled' | 'active' | 'paused' | 'completed';

export interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  targetAudience: string;
  budget: number;
  startDate: string;
  endDate: string;
  status: CampaignStatus;
  leads: number;
  qualifiedLeads: number;
  costPerLead: number;
  costPerEnrollment: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCampaignInput {
  name: string;
  type: CampaignType;
  targetAudience: string;
  budget: number;
  startDate: string;
  endDate: string;
  status: CampaignStatus;
}

// Lead Types
export type LeadStatus = 'unqualified' | 'qualified' | 'rejected';
export type CRMSyncStatus = 'pending' | 'synced' | 'error';

export interface Lead {
  id: string;
  campaignId: string;
  campaignName: string;
  campaignType: CampaignType;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  campaignSource: string;
  qualificationStatus: LeadStatus;
  sdrNotes: string | null;
  professionalBackground: string | null; // For CE leads
  alumniStatus: string | null; // For Alumni leads (e.g., "Class of 2018, B.S. Nursing")
  crmSyncStatus: CRMSyncStatus;
  crmSyncTimestamp: string | null;
  createdAt: string;
  updatedAt: string;
}

// Analytics Types
export interface FunnelData {
  impressions: number;
  clicks: number;
  leads: number;
  qualifiedLeads: number;
  crmSynced: number;
  enrolled: number; // or "engaged" for alumni
}

export interface FunnelStage {
  name: string;
  value: number;
  conversionRate: number | null;
}

export interface MetricsData {
  qualifiedLeads: number;
  qualifiedLeadsChange: number; // % change from previous period
  costPerQualifiedLead: number;
  costPerQualifiedLeadChange: number;
  costPerEnrollment: number | null;
  conversionRate: number;
  conversionRateChange: number;
  activeCampaigns: number;
}

export interface TrendingDataPoint {
  date: string;
  qualifiedLeads: number;
}

// Tab configuration
export interface TabConfig {
  id: CampaignType;
  label: string;
  shortLabel: string;
  targetAudienceOptions: string[];
  leadExtraField: 'professionalBackground' | 'alumniStatus' | null;
  leadExtraFieldLabel: string | null;
  finalStageLabel: string;
  metricLabels: {
    qualifiedLeads: string;
    costPerLead: string;
    costPerEnrollment: string;
  };
}

export const TAB_CONFIGS: Record<CampaignType, TabConfig> = {
  enrollment: {
    id: 'enrollment',
    label: 'Undergraduate/Graduate Enrollment',
    shortLabel: 'Enrollment',
    targetAudienceOptions: ['Undergraduate', 'Graduate', 'Transfer', 'International'],
    leadExtraField: null,
    leadExtraFieldLabel: null,
    finalStageLabel: 'Enrolled',
    metricLabels: {
      qualifiedLeads: 'Qualified Leads',
      costPerLead: 'Cost Per Qualified Lead',
      costPerEnrollment: 'Cost Per Enrollment',
    },
  },
  ce: {
    id: 'ce',
    label: 'Professional Education / CE',
    shortLabel: 'CE',
    targetAudienceOptions: ['CRNA', 'Healthcare Professionals', 'Nurses', 'Other'],
    leadExtraField: 'professionalBackground',
    leadExtraFieldLabel: 'Professional Background',
    finalStageLabel: 'CE Enrolled',
    metricLabels: {
      qualifiedLeads: 'Qualified CE Participants',
      costPerLead: 'Cost Per CE Participant',
      costPerEnrollment: 'Cost Per CE Enrollment',
    },
  },
  alumni: {
    id: 'alumni',
    label: 'Alumni Outreach',
    shortLabel: 'Alumni',
    targetAudienceOptions: ['Alumni Cohort (Year Range)', 'Degree Type', 'Custom'],
    leadExtraField: 'alumniStatus',
    leadExtraFieldLabel: 'Alumni Status',
    finalStageLabel: 'Engaged',
    metricLabels: {
      qualifiedLeads: 'Qualified Alumni Leads',
      costPerLead: 'Cost Per Alumni Engaged',
      costPerEnrollment: 'Cost Per Alumni Action',
    },
  },
};

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
