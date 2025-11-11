interface QuizCardProps {
  children: React.ReactNode;
}

export default function QuizCard({ children }: QuizCardProps) {
  return (
    <div 
      className="bg-white border border-gray-300 rounded-lg p-8 shadow-sm max-w-2xl mx-auto"
      data-testid="quiz-card"
    >
      {children}
    </div>
  );
}
