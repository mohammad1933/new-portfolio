import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { api } from '../data/PortfolioContext.jsx'
import { usePortfolio } from '../data/PortfolioContext.jsx'
import heroVisual from '../assets/hero.png'

const sections = [
  { id: 'overview', label: 'Overview', icon: 'space_dashboard' },
  { id: 'content', label: 'Site content', icon: 'edit_note' },
  { id: 'projects', label: 'Projects', icon: 'work' },
  { id: 'account', label: 'Account settings', icon: 'manage_accounts' },
]

function handleImageFallback(event) {
  event.currentTarget.onerror = null
  event.currentTarget.src = heroVisual
}

function Icon({ children, className = 'text-body-lg' }) {
  return <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
}

function Field({ label, value, onChange, hint, type = 'text', required = false, ...props }) {
  return (
    <label className="flex min-w-0 flex-col gap-gutter-xs font-label text-label-md text-on-surface">
      {label}
      <input type={type} required={required} value={value ?? ''} onChange={(event) => onChange(event.target.value)} className="w-full rounded-sm border border-outline bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" {...props} />
      {hint && <span className="font-label text-label-sm text-on-surface-variant">{hint}</span>}
    </label>
  )
}

function TextField({ label, value, onChange, rows = 4, hint }) {
  return (
    <label className="flex min-w-0 flex-col gap-gutter-xs font-label text-label-md text-on-surface">
      {label}
      <textarea rows={rows} value={value ?? ''} onChange={(event) => onChange(event.target.value)} className="w-full resize-y rounded-sm border border-outline bg-surface px-gutter-md py-gutter-sm font-body text-body-md leading-relaxed text-on-surface outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" />
      {hint && <span className="font-label text-label-sm text-on-surface-variant">{hint}</span>}
    </label>
  )
}

function Panel({ title, description, children, action }) {
  return (
    <section className="rounded-lg border border-outline bg-surface-container-low">
      <header className="flex flex-col gap-gutter-md border-b border-outline p-gutter-lg sm:flex-row sm:items-start sm:justify-between sm:p-gutter-xl">
        <div><h2 className="font-headline text-title-lg text-on-surface">{title}</h2>{description && <p className="mt-gutter-xs max-w-2xl font-body text-body-md text-on-surface-variant">{description}</p>}</div>
        {action}
      </header>
      <div className="p-gutter-lg sm:p-gutter-xl">{children}</div>
    </section>
  )
}

function Message({ kind = 'success', children }) {
  const styles = kind === 'error'
    ? 'border-error/40 bg-error/10 text-error'
    : 'border-accent/30 bg-accent/5 text-accent'
  return <p role={kind === 'error' ? 'alert' : 'status'} className={`rounded-sm border px-gutter-md py-gutter-sm font-label text-label-md ${styles}`}>{children}</p>
}

function linesToList(value) {
  return value.split('\n').map((line) => line.trim()).filter(Boolean)
}

function AboutEditor({ about, updateAbout }) {
  return (
    <Panel title="About section" description="Edit the story and highlights shown in the About section.">
      <div className="grid gap-gutter-lg lg:grid-cols-2">
        <Field label="Section heading" value={about.title} onChange={(value) => updateAbout('title', value)} required />
        <TextField label="Introduction" value={about.introduction} onChange={(value) => updateAbout('introduction', value)} />
        <div className="lg:col-span-2"><TextField label="About description" value={about.description} onChange={(value) => updateAbout('description', value)} /></div>
        <div className="lg:col-span-2">
          <h3 className="mb-gutter-md font-title text-title-md text-on-surface">Highlight items</h3>
          <div className="flex flex-col gap-gutter-sm">
            {(about.strengths || []).map((item, index) => <div key={`${index}-${item.title}`} className="grid gap-gutter-sm sm:grid-cols-[1fr_180px_auto]">
              <Field label={`Highlight ${index + 1}`} value={item.title} onChange={(title) => updateAbout('strengths', about.strengths.map((entry, entryIndex) => entryIndex === index ? { ...entry, title } : entry))} />
              <Field label="Material icon name" value={item.icon} onChange={(icon) => updateAbout('strengths', about.strengths.map((entry, entryIndex) => entryIndex === index ? { ...entry, icon } : entry))} />
              <button type="button" aria-label={`Remove ${item.title}`} onClick={() => updateAbout('strengths', about.strengths.filter((_, entryIndex) => entryIndex !== index))} className="mt-auto inline-flex h-10 w-10 items-center justify-center rounded-sm border border-outline text-on-surface-variant transition hover:border-error hover:text-error"><Icon>delete</Icon></button>
            </div>)}
            <button type="button" onClick={() => updateAbout('strengths', [...(about.strengths || []), { title: '', icon: 'star' }])} className="inline-flex self-start items-center gap-gutter-xs rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition hover:border-accent hover:text-accent"><Icon className="text-body-md">add</Icon>Add highlight</button>
          </div>
        </div>
      </div>
    </Panel>
  )
}

