import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { usePortfolio } from './data/PortfolioContext.jsx'
import heroVisual from './assets/hero.png'

const navLinks = [['Home', '/#home'], ['About', '/#about'], ['Projects', '/#projects'], ['Skills', '/#skills'], ['Contact', '/#contact']]

function handleImageFallback(event) {
  event.currentTarget.onerror = null
  event.currentTarget.src = heroVisual
}

function Icon({ children, className = 'text-body-lg' }) {
  return <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
}

function Header({ profile }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-outline bg-surface">
      <div className="mx-auto flex h-16 max-w-300 items-center justify-between gap-gutter-md px-page-margin lg:h-20 lg:gap-gutter-lg">
        <Link to="/#home" onClick={() => setMenuOpen(false)} className="group inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-outline bg-surface-container font-headline text-label-sm text-accent transition-colors group-hover:border-accent lg:h-9 lg:w-9">{profile.initials || profile.name.slice(0, 2).toUpperCase()}</span><span className="font-headline text-title-md tracking-tight text-on-surface">{profile.name}</span></Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-gutter-xl lg:flex">{navLinks.map(([label, href], index) => <Link key={label} to={href} className={`font-label text-label-lg transition-colors hover:text-accent ${index === 2 ? 'text-accent' : 'text-on-surface-variant'}`}>{label}</Link>)}</nav>
        <div className="flex items-center gap-gutter-sm">{profile.cvUrl && <a href="/api/cv" download className="hidden items-center gap-gutter-sm rounded-sm border border-outline bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface transition hover:border-accent hover:text-accent lg:inline-flex"><Icon>download</Icon>Download CV</a>}<button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-outline bg-surface-container-low text-on-surface hover:border-accent hover:text-accent lg:hidden"><Icon className="text-title-md">{menuOpen ? 'close' : 'menu'}</Icon></button></div>
      </div>
      {menuOpen && <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md border-t border-outline bg-surface-container-low px-page-margin py-gutter-lg lg:hidden">{navLinks.map(([label, href]) => <Link key={label} to={href} onClick={() => setMenuOpen(false)} className="py-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-accent">{label}</Link>)}{profile.cvUrl && <a href="/api/cv" download className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-outline bg-surface-container px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface"><Icon>download</Icon>Download CV</a>}</nav>}
    </header>
  )
}

function Eyebrow({ children }) {
  return <span className="font-headline text-label-sm uppercase text-accent">{children}</span>
}

function SectionHeading({ eyebrow, children }) {
  return <div className="flex flex-col gap-gutter-sm lg:col-span-4"><Eyebrow>{eyebrow}</Eyebrow><h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface lg:text-headline-md">{children}</h2></div>
}

function DetailHeader({ project }) {
  return (
    <section className="mx-auto flex max-w-300 flex-col gap-gutter-xl px-page-margin pb-gutter-xl pt-gutter-xl lg:pt-gutter-2xl">
      <Link to="/#projects" className="inline-flex self-start items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant transition-colors hover:text-accent"><Icon>arrow_back</Icon><span>Back to Selected Work</span></Link>
      <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:items-end lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md lg:col-span-8"><Eyebrow>Case Study {project.number} / {project.category}</Eyebrow><h1 className="font-headline text-headline-lg-mobile text-balance text-on-surface lg:text-headline-lg">{project.title}</h1><p className="max-w-prose font-body text-body-md text-pretty text-on-surface-variant lg:text-body-lg">{project.description}</p></div>
        <div className="flex flex-wrap gap-gutter-sm lg:col-span-4 lg:justify-end"><a href={project.liveUrl || '#live-demo'} className="inline-flex items-center justify-center gap-gutter-xs rounded-sm bg-accent px-gutter-md py-gutter-sm font-label text-label-lg text-on-accent transition-colors hover:bg-primary-hover"><span>Live Project</span><Icon className="text-body-md">arrow_outward</Icon></a><a href={project.sourceUrl || '#source-code'} className="inline-flex items-center justify-center gap-gutter-xs rounded-sm border border-outline bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface transition-colors hover:border-accent hover:text-accent"><span>Source Code</span><Icon className="text-body-md">code</Icon></a></div>
      </div>
      <dl className="grid grid-cols-1 gap-gutter-md border-y border-outline py-gutter-lg sm:grid-cols-2 lg:grid-cols-3 lg:gap-gutter-lg">{[['My Role', project.role || 'Full-Stack Product Engineer'], ['Category', project.category], ['Core Stack', (project.technologies || []).join(', ')]].map(([label, value]) => <div key={label} className="flex flex-col gap-gutter-xs"><dt className="font-headline text-label-sm uppercase text-on-surface-variant">{label}</dt><dd className="font-body text-body-md text-on-surface">{value}</dd></div>)}</dl>
      <div className="aspect-16/10 overflow-hidden rounded-lg border border-outline bg-surface-container-low sm:aspect-video"><img src={project.image || heroVisual} alt={project.imageAlt || project.title} className="h-full w-full object-cover" onError={handleImageFallback} /></div>
    </section>
  )
}

