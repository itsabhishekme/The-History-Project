'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface ErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application Error:', error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-10 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
            <AlertTriangle className="h-10 w-10 text-red-500" />
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
            The History Project
          </p>

          <h1 className="mb-4 text-4xl font-bold">
            Something went wrong
          </h1>

          <p className="mb-8 max-w-xl text-slate-400">
            An unexpected error occurred while loading this page.
            Please try again. If the problem continues,
            contact the administrator.
          </p>

          {process.env.NODE_ENV === 'development' && (
            <div className="mb-8 w-full overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-4 text-left">
              <p className="mb-2 text-sm font-semibold text-red-400">
                Development Error
              </p>

              <code className="whitespace-pre-wrap break-words text-xs text-slate-300">
                {error.message}
              </code>

              {error.digest && (
                <p className="mt-3 text-xs text-slate-500">
                  Digest: {error.digest}
                </p>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => reset()}
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-medium transition hover:bg-red-700"
            >
              <RefreshCw className="h-5 w-5" />
              Try Again
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 font-medium transition hover:bg-slate-800"
            >
              <Home className="h-5 w-5" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}