function SkillsEditor({ skills, onChange }) {
  function updateCategory(index, key, value) {
    onChange(skills.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item))
  }
  return (
    <Panel title="Skills & technologies" description="Manage skill categories and their displayed technologies.">
      <div className="flex flex-col gap-gutter-md">
        {skills.map((item, index) => <div key={`${index}-${item.title}`} className="grid gap-gutter-md rounded-md border border-outline bg-surface p-gutter-md md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto]">
          <Field label="Category" value={item.title} onChange={(value) => updateCategory(index, 'title', value)} />
          <TextField label="Technologies" value={(item.items || []).join('\n')} onChange={(value) => updateCategory(index, 'items', linesToList(value))} rows={3} hint="One skill per line" />
          <button type="button" aria-label={`Remove ${item.title}`} onClick={() => onChange(skills.filter((_, itemIndex) => itemIndex !== index))} className="inline-flex h-10 w-10 items-center justify-center self-end rounded-sm border border-outline text-on-surface-variant transition hover:border-error hover:text-error"><Icon>delete</Icon></button>
        </div>)}
        <button type="button" onClick={() => onChange([...skills, { title: 'New category', items: [] }])} className="inline-flex self-start items-center gap-gutter-xs rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition hover:border-accent hover:text-accent"><Icon className="text-body-md">add</Icon>Add category</button>
      </div>
    </Panel>
  )
}

function PrinciplesEditor({ principles, onChange }) {
  function update(index, key, value) {
    onChange(principles.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item))
  }
  return (
    <Panel title="My approach" description="Edit the three process cards in the approach section.">
      <div className="grid gap-gutter-md md:grid-cols-3">
        {principles.map((item, index) => <article key={`${index}-${item.title}`} className="flex flex-col gap-gutter-md rounded-md border border-outline bg-surface p-gutter-md">
          <span className="font-headline text-label-sm text-accent">STEP {String(index + 1).padStart(2, '0')}</span>
          <Field label="Title" value={item.title} onChange={(value) => update(index, 'title', value)} />
          <TextField label="Description" value={item.description} onChange={(value) => update(index, 'description', value)} rows={4} />
          <button type="button" onClick={() => onChange(principles.filter((_, itemIndex) => itemIndex !== index))} className="inline-flex self-start items-center gap-gutter-xs font-label text-label-md text-on-surface-variant transition hover:text-error"><Icon className="text-body-md">delete</Icon>Remove</button>
        </article>)}
      </div>
      <button type="button" onClick={() => onChange([...principles, { title: 'New step', description: '' }])} className="mt-gutter-md inline-flex items-center gap-gutter-xs rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition hover:border-accent hover:text-accent"><Icon className="text-body-md">add</Icon>Add step</button>
    </Panel>
  )
}

function ContentTab({ draft, setDraft, onSave, saving }) {
  const profile = draft.profile
  const about = draft.about
  function updateProfile(key, value) {
    setDraft((current) => ({ ...current, profile: { ...current.profile, [key]: value } }))
  }
  function updateAbout(key, value) {
    setDraft((current) => ({ ...current, about: { ...current.about, [key]: value } }))
  }
  function updateArray(key, value) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <Panel title="Profile & hero" description="These details appear across the public portfolio and its contact sections." action={<SaveButton onClick={onSave} saving={saving} />}>
        <div className="grid gap-gutter-lg sm:grid-cols-2">
          <Field label="Name" value={profile.name} onChange={(value) => updateProfile('name', value)} required />
          <Field label="Initials" value={profile.initials} onChange={(value) => updateProfile('initials', value)} />
          <Field label="Professional role" value={profile.role} onChange={(value) => updateProfile('role', value)} />
          <Field label="Availability badge" value={profile.availability} onChange={(value) => updateProfile('availability', value)} />
          <div className="sm:col-span-2"><TextField label="Hero headline" value={profile.heroTitle} onChange={(value) => updateProfile('heroTitle', value)} rows={2} /></div>
          <div className="sm:col-span-2"><TextField label="Hero description" value={profile.heroDescription} onChange={(value) => updateProfile('heroDescription', value)} rows={3} /></div>
          <Field label="Hero image URL" value={profile.heroImage} onChange={(value) => updateProfile('heroImage', value)} />
          <Field label="Hero image alt text" value={profile.heroImageAlt} onChange={(value) => updateProfile('heroImageAlt', value)} />
          <Field label="Hero image caption" value={profile.heroCaption} onChange={(value) => updateProfile('heroCaption', value)} />
        </div>
      </Panel>

      <AboutEditor about={about} updateAbout={updateAbout} />

      <Panel title="Contact & footer" description="Update your contact details and social profiles.">
        <div className="grid gap-gutter-lg sm:grid-cols-2">
          <Field label="Email" type="email" value={profile.email} onChange={(value) => updateProfile('email', value)} />
          <Field label="LinkedIn URL" value={profile.linkedIn} onChange={(value) => updateProfile('linkedIn', value)} />
          <Field label="GitHub URL" value={profile.github} onChange={(value) => updateProfile('github', value)} />
          <Field label="Footer copyright" value={profile.footerCopyright} onChange={(value) => updateProfile('footerCopyright', value)} />
          <Field label="Footer tagline" value={profile.footerTagline} onChange={(value) => updateProfile('footerTagline', value)} />
        </div>
      </Panel>

      <SkillsEditor skills={draft.skills} onChange={(value) => updateArray('skills', value)} />
      <PrinciplesEditor principles={draft.principles} onChange={(value) => updateArray('principles', value)} />
    </div>
  )
}

