'use client';

import React, { useState, useEffect } from 'react';
import { CampaignType, MetricsData, TAB_CONFIGS } from '@/lib/types';
import { analyticsApi } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Users, DollarSign, Target, Activity } from 'lucide-react';

interface MetricCardsProps {
  campaignType: CampaignType;
}

export function MetricCards({ campaignType }: MetricCardsProps) {
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const tabConfig = TAB_CONFIGS[campaignType];

  useEffect(() => {
    loadMetrics();
  }, [campaignType]);

  async function loadMetrics() {
    try {
      setIsLoading(true);
      const data = await analyticsApi.getMetrics(campaignType);
      setMetrics(data);
    } catch (error) {
      console.error('Failed to load metrics:', error);
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 bg-gray-200 rounded w-24 mb-3" />
              <div className="h-10 bg-gray-200 rounded w-20 mb-2" />
              <div className="h-3 bg-gray-200 rounded w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="col-span-full">
          <CardContent className="p-6 text-center text-muted-foreground">
            No metrics data available
          </CardContent>
        </Card>
      </div>
    );
  }

  const cards = [
    {
      title: tabConfig.metricLabels.qualifiedLeads,
      subtitle: 'This Month',
      value: metrics.qualifiedLeads.toLocaleString(),
      change: metrics.qualifiedLeadsChange,
      icon: Users,
      color: 'text-brand-gold',
      bgColor: 'bg-amber-50',
    },
    {
      title: tabConfig.metricLabels.costPerLead,
      subtitle: '',
      value: `$${metrics.costPerQualifiedLead.toLocaleString()}`,
      change: metrics.costPerQualifiedLeadChange * -1, // Negative is good for costs
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: tabConfig.metricLabels.costPerEnrollment,
      subtitle: campaignType === 'alumni' ? '' : '',
      value: metrics.costPerEnrollment !== null ? `$${metrics.costPerEnrollment.toLocaleString()}` : 'Phase 2',
      change: null,
      icon: Target,
      color: metrics.costPerEnrollment !== null ? 'text-brand-purple' : 'text-muted-foreground',
      bgColor: metrics.costPerEnrollment !== null ? 'bg-purple-50' : 'bg-gray-50',
      isPlaceholder: metrics.costPerEnrollment === null,
    },
    {
      title: 'Conversion Rate',
      subtitle: 'Lead to Qualified',
      value: `${metrics.conversionRate.toFixed(1)}%`,
      change: metrics.conversionRateChange,
      icon: Activity,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-muted-foreground truncate">
                    {card.title}
                  </p>
                  {card.subtitle && (
                    <p className="text-xs text-muted-foreground">{card.subtitle}</p>
                  )}
                  <p className={cn('text-3xl font-bold mt-2', card.color)}>
                    {card.value}
                  </p>
                </div>
                <div className={cn('p-3 rounded-lg', card.bgColor)}>
                  <Icon className={cn('w-6 h-6', card.color)} />
                </div>
              </div>
              {card.change !== null && !card.isPlaceholder ? (
                <div className="flex items-center gap-1 mt-3">
                  {card.change > 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : card.change < 0 ? (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  ) : null}
                  <span
                    className={cn(
                      'text-sm font-medium',
                      card.change > 0
                        ? 'text-green-600'
                        : card.change < 0
                        ? 'text-red-600'
                        : 'text-muted-foreground'
                    )}
                  >
                    {card.change > 0 ? '+' : ''}
                    {card.change.toFixed(1)}%
                  </span>
                  <span className="text-sm text-muted-foreground">vs last month</span>
                </div>
              ) : card.isPlaceholder ? (
                <p className="text-xs text-muted-foreground mt-3">
                  Available after CRM integration
                </p>
              ) : null}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
