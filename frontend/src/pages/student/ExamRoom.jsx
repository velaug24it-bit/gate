import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { attemptService, testService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import {
  Clock, ChevronLeft, ChevronRight, Flag, RotateCcw, Send, AlertTriangle,
  GraduationCap, Grid3x3, X, Eye
} from 'lucide-react';
import { formatTimer } from '../../utils/helpers';

const ExamRoom = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { toast } = useNotification();

  const [test, setTest] = useState(null);
  const [attempt, setAttempt] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [visited, setVisited] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showPalette, setShowPalette] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const timerRef = useRef(null);
  const autoSaveRef = useRef(null);

  // Initialize test
  useEffect(() => {
    const initExam = async () => {
      try {
        const testRes = await testService.getById(testId);
        const testData = testRes.data.data;
        setTest(testData);

        const attemptRes = await attemptService.start(testId);
        const attemptData = attemptRes.data.data;
        setAttempt(attemptData);

        // Load questions from test
        const qs = testData.questions || [];
        setQuestions(qs);

        // Restore answers if resumed
        if (attemptRes.data.resumed) {
          const restored = {};
          const restoredMarked = {};
          const restoredVisited = {};
          attemptData.answers.forEach(a => {
            if (a.selectedAnswer !== null) restored[a.question] = a.selectedAnswer;
            if (a.isMarked) restoredMarked[a.question] = true;
            if (a.isVisited) restoredVisited[a.question] = true;
          });
          setAnswers(restored);
          setMarked(restoredMarked);
          setVisited(restoredVisited);
          toast.info('Exam resumed from last state');
        }

        // Calculate remaining time
        const elapsed = Math.floor((Date.now() - new Date(attemptData.startedAt).getTime()) / 1000);
        const remaining = Math.max(0, testData.duration * 60 - elapsed);
        setTimeLeft(remaining);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to start exam');
        navigate('/tests');
      } finally {
        setLoading(false);
      }
    };
    initExam();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (autoSaveRef.current) clearInterval(autoSaveRef.current);
    };
  }, [testId]);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0 || !attempt) return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [attempt]);

  // Auto-save every 30s
  useEffect(() => {
    if (!attempt) return;
    autoSaveRef.current = setInterval(() => {
      const q = questions[currentQ];
      if (q && attempt) {
        attemptService.saveAnswer(attempt._id, {
          questionId: q._id,
          selectedAnswer: answers[q._id] || null,
          isMarked: !!marked[q._id],
          isVisited: true,
        }).catch(() => {});
      }
    }, 30000);
    return () => clearInterval(autoSaveRef.current);
  }, [attempt, currentQ, answers, marked]);

  // Mark current as visited
  useEffect(() => {
    if (questions[currentQ]) {
      setVisited(prev => ({ ...prev, [questions[currentQ]._id]: true }));
    }
  }, [currentQ, questions]);

  const handleSelectAnswer = useCallback((questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    // Save to server
    if (attempt) {
      attemptService.saveAnswer(attempt._id, {
        questionId,
        selectedAnswer: answer,
        isVisited: true,
      }).catch(() => {});
    }
  }, [attempt]);

  const handleMarkForReview = useCallback(() => {
    const qId = questions[currentQ]?._id;
    if (qId) {
      setMarked(prev => ({ ...prev, [qId]: !prev[qId] }));
      if (attempt) {
        attemptService.saveAnswer(attempt._id, {
          questionId: qId,
          isMarked: !marked[qId],
          isVisited: true,
        }).catch(() => {});
      }
    }
  }, [currentQ, questions, marked, attempt]);

  const handleClearResponse = useCallback(() => {
    const qId = questions[currentQ]?._id;
    if (qId) {
      setAnswers(prev => { const n = {...prev}; delete n[qId]; return n; });
      if (attempt) {
        attemptService.saveAnswer(attempt._id, {
          questionId: qId,
          selectedAnswer: null,
          isVisited: true,
        }).catch(() => {});
      }
    }
  }, [currentQ, questions, attempt]);

  const handleSubmit = async (isTimedOut = false) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await attemptService.submit(attempt._id);
      clearInterval(timerRef.current);
      clearInterval(autoSaveRef.current);
      if (isTimedOut) toast.warning('Time\'s up! Your exam has been submitted.');
      else toast.success('Exam submitted successfully!');
      navigate(`/results/${res.data.data._id}`);
    } catch (err) {
      toast.error('Failed to submit exam');
      setSubmitting(false);
    }
  };

  const question = questions[currentQ];
  const isWarning = timeLeft < 300;

  // Palette stats
  const answeredCount = questions.filter(q => answers[q._id] !== undefined).length;
  const markedCount = questions.filter(q => marked[q._id]).length;
  const unattemptedCount = questions.length - answeredCount;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-surface-500">Loading exam...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 flex flex-col">
      {/* Header */}
      <header className="bg-white dark:bg-surface-900 border-b border-surface-200 dark:border-surface-800 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold text-surface-900 dark:text-white truncate max-w-xs">{test?.title}</h1>
            <p className="text-xs text-surface-500">Question {currentQ + 1} of {questions.length}</p>
          </div>
        </div>

        {/* Timer */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-lg font-bold ${
          isWarning ? 'bg-red-500/10 text-red-500 animate-pulse' : 'bg-surface-100 dark:bg-surface-800 text-surface-900 dark:text-white'
        }`}>
          <Clock className="w-5 h-5" />
          {formatTimer(timeLeft)}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setShowPalette(!showPalette)} className="lg:hidden btn-secondary btn-sm">
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button onClick={() => setShowSubmitModal(true)} className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white">
            <Send className="w-4 h-4" /> <span className="hidden sm:inline">Submit</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Question Panel */}
        <div className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {question && (
            <div className="max-w-3xl mx-auto">
              <div className="card p-6 lg:p-8">
                <div className="flex items-center gap-2 text-xs text-surface-400 mb-4">
                  <span className={`badge ${question.difficulty === 'easy' ? 'bg-emerald-500/10 text-emerald-500' : question.difficulty === 'hard' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {question.difficulty}
                  </span>
                  <span className="badge bg-primary-500/10 text-primary-500">{question.type}</span>
                  <span className="badge bg-surface-200 dark:bg-surface-700 text-surface-600 dark:text-surface-300">{question.marks} mark{question.marks > 1 ? 's' : ''}</span>
                  {question.negativeMarks > 0 && (
                    <span className="badge bg-red-500/10 text-red-500">-{question.negativeMarks}</span>
                  )}
                </div>

                <h2 className="text-lg text-surface-900 dark:text-white leading-relaxed mb-6">
                  <span className="font-bold text-primary-500 mr-2">Q{currentQ + 1}.</span>
                  {question.questionText}
                </h2>

                {/* Options */}
                {question.type === 'NAT' ? (
                  <input
                    type="number"
                    step="any"
                    value={answers[question._id] || ''}
                    onChange={e => handleSelectAnswer(question._id, e.target.value)}
                    className="input max-w-xs"
                    placeholder="Enter your answer"
                  />
                ) : (
                  <div className="space-y-3">
                    {question.options?.map(opt => {
                      const isSelected = question.type === 'MSQ'
                        ? (answers[question._id] || []).includes(opt.id)
                        : answers[question._id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => {
                            if (question.type === 'MSQ') {
                              const arr = answers[question._id] || [];
                              handleSelectAnswer(question._id, arr.includes(opt.id) ? arr.filter(x => x !== opt.id) : [...arr, opt.id]);
                            } else {
                              handleSelectAnswer(question._id, opt.id);
                            }
                          }}
                          className={`w-full text-left p-4 rounded-xl border-2 transition-all active:scale-[0.98] ${
                            isSelected
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                              : 'border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-600'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-sm flex-shrink-0 ${
                              isSelected ? 'bg-primary-500 text-white' : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
                            }`}>
                              {opt.id}
                            </div>
                            <span className="text-surface-900 dark:text-surface-100">{opt.text}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Bottom navigation */}
              <div className="flex items-center justify-between mt-4 gap-2 flex-wrap">
                <button onClick={() => setCurrentQ(Math.max(0, currentQ - 1))} disabled={currentQ === 0} className="btn-secondary btn-md disabled:opacity-30">
                  <ChevronLeft className="w-4 h-4" /> <span className="hidden sm:inline">Previous</span>
                </button>
                <div className="flex gap-2">
                  <button onClick={handleMarkForReview} className={`btn btn-md ${marked[question?._id] ? 'bg-purple-600 text-white hover:bg-purple-700' : 'btn-secondary'}`}>
                    <Flag className="w-4 h-4" /> <span className="hidden sm:inline">{marked[question?._id] ? 'Unmark' : 'Mark for Review'}</span>
                  </button>
                  <button onClick={handleClearResponse} className="btn-secondary btn-md">
                    <RotateCcw className="w-4 h-4" /> <span className="hidden sm:inline">Clear</span>
                  </button>
                </div>
                <button onClick={() => setCurrentQ(Math.min(questions.length - 1, currentQ + 1))} disabled={currentQ >= questions.length - 1} className="btn-secondary btn-md disabled:opacity-30">
                  <span className="hidden sm:inline">Next</span> <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Question Palette - Desktop */}
        <div className="hidden lg:block w-72 bg-white dark:bg-surface-900 border-l border-surface-200 dark:border-surface-800 p-4 overflow-y-auto">
          <h3 className="font-semibold text-sm text-surface-900 dark:text-white mb-4">Question Palette</h3>

          <div className="grid grid-cols-5 gap-2 mb-6">
            {questions.map((q, i) => {
              const isAnswered = answers[q._id] !== undefined;
              const isMarkedQ = marked[q._id];
              const isVisitedQ = visited[q._id];
              const isCurrent = i === currentQ;

              let bgClass = 'bg-surface-100 dark:bg-surface-800 text-surface-500';
              if (isCurrent) bgClass = 'ring-2 ring-primary-500 bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300';
              else if (isAnswered && isMarkedQ) bgClass = 'bg-purple-500 text-white';
              else if (isMarkedQ) bgClass = 'bg-purple-200 dark:bg-purple-500/30 text-purple-700 dark:text-purple-300';
              else if (isAnswered) bgClass = 'bg-emerald-500 text-white';
              else if (isVisitedQ) bgClass = 'bg-red-400 text-white';

              return (
                <button key={i} onClick={() => setCurrentQ(i)} className={`w-10 h-10 rounded-lg font-semibold text-sm transition-all hover:scale-105 ${bgClass}`}>
                  {i + 1}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-emerald-500"></div><span className="text-surface-500">Answered ({answeredCount})</span></div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-red-400"></div><span className="text-surface-500">Not Answered ({questions.filter(q => visited[q._id] && !answers[q._id]).length})</span></div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-surface-200 dark:bg-surface-700"></div><span className="text-surface-500">Not Visited ({questions.filter(q => !visited[q._id]).length})</span></div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-purple-500"></div><span className="text-surface-500">Marked ({markedCount})</span></div>
          </div>
        </div>

        {/* Mobile Palette */}
        {showPalette && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setShowPalette(false)}>
            <div className="absolute bottom-0 inset-x-0 bg-white dark:bg-surface-900 rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Question Palette</h3>
                <button onClick={() => setShowPalette(false)}><X className="w-5 h-5 text-surface-400" /></button>
              </div>
              <div className="grid grid-cols-6 gap-2 mb-4">
                {questions.map((q, i) => {
                  const isAnswered = answers[q._id] !== undefined;
                  const isMarkedQ = marked[q._id];
                  const isVisitedQ = visited[q._id];
                  let bgClass = 'bg-surface-100 dark:bg-surface-800 text-surface-500';
                  if (isAnswered && isMarkedQ) bgClass = 'bg-purple-500 text-white';
                  else if (isMarkedQ) bgClass = 'bg-purple-200 text-purple-700';
                  else if (isAnswered) bgClass = 'bg-emerald-500 text-white';
                  else if (isVisitedQ) bgClass = 'bg-red-400 text-white';

                  return (
                    <button key={i} onClick={() => { setCurrentQ(i); setShowPalette(false); }}
                      className={`w-full aspect-square rounded-lg font-semibold text-sm ${bgClass}`}>
                      {i + 1}
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-surface-500">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-500"></span> Answered</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-400"></span> Not Answered</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-purple-500"></span> Marked</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="card p-6 max-w-md w-full animate-scale-in">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-amber-500" />
              <h3 className="text-lg font-bold text-surface-900 dark:text-white">Submit Exam?</h3>
            </div>
            <div className="space-y-2 text-sm text-surface-600 dark:text-surface-400 mb-6">
              <p>Answered: <span className="font-bold text-emerald-500">{answeredCount}</span> / {questions.length}</p>
              <p>Unattempted: <span className="font-bold text-red-500">{unattemptedCount}</span></p>
              <p>Marked for Review: <span className="font-bold text-purple-500">{markedCount}</span></p>
              <p className="text-surface-400 mt-2">You cannot change answers after submission.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowSubmitModal(false)} className="btn-secondary btn-md flex-1">Cancel</button>
              <button onClick={() => handleSubmit(false)} disabled={submitting} className="btn btn-md bg-emerald-600 hover:bg-emerald-700 text-white flex-1">
                {submitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Confirm Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamRoom;
