import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { testService, subjectService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import {
  ClipboardList, Clock, FileQuestion, Play, CheckCircle,
  ArrowRight, Sliders, Sparkles, Settings2, Plus, Zap
} from 'lucide-react';
import { formatMinutes } from '../../utils/helpers';

const typeLabels = {
  practice: 'Practice',
  topic: 'Topic',
  subject: 'Subject',
  level: 'Level',
  mock: 'Mock Test',
  gate_simulation: 'GATE Simulation'
};

const typeColors = {
  practice: 'bg-emerald-500/10 text-emerald-500',
  topic: 'bg-blue-500/10 text-blue-500',
  subject: 'bg-purple-500/10 text-purple-500',
  mock: 'bg-amber-500/10 text-amber-500',
  gate_simulation: 'bg-red-500/10 text-red-500',
  level: 'bg-cyan-500/10 text-cyan-500'
};

const countPresets = [5, 10, 15, 20, 25, 30, 45, 65];

const MockTests = () => {
  const navigate = useNavigate();
  const { toast } = useNotification();
  const [tests, setTests] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // Custom Generator State
  const [showCustomBuilder, setShowCustomBuilder] = useState(false);
  const [customForm, setCustomForm] = useState({
    title: '',
    questionCount: 15,
    selectedSubject: '',
    difficulty: 'mixed',
    duration: 35,
    negativeMarking: true,
  });
  const [generating, setGenerating] = useState(false);

  // Quick Customize Existing Test Modal
  const [customizingTest, setCustomizingTest] = useState(null);
  const [adjustCount, setAdjustCount] = useState(15);
  const [adjustDuration, setAdjustDuration] = useState(35);
  const [adjusting, setAdjusting] = useState(false);

  const fetchInit = async () => {
    try {
      const [testRes, subRes] = await Promise.all([
        testService.getAll(),
        subjectService.getAll()
      ]);
      setTests(testRes.data.data || []);
      setSubjects(subRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInit();
  }, []);

  const handleLaunchCustomTest = async (e) => {
    e.preventDefault();
    setGenerating(true);
    try {
      const payload = {
        title: customForm.title || `Custom GATE CSE Practice (${customForm.questionCount} Questions)`,
        questionCount: customForm.questionCount,
        subjects: customForm.selectedSubject ? [customForm.selectedSubject] : [],
        difficulty: customForm.difficulty,
        duration: customForm.duration || Math.round(customForm.questionCount * 2.5),
        negativeMarking: customForm.negativeMarking,
      };

      const res = await testService.customGenerate(payload);
      toast.success(`Generated custom test with ${customForm.questionCount} questions!`);
      navigate(`/exam/${res.data.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate custom test');
    } finally {
      setGenerating(false);
    }
  };

  const handleCustomizeExistingTest = async (e) => {
    e.preventDefault();
    if (!customizingTest) return;
    setAdjusting(true);
    try {
      const res = await testService.customize(customizingTest._id, {
        questionCount: adjustCount,
        duration: adjustDuration,
      });
      toast.success(`Customized test to ${adjustCount} questions!`);
      setCustomizingTest(null);
      navigate(`/exam/${res.data.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to customize test');
    } finally {
      setAdjusting(false);
    }
  };

  const openCustomizeModal = (test) => {
    setCustomizingTest(test);
    const initialCount = test.questionsCount || test.questions?.length || 15;
    setAdjustCount(initialCount);
    setAdjustDuration(test.duration || Math.round(initialCount * 2.5));
  };

  const filtered = filter === 'all' ? tests : tests.filter(t => t.type === filter);

  return (
    <div className="page-container animate-fade-in space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
            <ClipboardList className="w-7 h-7 text-primary-600" /> Mock Tests & CBT Exam Hall
          </h1>
          <p className="text-surface-500 mt-1">
            Standard GATE mock test series and custom question count practice exams
          </p>
        </div>

        <button
          onClick={() => setShowCustomBuilder(!showCustomBuilder)}
          className="btn-primary btn-md flex items-center gap-2 shadow-md"
        >
          <Sliders className="w-4 h-4" /> {showCustomBuilder ? 'Hide Custom Builder' : '⚡ Custom Question Count Test'}
        </button>
      </div>

      {/* Custom Question Count Builder Box */}
      {showCustomBuilder && (
        <div className="card p-6 border-2 border-primary-300 dark:border-primary-700/60 bg-gradient-to-br from-primary-50/40 via-white to-indigo-50/30 dark:from-surface-900 dark:to-surface-900/90 animate-scale-in">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-primary-600 text-white flex items-center justify-center shadow-md">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-surface-900 dark:text-white">
                Custom Test Generator (Adjust Your Question Count)
              </h2>
              <p className="text-xs text-surface-500">
                Increase or set the exact number of questions you want to practice according to your study schedule
              </p>
            </div>
          </div>

          <form onSubmit={handleLaunchCustomTest} className="space-y-5">
            {/* Question Count Slider & Presets */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-surface-700 dark:text-surface-300">
                  Select Desired Question Count: <span className="text-primary-600 text-base font-extrabold ml-1">{customForm.questionCount} Questions</span>
                </label>
                <span className="text-xs text-surface-400">Est. Duration: {Math.round(customForm.questionCount * 2.5)} mins</span>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="5"
                max="65"
                step="5"
                value={customForm.questionCount}
                onChange={e => {
                  const count = parseInt(e.target.value);
                  setCustomForm({
                    ...customForm,
                    questionCount: count,
                    duration: Math.round(count * 2.5)
                  });
                }}
                className="w-full h-2 bg-surface-200 dark:bg-surface-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
              />

              {/* Preset Buttons */}
              <div className="flex flex-wrap gap-2 pt-1">
                {countPresets.map(preset => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setCustomForm({
                      ...customForm,
                      questionCount: preset,
                      duration: Math.round(preset * 2.5)
                    })}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      customForm.questionCount === preset
                        ? 'bg-primary-600 text-white shadow-md shadow-primary-600/25 scale-105'
                        : 'bg-white dark:bg-surface-800 text-surface-700 dark:text-surface-300 border border-surface-200 dark:border-surface-700 hover:border-primary-400'
                    }`}
                  >
                    {preset} Qs {preset === 65 ? '🔥 (Full GATE)' : preset === 30 ? '⭐ (Half)' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-surface-100 dark:border-surface-800">
              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Subject Focus</label>
                <select
                  value={customForm.selectedSubject}
                  onChange={e => setCustomForm({ ...customForm, selectedSubject: e.target.value })}
                  className="input text-xs"
                >
                  <option value="">All GATE CSE Subjects (Full Syllabus)</option>
                  {subjects.map(s => (
                    <option key={s._id} value={s._id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Difficulty Level</label>
                <select
                  value={customForm.difficulty}
                  onChange={e => setCustomForm({ ...customForm, difficulty: e.target.value })}
                  className="input text-xs"
                >
                  <option value="mixed">Mixed (GATE CSE Standard)</option>
                  <option value="easy">Easy (Foundational)</option>
                  <option value="medium">Medium (Moderate)</option>
                  <option value="hard">Hard (Advanced Level)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Time Limit (Minutes)</label>
                <input
                  type="number"
                  min="5"
                  max="300"
                  value={customForm.duration}
                  onChange={e => setCustomForm({ ...customForm, duration: parseInt(e.target.value) || 30 })}
                  className="input text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-surface-600 dark:text-surface-400">
                <input
                  type="checkbox"
                  checked={customForm.negativeMarking}
                  onChange={e => setCustomForm({ ...customForm, negativeMarking: e.target.checked })}
                  className="w-4 h-4 rounded text-primary-600"
                />
                Include GATE Negative Marking (-0.33)
              </label>

              <button
                type="submit"
                disabled={generating}
                className="btn-primary btn-md flex items-center gap-2"
              >
                {generating ? 'Generating Test...' : `🚀 Start Test (${customForm.questionCount} Questions)`}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'practice', 'subject', 'mock', 'gate_simulation'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`btn-sm ${filter === type ? 'btn-primary' : 'btn-secondary'}`}
          >
            {type === 'all' ? 'All Tests' : typeLabels[type]}
          </button>
        ))}
      </div>

      {/* Test List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-48 rounded-2xl"></div>)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map(test => {
            const isCompleted = test.attempt?.status === 'submitted';
            const count = test.questionsCount || test.questions?.length || 0;

            return (
              <div key={test._id} className="card-hover p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <span className={`badge ${typeColors[test.type] || 'bg-surface-200 text-surface-600'} text-[10px] uppercase font-bold`}>
                      {typeLabels[test.type] || test.type}
                    </span>
                    {isCompleted && (
                      <span className="badge bg-emerald-500/10 text-emerald-500 font-semibold text-xs">
                        <CheckCircle className="w-3 h-3" /> Submitted
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-2">{test.title}</h3>
                  <p className="text-xs text-surface-500 line-clamp-2 mb-4">
                    {test.description || 'Comprehensive test series for GATE preparation.'}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-surface-500 mb-4 border-y border-surface-100 dark:border-surface-800 py-2.5">
                    <span className="flex items-center gap-1 font-semibold text-surface-800 dark:text-surface-200">
                      <FileQuestion className="w-3.5 h-3.5 text-primary-500" /> {count} Questions
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {formatMinutes(test.duration)}
                    </span>
                    {test.negativeMarking && <span className="text-red-500 font-medium">-0.33 Marking</span>}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Link to={`/exam/${test._id}`} className="btn-primary btn-md flex-1 text-center">
                    {isCompleted ? <><ArrowRight className="w-4 h-4" /> Retake Test</> : <><Play className="w-4 h-4" /> Start Test</>}
                  </Link>

                  {/* Adjust Question Count for this test */}
                  <button
                    type="button"
                    onClick={() => openCustomizeModal(test)}
                    className="btn-secondary btn-md text-xs flex items-center gap-1.5"
                    title="Increase or adjust question count for this test"
                  >
                    <Settings2 className="w-4 h-4 text-primary-600" />
                    <span className="hidden sm:inline">Adjust Qs</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Adjust Question Count Modal for Existing Test */}
      {customizingTest && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card p-6 max-w-md w-full animate-scale-in space-y-4">
            <div className="flex items-start justify-between border-b border-surface-100 dark:border-surface-800 pb-3">
              <div>
                <h3 className="font-bold text-lg text-surface-900 dark:text-white">
                  Adjust Question Count
                </h3>
                <p className="text-xs text-surface-500 truncate max-w-xs">{customizingTest.title}</p>
              </div>
              <button onClick={() => setCustomizingTest(null)} className="text-surface-400 hover:text-surface-600">✕</button>
            </div>

            <p className="text-xs text-surface-500">
              Original question count is <b>{customizingTest.questionsCount || customizingTest.questions?.length} Qs</b>. Increase or adjust according to your practice requirement:
            </p>

            <form onSubmit={handleCustomizeExistingTest} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-surface-700 dark:text-surface-300">
                    Desired Questions: <span className="text-primary-600 font-extrabold text-sm ml-1">{adjustCount} Qs</span>
                  </label>
                  <span className="text-xs text-surface-400">Duration: {adjustDuration} mins</span>
                </div>

                <input
                  type="range"
                  min="5"
                  max="65"
                  step="5"
                  value={adjustCount}
                  onChange={e => {
                    const cnt = parseInt(e.target.value);
                    setAdjustCount(cnt);
                    setAdjustDuration(Math.round(cnt * 2.5));
                  }}
                  className="w-full h-2 bg-surface-200 dark:bg-surface-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
                />

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {[10, 20, 30, 45, 65].map(cnt => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => {
                        setAdjustCount(cnt);
                        setAdjustDuration(Math.round(cnt * 2.5));
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        adjustCount === cnt ? 'bg-primary-600 text-white' : 'bg-surface-100 dark:bg-surface-800 text-surface-600'
                      }`}
                    >
                      {cnt} Qs
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">
                  Adjust Exam Duration (Minutes)
                </label>
                <input
                  type="number"
                  min="5"
                  max="300"
                  value={adjustDuration}
                  onChange={e => setAdjustDuration(parseInt(e.target.value) || 30)}
                  className="input text-sm"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setCustomizingTest(null)} className="btn-secondary btn-sm flex-1">
                  Cancel
                </button>
                <button type="submit" disabled={adjusting} className="btn-primary btn-sm flex-1">
                  {adjusting ? 'Preparing Test...' : `Launch Test (${adjustCount} Qs)`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockTests;
