import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { testService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import { Plus, ClipboardList, Clock, FileQuestion, Trash2, Edit, CheckCircle } from 'lucide-react';
import { formatMinutes } from '../../utils/helpers';

const TestManager = () => {
  const { toast } = useNotification();
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTests = async () => {
    try {
      const res = await testService.getAll();
      setTests(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this test?')) return;
    try {
      await testService.delete(id);
      toast.success('Test deleted successfully');
      setTests(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      toast.error('Failed to delete test');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Exam & Test Management</h1>
          <p className="text-surface-500 mt-1">Create and configure GATE mock tests and subject quizzes</p>
        </div>
        <Link to="/faculty/tests/new" className="btn-primary btn-md">
          <Plus className="w-4 h-4" /> Create New Test
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-44 rounded-2xl"></div>)}
        </div>
      ) : tests.length === 0 ? (
        <div className="card p-12 text-center text-surface-400">
          <ClipboardList className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No tests created yet. Create your first GATE mock test!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tests.map((test) => (
            <div key={test._id} className="card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="badge bg-primary-500/10 text-primary-600 font-bold uppercase text-[10px]">
                    {test.type?.replace('_', ' ')}
                  </span>
                  <span className={`badge ${test.isPublished ? 'bg-emerald-500/10 text-emerald-500' : 'bg-surface-200 text-surface-600'} text-[10px]`}>
                    {test.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>

                <h3 className="font-bold text-lg text-surface-900 dark:text-white mb-1.5">{test.title}</h3>
                <p className="text-xs text-surface-500 line-clamp-2 mb-4">{test.description || 'No description provided.'}</p>

                <div className="flex items-center gap-4 text-xs text-surface-500 mb-4 border-y border-surface-100 dark:border-surface-800 py-2.5">
                  <span className="flex items-center gap-1"><FileQuestion className="w-3.5 h-3.5" /> {test.questions?.length || 0} Qs</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {formatMinutes(test.duration)}</span>
                  <span>{test.totalMarks} Total Marks</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Link to={`/faculty/tests/${test._id}/edit`} className="btn-secondary btn-sm">
                  <Edit className="w-3.5 h-3.5" /> Edit
                </Link>
                <button
                  onClick={() => handleDelete(test._id)}
                  className="p-2 text-surface-400 hover:text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TestManager;