function CvUploadPanel({ cvUrl, onUploaded, onRemoved }) {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function upload(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setBusy(true)
    setMessage('')
    setError('')
    try {
      await api.uploadCv(file)
      onUploaded()
      setMessage('CV uploaded. HRs can now download the latest PDF from your portfolio.')
    } catch (uploadError) {
      setError(uploadError.message)
    } finally {
      setBusy(false)
    }
  }

  async function remove() {
    setBusy(true)
    setMessage('')
    setError('')
    try {
      await api.deleteCv()
      onRemoved()
      setMessage('CV removed from your portfolio.')
    } catch (removeError) {
      setError(removeError.message)
    } finally {
      setBusy(false)
    }
  }

  return <Panel title="CV / Resume" description="Upload a PDF here. The public Download CV buttons will serve this file to visitors." action={cvUrl ? <a href="/api/cv" className="font-label text-label-md text-accent hover:text-primary-hover">View current CV</a> : null}>
    <div className="flex flex-col items-start gap-gutter-md">
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <label className="inline-flex cursor-pointer items-center gap-gutter-xs rounded-sm bg-accent px-gutter-md py-gutter-sm font-label text-label-md text-on-accent transition hover:bg-primary-hover">
          <Icon className="text-body-md">upload_file</Icon>{busy ? 'Please wait…' : cvUrl ? 'Replace PDF' : 'Upload PDF'}
          <input type="file" accept="application/pdf,.pdf" disabled={busy} onChange={upload} className="sr-only" />
        </label>
        {cvUrl && <button type="button" disabled={busy} onClick={remove} className="rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface-variant transition hover:border-error hover:text-error disabled:opacity-60">Remove CV</button>}
        <span className="font-body text-body-md text-on-surface-variant">PDF only · up to 10 MB</span>
      </div>
      {error && <Message kind="error">{error}</Message>}
      {message && <Message>{message}</Message>}
    </div>
  </Panel>
}

function SaveButton({ onClick, saving, children = 'Save changes' }) {
  return <button type="button" disabled={saving} onClick={onClick} className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-accent px-gutter-md py-gutter-sm font-label text-label-md text-on-accent transition-colors hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"><Icon className="text-body-md">save</Icon>{saving ? 'Saving…' : children}</button>
}

function createProjectForm(project, index) {
  if (!project) {
    return {
      id: '', number: String(index + 1).padStart(2, '0'), category: '', title: '', description: '', image: '', imageAlt: '', technologies: [], featured: false, liveUrl: '', sourceUrl: '', role: '', overview: '', problem: '', responsibilities: [], backend: '', frontend: '', features: [], screenshots: [], challenges: '', lessons: '',
    }
  }
  return { ...project, technologies: project.technologies || [], responsibilities: project.responsibilities || [], features: project.features || [], screenshots: project.screenshots || [] }
}

function parseFeatureLines(value) {
  return value.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
    const [title = '', ...description] = line.split('|')
    return { title: title.trim(), description: description.join('|').trim() }
  })
}