function ContextSection({ project }) {
  return (
    <section className="border-t border-outline bg-surface-container-low py-section-sm lg:py-section-lg"><div className="mx-auto grid max-w-300 grid-cols-1 gap-gutter-lg px-page-margin lg:grid-cols-12 lg:gap-gutter-2xl">
      <SectionHeading eyebrow="01 / Context">Project Overview &amp; Problem</SectionHeading>
      <div className="flex flex-col gap-gutter-lg lg:col-span-8 lg:gap-gutter-xl"><div className="flex flex-col gap-gutter-sm"><h3 className="font-title text-title-md text-on-surface">Project Overview</h3><p className="font-body text-body-md text-pretty text-on-surface-variant">{project.overview || project.description}</p></div><div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-lg"><h3 className="font-title text-title-md text-on-surface">Problem &amp; Requirements</h3><p className="font-body text-body-md text-pretty text-on-surface-variant">{project.problem || 'The project required a clear, reliable digital experience that helps users complete their work while giving administrators an easy way to maintain accurate content.'}</p></div><div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-lg"><h3 className="font-title text-title-md text-on-surface">My Role &amp; Responsibilities</h3>{project.responsibilities?.length ? <ul className="flex list-disc flex-col gap-gutter-sm pl-gutter-lg font-body text-body-md text-on-surface-variant">{project.responsibilities.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}</ul> : <p className="font-body text-body-md text-pretty text-on-surface-variant">{project.role || 'Full-Stack Product Engineer'}</p>}</div></div>
    </div></section>
  )
}

