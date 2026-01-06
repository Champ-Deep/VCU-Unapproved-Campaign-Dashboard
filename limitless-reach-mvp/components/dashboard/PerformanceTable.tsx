'use client';

import React from 'react';
import { CampaignType } from '@/lib/types';
import { CampaignPerformance } from '@/components/command-center/CampaignPerformance';

interface PerformanceTableProps {
  campaignType: CampaignType;
}

export function PerformanceTable({ campaignType }: PerformanceTableProps) {
  return <CampaignPerformance campaignType={campaignType} readOnly />;
}
