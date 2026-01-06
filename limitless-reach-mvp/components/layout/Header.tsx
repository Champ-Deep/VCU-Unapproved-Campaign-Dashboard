'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { UserMenu } from './UserMenu';
import { TabNav } from './TabNav';
import { CampaignType } from '@/lib/types';

interface HeaderProps {
  activeTab: CampaignType;
  onTabChange?: (tab: CampaignType) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-gold flex items-center justify-center">
            <span className="text-white font-bold text-sm">LR</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-semibold text-lg leading-none">Limitless Reach</h1>
            <p className="text-xs text-muted-foreground">VCU Campaign Dashboard</p>
          </div>
        </div>

        {/* Tab Navigation (Desktop) */}
        <div className="hidden lg:block flex-1 px-8">
          <TabNav activeTab={activeTab} onTabChange={onTabChange} />
        </div>

        {/* User Menu */}
        <UserMenu />
      </div>

      {/* Tab Navigation (Mobile/Tablet) */}
      <div className="lg:hidden border-t px-4 py-2 overflow-x-auto">
        <TabNav activeTab={activeTab} onTabChange={onTabChange} variant="mobile" />
      </div>
    </header>
  );
}
