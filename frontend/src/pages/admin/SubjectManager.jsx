import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subjectService, topicService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import { BookOpen, Plus, Trash2, Edit, ArrowLeft, Check, X, Layers } from 'lucide-react';

const SubjectManager = () => {
  const { toast } = useNotification();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [subjectForm, setSubjectForm] = useState({ name: '', description: '', icon: 'BookOpen', color: '#6366f1', order: 1 });
  const [editingSubId, setEditingSubId] = useState(null);

  const fetchSubjects = async () => {
    try {
      const res = await subjectService.getAll();
      setSubjects(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleSaveSubject = async (e) => {
    e.preventDefault();
    try {
      if (editingSubId) {
        await subjectService.update(editingSubId, subjectForm);
        toast.success('Subject updated successfully');
      } else {
        await subjectService.create(subjectForm);
        toast.success('Subject created successfully');
      }
      setShowSubjectModal(false);
      setEditingSubId(null);
      setSubjectForm({ name: '', description: '', icon: 'BookOpen', color: '#6366f1', order: 1 });
      fetchSubjects();
    } catch (err) {
      toast.error('Failed to save subject');
    }
  };

  const handleEdit = (sub) => {
    setEditingSubId(sub._id);
    setSubjectForm({
      name: sub.name,
      description: sub.description,
      icon: sub.icon || 'BookOpen',
      color: sub.color || '#6366f1',
      order: sub.order || 1
    });
    setShowSubjectModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this subject and its topics?')) return;
    try {
      await subjectService.delete(id);
      toast.success('Subject deleted');
      setSubjects(prev => prev.filter(s => s._id !== id));
    } catch (err) {
      toast.error('Failed to delete subject');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Subject Curriculum</h1>
          <p className="text-surface-500 mt-1">Configure GATE CSE subjects and ordering</p>
        </div>
        <button
          onClick={() => {
            setEditingSubId(null);
            setSubjectForm({ name: '', description: '', icon: 'BookOpen', color: '#6366f1', order: subjects.length + 1 });
            setShowSubjectModal(true);
          }}
          className="btn-primary btn-md"
        >
          <Plus className="w-4 h-4" /> Add New Subject
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-40 rounded-2xl"></div>)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((sub) => (
            <div key={sub._id} className="card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold"
                    style={{ backgroundColor: `${sub.color}15`, color: sub.color }}
                  >
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleEdit(sub)}
                      className="p-1.5 rounded-lg text-surface-400 hover:text-primary-600 hover:bg-surface-100 dark:hover:bg-surface-800"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(sub._id)}
                      className="p-1.5 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-bold text-surface-900 dark:text-white text-base mb-1">{sub.name}</h3>
                <p className="text-xs text-surface-500 line-clamp-2">{sub.description}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-surface-400 border-t border-surface-100 dark:border-surface-800 pt-3 mt-4">
                <span>{sub.topicsCount || 0} Topics</span>
                <span>{sub.questionsCount || 0} Questions</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showSubjectModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card p-6 max-w-md w-full animate-scale-in">
            <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-4">
              {editingSubId ? 'Edit Subject' : 'Add Subject'}
            </h3>

            <form onSubmit={handleSaveSubject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Subject Name *</label>
                <input
                  type="text"
                  value={subjectForm.name}
                  onChange={e => setSubjectForm({ ...subjectForm, name: e.target.value })}
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Description *</label>
                <textarea
                  rows="3"
                  value={subjectForm.description}
                  onChange={e => setSubjectForm({ ...subjectForm, description: e.target.value })}
                  className="input"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Theme Color</label>
                  <input
                    type="color"
                    value={subjectForm.color}
                    onChange={e => setSubjectForm({ ...subjectForm, color: e.target.value })}
                    className="w-full h-10 p-1 rounded-xl border border-surface-300 dark:border-surface-700 bg-white dark:bg-surface-900 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={subjectForm.order}
                    onChange={e => setSubjectForm({ ...subjectForm, order: parseInt(e.target.value) || 1 })}
                    className="input"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowSubjectModal(false)} className="btn-secondary btn-md flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn-primary btn-md flex-1">
                  Save Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectManager;
