'use client';

import { useState } from 'react';
import { X, Wand2, Send, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AiCoWriterProps {
  onClose: () => void;
  onScriptGenerated?: (beats: any[]) => void;
}

export function AiCoWriter({ onClose, onScriptGenerated }: AiCoWriterProps) {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('cinematic');
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('youtube');
  const [duration, setDuration] = useState('60s');
  const [isGenerating, setIsGenerating] = useState(false);
  const [mode, setMode] = useState<'quick' | 'custom'>('quick');

  const handleGenerateScript = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          platform,
          duration,
          tone,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate script');

      const data = await response.json();
      if (data.beats && onScriptGenerated) {
        onScriptGenerated(data.beats);
        onClose();
      }
    } catch (error) {
      console.error('[v0] Script generation failed:', error);
      alert('Failed to generate script. Please try again.');
    } finally {
      setIsGenerating(false);
    }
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

      {/* Mode Toggle */}
      <div className="flex gap-2 p-6 border-b border-slate-700/60">
        <button
          onClick={() => setMode('quick')}
          className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-all ${
            mode === 'quick'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-700/50 text-muted-foreground hover:bg-slate-700'
          }`}
        >
          Generate Script
        </button>
        <button
          onClick={() => setMode('custom')}
          className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-all ${
            mode === 'custom'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-700/50 text-muted-foreground hover:bg-slate-700'
          }`}
        >
          Custom Edits
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-6 p-6 overflow-y-auto">
        {mode === 'quick' ? (
          <>
            {/* Topic Input */}
            <div>
              <label className="text-xs font-semibold uppercase text-muted-foreground mb-3 block">
                Video Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., How to make sourdough bread..."
                className="w-full bg-slate-700 text-foreground text-sm px-3 py-2 rounded border border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 outline-none"
              />
            </div>

            {/* Platform Selector */}
            <div>
              <label className="text-xs font-semibold uppercase text-muted-foreground mb-3 block">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-slate-700 text-foreground text-sm px-3 py-2 rounded border border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 outline-none"
              >
                <option value="youtube">YouTube</option>
                <option value="tiktok">TikTok</option>
                <option value="instagram">Instagram</option>
                <option value="linkedin">LinkedIn</option>
              </select>
            </div>

            {/* Duration Selector */}
            <div>
              <label className="text-xs font-semibold uppercase text-muted-foreground mb-3 block">
                Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-slate-700 text-foreground text-sm px-3 py-2 rounded border border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 outline-none"
              >
                <option value="15s">15 seconds</option>
                <option value="30s">30 seconds</option>
                <option value="60s">1 minute</option>
                <option value="120s">2 minutes</option>
              </select>
            </div>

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

            {/* Info Box */}
            <div className="rounded-lg border border-slate-700/60 bg-slate-700/30 p-3">
              <p className="text-xs text-muted-foreground">
                Our AI will generate a complete video script with hooks, visuals, audio cues, and dialogue optimized for your platform.
              </p>
            </div>
          </>
        ) : (
          <>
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

            {/* Prompt Input */}
            <div>
              <label className="text-xs font-semibold uppercase text-muted-foreground mb-3 block">
                Custom Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to generate for the current scene..."
                className="w-full bg-slate-700 text-foreground text-sm p-3 rounded border border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 outline-none resize-none"
                rows={5}
              />
            </div>

            {/* Info Box */}
            <div className="rounded-lg border border-slate-700/60 bg-slate-700/30 p-3">
              <p className="text-xs text-muted-foreground">
                Use custom prompts to generate suggestions for specific scenes or elements.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Footer Button */}
      <div className="sticky bottom-0 border-t border-slate-700/60 bg-slate-800 p-6">
        <Button
          onClick={handleGenerateScript}
          disabled={isGenerating}
          className="w-full gap-2 bg-indigo-600 text-white hover:bg-indigo-700 font-medium disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Loader className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              {mode === 'quick' ? 'Generate Full Script' : 'Generate Suggestion'}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
