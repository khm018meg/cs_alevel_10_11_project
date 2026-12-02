import { Link, Outlet } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Sparkles, Mic, BookOpen, Layers, HelpCircle } from "lucide-react"

export default function PublicLayout() {
  const handleOpenRecorder = () => {
    window.dispatchEvent(new CustomEvent("open-recorder"))
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col antialiased selection:bg-primary/10 selection:text-primary">
      {/* Public Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 font-bold tracking-tight text-lg hover:opacity-90 transition-opacity"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-sky-500 flex items-center justify-center text-white shadow-sm shadow-indigo-500/20">
              <Mic className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="leading-tight flex items-center gap-1.5 font-extrabold text-foreground tracking-tight text-lg">
                Lesson<span className="text-indigo-600 dark:text-indigo-400">Link</span>
                <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  Beta
                </span>
              </span>
              <span className="text-[11px] text-muted-foreground font-normal leading-none hidden sm:inline">
                Record • Summarize • Master Any Lesson
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#lessons" className="hover:text-foreground transition-colors flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" />
              <span>Recorded Lessons</span>
            </a>
            <a href="#note-types" className="hover:text-foreground transition-colors flex items-center gap-1.5">
              <Layers className="h-4 w-4" />
              <span>Note Types</span>
            </a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors flex items-center gap-1.5">
              <HelpCircle className="h-4 w-4" />
              <span>How It Works</span>
            </a>
          </nav>

          <Button asChild variant="ghost" size="sm">
            <Link to="/login">Log in</Link>
          </Button>
          {/* Header Action Buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              onClick={handleOpenRecorder}
              variant="default"
              size="sm"
              className="gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white shadow-sm shadow-rose-500/25 transition-all active:scale-[0.98]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <Mic className="h-3.5 w-3.5" />
              <span className="font-semibold">Record Lesson</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area - Full width */}
      <main className="flex-1 w-full">
        <Outlet />
      </main>

      {/* Public Footer */}
      <footer className="w-full border-t border-border/60 bg-muted/20 py-10 text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-border/40">
            <div className="space-y-3 md:col-span-1">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <div className="h-7 w-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                  <Mic className="h-4 w-4" />
                </div>
                <span>LessonLink</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Transform any lecture, meeting, or audio recording into structured Cornell notes, flashcards, executive summaries, and practice quizzes in seconds.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">AI Note Types</h4>
              <ul className="space-y-2 text-xs">
                <li><span className="hover:text-foreground cursor-pointer">Cornell Method Notes</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Executive Summaries</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Active Recall Flashcards</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Exam Practice Quizzes</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Key Concepts & Formulas</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">Recording Capabilities</h4>
              <ul className="space-y-2 text-xs">
                <li><span className="hover:text-foreground cursor-pointer">Live Classroom Microphone</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Online Meeting & Screen Audio</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Audio File Upload (MP3, WAV, M4A)</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Whisper Multi-language Transcription</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">Platform</h4>
              <ul className="space-y-2 text-xs">
                <li><span className="hover:text-foreground cursor-pointer">Export to Notion & Markdown</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Download PDF Cheatsheets</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Offline Audio Storage</span></li>
                <li><span className="hover:text-foreground cursor-pointer">Privacy & Local Storage</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© {new Date().getFullYear()} LessonLink. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-medium">
                <Sparkles className="h-3 w-3" /> Powered by Advanced AI
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
