'use client';

import { Plus } from 'lucide-react';
import { ScriptBeat } from '@/lib/types';
import { ScriptRow } from './script-row';
import { Button } from '@/components/ui/button';

interface ScriptGridProps {
  beats: ScriptBeat[];
  onAddBeat: () => void;
  onDeleteBeat: (id: string) => void;
  onUpdateBeat: (id: string, beat: Partial<ScriptBeat>) => void;
}

export function ScriptGrid({
  beats,
  onAddBeat,
  onDeleteBeat,
  onUpdateBeat
}: ScriptGridProps) {
  return (
    <div className="flex flex-col h-full bg-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-900 border-b border-slate-800/60 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Script Timeline</h2>
            <p className="text-sm text-muted-foreground">Manage your video script beats</p>
          </div>
          <Button
            onClick={onAddBeat}
            className="gap-2 bg-indigo-600 text-white hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Add Beat
          </Button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {beats.length > 0 ? (
          <div className="space-y-3 p-6">
            {/* Column Headers */}
            <div className="grid gap-3 mb-4" style={{
              gridTemplateColumns: '10% 12% 23% 20% 15% 20%'
            }}>
              <div className="text-xs font-semibold uppercase text-muted-foreground pl-3">Time</div>
              <div className="text-xs font-semibold uppercase text-muted-foreground pl-3">Pacing</div>
              <div className="text-xs font-semibold uppercase text-muted-foreground pl-3">Visuals / B-Roll</div>
              <div className="text-xs font-semibold uppercase text-muted-foreground pl-3">Audio / SFX</div>
              <div className="text-xs font-semibold uppercase text-muted-foreground pl-3">On-Screen Text</div>
              <div className="text-xs font-semibold uppercase text-muted-foreground pl-3">Script Dialogue</div>
            </div>

            {/* Rows */}
            {beats.map((beat, index) => (
              <ScriptRow
                key={beat.id}
                beat={beat}
                isAlternate={index % 2 === 1}
                onDelete={() => onDeleteBeat(beat.id)}
                onUpdate={(updated) => onUpdateBeat(beat.id, updated)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full min-h-96">
            <p className="text-muted-foreground text-center mb-4">No script beats yet. Create your first beat to get started.</p>
            <Button
              onClick={onAddBeat}
              className="gap-2 bg-indigo-600 text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Create Beat
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
