import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Check,
  ClipboardPaste,
  FileText,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/hooks/useAuth"
import {
  SUGGESTED_SUBJECTS,
  createSubject,
  deleteMaterial,
  deleteSubject,
  listSubjects,
  skipWelcome,
  uploadMaterial
} from "@/lib/subjectsApi"
import logo from "@/assets/lessonlink-logo.svg"

/** One subject's card: its material files, upload, paste notes, delete. */
function SubjectCard({ subject, onMaterialAdded, onMaterialRemoved, onDeleted, canDelete }) {
  const fileInput = useRef(null)
  const [uploading, setUploading] = useState(null) // { name, progress }
  const [error, setError] = useState(null)
  const [pasting, setPasting] = useState(false)
  const [pasteText, setPasteText] = useState("")

  const upload = async (files) => {
    setError(null)
    for (const file of files) {
      setUploading({ name: file.name, progress: 0 })
      try {
        const material = await uploadMaterial(subject.id, file, (p) => setUploading({ name: file.name, progress: p }))
        onMaterialAdded(subject.id, material)
      } catch (err) {
        setError(`${file.name}: ${err.message}`)
      }
    }
    setUploading(null)
  }

  const savePaste = async () => {
    if (!pasteText.trim()) return
    const file = new File([pasteText], `${subject.name} notes.txt`, { type: "text/plain" })
    await upload([file])
    setPasteText("")
    setPasting(false)
  }

  const removeMaterial = async (material) => {
    if (!confirm(`Remove ${material.filename}?`)) return
    try {
      await deleteMaterial(subject.id, material.id)
      onMaterialRemoved(subject.id, material.id)
    } catch (err) {
      setError(err.message)
    }
  }

  const removeSubject = async () => {
    if (!confirm(`Delete the subject "${subject.name}" and its material? Its lessons are kept.`)) return
    try {
      await deleteSubject(subject.id)
      onDeleted(subject.id)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold text-base flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-indigo-600" /> {subject.name}
        </h3>
        {canDelete && (
          <button onClick={removeSubject} className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-600 hover:bg-muted" title="Delete subject">
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {subject.materials.length > 0 ? (
        <ul className="space-y-1.5">
          {subject.materials.map((m) => (
            <li key={m.id} className="flex items-center gap-2 text-sm rounded-lg bg-muted/40 px-3 py-2">
              <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="truncate flex-1">{m.filename}</span>
              <span className="text-xs text-muted-foreground shrink-0">
                {m.pageCount} {m.kind === "pdf" ? (m.pageCount === 1 ? "page" : "pages") : (m.pageCount === 1 ? "part" : "parts")}
              </span>
              <button onClick={() => removeMaterial(m)} className="p-1 rounded text-muted-foreground hover:text-rose-600" title="Remove">
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-muted-foreground">No material yet. Lessons still work without it.</p>
      )}

      {uploading && (
        <div className="space-y-1">
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 transition-all" style={{ width: `${Math.round(uploading.progress * 100)}%` }} />
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Loader2 className="h-3 w-3 animate-spin" />
            {uploading.progress < 1 ? `Uploading ${uploading.name}…` : `Reading ${uploading.name}…`}
          </p>
        </div>
      )}
      {error && (
        <p className="text-xs text-rose-600 dark:text-rose-400 flex items-start gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" /> {error}
        </p>
      )}

      {pasting ? (
        <div className="space-y-2">
          <textarea
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            rows={5}
            placeholder="Paste your notes, a syllabus or a chapter summary…"
            className="w-full rounded-lg border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => { setPasting(false); setPasteText("") }}>Cancel</Button>
            <Button size="sm" onClick={savePaste} disabled={!pasteText.trim() || !!uploading} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              Save notes
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileInput}
            type="file"
            multiple
            accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown"
            className="hidden"
            onChange={(e) => { upload(Array.from(e.target.files || [])); e.target.value = "" }}
          />
          <Button variant="outline" size="sm" className="gap-1.5" disabled={!!uploading} onClick={() => fileInput.current?.click()}>
            <Upload className="h-3.5 w-3.5" /> Upload PDF or text
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5" disabled={!!uploading} onClick={() => setPasting(true)}>
            <ClipboardPaste className="h-3.5 w-3.5" /> Paste notes
          </Button>
        </div>
      )}
    </div>
  )
}

/**
 * mode="welcome": shown after signing up. Step 1 choose subjects, step 2 add material (optional).
 * mode="manage":  /subjects, to add or remove subjects and material later.
 */
export default function SubjectsPage({ mode = "manage" }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const welcome = mode === "welcome"

  const [subjects, setSubjects] = useState(null) // null = loading
  const [loadError, setLoadError] = useState(null)
  const [step, setStep] = useState(welcome ? "pick" : "materials")
  const [picked, setPicked] = useState([])
  const [custom, setCustom] = useState("")
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)

  useEffect(() => {
    let cancelled = false
    listSubjects()
      .then((items) => {
        if (cancelled) return
        setSubjects(items)
        if (welcome && items.length > 0) setStep("materials") // already chose subjects earlier
      })
      .catch((err) => { if (!cancelled) setLoadError(err.message) })
    return () => { cancelled = true }
  }, [welcome])

  const togglePick = (name) =>
    setPicked((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]))

  const addCustom = () => {
    const name = custom.trim().replace(/\s+/g, " ")
    if (!name) return
    const existing = [...picked, ...(subjects || []).map((s) => s.name)]
    if (!existing.some((n) => n.toLowerCase() === name.toLowerCase())) {
      if (step === "pick") setPicked((list) => [...list, name])
      else addSubjectNow(name)
    }
    setCustom("")
  }

  const addSubjectNow = async (name) => {
    setSaveError(null)
    try {
      const created = await createSubject(name)
      setSubjects((list) => [...list, created])
    } catch (err) {
      setSaveError(err.message)
    }
  }

  const savePicked = async () => {
    setSaving(true)
    setSaveError(null)
    const created = []
    for (const name of picked) {
      try {
        created.push(await createSubject(name))
      } catch (err) {
        setSaveError(err.message)
      }
    }
    setSubjects((list) => [...(list || []), ...created])
    setSaving(false)
    if (created.length > 0) setStep("materials")
  }

  const addMaterial = (subjectId, material) =>
    setSubjects((list) => list.map((s) => (s.id === subjectId ? { ...s, materials: [...s.materials, material] } : s)))
  const removeMaterial = (subjectId, materialId) =>
    setSubjects((list) => list.map((s) => (s.id === subjectId ? { ...s, materials: s.materials.filter((m) => m.id !== materialId) } : s)))
  const removeSubject = (id) => setSubjects((list) => list.filter((s) => s.id !== id))

  const skip = () => {
    if (user) skipWelcome(user.id)
    navigate("/", { replace: true })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-2xl mx-auto px-5 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <Link to="/"><img src={logo} alt="LessonLink" className="h-8" /></Link>
          {welcome ? (
            <span className="text-xs font-semibold text-muted-foreground">Step {step === "pick" ? 1 : 2} of 2</span>
          ) : (
            <Button asChild variant="ghost" size="sm" className="gap-1.5">
              <Link to="/#lessons"><ArrowLeft className="h-4 w-4" /> My lessons</Link>
            </Button>
          )}
        </div>

        {loadError && (
          <div className="flex items-start gap-2.5 p-3 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200 text-sm">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>Couldn&apos;t load your subjects: {loadError}</span>
          </div>
        )}

        {subjects === null && !loadError && (
          <div className="py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-indigo-600" /></div>
        )}

        {/* STEP 1: choose subjects */}
        {subjects !== null && step === "pick" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Welcome{user ? `, ${user.username}` : ""}! Which subjects do you study?
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                When you record a lesson you pick its subject, so your notes stay organised. You can change these later.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[...SUGGESTED_SUBJECTS, ...picked.filter((n) => !SUGGESTED_SUBJECTS.includes(n))].map((name) => {
                const on = picked.includes(name)
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => togglePick(name)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-sm font-medium transition-all ${
                      on
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-border text-foreground hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/40"
                    }`}
                  >
                    {on && <Check className="h-3.5 w-3.5" />} {name}
                  </button>
                )
              })}
            </div>

            <div className="flex gap-2">
              <Input
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustom() } }}
                placeholder="Another subject, e.g. IB Biology HL"
                maxLength={60}
                className="h-10"
              />
              <Button variant="outline" onClick={addCustom} className="gap-1.5 h-10"><Plus className="h-4 w-4" /> Add</Button>
            </div>

            {saveError && <p className="text-sm text-rose-600 dark:text-rose-400">{saveError}</p>}

            <div className="flex items-center justify-between pt-2">
              <button onClick={skip} className="text-sm text-muted-foreground hover:text-foreground">Skip for now</button>
              <Button
                onClick={savePicked}
                disabled={picked.length === 0 || saving}
                className="gap-2 h-10 px-5 bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Continue{picked.length > 0 ? ` with ${picked.length} subject${picked.length === 1 ? "" : "s"}` : ""}
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2 / MANAGE: material for each subject */}
        {subjects !== null && step === "materials" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{welcome ? "Add your course material" : "My subjects"}</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Optional: upload your textbook, slides or notes (PDF or text). When your teacher says
                &ldquo;open page 42&rdquo;, your notes can point to that page and use what it says.
              </p>
            </div>

            {!welcome && (
              <div className="flex gap-2">
                <Input
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustom() } }}
                  placeholder="Add a subject"
                  maxLength={60}
                  className="h-10"
                />
                <Button variant="outline" onClick={addCustom} className="gap-1.5 h-10"><Plus className="h-4 w-4" /> Add</Button>
              </div>
            )}
            {saveError && <p className="text-sm text-rose-600 dark:text-rose-400">{saveError}</p>}

            {subjects.length === 0 ? (
              <p className="text-sm text-muted-foreground">You haven&apos;t added any subjects yet.</p>
            ) : (
              <div className="space-y-4">
                {subjects.map((s) => (
                  <SubjectCard
                    key={s.id}
                    subject={s}
                    onMaterialAdded={addMaterial}
                    onMaterialRemoved={removeMaterial}
                    onDeleted={removeSubject}
                    canDelete={!welcome}
                  />
                ))}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              {welcome && <span className="text-xs text-muted-foreground">You can add material later from My subjects.</span>}
              <Button onClick={() => navigate("/#lessons", { replace: true })} className="h-10 px-5 bg-indigo-600 hover:bg-indigo-700 text-white">
                {welcome ? "Start recording lessons" : "Done"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
