import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studyMaterialService, subjectService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import {
  BookOpen, Plus, FileText, FileDown, Trash2, Edit,
  ExternalLink, Search, Sparkles
} from 'lucide-react';

const StudyMaterialManager = () => {
  const { toast } = useNotification();
  const [materials, setMaterials] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [matRes, subRes] = await Promise.all([
        studyMaterialService.getAll({ subject: selectedSubject }),
        subjectService.getAll()
      ]);
      setMaterials(matRes.data.data || []);
      setSubjects(subRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedSubject]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this study material?')) return;
    try {
      await studyMaterialService.delete(id);
      toast.success('Study material deleted');
      setMaterials(prev => prev.filter(m => m._id !== id));
    } catch (err) {
      toast.error('Failed to delete study material');
    }
  };

  const filtered = materials.filter(m =>
    m.title?.toLowerCase().includes(search.toLowerCase()) ||
    m.topic?.name?.toLowerCase().includes(search.toLowerCase()) ||
    m.fileName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-primary-600" /> Course Study Materials & Document CMS
          </h1>
          <p className="text-surface-500 mt-1">
            Upload PDF handouts, Word document guides, lecture notes, and formula sheets for your students
          </p>
        </div>
        <Link to="/faculty/materials/new" className="btn-primary btn-md">
          <Plus className="w-4 h-4" /> Upload Material / Notes
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="card p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Search materials by title or topic..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input pl-9 text-sm"
          />
        </div>

        <select
          value={selectedSubject}
          onChange={e => setSelectedSubject(e.target.value)}
          className="input w-auto text-sm"
        >
          <option value="">All Subjects</option>
          {subjects.map(s => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>
      </div>

      {/* Materials List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-44 rounded-2xl"></div>)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center text-surface-400">
          <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No study materials or documents found for this filter.</p>
          <Link to="/faculty/materials/new" className="btn-primary btn-sm mt-4">
            <Plus className="w-4 h-4" /> Upload Your First Handout
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((mat) => {
            const isPdf = mat.fileType === 'pdf' || mat.type === 'pdf';
            const isDoc = mat.fileType === 'doc' || mat.fileType === 'docx' || mat.type === 'document';
            const isRef = mat.fileType === 'reference' || mat.type === 'reference' || mat.fileUrl?.includes('geeksforgeeks.org');

            return (
              <div key={mat._id} className="card p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className={`badge ${
                      isPdf ? 'bg-red-500/10 text-red-500' :
                      isDoc ? 'bg-blue-500/10 text-blue-500' :
                      isRef ? 'bg-emerald-500/10 text-emerald-600' : 'bg-primary-500/10 text-primary-600'
                    } text-[10px] font-bold uppercase`}>
                      {isPdf ? '📄 PDF Document' : isDoc ? '📝 Word Doc' : isRef ? '🔗 Reference Link' : `📖 ${mat.type || 'Notes'}`}
                    </span>
                    <span className="text-[10px] text-surface-400 font-medium">
                      Order: {mat.order || 1}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-surface-900 dark:text-white line-clamp-1 mb-1">
                    {mat.title}
                  </h3>
                  <p className="text-xs text-surface-500 line-clamp-2 mb-3">
                    {mat.description || 'Comprehensive notes for GATE CSE students.'}
                  </p>

                  <div className="text-xs text-surface-400 border-t border-surface-100 dark:border-surface-800 pt-2.5 space-y-1">
                    <p className="font-medium text-surface-600 dark:text-surface-300 truncate">
                      {mat.subject?.name} → {mat.topic?.name}
                    </p>
                    {mat.fileName && (
                      <p className="text-[11px] text-surface-400 flex items-center gap-1 truncate">
                        <FileDown className="w-3 h-3 text-primary-500" /> {mat.fileName} ({mat.fileSize || 'Attached'})
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-surface-100 dark:border-surface-800 mt-3">
                  <div className="flex items-center gap-2">
                    {mat.fileUrl && (
                      <a
                        href={mat.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950/20 text-xs flex items-center gap-1 font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> View File
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <Link
                      to={`/faculty/materials/${mat._id}/edit`}
                      className="p-1.5 rounded-lg text-surface-400 hover:text-primary-600 hover:bg-surface-100 dark:hover:bg-surface-800"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(mat._id)}
                      className="p-1.5 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudyMaterialManager;
