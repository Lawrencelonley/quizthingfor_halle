interface AnswerOptionProps {
  id: string;
  value: string;
  label: string;
  selected: boolean;
  onSelect: (value: string) => void;
  disabled?: boolean;
}

export default function AnswerOption({ 
  id, 
  value, 
  label, 
  selected, 
  onSelect,
  disabled = false
}: AnswerOptionProps) {
  return (
    <div 
      className={`
        border rounded p-3 cursor-pointer transition-colors mb-3
        ${selected ? 'border-gray-600 bg-gray-50' : 'border-gray-300 bg-white'}
        ${!disabled && 'hover:bg-gray-100'}
        ${disabled && 'opacity-60 cursor-not-allowed'}
      `}
      onClick={() => !disabled && onSelect(value)}
      data-testid={`option-${id}`}
    >
      <label className="flex items-center cursor-pointer">
        <input
          type="radio"
          name={id}
          value={value}
          checked={selected}
          onChange={() => !disabled && onSelect(value)}
          disabled={disabled}
          className="mr-3"
          data-testid={`input-${id}`}
        />
        <span className="text-base">{label}</span>
      </label>
    </div>
  );
}
