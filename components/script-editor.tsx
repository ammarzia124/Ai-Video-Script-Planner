'use client';

import { useState } from 'react';
import { Project, ScriptBeat } from '@/lib/types';
import { Header } from './header';
import { Sidebar } from './sidebar';
import { ScriptGrid } from './script-grid';
import { AiCoWriter } from './ai-cowriter';
import { PreviewBar } from './preview-bar';

const INITIAL_PROJECT: Project = {
  id: '1',
  title: 'Documentary: The Digital Age',
  description: 'A 5-minute documentary exploring digital transformation',
  beats: [
    {
      id: '1',
      time: '0:00 - 0:10',
      pacing: 'Slow intro fade-in',
      visuals: 'Black screen, company logo',
      audio: 'Ambient drone sound',
      text: 'THE DIGITAL AGE',
      dialogue: '[No dialogue]'
    },
    {
      id: '2',
      time: '0:10 - 0:35',
      pacing: 'Building momentum',
      visuals: 'B-roll: City skyline, people working on laptops',
      audio: 'Uplifting music, subtle SFX transitions',
      text: 'How technology is reshaping our world',
      dialogue: 'In the past decade, digital transformation has fundamentally changed how we live and work.'
    },
    {
      id: '3',
      time: '0:35 - 1:00',
      pacing: 'Medium pace, narrative flow',
      visuals: 'Interview footage, graph animations',
      audio: 'Interview audio, background music',
      text: 'Key Statistics',
      dialogue: 'Over 5 billion people now use the internet daily, connecting communities across the globe.'
    },
    {
      id: '4',
      time: '1:00 - 1:30',
      pacing: 'Quick cuts, dynamic',
      visuals: 'Fast-paced B-roll montage',
      audio: 'Upbeat music, quick SFX hits',
      text: 'Innovation in Action',
      dialogue: 'From AI to cloud computing, innovation is accelerating at an unprecedented pace.'
    }
  ]
};

export function ScriptEditor() {
  const [project, setProject] = useState<Project>(INITIAL_PROJECT);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState('overview');

  const handleAddBeat = () => {
    const newBeat: ScriptBeat = {
      id: String(Date.now()),
      time: `${project.beats.length}:00 - ${project.beats.length}:30`,
      pacing: 'Medium pace',
      visuals: 'B-roll or interview',
      audio: 'Background music',
      text: 'Scene title',
      dialogue: 'Dialogue or narration'
    };
    setProject({
      ...project,
      beats: [...project.beats, newBeat]
    });
  };

  const handleDeleteBeat = (id: string) => {
    setProject({
      ...project,
      beats: project.beats.filter(beat => beat.id !== id)
    });
  };

  const handleUpdateBeat = (id: string, updatedBeat: Partial<ScriptBeat>) => {
    setProject({
      ...project,
      beats: project.beats.map(beat =>
        beat.id === id ? { ...beat, ...updatedBeat } : beat
      )
    });
  };

  return (
    <div className="flex h-screen flex-col bg-slate-900 text-foreground">
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 overflow-hidden relative">
        {sidebarOpen && (
          <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <ScriptGrid
            beats={project.beats}
            onAddBeat={handleAddBeat}
            onDeleteBeat={handleDeleteBeat}
            onUpdateBeat={handleUpdateBeat}
          />
        </div>

        {/* AI Panel Slide-in Sheet */}
        {aiPanelOpen && (
          <div className="absolute inset-y-0 right-0 w-96 bg-slate-800 border-l border-slate-700 shadow-xl overflow-y-auto slide-in-from-right">
            <AiCoWriter onClose={() => setAiPanelOpen(false)} />
          </div>
        )}
      </div>

      <PreviewBar
        onToggleAi={() => setAiPanelOpen(!aiPanelOpen)}
        aiPanelOpen={aiPanelOpen}
        projectTitle={project.title}
        beatCount={project.beats.length}
      />
    </div>
  );
}
