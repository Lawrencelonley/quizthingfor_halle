import { useState } from 'react';
import QuizCard from './QuizCard';
import QuizButton from './QuizButton';
import { menuData } from '@/data/menu';

interface QuizSetupProps {
  onStart: (category: string, questionCount: number) => void;
}

export default function QuizSetup({ onStart }: QuizSetupProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [questionCount, setQuestionCount] = useState<number>(10);

  const handleStart = () => {
    if (selectedCategory) {
      onStart(selectedCategory, questionCount);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <QuizCard>
        <h2 className="text-2xl font-bold mb-6" data-testid="text-setup-title">
          Menu Quiz
        </h2>

        <div className="mb-6">
          <label className="block text-base font-medium mb-3">
            Select category:
          </label>
          {menuData.map((category) => (
            <div
              key={category.name}
              className={`
                border rounded p-3 cursor-pointer transition-colors mb-3
                ${selectedCategory === category.name ? 'border-gray-600 bg-gray-50' : 'border-gray-300 bg-white'}
                hover:bg-gray-100
              `}
              onClick={() => setSelectedCategory(category.name)}
              data-testid={`option-category-${category.name.toLowerCase()}`}
            >
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={category.name}
                  checked={selectedCategory === category.name}
                  onChange={() => setSelectedCategory(category.name)}
                  className="mr-3"
                  data-testid={`input-category-${category.name.toLowerCase()}`}
                />
                <span className="text-base">
                  {category.name} ({category.items.length} items)
                </span>
              </label>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <label htmlFor="question-count" className="block text-base font-medium mb-2">
            Number of questions:
          </label>
          <input
            id="question-count"
            type="number"
            min="1"
            max="20"
            value={questionCount}
            onChange={(e) => setQuestionCount(Math.max(1, Math.min(20, parseInt(e.target.value) || 10)))}
            className="border border-gray-300 rounded px-3 py-2 w-full text-base"
            data-testid="input-question-count"
          />
        </div>

        <QuizButton
          onClick={handleStart}
          variant="primary"
          disabled={!selectedCategory}
        >
          Start Quiz
        </QuizButton>
      </QuizCard>
    </div>
  );
}
