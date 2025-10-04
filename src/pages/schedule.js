import Link from 'next/link';
import { Geist } from 'next/font/google';
import { useState, useEffect } from 'react';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

// --- You can customize your entire semester schedule here ---
const scheduleData = [
  {
    week: 1,
    date: 'August 26 - 30, 2025',
    topic: 'Introduction to Modern Physics',
    description: 'Course overview, syllabus review, and the breakdown of classical physics. We will cover the historical context that led to the quantum revolution.',
    assignments: [
      { title: 'Reading: Chapter 1', type: 'reading' },
      { title: 'Syllabus Quiz', type: 'quiz' },
    ],
  },
  {
    week: 2,
    date: 'September 2 - 6, 2025',
    topic: 'Special Relativity',
    description: 'Exploring Einstein\'s postulates, time dilation, length contraction, and the Lorentz transformations. We will also touch on relativistic momentum and energy.',
    assignments: [
      { title: 'Reading: Chapter 2', type: 'reading' },
      { title: 'Problem Set 1', type: 'assignment' },
    ],
  },
  {
    week: 3,
    date: 'September 9 - 13, 2025',
    topic: 'Particles and Waves',
    description: 'Investigating the dual nature of light and matter, including the photoelectric effect, Compton scattering, and de Broglie waves.',
    assignments: [
        { title: 'Reading: Chapter 3', type: 'reading' },
    ],
  },
  {
    week: 4,
    date: 'September 16 - 20, 2025',
    topic: 'Introduction to Quantum Mechanics',
    description: 'The Schrödinger equation, wave functions, and the uncertainty principle. This week lays the foundation for understanding the quantum world.',
    assignments: [
      { title: 'Problem Set 2', type: 'assignment' },
      { title: 'Lab 1 Due', type: 'lab' },
    ],
  },
  {
    week: 'Midterm',
    date: 'October 14, 2025',
    topic: 'Midterm Examination',
    description: 'The exam will cover all topics from Weeks 1-6. A study guide will be provided one week in advance.',
    assignments: [],
  },
  // Add more weeks as needed...
];

// --- Icon Components (self-contained SVGs) ---
const Icon = ({ children, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>{children}</svg>
);
const MoonIcon = (props) => <Icon {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></Icon>;
const SunIcon = (props) => <Icon {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></Icon>;

export default function SchedulePage() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme) setTheme(savedTheme);
    else if (systemPrefersDark) setTheme('dark');
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
  
  // Helper to get a color based on assignment type
  const getBadgeColor = (type) => {
    switch (type) {
      case 'reading': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'assignment': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'quiz': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'lab': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };


  return (
    <div className={`${geistSans.variable} font-sans min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300`}>
      {/* --- Header --- */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link href="/" className="font-bold text-xl">Modern Physics</Link>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link>
            <Link href="/schedule" className="font-semibold text-blue-600 dark:text-blue-400">Schedule</Link>
            <Link href="#" className="font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Assignments</Link>
            <Link href="#" className="font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Resources</Link>
          </nav>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="Toggle Dark Mode">
            {theme === 'light' ? <MoonIcon className="text-slate-600" /> : <SunIcon className="text-slate-300" />}
          </button>
        </div>
      </header>

      <main className="flex-grow">
        {/* --- Page Header --- */}
        <section className="bg-slate-100 dark:bg-slate-800/50 text-center py-16 sm:py-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Class Schedule & Syllabus</h1>
                <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">A week-by-week overview of topics, readings, and major deadlines for the semester.</p>
            </div>
        </section>
        
        {/* --- Timeline Section --- */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-4">
            {scheduleData.map((item) => (
              <div key={item.week} className="relative mb-12 pl-12">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-1 w-4 h-4 bg-blue-600 rounded-full border-4 border-slate-50 dark:border-slate-900"></div>
                
                {/* Content */}
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{item.date}</p>
                  <h3 className="text-2xl font-bold mt-1">{`Week ${item.week}: ${item.topic}`}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">{item.description}</p>

                  {item.assignments.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.assignments.map(assign => (
                        <span key={assign.title} className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBadgeColor(assign.type)}`}>
                          {assign.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-slate-100 dark:bg-slate-800/50 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            &copy; 2025 [Instructor's Name] | Modern Physics
          </p>
        </div>
      </footer>
    </div>
  );
}