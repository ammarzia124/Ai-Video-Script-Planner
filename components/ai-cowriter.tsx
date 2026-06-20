'use client';

import { useState } from 'react';
import { X, Wand2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AiCoWriterProps {
  onClose: () => void;
}

export function AiCoWriter({ onClose }: AiCoWriterProps) {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('cinematic');

  const handleSuggest = () => {
    console.log('Suggesting with tone:', tone, 'prompt:', prompt);
  };

  return (
    <div className="h-full overflow-y-auto flex flex-col bg-slate-800">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-700/60 bg-slate-800 p-6">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Wand2 className="h-5 w-5 text-cyan-400" />
          AI Co-Writer
        </h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-slate-700"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-6 p-6">
        {/* Tone Selector */}
        <div>
          <label className="text-xs font-semibold uppercase text-muted-foreground mb-3 block">
            Tone
          </label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full bg-slate-700 text-foreground text-sm px-3 py-2 rounded border border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 outline-none"
          >
            <option value="cinematic">Cinematic</option>
            <option value="energetic">Energetic</option>
            <option value="educational">Educational</option>
            <option value="conversational">Conversational</option>
            <option value="dramatic">Dramatic</option>
          </select>
        </div>

        {/* Quick Prompts */}
        <div>
          <label className="text-xs font-semibold uppercase text-muted-foreground mb-3 block">
            Quick Suggestions
          </label>
          <div className="space-y-2">
            {[
              'Generate dialogue for this scene',
              'Suggest visual B-roll',
              'Create pacing notes',
              'Add sound effects ideas'
            ].map((quickPrompt) => (
              <button
                key={quickPrompt}
                onClick={() => setPrompt(quickPrompt)}
                className="w-full text-left px-3 py-2.5 text-sm rounded bg-slate-700/50 text-foreground hover:bg-slate-700 transition-colors border border-slate-700 hover:border-slate-600"
              >
                {quickPrompt}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Input */}
        <div>
          <label className="text-xs font-semibold uppercase text-muted-foreground mb-3 block">
            Custom Prompt
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want to generate..."
            className="w-full bg-slate-700 text-foreground text-sm p-3 rounded border border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 outline-none resize-none"
            rows={5}
          />
        </div>

        {/* Pacing Analyzer */}
        <div className="border border-slate-700/60 bg-slate-700/30 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">Pacing Analyzer</h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Average scene duration</span>
              <span className="font-mono text-cyan-300">32.5 sec</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total runtime</span>
              <span className="font-mono text-cyan-300">2:10 min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Dialogue ratio</span>
              <span className="font-mono text-cyan-300">65%</span>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="rounded-lg border border-slate-700/60 bg-slate-700/30 p-3">
          <p className="text-xs text-muted-foreground">
            💡 AI suggestions are creative starting points. Edit and refine to match your vision.
          </p>
        </div>
      </div>

      {/* Footer Button */}
      <div className="sticky bottom-0 border-t border-slate-700/60 bg-slate-800 p-6">
        <Button
          onClick={handleSuggest}
          className="w-full gap-2 bg-indigo-600 text-white hover:bg-indigo-700 font-medium"
        >
          <Send className="h-4 w-4" />
          Generate with AI
        </Button>
      </div>
    </div>
  );
}
