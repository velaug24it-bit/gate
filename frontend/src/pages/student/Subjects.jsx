import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subjectService } from '../../services';
import { BookOpen, ArrowRight, CheckCircle } from 'lucide-react';
import * as Icons from 'lucide-react';

const Subjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await subjectService.getAll();
        setSubjects(res.data.data || []);
      } catch (err) {
        console.error('Error fetching subjects:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubjects();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(12)].map((_, i) => <div key={i} className="skeleton h-52 rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Subjects</h1>
        <p className="text-surface-500 mt-1">Choose a subject to start learning</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {subjects.map((subject) => {
          const IconComponent = Icons[subject.icon] || BookOpen;
          return (
            <Link key={subject._id} to={`/subjects/${subject._id}`} className="card-hover p-6 group">
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${subject.color}15`, color: subject.color }}
                >
                  <IconComponent className="w-6 h-6" />
                </div>
                {subject.progress > 0 && (
                  <span className="flex items-center gap-1 text-xs font-medium text-emerald-500">
                    <CheckCircle className="w-3.5 h-3.5" /> {subject.progress}%
                  </span>
                )}
              </div>

              <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-1.5">
                {subject.name}
              </h3>
              <p className="text-sm text-surface-500 line-clamp-2 mb-4">{subject.description}</p>

              {/* Progress bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs text-surface-500 mb-1">
                  <span>{subject.completedTopics || 0} / {subject.topicsCount || 0} topics</span>
                  <span>{subject.materialsCount || 0} notes · {subject.questionsCount || 0} Qs</span>
                </div>
                <div className="w-full h-1.5 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${subject.progress || 0}%`, backgroundColor: subject.color }}
                  ></div>
                </div>
              </div>

              {subject.faculty && (
                <div className="text-[11px] text-surface-500 mb-3 flex items-center gap-1.5 bg-surface-50 dark:bg-surface-800/60 px-2.5 py-1 rounded-lg">
                  <span className="text-primary-500 font-bold">👨‍🏫 Faculty:</span>
                  <span className="font-semibold text-surface-800 dark:text-surface-200 truncate">
                    {subject.faculty.name || subject.faculty}
                  </span>
                </div>
              )}

              <div className="flex items-center text-sm font-medium group-hover:text-primary-600 transition-colors" style={{ color: subject.color }}>
                Explore Subject <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Subjects;
