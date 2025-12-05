import { ConfidenceLevel } from '../types';

interface ConfidenceIndicatorProps {
  level: ConfidenceLevel;
  showLabel?: boolean;
}

const CONFIDENCE_STYLES: Record<ConfidenceLevel, { bg: string; text: string; label: string }> = {
  high: {
    bg: 'bg-green-500',
    text: 'text-green-700',
    label: 'High',
  },
  medium: {
    bg: 'bg-yellow-500',
    text: 'text-yellow-700',
    label: 'Medium',
  },
  low: {
    bg: 'bg-red-500',
    text: 'text-red-700',
    label: 'Low',
  },
};

export function ConfidenceIndicator({ level, showLabel = false }: ConfidenceIndicatorProps) {
  const style = CONFIDENCE_STYLES[level];

  return (
    <div className="flex items-center gap-1">
      <div className={`w-2 h-2 rounded-full ${style.bg}`} title={`${style.label} confidence`} />
      {showLabel && (
        <span className={`text-xs ${style.text}`}>{style.label}</span>
      )}
    </div>
  );
}
