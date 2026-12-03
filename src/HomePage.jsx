import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import heroVisual from './assets/hero.png'
import { usePortfolio } from './data/PortfolioContext.jsx'

const navLinks = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

function handleImageFallback(event) {
  event.currentTarget.onerror = null
  event.currentTarget.src = heroVisual
}

function Icon({ children, className = 'text-body-lg' }) {
  return <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
}

function Header({ profile }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const initials = profile.initials || profile.name.slice(0, 2).toUpperCase()

  return (
    <header className="sticky top-0 z-50 border-b border-outline bg-surface">
      <div className="mx-auto flex h-16 max-w-300 items-center justify-between gap-gutter-md px-page-margin lg:h-20 lg:gap-gutter-lg">
        <a href="#home" onClick={() => setMenuOpen(false)} className="group inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-outline bg-surface-container font-headline text-label-sm text-accent transition-colors group-hover:border-accent lg:h-9 lg:w-9">{initials}</span>
          <span className="font-headline text-title-md tracking-tight text-on-surface">{profile.name}</span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-gutter-xl lg:flex">
          {navLinks.map(([label, href], index) => <a key={label} href={href} className={`font-label text-label-lg transition-colors duration-state-change hover:text-accent ${index === 0 ? 'text-on-surface' : 'text-on-surface-variant'}`}>{label}</a>)}
          <Link to="/admin" className="font-label text-label-lg text-on-surface-variant transition-colors duration-state-change hover:text-accent">Dashboard</Link>
        </nav>
        <div className="flex items-center gap-gutter-sm">
          {profile.cvUrl && <a href="/api/cv" download className="hidden items-center justify-center gap-gutter-sm rounded-sm border border-outline bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface transition-colors duration-state-change hover:border-accent hover:bg-surface-container hover:text-accent lg:inline-flex"><Icon>download</Icon><span>Download CV</span></a>}
          <button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-outline bg-surface-container-low text-on-surface transition-colors hover:border-accent hover:text-accent lg:hidden" onClick={() => setMenuOpen((open) => !open)}><Icon className="text-title-md">{menuOpen ? 'close' : 'menu'}</Icon></button>
        </div>
      </div>
      {menuOpen && <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md border-t border-outline bg-surface-container-low px-page-margin py-gutter-lg lg:hidden">
        {navLinks.map(([label, href]) => <a key={label} href={href} className="py-gutter-xs font-label text-label-lg text-on-surface-variant transition-colors hover:text-accent" onClick={() => setMenuOpen(false)}>{label}</a>)}
        <Link to="/admin" className="py-gutter-xs font-label text-label-lg text-on-surface-variant transition-colors hover:text-accent" onClick={() => setMenuOpen(false)}>Dashboard</Link>
        {profile.cvUrl && <a href="/api/cv" download className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-outline bg-surface-container px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface" onClick={() => setMenuOpen(false)}><Icon>download</Icon><span>Download CV</span></a>}
      </nav>}
    </header>
  )
}

function SectionEyebrow({ children }) {
  return <span className="font-headline text-label-sm uppercase text-accent">{children}</span>
}

function Hero({ profile }) {
  return (
    <section id="home" className="mx-auto max-w-300 px-page-margin pb-section-sm pt-gutter-xl lg:pb-section-lg lg:pt-gutter-2xl">
      <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
        <div className="flex flex-col items-start gap-gutter-md lg:col-span-7 lg:gap-gutter-lg">
          <span role="status" className="inline-flex items-center gap-gutter-sm rounded-full border border-outline bg-surface-container-low px-gutter-md py-gutter-xs text-accent"><span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" /><span className="font-headline text-label-sm uppercase">{profile.availability}</span></span>
          <div className="flex flex-col gap-gutter-md">
            <p className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">{profile.role}</p>
            <h1 className="font-display text-display-lg-mobile text-balance text-on-surface lg:text-display-lg">{profile.heroTitle}</h1>
          </div>
          <p className="max-w-prose font-body text-body-md text-pretty text-on-surface-variant lg:text-body-lg">{profile.heroDescription}</p>
          <div className="flex w-full flex-col gap-gutter-sm pt-gutter-xs lg:w-auto lg:flex-row lg:items-center lg:gap-gutter-md">
            <a href="#projects" className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-accent px-gutter-lg py-gutter-md font-label text-label-lg text-on-accent transition-colors duration-state-change hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"><span>Explore My Work</span><Icon>arrow_forward</Icon></a>
            <a href="#contact" className="inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-outline bg-surface-container-low px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface transition-colors duration-state-change hover:border-outline-variant hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Let&apos;s Talk</a>
          </div>
        </div>
        <figure className="rounded-lg border border-outline bg-surface-container-low p-gutter-sm lg:col-span-5 lg:p-gutter-md">
          <div className="aspect-square overflow-hidden rounded-md border border-outline bg-surface"><img src={profile.heroImage || heroVisual} alt={profile.heroImageAlt || ''} className="h-full w-full object-cover" onError={handleImageFallback} /></div>
          <figcaption className="flex items-center justify-between gap-gutter-sm px-gutter-xs pt-gutter-sm lg:pt-gutter-md"><span className="font-headline text-label-sm uppercase text-on-surface-variant">{profile.heroCaption}</span><span className="font-headline text-label-sm tabular-nums text-accent">00 / Index</span></figcaption>
        </figure>
      </div>
    </section>
  )
}

function About({ about }) {
  return (
    <section id="about" className="border-t border-outline bg-surface-container-low py-section-sm lg:py-section-lg">
      <div className="mx-auto max-w-300 px-page-margin">
        <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-2xl">
          <div className="flex flex-col gap-gutter-sm lg:col-span-5 lg:gap-gutter-md"><SectionEyebrow>01 / About</SectionEyebrow><h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface lg:text-headline-lg">{about.title}</h2></div>
          <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:gap-gutter-xl">
            <div className="flex max-w-prose flex-col gap-gutter-md"><p className="font-body text-body-md text-pretty text-on-surface lg:text-body-lg">{about.introduction}</p><p className="font-body text-body-md text-pretty text-on-surface-variant">{about.description}</p></div>
            <div className="grid grid-cols-1 border-t border-outline sm:grid-cols-2">{about.strengths.map(({ title, icon }, index) => <div key={`${title}-${index}`} className={`flex items-center justify-between gap-gutter-sm border-b border-outline py-gutter-md ${index % 2 === 0 ? 'sm:pr-gutter-lg' : 'sm:pl-gutter-lg'}`}><span className="font-label text-label-lg text-on-surface">{title}</span><Icon className="text-body-lg text-accent">{icon}</Icon></div>)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TechnologyBadges({ items }) {
  return <div className="flex flex-wrap gap-gutter-xs lg:gap-gutter-sm">{items.map((item, index) => <span key={`${item}-${index}`} className="inline-flex items-center rounded-sm border border-outline bg-surface-container px-gutter-sm py-gutter-xs font-label text-label-md text-on-surface-variant">{item}</span>)}</div>
}

function ProjectCard({ project }) {
  const cardLayout = project.featured ? 'lg:col-span-12 lg:grid-cols-12 lg:items-center' : 'lg:col-span-6'
  return (
    <article className={`group flex flex-col gap-gutter-md rounded-lg border border-outline bg-surface-container-low p-gutter-md transition-colors duration-card-hover ease-card-hover hover:border-outline-variant hover:bg-surface-container lg:gap-gutter-lg lg:p-gutter-lg ${cardLayout}`}>
      <div className={`aspect-16/10 overflow-hidden rounded-md border border-outline bg-surface-container ${project.featured ? 'lg:col-span-7' : ''}`}><img src={project.image || heroVisual} alt={project.imageAlt || project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-[1.03]" onError={handleImageFallback} /></div>
      <div className={`flex h-full flex-col justify-between gap-gutter-lg ${project.featured ? 'lg:col-span-5' : ''}`}>
        <div className="flex flex-col gap-gutter-md"><div className="flex items-center justify-between gap-gutter-sm"><span className="font-headline text-label-sm uppercase text-accent">{project.category}</span><span className="font-headline text-label-sm tabular-nums text-on-surface-variant">Project {project.number}</span></div><h3 className="font-title text-title-md text-on-surface lg:text-title-lg">{project.title}</h3><p className="font-body text-body-md text-pretty text-on-surface-variant">{project.description}</p><TechnologyBadges items={project.technologies || []} /></div>
        <footer className="flex items-center justify-between border-t border-outline pt-gutter-md"><Link to={`/projects/${project.id}`} className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-accent transition-colors duration-state-change hover:text-primary-hover"><span>View Case Study</span><Icon>arrow_outward</Icon></Link></footer>
      </div>
    </article>
  )
}

function Projects({ projects }) {
  return (
    <section id="projects" className="border-t border-outline py-section-sm lg:py-section-lg"><div className="mx-auto flex max-w-300 flex-col gap-gutter-xl px-page-margin lg:gap-gutter-2xl">
      <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12"><div className="flex flex-col gap-gutter-sm lg:col-span-7 lg:gap-gutter-md"><SectionEyebrow>02 / Selected Work</SectionEyebrow><h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface lg:text-headline-lg">Things I&apos;ve built.</h2></div><p className="font-body text-body-md text-pretty text-on-surface-variant lg:col-span-5">A selection of projects that reflect my engineering approach, technical skills, and interest in solving real-world problems.</p></div>
      <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
    </div></section>
  )
}

function Skills({ skills }) {
  return (
    <section id="skills" className="border-t border-outline bg-surface-container-low py-section-sm lg:py-section-lg"><div className="mx-auto flex max-w-300 flex-col gap-gutter-lg px-page-margin lg:gap-gutter-2xl">
      <div className="flex max-w-2xl flex-col gap-gutter-sm lg:gap-gutter-md"><SectionEyebrow>03 / Expertise</SectionEyebrow><h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface lg:text-headline-lg">My technical toolkit.</h2></div>
      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3 lg:gap-gutter-lg">{skills.map(({ title, items, wide }) => <article key={title} className={`flex flex-col gap-gutter-sm rounded-lg border border-outline bg-surface p-gutter-md md:p-gutter-lg lg:gap-gutter-md lg:p-gutter-xl ${wide ? 'md:col-span-2' : ''}`}><h3 className="font-title text-title-md text-on-surface">{title}</h3><TechnologyBadges items={items} /></article>)}</div>
    </div></section>
  )
}

function Approach({ principles }) {
  return (
    <section id="approach" className="border-t border-outline py-section-sm lg:py-section-lg"><div className="mx-auto flex max-w-300 flex-col gap-gutter-lg px-page-margin lg:gap-gutter-2xl">
      <div className="flex max-w-3xl flex-col gap-gutter-sm lg:gap-gutter-md"><SectionEyebrow>04 / How I Think</SectionEyebrow><h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface lg:text-headline-lg">Understand the problem. Design the solution. Build with purpose.</h2></div>
      <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-3 lg:gap-gutter-lg">{principles.map(({ title, description }, index) => <article key={`${title}-${index}`} className="flex h-full flex-col gap-gutter-sm rounded-lg border border-outline bg-surface-container-low p-gutter-lg lg:gap-gutter-md lg:p-gutter-xl"><header className="flex items-center justify-between gap-gutter-sm"><h3 className="font-title text-title-md text-on-surface">{title}</h3><span className="font-headline text-label-sm tabular-nums text-accent">{String(index + 1).padStart(2, '0')}</span></header><p className="font-body text-body-md text-pretty text-on-surface-variant">{description}</p></article>)}</div>
    </div></section>
  )
}

function Contact({ profile }) {
  const links = [
    ['LinkedIn', profile.linkedIn],
    ['GitHub', profile.github],
  ].filter(([, href]) => href)
  return (
    <section id="contact" className="border-t border-outline bg-surface-container-low py-section-sm lg:py-section-lg"><div className="mx-auto max-w-300 px-page-margin">
      <div className="flex flex-col justify-between gap-gutter-lg rounded-md border border-outline bg-surface p-gutter-lg lg:flex-row lg:items-end lg:gap-gutter-2xl lg:rounded-xl lg:p-gutter-2xl">
        <div className="flex max-w-2xl flex-col gap-gutter-md"><SectionEyebrow>Get in touch</SectionEyebrow><h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface lg:text-headline-lg">Have an interesting idea? Let&apos;s build something meaningful.</h2><p className="font-body text-body-md text-pretty text-on-surface-variant lg:text-body-lg">I&apos;m always interested in meaningful projects, new opportunities, and conversations with people who enjoy building great products.</p></div>
        <div className="flex flex-col items-start gap-gutter-md lg:items-end"><a href={`mailto:${profile.email}`} className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-sm bg-accent px-gutter-lg py-gutter-md font-label text-label-lg text-on-accent transition-colors duration-state-change hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:w-auto"><Icon>mail</Icon><span>Send an Email</span></a><div className="grid w-full grid-cols-2 gap-gutter-sm lg:flex lg:w-auto lg:flex-wrap lg:items-center">{links.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-gutter-xs rounded-sm border border-outline bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition-colors duration-state-change hover:border-accent hover:text-accent lg:w-auto lg:justify-start lg:text-label-lg"><span>{label}</span><Icon className="text-body-md">arrow_outward</Icon></a>)}{profile.cvUrl && <a href="/api/cv" download className="col-span-2 inline-flex w-full items-center justify-center gap-gutter-xs rounded-sm border border-outline bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition-colors duration-state-change hover:border-accent hover:text-accent lg:col-span-1 lg:w-auto lg:text-label-lg"><Icon className="text-body-md">download</Icon><span>Download CV</span></a>}</div></div>
      </div>
    </div></section>
  )
}

function Footer({ profile }) {
  return (
    <footer className="border-t border-outline bg-surface py-gutter-xl"><div className="mx-auto flex max-w-300 flex-col gap-gutter-md px-page-margin md:flex-row md:items-center md:justify-between md:gap-gutter-lg">
      <div className="flex items-center justify-between gap-gutter-md"><div className="flex flex-col gap-gutter-xs"><span className="font-headline text-title-md text-on-surface">{profile.name}</span><span className="font-label text-label-md text-on-surface-variant md:hidden">{profile.role}</span><span className="hidden font-label text-label-md text-on-surface-variant md:inline">{profile.footerTagline}</span></div><button type="button" aria-label="Back to top" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-outline bg-surface-container-low text-on-surface transition-colors hover:border-accent hover:bg-surface-container hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon className="text-title-md">arrow_upward</Icon></button></div>
      <div className="flex items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-sm md:justify-end md:gap-gutter-lg md:border-0 md:pt-0"><div className="flex items-center gap-gutter-md md:gap-gutter-lg"><a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-label text-label-md text-on-surface-variant transition-colors hover:text-accent">GitHub</a><a href={profile.linkedIn} target="_blank" rel="noopener noreferrer" className="font-label text-label-md text-on-surface-variant transition-colors hover:text-accent">LinkedIn</a></div><span className="font-label text-label-md text-on-surface-variant">{profile.footerCopyright}</span><button type="button" aria-label="Back to top" className="hidden h-10 w-10 items-center justify-center rounded-sm border border-outline bg-surface-container-low text-on-surface transition-colors hover:border-accent hover:bg-surface-container hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:inline-flex" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon className="text-title-md">arrow_upward</Icon></button></div>
    </div></footer>
  )
}

export default function HomePage() {
  const { portfolio } = usePortfolio()
  const { profile, about, projects, skills, principles } = portfolio

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`
  }, [profile.name, profile.role])

  return (
    <div className="min-h-screen overflow-x-hidden bg-surface font-body text-on-surface antialiased selection:bg-accent selection:text-on-accent">
      <Header profile={profile} />
      <main><Hero profile={profile} /><About about={about} /><Projects projects={projects} /><Skills skills={skills} /><Approach principles={principles} /><Contact profile={profile} /></main>
      <Footer profile={profile} />
    </div>
  )
}
