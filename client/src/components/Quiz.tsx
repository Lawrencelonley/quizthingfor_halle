import { useState } from 'react';
import { menuData, type MenuItem } from '@/data/menu';
import QuizCard from './QuizCard';
import QuestionDisplay from './QuestionDisplay';
import AnswerOption from './AnswerOption';
import FeedbackMessage from './FeedbackMessage';
import QuizButton from './QuizButton';
import ScoreDisplay from './ScoreDisplay';
import QuizSetup from './QuizSetup';

interface Question {
  type: 'ingredients' | 'flavor' | 'name';
  question: string;
  correctAnswer: string;
  options: string[];
  itemName: string;
}

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function generateQuestions(categoryName: string, count: number): Question[] {
  const category = menuData.find(c => c.name === categoryName);
  if (!category) return [];
  
  const items = category.items;
  const questions: Question[] = [];
  const types: Array<'ingredients' | 'flavor' | 'name'> = ['ingredients', 'flavor', 'name'];
  
  for (let i = 0; i < count; i++) {
    const type = types[i % types.length];
    const item = items[Math.floor(Math.random() * items.length)];
    
    let question: Question;
    
    if (type === 'ingredients') {
      const wrongOptions = shuffleArray(
        items.filter(p => p.name !== item.name).map(p => p.ingredients)
      ).slice(0, 3);
      
      question = {
        type: 'ingredients',
        question: `What are the key ingredients in ${item.name}?`,
        correctAnswer: item.ingredients,
        options: shuffleArray([item.ingredients, ...wrongOptions]),
        itemName: item.name
      };
    } else if (type === 'flavor') {
      const wrongOptions = shuffleArray(
        items.filter(p => p.name !== item.name).map(p => p.flavor)
      ).slice(0, 3);
      
      question = {
        type: 'flavor',
        question: `How would you describe the flavor of ${item.name}?`,
        correctAnswer: item.flavor,
        options: shuffleArray([item.flavor, ...wrongOptions]),
        itemName: item.name
      };
    } else {
      const wrongOptions = shuffleArray(
        items.filter(p => p.name !== item.name).map(p => p.name)
      ).slice(0, 3);
      
      question = {
        type: 'name',
        question: `Which item has these ingredients: ${item.ingredients}?`,
        correctAnswer: item.name,
        options: shuffleArray([item.name, ...wrongOptions]),
        itemName: item.name
      };
    }
    
    questions.push(question);
  }
  
  return questions;
}

export default function Quiz() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const startQuiz = (category: string, questionCount: number) => {
    const newQuestions = generateQuestions(category, questionCount);
    setQuestions(newQuestions);
    setSelectedCategory(category);
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setShowFeedback(false);
    setScore(0);
    setQuizComplete(false);
    setQuizStarted(true);
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setQuestions([]);
    setSelectedCategory('');
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer('');
      setShowFeedback(false);
    } else {
      setQuizComplete(true);
    }
  };

  if (!quizStarted) {
    return <QuizSetup onStart={startQuiz} />;
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <QuizCard>
          <p>Loading quiz...</p>
        </QuizCard>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <QuizCard>
        {quizComplete ? (
          <>
            <ScoreDisplay correct={score} total={questions.length} />
            <div className="text-center mt-6 space-y-3">
              <QuizButton onClick={() => startQuiz(selectedCategory, questions.length)} variant="primary">
                Try Again
              </QuizButton>
              <div>
                <QuizButton onClick={resetQuiz} variant="secondary">
                  Choose Different Category
                </QuizButton>
              </div>
            </div>
          </>
        ) : (
          <>
            <QuestionDisplay
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              questionText={currentQuestion.question}
            />

            <div className="mb-6">
              {currentQuestion.options.map((option, index) => (
                <AnswerOption
                  key={index}
                  id={`q${currentQuestionIndex}`}
                  value={option}
                  label={option}
                  selected={selectedAnswer === option}
                  onSelect={setSelectedAnswer}
                  disabled={showFeedback}
                />
              ))}
            </div>

            {showFeedback && (
              <FeedbackMessage
                isCorrect={selectedAnswer === currentQuestion.correctAnswer}
                correctAnswer={currentQuestion.correctAnswer}
              />
            )}

            <div className="flex gap-3">
              {!showFeedback ? (
                <QuizButton
                  onClick={handleSubmit}
                  variant="primary"
                  disabled={!selectedAnswer}
                >
                  Submit Answer
                </QuizButton>
              ) : (
                <QuizButton onClick={handleNext} variant="primary">
                  {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                </QuizButton>
              )}
              
              <QuizButton onClick={resetQuiz} variant="secondary">
                Back to Menu
              </QuizButton>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600" data-testid="text-current-score">
                Current score: {score} / {currentQuestionIndex + (showFeedback ? 1 : 0)}
              </p>
            </div>
          </>
        )}
      </QuizCard>
    </div>
  );
}
