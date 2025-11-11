interface QuizButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export default function QuizButton({ 
  onClick, 
  children, 
  variant = 'primary',
  disabled = false 
}: QuizButtonProps) {
  const baseStyles = "px-4 py-3 rounded text-base font-normal transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]}`}
      data-testid={`button-${variant}`}
    >
      {children}
    </button>
  );
}