function ProjectEditor({ project, nextNumber, onCancel, onSave }) {
  const [form, setForm] = useState(() => createProjectForm(project, nextNumber - 1))
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const isEditing = Boolean(project)
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  async function uploadImage(file, onUploaded) {
    if (!file) return
    const projectId = form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    if (!projectId) {
      setError('Enter the project title before uploading images.')
      return
    }
    setUploading(true)
    setError('')
    try {
      const result = await api.uploadProjectImage(projectId, file)
      onUploaded(result.image)
    } catch (uploadError) {
      setError(uploadError.message)
    } finally {
      setUploading(false)
    }
  }

  function submit(event) {
    event.preventDefault()
    if (!form.title.trim() || !form.category.trim() || !form.description.trim()) {
      setError('Project title, category, and description are required.')
      return
    }
    const slug = form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    onSave({
      ...form,
      id: slug,
      technologies: Array.isArray(form.technologies) ? form.technologies : [],
    })
  }

  return (
    <div className="fixed inset-0 z-70 overflow-y-auto bg-black/70 p-gutter-md backdrop-blur-sm sm:p-gutter-xl" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="project-editor-title" className="mx-auto my-gutter-xl max-w-4xl overflow-hidden rounded-lg border border-outline bg-surface shadow-2xl">
        <header className="flex items-start justify-between gap-gutter-md border-b border-outline p-gutter-lg sm:p-gutter-xl">
          <div><p className="font-headline text-label-sm uppercase text-accent">Portfolio project</p><h2 id="project-editor-title" className="mt-gutter-xs font-headline text-title-lg text-on-surface">{isEditing ? 'Edit project' : 'Add a project'}</h2></div>
          <button type="button" aria-label="Close editor" onClick={onCancel} className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-outline text-on-surface-variant hover:text-accent"><Icon>close</Icon></button>
        </header>
        <form onSubmit={submit} className="flex flex-col gap-gutter-lg p-gutter-lg sm:p-gutter-xl">
          {error && <Message kind="error">{error}</Message>}
          <div className="grid gap-gutter-md sm:grid-cols-2">
            <Field label="Project title" value={form.title} onChange={(value) => set('title', value)} required />
            <Field label="Category" value={form.category} onChange={(value) => set('category', value)} required />
            <Field label="Order / number" value={form.number} onChange={(value) => set('number', value)} />
            <Field label="Image alt text" value={form.imageAlt} onChange={(value) => set('imageAlt', value)} />
            <div className="sm:col-span-2"><TextField label="Short project description" value={form.description} onChange={(value) => set('description', value)} rows={3} /></div>
            <div className="flex min-w-0 flex-col gap-gutter-xs font-label text-label-md text-on-surface sm:col-span-2">
              Cover image
              <div className="flex flex-wrap items-center gap-gutter-md">
                {form.image && <img src={form.image} alt="Project cover preview" className="h-20 w-32 rounded-sm border border-outline object-cover" />}
                <label className="inline-flex cursor-pointer items-center gap-gutter-xs rounded-sm border border-outline bg-surface-container px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition hover:border-accent hover:text-accent">{uploading ? 'Uploading…' : form.image ? 'Replace image' : 'Upload image'}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" disabled={uploading} onChange={(event) => { uploadImage(event.target.files?.[0], (image) => set('image', image)); event.target.value = '' }} className="sr-only" /></label>
                <span className="font-body text-body-md text-on-surface-variant">PNG, JPG, WEBP, GIF, or AVIF · up to 8 MB</span>
              </div>
            </div>
            <Field label="Technologies (comma separated)" value={(form.technologies || []).join(', ')} onChange={(value) => set('technologies', value.split(',').map((item) => item.trim()).filter(Boolean))} />
            <Field label="Live project URL" value={form.liveUrl} onChange={(value) => set('liveUrl', value)} />
            <Field label="Source code URL" value={form.sourceUrl} onChange={(value) => set('sourceUrl', value)} />
            <Field label="Role" value={form.role} onChange={(value) => set('role', value)} />
            <label className="flex items-center gap-gutter-sm self-end rounded-sm border border-outline bg-surface-container px-gutter-md py-gutter-sm font-label text-label-md text-on-surface"><input type="checkbox" checked={Boolean(form.featured)} onChange={(event) => set('featured', event.target.checked)} className="h-4 w-4 accent-accent" />Feature this project</label>
            <div className="sm:col-span-2"><TextField label="Overview" value={form.overview} onChange={(value) => set('overview', value)} rows={3} /></div>
            <div className="sm:col-span-2"><TextField label="Problem / requirements" value={form.problem} onChange={(value) => set('problem', value)} rows={3} /></div>
            <div className="sm:col-span-2"><TextField label="Responsibilities (one per line)" value={(form.responsibilities || []).join('\n')} onChange={(value) => set('responsibilities', linesToList(value))} rows={4} /></div>
            <div className="sm:col-span-2"><TextField label="Backend & architecture" value={form.backend} onChange={(value) => set('backend', value)} rows={3} /></div>
            <div className="sm:col-span-2"><TextField label="Frontend experience" value={form.frontend} onChange={(value) => set('frontend', value)} rows={3} /></div>
            <div className="sm:col-span-2"><TextField label="Key features (one per line: title | description)" value={(form.features || []).map(({ title, description }) => `${title} | ${description}`).join('\n')} onChange={(value) => set('features', parseFeatureLines(value))} rows={4} /></div>
            <div className="sm:col-span-2 flex flex-col gap-gutter-md">
              <h3 className="font-label text-label-md text-on-surface">Project screenshots</h3>
              {(form.screenshots || []).map((screenshot, index) => <div key={`${screenshot.image}-${index}`} className="grid gap-gutter-sm rounded-md border border-outline bg-surface-container p-gutter-md sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
                {screenshot.image ? <img src={screenshot.image} alt={screenshot.alt || ''} className="h-20 w-32 rounded-sm border border-outline object-cover" /> : <div className="grid h-20 w-32 place-items-center rounded-sm border border-outline text-on-surface-variant"><Icon>image</Icon></div>}
                <div className="flex flex-col gap-gutter-sm"><Field label="Alt text" value={screenshot.alt} onChange={(value) => set('screenshots', form.screenshots.map((item, itemIndex) => itemIndex === index ? { ...item, alt: value } : item))} /><Field label="Caption" value={screenshot.caption} onChange={(value) => set('screenshots', form.screenshots.map((item, itemIndex) => itemIndex === index ? { ...item, caption: value } : item))} /></div>
                <div className="flex gap-gutter-xs"><label className="inline-flex cursor-pointer items-center rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface hover:border-accent hover:text-accent">{screenshot.image ? 'Replace' : 'Upload'}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" disabled={uploading} onChange={(event) => { uploadImage(event.target.files?.[0], (image) => set('screenshots', form.screenshots.map((item, itemIndex) => itemIndex === index ? { ...item, image } : item))); event.target.value = '' }} className="sr-only" /></label><button type="button" aria-label="Remove screenshot" onClick={() => set('screenshots', form.screenshots.filter((_, itemIndex) => itemIndex !== index))} className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-outline text-on-surface-variant hover:border-error hover:text-error"><Icon>delete</Icon></button></div>
              </div>)}
              <button type="button" onClick={() => set('screenshots', [...(form.screenshots || []), { image: '', alt: '', caption: '' }])} className="inline-flex self-start items-center gap-gutter-xs rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface hover:border-accent hover:text-accent"><Icon className="text-body-md">add</Icon>Add screenshot</button>
              <span className="font-body text-body-md text-on-surface-variant">Images are stored in this project’s folder. PNG, JPG, WEBP, GIF, or AVIF · up to 8 MB each.</span>
            </div>
            <div className="sm:col-span-2"><TextField label="Challenges & solutions" value={form.challenges} onChange={(value) => set('challenges', value)} rows={3} /></div>
            <div className="sm:col-span-2"><TextField label="Lessons learned" value={form.lessons} onChange={(value) => set('lessons', value)} rows={3} /></div>
          </div>
          <div className="flex flex-col-reverse justify-end gap-gutter-sm border-t border-outline pt-gutter-lg sm:flex-row">
            <button type="button" onClick={onCancel} className="rounded-sm border border-outline px-gutter-lg py-gutter-md font-label text-label-md text-on-surface transition hover:border-outline-variant">Cancel</button>
            <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-accent px-gutter-lg py-gutter-md font-label text-label-md text-on-accent transition hover:bg-primary-hover"><Icon className="text-body-md">save</Icon>{isEditing ? 'Save project' : 'Create project'}</button>
          </div>
        </form>
      </section>
    </div>
  )
}

