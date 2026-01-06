'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CampaignType, TAB_CONFIGS } from '@/lib/types';
import { cn } from '@/lib/utils';
import { GraduationCap, Briefcase, Users } from 'lucide-react';

interface TabNavProps {
  activeTab: CampaignType;
  onTabChange?: (tab: CampaignType) => void;
  variant?: 'desktop' | 'mobile';
}

const TAB_ICONS: Record<CampaignType, React.ReactNode> = {
  enrollment: <GraduationCap className="w-4 h-4" />,
  ce: <Briefcase className="w-4 h-4" />,
  alumni: <Users className="w-4 h-4" />,
};

export function TabNav({ activeTab, onTabChange, variant = 'desktop' }: TabNavProps) {
  const pathname = usePathname();
  const isCommandCenter = pathname?.includes('/command-center');

  const tabs = Object.values(TAB_CONFIGS);

  const getTabHref = (tabId: CampaignType) => {
    if (isCommandCenter) {
      return `/${tabId}/command-center`;
    }
    return `/${tabId}`;
  };

  if (variant === 'mobile') {
    return (
      <div className="flex gap-1 min-w-max">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            href={getTabHref(tab.id)}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
              activeTab === tab.id
                ? 'bg-brand-gold/10 text-brand-gold'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            )}
          >
            {TAB_ICONS[tab.id]}
            <span>{tab.shortLabel}</span>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <nav className="flex items-center justify-center gap-1">
      {tabs.map((tab) => (
        <Link
          key={tab.id}
          href={getTabHref(tab.id)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors',
            activeTab === tab.id
              ? 'bg-brand-gold/10 text-brand-gold'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          )}
        >
          {TAB_ICONS[tab.id]}
          <span className="hidden xl:inline">{tab.label}</span>
          <span className="xl:hidden">{tab.shortLabel}</span>
        </Link>
      ))}
    </nav>
  );
}
