import React, { useEffect, useRef, useState } from 'react'
import styles from './About.module.css'

/* ── Animated counter ── */
function Counter({ target, suffix = '', visible }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!visible) return
    let start = 0
    const duration = 1400
    const step = 16
    const inc = target / (duration / step)
    const interval = setInterval(() => {
      start += inc
      if (start >= target) { setCount(target); clearInterval(interval) }
      else setCount(Math.floor(start))
    }, step)
    return () => clearInterval(interval)
  }, [visible, target])
  return <span>{count}{suffix}</span>
}

/* ── Skill categories ── */
const SKILLS = [
  {
    label: 'Languages',
    color: '#c97b2a',
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C'],
  },
  {
    label: 'Frontend',
    color: '#1a8a8e',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind', 'Vite'],
  },
  {
    label: 'Backend',
    color: '#c0392b',
    items: ['Node.js', 'Django', 'REST APIs', 'FastAPI'],
  },
  {
    label: 'Database & Tools',
    color: '#e8d5b0',
    items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Git', 'Figma'],
  },
]

const STATS = [
  { value: 10, suffix: '+', label: 'Projects Built' },
  { value: 12, suffix: '+', label: 'Technologies' },
  { value: 3,  suffix: '+', label: 'Years Coding' },
  { value: 100, suffix: '%', label: 'Passion' },
]

export default function About() {
  const sectionRef  = useRef(null)
  const headingRef  = useRef(null)
  const [ready, setReady]              = useState(false)
  const [headingVisible, setHVisible]  = useState(false)
  const [statsVisible, setSVisible]    = useState(false)
  const statsRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setReady(true) },
      { threshold: 0.05 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setHVisible(true) },
      { threshold: 0.2 }
    )
    if (headingRef.current) obs.observe(headingRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setSVisible(true) },
      { threshold: 0.3 }
    )
    if (statsRef.current) obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" className={styles.section} ref={sectionRef}>



      <div className={styles.inner}>

        {/* ── Left col: heading + bio ── */}
        <div className={styles.left}>
          <div ref={headingRef} className={`${styles.heading} ${headingVisible ? styles.headingIn : ''}`}>
            <p className={styles.eyebrow}>About Me</p>
            <h2 className={styles.title}>Who I Am</h2>
            <div className={styles.titleLine} />
          </div>

          <div className={`${styles.bio} ${headingVisible ? styles.bioIn : ''}`}>
            <p>
              I'm Reshmaa, a developer and designer from India — driven by an endless
              curiosity and a belief that great software is both thoughtful and beautiful.
            </p>
            <p>
              I thrive at the intersection of logic and creativity: building full-stack applications that
              are fast, accessible, and a joy to use. Whether it's a sleek frontend, a robust API, or
              a clean database schema — I care about every layer.
            </p>
            <p className={styles.bioQuote}>
              <span className={styles.quoteAccent}>"</span>
              In pursuit of more — more craft, more impact, more meaning.
              <span className={styles.quoteAccent}>"</span>
            </p>
          </div>

          {/* Stats */}
          <div ref={statsRef} className={`${styles.stats} ${statsVisible ? styles.statsIn : ''}`}>
            {STATS.map((s, i) => (
              <div key={s.label} className={styles.stat}
                style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className={styles.statNum}>
                  <Counter target={s.value} suffix={s.suffix} visible={statsVisible} />
                </span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right col: skills ── */}
        <div className={`${styles.right} ${headingVisible ? styles.rightIn : ''}`}>
          <p className={styles.skillsEyebrow}>Technical Skills</p>
          <div className={styles.skillGroups}>
            {SKILLS.map((group, gi) => (
              <div key={group.label}
                className={`${styles.skillGroup} ${headingVisible ? styles.skillGroupIn : ''}`}
                style={{ transitionDelay: headingVisible ? `${0.15 + gi * 0.1}s` : '0s' }}>
                <div className={styles.groupLabel} style={{ '--accent': group.color }}>
                  <span className={styles.groupDot} style={{ background: group.color }} />
                  {group.label}
                </div>
                <div className={styles.tags}>
                  {group.items.map((item, ti) => (
                    <span key={item} className={styles.tag}
                      style={{
                        '--tag-color': group.color,
                        transitionDelay: headingVisible ? `${0.2 + gi * 0.1 + ti * 0.05}s` : '0s',
                        opacity: headingVisible ? 1 : 0,
                        transform: headingVisible ? 'translateY(0)' : 'translateY(10px)',
                        transition: 'opacity 0.5s ease, transform 0.5s ease, background 0.2s ease',
                      }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Section divider */}
      <div className={`${styles.divider} ${headingVisible ? styles.dividerIn : ''}`} />

    </section>
  )
}
