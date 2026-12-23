import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { questionService, subjectService, topicService, uploadService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import { ArrowLeft, Plus, Trash2, Save, Upload, FileText, Sparkles, CheckCircle } from 'lucide-react';

const QuestionForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useNotification();
  const isEditing = Boolean(id);

  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [docText, setDocText] = useState('');
  const [importing, setImporting] = useState(false);

  const [formData, setFormData] = useState({
    subject: '',
    topic: '',
    type: 'MCQ',
    difficulty: 'medium',
    level: 1,
    questionText: '',
    marks: 1,
    negativeMarks: 0.33,
    explanation: '',
    attachmentUrl: '',
    attachmentName: '',
    options: [
      { id: 'A', text: '' },
      { id: 'B', text: '' },
      { id: 'C', text: '' },
      { id: 'D', text: '' },
    ],
    correctAnswer: 'A',
  });

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await subjectService.getAll();
        setSubjects(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (formData.subject) {
      const fetchTopics = async () => {
        try {
          const res = await topicService.getAll(formData.subject);
          setTopics(res.data.data || []);
        } catch (err) {
          console.error(err);
        }
      };
      fetchTopics();
    } else {
      setTopics([]);
    }
  }, [formData.subject]);

  useEffect(() => {
    if (isEditing) {
      const fetchQuestion = async () => {
        try {
          const res = await questionService.getById(id);
          const q = res.data.data;
          setFormData({
            subject: q.subject?._id || q.subject || '',
            topic: q.topic?._id || q.topic || '',
            type: q.type || 'MCQ',
            difficulty: q.difficulty || 'medium',
            level: q.level || 1,
            questionText: q.questionText || '',
            marks: q.marks || 1,
            negativeMarks: q.negativeMarks || 0,
            explanation: q.explanation || '',
            options: q.options?.length ? q.options : [
              { id: 'A', text: '' },
              { id: 'B', text: '' },
              { id: 'C', text: '' },
              { id: 'D', text: '' },
            ],
            correctAnswer: q.correctAnswer || 'A',
          });
        } catch (err) {
          toast.error('Failed to load question details');
          navigate('/faculty/questions');
        } finally {
          setLoading(false);
        }
      };
      fetchQuestion();
    }
  }, [id, isEditing]);

  const handleOptionChange = (idx, text) => {
    const newOptions = [...formData.options];
    newOptions[idx].text = text;
    setFormData({ ...formData, options: newOptions });
  };

  const handleMsqToggle = (optId) => {
    const current = Array.isArray(formData.correctAnswer) ? formData.correctAnswer : [];
    const next = current.includes(optId)
      ? current.filter(x => x !== optId)
      : [...current, optId];
    setFormData({ ...formData, correctAnswer: next });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.subject || !formData.topic || !formData.questionText.trim()) {
      toast.error('Please fill in required fields (Subject, Topic, Question text)');
      return;
    }

    setSaving(true);
    try {
      if (isEditing) {
        await questionService.update(id, formData);
        toast.success('Question updated successfully!');
      } else {
        await questionService.create(formData);
        toast.success('Question created successfully!');
      }
      navigate('/faculty/questions');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save question');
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

  const handleParseQuestions = async () => {
    if (!docText.trim()) {
      toast.error('Please paste or upload document text');
      return;
    }
    if (!formData.subject || !formData.topic) {
      toast.error('Please select Subject and Topic first');
      return;
    }

    setImporting(true);
    try {
      const res = await uploadService.parseQuestions({
        text: docText,
        subjectId: formData.subject,
        topicId: formData.topic,
      });

      const parsed = res.data.data || [];
      if (parsed.length === 0) {
        toast.error('Could not detect question patterns. Please check format.');
      } else {
        // Create all parsed questions in bulk
        for (const q of parsed) {
          await questionService.create(q);
        }
        toast.success(`Successfully imported ${parsed.length} questions from document!`);
        setShowImportModal(false);
        navigate('/faculty/questions');
      }
    } catch (err) {
      toast.error('Failed to parse questions from document');
    } finally {
      setImporting(false);
    }
  };

  const handleDocumentFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setDocText(reader.result.toString());
      toast.success(`Loaded text from ${file.name}`);
    };
    reader.readAsText(file);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <Link to="/faculty/questions" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600">
          <ArrowLeft className="w-4 h-4" /> Back to Question Bank
        </Link>
        {!isEditing && (
          <button
            type="button"
            onClick={() => setShowImportModal(true)}
            className="btn-secondary btn-sm flex items-center gap-1.5 text-xs text-primary-600"
          >
            <Sparkles className="w-3.5 h-3.5" /> Import from PDF / Word Document
          </button>
        )}
      </div>

      <div className="card p-8">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">
          {isEditing ? 'Edit Question' : 'Create New Question'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Subject & Topic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Subject *</label>
              <select
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value, topic: '' })}
                className="input"
                required
              >
                <option value="">Select Subject</option>
                {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Topic *</label>
              <select
                value={formData.topic}
                onChange={e => setFormData({ ...formData, topic: e.target.value })}
                className="input"
                required
                disabled={!formData.subject}
              >
                <option value="">Select Topic</option>
                {topics.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
              </select>
            </div>
          </div>

          {/* Type, Difficulty, Marks */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Question Type</label>
              <select
                value={formData.type}
                onChange={e => {
                  const type = e.target.value;
                  setFormData({
                    ...formData,
                    type,
                    correctAnswer: type === 'MSQ' ? ['A'] : type === 'NAT' ? '' : 'A'
                  });
                }}
                className="input"
              >
                <option value="MCQ">MCQ (Single)</option>
                <option value="MSQ">MSQ (Multiple)</option>
                <option value="NAT">NAT (Numerical)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Difficulty</label>
              <select
                value={formData.difficulty}
                onChange={e => setFormData({ ...formData, difficulty: e.target.value })}
                className="input"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Marks (+)</label>
              <input
                type="number"
                min="1"
                max="5"
                value={formData.marks}
                onChange={e => setFormData({ ...formData, marks: parseFloat(e.target.value) || 1 })}
                className="input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Negative Marks (-)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="2"
                value={formData.negativeMarks}
                onChange={e => setFormData({ ...formData, negativeMarks: parseFloat(e.target.value) || 0 })}
                className="input"
              />
            </div>
          </div>

          {/* Question Text */}
          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Question Description *</label>
            <textarea
              rows="4"
              value={formData.questionText}
              onChange={e => setFormData({ ...formData, questionText: e.target.value })}
              className="input"
              placeholder="Enter the full question statement..."
              required
            />
          </div>

          {/* Options (MCQ / MSQ) or Numeric Value (NAT) */}
          {formData.type === 'NAT' ? (
            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Correct Numerical Value *</label>
              <input
                type="text"
                value={formData.correctAnswer}
                onChange={e => setFormData({ ...formData, correctAnswer: e.target.value })}
                className="input max-w-sm"
                placeholder="e.g. 24 or 3.14"
                required
              />
            </div>
          ) : (
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300">
                Options & Correct Answer Selection *
              </label>
              {formData.options.map((opt, idx) => (
                <div key={opt.id} className="flex items-center gap-3">
                  <div className="flex items-center">
                    {formData.type === 'MCQ' ? (
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={formData.correctAnswer === opt.id}
                        onChange={() => setFormData({ ...formData, correctAnswer: opt.id })}
                        className="w-4 h-4 text-primary-600"
                      />
                    ) : (
                      <input
                        type="checkbox"
                        checked={(Array.isArray(formData.correctAnswer) ? formData.correctAnswer : []).includes(opt.id)}
                        onChange={() => handleMsqToggle(opt.id)}
                        className="w-4 h-4 rounded text-primary-600"
                      />
                    )}
                  </div>
                  <span className="font-bold text-sm text-surface-700 dark:text-surface-300 w-6">{opt.id}.</span>
                  <input
                    type="text"
                    value={opt.text}
                    onChange={e => handleOptionChange(idx, e.target.value)}
                    className="input flex-1"
                    placeholder={`Option ${opt.id} text`}
                    required
                  />
                </div>
              ))}
            </div>
          )}

          {/* Explanation */}
          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Detailed Explanation & Solution</label>
            <textarea
              rows="3"
              value={formData.explanation}
              onChange={e => setFormData({ ...formData, explanation: e.target.value })}
              className="input"
              placeholder="Explain the step-by-step solution for student review..."
            />
          </div>

          <div className="flex gap-4 pt-4 border-t border-surface-100 dark:border-surface-800">
            <button type="submit" disabled={saving} className="btn-primary btn-md">
              <Save className="w-4 h-4" /> {saving ? 'Saving...' : isEditing ? 'Update Question' : 'Save Question'}
            </button>
            <button type="button" onClick={() => navigate('/faculty/questions')} className="btn-secondary btn-md">
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Bulk Document Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-scale-in space-y-4">
            <div className="flex items-center justify-between border-b border-surface-100 dark:border-surface-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-500" />
                <h3 className="font-bold text-lg text-surface-900 dark:text-white">
                  Bulk Question Importer from Document
                </h3>
              </div>
              <button onClick={() => setShowImportModal(false)} className="text-surface-400 hover:text-surface-600">✕</button>
            </div>

            <p className="text-xs text-surface-500">
              Upload a text file or paste questions copied from your PDF/Word question sheet. The system will automatically detect questions, options A-D, answers, and solutions.
            </p>

            <div className="p-3 bg-surface-50 dark:bg-surface-800/50 rounded-xl border border-surface-200 dark:border-surface-700 text-xs">
              <span className="font-bold text-primary-600 block mb-1">Expected Format Example:</span>
              <pre className="text-[11px] text-surface-600 dark:text-surface-400 font-mono">
                {`1. What is the time complexity of QuickSort in worst case?
(A) O(n)
(B) O(n log n)
(C) O(n^2)
(D) O(1)
Answer: C
Explanation: When the pivot is the smallest or largest element.`}
              </pre>
            </div>

            <div className="flex items-center gap-3">
              <label className="btn-secondary btn-sm cursor-pointer inline-flex items-center gap-1.5 text-xs">
                <Upload className="w-3.5 h-3.5" /> Upload Document File (.txt, .docx text)
                <input type="file" accept=".txt,.doc,.docx" onChange={handleDocumentFileUpload} className="hidden" />
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">
                Paste Document / PDF Question Sheet Content:
              </label>
              <textarea
                rows="8"
                value={docText}
                onChange={e => setDocText(e.target.value)}
                placeholder="Paste your questions here..."
                className="input font-mono text-xs"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-surface-100 dark:border-surface-800">
              <button type="button" onClick={() => setShowImportModal(false)} className="btn-secondary btn-sm">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleParseQuestions}
                disabled={importing || !docText.trim()}
                className="btn-primary btn-sm flex items-center gap-1.5"
              >
                {importing ? 'Processing...' : 'Parse & Add Questions to Bank'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionForm;
