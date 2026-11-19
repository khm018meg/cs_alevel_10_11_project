import { useState } from "react"
import {
  X,
  FileText,
  BookOpen,
  HelpCircle,
  Layers,
  Sparkles,
  Download,
  Copy,
  Check,
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  Calendar,
  Volume2,
  BookmarkCheck,
  CheckCircle2,
  XCircle,
  Share2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function LessonViewerModal({ lesson, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("summary") // 'summary' | 'cornell' | 'flashcards' | 'quiz' | 'transcript'
  const [copied, setCopied] = useState(false)

  // Flashcards state
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [masteredCards, setMasteredCards] = useState(new Set())

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState({}) // { [qIdx]: selectedOptionIdx }

  // Audio preview simulation state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [audioProgress, setAudioProgress] = useState(25)

  if (!isOpen || !lesson) return null

  const handleCopyNotes = () => {
    let text = `# ${lesson.title}\n\n`
    text += `Subject: ${lesson.subject} | Date: ${lesson.date} | Lecturer: ${lesson.professor}\n\n`
    text += `## Executive Summary\n${lesson.summary.headline}\n\n`
    text += `### Key Takeaways\n${lesson.summary.keyPoints.map(p => `- ${p}`).join("\n")}\n\n`
    text += `### Cornell Notes\n${lesson.cornellNotes.cues.map(c => `**${c.cue}**\n${c.note}`).join("\n\n")}\n\n`
    text += `### Summary\n${lesson.cornellNotes.summary}\n`

    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadMarkdown = () => {
    let text = `# ${lesson.title}\n\n`
    text += `> Subject: ${lesson.subject} | Duration: ${lesson.duration} | Professor: ${lesson.professor}\n\n`
    text += `## AI Executive Summary\n${lesson.summary.headline}\n\n`
    text += `### Key Concepts\n${lesson.summary.keyPoints.map(p => `* ${p}`).join("\n")}\n\n`
    text += `## Cornell Notes\n\n`
    text += `| Cue / Question | Detailed Notes |\n|---|---|\n`
    lesson.cornellNotes.cues.forEach(c => {
      text += `| **${c.cue}** | ${c.note} |\n`
    })
    text += `\n### Synthesis\n${lesson.cornellNotes.summary}\n\n`
    text += `## Flashcards\n\n`
    lesson.flashcards.forEach((fc, i) => {
      text += `**Card ${i + 1}:** ${fc.question}\n*Answer:* ${fc.answer}\n\n`
    })

    const blob = new Blob([text], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${lesson.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}-notes.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  const toggleMastery = (idx) => {
    setMasteredCards(prev => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  const flashcard = lesson.flashcards[currentCardIndex]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-in fade-in-0 duration-200">
      <div className="relative w-full max-w-4xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[92vh]">
        {/* Top Header Bar */}
        <div className="px-6 py-4 border-b border-border bg-muted/30 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="font-semibold text-xs bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {lesson.subject}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {lesson.date}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {lesson.duration}
                </span>
                {lesson.professor && (
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <User className="h-3.5 w-3.5" />
                    {lesson.professor}
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground truncate">
                {lesson.title}
              </h1>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyNotes}
                className="gap-1.5 text-xs h-8"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{copied ? "Copied" : "Copy Notes"}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadMarkdown}
                className="gap-1.5 text-xs h-8"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Export .MD</span>
              </Button>

              <button
                onClick={onClose}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors ml-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mini Audio Bar Player */}
          <div className="flex items-center gap-3 bg-card px-3.5 py-2 rounded-xl border border-border/80 shadow-xs">
            <button
              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              className="h-7 w-7 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shrink-0 transition-transform active:scale-95"
            >
              {isPlayingAudio ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
            </button>
            <div className="flex-1 flex items-center gap-2">
              <span className="text-[11px] font-mono text-muted-foreground">
                {isPlayingAudio ? "12:45" : "00:00"}
              </span>
              <div
                className="flex-1 h-2 bg-muted rounded-full overflow-hidden cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100)
                  setAudioProgress(pct)
                }}
              >
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                {lesson.duration}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-1 text-[11px] text-muted-foreground">
              <Volume2 className="h-3.5 w-3.5" />
              <span>1.0x</span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pt-1 no-scrollbar border-t border-border/50">
            <button
              onClick={() => setActiveTab("summary")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                activeTab === "summary"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Summary & Takeaways</span>
            </button>

            <button
              onClick={() => setActiveTab("cornell")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                activeTab === "cornell"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Cornell Notes</span>
            </button>

            <button
              onClick={() => setActiveTab("flashcards")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                activeTab === "flashcards"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Interactive Flashcards ({lesson.flashcards.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("quiz")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                activeTab === "quiz"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Practice Quiz ({lesson.quiz.length} Qs)</span>
            </button>

            <button
              onClick={() => setActiveTab("transcript")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                activeTab === "transcript"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Full Transcript</span>
            </button>
          </div>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* TAB 1: SUMMARY */}
          {activeTab === "summary" && (
            <div className="space-y-6 max-w-3xl mx-auto">
              {/* Executive summary banner */}
              <div className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-950/30">
                <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider mb-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Executive Summary
                </div>
                <p className="text-base text-foreground font-medium leading-relaxed">
                  {lesson.summary.headline}
                </p>
              </div>

              {/* Key Takeaways */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Core Lecture Takeaways
                </h3>
                <div className="grid gap-2.5">
                  {lesson.summary.keyPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl border border-border bg-card shadow-xs"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 text-xs font-bold mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-foreground leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Terminology */}
              {lesson.summary.coreTerms && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                    Key Definitions & Terminology
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {lesson.summary.coreTerms.map((t, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-border bg-muted/20 space-y-1"
                      >
                        <div className="font-semibold text-sm text-indigo-600 dark:text-indigo-400">
                          {t.term}
                        </div>
                        <div className="text-xs text-muted-foreground leading-relaxed">
                          {t.definition}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: CORNELL NOTES */}
          {activeTab === "cornell" && (
            <div className="max-w-3xl mx-auto space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-foreground">Cornell Note-Taking System</h2>
                  <p className="text-xs text-muted-foreground">
                    Left cues drive active recall; right column holds detailed formulations and evidence.
                  </p>
                </div>
                <Badge variant="outline" className="text-xs">
                  Academic Format
                </Badge>
              </div>

              {/* Two Column Grid */}
              <div className="border border-border rounded-xl overflow-hidden shadow-xs divide-y divide-border">
                {/* Header */}
                <div className="grid grid-cols-12 bg-muted/50 text-xs font-bold uppercase tracking-wider text-muted-foreground divide-x divide-border">
                  <div className="col-span-4 p-3">Cues & Questions</div>
                  <div className="col-span-8 p-3">Lecture Notes & Derivations</div>
                </div>

                {/* Rows */}
                {lesson.cornellNotes.cues.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-12 divide-x divide-border hover:bg-muted/15 transition-colors">
                    <div className="col-span-4 p-3.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.cue}
                    </div>
                    <div className="col-span-8 p-3.5 text-xs text-foreground/90 leading-relaxed">
                      {item.note}
                    </div>
                  </div>
                ))}

                {/* Bottom Synthesis Summary */}
                <div className="p-4 bg-muted/30">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Bottom Synthesis & Review Summary
                  </div>
                  <p className="text-xs text-foreground/90 leading-relaxed">
                    {lesson.cornellNotes.summary}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: FLASHCARDS */}
          {activeTab === "flashcards" && (
            <div className="max-w-xl mx-auto flex flex-col items-center justify-center py-4 space-y-5">
              <div className="w-full flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Card {currentCardIndex + 1} of {lesson.flashcards.length}
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <BookmarkCheck className="h-4 w-4 text-emerald-600" />
                  {masteredCards.size} Mastered
                </span>
              </div>

              {/* 3D Flip Card Container */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full min-h-[220px] rounded-2xl border-2 border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-card to-muted/30 p-8 flex flex-col items-center justify-center text-center cursor-pointer shadow-lg hover:shadow-xl transition-all duration-200 relative select-none"
              >
                <Badge
                  variant="outline"
                  className="absolute top-4 left-4 text-[10px] uppercase font-semibold"
                >
                  {isFlipped ? "Answer" : "Question / Concept"}
                </Badge>

                <div className="text-xs text-muted-foreground absolute top-4 right-4 flex items-center gap-1">
                  <RotateCcw className="h-3 w-3" />
                  <span>Click card to flip</span>
                </div>

                <div className="my-auto px-4">
                  {isFlipped ? (
                    <p className="text-base sm:text-lg font-medium text-foreground leading-relaxed animate-in fade-in-50">
                      {flashcard.answer}
                    </p>
                  ) : (
                    <p className="text-lg sm:text-xl font-bold text-foreground leading-snug animate-in fade-in-50">
                      {flashcard.question}
                    </p>
                  )}
                </div>

                <div className="text-[11px] text-muted-foreground mt-4 opacity-75">
                  {isFlipped ? "💡 Tip: Try to explain the concept in your own words" : "Click anywhere on the card to reveal answer"}
                </div>
              </div>

              {/* Card Controls */}
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentCardIndex === 0}
                  onClick={() => {
                    setCurrentCardIndex(prev => prev - 1)
                    setIsFlipped(false)
                  }}
                  className="gap-1"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </Button>

                <Button
                  variant={masteredCards.has(currentCardIndex) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleMastery(currentCardIndex)}
                  className={`gap-1.5 ${masteredCards.has(currentCardIndex) ? "bg-emerald-600 hover:bg-emerald-700 text-white" : ""}`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{masteredCards.has(currentCardIndex) ? "Mastered" : "Mark Mastered"}</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentCardIndex === lesson.flashcards.length - 1}
                  onClick={() => {
                    setCurrentCardIndex(prev => prev + 1)
                    setIsFlipped(false)
                  }}
                  className="gap-1"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* TAB 4: QUIZ */}
          {activeTab === "quiz" && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h3 className="font-bold text-base text-foreground">Self-Assessment Practice Quiz</h3>
                  <p className="text-xs text-muted-foreground">
                    Test your understanding of the concepts covered in this lecture.
                  </p>
                </div>
                <Badge variant="secondary" className="font-mono text-xs">
                  {lesson.quiz.length} Questions
                </Badge>
              </div>

              <div className="space-y-6">
                {lesson.quiz.map((q, qIdx) => {
                  const userAnswer = selectedAnswers[qIdx]
                  const hasAnswered = userAnswer !== undefined
                  const isCorrect = userAnswer === q.correctIndex

                  return (
                    <div
                      key={qIdx}
                      className="p-5 rounded-xl border border-border bg-card shadow-xs space-y-3.5"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 text-xs font-bold mt-0.5">
                          {qIdx + 1}
                        </span>
                        <h4 className="text-sm font-semibold text-foreground leading-snug">
                          {q.question}
                        </h4>
                      </div>

                      {/* Options */}
                      <div className="space-y-2 pl-7">
                        {q.options.map((opt, optIdx) => {
                          const isThisSelected = userAnswer === optIdx
                          let buttonStyle = "border-border hover:bg-muted/50 text-foreground"

                          if (hasAnswered) {
                            if (optIdx === q.correctIndex) {
                              buttonStyle = "border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 font-medium"
                            } else if (isThisSelected && !isCorrect) {
                              buttonStyle = "border-rose-500 bg-rose-50/60 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200"
                            } else {
                              buttonStyle = "border-border/60 opacity-60 text-muted-foreground"
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => {
                                setSelectedAnswers(prev => ({ ...prev, [qIdx]: optIdx }))
                              }}
                              className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-center justify-between ${buttonStyle}`}
                            >
                              <span>{opt}</span>
                              {hasAnswered && optIdx === q.correctIndex && (
                                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 ml-2" />
                              )}
                              {hasAnswered && isThisSelected && !isCorrect && (
                                <XCircle className="h-4 w-4 text-rose-600 shrink-0 ml-2" />
                              )}
                            </button>
                          )
                        })}
                      </div>

                      {/* Explanation */}
                      {hasAnswered && (
                        <div className="mt-3 ml-7 p-3 rounded-lg bg-muted/40 border border-border text-xs space-y-1">
                          <span className="font-semibold text-foreground flex items-center gap-1">
                            <Sparkles className="h-3 w-3 text-indigo-500" />
                            AI Explanation:
                          </span>
                          <p className="text-muted-foreground leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* TAB 5: TRANSCRIPT */}
          {activeTab === "transcript" && (
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h3 className="font-bold text-base text-foreground">Time-Synchronized Transcript</h3>
                  <p className="text-xs text-muted-foreground">
                    Whisper AI transcription with speaker diarization.
                  </p>
                </div>
                <Badge variant="outline" className="text-xs">
                  {lesson.transcript.length} Segments
                </Badge>
              </div>

              <div className="space-y-3">
                {lesson.transcript.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-border/80 bg-card hover:bg-muted/30 transition-colors flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground shrink-0 mt-0.5">
                      {item.time}
                    </span>
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 block">
                        {item.speaker}
                      </span>
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
