import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

const EMPTY_FORM = { title: '', image_url: '', tech_stack: '', description: '', github_url: '', live_url: '' }

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [tab, setTab] = useState('projects')
  const [toast, setToast] = useState('')
  const [loading, setLoading] = useState(false)
  const [resumeFile, setResumeFile] = useState(null)
  const [resumeName, setResumeName] = useState('')

  /* Auth guard */
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) navigate('/admin')
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) navigate('/admin')
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  /* Load projects from Supabase */
  useEffect(() => { fetchProjects() }, [])

  const fetchProjects = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
    if (!error) setProjects(data || [])
    setLoading(false)
  }

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2800) }

  const handleLogout = async () => { await supabase.auth.signOut(); navigate('/admin') }

  /* ── SAVE (add or update) ── */
  const handleSave = async () => {
    if (!form.title.trim()) return showToast('Title is required!')
    const techArr = form.tech_stack.split(',').map(t => t.trim()).filter(Boolean)
    const payload = {
      title: form.title,
      description: form.description,
      image_url: form.image_url,
      tech_stack: techArr,
      github_url: form.github_url,
      live_url: form.live_url,
    }
    setLoading(true)
    if (editingId) {
      const { error } = await supabase.from('projects').update(payload).eq('id', editingId)
      if (error) { showToast('Error updating: ' + error.message) }
      else { showToast('Project updated!'); setEditingId(null) }
    } else {
      const { error } = await supabase.from('projects').insert([payload])
      if (error) { showToast('Error adding: ' + error.message) }
      else { showToast('Project added!') }
    }
    setForm(EMPTY_FORM)
    await fetchProjects()
    setLoading(false)
  }

  const handleEdit = (p) => {
    setForm({
      title: p.title || '',
      image_url: p.image_url || '',
      tech_stack: (p.tech_stack || []).join(', '),
      description: p.description || '',
      github_url: p.github_url || '',
      live_url: p.live_url || '',
    })
    setEditingId(p.id)
    setTab('projects')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) showToast('Error: ' + error.message)
    else { showToast('Deleted!'); await fetchProjects() }
  }

  const handleCancel = () => { setForm(EMPTY_FORM); setEditingId(null) }

  /* ── Resume upload to Supabase Storage ── */
  const handleResumeUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setLoading(true)
    const { error } = await supabase.storage
      .from('resume')
      .upload('resume.pdf', file, { upsert: true })
    if (error) showToast('Upload error: ' + error.message)
    else { setResumeName(file.name); showToast('Resume uploaded!') }
    setLoading(false)
  }

  return (
    <div style={outer}>
      {/* Toast */}
      {toast && <div style={toastStyle}>{toast}</div>}

      {/* Sidebar */}
      <aside style={sidebar}>
        <div>
          <h2 style={logoStyle}>Reshmaa SS</h2>
          <p style={logoSub}>Admin Panel</p>
          <nav style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {[['projects', '⊞  Projects'], ['resume', '📄  Resume']].map(([key, label]) => (
              <button key={key}
                style={{ ...navBtn, ...(tab === key ? navBtnActive : {}) }}
                onClick={() => setTab(key)}>
                {label}
              </button>
            ))}
          </nav>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a href="/" target="_blank" style={sideLink}>View Portfolio ↗</a>
          <button style={logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      {/* Main content */}
      <main style={main}>

        {/* ══ PROJECTS TAB ══ */}
        {tab === 'projects' && (
          <>
            {/* Form */}
            <div style={card}>
              <h3 style={cardTitle}>{editingId ? '✏️ Edit Project' : '➕ Add New Project'}</h3>
              <div style={grid2}>
                <div style={fieldWrap}>
                  <label style={labelStyle}>Project Title *</label>
                  <input style={inp} placeholder="My Awesome Project"
                    value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                </div>
                <div style={fieldWrap}>
                  <label style={labelStyle}>Image URL</label>
                  <input style={inp} placeholder="https://... or /projects/img.png"
                    value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} />
                </div>
                <div style={fieldWrap}>
                  <label style={labelStyle}>Tech Stack (comma separated)</label>
                  <input style={inp} placeholder="React, Node.js, MongoDB"
                    value={form.tech_stack} onChange={e => setForm({ ...form, tech_stack: e.target.value })} />
                </div>
                <div style={fieldWrap}>
                  <label style={labelStyle}>GitHub Link</label>
                  <input style={inp} placeholder="https://github.com/..."
                    value={form.github_url} onChange={e => setForm({ ...form, github_url: e.target.value })} />
                </div>
                <div style={fieldWrap}>
                  <label style={labelStyle}>Live Link</label>
                  <input style={inp} placeholder="https://..."
                    value={form.live_url} onChange={e => setForm({ ...form, live_url: e.target.value })} />
                </div>
              </div>
              <div style={fieldWrap}>
                <label style={labelStyle}>Description</label>
                <textarea style={{ ...inp, minHeight: '90px', resize: 'vertical' }}
                  placeholder="What does this project do?"
                  value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                <button style={{ ...saveBtn, opacity: loading ? 0.6 : 1 }} onClick={handleSave} disabled={loading}>
                  {loading ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}
                </button>
                {editingId && <button style={cancelBtn} onClick={handleCancel}>Cancel</button>}
              </div>
            </div>

            {/* Project list */}
            <div style={card}>
              <h3 style={cardTitle}>All Projects ({projects.length})</h3>
              {loading && <p style={muted}>Loading...</p>}
              {!loading && projects.length === 0 && <p style={muted}>No projects yet. Add one above.</p>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                {projects.map(p => (
                  <div key={p.id} style={projectRow}>
                    {p.image_url
                      ? <img src={p.image_url} alt={p.title} style={thumb} />
                      : <div style={{ ...thumb, background: '#0a0f2e', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px' }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(200,180,140,0.3)" strokeWidth="1.2">
                            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                          </svg>
                        </div>
                    }
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ color: '#d4cfc8', fontWeight: 500, fontSize: '0.9rem', margin: 0 }}>{p.title}</p>
                      <p style={{ color: 'rgba(176,168,152,0.5)', fontSize: '0.72rem', margin: '3px 0 0' }}>
                        {(p.tech_stack || []).join(' · ')}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                      <button style={editBtnStyle} onClick={() => handleEdit(p)}>Edit</button>
                      <button style={deleteBtnStyle} onClick={() => handleDelete(p.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ══ RESUME TAB ══ */}
        {tab === 'resume' && (
          <div style={card}>
            <h3 style={cardTitle}>📄 Resume</h3>
            <p style={{ ...muted, marginBottom: '24px' }}>
              Upload your resume PDF to Supabase Storage. It will be publicly downloadable from the navbar.
            </p>

            <div style={uploadZone} onClick={() => document.getElementById('resume-upload').click()}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#c97b2a" strokeWidth="1.4" strokeLinecap="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <p style={{ color: '#c97b2a', fontWeight: 500, margin: '10px 0 4px' }}>
                {loading ? 'Uploading...' : 'Click to upload PDF'}
              </p>
              <p style={{ color: 'rgba(176,168,152,0.4)', fontSize: '0.78rem' }}>PDF files only</p>
              <input id="resume-upload" type="file" accept=".pdf"
                style={{ display: 'none' }} onChange={handleResumeUpload} />
            </div>

            {resumeName && (
              <div style={resumeRow}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c97b2a" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
                <span style={{ color: '#d4cfc8', fontSize: '0.85rem' }}>{resumeName}</span>
                <span style={{ color: 'rgba(176,168,152,0.35)', fontSize: '0.72rem', marginLeft: 'auto' }}>Uploaded ✓</span>
              </div>
            )}

            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(26,138,142,0.08)', border: '1px solid rgba(26,138,142,0.2)', borderRadius: '10px' }}>
              <p style={{ color: 'rgba(176,168,152,0.6)', fontSize: '0.8rem', margin: 0, lineHeight: 1.6 }}>
                <strong style={{ color: '#1a8a8e' }}>Note:</strong> After uploading, go to your Supabase dashboard → Storage → resume bucket → make it <strong>public</strong>. Then the download button in your navbar will work automatically.
              </p>
            </div>
          </div>
        )}

      </main>
    </div>
  )
}

/* ── Styles ── */
const outer = { minHeight:'100vh', background:'#0d1347', display:'flex', fontFamily:'DM Sans, sans-serif', color:'#d4cfc8' }
const sidebar = { width:'220px', minHeight:'100vh', background:'#080d2e', borderRight:'1px solid rgba(255,255,255,0.06)', padding:'32px 20px', display:'flex', flexDirection:'column', justifyContent:'space-between', flexShrink:0, position:'sticky', top:0, height:'100vh' }
const logoStyle = { fontFamily:'Dancing Script, cursive', fontSize:'1.5rem', color:'#b0a898', margin:0 }
const logoSub = { fontSize:'0.68rem', color:'rgba(176,168,152,0.4)', letterSpacing:'0.12em', textTransform:'uppercase', marginTop:'4px' }
const navBtn = { background:'transparent', border:'1px solid transparent', color:'rgba(176,168,152,0.55)', fontSize:'0.85rem', padding:'10px 14px', borderRadius:'10px', cursor:'pointer', textAlign:'left', width:'100%' }
const navBtnActive = { background:'rgba(201,123,42,0.12)', color:'#c97b2a', borderColor:'rgba(201,123,42,0.2)' }
const sideLink = { color:'rgba(176,168,152,0.4)', fontSize:'0.78rem', textDecoration:'none', padding:'8px 14px', display:'block' }
const logoutBtn = { background:'rgba(255,80,80,0.08)', border:'1px solid rgba(255,80,80,0.2)', color:'#e05a5a', fontSize:'0.8rem', padding:'9px 14px', borderRadius:'10px', cursor:'pointer' }
const main = { flex:1, padding:'40px', overflowY:'auto', display:'flex', flexDirection:'column', gap:'24px', maxWidth:'860px' }
const card = { background:'#101850', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'16px', padding:'28px' }
const cardTitle = { fontFamily:'Lora, serif', fontSize:'1.1rem', color:'#d4cfc8', margin:'0 0 20px', fontWeight:400 }
const grid2 = { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', marginBottom:'14px' }
const fieldWrap = { display:'flex', flexDirection:'column', gap:'6px' }
const labelStyle = { fontSize:'0.7rem', fontWeight:500, letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(176,168,152,0.5)' }
const inp = { background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.09)', borderRadius:'8px', padding:'11px 14px', color:'#d4cfc8', fontSize:'0.88rem', outline:'none', fontFamily:'DM Sans, sans-serif', width:'100%', boxSizing:'border-box' }
const saveBtn = { background:'#c97b2a', border:'none', borderRadius:'8px', padding:'11px 24px', color:'#0d1347', fontWeight:600, fontSize:'0.85rem', cursor:'pointer' }
const cancelBtn = { background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'8px', padding:'11px 24px', color:'rgba(176,168,152,0.6)', fontSize:'0.85rem', cursor:'pointer' }
const projectRow = { display:'flex', alignItems:'center', gap:'14px', padding:'14px', background:'rgba(255,255,255,0.03)', borderRadius:'10px', border:'1px solid rgba(255,255,255,0.06)' }
const thumb = { width:'56px', height:'40px', objectFit:'cover', flexShrink:0, borderRadius:'6px' }
const editBtnStyle = { background:'rgba(201,123,42,0.12)', border:'1px solid rgba(201,123,42,0.25)', color:'#c97b2a', fontSize:'0.75rem', padding:'6px 14px', borderRadius:'6px', cursor:'pointer' }
const deleteBtnStyle = { background:'rgba(255,80,80,0.08)', border:'1px solid rgba(255,80,80,0.2)', color:'#e05a5a', fontSize:'0.75rem', padding:'6px 14px', borderRadius:'6px', cursor:'pointer' }
const toastStyle = { position:'fixed', bottom:'30px', right:'30px', background:'#1a8a8e', color:'#fff', padding:'12px 22px', borderRadius:'10px', fontSize:'0.85rem', zIndex:9999, boxShadow:'0 8px 24px rgba(0,0,0,0.4)' }
const uploadZone = { border:'2px dashed rgba(201,123,42,0.3)', borderRadius:'12px', padding:'40px', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', cursor:'pointer', background:'rgba(201,123,42,0.03)' }
const resumeRow = { marginTop:'16px', display:'flex', alignItems:'center', gap:'10px', padding:'14px', background:'rgba(255,255,255,0.03)', borderRadius:'10px', border:'1px solid rgba(255,255,255,0.07)' }
const muted = { color:'rgba(176,168,152,0.45)', fontSize:'0.85rem' }
