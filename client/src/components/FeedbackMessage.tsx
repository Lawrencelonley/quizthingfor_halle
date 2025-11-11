interface FeedbackMessageProps {
  isCorrect: boolean;
  correctAnswer?: string;
}

export default function FeedbackMessage({ isCorrect, correctAnswer }: FeedbackMessageProps) {
  return (
    <div 
      className={`
        border rounded p-4 mb-4
        ${isCorrect 
          ? 'bg-green-50 text-green-800 border-green-200' 
          : 'bg-red-50 text-red-800 border-red-200'
        }
      `}
      data-testid="feedback-message"
    >
      <p className="font-medium mb-1">
        {isCorrect ? 'Correct!' : 'Incorrect'}
      </p>
      {!isCorrect && correctAnswer && (
        <p className="text-sm">
          The correct answer is: {correctAnswer}
        </p>
      )}
    </div>
  );
}
