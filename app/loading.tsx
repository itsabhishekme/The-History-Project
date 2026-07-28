import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <div className="flex flex-col items-center gap-6">
        {/* Spinner */}
        <Loader2 className="h-14 w-14 animate-spin text-amber-600" />

        {/* Title */}
        <h1 className="text-3xl font-bold tracking-wide text-gray-900 dark:text-white">
          The History Project
        </h1>

        {/* Subtitle */}
        <p className="max-w-md text-center text-base text-gray-600 dark:text-gray-400">
          Loading history, documentaries, archives, and timeless stories...
        </p>

        {/* Progress Bar */}
        <div className="h-1.5 w-72 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-amber-600"></div>
        </div>

        {/* Footer */}
        <p className="text-sm text-gray-500 dark:text-gray-500">
          A Soulful Chronicles Production
        </p>
      </div>
    </main>
  );
}