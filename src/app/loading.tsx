/**
 * Global Loading State for App Router
 * Shown during route transitions and data fetching
 */

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900">
      <div className="relative">
        {/* Spinner */}
        <div className="w-20 h-20 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
        
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-teal-600 dark:text-teal-400 font-bold text-sm">
            Loading
          </div>
        </div>
      </div>
    </div>
  );
}
