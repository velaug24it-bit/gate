import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { questionService, subjectService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import { Plus, Search, Filter, Trash2, Edit, FileQuestion, ArrowRight } from 'lucide-react';

const QuestionManager = () => {
  const { toast } = useNotification();
  const [questions, setQuestions] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    subject: '',
    difficulty: '',
    type: ''
  });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [qRes, subRes] = await Promise.all([
        questionService.getAll({
          search: filters.search,
          subject: filters.subject,
          difficulty: filters.difficulty,
          type: filters.type,
          page: pagination.page,
          limit: 15
        }),
        subjectService.getAll()
      ]);
      setQuestions(qRes.data.data || []);
      setPagination(qRes.data.pagination || { page: 1, pages: 1, total: 0 });
      setSubjects(subRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters.subject, filters.difficulty, filters.type, pagination.page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      await questionService.delete(id);
      toast.success('Question deleted successfully');
      setQuestions(prev => prev.filter(q => q._id !== id));
    } catch (err) {
      toast.error('Failed to delete question');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Question Bank CMS</h1>
          <p className="text-surface-500 mt-1">Manage GATE CSE MCQ, MSQ, and NAT questions</p>
        </div>
        <Link to="/faculty/questions/new" className="btn-primary btn-md">
          <Plus className="w-4 h-4" /> Add New Question
        </Link>
      </div>

      {/* Filter bar */}
      <div className="card p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Search questions by text..."
            value={filters.search}
            onChange={e => setFilters({ ...filters, search: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && fetchData()}
            className="input pl-9 text-sm"
          />
        </div>

        <select
          value={filters.subject}
          onChange={e => setFilters({ ...filters, subject: e.target.value })}
          className="input w-auto text-sm"
        >
          <option value="">All Subjects</option>
          {subjects.map(s => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>

        <select
          value={filters.difficulty}
          onChange={e => setFilters({ ...filters, difficulty: e.target.value })}
          className="input w-auto text-sm"
        >
          <option value="">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        <select
          value={filters.type}
          onChange={e => setFilters({ ...filters, type: e.target.value })}
          className="input w-auto text-sm"
        >
          <option value="">All Types</option>
          <option value="MCQ">MCQ</option>
          <option value="MSQ">MSQ</option>
          <option value="NAT">NAT</option>
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl"></div>)}
          </div>
        ) : questions.length === 0 ? (
          <div className="p-12 text-center text-surface-400">
            <FileQuestion className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No questions found with selected filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-50 dark:bg-surface-800/50 text-surface-500 text-xs uppercase tracking-wider border-b border-surface-100 dark:border-surface-800">
                <tr>
                  <th className="px-6 py-4">Question</th>
                  <th className="px-6 py-4">Subject / Topic</th>
                  <th className="px-6 py-4 text-center">Type</th>
                  <th className="px-6 py-4 text-center">Difficulty</th>
                  <th className="px-6 py-4 text-center">Marks</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {questions.map((q) => (
                  <tr key={q._id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors">
                    <td className="px-6 py-4 max-w-md">
                      <p className="font-medium text-surface-900 dark:text-white line-clamp-2">{q.questionText}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-surface-900 dark:text-white font-medium text-xs">{q.subject?.name}</div>
                      <div className="text-surface-400 text-xs mt-0.5">{q.topic?.name}</div>
                    </td>
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      <span className="badge bg-primary-500/10 text-primary-600 font-bold">{q.type}</span>
                    </td>
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      <span className={`badge ${
                        q.difficulty === 'easy' ? 'bg-emerald-500/10 text-emerald-500' :
                        q.difficulty === 'hard' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {q.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center whitespace-nowrap font-medium text-surface-700 dark:text-surface-300">
                      +{q.marks} / -{q.negativeMarks}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/faculty/questions/${q._id}/edit`}
                          className="p-1.5 rounded-lg text-surface-500 hover:text-primary-600 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(q._id)}
                          className="p-1.5 rounded-lg text-surface-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="p-4 border-t border-surface-100 dark:border-surface-800 flex items-center justify-between">
            <span className="text-xs text-surface-500">Page {pagination.page} of {pagination.pages}</span>
            <div className="flex gap-2">
              <button
                disabled={pagination.page <= 1}
                onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                className="btn-secondary btn-sm disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={pagination.page >= pagination.pages}
                onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                className="btn-secondary btn-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionManager;
