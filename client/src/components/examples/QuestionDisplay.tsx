import QuestionDisplay from '../QuestionDisplay';

export default function QuestionDisplayExample() {
  return (
    <QuestionDisplay 
      questionNumber={3}
      totalQuestions={10}
      questionText="What are the key ingredients in BBQ Chicken pizza?"
    />
  );
}
