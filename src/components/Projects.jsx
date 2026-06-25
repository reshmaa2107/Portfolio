import React, { useEffect, useState, useRef, useMemo } from 'react'
import styles from './Projects.module.css'
import { supabase } from '../supabase'

/* ══════════════════════════════════════════
   SKELETON CARD
══════════════════════════════════════════ */
function SkeletonCard({ index }) {
  return (
    <div className={styles.skeleton} style={{ animationDelay: `${index * 0.15}s` }}>
      <div className={styles.skelImg} />
      <div className={styles.skelBody}>
        <div className={styles.skelLine} style={{ width: '65%' }} />
        <div className={styles.skelLine} style={{ width: '45%', height: '12px', marginTop: '8px' }} />
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   MODAL
══════════════════════════════════════════ */
function Modal({ project, onClose }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => setVisible(true), 20)
    return () => { document.body.style.overflow = ''; clearTimeout(t) }
  }, [])

  const handleClose = () => { setVisible(false); setTimeout(onClose, 400) }
  const handleBackdrop = (e) => { if (e.target === e.currentTarget) handleClose() }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className={`${styles.backdrop} ${visible ? styles.backdropIn : ''}`} onClick={handleBackdrop}>
      <div className={`${styles.modal} ${visible ? styles.modalIn : ''}`}>

        <button className={styles.closeBtn} onClick={handleClose} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className={styles.modalImg}>
          {project.image_url
            ? <img src={project.image_url} alt={project.title} />
            : <div className={styles.modalImgPlaceholder}>
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="rgba(200,180,140,0.2)" strokeWidth="1.2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
          }
          <div className={styles.modalImgOverlay} />
        </div>

        <div className={styles.modalBody}>
          <h2 className={styles.modalTitle}>{project.title}</h2>
          <p className={styles.modalDesc}>{project.description}</p>
          <div className={styles.modalSection}>
            <p className={styles.modalLabel}>Tech Stack</p>
            <div className={styles.techStack}>
              {(project.tech_stack || []).map(t => <span key={t} className={styles.techTag}>{t}</span>)}
            </div>
          </div>
          <div className={styles.modalLinks}>
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noreferrer" className={styles.linkBtn}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
                GitHub
              </a>
            )}
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noreferrer"
                className={`${styles.linkBtn} ${styles.linkBtnPrimary}`}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   PROJECT CARD
