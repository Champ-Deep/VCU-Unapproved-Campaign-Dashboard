'use client';

import React, { useState, useEffect } from 'react';
import { Campaign, CampaignType, CampaignStatus, TAB_CONFIGS } from '@/lib/types';
import { campaignApi, exportCampaignsToCSV } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { CampaignForm } from './CampaignForm';
import { Plus, Search, Download, Pencil, Trash2, ArrowUpDown } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CampaignListProps {
  campaignType: CampaignType;
}

const STATUS_COLORS: Record<CampaignStatus, string> = {
  active: 'bg-green-100 text-green-800 border-green-200',
  scheduled: 'bg-blue-100 text-blue-800 border-blue-200',
  paused: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  completed: 'bg-gray-100 text-gray-800 border-gray-200',
};

type SortField = 'name' | 'status' | 'budget' | 'startDate' | 'leads' | 'qualifiedLeads' | 'costPerLead';
type SortOrder = 'asc' | 'desc';

export function CampaignList({ campaignType }: CampaignListProps) {
  const { hasPermission } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | 'all'>('all');
  const [sortField, setSortField] = useState<SortField>('startDate');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [deletingCampaign, setDeletingCampaign] = useState<Campaign | null>(null);

  const tabConfig = TAB_CONFIGS[campaignType];

  useEffect(() => {
    loadCampaigns();
  }, [campaignType]);

  useEffect(() => {
    filterAndSortCampaigns();
  }, [campaigns, searchTerm, statusFilter, sortField, sortOrder]);

  async function loadCampaigns() {
    try {
      setIsLoading(true);
      const data = await campaignApi.getAll(campaignType);
      setCampaigns(data);
    } catch (error) {
      toast.error('Failed to load campaigns');
    } finally {
      setIsLoading(false);
    }
  }

  function filterAndSortCampaigns() {
    let result = [...campaigns];

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter((c) =>
        c.name.toLowerCase().includes(term) ||
        c.targetAudience.toLowerCase().includes(term)
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      result = result.filter((c) => c.status === statusFilter);
    }

    // Sort
    result.sort((a, b) => {
      let aVal: string | number = a[sortField] as string | number;
      let bVal: string | number = b[sortField] as string | number;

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

    setFilteredCampaigns(result);
  }

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  }

  function handleCreateClick() {
    setEditingCampaign(null);
    setIsFormOpen(true);
  }

  function handleEditClick(campaign: Campaign) {
    setEditingCampaign(campaign);
    setIsFormOpen(true);
  }

  async function handleDeleteConfirm() {
    if (!deletingCampaign) return;

    try {
      await campaignApi.delete(deletingCampaign.id);
      toast.success('Campaign deleted successfully');
      loadCampaigns();
    } catch (error) {
      toast.error('Failed to delete campaign');
    } finally {
      setDeletingCampaign(null);
    }
  }

  function handleFormSuccess() {
    setIsFormOpen(false);
    setEditingCampaign(null);
    loadCampaigns();
  }

  function handleExport() {
    exportCampaignsToCSV(filteredCampaigns, `${campaignType}-campaigns.csv`);
    toast.success('Campaigns exported to CSV');
  }

  const canCreate = hasPermission('canCreateCampaigns');
  const canEdit = hasPermission('canEditCampaigns');
  const canDelete = hasPermission('canDeleteCampaigns');

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="text-xl">{tabConfig.shortLabel} Campaigns</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              disabled={filteredCampaigns.length === 0}
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            {canCreate && (
              <Button
                size="sm"
                className="bg-brand-gold hover:bg-brand-gold/90 text-black"
                onClick={handleCreateClick}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Campaign
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(v) => setStatusFilter(v as CampaignStatus | 'all')}
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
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
                    Campaign Name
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
                <TableHead
                  className="cursor-pointer hover:bg-muted/50 text-right"
                  onClick={() => handleSort('budget')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Budget
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleSort('startDate')}
                >
                  <div className="flex items-center gap-1">
                    Dates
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
                {(canEdit || canDelete) && <TableHead className="w-20">Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center">
                    <div className="animate-pulse text-muted-foreground">Loading campaigns...</div>
                  </TableCell>
                </TableRow>
              ) : filteredCampaigns.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center">
                    <div className="text-muted-foreground">
                      {campaigns.length === 0 ? (
                        <div className="space-y-2">
                          <p>No campaigns yet</p>
                          {canCreate && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={handleCreateClick}
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Create your first campaign
                            </Button>
                          )}
                        </div>
                      ) : (
                        'No campaigns match your filters'
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredCampaigns.map((campaign) => (
                  <TableRow key={campaign.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">
                      <div>
                        <p>{campaign.name}</p>
                        <p className="text-xs text-muted-foreground">{campaign.targetAudience}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={STATUS_COLORS[campaign.status]}>
                        {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${campaign.budget.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{new Date(campaign.startDate).toLocaleDateString()}</p>
                        <p className="text-muted-foreground">
                          to {new Date(campaign.endDate).toLocaleDateString()}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono">{campaign.leads}</TableCell>
                    <TableCell className="text-right font-mono text-green-600">
                      {campaign.qualifiedLeads}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${campaign.costPerLead.toFixed(2)}
                    </TableCell>
                    {(canEdit || canDelete) && (
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {canEdit && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditClick(campaign)}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                          )}
                          {canDelete && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setDeletingCampaign(campaign)}
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      {/* Create/Edit Form Modal */}
      <CampaignForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCampaign(null);
        }}
        onSuccess={handleFormSuccess}
        campaignType={campaignType}
        campaign={editingCampaign}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deletingCampaign} onOpenChange={() => setDeletingCampaign(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Campaign</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{deletingCampaign?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingCampaign(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteConfirm}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
