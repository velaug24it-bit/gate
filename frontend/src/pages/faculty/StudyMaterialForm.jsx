import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { studyMaterialService, subjectService, topicService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { ArrowLeft, Save, Upload, FileText, FileDown, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

const StudyMaterialForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useNotification();
  const isEditing = Boolean(id);

  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: '',
    topic: '',
    type: 'notes',
    content: '',
    fileUrl: '',
    fileName: '',
    fileType: 'notes',
    fileSize: '',
    order: 1,
  });

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await subjectService.getAll();
        const list = res.data?.data || res.data || [];
        setSubjects(list);

        // If teacher is assigned to a subject and subject is not selected yet, auto-select
        if (!formData.subject && list.length > 0) {
          const mySub = list.find(s => s.faculty?._id === user?.id || s.faculty?.id === user?.id || s.faculty === user?.id);
          if (mySub) {
            setFormData(prev => ({ ...prev, subject: mySub._id }));
          }
        }
      } catch (err) {
        console.error('Failed to load subjects:', err);
        toast.error('Could not load subjects list');
      }
    };
    fetchSubjects();
  }, [user]);

  useEffect(() => {
    if (formData.subject) {
      const fetchTopics = async () => {
        try {
          const res = await topicService.getAll(formData.subject);
          setTopics(res.data?.data || res.data || []);
        } catch (err) {
          console.error('Failed to load topics:', err);
        }
      };
      fetchTopics();
    } else {
      setTopics([]);
    }
  }, [formData.subject]);

  useEffect(() => {
    if (isEditing) {
      const fetchMaterial = async () => {
        try {
          const res = await studyMaterialService.getById(id);
          const m = res.data?.data || res.data;
          setFormData({
            title: m.title || '',
            description: m.description || '',
            subject: m.subject?._id || m.subject || '',
            topic: m.topic?._id || m.topic || '',
            type: m.type || 'notes',
            content: m.content || '',
            fileUrl: m.fileUrl || '',
            fileName: m.fileName || '',
            fileType: m.fileType || 'notes',
            fileSize: m.fileSize || '',
            order: m.order || 1,
          });
        } catch (err) {
          toast.error('Failed to load study material');
          navigate('/faculty/materials');
        } finally {
          setLoading(false);
        }
      };
      fetchMaterial();
    }
  }, [id, isEditing]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const extension = file.name.split('.').pop().toLowerCase();
    const allowed = ['pdf', 'doc', 'docx', 'txt'];
    if (!allowed.includes(extension)) {
      toast.error('Please upload a PDF (.pdf) or Word document (.doc, .docx)');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = reader.result;
      const sizeFormatted = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

      setFormData(prev => ({
        ...prev,
        fileUrl: base64Data,
        fileName: file.name,
        fileType: extension.includes('pdf') ? 'pdf' : 'docx',
        fileSize: sizeFormatted,
        type: extension.includes('pdf') ? 'pdf' : 'document',
        title: prev.title || file.name.replace(/\.[^/.]+$/, ''),
      }));
      toast.success(`Attached ${file.name} successfully!`);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.subject) {
      toast.error('Please fill in Title and Subject');
      return;
    }
    if (!formData.content.trim() && !formData.fileUrl) {
      toast.error('Please either write concept notes or upload a PDF/Word file');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...formData,
        topic: formData.topic || undefined,
      };

      if (isEditing) {
        await studyMaterialService.update(id, payload);
        toast.success('Study material updated successfully!');
      } else {
        await studyMaterialService.create(payload);
        toast.success('Study material & document uploaded successfully!');
      }
      navigate('/faculty/materials');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save study material');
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
      <Link to="/faculty/materials" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600">
        <ArrowLeft className="w-4 h-4" /> Back to Study Materials
      </Link>

      <div className="card p-8">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">
          {isEditing ? 'Edit Study Material / Document' : 'Upload Course Notes or PDF/Word Document'}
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
                <option value="">-- Select Subject --</option>
                {subjects.map(s => (
                  <option key={s._id || s.id} value={s._id || s.id}>
                    {s.name} {s.faculty?.name ? `(${s.faculty.name})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">
                Topic (Optional)
              </label>
              <select
                value={formData.topic}
                onChange={e => setFormData({ ...formData, topic: e.target.value })}
                className="input"
                disabled={!formData.subject}
              >
                <option value="">-- General Subject Material (All Topics) --</option>
                {topics.map(t => (
                  <option key={t._id || t.id} value={t._id || t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Title & Type */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Material Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="input"
                placeholder="e.g. B+ Tree Indexing Handout & Solved GATE Questions"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Material Type</label>
              <select
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
                className="input"
              >
                <option value="notes">Concept Notes</option>
                <option value="formula">Formula Sheet</option>
                <option value="reference">Reference / GeeksforGeeks Link</option>
                <option value="pdf">PDF Document</option>
                <option value="document">Word Document (Docx)</option>
                <option value="example">Solved Examples</option>
                <option value="key_points">Key Points / Cheatsheet</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Short Description</label>
            <input
              type="text"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="input"
              placeholder="Brief summary of what this handout covers for the students..."
            />
          </div>

          {/* PDF / Word File Upload Section */}
          <div className="border-2 border-dashed border-primary-200 dark:border-primary-800/60 rounded-2xl p-6 text-center bg-primary-50/20 dark:bg-primary-950/20 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-primary-500/10 text-primary-600 flex items-center justify-center mx-auto">
              <Upload className="w-6 h-6" />
            </div>

            <div>
              <h3 className="font-bold text-sm text-surface-900 dark:text-white">
                Upload PDF or Word Document Handout
              </h3>
              <p className="text-xs text-surface-500 mt-0.5">
                Upload course syllabus notes, formula sheets, lecture PDFs, or Word documents (.pdf, .doc, .docx)
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <label className="btn-primary btn-md cursor-pointer inline-flex items-center gap-2">
                <FileText className="w-4 h-4" />
                {formData.fileName ? 'Replace Document' : 'Choose PDF / Word File'}
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {formData.fileName && (
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    fileUrl: '',
                    fileName: '',
                    fileSize: '',
                    fileType: 'notes'
                  }))}
                  className="btn-secondary btn-md text-xs text-red-500 hover:text-red-600"
                >
                  Remove Attachment
                </button>
              )}
            </div>

            {formData.fileName && (
              <div className="p-3 bg-white dark:bg-surface-800 rounded-xl border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center gap-3 text-xs max-w-md mx-auto">
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span className="font-semibold text-surface-900 dark:text-white truncate">{formData.fileName}</span>
                <span className="text-surface-400">({formData.fileSize || 'Attached'})</span>
              </div>
            )}
          </div>

          {/* Optional External Reference URL (e.g. GeeksforGeeks) */}
          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">
              External Reference URL (Optional — e.g. GeeksforGeeks Article)
            </label>
            <input
              type="url"
              value={formData.fileUrl?.startsWith('data:') ? '' : formData.fileUrl}
              onChange={e => setFormData({
                ...formData,
                fileUrl: e.target.value,
                fileType: e.target.value ? 'reference' : formData.fileType,
                fileName: e.target.value ? 'External Reference Link' : formData.fileName,
              })}
              className="input"
              placeholder="https://www.geeksforgeeks.org/..."
            />
          </div>

          {/* Markdown Content Notes */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300">
                Markdown Concept Notes / Summary Text
              </label>
              <span className="text-xs text-surface-400">Supports # Headings, - Lists, **Bold**</span>
            </div>
            <textarea
              rows={8}
              value={formData.content}
              onChange={e => setFormData({ ...formData, content: e.target.value })}
              className="input font-mono text-xs"
              placeholder={`# Lecture Notes Title\n\n## 1. Core Principles\n- Key Point A\n- Key Point B\n\n**Important Formula / Theorem:**\nState the concept details here...`}
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-surface-100 dark:border-surface-800">
            <Link to="/faculty/materials" className="btn-secondary btn-md">
              Cancel
            </Link>
            <button type="submit" disabled={saving} className="btn-primary btn-md flex items-center gap-2">
              <Save className="w-4 h-4" /> {saving ? 'Saving...' : isEditing ? 'Update Material' : 'Save & Publish Handout'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudyMaterialForm;
