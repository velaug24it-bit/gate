import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { testService, subjectService, questionService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import { ArrowLeft, Save, CheckSquare, Square, Sparkles } from 'lucide-react';

const TestForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useNotification();
  const isEditing = Boolean(id);

  const [subjects, setSubjects] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'subject',
    subjects: [],
    duration: 60,
    totalMarks: 0,
    negativeMarking: true,
    isPublished: true,
    shuffleQuestions: false,
    questions: [],
    autoGenerate: false,
    questionCount: 15,
    difficulty: 'mixed',
  });

  useEffect(() => {
    const fetchInit = async () => {
      try {
        const [subRes, qRes] = await Promise.all([
          subjectService.getAll(),
          questionService.getAll({ limit: 100 })
        ]);
        setSubjects(subRes.data.data || []);
        setAllQuestions(qRes.data.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchInit();
  }, []);

  useEffect(() => {
    if (isEditing) {
      const fetchTest = async () => {
        try {
          const res = await testService.getById(id);
          const t = res.data.data;
          setFormData({
            title: t.title || '',
            description: t.description || '',
            type: t.type || 'subject',
            subjects: t.subjects?.map(s => s._id || s) || [],
            duration: t.duration || 60,
            totalMarks: t.totalMarks || 0,
            negativeMarking: t.negativeMarking ?? true,
            isPublished: t.isPublished ?? true,
            shuffleQuestions: t.shuffleQuestions ?? false,
            questions: t.questions?.map(q => q._id || q) || [],
            autoGenerate: false,
            questionCount: 15,
            difficulty: t.difficulty || 'mixed',
          });
        } catch (err) {
          toast.error('Failed to load test details');
          navigate('/faculty/tests');
        } finally {
          setLoading(false);
        }
      };
      fetchTest();
    }
  }, [id, isEditing]);

  const handleToggleQuestion = (qId) => {
    const current = formData.questions;
    const next = current.includes(qId)
      ? current.filter(x => x !== qId)
      : [...current, qId];
    
    // Compute total marks
    const totalM = allQuestions
      .filter(q => next.includes(q._id))
      .reduce((sum, q) => sum + (q.marks || 1), 0);

    setFormData({ ...formData, questions: next, totalMarks: totalM });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('Please enter a test title');
      return;
    }
    if (!formData.autoGenerate && formData.questions.length === 0) {
      toast.error('Please select at least one question or enable auto-generate');
      return;
    }

    setSaving(true);
    try {
      if (isEditing) {
        await testService.update(id, formData);
        toast.success('Test updated successfully!');
      } else {
        await testService.create(formData);
        toast.success('Test created successfully!');
      }
      navigate('/faculty/tests');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save test');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <div className="skeleton h-12 rounded-xl"></div>
        <div className="skeleton h-96 rounded-2xl"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6 animate-fade-in">
      <Link to="/faculty/tests" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600">
        <ArrowLeft className="w-4 h-4" /> Back to Tests
      </Link>

      <div className="card p-8">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">
          {isEditing ? 'Configure Test' : 'Create New Examination Test'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title & Description */}
          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Test Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="input"
              placeholder="e.g. GATE CSE Full Mock Test Series 01"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Instructions / Description</label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="input"
              placeholder="Provide test overview, syllabus breakdown, or instructions..."
            />
          </div>

          {/* Type, Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Test Type</label>
              <select
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
                className="input"
              >
                <option value="practice">Practice Quiz (Untimed/Casual)</option>
                <option value="topic">Topic Test</option>
                <option value="subject">Subject Test</option>
                <option value="mock">Full Mock Test</option>
                <option value="gate_simulation">GATE CBT Simulation</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Duration (Minutes)</label>
              <input
                type="number"
                min="5"
                max="300"
                value={formData.duration}
                onChange={e => setFormData({ ...formData, duration: parseInt(e.target.value) || 30 })}
                className="input"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Total Marks</label>
              <input
                type="number"
                value={formData.totalMarks}
                onChange={e => setFormData({ ...formData, totalMarks: parseFloat(e.target.value) || 0 })}
                className="input"
              />
            </div>
          </div>

          {/* Options toggles */}
          <div className="flex flex-wrap gap-6 py-2 border-y border-surface-100 dark:border-surface-800">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-surface-700 dark:text-surface-300">
              <input
                type="checkbox"
                checked={formData.negativeMarking}
                onChange={e => setFormData({ ...formData, negativeMarking: e.target.checked })}
                className="w-4 h-4 rounded text-primary-600"
              />
              Enable Negative Marking
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-sm text-surface-700 dark:text-surface-300">
              <input
                type="checkbox"
                checked={formData.shuffleQuestions}
                onChange={e => setFormData({ ...formData, shuffleQuestions: e.target.checked })}
                className="w-4 h-4 rounded text-primary-600"
              />
              Shuffle Questions for Students
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-sm text-surface-700 dark:text-surface-300">
              <input
                type="checkbox"
                checked={formData.isPublished}
                onChange={e => setFormData({ ...formData, isPublished: e.target.checked })}
                className="w-4 h-4 rounded text-primary-600"
              />
              Publish Immediately
            </label>
          </div>

          {/* Auto-generate vs Manual selection */}
          {!isEditing && (
            <div className="p-4 rounded-xl bg-primary-50/50 dark:bg-primary-950/20 border border-primary-200 dark:border-primary-800/40">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-primary-700 dark:text-primary-300 mb-2">
                <input
                  type="checkbox"
                  checked={formData.autoGenerate}
                  onChange={e => setFormData({ ...formData, autoGenerate: e.target.checked })}
                  className="w-4 h-4 rounded text-primary-600"
                />
                <Sparkles className="w-4 h-4" /> Auto-Generate from Question Bank
              </label>

              {formData.autoGenerate && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                  <div>
                    <label className="block text-xs font-medium text-surface-600 dark:text-surface-400 mb-1">Number of Questions</label>
                    <input
                      type="number"
                      min="5"
                      max="65"
                      value={formData.questionCount}
                      onChange={e => setFormData({ ...formData, questionCount: parseInt(e.target.value) || 15 })}
                      className="input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-surface-600 dark:text-surface-400 mb-1">Difficulty Filter</label>
                    <select
                      value={formData.difficulty}
                      onChange={e => setFormData({ ...formData, difficulty: e.target.value })}
                      className="input text-sm"
                    >
                      <option value="mixed">Mixed (GATE Standard)</option>
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Question Selector Table */}
          {!formData.autoGenerate && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300">
                  Select Questions ({formData.questions.length} selected)
                </label>
              </div>

              <div className="max-h-72 overflow-y-auto border border-surface-200 dark:border-surface-800 rounded-xl divide-y divide-surface-100 dark:divide-surface-800">
                {allQuestions.map(q => {
                  const isSelected = formData.questions.includes(q._id);
                  return (
                    <div
                      key={q._id}
                      onClick={() => handleToggleQuestion(q._id)}
                      className={`p-3.5 flex items-center gap-3 cursor-pointer transition-colors ${
                        isSelected ? 'bg-primary-50/50 dark:bg-primary-950/20' : 'hover:bg-surface-50 dark:hover:bg-surface-800/40'
                      }`}
                    >
                      <button type="button" className="text-primary-600 flex-shrink-0">
                        {isSelected ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-surface-400" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-surface-900 dark:text-white font-medium line-clamp-1">{q.questionText}</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-surface-400">
                          <span>{q.subject?.name}</span>
                          <span>·</span>
                          <span>{q.type}</span>
                          <span>·</span>
                          <span>{q.marks} marks</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex gap-4 pt-4 border-t border-surface-100 dark:border-surface-800">
            <button type="submit" disabled={saving} className="btn-primary btn-md">
              <Save className="w-4 h-4" /> {saving ? 'Saving...' : isEditing ? 'Update Test' : 'Publish Test'}
            </button>
            <button type="button" onClick={() => navigate('/faculty/tests')} className="btn-secondary btn-md">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TestForm;
