'use client';

import { Play, Download, Wand2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PreviewBarProps {
  onToggleAi: () => void;
  aiPanelOpen?: boolean;
  projectTitle: string;
  beatCount: number;
  syncStatus?: 'idle' | 'saving' | 'saved';
}

export function PreviewBar({
  onToggleAi,
  aiPanelOpen = false,
  projectTitle,
  beatCount,
  syncStatus = 'idle'
}: PreviewBarProps) {
  const syncStatusText =
    syncStatus === 'saving'
      ? 'Saving to cloud...'
      : syncStatus === 'saved'
        ? 'Saved to cloud'
        : 'Auto-save enabled';

  const syncStatusColor =
    syncStatus === 'saving'
      ? 'text-amber-400'
      : syncStatus === 'saved'
        ? 'text-green-400'
        : 'text-muted-foreground';

  return (
    <footer className="sticky bottom-0 border-t border-slate-800/60 bg-slate-900 px-6 py-4 z-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <p className="font-medium text-foreground">{projectTitle}</p>
            <p className={`text-xs ${syncStatusColor}`}>{beatCount} beats • {syncStatusText}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="gap-2 border-slate-700 text-foreground hover:bg-slate-800 hover:border-slate-600"
          >
            <Eye className="h-4 w-4" />
            Preview
          </Button>
          <Button
            variant="outline"
            className={`gap-2 border-slate-700 text-foreground hover:bg-slate-800 hover:border-slate-600 ${
              aiPanelOpen ? 'bg-slate-800 border-cyan-500/50' : ''
            }`}
            onClick={onToggleAi}
          >
            <Wand2 className="h-4 w-4" />
            AI Writer
          </Button>
          <Button
            className="gap-2 bg-slate-700 text-slate-100 hover:bg-slate-600"
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button
            className="gap-2 bg-indigo-600 text-white hover:bg-indigo-700 font-medium"
          >
            <Play className="h-4 w-4" />
            Generate
          </Button>
        </div>
      </div>
    </footer>
  );
}
