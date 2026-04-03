import './ui.css';

export interface SegmentedControlOption {
  label: string;
  value: string;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value: string;
  onChange?: (value: string) => void;
}

export function SegmentedControl({ options, value, onChange }: SegmentedControlProps) {
  return (
    <div className="lo-segmented" role="tablist" aria-label="Segmented control">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`lo-segmented__item ${option.value === value ? 'lo-segmented__item--active' : ''}`}
          aria-pressed={option.value === value}
          onClick={() => onChange?.(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
