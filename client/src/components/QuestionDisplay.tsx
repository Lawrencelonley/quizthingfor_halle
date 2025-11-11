interface QuestionDisplayProps {
  questionNumber: number;
  totalQuestions: number;
  questionText: string;
}

export default function QuestionDisplay({ 
  questionNumber, 
  totalQuestions, 
  questionText 
}: QuestionDisplayProps) {
  return (
    <div className="mb-6">
      <p className="text-gray-500 text-sm mb-3" data-testid="text-progress">
        Question {questionNumber} of {totalQuestions}
      </p>
      <h2 className="text-xl font-normal text-gray-800" data-testid="text-question">
        ({questionNumber}) {questionText}
      </h2>
    </div>
  );
}
