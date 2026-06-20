'use client';

import { useState, useEffect, useCallback } from 'react';
import { debounce } from 'lodash-es';
import { createClient } from '@/lib/supabase/client';
import { ScriptBeat } from '@/lib/types';
import { Header } from './header';
import { Sidebar } from './sidebar';
import { ScriptGrid } from './script-grid';
import { AiCoWriter } from './ai-cowriter';
import { PreviewBar } from './preview-bar';

interface DashboardScriptEditorProps {
  projectId: string;
  initialTitle?: string;
}

export function DashboardScriptEditor({ projectId, initialTitle = 'Untitled Project' }: DashboardScriptEditorProps) {
  const [project, setProject] = useState({
    id: projectId,
    title: initialTitle,
    beats: [] as ScriptBeat[]
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState('overview');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  // Load project from database
  useEffect(() => {
    const loadProject = async () => {
      setIsLoading(true);
      try {
        const { data: projectData, error: projectError } = await supabase
          .from('script_projects')
          .select('*')
          .eq('id', projectId)
          .single();

        if (projectError) throw projectError;

        if (projectData) {
          setProject(prev => ({
            ...prev,
            title: projectData.title,
            beats: []
          }));
        }

        // Load script rows
        const { data: rowsData, error: rowsError } = await supabase
          .from('script_rows')
          .select('*')
          .eq('project_id', projectId)
          .order('order_index', { ascending: true });

        if (rowsError) throw rowsError;

        if (rowsData) {
          const beats: ScriptBeat[] = rowsData.map((row: any, idx: number) => ({
            id: row.id,
            time: `${row.time_start} - ${row.time_end}`,
            pacing: row.pacing || '',
            visuals: row.visuals || '',
            audio: row.audio || '',
            text: row.text || '',
            dialogue: row.dialogue || ''
          }));
          setProject(prev => ({ ...prev, beats }));
        }
      } catch (error) {
        console.error('[v0] Error loading project:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProject();
  }, [projectId, supabase]);

  // Debounced sync to database
  const debouncedSync = useCallback(
    debounce(async (beats: ScriptBeat[]) => {
      setSyncStatus('saving');
      try {
        // Delete existing rows
        const { error: deleteError } = await supabase
          .from('script_rows')
          .delete()
          .eq('project_id', projectId);

        if (deleteError) throw deleteError;

        // Insert new rows
        if (beats.length > 0) {
          const rowsToInsert = beats.map((beat, idx) => ({
            project_id: projectId,
            order_index: idx,
            time_start: beat.time.split(' - ')[0],
            time_end: beat.time.split(' - ')[1],
            pacing: beat.pacing,
            visuals: beat.visuals,
            audio: beat.audio,
            text: beat.text,
            dialogue: beat.dialogue
          }));

          const { error: insertError } = await supabase
            .from('script_rows')
            .insert(rowsToInsert);

          if (insertError) throw insertError;
        }

        setSyncStatus('saved');
        setTimeout(() => setSyncStatus('idle'), 2000);
      } catch (error) {
        console.error('[v0] Error syncing project:', error);
        setSyncStatus('idle');
      }
    }, 500),
    [projectId, supabase]
  );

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
    const updatedBeats = [...project.beats, newBeat];
    setProject({ ...project, beats: updatedBeats });
    debouncedSync(updatedBeats);
  };

  const handleDeleteBeat = (id: string) => {
    const updatedBeats = project.beats.filter(beat => beat.id !== id);
    setProject({ ...project, beats: updatedBeats });
    debouncedSync(updatedBeats);
  };

  const handleUpdateBeat = (id: string, updatedBeat: Partial<ScriptBeat>) => {
    const updatedBeats = project.beats.map(beat =>
      beat.id === id ? { ...beat, ...updatedBeat } : beat
    );
    setProject({ ...project, beats: updatedBeats });
    debouncedSync(updatedBeats);
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-indigo-600 mx-auto"></div>
          <p className="text-foreground">Loading project...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-slate-900 text-foreground">
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 overflow-hidden relative">
        {sidebarOpen && (
          <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          <ScriptGrid
            beats={project.beats}
            onAddBeat={handleAddBeat}
            onDeleteBeat={handleDeleteBeat}
            onUpdateBeat={handleUpdateBeat}
          />
        </div>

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
        syncStatus={syncStatus}
      />
    </div>
  );
}
