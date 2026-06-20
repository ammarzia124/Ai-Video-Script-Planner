import { DashboardScriptEditor } from '@/components/dashboard-script-editor';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  // Get the authenticated user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  // Get the project
  const { data: project, error } = await supabase
    .from('script_projects')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (error || !project) {
    redirect('/dashboard');
  }

  return (
    <DashboardScriptEditor projectId={id} initialTitle={project.title} />
  );
}
