import QuizButton from '../QuizButton';

export default function QuizButtonExample() {
  return (
    <div className="space-y-3">
      <QuizButton onClick={() => console.log('Primary clicked')} variant="primary">
        Next Question
      </QuizButton>
      <QuizButton onClick={() => console.log('Secondary clicked')} variant="secondary">
        Restart Quiz
      </QuizButton>
    </div>
  );
}
