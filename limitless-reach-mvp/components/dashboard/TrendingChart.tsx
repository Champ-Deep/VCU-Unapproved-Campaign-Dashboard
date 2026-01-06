'use client';

import React, { useState, useEffect } from 'react';
import { CampaignType, TrendingDataPoint, TAB_CONFIGS } from '@/lib/types';
import { analyticsApi } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

interface TrendingChartProps {
  campaignType: CampaignType;
}

export function TrendingChart({ campaignType }: TrendingChartProps) {
  const [data, setData] = useState<TrendingDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const tabConfig = TAB_CONFIGS[campaignType];

  useEffect(() => {
    loadTrendingData();
  }, [campaignType]);

  async function loadTrendingData() {
    try {
      setIsLoading(true);
      const response = await analyticsApi.getTrending(campaignType);
      setData(response);
    } catch (error) {
      console.error('Failed to load trending data:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formatTooltipDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  // Calculate totals and averages
  const total = data.reduce((sum, d) => sum + d.qualifiedLeads, 0);
  const average = data.length > 0 ? Math.round(total / data.length) : 0;
  const max = Math.max(...data.map((d) => d.qualifiedLeads), 0);
  const latest = data[data.length - 1]?.qualifiedLeads || 0;
  const previous = data[data.length - 2]?.qualifiedLeads || 0;
  const weekOverWeekChange = previous > 0 ? ((latest - previous) / previous) * 100 : 0;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>90-Day Trend: {tabConfig.metricLabels.qualifiedLeads}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center">
            <div className="animate-pulse text-muted-foreground">Loading chart data...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle>90-Day Trend: {tabConfig.metricLabels.qualifiedLeads}</CardTitle>
          <div className="flex gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Total</p>
              <p className="font-bold text-lg">{total.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Avg/Week</p>
              <p className="font-bold text-lg">{average}</p>
            </div>
            <div>
              <p className="text-muted-foreground">This Week</p>
              <p
                className={`font-bold text-lg ${
                  weekOverWeekChange > 0
                    ? 'text-green-600'
                    : weekOverWeekChange < 0
                    ? 'text-red-600'
                    : ''
                }`}
              >
                {latest}
                {weekOverWeekChange !== 0 && (
                  <span className="text-xs ml-1">
                    ({weekOverWeekChange > 0 ? '+' : ''}
                    {weekOverWeekChange.toFixed(0)}%)
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorQualified" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFB703" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FFB703" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fontSize: 12, fill: '#6b7280' }}
                tickLine={false}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#6b7280' }}
                tickLine={false}
                axisLine={false}
                domain={[0, Math.ceil(max * 1.2)]}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length || !label) return null;

                  return (
                    <div className="bg-white shadow-lg rounded-lg p-3 border">
                      <p className="text-sm text-muted-foreground">
                        {formatTooltipDate(String(label))}
                      </p>
                      <p className="text-lg font-bold text-brand-gold">
                        {payload[0].value} {tabConfig.metricLabels.qualifiedLeads.toLowerCase()}
                      </p>
                    </div>
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="qualifiedLeads"
                stroke="#FFB703"
                strokeWidth={3}
                fill="url(#colorQualified)"
                dot={false}
                activeDot={{
                  r: 6,
                  fill: '#FFB703',
                  stroke: '#fff',
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
