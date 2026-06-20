'use client';

import { useState } from 'react';
import { FileText, Clock, Settings, Share2, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  currentTab?: string;
  onTabChange?: (tab: string) => void;
}

export function Sidebar({ currentTab = 'overview', onTabChange }: SidebarProps) {
  const [activeTab, setActiveTab] = useState(currentTab);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  const isTabActive = (tab: string) => activeTab === tab;

  const TabButton = ({ tab, label, icon: Icon }: { tab: string; label: string; icon: React.ComponentType<{ className: string }> }) => (
    <button
      onClick={() => handleTabClick(tab)}
      className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all duration-200 ${
        isTabActive(tab)
          ? 'bg-indigo-600/20 text-indigo-300 font-medium'
          : 'text-muted-foreground hover:text-foreground hover:bg-slate-700/50'
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );

  return (
    <aside className="w-64 border-r border-slate-800/60 bg-slate-800 p-4 flex flex-col h-full">
      <nav className="space-y-6 flex-1">
        {/* Project Section */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase text-muted-foreground px-3">
            Project
          </h3>
          <div className="space-y-1">
            <TabButton tab="overview" label="Script Overview" icon={FileText} />
            <TabButton tab="timeline" label="Timeline" icon={Clock} />
            <TabButton tab="collaborators" label="Collaborators" icon={Share2} />
          </div>
        </div>

        {/* Tools Section */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase text-muted-foreground px-3">
            Tools
          </h3>
          <button className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-slate-700/50 transition-all duration-200">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </button>
        </div>

        {/* Recent Projects Section */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase text-muted-foreground px-3">
            Recent Projects
          </h3>
          <div className="space-y-1">
            {['Marketing Campaign', 'Product Demo', 'Brand Story'].map((project) => (
              <button
                key={project}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-slate-700/50 transition-all duration-200"
              >
                <span className="truncate">{project}</span>
                <MoreVertical className="h-3 w-3" />
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Footer Info */}
      <div className="border-t border-slate-700/50 pt-4">
        <p className="text-xs text-muted-foreground">Workspace: Digital Age</p>
      </div>
    </aside>
  );
}
