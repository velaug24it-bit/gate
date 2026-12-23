import { useState, useEffect } from 'react';
import { studyPlanService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import { Calendar, Target, Clock, CheckCircle2, Circle, Sparkles, BookOpen, Plus } from 'lucide-react';

const StudyPlan = () => {
  const { toast } = useNotification();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    targetDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hoursPerDay: 4,
    currentLevel: 'intermediate'
  });

  const fetchPlan = async () => {
    try {
      const res = await studyPlanService.getMyPlan();
      setPlan(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, []);

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    try {
      const res = await studyPlanService.createPlan(formData);
      setPlan(res.data.data);
      setShowCreateModal(false);
      toast.success('Study plan generated successfully!');
    } catch (err) {
      toast.error('Failed to create study plan');
    }
  };

  const handleToggleDay = async (weekIndex, dayIndex) => {
    if (!plan) return;
    try {
      const res = await studyPlanService.completeDay(plan._id, { weekIndex, dayIndex });
      setPlan(res.data.data);
      toast.success('Topic marked as completed in your schedule!');
    } catch (err) {
      toast.error('Failed to update progress');
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="skeleton h-32 rounded-2xl mb-6"></div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-48 rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Smart Study Plan</h1>
          <p className="text-surface-500 mt-1">Personalized week-by-week roadmap tailored for GATE CSE</p>
        </div>
        <button onClick={() => setShowCreateModal(true)} className="btn-primary btn-md">
          <Plus className="w-4 h-4" /> {plan ? 'Regenerate Plan' : 'Generate New Plan'}
        </button>
      </div>

      {!plan ? (
        <div className="card p-12 text-center max-w-xl mx-auto">
          <div className="w-16 h-16 bg-primary-500/10 text-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-surface-900 dark:text-white mb-2">No Active Study Plan</h2>
          <p className="text-surface-500 mb-6 text-sm">
            Generate an AI-structured study plan based on your available study hours, target exam date, and preparation level.
          </p>
          <button onClick={() => setShowCreateModal(true)} className="btn-primary btn-lg">
            Create My Personalized Plan
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Progress Banner */}
          <div className="card p-6 bg-gradient-to-r from-primary-600 to-indigo-700 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="badge bg-white/20 text-white text-xs mb-2">GATE Preparation Pace</span>
                <h2 className="text-2xl font-bold">Overall Plan Completion</h2>
                <p className="text-sm text-white/80 mt-1">
                  Target Date: {new Date(plan.targetDate).toLocaleDateString()} · {plan.hoursPerDay} hrs/day
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-extrabold">{plan.progress}%</div>
                <p className="text-xs text-white/80 mt-1">Completed</p>
              </div>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${plan.progress}%` }}></div>
            </div>
          </div>

          {/* Weeks Schedule */}
          <div className="space-y-6">
            {plan.plan?.map((week, wIdx) => (
              <div key={wIdx} className="card p-6">
                <div className="flex items-center justify-between mb-4 border-b border-surface-100 dark:border-surface-800 pb-3">
                  <h3 className="font-bold text-lg text-surface-900 dark:text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary-500" />
                    Week {week.week}
                  </h3>
                  <span className="text-xs text-surface-500 font-medium">
                    {week.days.filter(d => d.isCompleted).length}/{week.days.length} Days done
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {week.days.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      className={`p-4 rounded-xl border transition-all ${
                        day.isCompleted
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40'
                          : 'bg-surface-50 dark:bg-surface-800/40 border-surface-200 dark:border-surface-700/60 hover:border-primary-400'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="font-bold text-xs uppercase tracking-wider text-surface-500">{day.day}</span>
                        <button
                          onClick={() => handleToggleDay(wIdx, dIdx)}
                          className={`p-1 rounded-lg transition-colors ${
                            day.isCompleted ? 'text-emerald-500 hover:text-emerald-600' : 'text-surface-400 hover:text-primary-500'
                          }`}
                        >
                          {day.isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                        </button>
                      </div>

                      <h4 className="font-semibold text-sm text-surface-900 dark:text-white line-clamp-1">{day.topicName}</h4>
                      <p className="text-xs text-surface-500 mt-0.5 line-clamp-1">{day.subjectName}</p>

                      <div className="flex items-center gap-2 mt-3 text-xs text-surface-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{day.hours} Hours target</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card p-6 max-w-md w-full animate-scale-in">
            <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2">Generate Study Plan</h3>
            <p className="text-sm text-surface-500 mb-4">Set your study preferences to customize the schedule.</p>

            <form onSubmit={handleCreatePlan} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Target Exam Date</label>
                <input
                  type="date"
                  value={formData.targetDate}
                  onChange={e => setFormData({ ...formData, targetDate: e.target.value })}
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Daily Study Hours</label>
                <select
                  value={formData.hoursPerDay}
                  onChange={e => setFormData({ ...formData, hoursPerDay: parseInt(e.target.value) })}
                  className="input"
                >
                  <option value="2">2 Hours / Day</option>
                  <option value="4">4 Hours / Day</option>
                  <option value="6">6 Hours / Day</option>
                  <option value="8">8 Hours / Day</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Current Preparation Level</label>
                <select
                  value={formData.currentLevel}
                  onChange={e => setFormData({ ...formData, currentLevel: e.target.value })}
                  className="input"
                >
                  <option value="beginner">Beginner (Foundations)</option>
                  <option value="intermediate">Intermediate (Standard)</option>
                  <option value="advanced">Advanced (Fast-paced)</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn-secondary btn-md flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn-primary btn-md flex-1">
                  Generate Roadmap
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyPlan;
