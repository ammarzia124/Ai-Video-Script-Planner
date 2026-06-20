import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function SignUpSuccessPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-6">
      <div className="w-full max-w-md text-center">
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-lg p-8">
          <div className="mb-4 text-5xl">✓</div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Account Created!</h1>
          <p className="text-muted-foreground mb-6">
            Please check your email to verify your account. Once verified, you can log in and start creating video scripts.
          </p>

          <Link href="/auth/login">
            <Button className="w-full bg-indigo-600 text-white hover:bg-indigo-700 font-medium py-2">
              Go to Login
            </Button>
          </Link>

          <p className="text-center text-muted-foreground text-sm mt-6">
            Didn&apos;t receive an email?{' '}
            <Link href="/auth/sign-up" className="text-indigo-400 hover:text-indigo-300 font-medium">
              Try again
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