function ArchitectureSection({ project }) {
  return (
    <section className="border-t border-outline py-section-sm lg:py-section-lg"><div className="mx-auto grid max-w-300 grid-cols-1 gap-gutter-lg px-page-margin lg:grid-cols-12 lg:gap-gutter-2xl">
      <SectionHeading eyebrow="02 / Architecture">Technical Architecture &amp; Features</SectionHeading>
      <div className="flex flex-col gap-gutter-lg lg:col-span-8 lg:gap-gutter-xl"><div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:gap-gutter-lg"><article className="flex flex-col gap-gutter-sm rounded-lg border border-outline bg-surface-container-low p-gutter-lg lg:p-gutter-xl"><h3 className="font-title text-title-md text-on-surface">Backend &amp; API</h3><p className="font-body text-body-md text-pretty text-on-surface-variant">{project.backend || `The ${project.technologies?.slice(0, 2).join(' and ') || 'application'} stack powers the project's core workflows with a maintainable, reliable architecture.`}</p></article><article className="flex flex-col gap-gutter-sm rounded-lg border border-outline bg-surface-container-low p-gutter-lg lg:p-gutter-xl"><h3 className="font-title text-title-md text-on-surface">Frontend Experience</h3><p className="font-body text-body-md text-pretty text-on-surface-variant">{project.frontend || `A responsive interface built around ${project.technologies?.[1] || 'modern web technologies'}, designed to make the project's key workflows straightforward across devices.`}</p></article></div>
        {project.features?.length > 0 && <div className="flex flex-col gap-gutter-md"><h3 className="font-title text-title-md text-on-surface">Key Features</h3><div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">{project.features.map(({ title, description }, index) => <article key={`${title}-${index}`} className="flex flex-col gap-gutter-xs rounded-md border border-outline bg-surface-container-low p-gutter-lg"><span className="font-headline text-label-sm uppercase text-accent">{String(index + 1).padStart(2, '0')}</span><h4 className="font-label text-label-lg text-on-surface">{title}</h4><p className="font-body text-body-md text-on-surface-variant">{description}</p></article>)}</div></div>}
      </div>
    </div></section>
  )
}

function VisualsSection({ project }) {
  const screenshots = project.screenshots?.length ? project.screenshots : [{ image: project.image, alt: project.imageAlt || project.title, caption: project.title }]
  return (
    <section className="border-t border-outline bg-surface-container-low py-section-sm lg:py-section-lg"><div className="mx-auto flex max-w-300 flex-col gap-gutter-lg px-page-margin lg:gap-gutter-xl"><div className="flex flex-col gap-gutter-sm"><Eyebrow>03 / Visuals</Eyebrow><h2 className="font-headline text-headline-lg-mobile text-on-surface lg:text-headline-md">Selected Screenshots</h2></div><div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-2 lg:gap-gutter-lg">{screenshots.map(({ image, alt, caption }, index) => <figure key={`${caption}-${index}`} className="flex flex-col gap-gutter-sm rounded-lg border border-outline bg-surface p-gutter-sm sm:p-gutter-md"><div className="aspect-16/10 overflow-hidden rounded-md border border-outline"><img src={image || project.image || heroVisual} alt={alt || project.title} loading="lazy" className="h-full w-full object-cover" onError={handleImageFallback} /></div><figcaption className="font-label text-label-md text-on-surface-variant">{caption || project.title}</figcaption></figure>)}</div></div></section>
  )
}

function ReflectionSection({ project, nextProject }) {
  return (
    <section className="border-t border-outline py-section-sm lg:py-section-lg"><div className="mx-auto grid max-w-300 grid-cols-1 gap-gutter-lg px-page-margin lg:grid-cols-12 lg:gap-gutter-2xl"><SectionHeading eyebrow="04 / Reflection">Challenges &amp; Lessons Learned</SectionHeading><div className="flex flex-col gap-gutter-lg lg:col-span-8 lg:gap-gutter-xl"><div className="flex flex-col gap-gutter-sm"><h3 className="font-title text-title-md text-on-surface">Challenges &amp; Solutions</h3><p className="font-body text-body-md text-pretty text-on-surface-variant">{project.challenges || 'Planning the right data model and workflows required balancing flexibility with a clear, maintainable implementation.'}</p></div><div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-lg"><h3 className="font-title text-title-md text-on-surface">Lessons Learned</h3><p className="font-body text-body-md text-pretty text-on-surface-variant">{project.lessons || 'Starting with the real user needs helped shape a simpler product experience and a more maintainable technical foundation.'}</p></div><Link to={nextProject ? `/projects/${nextProject.id}` : '/#projects'} className="group flex items-center justify-between gap-gutter-md rounded-lg border border-outline bg-surface-container-low p-gutter-lg transition-colors duration-card-hover hover:border-accent hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-gutter-xl"><div className="flex min-w-0 flex-col gap-gutter-xs"><span className="font-headline text-label-sm uppercase text-on-surface-variant">{nextProject ? 'Next Project' : 'Back to Selected Work'}</span><h3 className="font-title text-title-md text-on-surface transition-colors group-hover:text-accent lg:text-title-lg">{nextProject?.title || 'Selected Projects'}</h3><p className="font-body text-body-md text-on-surface-variant">{nextProject?.category || 'Explore more of my work'}</p></div><Icon className="shrink-0 text-headline-md text-on-surface-variant transition-colors group-hover:text-accent">arrow_forward</Icon></Link></div></div></section>
  )
}

function Footer({ profile }) {
  return (
    <footer className="border-t border-outline bg-surface py-gutter-xl"><div className="mx-auto flex max-w-300 flex-col gap-gutter-md px-page-margin md:flex-row md:items-center md:justify-between md:gap-gutter-lg"><div className="flex items-center justify-between gap-gutter-md"><div className="flex flex-col gap-gutter-xs"><span className="font-headline text-title-md text-on-surface">{profile.name}</span><span className="font-label text-label-md text-on-surface-variant md:hidden">{profile.role}</span><span className="hidden font-label text-label-md text-on-surface-variant md:inline">{profile.footerTagline}</span></div><button type="button" aria-label="Back to top" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-outline bg-surface-container-low text-on-surface transition-colors hover:border-accent hover:bg-surface-container hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon className="text-title-md">arrow_upward</Icon></button></div><div className="flex items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-sm md:justify-end md:gap-gutter-lg md:border-0 md:pt-0"><div className="flex items-center gap-gutter-md md:gap-gutter-lg"><a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-label text-label-md text-on-surface-variant transition-colors hover:text-accent">GitHub</a><a href={profile.linkedIn} target="_blank" rel="noopener noreferrer" className="font-label text-label-md text-on-surface-variant transition-colors hover:text-accent">LinkedIn</a></div><span className="font-label text-label-md text-on-surface-variant">{profile.footerCopyright}</span><button type="button" aria-label="Back to top" className="hidden h-10 w-10 items-center justify-center rounded-sm border border-outline bg-surface-container-low text-on-surface transition-colors hover:border-accent hover:bg-surface-container hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:inline-flex" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon className="text-title-md">arrow_upward</Icon></button></div></div></footer>
  )
}

export default function ProjectDetails() {
  const { projectId } = useParams()
  const { portfolio, loading } = usePortfolio()
  const projects = portfolio.projects || []
  const projectIndex = projects.findIndex((item) => item.id === projectId)
  const project = projects[projectIndex]
  const nextProject = projects[projectIndex + 1]

  useEffect(() => {
    if (project) document.title = `${project.title} — Case Study | ${portfolio.profile.name}`
  }, [project, portfolio.profile.name])

  if (loading) return <main className="min-h-screen bg-surface px-page-margin py-section-sm font-body text-body-md text-on-surface-variant">Loading project…</main>
  if (!project) return <main className="flex min-h-screen flex-col items-center justify-center gap-gutter-md bg-surface px-page-margin text-center"><h1 className="font-headline text-headline-lg-mobile text-on-surface">Project not found</h1><Link to="/#projects" className="font-label text-label-lg text-accent hover:text-primary-hover">Back to selected work</Link></main>

  return <div className="min-h-screen overflow-x-hidden bg-surface font-body text-on-surface antialiased selection:bg-accent selection:text-on-accent"><Header profile={portfolio.profile} /><main><DetailHeader project={project} /><ContextSection project={project} /><ArchitectureSection project={project} /><VisualsSection project={project} /><ReflectionSection project={project} nextProject={nextProject} /></main><Footer profile={portfolio.profile} /></div>
}
