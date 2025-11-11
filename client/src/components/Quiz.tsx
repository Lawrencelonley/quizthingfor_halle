import { useState, useEffect } from 'react';
import { pizzas, type Pizza } from '@/data/pizzas';
import QuizCard from './QuizCard';
import QuestionDisplay from './QuestionDisplay';
import AnswerOption from './AnswerOption';
import FeedbackMessage from './FeedbackMessage';
import QuizButton from './QuizButton';
import ScoreDisplay from './ScoreDisplay';

interface Question {
  type: 'ingredients' | 'flavor' | 'name';
  question: string;
  correctAnswer: string;
  options: string[];
  pizzaName: string;
}

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function generateQuestions(count: number): Question[] {
  const questions: Question[] = [];
  const types: Array<'ingredients' | 'flavor' | 'name'> = ['ingredients', 'flavor', 'name'];
  
  for (let i = 0; i < count; i++) {
    const type = types[i % types.length];
    const pizza = pizzas[Math.floor(Math.random() * pizzas.length)];
    
    let question: Question;
    
    if (type === 'ingredients') {
      const wrongOptions = shuffleArray(
        pizzas.filter(p => p.name !== pizza.name).map(p => p.ingredients)
      ).slice(0, 3);
      
      question = {
        type: 'ingredients',
        question: `What are the key ingredients in ${pizza.name}?`,
        correctAnswer: pizza.ingredients,
        options: shuffleArray([pizza.ingredients, ...wrongOptions]),
        pizzaName: pizza.name
      };
    } else if (type === 'flavor') {
      const wrongOptions = shuffleArray(
        pizzas.filter(p => p.name !== pizza.name).map(p => p.flavor)
      ).slice(0, 3);
      
      question = {
        type: 'flavor',
        question: `How would you describe the flavor of ${pizza.name}?`,
        correctAnswer: pizza.flavor,
        options: shuffleArray([pizza.flavor, ...wrongOptions]),
        pizzaName: pizza.name
      };
    } else {
      const wrongOptions = shuffleArray(
        pizzas.filter(p => p.name !== pizza.name).map(p => p.name)
      ).slice(0, 3);
      
      question = {
        type: 'name',
        question: `Which pizza has these ingredients: ${pizza.ingredients}?`,
        correctAnswer: pizza.name,
        options: shuffleArray([pizza.name, ...wrongOptions]),
        pizzaName: pizza.name
      };
    }
    
    questions.push(question);
  }
  
  return questions;
}

export default function Quiz() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  useEffect(() => {
    startQuiz();
  }, []);

  const startQuiz = () => {
    const newQuestions = generateQuestions(10);
    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setShowFeedback(false);
    setScore(0);
    setQuizComplete(false);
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
            <div className="text-center mt-6">
              <QuizButton onClick={startQuiz} variant="primary">
                Restart Quiz
              </QuizButton>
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
              
              <QuizButton onClick={startQuiz} variant="secondary">
                Restart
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
