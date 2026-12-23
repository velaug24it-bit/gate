import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { subjectService } from '../../services';
import {
  BookOpen, ArrowLeft, CheckCircle, Play, Dumbbell,
  FileDown, ExternalLink, FileText
} from 'lucide-react';
import { getDifficultyBg } from '../../utils/helpers';
import * as Icons from 'lucide-react';

const SubjectDetail = () => {
  const { id } = useParams();
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubject = async () => {
      try {
        const res = await subjectService.getById(id);
        setSubject(res.data.data);
      } catch (err) {
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubject();
  }, [id]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="skeleton h-32 rounded-2xl mb-6"></div>
        <div className="space-y-3">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl"></div>)}</div>
      </div>
    );
  }

  if (!subject) return <div className="page-container text-center py-20 text-surface-500">Subject not found</div>;

  const IconComponent = Icons[subject.icon] || BookOpen;
  const topics = subject.topics || [];
  const materials = subject.materials || [];

  return (
    <div className="page-container animate-fade-in space-y-6">
      <Link to="/subjects" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Subjects
      </Link>

      {/* Subject header */}
      <div className="card p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"
            style={{ backgroundColor: `${subject.color}15`, color: subject.color }}
          >
            <IconComponent className="w-8 h-8" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl lg:text-3xl font-bold text-surface-900 dark:text-white">{subject.name}</h1>
              {subject.progress > 0 && (
                <span className="badge bg-emerald-500/10 text-emerald-500 font-bold">
                  <CheckCircle className="w-3.5 h-3.5" /> {subject.progress}% Completed
                </span>
              )}
            </div>

            <p className="text-surface-500 text-sm mt-1 leading-relaxed">{subject.description}</p>

            {/* Faculty / Mentor Details */}
            {subject.faculty && (
              <div className="mt-4 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/60 border border-surface-200 dark:border-surface-700/60 flex items-center gap-3 w-fit">
                <div className="w-8 h-8 rounded-lg bg-primary-600 text-white font-bold flex items-center justify-center text-xs">
                  👨‍🏫
                </div>
                <div>
                  <div className="text-[11px] text-surface-400 font-medium uppercase tracking-wider">Course Faculty Teacher</div>
                  <div className="font-bold text-xs text-surface-900 dark:text-white flex items-center gap-2">
                    <span>{subject.faculty.name || subject.faculty}</span>
                    {subject.faculty.college && (
                      <span className="text-surface-400 font-normal">({subject.faculty.college})</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
              <div className="flex items-center gap-4 text-xs text-surface-500 font-medium">
                <span>📚 {topics.length} Syllabus Topics</span>
                <span>📄 {materials.length} Study Materials</span>
              </div>
              <Link to={`/practice?subject=${subject._id}`} className="btn-secondary btn-sm text-xs">
                <Dumbbell className="w-3.5 h-3.5" /> Practice {subject.name}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Teacher's Uploaded Study Materials & Handouts (PDF / Word / Notes) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="section-title text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary-500" /> Course Study Materials & Teacher Uploads
          </h2>
          <span className="text-xs text-surface-500">{materials.length} Materials Available</span>
        </div>

        {materials.length === 0 ? (
          <div className="card p-8 text-center text-surface-400">
            <FileText className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No study materials uploaded for this subject yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {materials.map((mat) => {
              const isPdf = mat.fileType === 'pdf' || mat.type === 'pdf';
              const isDoc = mat.fileType === 'doc' || mat.fileType === 'docx' || mat.type === 'document';
              const isGfg = mat.fileUrl?.includes('geeksforgeeks.org');
              const isRef = mat.fileType === 'reference' || mat.type === 'reference' || isGfg;
              const targetTopicId = mat.topic?._id || topics[0]?._id;

              return (
                <div key={mat._id} className="card p-4 flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className={`badge ${
                        isPdf ? 'bg-red-500/10 text-red-500' :
                        isDoc ? 'bg-blue-500/10 text-blue-500' :
                        isRef ? 'bg-emerald-500/10 text-emerald-600' :
                        'bg-primary-500/10 text-primary-600'
                      } text-[10px] font-bold uppercase`}>
                        {isPdf ? '📄 PDF Document' : isDoc ? '📝 Word Doc' : isGfg ? '🔗 GeeksforGeeks Guide' : isRef ? '🔗 Reference Link' : `📖 ${mat.type || 'Notes'}`}
                      </span>

                      {mat.uploadedBy?.name && (
                        <span className="text-[10px] text-surface-400 font-medium truncate">
                          By {mat.uploadedBy.name}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-sm text-surface-900 dark:text-white line-clamp-2 mb-1">
                      {mat.title}
                    </h3>
                    <p className="text-xs text-surface-500 line-clamp-2 mb-3">
                      {mat.description || 'Official lecture handout and revision notes.'}
                    </p>

                    {mat.topic?.name && (
                      <div className="text-[11px] text-primary-600 dark:text-primary-400 font-medium mb-2">
                        Topic: {mat.topic.name}
                      </div>
                    )}

                    {mat.fileName && !isGfg && (
                      <div className="text-[11px] text-surface-400 flex items-center gap-1.5 truncate bg-surface-50 dark:bg-surface-800 p-2 rounded-lg mb-2">
                        <FileDown className="w-3.5 h-3.5 text-primary-500 flex-shrink-0" />
                        <span className="truncate">{mat.fileName}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-surface-100 dark:border-surface-800 mt-2">
                    {mat.content && targetTopicId && (
                      <Link
                        to={`/learn/${targetTopicId}?material=${mat._id}`}
                        className="btn-primary btn-sm text-xs flex-1 flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5" /> Read Notes
                      </Link>
                    )}
                    {mat.fileUrl && (
                      <a
                        href={mat.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`${mat.content && targetTopicId ? 'btn-secondary' : 'btn-primary flex-1'} btn-sm text-xs flex items-center justify-center gap-1.5`}
                        title={isGfg ? 'Open on GeeksforGeeks' : 'Download / View File'}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {isGfg ? 'GeeksforGeeks' : 'View File'}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Syllabus Topics list */}
      <div className="space-y-3 pt-2">
        <h2 className="section-title text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary-500" /> Syllabus Topics
        </h2>

        <div className="space-y-3">
          {topics.map((topic, i) => (
            <div key={topic._id} className="card-hover p-4 lg:p-5">
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center font-bold text-surface-600 dark:text-surface-300 text-sm flex-shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-surface-900 dark:text-white text-sm lg:text-base">{topic.name}</h3>
                    <span className={`badge ${getDifficultyBg(topic.difficulty)}`}>{topic.difficulty}</span>
                    {topic.isCompleted && (
                      <span className="badge bg-emerald-500/10 text-emerald-500"><CheckCircle className="w-3 h-3" /> Completed</span>
                    )}
                  </div>
                  <p className="text-xs text-surface-500 mt-0.5">{topic.description}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link to={`/learn/${topic._id}`} className="btn-sm btn-primary">
                    <Play className="w-3.5 h-3.5" /> Learn
                  </Link>
                  <Link to={`/practice/${topic._id}`} className="btn-sm btn-secondary hidden sm:flex">
                    <Dumbbell className="w-3.5 h-3.5" /> Practice
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {topics.length === 0 && (
          <div className="text-center py-12 text-surface-400">
            <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-xs">No topics created for this subject yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubjectDetail;