function ProjectsTab({ projects, saveProjects }) {
  const [editing, setEditing] = useState(null)
  const [showNew, setShowNew] = useState(false)
  const [error, setError] = useState('')

  async function saveProject(project) {
    const duplicate = projects.some((item) => item.id === project.id && item.id !== editing?.id)
    if (duplicate) {
      setError('A project with that title/URL already exists. Choose a different title.')
      return
    }
    const next = editing
      ? projects.map((item) => item.id === editing.id ? project : project.featured ? { ...item, featured: false } : item)
      : [...projects, { ...project, featured: project.featured, number: project.number || String(projects.length + 1).padStart(2, '0') }]
    try {
      await saveProjects(next)
      setEditing(null)
      setShowNew(false)
      setError('')
    } catch (saveError) {
      setError(saveError.message)
    }
  }

  async function removeProject(project) {
    if (!window.confirm(`Delete “${project.title}”? This cannot be undone.`)) return
    try {
      await saveProjects(projects.filter((item) => item.id !== project.id))
      setError('')
    } catch (saveError) {
      setError(saveError.message)
    }
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <Panel title="Projects" description="Add, edit, remove, and feature the projects displayed on your site." action={<button type="button" onClick={() => setShowNew(true)} className="inline-flex items-center justify-center gap-gutter-xs rounded-sm bg-accent px-gutter-md py-gutter-sm font-label text-label-md text-on-accent transition hover:bg-primary-hover"><Icon className="text-body-md">add</Icon>New project</button>}>
        {error && <div className="mb-gutter-md"><Message kind="error">{error}</Message></div>}
        <div className="flex flex-col gap-gutter-sm">
          {projects.length === 0 && <p className="py-gutter-xl text-center font-body text-body-md text-on-surface-variant">No projects yet. Add your first project.</p>}
          {projects.map((project) => <article key={project.id} className="flex flex-col gap-gutter-md rounded-md border border-outline bg-surface p-gutter-md sm:flex-row sm:items-center">
            <img src={project.image || heroVisual} alt="" onError={handleImageFallback} className="h-24 w-full rounded-sm border border-outline object-cover sm:w-36" />
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-gutter-sm"><h3 className="font-title text-title-md text-on-surface">{project.title}</h3>{project.featured && <span className="rounded-sm border border-accent/30 bg-accent/10 px-gutter-sm py-gutter-xs font-label text-label-sm text-accent">Featured</span>}</div><p className="mt-gutter-xs font-label text-label-md text-on-surface-variant">{project.category} · {(project.technologies || []).join(', ')}</p><p className="mt-gutter-xs line-clamp-2 font-body text-body-md text-on-surface-variant">{project.description}</p></div>
            <div className="flex gap-gutter-sm sm:flex-col"><button type="button" onClick={() => { setEditing(project); setError('') }} className="inline-flex items-center justify-center gap-gutter-xs rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition hover:border-accent hover:text-accent"><Icon className="text-body-md">edit</Icon>Edit</button><button type="button" onClick={() => removeProject(project)} className="inline-flex items-center justify-center gap-gutter-xs rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface-variant transition hover:border-error hover:text-error"><Icon className="text-body-md">delete</Icon>Delete</button></div>
          </article>)}
        </div>
      </Panel>
      {(editing || showNew) && <ProjectEditor project={editing} nextNumber={projects.length + 1} onCancel={() => { setEditing(null); setShowNew(false) }} onSave={saveProject} />}
    </div>
  )
}

