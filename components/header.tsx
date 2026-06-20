'use client';

import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-900 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            className="text-foreground hover:bg-slate-800 hover:text-cyan-400"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Video Script Planner</h1>
            <p className="text-sm text-muted-foreground">Documentary: The Digital Age</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="border-slate-700 text-foreground hover:bg-slate-800 hover:border-slate-600"
          >
            Save
          </Button>
          <Button className="bg-indigo-600 text-white hover:bg-indigo-700">
            Export
          </Button>
        </div>
      </div>
    </header>
  );
}
