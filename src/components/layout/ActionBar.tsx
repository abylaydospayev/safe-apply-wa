interface ActionBarProps {
  onBack?: () => void;
  onNext: () => void;
  isLastStep?: boolean;
  nextLabel?: string;
  backLabel?: string;
  disabled?: boolean;
}

/**
 * Sticky mobile action bar to keep primary actions within thumb reach.
 * Falls back to normal inline layout on desktop.
 */
export function ActionBar({
  onBack,
  onNext,
  isLastStep,
  nextLabel,
  backLabel = 'Back',
  disabled,
}: ActionBarProps) {
  const finalNextLabel =
    nextLabel ?? (isLastStep ? 'Complete & Download' : 'Next Step →');

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:static md:bg-transparent md:border-0 md:shadow-none md:mt-8">
      <div className="max-w-3xl mx-auto flex gap-4">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="flex-1 md:flex-none px-6 py-3.5 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors text-sm"
          >
            {backLabel}
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          disabled={disabled}
          className={`
            flex-1 px-8 py-3.5 rounded-lg text-white font-bold shadow-lg shadow-blue-500/25 
            transition-all active:scale-[0.98] text-sm
            ${isLastStep ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}
            ${disabled ? 'opacity-60 cursor-not-allowed hover:bg-blue-600' : ''}
          `}
        >
          {finalNextLabel}
        </button>
      </div>
    </div>
  );
}


