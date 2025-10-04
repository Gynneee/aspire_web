import Image from "next/image";
import Link from 'next/link';
import { Geist } from "next/font/google";
import { useState, useEffect } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// --- Icon Components are unchanged ---
const Icon = ({ children, ...props }) => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>{children}</svg> );
const MoonIcon = (props) => <Icon {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></Icon>;
const SunIcon = (props) => <Icon {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></Icon>;
const CheckSquareIcon = (props) => <Icon {...props}><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></Icon>;
const BookOpenIcon = (props) => <Icon {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></Icon>;
const CalendarIcon = (props) => <Icon {...props}><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></Icon>;


export default function Home() {
  // --- Simplified React Hook for Theme Management ---
  const [theme, setTheme] = useState(null); // Start with null to avoid hydration mismatch

  // This effect now ONLY runs on the client to get the initial theme for the icon
  useEffect(() => {
    // Reading the class from <html> which was set by the script
    const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    setTheme(currentTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme); // Save preference
    // The script already set the class, now we just toggle it on clicks
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <div className={`${geistSans.variable} font-sans min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300`}>
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link href="/" className="font-bold text-xl">Aspire</Link>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="font-semibold text-blue-600 dark:text-blue-400">Home</Link>
            <Link href="/schedule" className="font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Schedule</Link>
            <Link href="#" className="font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Assignments</Link>
            <Link href="#" className="font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Resources</Link>
          </nav>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="Toggle Dark Mode">
            {/* We add a check for theme to prevent showing the wrong icon during initial load */}
            {theme === 'dark' ? <SunIcon className="text-slate-300"/> : <MoonIcon className="text-slate-600"/>}
          </button>
        </div>
      </header>

      {/* The rest of your main content and footer remains the same... */}
      <main className="flex-grow">
         {/* --- Hero Section --- */}
        <section className="bg-slate-100 dark:bg-slate-800/50 text-center py-20 sm:py-24">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Welcome to the Digital Hub</h1>
                <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Your central place for assignments, resources, and announcements for the 2025 semester.</p>
            </div>
        </section>
        {/* --- Main Content --- */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/assignments" className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all text-center">
              <CheckSquareIcon className="w-12 h-12 mx-auto text-blue-600 dark:text-blue-400"/>
              <h3 className="mt-4 text-xl font-bold">View Assignments</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Check deadlines, submit your work, and view grades.</p>
            </Link>
            <Link href="/resources" className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all text-center">
              <BookOpenIcon className="w-12 h-12 mx-auto text-blue-600 dark:text-blue-400"/>
              <h3 className="mt-4 text-xl font-bold">Class Resources</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Find lecture slides, required reading, and helpful links.</p>
            </Link>
            <Link href="/schedule" className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all text-center">
              <CalendarIcon className="w-12 h-12 mx-auto text-blue-600 dark:text-blue-400"/>
              <h3 className="mt-4 text-xl font-bold">Full Schedule</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">See the complete syllabus and topic timeline for the class.</p>
            </Link>
          </div>
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-4">Recent Announcements</h2>
              <div className="space-y-4">
                <div className="bg-white dark:bg-slate-800 p-5 rounded-lg border-l-4 border-blue-600 dark:border-blue-400">
                  <p className="font-medium"><strong>Reminder:</strong> Mid-term exam is next Friday.</p>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Posted: Aug 22, 2025</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-lg border-l-4 border-blue-600 dark:border-blue-400">
                  <p className="font-medium">Lab Session 3 location has been moved to Room 404.</p>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Posted: Aug 20, 2025</div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Upcoming Deadlines</h2>
              <div className="space-y-4">
                <div className="bg-white dark:bg-slate-800 p-5 rounded-lg border-l-4 border-blue-600 dark:border-blue-400">
                  <p className="font-medium"><strong>Problem Set 4</strong> - Quantum Mechanics</p>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Due: Aug 29, 2025</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-lg border-l-4 border-blue-600 dark:border-blue-400">
                  <p className="font-medium"><strong>Reading Response 3</strong> - Special Relativity</p>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Due: Sep 05, 2025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-slate-100 dark:bg-slate-800/50 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            &copy; 2025 [PPTI 23] | Aspire Digital Hub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}