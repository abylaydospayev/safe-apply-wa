interface SelectionCardProps {
  selected: boolean;
  onClick: () => void;
  title: string;
  description: string;
  icon: string;
  className?: string;
}

/**
 * Thumb-friendly selection card (radio replacement).
 * Use for choosing statuses, reasons, etc.
 */
export function SelectionCard({
  selected,
  onClick,
  title,
  description,
  icon,
  className,
}: SelectionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative w-full text-left p-6 rounded-xl border-2 transition-all duration-200
        flex items-start gap-4 group
        ${selected
          ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600'
          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'}
        ${className ?? ''}
      `}
    >
      <div className="text-2xl" aria-hidden="true">
        {icon}
      </div>
      <div>
        <h3
          className={`font-bold text-lg ${
            selected ? 'text-blue-900' : 'text-slate-900'
          }`}
        >
          {title}
        </h3>
        <p className="text-sm text-slate-500 mt-1 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Visual checkmark for clarity */}
      {selected && (
        <div
          className="absolute top-6 right-6 text-blue-600"
          aria-hidden="true"
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
    </button>
  );
}


