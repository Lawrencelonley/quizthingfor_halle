import FeedbackMessage from '../FeedbackMessage';

export default function FeedbackMessageExample() {
  return (
    <div>
      <FeedbackMessage isCorrect={true} />
      <div className="mt-4">
        <FeedbackMessage 
          isCorrect={false} 
          correctAnswer="Chicken, BBQ sauce, onions, cilantro"
        />
      </div>
    </div>
  );
}
