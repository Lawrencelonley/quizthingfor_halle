import Quiz from '@/components/Quiz';

export default function Home() {
  return (
    <div>
      <div className="text-center py-8 bg-white border-b">
        <h1 className="text-3xl font-bold text-gray-800" data-testid="text-title">
          Pizza Menu Quiz
        </h1>
        <p className="text-gray-600 mt-2" data-testid="text-subtitle">
          Test your knowledge of our pizza menu
        </p>
      </div>
      <Quiz />
    </div>
  );
}
