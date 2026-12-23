import { useState, useEffect } from 'react';
import { subjectService, analyticsService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import {
  Users, BookOpen, CheckCircle, Clock, BarChart3, Award,
  Search, ArrowRight, Eye, ChevronDown, Sparkles, Filter
} from 'lucide-react';
import { formatDate, getInitials, getScoreColor } from '../../utils/helpers';

const FacultyStudentTracker = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [trackerData, setTrackerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Fetch subjects
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await subjectService.getAll();
        const allSubs = res.data.data || [];
        setSubjects(allSubs);
        if (allSubs.length > 0) {
          // If faculty has assigned subjects, default to first assigned, else first
          const mySub = allSubs.find(s => s.faculty?._id === user?.id || s.faculty === user?.id);
          setSelectedSubject(mySub ? mySub._id : allSubs[0]._id);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchSubjects();
  }, [user]);

  // Fetch student progress for selected subject
  useEffect(() => {
    if (!selectedSubject) return;
    const fetchTracker = async () => {
      setLoading(true);
      try {
        const res = await analyticsService.getFacultySubjectStudents(selectedSubject);
        setTrackerData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTracker();
  }, [selectedSubject]);

  const studentsList = trackerData?.data || [];
  const filteredStudents = studentsList.filter(s =>
    s.student.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.student.email?.toLowerCase().includes(search.toLowerCase()) ||
    s.student.college?.toLowerCase().includes(search.toLowerCase())
  );

  // Calculations for subject overview stats
  const totalStudents = studentsList.length;
  const avgSyllabusProgress = totalStudents > 0
    ? Math.round(studentsList.reduce((sum, s) => sum + s.progress.percentage, 0) / totalStudents)
    : 0;
  const totalAttempts = studentsList.reduce((sum, s) => sum + s.testPerformance.testsAttempted, 0);
  const avgSubjectScore = studentsList.filter(s => s.testPerformance.testsAttempted > 0).length > 0
    ? Math.round(
        studentsList.filter(s => s.testPerformance.testsAttempted > 0)
          .reduce((sum, s) => sum + s.testPerformance.avgScore, 0) /
        studentsList.filter(s => s.testPerformance.testsAttempted > 0).length
      )
    : 0;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
            <Users className="w-7 h-7 text-primary-600" /> Student Subject Activity & Progress Tracker
          </h1>
          <p className="text-surface-500 mt-1">
            Monitor topic completion, test attempts, and individual results for your GATE CSE course
          </p>
        </div>

        {/* Subject Selector */}
        <div className="flex items-center gap-2 bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 p-1.5 rounded-2xl shadow-sm">
          <BookOpen className="w-4 h-4 text-primary-500 ml-2" />
          <select
            value={selectedSubject}
            onChange={e => setSelectedSubject(e.target.value)}
            className="bg-transparent text-sm font-semibold text-surface-800 dark:text-surface-200 outline-none pr-4 cursor-pointer"
          >
            {subjects.map(s => (
              <option key={s._id} value={s._id}>
                {s.name} {s.faculty?.name ? `(${s.faculty.name})` : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Cards for Selected Subject */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-surface-500 font-semibold uppercase">Total Students</span>
            <Users className="w-5 h-5 text-primary-500" />
          </div>
          <p className="text-3xl font-extrabold text-surface-900 dark:text-white mt-2">{totalStudents}</p>
          <p className="text-xs text-surface-400 mt-1">Enrolled Aspirants</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-surface-500 font-semibold uppercase">Avg Syllabus Progress</span>
            <CheckCircle className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-2">{avgSyllabusProgress}%</p>
          <p className="text-xs text-surface-400 mt-1">Topic Completion Rate</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-surface-500 font-semibold uppercase">Subject Tests Taken</span>
            <BarChart3 className="w-5 h-5 text-indigo-500" />
          </div>
          <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-2">{totalAttempts}</p>
          <p className="text-xs text-surface-400 mt-1">Total Submissions</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-surface-500 font-semibold uppercase">Avg Test Score</span>
            <Award className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-3xl font-extrabold text-amber-500 mt-2">{avgSubjectScore}%</p>
          <p className="text-xs text-surface-400 mt-1">Subject Performance</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="card p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Search students by name, email, or college..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input pl-9 text-sm"
          />
        </div>
        <div className="text-xs text-surface-500">
          Showing {filteredStudents.length} of {totalStudents} students
        </div>
      </div>

      {/* Students Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl"></div>)}
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="p-12 text-center text-surface-400">
            <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No student records found for this subject filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-50 dark:bg-surface-800/50 text-surface-500 text-xs uppercase tracking-wider border-b border-surface-100 dark:border-surface-800">
                <tr>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">College</th>
                  <th className="px-6 py-4 text-center">Subject Syllabus Progress</th>
                  <th className="px-6 py-4 text-center">Tests Taken</th>
                  <th className="px-6 py-4 text-center">Avg Score</th>
                  <th className="px-6 py-4 text-center">Accuracy</th>
                  <th className="px-6 py-4 text-right">Student Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {filteredStudents.map((item) => {
                  const s = item.student;
                  const prog = item.progress;
                  const perf = item.testPerformance;

                  return (
                    <tr key={s.id} className="hover:bg-surface-50/60 dark:hover:bg-surface-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xs flex-shrink-0">
                            {getInitials(s.name)}
                          </div>
                          <div>
                            <p className="font-semibold text-surface-900 dark:text-white">{s.name}</p>
                            <p className="text-xs text-surface-400">{s.email}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-surface-600 dark:text-surface-400 text-xs">
                        {s.college} ({s.department} · Year {s.year})
                      </td>

                      <td className="px-6 py-4">
                        <div className="max-w-xs mx-auto">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-semibold text-surface-700 dark:text-surface-300">
                              {prog.completedTopics} / {prog.totalTopics} Topics
                            </span>
                            <span className="font-bold text-primary-600 dark:text-primary-400">{prog.percentage}%</span>
                          </div>
                          <div className="w-full h-2 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500 bg-primary-600"
                              style={{ width: `${prog.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-center font-semibold text-surface-800 dark:text-surface-200">
                        {perf.testsAttempted}
                      </td>

                      <td className="px-6 py-4 text-center">
                        <span className={`font-bold ${getScoreColor(perf.avgScore)}`}>
                          {perf.testsAttempted > 0 ? `${perf.avgScore}%` : '—'}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <span className="badge bg-emerald-500/10 text-emerald-500 font-bold">
                          {perf.testsAttempted > 0 ? `${perf.avgAccuracy}%` : '—'}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setSelectedStudent(item)}
                          className="btn-secondary btn-sm text-xs inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" /> View Activity
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Student Activity Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-scale-in space-y-5">
            <div className="flex items-start justify-between border-b border-surface-100 dark:border-surface-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-indigo-600 text-white font-bold flex items-center justify-center text-base">
                  {getInitials(selectedStudent.student.name)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-surface-900 dark:text-white">
                    {selectedStudent.student.name}
                  </h3>
                  <p className="text-xs text-surface-400">
                    {selectedStudent.student.email} · {selectedStudent.student.college}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="p-1.5 rounded-lg text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800"
              >
                ✕
              </button>
            </div>

            {/* Syllabus summary */}
            <div className="p-4 rounded-xl bg-primary-50/50 dark:bg-primary-950/20 border border-primary-200 dark:border-primary-800/40">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase text-primary-700 dark:text-primary-300">
                  {trackerData?.subject?.name} Syllabus Progress
                </span>
                <span className="font-extrabold text-sm text-primary-600">
                  {selectedStudent.progress.percentage}% Complete
                </span>
              </div>
              <div className="w-full h-2 bg-primary-200 dark:bg-primary-800/40 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-600 rounded-full"
                  style={{ width: `${selectedStudent.progress.percentage}%` }}
                ></div>
              </div>
              <p className="text-xs text-surface-500 mt-2">
                Completed {selectedStudent.progress.completedTopics} of {selectedStudent.progress.totalTopics} topics in this course.
              </p>
            </div>

            {/* Test Results in this Subject */}
            <div>
              <h4 className="font-bold text-sm text-surface-900 dark:text-white mb-3 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary-500" /> Subject Test Submissions
              </h4>
              {selectedStudent.testPerformance.results?.length === 0 ? (
                <p className="text-xs text-surface-400 py-4 text-center border border-dashed rounded-xl">
                  This student has not submitted any tests for this subject yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {selectedStudent.testPerformance.results.map((r) => (
                    <div
                      key={r.id}
                      className="p-3.5 rounded-xl border border-surface-200 dark:border-surface-800 flex items-center justify-between"
                    >
                      <div>
                        <p className="text-xs font-semibold text-surface-900 dark:text-white">{r.testTitle}</p>
                        <p className="text-[10px] text-surface-400 mt-0.5">{formatDate(r.submittedAt)}</p>
                      </div>
                      <div className="flex items-center gap-3 text-right">
                        <div>
                          <p className="text-xs font-bold text-surface-900 dark:text-white">
                            Score: {r.score}/{r.totalMarks} ({r.percentage}%)
                          </p>
                          <p className="text-[10px] text-emerald-500 font-semibold">{r.accuracy}% Accuracy</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-surface-100 dark:border-surface-800 flex justify-end">
              <button onClick={() => setSelectedStudent(null)} className="btn-secondary btn-sm">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyStudentTracker;
