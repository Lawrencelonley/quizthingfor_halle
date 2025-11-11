interface ScoreDisplayProps {
  correct: number;
  total: number;
}

export default function ScoreDisplay({ correct, total }: ScoreDisplayProps) {
  const percentage = Math.round((correct / total) * 100);

  return (
    <div className="text-center py-6">
      <h2 className="text-2xl font-bold mb-3" data-testid="text-score-summary">
        You got {correct} out of {total} correct!
      </h2>
      <p className="text-4xl text-gray-700" data-testid="text-percentage">
        {percentage}%
      </p>
    </div>
  );
}
