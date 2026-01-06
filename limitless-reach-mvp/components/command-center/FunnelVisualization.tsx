'use client';

import React, { useState, useEffect } from 'react';
import { CampaignType, FunnelData, TAB_CONFIGS } from '@/lib/types';
import { analyticsApi } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { MousePointerClick, Users, UserCheck, CloudUpload, GraduationCap, Eye } from 'lucide-react';

interface FunnelVisualizationProps {
  campaignType: CampaignType;
}

interface FunnelStage {
  key: keyof FunnelData;
  label: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

export function FunnelVisualization({ campaignType }: FunnelVisualizationProps) {
  const [funnelData, setFunnelData] = useState<FunnelData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const tabConfig = TAB_CONFIGS[campaignType];

  const stages: FunnelStage[] = [
    { key: 'impressions', label: 'Impressions', icon: Eye, color: 'text-slate-600', bgColor: 'bg-slate-100' },
    { key: 'clicks', label: 'Clicks', icon: MousePointerClick, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { key: 'leads', label: 'Leads', icon: Users, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { key: 'qualifiedLeads', label: 'Qualified', icon: UserCheck, color: 'text-brand-gold', bgColor: 'bg-amber-100' },
    { key: 'crmSynced', label: 'CRM Synced', icon: CloudUpload, color: 'text-green-600', bgColor: 'bg-green-100' },
    { key: 'enrolled', label: tabConfig.finalStageLabel, icon: GraduationCap, color: 'text-brand-purple', bgColor: 'bg-purple-100' },
  ];

  useEffect(() => {
    loadFunnelData();
  }, [campaignType]);

  async function loadFunnelData() {
    try {
      setIsLoading(true);
      const data = await analyticsApi.getFunnel(campaignType);
      setFunnelData(data);
    } catch (error) {
      console.error('Failed to load funnel data:', error);
    } finally {
      setIsLoading(false);
    }
  }

  function getConversionRate(currentValue: number, previousValue: number): string {
    if (previousValue === 0) return '0%';
    return ((currentValue / previousValue) * 100).toFixed(1) + '%';
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Campaign Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center">
            <div className="animate-pulse text-muted-foreground">Loading funnel data...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!funnelData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Campaign Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            No funnel data available
          </div>
        </CardContent>
      </Card>
    );
  }

  const maxValue = funnelData.impressions;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Campaign Funnel</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {stages.map((stage, index) => {
            const value = funnelData[stage.key];
            const previousValue = index > 0 ? funnelData[stages[index - 1].key] : value;
            const widthPercentage = maxValue > 0 ? (value / maxValue) * 100 : 0;
            const conversionRate = index > 0 ? getConversionRate(value, previousValue) : null;
            const Icon = stage.icon;

            return (
              <div key={stage.key} className="relative">
                {/* Conversion rate arrow */}
                {conversionRate && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs text-muted-foreground flex items-center gap-1">
                    <span className="text-green-600 font-medium">{conversionRate}</span>
                    <span className="text-xs">conversion</span>
                  </div>
                )}

                <div
                  className={cn(
                    'relative flex items-center gap-3 p-3 rounded-lg transition-all',
                    stage.bgColor
                  )}
                  style={{
                    width: `${Math.max(widthPercentage, 30)}%`,
                    marginLeft: `${(100 - Math.max(widthPercentage, 30)) / 2}%`,
                  }}
                >
                  <div className={cn('p-2 rounded-full bg-white', stage.color)}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{stage.label}</p>
                    <p className={cn('text-2xl font-bold', stage.color)}>
                      {value.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary stats */}
        <div className="mt-6 pt-4 border-t grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-muted-foreground">Overall Conversion</p>
            <p className="text-lg font-bold text-brand-gold">
              {getConversionRate(funnelData.enrolled, funnelData.impressions)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Lead to Qualified</p>
            <p className="text-lg font-bold text-green-600">
              {getConversionRate(funnelData.qualifiedLeads, funnelData.leads)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Qualified to {tabConfig.finalStageLabel}</p>
            <p className="text-lg font-bold text-brand-purple">
              {getConversionRate(funnelData.enrolled, funnelData.qualifiedLeads)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
