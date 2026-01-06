'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { CampaignType, TAB_CONFIGS, MetricsData } from '@/lib/types';
import { TrendingUp, TrendingDown, DollarSign, Users, Activity, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickStatsProps {
  campaignType: CampaignType;
  metrics: MetricsData | null;
  isLoading?: boolean;
}

export function QuickStats({ campaignType, metrics, isLoading }: QuickStatsProps) {
  const tabConfig = TAB_CONFIGS[campaignType];

  if (isLoading || !metrics) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 border-b">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="p-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-24 mb-2" />
            <div className="h-8 bg-gray-200 rounded w-16" />
          </Card>
        ))}
      </div>
    );
  }

  const stats = [
    {
      label: tabConfig.metricLabels.qualifiedLeads,
      sublabel: 'This Month',
      value: metrics.qualifiedLeads.toLocaleString(),
      change: metrics.qualifiedLeadsChange,
      icon: Users,
      color: 'text-brand-gold',
    },
    {
      label: tabConfig.metricLabels.costPerLead,
      sublabel: '',
      value: `$${metrics.costPerQualifiedLead.toLocaleString()}`,
      change: metrics.costPerQualifiedLeadChange * -1, // Negative is good for cost
      icon: DollarSign,
      color: 'text-green-600',
    },
    {
      label: 'Active Campaigns',
      sublabel: '',
      value: metrics.activeCampaigns.toString(),
      change: null,
      icon: Target,
      color: 'text-blue-600',
    },
    {
      label: 'Conversion Rate',
      sublabel: '',
      value: `${metrics.conversionRate.toFixed(1)}%`,
      change: metrics.conversionRateChange,
      icon: Activity,
      color: 'text-brand-purple',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50/50 border-b">
      {stats.map((stat, index) => (
        <Card key={index} className="p-4 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground truncate">
                {stat.label}
              </p>
              {stat.sublabel && (
                <p className="text-[10px] text-muted-foreground">{stat.sublabel}</p>
              )}
              <p className={cn('text-2xl font-bold mt-1', stat.color)}>
                {stat.value}
              </p>
            </div>
            <stat.icon className={cn('w-5 h-5', stat.color)} />
          </div>
          {stat.change !== null && (
            <div className="flex items-center gap-1 mt-2">
              {stat.change > 0 ? (
                <TrendingUp className="w-3 h-3 text-green-500" />
              ) : stat.change < 0 ? (
                <TrendingDown className="w-3 h-3 text-red-500" />
              ) : null}
              <span
                className={cn(
                  'text-xs font-medium',
                  stat.change > 0 ? 'text-green-600' : stat.change < 0 ? 'text-red-600' : 'text-muted-foreground'
                )}
              >
                {stat.change > 0 ? '+' : ''}{stat.change.toFixed(1)}% vs last month
              </span>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
