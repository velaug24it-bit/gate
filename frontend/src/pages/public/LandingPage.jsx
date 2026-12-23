import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import {
  GraduationCap, BookOpen, Target, BarChart3, Bot, Trophy,
  ArrowRight, CheckCircle, Star, Zap, Users, FileQuestion,
  ChevronRight, Sun, Moon, ClipboardList, Brain
} from 'lucide-react';

const features = [
  { icon: BookOpen, title: 'Structured Learning', desc: 'Subject-wise, topic-wise organized content with concept notes and formulas.', color: 'from-blue-500 to-blue-600' },
  { icon: Target, title: 'Topic-wise Practice', desc: 'Practice questions filtered by subject, topic, and difficulty level.', color: 'from-emerald-500 to-emerald-600' },
  { icon: ClipboardList, title: 'Real Exam Simulation', desc: 'CBT-style mock tests that replicate the actual GATE exam experience.', color: 'from-purple-500 to-purple-600' },
  { icon: BarChart3, title: 'Performance Analytics', desc: 'Detailed analysis of your strengths, weaknesses, and improvement areas.', color: 'from-amber-500 to-amber-600' },
  { icon: Bot, title: 'AI Study Assistant', desc: 'Get instant explanations, practice questions, and personalized guidance.', color: 'from-pink-500 to-pink-600' },
  { icon: Trophy, title: 'College Leaderboards', desc: 'Compete with peers, earn badges, and track your rank.', color: 'from-orange-500 to-orange-600' },
];

const subjects = [
  'Engineering Mathematics', 'Discrete Mathematics', 'Programming & Data Structures',
  'Algorithms', 'Computer Organization', 'Operating Systems',
  'DBMS', 'Computer Networks', 'Theory of Computation',
  'Compiler Design', 'Digital Logic', 'General Aptitude',
];

const steps = [
  { icon: BookOpen, label: 'Learn', desc: 'Study concepts topic by topic' },
  { icon: Target, label: 'Practice', desc: 'Solve questions with explanations' },
  { icon: ClipboardList, label: 'Test', desc: 'Take mock exams under real conditions' },
  { icon: BarChart3, label: 'Analyze', desc: 'Review detailed performance reports' },
  { icon: Zap, label: 'Improve', desc: 'Focus on weak areas and retry' },
];

const stats = [
  { value: '12', label: 'GATE Subjects', icon: BookOpen },
  { value: '70+', label: 'Syllabus Topics & Notes', icon: FileQuestion },
  { value: '14+', label: 'Subject & Mock Tests', icon: ClipboardList },
  { value: '24/7', label: 'AI Study Mentor', icon: Users },
];

const LandingPage = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-white dark:bg-surface-950">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 h-16 bg-white/80 dark:bg-surface-900/80 backdrop-blur-xl border-b border-surface-200 dark:border-surface-800 z-50">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">GATEPrep</span>
          </Link>
          <div className="flex items-center gap-3">
            <button type="button" onClick={toggleTheme} aria-label="Toggle Dark / Light Theme" title="Toggle Dark / Light Theme" className="p-2 rounded-xl text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer">
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link to="/login" className="btn-ghost btn-sm hidden sm:flex">Log In</Link>
            <Link to="/register" className="btn-primary btn-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            India's Premier GATE CSE Platform
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-surface-900 dark:text-white leading-tight mb-6">
            Prepare Smarter.{' '}
            <span className="bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Perform Better.
            </span>{' '}
            Crack GATE.
          </h1>
          <p className="text-lg sm:text-xl text-surface-600 dark:text-surface-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A complete learning and examination platform for GATE CSE preparation.
            Structured content, realistic mock tests, and AI-powered analytics — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary btn-xl w-full sm:w-auto group">
              Start Preparing
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#subjects" className="btn-outline btn-xl w-full sm:w-auto">
              Explore Courses
            </a>
          </div>
          <p className="mt-6 text-sm text-surface-400 flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            Free to start · No credit card required
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-surface-50 dark:bg-surface-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
              Everything You Need to Crack GATE
            </h2>
            <p className="text-lg text-surface-500 max-w-2xl mx-auto">
              A comprehensive platform designed specifically for GATE CSE aspirants.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="card-hover p-6 group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-surface-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section id="subjects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
              Complete GATE CSE Syllabus
            </h2>
            <p className="text-lg text-surface-500">All 12 subjects covered with structured topic-wise content.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.map((s, i) => (
              <div key={i} className="card-hover p-4 text-center group cursor-pointer">
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                  <Brain className="w-5 h-5 text-primary-500" />
                </div>
                <p className="text-sm font-medium text-surface-700 dark:text-surface-300">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-surface-50 dark:bg-surface-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-surface-500">A proven methodology for GATE preparation.</p>
          </div>
          <div className="flex flex-col md:flex-row items-start justify-between gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="flex-1 text-center relative">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-xl shadow-primary-500/20">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-1">{step.label}</h3>
                  <p className="text-sm text-surface-500">{step.desc}</p>
                  {i < steps.length - 1 && (
                    <ChevronRight className="hidden md:block absolute top-8 -right-3 w-6 h-6 text-surface-300 dark:text-surface-600" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="card p-6 text-center">
                  <Icon className="w-8 h-8 text-primary-500 mx-auto mb-3" />
                  <p className="text-3xl font-extrabold text-surface-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-surface-500 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl bg-gradient-to-r from-primary-600 to-purple-600 p-10 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50"></div>
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Start Your GATE Preparation Today
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                Join thousands of students who are already preparing smarter with GATEPrep.
              </p>
              <Link to="/register" className="btn btn-xl bg-white text-primary-700 hover:bg-surface-100 shadow-xl font-bold group">
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-200 dark:border-surface-800 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold gradient-text">GATEPrep</span>
          </div>
          <p className="text-sm text-surface-500">
            Learn. Practice. Test. Improve. Crack GATE.
          </p>
          <p className="text-sm text-surface-400">
            © {new Date().getFullYear()} GATEPrep. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
