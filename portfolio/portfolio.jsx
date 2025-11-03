/*
README / Instructions

File: Portfolio.jsx (single-file React component)

What this is:
- Modern single-file React component (Tailwind CSS + Framer Motion) for a personal developer portfolio.
- Includes: Hero, About, Skills (animated), Project showcase, Contact form (Formspree), Download Resume button.

How to use:
1. Create a new React app (Vite or Create React App) with Tailwind installed.
   - Vite + React recommended: `npm create vite@latest my-portfolio -- --template react`
   - Install Tailwind following https://tailwindcss.com/docs/guides/vite
2. Install dependencies:
   - `npm install framer-motion`
3. Save this file as `src/components/Portfolio.jsx` and import it in `App.jsx`:
   - `import Portfolio from './components/Portfolio'`
   - `<Portfolio />`
4. Add your resume file to `public/files/B.Gowtham.pdf` so the Download Resume button works.
5. Contact form: replace `YOUR_FORMSPREE_ID` in the `formAction` URL with your Formspree form ID or use another backend endpoint.
   - Example Formspree action: `https://formspree.io/f/mayvlkng`
6. Deploy: Vercel / Netlify / GitHub Pages (build & publish).

Customization notes:
- Swap colors and text in the JSX.
- Add more project cards in the `projects` array.
- To enable email sending without Formspree, replace the form handler with an API route that sends mail via Node/SMTP/SendGrid.

---
*/

import React from 'react'
import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Automated Resume Screening',
    desc: 'ATS-style web app using Python, Django & NLP to parse resumes, rank candidates and export results to Excel.',
    tags: ['Python', 'Django', 'NLP', 'PDF Parsing'],
    demo: '#',
    repo: 'https://github.com/Gowtham18-hash'
  }
]

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      <header className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="text-lg font-semibold">Gowtham B</div>
        <nav className="space-x-4 hidden md:flex items-center">
          <a href="#about" className="hover:underline">About</a>
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <a href="/files/B.Gowtham.pdf" download className="ml-4 inline-block px-4 py-2 rounded-2xl bg-slate-900 text-white">Download Resume</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold">Hi, I’m <span className="text-indigo-600">Gowtham</span></h1>
            <p className="text-lg text-slate-700">I build web applications and automation tools. B.E. Computer Science student passionate about Java, Spring Boot, and NLP-based solutions.</p>
            <div className="flex gap-3 mt-4">
              <a href="/files/B.Gowtham.pdf" download className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-indigo-600 text-white shadow-lg hover:scale-105 transition">Download Resume</a>
              <a href="#contact" className="inline-flex items-center px-5 py-3 rounded-full border border-slate-200 hover:bg-slate-50">Contact me</a>
            </div>
            <div className="mt-6 text-sm text-slate-600">
              <div>📍 Thiruvannamalai, Tamil Nadu</div>
              <div>✉️ gwth2004@gmail.com</div>
              <div>GitHub: <a href="https://github.com/Gowtham18-hash" className="text-indigo-600">Gowtham18-hash</a></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="w-full h-64 md:h-80 rounded-2xl bg-gradient-to-tr from-indigo-50 to-white shadow-xl p-6 flex items-center justify-center">
              <div className="w-40 h-40 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-2xl">GB</div>
            </div>
            <div className="mt-4 text-sm text-slate-600">Junior developer • Open to internships & entry-level roles</div>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mt-16 bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-semibold">About me</h2>
          <p className="mt-3 text-slate-700 leading-relaxed">I completed my B.E. in Computer Science from Government College of Engineering, Bargur (Anna University). I enjoy building practical web applications and automation tools — especially those that make data processing easier using NLP. I have hands-on experience with Java, Spring Boot, HTML/CSS/JS, Python (for projects), and MySQL.</p>

          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div>
              <strong>Education</strong>
              <div className="text-sm text-slate-600">B.E - Computer Science and Engineering, Govt College of Engineering, Bargur (2021 - 2025)</div>
            </div>
            <div>
              <strong>Interests</strong>
              <div className="text-sm text-slate-600">Android development, Open source contribution, NLP</div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mt-10">
          <h3 className="text-xl font-semibold">Skills</h3>
          <div className="mt-4 grid sm:grid-cols-2 gap-6">
            <Skill name="Java" level={80} />
            <Skill name="Spring Boot" level={70} />
            <Skill name="HTML / CSS / JS" level={75} />
            <Skill name="Python / NLP" level={65} />
            <Skill name="MySQL" level={70} />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mt-10">
          <h3 className="text-xl font-semibold">Projects</h3>
          <div className="mt-4 grid sm:grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <motion.div key={p.title} className="bg-white p-5 rounded-2xl shadow" whileHover={{ y: -6 }}>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold">{p.title}</h4>
                    <p className="text-sm text-slate-600 mt-2">{p.desc}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map(t => (
                        <span key={t} className="text-xs px-2 py-1 bg-slate-100 rounded-full">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm text-slate-400">
                    <a href={p.repo} target="_blank" rel="noreferrer" className="block">Repo</a>
                    <a href={p.demo} target="_blank" rel="noreferrer" className="block mt-2">Demo</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-12 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold">Contact</h3>
          <p className="text-sm text-slate-600 mt-2">Send me a message — I usually reply within a few days.</p>

          <form className="mt-4 grid gap-3 sm:grid-cols-2" action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">
            <input type="text" name="name" placeholder="Your name" required className="p-3 border rounded-lg" />
            <input type="email" name="email" placeholder="Your email" required className="p-3 border rounded-lg" />
            <input type="text" name="subject" placeholder="Subject" className="p-3 border rounded-lg sm:col-span-2" />
            <textarea name="message" placeholder="Message" rows={5} required className="p-3 border rounded-lg sm:col-span-2" />
            <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-indigo-600 text-white">Send Message</button>
          </form>

        </section>

        <footer className="mt-10 text-center text-sm text-slate-500">© {new Date().getFullYear()} Gowtham B — Built with ❤️</footer>
      </main>
    </div>
  )
}

function Skill({ name, level = 60 }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm">
      <div className="flex items-center justify-between">
        <strong>{name}</strong>
        <span className="text-sm text-slate-500">{level}%</span>
      </div>
      <div className="mt-3 bg-slate-100 rounded-full h-3 overflow-hidden">
        <motion.div initial={{ width: 0 }} whileInView={{ width: `${level}%` }} transition={{ duration: 0.8 }} className="h-3 rounded-full bg-indigo-600" />
      </div>
    </div>
  )
}
