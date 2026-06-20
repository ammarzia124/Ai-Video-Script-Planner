import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function Page() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      redirect('/dashboard');
    }
  } catch (error) {
    // If there's an error getting the user, just show the landing page
    console.error('[v0] Error checking auth:', error);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-foreground">AI Video Script Planner</div>
          <div className="flex gap-3">
            <Link href="/auth/login">
              <Button variant="outline" className="border-slate-700 text-foreground hover:bg-slate-800">
                Log In
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
          Create Professional Video Scripts in Minutes
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Powered by AI, designed for creators. Generate, edit, and organize video scripts with our intelligent planner.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/sign-up">
            <Button size="lg" className="bg-indigo-600 text-white hover:bg-indigo-700 font-medium">
              Start Creating Free
            </Button>
          </Link>
          <Link href="/auth/login">
            <Button size="lg" variant="outline" className="border-slate-700 text-foreground hover:bg-slate-800">
              Sign In
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-lg border border-slate-700/60 bg-slate-800/30">
            <h3 className="text-lg font-semibold text-foreground mb-3">AI-Powered Generation</h3>
            <p className="text-muted-foreground">Generate complete video scripts with AI, optimized for hooks, pacing, and platform-specific CTAs.</p>
          </div>
          <div className="p-8 rounded-lg border border-slate-700/60 bg-slate-800/30">
            <h3 className="text-lg font-semibold text-foreground mb-3">Multi-Column Editor</h3>
            <p className="text-muted-foreground">Edit timing, visuals, audio, text, and dialogue all in one place with real-time collaboration.</p>
          </div>
          <div className="p-8 rounded-lg border border-slate-700/60 bg-slate-800/30">
            <h3 className="text-lg font-semibold text-foreground mb-3">Cloud Sync & Storage</h3>
            <p className="text-muted-foreground">All your projects automatically saved to the cloud with instant sync across devices.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
