import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Code2,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { QUIZ_QUESTIONS, QUIZ_SETS } from '../data/quizzes';
import { getSkillById } from '../data/skills';

export function PracticePage() {
  const { quizAttempts, saveQuizAttempt } = useStudent();
  const [activeQuizId, setActiveQuizId] = useState(null);

  if (activeQuizId) {
    return (
      <QuizRunner
        quizId={activeQuizId}
        onExit={() => setActiveQuizId(null)}
        onComplete={saveQuizAttempt}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">Practice &amp; Self-Assessment Zone</h2>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Build confidence with beginner-friendly MCQs, code-output tracing challenges, and
          logical reasoning puzzles—every question explains why the answer works.
        </p>
      </div>

      {/* Quiz Sets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {QUIZ_SETS.map((quiz) => {
          const questionsCount = QUIZ_QUESTIONS.filter((q) => q.quizId === quiz.id).length;
          const pastAttempts = quizAttempts.filter((a) => a.quizId === quiz.id);
          const bestScore =
            pastAttempts.length > 0
              ? Math.max(...pastAttempts.map((a) => a.percentage))
              : null;
          const skill = getSkillById(quiz.skillId);

          return (
            <div
              key={quiz.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-blue-300 transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold">
                    {skill?.title || quiz.skillId}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{quiz.difficulty}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-base">{quiz.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{quiz.description}</p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Target className="w-3.5 h-3.5 text-purple-700" /> {questionsCount} questions
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> ~{quiz.estimatedMinutes} mins
                    </span>
                  </span>
                  {bestScore !== null && (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                      <Award className="w-3.5 h-3.5" /> Best: {bestScore}%
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveQuizId(quiz.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {pastAttempts.length > 0 ? 'Retake Practice Set' : 'Start Practice Set'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Score History */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Score History</h3>
          <span className="text-xs text-slate-500">{quizAttempts.length} attempt(s)</span>
        </div>

        {quizAttempts.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {quizAttempts.map((attempt) => {
              const quiz = QUIZ_SETS.find((q) => q.id === attempt.quizId);
              return (
                <div
                  key={attempt.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">
                      {quiz?.title || attempt.quizId}
                    </p>
                    <p className="text-slate-500">
                      {new Date(attempt.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-600 font-medium">
                      {attempt.score} / {attempt.total} correct
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold ${
                        attempt.percentage >= 70
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {attempt.percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
            No quizzes completed yet. Choose any practice set above to record your first score!
          </div>
        )}
      </div>
    </div>
  );
}

function QuizRunner({ quizId, onExit, onComplete }) {
  const quiz = QUIZ_SETS.find((q) => q.id === quizId);
  const questions = QUIZ_QUESTIONS.filter((q) => q.quizId === quizId);

  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submittedAnswer, setSubmittedAnswer] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[index];

  const handleCheck = () => {
    if (selectedOption === null) return;
    if (selectedOption === currentQuestion.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
    setSubmittedAnswer(true);
  };

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelectedOption(null);
      setSubmittedAnswer(false);
    } else {
      onComplete({
        quizId,
        skillId: quiz.skillId,
        score: correctCount,
        total: questions.length,
      });
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelectedOption(null);
    setSubmittedAnswer(false);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <Award className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Practice Complete!</h2>
          <p className="text-sm text-slate-600 mt-1">{quiz.title}</p>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
          <p className="text-3xl font-extrabold text-blue-800">{pct}%</p>
          <p className="text-xs text-slate-600 mt-1">
            You answered {correctCount} out of {questions.length} questions correctly.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Retry Quiz
          </button>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold cursor-pointer"
          >
            Back to Practice Zone
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Exit Practice
        </button>
        <span className="text-xs font-semibold text-slate-500">
          Question {index + 1} of {questions.length}
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-purple-50 text-purple-800 border border-purple-200 text-xs font-semibold">
            <Code2 className="w-3.5 h-3.5" /> {currentQuestion.type}
          </span>
          <span className="text-xs text-slate-500">{quiz.title}</span>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
          {currentQuestion.prompt}
        </h3>

        {currentQuestion.codeSnippet && (
          <pre className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm overflow-x-auto font-mono">
            <code>{currentQuestion.codeSnippet}</code>
          </pre>
        )}

        <div className="space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctIndex;

            let optionStyle = 'border-slate-200 bg-white hover:border-blue-300';
            if (submittedAnswer) {
              if (isCorrect) {
                optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900';
              } else if (isSelected && !isCorrect) {
                optionStyle = 'border-rose-400 bg-rose-50 text-rose-900';
              }
            } else if (isSelected) {
              optionStyle = 'border-blue-700 bg-blue-50/70 ring-2 ring-blue-600/15';
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={submittedAnswer}
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all flex items-center justify-between gap-2 cursor-pointer ${optionStyle}`}
              >
                <span>{opt}</span>
                {submittedAnswer && isCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                {submittedAnswer && isSelected && !isCorrect && (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {submittedAnswer && (
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700 space-y-1">
            <p className="font-bold text-slate-900">Explanation:</p>
            <p className="leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="flex justify-end pt-2">
          {!submittedAnswer ? (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleCheck}
              className="px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 disabled:bg-slate-300 text-white text-xs font-semibold cursor-pointer"
            >
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold cursor-pointer"
            >
              {index + 1 < questions.length ? 'Next Question' : 'Finish & Save Score'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
