import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { questionService, subjectService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import { ChevronLeft, ChevronRight, Bookmark, CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import { getDifficultyBg } from '../../utils/helpers';

const Practice = () => {
  const { topicId } = useParams();
  const [searchParams] = useSearchParams();
  const { toast } = useNotification();
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [subjects, setSubjects] = useState([]);
  const [filters, setFilters] = useState({
    subject: searchParams.get('subject') || '',
    topic: topicId || '',
    difficulty: ''
  });

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await subjectService.getAll();
        setSubjects(res.data.data || []);
      } catch (err) { /* ignore */ }
    };
    fetchSubjects();
  }, []);

  useEffect(() => {
    fetchQuestions();
  }, [filters.subject, filters.difficulty, topicId]);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const params = { limit: 50 };
      if (filters.subject) params.subject = filters.subject;
      if (topicId || filters.topic) params.topic = topicId || filters.topic;
      if (filters.difficulty) params.difficulty = filters.difficulty;
      const res = await questionService.getAll(params);
      setQuestions(res.data.data || []);
      setCurrent(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setResult(null);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleAnswer = async () => {
    if (selectedAnswer === null) { toast.warning('Please select an answer'); return; }
    try {
      const res = await questionService.checkAnswer(questions[current]._id, selectedAnswer);
      setResult(res.data);
      setShowResult(true);
    } catch (err) { toast.error('Failed to check answer'); }
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setResult(null);
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setResult(null);
    }
  };

  const question = questions[current];

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Practice</h1>
        <p className="text-surface-500 mt-1">Practice questions at your own pace</p>
      </div>

      {/* Filters */}
      {!topicId && (
        <div className="flex flex-wrap gap-3 mb-6">
          <select value={filters.subject} onChange={e => setFilters({...filters, subject: e.target.value})} className="input max-w-xs">
            <option value="">All Subjects</option>
            {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
          </select>
          <select value={filters.difficulty} onChange={e => setFilters({...filters, difficulty: e.target.value})} className="input max-w-xs">
            <option value="">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      )}

      {loading ? (
        <div className="skeleton h-96 rounded-2xl"></div>
      ) : questions.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="text-surface-400">No questions found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto">
          {/* Progress */}
          <div className="flex items-center justify-between mb-4 text-sm text-surface-500">
            <span>Question {current + 1} of {questions.length}</span>
            <div className="flex items-center gap-2">
              <span className={`badge ${getDifficultyBg(question.difficulty)}`}>{question.difficulty}</span>
              <span className="badge bg-primary-500/10 text-primary-500">{question.type}</span>
              <span className="badge bg-surface-200 dark:bg-surface-700 text-surface-600 dark:text-surface-300">{question.marks} marks</span>
            </div>
          </div>

          {/* Question card */}
          <div className="card p-6 lg:p-8">
            <div className="text-xs text-surface-400 mb-2">
              {question.subject?.name} → {question.topic?.name}
            </div>
            <h2 className="text-lg font-medium text-surface-900 dark:text-white mb-6 leading-relaxed">
              {question.questionText}
            </h2>

            {/* Options */}
            {question.type === 'NAT' ? (
              <div>
                <input
                  type="number"
                  step="any"
                  value={selectedAnswer || ''}
                  onChange={e => setSelectedAnswer(e.target.value)}
                  disabled={showResult}
                  className="input max-w-xs"
                  placeholder="Enter your answer"
                />
              </div>
            ) : (
              <div className="space-y-3">
                {question.options?.map((opt) => {
                  const isSelected = question.type === 'MSQ'
                    ? (selectedAnswer || []).includes(opt.id)
                    : selectedAnswer === opt.id;
                  const isCorrect = showResult && (
                    question.type === 'MSQ'
                      ? (result?.correctAnswer || []).includes(opt.id)
                      : result?.correctAnswer === opt.id
                  );
                  const isWrong = showResult && isSelected && !isCorrect;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        if (showResult) return;
                        if (question.type === 'MSQ') {
                          const arr = selectedAnswer || [];
                          setSelectedAnswer(arr.includes(opt.id) ? arr.filter(x => x !== opt.id) : [...arr, opt.id]);
                        } else {
                          setSelectedAnswer(opt.id);
                        }
                      }}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                        isCorrect ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' :
                        isWrong ? 'border-red-500 bg-red-50 dark:bg-red-500/10' :
                        isSelected ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10' :
                        'border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-sm flex-shrink-0 ${
                          isCorrect ? 'bg-emerald-500 text-white' :
                          isWrong ? 'bg-red-500 text-white' :
                          isSelected ? 'bg-primary-500 text-white' :
                          'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
                        }`}>
                          {isCorrect ? <CheckCircle className="w-4 h-4" /> : isWrong ? <XCircle className="w-4 h-4" /> : opt.id}
                        </div>
                        <span className="text-surface-900 dark:text-surface-100">{opt.text}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Explanation */}
            {showResult && result && (
              <div className={`mt-6 p-4 rounded-xl border ${result.isCorrect ? 'bg-emerald-50 dark:bg-emerald-500/5 border-emerald-200 dark:border-emerald-500/20' : 'bg-red-50 dark:bg-red-500/5 border-red-200 dark:border-red-500/20'}`}>
                <div className="flex items-center gap-2 mb-2">
                  {result.isCorrect ? (
                    <><CheckCircle className="w-5 h-5 text-emerald-500" /><span className="font-semibold text-emerald-600">Correct!</span></>
                  ) : (
                    <><XCircle className="w-5 h-5 text-red-500" /><span className="font-semibold text-red-600">Incorrect</span></>
                  )}
                </div>
                {result.explanation && (
                  <div className="flex items-start gap-2 mt-2">
                    <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-surface-700 dark:text-surface-300 leading-relaxed">{result.explanation}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-4">
            <button onClick={handlePrev} disabled={current === 0} className="btn-secondary btn-md disabled:opacity-30">
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            {!showResult ? (
              <button onClick={handleAnswer} className="btn-primary btn-md">Check Answer</button>
            ) : (
              <button onClick={handleNext} disabled={current >= questions.length - 1} className="btn-primary btn-md">
                Next <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Practice;