══════════════════════════════════════════ */
function ProjectCard({ project, index, scrollY, onClick }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [tilt, setTilt]       = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [sectionTop, setSectionTop] = useState(0)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) {
      obs.observe(ref.current)
      setSectionTop(ref.current.closest('section')?.offsetTop || 0)
    }
    return () => obs.disconnect()
  }, [])

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientY - rect.top)  / rect.height - 0.5
    const y = (e.clientX - rect.left) / rect.width  - 0.5
    setTilt({ x: -x * 12, y: y * 12 })
  }

  const col = index % 3
  const speeds = [0.04, 0.02, 0.06]
  const relativeScroll = Math.max(0, scrollY - sectionTop + window.innerHeight)
  const parallaxY = relativeScroll * speeds[col]

  const numStr = String(index + 1).padStart(2, '0')

  return (
    <div
      ref={ref}
      className={`${styles.card} ${visible ? styles.cardIn : ''}`}
      style={{
        transitionDelay: visible ? `${(index % 3) * 0.1}s` : '0s',
        transform: hovered
          ? `translateY(${-parallaxY * 0.25}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.035)`
          : `translateY(${-parallaxY * 0.25}px) rotateX(0deg) rotateY(0deg) scale(1)`,
        transition: hovered
          ? 'transform 0.1s ease, box-shadow 0.3s ease'
          : 'transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.7s ease, box-shadow 0.35s ease',
        boxShadow: hovered
          ? '0 32px 70px rgba(0,0,0,0.55), 0 0 0 1px rgba(201,123,42,0.2)'
          : '0 6px 22px rgba(0,0,0,0.28)',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      onClick={() => onClick(project)}
    >
      {/* Card index number */}
      <span className={styles.cardNum}>{numStr}</span>

      {/* Shine */}
      <div className={styles.shine} style={{
        opacity: hovered ? 1 : 0,
        left: `${(tilt.y / 12 + 0.5) * 100}%`,
        top:  `${(-tilt.x / 12 + 0.5) * 100}%`,
      }} />

      <div className={styles.cardImg}>
        {project.image_url
          ? <img src={project.image_url} alt={project.title} />
          : <div className={styles.cardImgPlaceholder}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="rgba(200,180,140,0.2)" strokeWidth="1.2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              <span>No image</span>
            </div>
        }
        <div className={styles.cardOverlay}>
          <span className={styles.viewHint}>
            View Project
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </span>
        </div>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        {project.description && (
          <p className={styles.cardSnippet}>
            {project.description.length > 80
              ? project.description.slice(0, 78) + '…'
              : project.description}
          </p>
        )}
        <div className={styles.techStack}>
          {(project.tech_stack || []).map(t => (
            <span key={t} className={styles.techTag}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   MAIN SECTION
══════════════════════════════════════════ */
export default function Projects() {
  const [scrollY, setScrollY]             = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [projects, setProjects]           = useState([])
  const [loading, setLoading]             = useState(true)
  const [activeFilter, setActiveFilter]   = useState('All')
  const headingRef = useRef(null)
  const [headingVisible, setHVisible]     = useState(false)
  const [ready, setReady]                 = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })
      if (!error && data) setProjects(data)
      setLoading(false)
    }
    fetchProjects()
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setReady(true) }, { threshold: 0.05 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setHVisible(true) }, { threshold: 0.15 })
    if (headingRef.current) obs.observe(headingRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const h = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  /* Build filter list from all tags */
  const filters = useMemo(() => {
    const all = new Set()
    projects.forEach(p => (p.tech_stack || []).forEach(t => all.add(t)))
    return ['All', ...Array.from(all).slice(0, 7)]
  }, [projects])

  const visible = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter(p => (p.tech_stack || []).includes(activeFilter))
  }, [projects, activeFilter])

  return (
    <>
      <section id="projects" className={styles.section} ref={sectionRef}>



        {/* Heading */}
        <div ref={headingRef} className={`${styles.heading} ${headingVisible ? styles.headingIn : ''}`}>
          <p className={styles.eyebrow}>My Work</p>
          <h2 className={styles.title}>Projects</h2>
          <div className={styles.titleLine} />
        </div>

        {/* Filter pills */}
        {!loading && projects.length > 0 && filters.length > 1 && (
          <div className={`${styles.filters} ${headingVisible ? styles.filtersIn : ''}`}>
            {filters.map(f => (
              <button key={f}
                className={`${styles.filterBtn} ${activeFilter === f ? styles.filterActive : ''}`}
                onClick={() => setActiveFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        )}

        {/* Loading — skeletons */}
        {loading && (
          <div className={styles.grid} style={{ perspective: '1200px' }}>
            {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} index={i} />)}
          </div>
        )}

        {/* Empty */}
        {!loading && projects.length === 0 && (
          <div className={styles.emptyState}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(200,180,140,0.15)" strokeWidth="1" strokeLinecap="round">
              <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            <p>No projects yet — add some from the admin panel.</p>
          </div>
        )}

        {/* Grid */}
        {!loading && visible.length > 0 && (
          <div className={styles.grid} style={{ perspective: '1200px' }}>
            {visible.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                scrollY={scrollY}
                onClick={setSelectedProject}
              />
            ))}
          </div>
        )}

        {/* No results for filter */}
        {!loading && projects.length > 0 && visible.length === 0 && (
          <div className={styles.emptyState}>
            <p>No projects match "<em>{activeFilter}</em>"</p>
          </div>
        )}

      </section>

      {selectedProject && (
        <Modal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  )
}
