import { useEffect, useState } from 'react';

interface SaveStatusProps {
  data: any;
}

/**
 * Small status pill that shows "Saving..." whenever data changes,
 * then "Saved to device". Plug into your main wizard layout.
 */
export function SaveStatus({ data }: SaveStatusProps) {
  const [status, setStatus] = useState<'saved' | 'saving'>('saved');

  useEffect(() => {
    setStatus('saving');
    const timer = setTimeout(() => setStatus('saved'), 800);
    return () => clearTimeout(timer);
  }, [data]);

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm border border-slate-200 text-xs font-medium text-slate-500 transition-all">
      {status === 'saving' ? (
        <>
          <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
          Saving...
        </>
      ) : (
        <>
          <span className="w-2 h-2 bg-green-500 rounded-full" />
          Saved to device
        </>
      )}
    </div>
  );
}