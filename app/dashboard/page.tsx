'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Plus, Loader } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description?: string;
  updated_at: string;
}

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('script_projects')
          .select('id, title, description, updated_at')
          .order('updated_at', { ascending: false });

        if (error) throw error;
        setProjects(data || []);
      } catch (error) {
        console.error('[v0] Error loading projects:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProjects();
  }, [supabase]);

  const handleCreateProject = async () => {
    setIsCreating(true);
    try {
      const { data, error } = await supabase
        .from('script_projects')
        .insert([
          {
            title: 'New Project',
            description: 'Untitled video script project',
            topic: '',
            platform: 'youtube',
            duration: '60s',
            tone: 'cinematic',
          },
        ])
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setProjects([data as Project, ...projects]);
        // Navigate to the new project
        window.location.href = `/dashboard/project/${data.id}`;
      }
    } catch (error) {
      console.error('[v0] Error creating project:', error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Video Script Planner</h1>
          <p className="text-lg text-muted-foreground">Create, edit, and generate AI-powered video scripts</p>
        </div>

        {/* Create Project Button */}
        <div className="mb-8">
          <Button
            onClick={handleCreateProject}
            disabled={isCreating}
            className="gap-2 bg-indigo-600 text-white hover:bg-indigo-700 font-medium"
          >
            {isCreating ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                New Project
              </>
            )}
          </Button>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader className="h-8 w-8 animate-spin text-indigo-600 mx-auto mb-4" />
              <p className="text-foreground">Loading projects...</p>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No projects yet. Create one to get started.</p>
            <Button
              onClick={handleCreateProject}
              className="gap-2 bg-indigo-600 text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Create Your First Project
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} href={`/dashboard/project/${project.id}`}>
                <div className="p-6 rounded-lg border border-slate-700/60 bg-slate-800/30 hover:bg-slate-800/50 transition-all duration-200 cursor-pointer group">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {project.description || 'No description'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-4">
                    Updated {new Date(project.updated_at).toLocaleDateString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
