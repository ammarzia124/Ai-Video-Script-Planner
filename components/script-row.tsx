'use client';

import { useState } from 'react';
import { Trash2, ChevronDown, ChevronUp, GripVertical, Plus } from 'lucide-react';
import { ScriptBeat } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface ScriptRowProps {
  beat: ScriptBeat;
  isAlternate: boolean;
  onDelete: () => void;
  onUpdate: (beat: Partial<ScriptBeat>) => void;
}

export function ScriptRow({
  beat,
  isAlternate,
  onDelete,
  onUpdate
}: ScriptRowProps) {
  const [expanded, setExpanded] = useState(false);

  const handleFieldChange = (field: keyof ScriptBeat, value: string) => {
    onUpdate({ [field]: value });
  };

  const bgClass = isAlternate ? 'bg-slate-800/30' : 'bg-slate-800/10';

  return (
    <>
      {/* Main Row */}
      <div className={`group grid gap-3 p-3 rounded-lg border border-slate-800/60 ${bgClass} hover:bg-slate-800/50 transition-all duration-200`} style={{
        gridTemplateColumns: '10% 12% 23% 20% 15% 20% 1fr'
      }}>
        {/* Time (Read-only) */}
        <div className="flex items-center justify-center text-sm font-medium text-foreground">
          {beat.time}
        </div>

        {/* Pacing */}
        <textarea
          value={beat.pacing}
          onChange={(e) => handleFieldChange('pacing', e.target.value)}
          className="text-sm text-foreground bg-transparent border border-slate-700 rounded px-3 py-2 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 placeholder-slate-500"
          placeholder="Pacing..."
          rows={1}
        />

        {/* Visuals / B-Roll */}
        <textarea
          value={beat.visuals}
          onChange={(e) => handleFieldChange('visuals', e.target.value)}
          className="text-sm text-foreground bg-transparent border border-slate-700 rounded px-3 py-2 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 placeholder-slate-500"
          placeholder="Visuals..."
          rows={1}
        />

        {/* Audio / SFX */}
        <textarea
          value={beat.audio}
          onChange={(e) => handleFieldChange('audio', e.target.value)}
          className="text-sm text-foreground bg-transparent border border-slate-700 rounded px-3 py-2 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 placeholder-slate-500"
          placeholder="Audio..."
          rows={1}
        />

        {/* On-Screen Text */}
        <textarea
          value={beat.text}
          onChange={(e) => handleFieldChange('text', e.target.value)}
          className="text-sm text-foreground bg-transparent border border-slate-700 rounded px-3 py-2 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 placeholder-slate-500"
          placeholder="Text..."
          rows={1}
        />

        {/* Script Dialogue */}
        <textarea
          value={beat.dialogue}
          onChange={(e) => handleFieldChange('dialogue', e.target.value)}
          className="text-sm text-foreground bg-transparent border border-slate-700 rounded px-3 py-2 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 placeholder-slate-500"
          placeholder="Dialogue..."
          rows={1}
        />

        {/* Actions */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-slate-700"
          >
            <GripVertical className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setExpanded(!expanded)}
            className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-slate-700"
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onDelete}
            className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-500/20"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Expanded Details Row */}
      {expanded && (
        <div className="mt-3 p-4 rounded-lg border border-slate-800/60 bg-slate-800/20 space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase text-muted-foreground block mb-2">Full Dialogue</label>
            <textarea
              value={beat.dialogue}
              onChange={(e) => handleFieldChange('dialogue', e.target.value)}
              className="w-full bg-slate-800 text-foreground text-sm p-3 rounded border border-slate-700 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
              placeholder="Enter full dialogue..."
              rows={4}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase text-muted-foreground block mb-2">Pacing Notes</label>
              <textarea
                value={beat.pacing}
                onChange={(e) => handleFieldChange('pacing', e.target.value)}
                className="w-full bg-slate-800 text-foreground text-sm p-3 rounded border border-slate-700 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
                placeholder="Pacing details..."
                rows={3}
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-muted-foreground block mb-2">Visuals Details</label>
              <textarea
                value={beat.visuals}
                onChange={(e) => handleFieldChange('visuals', e.target.value)}
                className="w-full bg-slate-800 text-foreground text-sm p-3 rounded border border-slate-700 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
                placeholder="Visual details..."
                rows={3}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
