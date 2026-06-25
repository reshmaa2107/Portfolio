import React, { useEffect, useState, useRef } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [ready, setReady]              = useState(false)
  const sectionRef                     = useRef(null)
  const headingRef                     = useRef(null)
  const [headingVisible, setHVisible]  = useState(false)
  const [form, setForm]                = useState({ name: '', email: '', message: '' })
  const [status, setStatus]            = useState('')   // 'sending' | 'sent' | 'error'
  const [focusedField, setFocused]     = useState(null)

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
      { threshold: 0.15 }
    )
    if (headingRef.current) obs.observe(headingRef.current)
    return () => obs.disconnect()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    try {
      const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id: PUBLIC_KEY,
          template_params: {
            from_name:  form.name,
            from_email: form.email,
            message:    form.message,
            to_name:    'Reshmaa',
          },
        }),
      })
      if (res.ok) { setStatus('sent'); setForm({ name: '', email: '', message: '' }) }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  return (
    <section id="contact" className={styles.section} ref={sectionRef}>



      {/* Large decorative text */}
      <div className={`${styles.bgText} ${headingVisible ? styles.bgTextIn : ''}`} aria-hidden="true">
        Let&apos;s Talk
      </div>

      <div className={styles.inner}>

        {/* Left */}
        <div className={styles.left}>
          <div ref={headingRef} className={`${styles.heading} ${headingVisible ? styles.headingIn : ''}`}>
            <p className={styles.eyebrow}>Get In Touch</p>
            <h2 className={styles.title}>Contact</h2>
            <div className={styles.titleLine} />
            <p className={styles.subtitle}>
              Have a project in mind or just want to say hello?<br />
              I&apos;d love to hear from you — let&apos;s build something together.
            </p>
          </div>

          <div className={`${styles.socials} ${headingVisible ? styles.socialsIn : ''}`}>

            <a href="https://www.linkedin.com/in/reshmaa-ss-669047299/" target="_blank" rel="noreferrer" className={styles.socialLink}>
              <div className={styles.socialIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div>
                <p className={styles.socialLabel}>LinkedIn</p>
                <p className={styles.socialHandle}>linkedin.com/in/reshmaa</p>
              </div>
              <svg className={styles.socialArrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>

            <a href="https://github.com/reshmaa2107" target="_blank" rel="noreferrer" className={styles.socialLink}>
              <div className={styles.socialIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </div>
              <div>
                <p className={styles.socialLabel}>GitHub</p>
                <p className={styles.socialHandle}>github.com/reshmaa</p>
              </div>
              <svg className={styles.socialArrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>

            <a href="mailto:reshmaass72@gmail.com" className={styles.socialLink}>
              <div className={styles.socialIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <polyline points="2,4 12,13 22,4"/>
                </svg>
              </div>
              <div>
                <p className={styles.socialLabel}>Email</p>
                <p className={styles.socialHandle}>your@email.com</p>
              </div>
              <svg className={styles.socialArrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Right — form */}
        <div className={`${styles.formWrap} ${headingVisible ? styles.formIn : ''}`}>
          <form onSubmit={handleSubmit} className={styles.form}>

            <div className={styles.fieldGroup}>
              <div className={`${styles.field} ${focusedField === 'name' ? styles.fieldFocused : ''}`}>
                <label className={styles.label}>Your Name</label>
                <input className={styles.input} type="text" placeholder="Reshmaa SS"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  required />
              </div>
              <div className={`${styles.field} ${focusedField === 'email' ? styles.fieldFocused : ''}`}>
                <label className={styles.label}>Email Address</label>
                <input className={styles.input} type="email" placeholder="hello@email.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  required />
              </div>
            </div>

            <div className={`${styles.field} ${focusedField === 'message' ? styles.fieldFocused : ''}`}>
              <label className={styles.label}>Message</label>
              <textarea className={`${styles.input} ${styles.textarea}`}
                placeholder="Tell me about your project or just say hi..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                required />
            </div>

            <button type="submit" className={`${styles.submitBtn} ${status === 'sent' ? styles.submitSent : ''}`}
              disabled={status === 'sending'}>
              {status === 'sending' ? (
                <><span className={styles.spinner} /> Sending…</>
              ) : status === 'sent' ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Message Sent!
                </>
              ) : (
                <>
                  Send Message
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </>
              )}
            </button>

            {status === 'error' && (
              <p className={styles.errorMsg}>
                Something went wrong. Please email me directly at your@email.com
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className={`${styles.footer} ${headingVisible ? styles.footerIn : ''}`}>
        <div className={styles.footerLine} />
        <div className={styles.footerContent}>
          <p>© 2025 Reshmaa SS</p>
          <p className={styles.footerMid}>Built with React & Vite · Powered by Supabase</p>
          <p>In pursuit of more</p>
        </div>
      </div>

    </section>
  )
}
