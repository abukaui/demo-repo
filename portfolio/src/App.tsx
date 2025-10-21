import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun, Github, Linkedin, Mail, Globe, Code2, Rocket } from 'lucide-react'
import clsx from 'clsx'

type Project = {
  id: string
  title: string
  description: string
  tags: string[]
  link?: string
  repo?: string
}

const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Full‑Stack Task Manager',
    description:
      'CRUD app with JWT auth, REST API, and responsive UI using React + Node.',
    tags: ['react', 'node', 'express', 'mongodb'],
    repo: 'https://github.com/abush/task-manager',
  },
  {
    id: 'p2',
    title: 'Realtime Chat',
    description:
      'WebSocket chat with rooms, typing indicators, and message persistence.',
    tags: ['react', 'socket.io', 'tailwind'],
    repo: 'https://github.com/abush/realtime-chat',
  },
  {
    id: 'p3',
    title: 'Python Data Viz',
    description:
      'Exploratory data analysis toolkit with interactive charts and dashboards.',
    tags: ['python', 'pandas', 'plotly'],
    link: 'https://example.com/demo',
  },
]

const TAGS = ['all', 'react', 'node', 'express', 'mongodb', 'socket.io', 'tailwind', 'python', 'pandas', 'plotly']

function useTheme() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    return document.documentElement.classList.contains('dark')
  })

  const toggle = () => {
    const next = !isDark
    setIsDark(next)
    const root = document.documentElement
    root.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return { isDark, toggle }
}

function useHydrateTheme() {
  useMemo(() => {
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldDark = saved ? saved === 'dark' : prefersDark
    document.documentElement.classList.toggle('dark', shouldDark)
  }, [])
}

function Header({ onToggle, isDark }: { onToggle: () => void; isDark: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[rgb(var(--bg))]/80 backdrop-blur supports-[backdrop-filter]:bg-[rgb(var(--bg))]/60">
      <div className="section flex items-center justify-between py-4">
        <a href="#home" className="font-semibold text-xl">Abush Mengistu</a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#about" className="hover:text-brand">About</a>
          <a href="#skills" className="hover:text-brand">Skills</a>
          <a href="#projects" className="hover:text-brand">Projects</a>
          <a href="#contact" className="hover:text-brand">Contact</a>
        </nav>
        <button aria-label="Toggle theme" className="btn-primary !bg-transparent !text-[rgb(var(--fg))] !shadow-none border border-black/10 hover:border-brand" onClick={onToggle}>
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
          <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="section grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight"
        >
          Hi, I'm Abush Mengistu
        </motion.h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Software Engineering 3rd-year student and full‑stack developer. I love JavaScript and Python.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a className="btn-primary" href="#projects"><Rocket size={18} /> View Projects</a>
          <a className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-black/10 hover:border-brand transition" href="#contact"><Mail size={18} /> Contact</a>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <a className="hover:text-brand" href="https://github.com/abush" target="_blank" rel="noreferrer"><Github /></a>
          <a className="hover:text-brand" href="https://linkedin.com/in/abush" target="_blank" rel="noreferrer"><Linkedin /></a>
          <a className="hover:text-brand" href="mailto:abush@example.com"><Mail /></a>
          <a className="hover:text-brand" href="https://abush.dev" target="_blank" rel="noreferrer"><Globe /></a>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative mx-auto h-56 w-56 sm:h-64 sm:w-64 md:h-80 md:w-80 rounded-full bg-gradient-to-tr from-brand to-purple-500 p-1"
      >
        <div className="h-full w-full rounded-full bg-[rgb(var(--bg))] grid place-content-center text-center">
          <Code2 className="mx-auto" size={48} />
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Full‑Stack Developer</p>
        </div>
      </motion.div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <h2 className="text-2xl font-bold">About</h2>
      <p className="mt-4 text-gray-700 dark:text-gray-300">
        I'm a passionate developer focused on building clean, accessible web applications. I enjoy working across the stack with React, Node, and Python.
      </p>
    </section>
  )
}

function Skills() {
  const skills = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Python', 'Pandas', 'Tailwind CSS']
  return (
    <section id="skills" className="section">
      <h2 className="text-2xl font-bold">Skills</h2>
      <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {skills.map((s) => (
          <li key={s} className="rounded-md border border-black/10 px-3 py-2 text-sm text-gray-800 dark:text-gray-100">
            {s}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Projects() {
  const [activeTag, setActiveTag] = useState<string>('all')
  const filtered = useMemo(() => {
    if (activeTag === 'all') return PROJECTS
    return PROJECTS.filter((p) => p.tags.includes(activeTag))
  }, [activeTag])

  return (
    <section id="projects" className="section">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Projects</h2>
        <div className="flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTag(t)}
              className={clsx(
                'rounded-md border border-black/10 px-3 py-1 text-sm transition',
                activeTag === t ? 'bg-brand text-white' : 'hover:border-brand'
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {filtered.map((p) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-xl border border-black/10 p-5 hover:shadow-lg transition bg-white/70 dark:bg-gray-900/30"
          >
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {p.tags.map((t) => (
                <span key={t} className="rounded-md bg-gray-100 px-2 py-1 dark:bg-gray-800">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer" className="btn-primary"><Github size={16} /> Code</a>
              )}
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-black/10 hover:border-brand transition"><Globe size={16} /> Live</a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="text-2xl font-bold">Contact</h2>
      <p className="mt-4 text-gray-700 dark:text-gray-300">Have an opportunity or idea? Let's talk.</p>
      <form
        className="mt-6 grid gap-3 sm:max-w-md"
        onSubmit={(e) => {
          e.preventDefault()
          const form = e.currentTarget as HTMLFormElement
          const data = Object.fromEntries(new FormData(form).entries())
          alert(`Thanks, ${data.name || 'friend'}! I'll reply soon at ${data.email || 'your email'}.`)
          form.reset()
        }}
      >
        <input name="name" placeholder="Name" className="rounded-md border border-black/10 px-3 py-2" />
        <input name="email" placeholder="Email" type="email" required className="rounded-md border border-black/10 px-3 py-2" />
        <textarea name="message" placeholder="Message" rows={4} className="rounded-md border border-black/10 px-3 py-2" />
        <button className="btn-primary w-fit" type="submit"><Mail size={16} /> Send</button>
      </form>
    </section>
  )
}

export default function App() {
  useHydrateTheme()
  const theme = useTheme()

  return (
    <div>
      <Header onToggle={theme.toggle} isDark={theme.isDark} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="section border-t border-black/5 text-sm text-gray-600 dark:text-gray-400">
        <p>© {new Date().getFullYear()} Abush Mengistu. Built with React and Tailwind.</p>
      </footer>
    </div>
  )
}
