'use client';

import React, { useState, useEffect } from 'react';
import { Lead, CampaignType, LeadStatus, TAB_CONFIGS } from '@/lib/types';
import { leadApi, exportLeadsToCSV } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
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
import { LeadDetailCard } from './LeadDetailCard';
import { Search, Download, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface LeadQueueProps {
  campaignType: CampaignType;
}

const STATUS_COLORS: Record<LeadStatus, string> = {
  unqualified: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  qualified: 'bg-green-100 text-green-800 border-green-200',
  rejected: 'bg-red-100 text-red-800 border-red-200',
};

export function LeadQueue({ campaignType }: LeadQueueProps) {
  const { hasPermission } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'all'>('unqualified');
  const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set());
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isBulkActionOpen, setIsBulkActionOpen] = useState(false);
  const [bulkAction, setBulkAction] = useState<'approve' | 'reject'>('approve');
  const [bulkNotes, setBulkNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const tabConfig = TAB_CONFIGS[campaignType];
  const canQualify = hasPermission('canQualifyLeads');

  useEffect(() => {
    loadLeads();
  }, [campaignType]);

  useEffect(() => {
    filterLeads();
  }, [leads, searchTerm, statusFilter]);

  async function loadLeads() {
    try {
      setIsLoading(true);
      const data = await leadApi.getAll({ campaignType });
      setLeads(data);
    } catch (error) {
      toast.error('Failed to load leads');
    } finally {
      setIsLoading(false);
    }
  }

  function filterLeads() {
    let result = [...leads];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (l) =>
          l.firstName.toLowerCase().includes(term) ||
          l.lastName.toLowerCase().includes(term) ||
          l.email.toLowerCase().includes(term) ||
          l.campaignName.toLowerCase().includes(term)
      );
    }

    if (statusFilter !== 'all') {
      result = result.filter((l) => l.qualificationStatus === statusFilter);
    }

    setFilteredLeads(result);
  }

  function handleSelectAll(checked: boolean) {
    if (checked) {
      const unqualifiedIds = filteredLeads
        .filter((l) => l.qualificationStatus === 'unqualified')
        .map((l) => l.id);
      setSelectedLeads(new Set(unqualifiedIds));
    } else {
      setSelectedLeads(new Set());
    }
  }

  function handleSelectLead(leadId: string, checked: boolean) {
    const newSelected = new Set(selectedLeads);
    if (checked) {
      newSelected.add(leadId);
    } else {
      newSelected.delete(leadId);
    }
    setSelectedLeads(newSelected);
  }

  async function handleBulkAction() {
    if (selectedLeads.size === 0) return;

    setIsProcessing(true);

    try {
      const ids = Array.from(selectedLeads);
      if (bulkAction === 'approve') {
        await leadApi.bulkApprove(ids, bulkNotes || undefined);
        toast.success(`${ids.length} leads approved successfully`);
      } else {
        await leadApi.bulkReject(ids, bulkNotes || undefined);
        toast.success(`${ids.length} leads rejected`);
      }

      setSelectedLeads(new Set());
      setBulkNotes('');
      setIsBulkActionOpen(false);
      loadLeads();
    } catch (error) {
      toast.error('Failed to process leads');
    } finally {
      setIsProcessing(false);
    }
  }

  function openBulkModal(action: 'approve' | 'reject') {
    setBulkAction(action);
    setIsBulkActionOpen(true);
  }

  function handleLeadUpdated() {
    setSelectedLead(null);
    loadLeads();
  }

  function handleExport() {
    exportLeadsToCSV(filteredLeads, `${campaignType}-leads.csv`);
    toast.success('Leads exported to CSV');
  }

  const unqualifiedCount = leads.filter((l) => l.qualificationStatus === 'unqualified').length;
  const qualifiedCount = leads.filter((l) => l.qualificationStatus === 'qualified').length;
  const selectableLeads = filteredLeads.filter((l) => l.qualificationStatus === 'unqualified');
  const allSelectableSelected =
    selectableLeads.length > 0 && selectableLeads.every((l) => selectedLeads.has(l.id));

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl">Lead Queue</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {unqualifiedCount} unqualified | {qualifiedCount} qualified
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={loadLeads} disabled={isLoading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              disabled={filteredLeads.length === 0}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters and Bulk Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(v) => setStatusFilter(v as LeadStatus | 'all')}
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Leads</SelectItem>
              <SelectItem value="unqualified">Unqualified</SelectItem>
              <SelectItem value="qualified">Qualified</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bulk Action Buttons */}
        {canQualify && selectedLeads.size > 0 && (
          <div className="flex items-center gap-2 mb-4 p-3 bg-muted rounded-lg">
            <span className="text-sm font-medium">{selectedLeads.size} selected</span>
            <Button
              size="sm"
              className="bg-green-600 hover:bg-green-700"
              onClick={() => openBulkModal('approve')}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Bulk Approve
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => openBulkModal('reject')}
            >
              <XCircle className="w-4 h-4 mr-2" />
              Bulk Reject
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setSelectedLeads(new Set())}
            >
              Clear Selection
            </Button>
          </div>
        )}

        {/* Table */}
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {canQualify && (
                  <TableHead className="w-12">
                    <Checkbox
                      checked={allSelectableSelected}
                      onCheckedChange={handleSelectAll}
                      disabled={selectableLeads.length === 0}
                    />
                  </TableHead>
                )}
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Campaign</TableHead>
                {tabConfig.leadExtraField && (
                  <TableHead>{tabConfig.leadExtraFieldLabel}</TableHead>
                )}
                <TableHead>Status</TableHead>
                <TableHead>Date Added</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={canQualify ? 7 : 6} className="h-24 text-center">
                    <div className="animate-pulse text-muted-foreground">Loading leads...</div>
                  </TableCell>
                </TableRow>
              ) : filteredLeads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={canQualify ? 7 : 6} className="h-24 text-center">
                    <div className="text-muted-foreground">
                      {leads.length === 0 ? 'No leads yet' : 'No leads match your filters'}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredLeads.map((lead) => (
                  <TableRow
                    key={lead.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedLead(lead)}
                  >
                    {canQualify && (
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedLeads.has(lead.id)}
                          onCheckedChange={(checked) =>
                            handleSelectLead(lead.id, checked as boolean)
                          }
                          disabled={lead.qualificationStatus !== 'unqualified'}
                        />
                      </TableCell>
                    )}
                    <TableCell className="font-medium">
                      {lead.firstName} {lead.lastName}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{lead.email}</p>
                        <p className="text-muted-foreground">{lead.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p className="font-medium">{lead.campaignName}</p>
                        <p className="text-muted-foreground text-xs">{lead.campaignSource}</p>
                      </div>
                    </TableCell>
                    {tabConfig.leadExtraField && (
                      <TableCell className="max-w-[200px]">
                        <p className="text-sm truncate">
                          {lead[tabConfig.leadExtraField] || '-'}
                        </p>
                      </TableCell>
                    )}
                    <TableCell>
                      <Badge variant="outline" className={STATUS_COLORS[lead.qualificationStatus]}>
                        {lead.qualificationStatus.charAt(0).toUpperCase() +
                          lead.qualificationStatus.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadDetailCard
          lead={selectedLead}
          campaignType={campaignType}
          isOpen={!!selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdate={handleLeadUpdated}
        />
      )}

      {/* Bulk Action Modal */}
      <Dialog open={isBulkActionOpen} onOpenChange={setIsBulkActionOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {bulkAction === 'approve' ? 'Bulk Approve Leads' : 'Bulk Reject Leads'}
            </DialogTitle>
            <DialogDescription>
              You are about to {bulkAction} {selectedLeads.size} lead
              {selectedLeads.size !== 1 ? 's' : ''}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Notes (optional)</Label>
              <Textarea
                placeholder={`Add a note for ${bulkAction === 'approve' ? 'approved' : 'rejected'} leads...`}
                value={bulkNotes}
                onChange={(e) => setBulkNotes(e.target.value)}
                maxLength={500}
              />
              <p className="text-xs text-muted-foreground">
                {bulkNotes.length}/500 characters
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsBulkActionOpen(false)}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              onClick={handleBulkAction}
              disabled={isProcessing}
              className={
                bulkAction === 'approve'
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-red-600 hover:bg-red-700'
              }
            >
              {isProcessing
                ? 'Processing...'
                : `${bulkAction === 'approve' ? 'Approve' : 'Reject'} ${selectedLeads.size} Lead${selectedLeads.size !== 1 ? 's' : ''}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
