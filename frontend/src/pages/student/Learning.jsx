import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { topicService } from '../../services';
import { ArrowLeft, ArrowRight, CheckCircle, BookOpen, ChevronRight, Download, Dumbbell, ExternalLink } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import MarkdownContent from '../../components/common/MarkdownContent';

const Learning = () => {
  const { topicId } = useParams();
  const [searchParams] = useSearchParams();
  const { toast } = useNotification();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentMaterial, setCurrentMaterial] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchTopic = async () => {
      setLoading(true);
      try {
        const res = await topicService.getById(topicId);
        const data = res.data.data;
        setTopic(data);

        const targetMatId = searchParams.get('material');
        if (targetMatId && data?.materials?.length) {
          const foundIdx = data.materials.findIndex(m => m._id === targetMatId);
          setCurrentMaterial(foundIdx >= 0 ? foundIdx : 0);
        } else {
          setCurrentMaterial(0);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTopic();
  }, [topicId, searchParams]);

  const handleMarkComplete = async () => {
    try {
      await topicService.markComplete(topicId);
      toast.success('Topic marked as complete! +25 XP');
    } catch (err) {
      toast.error('Failed to mark complete');
    }
  };

  const handleDownloadNotes = (mat) => {
    const text = `# ${mat.title}\n\n${mat.description ? `${mat.description}\n\n` : ''}${mat.content || ''}`;
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(mat.title || 'study-notes').replace(/[^a-z0-9]+/gi, '_').toLowerCase()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) return <div className="page-container"><div className="skeleton h-96 rounded-2xl"></div></div>;
  if (!topic) return <div className="page-container text-center py-20 text-surface-500">Topic not found</div>;

  const materials = topic.materials || [];
  const material = materials[currentMaterial];
  const isExternalLink = Boolean(material?.fileUrl && /^https?:\/\//i.test(material.fileUrl) && !material.fileUrl.endsWith('.pdf') && !material.fileUrl.endsWith('.docx'));
  const isGfgLink = Boolean(material?.fileUrl?.includes('geeksforgeeks.org'));

  return (
    <div className="page-container animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <Link to={`/subjects/${topic.subject?._id}`} className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600">
          <ArrowLeft className="w-4 h-4" /> Back to {topic.subject?.name}
        </Link>
        <Link to={`/practice/${topicId}`} className="btn-secondary btn-sm text-xs">
          <Dumbbell className="w-3.5 h-3.5" /> Practice Topic Questions
        </Link>
      </div>

      <div className="flex gap-6">
        {/* Sidebar - Desktop */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <div className="card p-4 sticky top-20">
            <h3 className="font-semibold text-surface-900 dark:text-white mb-1 text-sm">{topic.subject?.name}</h3>
            <p className="text-xs text-surface-400 mb-3">{topic.name}</p>
            <div className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
              {materials.map((mat, i) => (
                <button
                  key={mat._id || i}
                  type="button"
                  onClick={() => setCurrentMaterial(i)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    i === currentMaterial ? 'bg-primary-500/10 text-primary-600 font-medium' : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800'
                  }`}
                >
                  <span className="line-clamp-2">{mat.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile sidebar toggle */}
        <button type="button" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden fixed bottom-24 right-4 z-30 btn-primary btn-sm shadow-xl rounded-full">
          <BookOpen className="w-4 h-4" /> Notes ({materials.length})
        </button>

        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setSidebarOpen(false)}>
            <div className="absolute bottom-0 inset-x-0 bg-white dark:bg-surface-900 rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <h3 className="font-semibold mb-3">Study Materials</h3>
              {materials.map((mat, i) => (
                <button key={mat._id || i} type="button" onClick={() => { setCurrentMaterial(i); setSidebarOpen(false); }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm ${i === currentMaterial ? 'bg-primary-500/10 text-primary-600 font-medium' : 'text-surface-600'}`}>
                  {mat.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="card p-6 lg:p-8">
            <div className="flex items-center gap-2 text-sm text-surface-500 mb-2">
              <span style={{ color: topic.subject?.color }}>{topic.subject?.name}</span>
              <ChevronRight className="w-3 h-3" />
              <span>{topic.name}</span>
            </div>

            {material ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h1 className="text-2xl font-bold text-surface-900 dark:text-white">{material.title}</h1>
                  <div className="flex items-center gap-2">
                    <span className="badge bg-primary-500/10 text-primary-600 font-bold uppercase text-[10px]">
                      {material.type}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownloadNotes(material)}
                      className="btn-secondary btn-sm text-xs"
                      title="Download notes as Markdown"
                    >
                      <Download className="w-3.5 h-3.5" /> Save Notes
                    </button>
                  </div>
                </div>

                {/* Teacher / Mentor Info */}
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/40 border border-surface-200 dark:border-surface-700/60 mb-6 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-primary-600 text-white font-bold flex items-center justify-center text-[10px]">
                    👨‍🏫
                  </div>
                  <div>
                    <span className="text-surface-500">Course Faculty: </span>
                    <span className="font-semibold text-surface-900 dark:text-white">
                      {material.uploadedBy?.name || topic.subject?.faculty?.name || topic.subject?.faculty || 'Faculty Mentor'}
                    </span>
                    {material.uploadedBy?.email && (
                      <span className="text-surface-400 ml-1">({material.uploadedBy.email})</span>
                    )}
                  </div>
                </div>

                {/* Attached Document or GeeksforGeeks External Reference */}
                {material.fileUrl && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-primary-50 to-indigo-50 dark:from-primary-950/30 dark:to-indigo-950/20 border border-primary-200 dark:border-primary-800/40 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl text-white flex items-center justify-center flex-shrink-0 shadow-md ${isGfgLink ? 'bg-emerald-600' : 'bg-primary-600'}`}>
                        {isGfgLink ? '🔗' : material.fileType === 'pdf' ? '📄' : '📝'}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-surface-900 dark:text-white">
                          {isGfgLink ? 'GeeksforGeeks Reference Tutorial' : (material.fileName || `${material.title} (${material.fileType?.toUpperCase() || 'PDF'})`)}
                        </h3>
                        <p className="text-xs text-surface-500">
                          {isGfgLink ? 'Official GeeksforGeeks GATE CSE Guide & Additional Examples' : `Official Course Handout · ${material.fileSize || 'Available for Download'}`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={material.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary btn-sm text-xs flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {isGfgLink ? 'Open on GeeksforGeeks' : isExternalLink ? 'Open Reference Link' : 'Download / View Document'}
                      </a>
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <MarkdownContent content={material.content} />
                </div>
              </>
            ) : (
              <div className="text-center py-16 text-surface-400">
                <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No study material available for this topic yet.</p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-4 gap-4">
            <button
              type="button"
              onClick={() => setCurrentMaterial(Math.max(0, currentMaterial - 1))}
              disabled={currentMaterial === 0}
              className="btn-secondary btn-md disabled:opacity-30"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>
            <button type="button" onClick={handleMarkComplete} className="btn btn-md bg-emerald-600 hover:bg-emerald-700 text-white">
              <CheckCircle className="w-4 h-4" /> Mark Complete
            </button>
            <button
              type="button"
              onClick={() => setCurrentMaterial(Math.min(materials.length - 1, currentMaterial + 1))}
              disabled={currentMaterial >= materials.length - 1}
              className="btn-secondary btn-md disabled:opacity-30"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learning;