function AccountTab({ username, setUsername }) {
  const [form, setForm] = useState({ username, currentPassword: '', newPassword: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setSuccess('')
    try {
      const result = await api.changeCredentials(form)
      setUsername(result.username)
      setForm({ username: result.username, currentPassword: '', newPassword: '' })
      setSuccess('Login details updated successfully.')
    } catch (updateError) {
      setError(updateError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Panel title="Account settings" description="Change the dashboard username or password. Your password is stored as a secure hash, never as plain text.">
      <form onSubmit={submit} className="max-w-2xl space-y-gutter-md">
        <Field label="Username" required autoComplete="username" value={form.username} onChange={(value) => setForm((current) => ({ ...current, username: value }))} />
        <Field label="Current password" type="password" required autoComplete="current-password" value={form.currentPassword} onChange={(value) => setForm((current) => ({ ...current, currentPassword: value }))} />
        <Field label="New password" type="password" required minLength={8} autoComplete="new-password" hint="Use at least 8 characters." value={form.newPassword} onChange={(value) => setForm((current) => ({ ...current, newPassword: value }))} />
        {error && <Message kind="error">{error}</Message>}
        {success && <Message>{success}</Message>}
        <button type="submit" disabled={busy} className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-accent px-gutter-lg py-gutter-md font-label text-label-md text-on-accent transition hover:bg-primary-hover disabled:opacity-60"><Icon className="text-body-md">key</Icon>{busy ? 'Updating…' : 'Update login details'}</button>
      </form>
    </Panel>
  )
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { portfolio, loading, loadError, save } = usePortfolio()
  const [authenticated, setAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [authChecked, setAuthChecked] = useState(false)
  const [activeSection, setActiveSection] = useState('overview')
  const [draftOverride, setDraftOverride] = useState(null)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    let mounted = true
    api.getSession().then((session) => {
      if (!mounted) return
      setAuthenticated(session.authenticated)
      setUsername(session.username || '')
    }).catch(() => {
      if (mounted) setAuthenticated(false)
    }).finally(() => {
      if (mounted) setAuthChecked(true)
    })
    return () => { mounted = false }
  }, [])

  const draft = draftOverride ?? portfolio
  const profile = draft.profile

  function setDraft(update) {
    setDraftOverride((current) => typeof update === 'function' ? update(current ?? portfolio) : update)
  }

  function updateProfile(key, value) {
    setDraft((current) => ({ ...current, profile: { ...current.profile, [key]: value } }))
  }

  const projects = draft.projects || []
  const projectCount = projects.length
  const skillsCount = useMemo(() => (draft.skills || []).reduce((count, item) => count + (item.items?.length || 0), 0), [draft.skills])

  if (!authChecked) return <main className="grid min-h-screen place-items-center bg-surface font-body text-body-md text-on-surface-variant">Checking dashboard access…</main>
  if (!authenticated) return <Navigate to="/admin/login" replace />

  function selectSection(section) {
    setActiveSection(section)
    setMobileNavOpen(false)
    setFeedback('')
    setError('')
  }

  async function saveWholePortfolio() {
    setSaving(true)
    setFeedback('')
    setError('')
    try {
      await save(draft)
      setDraftOverride(null)
      setFeedback('Your portfolio updates are live.')
    } catch (saveError) {
      setError(saveError.message)
    } finally {
      setSaving(false)
    }
  }

  async function saveProjects(nextProjects) {
    setSaving(true)
    setFeedback('')
    setError('')
    try {
      await save({ ...draft, projects: nextProjects })
      setDraftOverride(null)
      setFeedback('Project changes saved and published.')
    } catch (saveError) {
      setError(saveError.message)
      throw saveError
    } finally {
      setSaving(false)
    }
  }

  async function logout() {
    try { await api.logout() } catch { /* Continue to sign-in even if the request has expired. */ }
    setAuthenticated(false)
    navigate('/admin/login', { replace: true })
  }

  const activeLabel = sections.find((item) => item.id === activeSection)?.label || 'Overview'

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface">
      <header className="sticky top-0 z-40 border-b border-outline bg-surface/95 backdrop-blur">
        <div className="flex h-16 items-center justify-between gap-gutter-md px-page-margin lg:px-gutter-xl">
          <div className="flex items-center gap-gutter-sm"><span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-outline bg-surface-container font-headline text-label-sm text-accent">TH</span><div><p className="font-headline text-label-md text-on-surface">Portfolio Control</p><p className="hidden font-label text-label-sm text-on-surface-variant sm:block">Content management</p></div></div>
          <div className="flex items-center gap-gutter-sm sm:gap-gutter-md"><Link to="/" target="_blank" className="hidden items-center gap-gutter-xs rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface-variant transition hover:border-accent hover:text-accent sm:inline-flex"><Icon className="text-body-md">open_in_new</Icon>View site</Link><span className="hidden font-label text-label-md text-on-surface-variant md:inline">{username}</span><button type="button" onClick={logout} className="inline-flex items-center gap-gutter-xs rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition hover:border-error hover:text-error"><Icon className="text-body-md">logout</Icon><span className="hidden sm:inline">Sign out</span></button><button type="button" aria-label="Toggle dashboard navigation" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen((open) => !open)} className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-outline text-on-surface lg:hidden"><Icon>{mobileNavOpen ? 'close' : 'menu'}</Icon></button></div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className={`${mobileNavOpen ? 'block' : 'hidden'} border-b border-outline bg-surface-container-low p-gutter-md lg:block lg:min-h-[calc(100vh-4rem)] lg:border-b-0 lg:border-r lg:p-gutter-lg`}>
          <p className="mb-gutter-sm px-gutter-md font-headline text-label-sm uppercase tracking-widest text-on-surface-variant">Workspace</p>
          <nav aria-label="Dashboard navigation" className="flex gap-gutter-xs overflow-x-auto lg:flex-col">
            {sections.map(({ id, label, icon }) => <button key={id} type="button" onClick={() => selectSection(id)} className={`inline-flex shrink-0 items-center gap-gutter-sm rounded-sm px-gutter-md py-gutter-sm text-left font-label text-label-md transition-colors ${activeSection === id ? 'bg-accent text-on-accent' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'}`}><Icon className="text-body-md">{icon}</Icon>{label}</button>)}
          </nav>
          <div className="mt-gutter-xl hidden rounded-md border border-outline bg-surface p-gutter-md lg:block"><p className="font-label text-label-sm uppercase text-accent">Your site</p><p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">Content is stored locally in SQLite and published immediately when saved.</p></div>
        </aside>

        <main className="min-w-0 px-page-margin py-gutter-xl sm:px-gutter-xl lg:py-section-sm">
          <div className="mb-gutter-lg flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end"><div><p className="font-headline text-label-sm uppercase tracking-widest text-accent">Dashboard / {activeLabel}</p><h1 className="mt-gutter-sm font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">{activeLabel === 'Overview' ? `Good to see you, ${username}.` : activeLabel}</h1></div><Link to="/" target="_blank" className="inline-flex items-center gap-gutter-xs self-start rounded-sm border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition hover:border-accent hover:text-accent sm:hidden"><Icon className="text-body-md">open_in_new</Icon>View site</Link></div>
          {loadError && <div className="mb-gutter-md"><Message kind="error">Portfolio API: {loadError}. Start the server with npm run dev.</Message></div>}
          {error && <div className="mb-gutter-md"><Message kind="error">{error}</Message></div>}
          {feedback && <div className="mb-gutter-md"><Message>{feedback}</Message></div>}
          {loading && <div className="mb-gutter-md"><Message>Loading portfolio data…</Message></div>}

          {activeSection === 'overview' && <div className="flex flex-col gap-gutter-lg">
            <section className="grid gap-gutter-md sm:grid-cols-3">
              {[
                { label: 'Published projects', value: projectCount, icon: 'work' },
                { label: 'Skill tags', value: skillsCount, icon: 'code' },
                { label: 'Page sections', value: 6, icon: 'view_quilt' },
              ].map((stat) => <article key={stat.label} className="rounded-lg border border-outline bg-surface-container-low p-gutter-lg"><div className="flex items-center justify-between"><span className="font-label text-label-md text-on-surface-variant">{stat.label}</span><Icon className="text-title-md text-accent">{stat.icon}</Icon></div><p className="mt-gutter-md font-headline text-headline-lg text-on-surface">{stat.value}</p></article>)}
            </section>
            <Panel title="Quick actions" description="Make a change and publish it directly to the live portfolio.">
              <div className="grid gap-gutter-sm sm:grid-cols-2 lg:grid-cols-3"><button type="button" onClick={() => selectSection('projects')} className="inline-flex items-center justify-between gap-gutter-md rounded-md border border-outline bg-surface p-gutter-md text-left transition hover:border-accent"><span><span className="block font-label text-label-md text-on-surface">Manage projects</span><span className="mt-gutter-xs block font-body text-body-md text-on-surface-variant">Add, edit, feature, or remove work.</span></span><Icon className="text-title-md text-accent">arrow_forward</Icon></button><button type="button" onClick={() => selectSection('content')} className="inline-flex items-center justify-between gap-gutter-md rounded-md border border-outline bg-surface p-gutter-md text-left transition hover:border-accent"><span><span className="block font-label text-label-md text-on-surface">Edit site content</span><span className="mt-gutter-xs block font-body text-body-md text-on-surface-variant">Update profile, contact, skills, and more.</span></span><Icon className="text-title-md text-accent">arrow_forward</Icon></button><button type="button" onClick={() => selectSection('account')} className="inline-flex items-center justify-between gap-gutter-md rounded-md border border-outline bg-surface p-gutter-md text-left transition hover:border-accent"><span><span className="block font-label text-label-md text-on-surface">Secure account</span><span className="mt-gutter-xs block font-body text-body-md text-on-surface-variant">Change your sign-in credentials.</span></span><Icon className="text-title-md text-accent">arrow_forward</Icon></button></div>
            </Panel>
            <Panel title="Recent work" description="Projects currently shown on the homepage." action={<button type="button" onClick={() => selectSection('projects')} className="font-label text-label-md text-accent hover:text-primary-hover">Manage all projects</button>}>
              <div className="flex flex-col gap-gutter-sm">{projects.slice(0, 4).map((project) => <div key={project.id} className="flex items-center gap-gutter-md border-b border-outline py-gutter-sm last:border-b-0"><img src={project.image || heroVisual} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = heroVisual }} alt="" className="h-12 w-16 rounded-sm border border-outline object-cover" /><div className="min-w-0 flex-1"><p className="truncate font-label text-label-md text-on-surface">{project.title}</p><p className="truncate font-body text-body-md text-on-surface-variant">{project.category}</p></div>{project.featured && <span className="rounded-sm border border-accent/30 bg-accent/10 px-gutter-sm py-gutter-xs font-label text-label-sm text-accent">Featured</span>}</div>)}</div>
            </Panel>
          </div>}

          {activeSection === 'content' && <div className="flex flex-col gap-gutter-lg"><CvUploadPanel cvUrl={profile.cvUrl} onUploaded={() => updateProfile('cvUrl', '/api/cv')} onRemoved={() => updateProfile('cvUrl', '')} /><ContentTab draft={draft} setDraft={setDraft} onSave={saveWholePortfolio} saving={saving} /></div>}
          {activeSection === 'projects' && <ProjectsTab projects={projects} saveProjects={saveProjects} />}
          {activeSection === 'account' && <AccountTab username={username} setUsername={setUsername} />}
          <footer className="mt-gutter-xl border-t border-outline pt-gutter-md font-label text-label-sm text-on-surface-variant">Updates save to your SQLite portfolio database and publish immediately.</footer>
        </main>
      </div>
    </div>
  )
}
