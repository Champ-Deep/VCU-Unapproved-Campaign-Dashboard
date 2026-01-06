'use client';

import React, { useState, useEffect } from 'react';
import { Campaign, CampaignType, CampaignStatus, TAB_CONFIGS } from '@/lib/types';
import { campaignApi, exportCampaignsToCSV } from '@/lib/api';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react';
import { toast } from 'sonner';

interface CampaignPerformanceProps {
  campaignType: CampaignType;
  readOnly?: boolean;
}

const STATUS_COLORS: Record<CampaignStatus, string> = {
  active: 'bg-green-100 text-green-800 border-green-200',
  scheduled: 'bg-blue-100 text-blue-800 border-blue-200',
  paused: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  completed: 'bg-gray-100 text-gray-800 border-gray-200',
};

type SortField = 'name' | 'leads' | 'qualifiedLeads' | 'costPerLead' | 'costPerEnrollment' | 'status';
type SortOrder = 'asc' | 'desc';
type DateRange = 'mtd' | '30d' | '90d' | 'all';

export function CampaignPerformance({ campaignType, readOnly = false }: CampaignPerformanceProps) {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dateRange, setDateRange] = useState<DateRange>('mtd');
  const [sortField, setSortField] = useState<SortField>('qualifiedLeads');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const tabConfig = TAB_CONFIGS[campaignType];

  useEffect(() => {
    loadCampaigns();
  }, [campaignType]);

  async function loadCampaigns() {
    try {
      setIsLoading(true);
      const data = await campaignApi.getAll(campaignType);
      setCampaigns(data);
    } catch (error) {
      toast.error('Failed to load campaign data');
    } finally {
      setIsLoading(false);
    }
  }

  function getSortedCampaigns(): Campaign[] {
    return [...campaigns].sort((a, b) => {
      let aVal: string | number | null = a[sortField] as string | number | null;
      let bVal: string | number | null = b[sortField] as string | number | null;

      // Handle null values
      if (aVal === null) aVal = 0;
      if (bVal === null) bVal = 0;

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = (bVal as string).toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });
  }

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  }

  function handleExport() {
    exportCampaignsToCSV(getSortedCampaigns(), `${campaignType}-performance.csv`);
    toast.success('Report exported to CSV');
  }

  const sortedCampaigns = getSortedCampaigns();

  // Calculate totals
  const totals = campaigns.reduce(
    (acc, c) => ({
      leads: acc.leads + c.leads,
      qualifiedLeads: acc.qualifiedLeads + c.qualifiedLeads,
      budget: acc.budget + c.budget,
    }),
    { leads: 0, qualifiedLeads: 0, budget: 0 }
  );

  const avgCostPerLead = totals.qualifiedLeads > 0 ? totals.budget / totals.qualifiedLeads : 0;

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="text-xl">Campaign Performance</CardTitle>
          <div className="flex items-center gap-2">
            <Select value={dateRange} onValueChange={(v) => setDateRange(v as DateRange)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mtd">MTD</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
                <SelectItem value="90d">Last 90 Days</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleExport} disabled={campaigns.length === 0}>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Summary Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-muted/50 rounded-lg">
          <div>
            <p className="text-xs text-muted-foreground">Total Campaigns</p>
            <p className="text-2xl font-bold">{campaigns.length}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Leads</p>
            <p className="text-2xl font-bold">{totals.leads.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Qualified Leads</p>
            <p className="text-2xl font-bold text-green-600">{totals.qualifiedLeads.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Avg Cost/Lead</p>
            <p className="text-2xl font-bold text-brand-gold">${avgCostPerLead.toFixed(2)}</p>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center gap-1">
                    Campaign
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50 text-right"
                  onClick={() => handleSort('leads')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Leads
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50 text-right"
                  onClick={() => handleSort('qualifiedLeads')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Qualified
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50 text-right"
                  onClick={() => handleSort('costPerLead')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Cost/Lead
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50 text-right"
                  onClick={() => handleSort('costPerEnrollment')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Cost/{tabConfig.finalStageLabel.split(' ')[0]}
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center gap-1">
                    Status
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    <div className="animate-pulse text-muted-foreground">Loading performance data...</div>
                  </TableCell>
                </TableRow>
              ) : sortedCampaigns.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    <div className="text-muted-foreground">No campaign data available</div>
                  </TableCell>
                </TableRow>
              ) : (
                sortedCampaigns.map((campaign) => {
                  const conversionRate =
                    campaign.leads > 0
                      ? ((campaign.qualifiedLeads / campaign.leads) * 100).toFixed(1)
                      : '0';

                  return (
                    <TableRow key={campaign.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{campaign.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {campaign.targetAudience}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {campaign.leads.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span className="font-mono text-green-600">
                            {campaign.qualifiedLeads.toLocaleString()}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            ({conversionRate}%)
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        ${campaign.costPerLead.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        {campaign.costPerEnrollment !== null ? (
                          <span className="font-mono">${campaign.costPerEnrollment.toFixed(2)}</span>
                        ) : (
                          <Badge variant="outline" className="text-xs">Phase 2</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={STATUS_COLORS[campaign.status]}>
                          {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
