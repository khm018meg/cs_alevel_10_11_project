import { useState, useEffect, useRef } from "react"
import {
  Mic,
  Square,
  Pause,
  Play,
  Upload,
  Radio,
  Sparkles,
  CheckCircle2,
  BookOpen,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const NOTE_TYPES = [
  { id: "all", label: "Complete Study Pack (All Formats)", desc: "Cornell Notes + Flashcards + Quiz + Summary" },
  { id: "cornell", label: "Cornell Method Notes", desc: "Two-column cues & notes with bottom synthesis" },
  { id: "summary", label: "Executive Bullet Summary", desc: "Fast high-level takeaways and core concepts" },
  { id: "flashcards", label: "Interactive Flashcard Deck", desc: "Active recall study cards for exam preparation" },
  { id: "quiz", label: "Practice Quiz & Self-Test", desc: "Multiple choice exam questions with explanations" }
]

const SUBJECTS = [
  "Computer Science",
  "Economics & Finance",
  "Cellular & Molecular Biology",
  "Physics & Astronomy",
  "Mathematics & Calculus",
  "World & Modern History",
  "Psychology & Cognitive Science",
  "Chemistry & Organic Synthesis",
  "General Lecture"
]

export default function RecordLessonModal({ isOpen, onClose, onLessonCreated }) {
  const [step, setStep] = useState("setup") // 'setup' | 'recording' | 'processing' | 'done'
  const [title, setTitle] = useState("")
  const [subject, setSubject] = useState("Computer Science")
  const [professor, setProfessor] = useState("")
  const [selectedNoteType, setSelectedNoteType] = useState("all")
  const [audioSource, setAudioSource] = useState("mic") // 'mic' | 'upload' | 'screen'

  // Recording states
  const [isPaused, setIsPaused] = useState(false)
  const [secondsElapsed, setSecondsElapsed] = useState(0)
  const [simulatedTranscript, setSimulatedTranscript] = useState([])
  const [processingProgress, setProcessingProgress] = useState(0)
  const [createdLesson, setCreatedLesson] = useState(null)
  const [waveformBars, setWaveformBars] = useState(Array.from({ length: 28 }, () => 15))

  const timerRef = useRef(null)
  const mediaStreamRef = useRef(null)
  const audioContextRef = useRef(null)
  const animationFrameRef = useRef(null)

  const cleanupAudio = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current)
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop())
      mediaStreamRef.current = null
    }
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      try {
        audioContextRef.current.close()
      } catch {
        // ignore
      }
      audioContextRef.current = null
    }
  }

  const handleModalClose = () => {
    cleanupAudio()
    setStep("setup")
    setSecondsElapsed(0)
    setIsPaused(false)
    setProcessingProgress(0)
    setCreatedLesson(null)
    onClose()
  }

  useEffect(() => {
    return () => {
      cleanupAudio()
    }
  }, [])

  // Handle waveform animation during recording
  useEffect(() => {
    if (step === "recording" && !isPaused) {
      const interval = setInterval(() => {
        setWaveformBars(() =>
          Array.from({ length: 28 }, () => Math.floor(Math.random() * 50) + 15)
        )
      }, 120)
      return () => clearInterval(interval)
    }
  }, [step, isPaused])

  // Recording timer
  useEffect(() => {
    if (step === "recording" && !isPaused) {
      timerRef.current = setInterval(() => {
        setSecondsElapsed(prev => {
          const next = prev + 1
          // simulate live transcript stream
          if (next === 3) {
            setSimulatedTranscript(t => [...t, "Speaker: Welcome everyone, let's begin today's lecture."])
          } else if (next === 7) {
            setSimulatedTranscript(t => [...t, "Speaker: We are examining the core principles and mathematical foundations..."])
          } else if (next === 13) {
            setSimulatedTranscript(t => [...t, "Speaker: Notice how changes in parameters propagate through the system."])
          } else if (next === 19) {
            setSimulatedTranscript(t => [...t, "Speaker: Let's formulate the governing equations step-by-step."])
          }
          return next
        })
      }, 1000)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [step, isPaused])

  const startRecording = async () => {
    const finalTitle = title.trim() || `Lecture Recording - ${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
    setTitle(finalTitle)
    setSecondsElapsed(0)
    setIsPaused(false)
    setSimulatedTranscript(["[Audio stream initialized. AI Whisper active...]"])
    setStep("recording")

    // Try to get real microphone if available
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && audioSource === "mic") {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        mediaStreamRef.current = stream
      }
    } catch (err) {
      console.log("Mic access not granted or unavailable, falling back to simulated audio.", err)
    }
  }

  const togglePause = () => {
    setIsPaused(!isPaused)
  }

  const stopAndProcess = () => {
    cleanupAudio()
    setStep("processing")
    setProcessingProgress(15)

    const interval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval)
          finishAIProcessing()
          return 100
        }
        return prev + 20
      })
    }, 400)
  }

  const finishAIProcessing = () => {
    const lessonTitle = title.trim() || "Advanced Lecture Notes"
    const minutes = Math.max(1, Math.round(secondsElapsed / 60) || 34)
    const formattedDuration = `${Math.floor(minutes / 60) > 0 ? Math.floor(minutes / 60) + ":" : ""}${minutes % 60 < 10 ? "0" : ""}${minutes % 60}:00`

    const newLesson = {
      id: "lesson-" + Date.now(),
      title: lessonTitle,
      subject: subject,
      subjectColor: subject.includes("Computer") ? "indigo" : subject.includes("Econ") ? "amber" : subject.includes("Bio") ? "emerald" : "rose",
      professor: professor.trim() || "Guest Lecturer",
      date: new Date().toISOString().split("T")[0],
      duration: formattedDuration,
      durationMinutes: minutes,
      audioUrl: null,
      summary: {
        headline: `AI-generated analysis and structured synthesis of ${lessonTitle}.`,
        keyPoints: [
          `Fundamental thesis established in the opening segment regarding ${subject.toLowerCase()} systems.`,
          "Detailed decomposition of core variables, boundary conditions, and causal mechanisms.",
          "Practical implications for real-world scenarios and upcoming exam evaluations.",
          "Synthesis of cross-cutting relationships with prerequisite topics."
        ],
        coreTerms: [
          { term: "Fundamental Equation", definition: "Governing relationship discussed in the first half of the lecture." },
          { term: "Equilibrium Condition", definition: "Stable state reached when opposing dynamics balance out." },
          { term: "Empirical Verification", definition: "Experimental and observational evidence supporting the proposed model." }
        ]
      },
      cornellNotes: {
        cues: [
          { cue: "What is the primary problem statement?", note: "The lecture addressed the core limitations of previous models and proposed an updated framework." },
          { cue: "Key mathematical / structural insight", note: "System stability depends heavily on parameter calibration and proper initial assumptions." },
          { cue: "Important test takeaway", note: "Be prepared to derive the standard form and explain the underlying assumptions on the midterm." }
        ],
        summary: `Comprehensive analysis of ${lessonTitle}. Focus on mastering the governing equations and understanding the real-world applications outlined during the discussion.`
      },
      flashcards: [
        {
          question: `What was the central concept explored in "${lessonTitle}"?`,
          answer: `The primary theoretical framework and governing rules of ${subject.toLowerCase()}, including practical derivations.`
        },
        {
          question: "What is the critical condition for system equilibrium discussed?",
          answer: "All internal forces or counterbalancing flows must equalize under the boundary constraints."
        },
        {
          question: "How can this lecture's topic be applied in practice?",
          answer: "By calibrating parameters against empirical datasets and cross-verifying outcomes."
        }
      ],
      quiz: [
        {
          question: `Which statement best captures the main thesis of "${lessonTitle}"?`,
          options: [
            "The model only holds under frictionless theoretical laboratory settings",
            "Modern frameworks balance theoretical precision with empirical stability",
            "The historical interpretation has been completely invalidated without replacement",
            "None of the variables show statistically significant correlations"
          ],
          correctIndex: 1,
          explanation: "As explained during the lecture, contemporary models unify previous disparate theories into an empirically verified framework."
        },
        {
          question: "Which prerequisite concept was identified as most critical for mastering this topic?",
          options: [
            "Basic linear algebra and differential equations",
            "Rhetorical discourse analysis",
            "Manual hand calculations without calculators",
            "Memorization of historical chronological dates"
          ],
          correctIndex: 0,
          explanation: "The lecturer emphasized the mathematical underpinnings required for formal derivation."
        }
      ],
      transcript: [
        { time: "00:00", speaker: professor || "Speaker", text: `Welcome to this session on ${lessonTitle}. Let's begin by reviewing the fundamental premises.` },
        { time: "04:15", speaker: professor || "Speaker", text: "Notice how the initial conditions drastically influence the trajectory of our system." },
        { time: "18:22", speaker: professor || "Speaker", text: "Pay close attention here: this proof frequently appears in examination questions." },
        { time: "31:40", speaker: professor || "Speaker", text: "To summarize, our conclusions rely on three core principles which we will test in laboratory next week." }
      ]
    }

    setCreatedLesson(newLesson)
    onLessonCreated(newLesson)
    setStep("done")
  }

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60)
    const rem = secs % 60
    return `${mins < 10 ? "0" : ""}${mins}:${rem < 10 ? "0" : ""}${rem}`
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in-0 duration-200">
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-red-600 text-white flex items-center justify-center">
              <Mic className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-semibold text-base text-foreground">
                {step === "setup" && "New Lesson Recording Studio"}
                {step === "recording" && "Live Recording in Progress"}
                {step === "processing" && "AI Transcribing & Generating Notes..."}
                {step === "done" && "Lesson Processed Successfully!"}
              </h2>
              <p className="text-xs text-muted-foreground">
                {step === "setup" && "Configure your lesson details and pick note formats."}
                {step === "recording" && "Audio stream is being captured and transcribed live."}
                {step === "processing" && "Whisper AI transcription & multi-format note generation."}
                {step === "done" && "Your notes and summaries are ready to study."}
              </p>
            </div>
          </div>
          <button
            onClick={handleModalClose}
            className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* STEP 1: SETUP */}
          {step === "setup" && (
            <div className="space-y-5">
              {/* Audio Source Selector */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
                  Select Audio Input Source
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAudioSource("mic")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                      audioSource === "mic"
                        ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20"
                        : "border-border hover:bg-muted/50 text-muted-foreground"
                    }`}
                  >
                    <Mic className="h-5 w-5 mb-1.5" />
                    <span className="text-xs font-semibold">Microphone</span>
                    <span className="text-[10px] opacity-75">In-person lecture</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAudioSource("screen")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                      audioSource === "screen"
                        ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20"
                        : "border-border hover:bg-muted/50 text-muted-foreground"
                    }`}
                  >
                    <Radio className="h-5 w-5 mb-1.5" />
                    <span className="text-xs font-semibold">System / Tab</span>
                    <span className="text-[10px] opacity-75">Zoom / Meet / Video</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAudioSource("upload")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                      audioSource === "upload"
                        ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20"
                        : "border-border hover:bg-muted/50 text-muted-foreground"
                    }`}
                  >
                    <Upload className="h-5 w-5 mb-1.5" />
                    <span className="text-xs font-semibold">Upload Audio</span>
                    <span className="text-[10px] opacity-75">MP3, WAV, M4A</span>
                  </button>
                </div>
              </div>

              {/* Lesson Details */}
              <div className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1">
                    Lesson Title <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="e.g. Distributed Systems & Paxos Consensus"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="h-10 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1">
                      Subject / Course
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-10 rounded-lg border border-input bg-background px-3 py-1 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      {SUBJECTS.map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1">
                      Professor / Lecturer (Optional)
                    </label>
                    <Input
                      placeholder="e.g. Prof. Leslie Lamport"
                      value={professor}
                      onChange={(e) => setProfessor(e.target.value)}
                      className="h-10 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Desired AI Note Format */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
                  Select Note Format to Generate
                </label>
                <div className="space-y-2">
                  {NOTE_TYPES.map((noteType) => (
                    <label
                      key={noteType.id}
                      onClick={() => setSelectedNoteType(noteType.id)}
                      className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedNoteType === noteType.id
                          ? "border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/30 ring-1 ring-indigo-500/20"
                          : "border-border hover:bg-muted/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="noteType"
                        checked={selectedNoteType === noteType.id}
                        onChange={() => setSelectedNoteType(noteType.id)}
                        className="mt-1 text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-foreground flex items-center gap-2">
                          {noteType.label}
                          {noteType.id === "all" && (
                            <Badge variant="secondary" className="text-[10px] bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                              Recommended
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">{noteType.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Audio Upload Box (if upload selected) */}
              {audioSource === "upload" && (
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Click to upload or drag audio recording here</p>
                  <p className="text-xs text-muted-foreground mt-1">Supports MP3, WAV, M4A, AAC up to 500MB</p>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: ACTIVE RECORDING */}
          {step === "recording" && (
            <div className="flex flex-col items-center justify-center py-6 space-y-6 text-center">
              {/* Pulsing indicator */}
              <div className="relative flex items-center justify-center">
                <span className={`absolute inline-flex h-20 w-20 rounded-full bg-red-500/20 ${isPaused ? "" : "animate-ping"}`}></span>
                <div className="h-14 w-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-500/40">
                  <Mic className="h-7 w-7" />
                </div>
              </div>

              {/* Timer & Status */}
              <div>
                <div className="text-4xl font-mono font-bold tracking-tight text-foreground">
                  {formatTime(secondsElapsed)}
                </div>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${isPaused ? "bg-amber-500" : "bg-red-500 animate-pulse"}`}></span>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {isPaused ? "Recording Paused" : "Live Recording Active"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Topic: <strong className="text-foreground">{title || "Untitled Lecture"}</strong> ({subject})
                </p>
              </div>

              {/* Live Waveform visualizer */}
              <div className="w-full max-w-md h-16 bg-muted/40 rounded-xl p-3 flex items-center justify-center gap-1.5 border border-border overflow-hidden">
                {waveformBars.map((height, i) => (
                  <div
                    key={i}
                    style={{ height: isPaused ? "6px" : `${height}px` }}
                    className="w-1.5 bg-gradient-to-t from-red-600 to-indigo-600 rounded-full transition-all duration-100"
                  />
                ))}
              </div>

              {/* Live Speech Recognition Ticker */}
              <div className="w-full max-w-lg bg-card border border-border/80 rounded-xl p-3 text-left">
                <div className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1 mb-1.5">
                  <Sparkles className="h-3 w-3 text-indigo-500" />
                  Live Whisper Speech Recognition Stream:
                </div>
                <div className="space-y-1 max-h-24 overflow-y-auto text-xs text-foreground/80 font-mono">
                  {simulatedTranscript.map((line, idx) => (
                    <div key={idx} className="leading-snug opacity-90 animate-in fade-in-50">
                      {line}
                    </div>
                  ))}
                  {!isPaused && (
                    <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                      <span className="h-1.5 w-1.5 bg-current rounded-full animate-ping"></span>
                      <span className="italic text-[11px]">Transcribing speech stream in real time...</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Recording Controls */}
              <div className="flex items-center gap-3 pt-2">
                <Button
                  onClick={togglePause}
                  variant="outline"
                  size="sm"
                  className="gap-2 h-10 px-4"
                >
                  {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                  <span>{isPaused ? "Resume Recording" : "Pause"}</span>
                </Button>

                <Button
                  onClick={stopAndProcess}
                  size="sm"
                  className="gap-2 h-10 px-5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white shadow-md shadow-rose-500/25"
                >
                  <Square className="h-4 w-4 fill-white" />
                  <span className="font-semibold">Finish & Generate AI Notes</span>
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: PROCESSING */}
          {step === "processing" && (
            <div className="flex flex-col items-center justify-center py-10 space-y-6 text-center">
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-indigo-600/10 text-indigo-600 flex items-center justify-center">
                  <Sparkles className="h-8 w-8 animate-spin [animation-duration:4s]" />
                </div>
              </div>

              <div className="space-y-2 max-w-sm">
                <h3 className="font-bold text-lg text-foreground">AI Intelligence Engine at Work</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Whisper model is transcribing speech, identifying key formulas, generating executive summaries, and compiling your Cornell notes & flashcards.
                </p>
              </div>

              {/* Progress bar */}
              <div className="w-full max-w-md space-y-2">
                <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-600 to-violet-600 transition-all duration-300 rounded-full"
                    style={{ width: `${processingProgress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>
                    {processingProgress < 30 && "Speech transcription & diarization..."}
                    {processingProgress >= 30 && processingProgress < 70 && "Extracting key concepts & formulas..."}
                    {processingProgress >= 70 && "Compiling Cornell notes & study deck..."}
                  </span>
                  <span className="font-mono font-medium">{processingProgress}%</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: DONE */}
          {step === "done" && createdLesson && (
            <div className="flex flex-col items-center justify-center py-6 space-y-6 text-center">
              <div className="h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <div className="space-y-1.5 max-w-md">
                <h3 className="text-xl font-bold text-foreground">Lesson Ready!</h3>
                <p className="text-xs text-muted-foreground">
                  <strong>{createdLesson.title}</strong> has been saved to your library with full AI notes, flashcards, quiz, and transcript.
                </p>
              </div>

              {/* Quick stats generated */}
              <div className="grid grid-cols-4 gap-2 w-full max-w-md">
                <div className="bg-muted/40 p-2.5 rounded-xl border border-border">
                  <div className="text-xs text-muted-foreground">Duration</div>
                  <div className="text-sm font-bold text-foreground">{createdLesson.duration}</div>
                </div>
                <div className="bg-muted/40 p-2.5 rounded-xl border border-border">
                  <div className="text-xs text-muted-foreground">Cornell</div>
                  <div className="text-sm font-bold text-foreground">Ready</div>
                </div>
                <div className="bg-muted/40 p-2.5 rounded-xl border border-border">
                  <div className="text-xs text-muted-foreground">Flashcards</div>
                  <div className="text-sm font-bold text-foreground">{createdLesson.flashcards.length} Cards</div>
                </div>
                <div className="bg-muted/40 p-2.5 rounded-xl border border-border">
                  <div className="text-xs text-muted-foreground">Quiz Qs</div>
                  <div className="text-sm font-bold text-foreground">{createdLesson.quiz.length} Qs</div>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <Button
                  onClick={handleModalClose}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>View in Lecture Library</span>
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer (only for setup) */}
        {step === "setup" && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/20">
            <Button
              type="button"
              variant="ghost"
              onClick={handleModalClose}
              className="text-xs"
            >
              Cancel
            </Button>

            <Button
              type="button"
              onClick={startRecording}
              className="gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white shadow-md shadow-rose-500/20"
            >
              <Mic className="h-4 w-4" />
              <span>
                {audioSource === "upload" ? "Process Audio File with AI" : "Start Live Recording"}
              </span>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
