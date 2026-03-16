import { useEffect, useMemo, useRef, useState } from 'react'

function App() {
  const [visibleSections, setVisibleSections] = useState({})
  const [metricsStarted, setMetricsStarted] = useState(false)
  const [metricValues, setMetricValues] = useState({
    donations: 0,
    mentorship: 0,
    skillboxes: 0,
    certifications: 0,
  })

  const sectionRefs = useRef([])
  const metricsRef = useRef(null)

  const metrics = useMemo(
    () => [
      { key: 'donations', label: 'Coffee Donations Converted', value: 14280, suffix: '+' },
      { key: 'mentorship', label: 'Mentorship Hours Delivered', value: 3920, suffix: 'h' },
      { key: 'skillboxes', label: 'Active Skill Boxes', value: 118, suffix: '' },
      { key: 'certifications', label: 'Students Completing Certifications', value: 764, suffix: '+' },
    ],
    [],
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('data-section-id')
            if (sectionId) {
              setVisibleSections((prev) => ({ ...prev, [sectionId]: true }))
            }
          }
        })
      },
      { threshold: 0.2 },
    )

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setMetricsStarted(true)
          }
        })
      },
      { threshold: 0.35 },
    )

    if (metricsRef.current) {
      observer.observe(metricsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!metricsStarted) return

    const duration = 1700
    const startTime = performance.now()
    let rafId = null

    const tick = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setMetricValues({
        donations: Math.floor(metrics[0].value * eased),
        mentorship: Math.floor(metrics[1].value * eased),
        skillboxes: Math.floor(metrics[2].value * eased),
        certifications: Math.floor(metrics[3].value * eased),
      })

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [metrics, metricsStarted])

  const problems = [
    {
      title: 'Trust Gap',
      text: 'Donors in Kyrgyzstan often hesitate to give because there is limited transparency in how charitable funds are used.',
      icon: '◉',
    },
    {
      title: 'Skill Gap',
      text: 'Children in state care frequently lack access to coding, networking, and English skills required for modern careers.',
      icon: '⌁',
    },
    {
      title: 'Hardware Barrier',
      text: 'Rural orphanages lack reliable internet, computers, and digital learning infrastructure.',
      icon: '▣',
    },
  ]

  const solutions = [
    {
      title: 'Micro-Donation Platform',
      text: 'Users donate the cost of a coffee (150–200 KGS) through a simple web interface.',
      icon: '☕',
    },
    {
      title: 'Skill Box Program',
      text: 'Technology kits containing Raspberry Pi computers, Arduino sets, and internet data vouchers.',
      icon: '▦',
    },
    {
      title: 'Mentor Portal',
      text: 'University students volunteer as mentors teaching Python, Java, networking, and digital literacy.',
      icon: '◈',
    },
  ]

  const mentors = [
    { name: 'Aibek K.', role: 'Java Mentor', badges: ['Java', 'Algorithms'], progress: 92 },
    { name: 'Nurgul S.', role: 'Python Mentor', badges: ['Python', 'Data'], progress: 88 },
    { name: 'Azamat T.', role: 'Network Mentor', badges: ['Networking', 'Linux'], progress: 83 },
    { name: 'Mira A.', role: 'STEM Coach', badges: ['Python', 'Robotics'], progress: 90 },
  ]

  const stack = [
    {
      label: 'Frontend',
      points: ['React.js', 'TailwindCSS', 'Mobile-first UI'],
    },
    {
      label: 'Backend',
      points: ['Firebase', 'Real-time database', 'Authentication'],
    },
    {
      label: 'Payments',
      points: ['MBank API', 'Elsom mobile wallets'],
    },
    {
      label: 'Data Science',
      points: ['Python', 'Scikit-Learn', 'Progress prediction models'],
    },
    {
      label: 'Security',
      points: ['WireGuard VPN', 'Secure virtual lab environments'],
    },
  ]

  const roadmap = [
    {
      title: 'MVP Design',
      text: 'UI prototype and Figma mockups',
    },
    {
      title: 'Backend Development',
      text: 'Firebase authentication and mentor matching',
    },
    {
      title: 'Payment Integration',
      text: 'Mobile wallet sandbox testing',
    },
    {
      title: 'Pilot Launch',
      text: 'First Skill Boxes delivered to Karakol orphanage',
    },
  ]

  const registerSection = (el, idx) => {
    sectionRefs.current[idx] = el
  }

  return (
    <div className="bg-usat-cream text-usat-slate">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0c10]">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 py-4 sm:px-10">
          <a href="#hero" className="flex items-center gap-3 font-display text-xl font-semibold tracking-tight text-white">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-usat-gold shadow-[0_0_18px_rgba(246,164,77,0.95)]" />
            Ustat
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-white/80 lg:flex">
            <a href="#problem" className="transition hover:text-white">Problem</a>
            <a href="#solution" className="transition hover:text-white">Solution</a>
            <a href="#technology" className="transition hover:text-white">Technology</a>
            <a href="#impact" className="transition hover:text-white">Impact</a>
          </nav>
          <a href="#cta" className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/20">
            Join Movement
          </a>
        </div>
      </header>

      <section id="hero" className="relative min-h-screen overflow-hidden bg-usat-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(246,164,77,0.32),transparent_35%),radial-gradient(circle_at_85%_75%,rgba(93,122,255,0.25),transparent_42%)]" />
        <div className="absolute -left-20 top-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-24 bottom-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto grid w-full max-w-[1240px] gap-12 px-6 pb-20 pt-28 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:pt-36">
          <div className="fade-slide-up">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/75">
              Social Impact Technology Initiative
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Where Opportunity
              <br />
              Meets Potential
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-200">
              Ustat is a micro-donation and mentorship platform connecting donors, university mentors, and children in Kyrgyz orphanages to build digital skills and future careers.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#cta" className="rounded-full bg-usat-gold px-7 py-3 text-sm font-semibold text-usat-navy transition hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(246,164,77,0.35)]">
                Donate a Coffee
              </a>
              <a href="#cta" className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Become a Mentor
              </a>
              <a href="#solution" className="rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/15">
                Explore the Project
              </a>
            </div>
          </div>

          <div className="fade-slide-up lg:justify-self-end" style={{ animationDelay: '120ms' }}>
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl shadow-black/35 backdrop-blur-xl sm:p-8">
              <div className="grid gap-6">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/60">Coffee Tracker</p>
                  <p className="mt-3 text-3xl font-bold text-white">7,140 / 10,000 cups</p>
                  <div className="mt-4 h-2.5 rounded-full bg-white/10">
                    <div className="h-full w-[71%] rounded-full bg-gradient-to-r from-usat-gold to-orange-300" />
                  </div>
                  <p className="mt-3 text-sm text-slate-300">71% of Spring 2026 technology grant milestone funded.</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/60">Student Focus Snapshot</p>
                  <div className="mt-4 h-44 overflow-hidden rounded-xl bg-[linear-gradient(155deg,#0f172a_10%,#1e293b_55%,#0f172a)] p-4">
                    <div className="grid h-full grid-cols-2 gap-4">
                      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                        <p className="text-[11px] text-slate-300">Current module</p>
                        <p className="mt-1 font-semibold">Java Fundamentals</p>
                        <p className="mt-3 text-[11px] text-slate-400">Karakol Classroom A</p>
                      </div>
                      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                        <p className="text-[11px] text-slate-300">Mentor online</p>
                        <p className="mt-1 font-semibold">2 active sessions</p>
                        <p className="mt-3 text-[11px] text-slate-400">Bishkek & Osh nodes</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-52 w-52 rounded-full bg-usat-gold/25 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="problem"
        ref={(el) => registerSection(el, 0)}
        data-section-id="problem"
        className="mx-auto w-full max-w-[1240px] px-6 py-24 sm:px-10"
      >
        <div className={visibleSections.problem ? 'fade-slide-up visible-animate' : 'fade-slide-up'}>
          <p className="section-kicker">The Opportunity Gap</p>
          <h2 className="section-title">Barriers that keep talent unseen.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {problems.map((item) => (
              <article key={item.title} className="glass-card group hover:border-usat-gold/40">
                <p className="text-2xl text-usat-gold">{item.icon}</p>
                <h3 className="mt-5 font-display text-2xl font-semibold text-usat-navy">{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="solution"
        ref={(el) => registerSection(el, 1)}
        data-section-id="solution"
        className="bg-usat-navy py-24 text-white"
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10">
          <div className={visibleSections.solution ? 'fade-slide-up visible-animate' : 'fade-slide-up'}>
            <p className="section-kicker text-usat-gold">The Ustat Ecosystem</p>
            <h2 className="section-title text-white">A system built for transparency, scale, and skills.</h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {solutions.map((item) => (
                <article key={item.title} className="feature-card-dark">
                  <p className="text-2xl text-usat-gold">{item.icon}</p>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">{item.text}</p>
                  <div className="mt-6 h-20 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-usat-gold to-orange-300" />
                    </div>
                    <p className="mt-3 text-sm text-slate-300">Operational readiness: high</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="widgets"
        ref={(el) => registerSection(el, 2)}
        data-section-id="widgets"
        className="mx-auto w-full max-w-[1240px] px-6 py-24 sm:px-10"
      >
        <div className={visibleSections.widgets ? 'fade-slide-up visible-animate' : 'fade-slide-up'}>
          <p className="section-kicker">Platform Snapshot</p>
          <h2 className="section-title">Coffee Tracker, Mentor Grid, and Live Map</h2>
          <div className="mt-12 grid gap-6 xl:grid-cols-[0.9fr_1.1fr_1fr]">
            <article className="glass-card">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Coffee Tracker</p>
              <p className="mt-4 text-4xl font-bold text-usat-navy">4,860 KGS</p>
              <p className="mt-2 text-sm text-slate-500">Raised this week</p>
              <div className="mt-6 space-y-3">
                {[72, 56, 83].map((num) => (
                  <div key={num} className="h-2.5 rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-gradient-to-r from-usat-gold to-orange-400" style={{ width: `${num}%` }} />
                  </div>
                ))}
              </div>
            </article>

            <article className="glass-card">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Mentor Grid</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {mentors.map((mentor) => (
                  <div key={mentor.name} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg">
                    <p className="font-semibold text-usat-navy">{mentor.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{mentor.role}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {mentor.badges.map((badge) => (
                        <span key={badge} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                          {badge}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-usat-navy" style={{ width: `${mentor.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="glass-card bg-usat-navy text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Live Map | Kyrgyzstan</p>
              <div className="relative mt-4 h-[270px] overflow-hidden rounded-2xl border border-white/15 bg-[radial-gradient(circle_at_20%_20%,rgba(246,164,77,0.2),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(93,122,255,0.25),transparent_35%),#0f172a]">
                <svg viewBox="0 0 500 290" className="h-full w-full opacity-85">
                  <path
                    d="M68 170 L120 145 L190 158 L232 130 L292 148 L352 118 L412 136 L432 164 L401 196 L352 206 L286 192 L236 212 L176 206 L124 218 L79 196 Z"
                    fill="rgba(148,163,184,0.25)"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="2"
                  />
                  <circle cx="301" cy="132" r="7" fill="#f6a44d" className="pulse-dot" />
                  <circle cx="121" cy="183" r="7" fill="#7dd3fc" className="pulse-dot" />
                  <text x="311" y="124" fill="#fcd34d" fontSize="12">Bishkek</text>
                  <text x="132" y="177" fill="#bae6fd" fontSize="12">Karakol</text>
                </svg>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="technology"
        ref={(el) => registerSection(el, 3)}
        data-section-id="technology"
        className="bg-white py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10">
          <div className={visibleSections.technology ? 'fade-slide-up visible-animate' : 'fade-slide-up'}>
            <p className="section-kicker">Built by a Computer Science Student</p>
            <h2 className="section-title">Startup-grade architecture with impact-first engineering.</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {stack.map((item) => (
                <article key={item.label} className="glass-card group hover:border-usat-gold/45">
                  <h3 className="font-display text-2xl font-semibold text-usat-navy">{item.label}</h3>
                  <ul className="mt-4 space-y-2 text-slate-600">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-usat-gold" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="roadmap"
        ref={(el) => registerSection(el, 4)}
        data-section-id="roadmap"
        className="bg-usat-navy py-24 text-white"
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10">
          <div className={visibleSections.roadmap ? 'fade-slide-up visible-animate' : 'fade-slide-up'}>
            <p className="section-kicker text-usat-gold">Implementation Roadmap</p>
            <h2 className="section-title text-white">From prototype to real-world deployment.</h2>
            <div className="mt-14 relative space-y-8 before:absolute before:left-[9px] before:top-2 before:h-[92%] before:w-px before:bg-white/25">
              {roadmap.map((item, idx) => (
                <article key={item.title} className="relative pl-10">
                  <span className="absolute left-0 top-1.5 h-5 w-5 rounded-full border-4 border-usat-navy bg-usat-gold" />
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Milestone 0{idx + 1}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2 max-w-3xl text-slate-300">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="impact"
        ref={(el) => registerSection(el, 5)}
        data-section-id="impact"
        className="mx-auto w-full max-w-[1240px] px-6 py-24 sm:px-10"
      >
        <div ref={metricsRef} className={visibleSections.impact ? 'fade-slide-up visible-animate' : 'fade-slide-up'}>
          <p className="section-kicker">Measuring Real Impact</p>
          <h2 className="section-title">Transparent outcomes, updated in near real time.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((item) => (
              <article key={item.key} className="glass-card">
                <p className="font-display text-4xl font-semibold text-usat-navy">
                  {metricValues[item.key].toLocaleString()}
                  {item.suffix}
                </p>
                <p className="mt-3 text-sm font-medium text-slate-500">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="transparency"
        ref={(el) => registerSection(el, 6)}
        data-section-id="transparency"
        className="bg-white py-24"
      >
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_1fr]">
          <div className={visibleSections.transparency ? 'fade-slide-up visible-animate' : 'fade-slide-up'}>
            <p className="section-kicker">Trust Through Transparency</p>
            <h2 className="section-title">A public ledger model designed for donor confidence.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              All donations are logged in a public open ledger dashboard so supporters, mentors, and partners can verify impact.
            </p>
            <ul className="mt-7 space-y-3 text-slate-700">
              <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-usat-gold" />No full names of children</li>
              <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-usat-gold" />No identifiable photos</li>
              <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-usat-gold" />Avatars used for privacy</li>
              <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-usat-gold" />All transactions visible publicly</li>
            </ul>
          </div>
          <div className={visibleSections.transparency ? 'fade-slide-up visible-animate' : 'fade-slide-up'} style={{ animationDelay: '120ms' }}>
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-100 p-6 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <p className="font-semibold text-usat-navy">Public Ledger Dashboard</p>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Verified</span>
              </div>
              <div className="mt-5 space-y-3">
                {['#TX-12019 | 200 KGS | Skill Box Fund', '#TX-12020 | 150 KGS | Mentor Session', '#TX-12021 | 200 KGS | Data Voucher', '#TX-12022 | 150 KGS | Java Curriculum'].map((tx) => (
                  <div key={tx} className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                    {tx}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="relative overflow-hidden bg-usat-navy py-28 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(246,164,77,0.26),transparent_40%),radial-gradient(circle_at_70%_80%,rgba(96,165,250,0.2),transparent_45%)]" />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 text-center sm:px-10">
          <p className="section-kicker text-usat-gold">Call to Action</p>
          <h2 className="mx-auto max-w-4xl font-display text-4xl font-semibold leading-tight sm:text-6xl">
            Turn One Coffee Into a Future Career
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            Every donation and mentorship hour fuels digital education pathways for students in Kyrgyz orphanages.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#" className="rounded-full bg-usat-gold px-7 py-3 text-sm font-semibold text-usat-navy transition hover:-translate-y-0.5">Donate a Coffee</a>
            <a href="#" className="rounded-full border border-white/35 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Become a Mentor</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-6 sm:px-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl font-semibold text-usat-navy">Ustat</p>
            <p className="mt-4 max-w-md text-slate-600">
              Project created by Eldar - Computer Science Student at Pacific Lutheran University.
            </p>
          </div>
          <div>
            <p className="footer-title">About Ustat</p>
            <a className="footer-link" href="#hero">Mission</a>
            <a className="footer-link" href="#problem">Opportunity Gap</a>
          </div>
          <div>
            <p className="footer-title">Resources</p>
            <a className="footer-link" href="#roadmap">Project Documentation</a>
            <a className="footer-link" href="#impact">Impact Dashboard</a>
          </div>
          <div>
            <p className="footer-title">Contact</p>
            <a className="footer-link" href="#">GitHub</a>
            <a className="footer-link" href="#">LinkedIn</a>
            <a className="footer-link" href="mailto:contact@ustat.org">Email</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
