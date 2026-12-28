import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  Link
} from 'react-router-dom'
import {
  Users,
  BookOpen,
  Megaphone,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  ArrowLeft,
  GraduationCap,
  FileDown,
  BarChart3
} from 'lucide-react'
import { supabase } from './lib/supabase'
import './App.css'

function Home() {
  const [announcements, setAnnouncements] = useState([])
  const [announcementsLoading, setAnnouncementsLoading] = useState(true)

  useEffect(() => {
    async function fetchPublishedAnnouncements() {
      const { data, error } = await supabase
        .from('announcements')
        .select('id, title, content, category, published_at, created_at')
        .eq('is_published', true)
        .order('published_at', { ascending: false, nullsFirst: false })

      if (!error) setAnnouncements(data || [])
      setAnnouncementsLoading(false)
    }

    fetchPublishedAnnouncements()
  }, [])

  return (
    <>
      <header className="navbar">
        <div className="brand">
          <div className="brand-logo">M</div>
          <div>
            <h2>MALAMBWA</h2>
            <span>SECONDARY SCHOOL</span>
          </div>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#academics">Academics</a>
          <a href="#announcements">Announcements</a>
          <a href="#contact">Contact</a>
        </nav>

        <Link to="/login" className="login-button">Portal Login</Link>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO MALAMBWA SECONDARY SCHOOL</span>
          <h1>Building Knowledge.<br /><span>Shaping Futures.</span></h1>
          <p>
            Welcome to Malambwa Secondary School. We are committed to
            providing a supportive learning environment that encourages
            academic growth, discipline and personal development.
          </p>
          <div className="hero-actions">
            <a href="#about" className="primary-button">Discover Our School</a>
            <a href="#academics" className="secondary-button">Explore Academics →</a>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="decoration-card">
            <div className="decoration-icon">✦</div>
            <h3>Learn. Grow. Succeed.</h3>
            <p>Inspiring the next generation.</p>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <span className="eyebrow">ABOUT OUR SCHOOL</span>
        <h2>Welcome to Malambwa Secondary School</h2>
        <p>
          Our school is dedicated to supporting learners through quality
          education, responsible citizenship and a commitment to excellence.
        </p>
      </section>

      <section className="section academics" id="academics">
        <span className="eyebrow">WHAT WE OFFER</span>
        <h2>Our Academic Environment</h2>
        <p>
          We encourage students to develop knowledge, skills and confidence
          through a broad and supportive academic environment.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Quality Education</h3>
            <p>Supporting academic development and lifelong learning.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Student Development</h3>
            <p>Encouraging discipline, responsibility and personal growth.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3>Future Readiness</h3>
            <p>Helping learners develop skills for future opportunities.</p>
          </div>
        </div>
      </section>

      <section className="section announcements" id="announcements">
        <span className="eyebrow">SCHOOL UPDATES</span>
        <h2>Announcements</h2>

        {announcementsLoading ? (
          <p>Loading announcements...</p>
        ) : announcements.length === 0 ? (
          <p>There are no published announcements at the moment.</p>
        ) : (
          <div className="feature-grid">
            {announcements.map(announcement => (
              <article className="feature-card" key={announcement.id}>
                <span className="eyebrow">
                  {announcement.category || 'School Update'}
                </span>
                <h3>{announcement.title}</h3>
                <p>{announcement.content}</p>
                <small>
                  {announcement.published_at
                    ? new Date(announcement.published_at).toLocaleDateString()
                    : new Date(announcement.created_at).toLocaleDateString()}
                </small>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section contact" id="contact">
        <span className="eyebrow">GET IN TOUCH</span>
        <h2>Contact Our School</h2>
        <p>
          For enquiries, please contact the school administration through
          the appropriate official school communication channels.
        </p>
        <p className="contact-note">Malambwa Secondary School</p>
      </section>

      <footer className="footer">
        <div>
          <h3>MALAMBWA SECONDARY SCHOOL</h3>
          <p>Learning today, preparing for tomorrow.</p>
        </div>
        <p>© 2026 Malambwa Secondary School. All rights reserved.</p>
      </footer>
    </>
  )
}

function Login({ setProfile }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (loginError) {
      setError(loginError.message)
      setLoading(false)
      return
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('full_name, role')
      .eq('id', data.user.id)
      .single()

    if (profileError || !profile) {
      await supabase.auth.signOut()
      setError('Your account profile could not be found. Please contact the administrator.')
      setLoading(false)
      return
    }

    setProfile(profile)
    navigate(profile.role === 'admin' ? '/admin' : '/student')
    setLoading(false)
  }

  return (
    <div className="login-page">
      <Link to="/" className="back-home">← Back to Home</Link>

      <div className="login-container">
        <div className="login-heading">
          <div className="brand-logo login-logo">M</div>
          <h1>MALAMBWA</h1>
          <p>SECONDARY SCHOOL</p>
        </div>

        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="login-description">Sign in to access the school portal.</p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />

            {error && <div className="login-error">{error}</div>}

            <button className="portal-submit" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <p className="login-notice">
            Secure administrator and student authentication.
          </p>
        </div>

        <p className="login-footer">© 2026 Malambwa Secondary School</p>
      </div>
    </div>
  )
}

function ProtectedRoute({ session, profile, profileLoading, requiredRole, children }) {
  if (!session) return <Navigate to="/login" replace />
  if (profileLoading) return <p className="loading-message">Loading account...</p>
  if (!profile) return <Navigate to="/login" replace />
  if (requiredRole && profile.role !== requiredRole) {
    return <Navigate to={profile.role === 'admin' ? '/admin' : '/student'} replace />
  }
  return children
}

const emptyStudent = {
  student_number: '',
  first_name: '',
  last_name: '',
  gender: '',
  date_of_birth: '',
  class_name: '',
  guardian_name: '',
  guardian_phone: ''
}

const emptyResult = {
  student_id: '',
  subject: '',
  term: 'Term 1',
  academic_year: String(new Date().getFullYear()),
  score: ''
}

// ECZ-aligned School Certificate/GCE grading bands used by this system.
function getGrade(score) {
  const mark = Number(score)
  if (mark >= 75) return { grade: '1', description: 'Upper Distinction' }
  if (mark >= 70) return { grade: '2', description: 'Lower Distinction' }
  if (mark >= 65) return { grade: '3', description: 'Upper Merit' }
  if (mark >= 60) return { grade: '4', description: 'Lower Merit' }
  if (mark >= 55) return { grade: '5', description: 'Upper Credit' }
  if (mark >= 50) return { grade: '6', description: 'Lower Credit' }
  if (mark >= 45) return { grade: '7', description: 'Upper Satisfactory' }
  if (mark >= 40) return { grade: '8', description: 'Lower Satisfactory' }
  return { grade: '9', description: 'Fail (Unsatisfactory)' }
}

function escapeReportText(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]))
}

function printStudentReport(student, results) {
  if (!student || !results || results.length === 0) return
  const rows = results.map(result => {
    const grade = getGrade(result.score)
    return `<tr><td>${escapeReportText(result.subject)}</td><td>${escapeReportText(result.term)}</td><td>${escapeReportText(result.academic_year)}</td><td>${Number(result.score).toFixed(2)}%</td><td>${grade.grade}</td><td>${grade.description}</td></tr>`
  }).join('')
  const average = results.reduce((sum, result) => sum + Number(result.score || 0), 0) / results.length
  const passed = results.filter(result => Number(result.score) >= 40).length
  const popup = window.open('', '_blank', 'width=900,height=700')
  if (!popup) {
    window.alert('Please allow pop-ups for this website to generate the report.')
    return
  }
  popup.document.write(`<!doctype html><html><head><title>Academic Report - ${escapeReportText(student.first_name)} ${escapeReportText(student.last_name)}</title><style>
    body{font-family:Arial,sans-serif;color:#172b24;padding:35px}h1,h2{color:#123e2c}header{text-align:center;border-bottom:3px solid #176b45;padding-bottom:18px;margin-bottom:25px}header h1{font-size:22px;margin:0 0 6px}header p{margin:4px;color:#52635a}.details{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:20px 0}.details div{padding:9px;background:#f3f7f4}.summary{display:flex;gap:12px;margin:20px 0}.summary div{flex:1;border:1px solid #dce6de;padding:14px;text-align:center}.summary strong{display:block;font-size:20px;color:#176b45;margin-top:5px}table{width:100%;border-collapse:collapse;margin-top:15px}th,td{padding:10px;border:1px solid #dce6de;text-align:left;font-size:12px}th{background:#edf5ef}footer{margin-top:35px;font-size:11px;color:#68776e;text-align:center}.note{font-size:11px;color:#68776e;margin-top:18px}@media print{body{padding:0}.no-print{display:none}}
    </style></head><body><header><h1>MALAMBWA SECONDARY SCHOOL</h1><p>STUDENT ACADEMIC PERFORMANCE REPORT</p></header>
    <div class="details"><div><b>Student Name:</b> ${escapeReportText(student.first_name)} ${escapeReportText(student.last_name)}</div><div><b>Student Number:</b> ${escapeReportText(student.student_number)}</div><div><b>Class:</b> ${escapeReportText(student.class_name)}</div><div><b>Report Date:</b> ${new Date().toLocaleDateString()}</div></div>
    <div class="summary"><div>Subjects Recorded<strong>${results.length}</strong></div><div>Average Score<strong>${average.toFixed(2)}%</strong></div><div>Pass Rate<strong>${((passed/results.length)*100).toFixed(1)}%</strong></div></div>
    <h2>Subject Results</h2><table><thead><tr><th>Subject</th><th>Term</th><th>Year</th><th>Score</th><th>Grade</th><th>Performance</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="note">Grading guide: ECZ-aligned School Certificate/GCE bands. Grade bands are provided as an academic reference and do not represent an official ECZ-issued result.</p><footer>Malambwa Secondary School | Academic Records</footer><script>window.onload=()=>window.print();</script></body></html>`)
  popup.document.close()
}

function AdminDashboard({ profile }) {
  const navigate = useNavigate()

  const [students, setStudents] = useState([])
  const [results, setResults] = useState([])
  const [announcements, setAnnouncements] = useState([])

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyStudent)

  const [showResultForm, setShowResultForm] = useState(false)
  const [editingResultId, setEditingResultId] = useState(null)
  const [resultForm, setResultForm] = useState(emptyResult)

  const emptyAnnouncement = {
    title: '',
    content: '',
    category: 'General'
  }
  const [showAnnouncementForm, setShowAnnouncementForm] = useState(false)
  const [editingAnnouncementId, setEditingAnnouncementId] = useState(null)
  const [announcementForm, setAnnouncementForm] = useState(emptyAnnouncement)
  const [announcementsLoading, setAnnouncementsLoading] = useState(true)

  const [loading, setLoading] = useState(true)
  const [resultsLoading, setResultsLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function fetchStudents() {
    setLoading(true)
    setError('')

    const { data, error: fetchError } = await supabase
      .from('students')
      .select('*')
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setStudents(data || [])
    }

    setLoading(false)
  }

  async function fetchResults() {
    setResultsLoading(true)

    const { data, error: fetchError } = await supabase
      .from('results')
      .select('*')
      .order('academic_year', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setResults(data || [])
    }

    setResultsLoading(false)
  }

  async function fetchAnnouncements() {
    setAnnouncementsLoading(true)

    const { data, error: fetchError } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setAnnouncements(data || [])
    }

    setAnnouncementsLoading(false)
  }

  useEffect(() => {
    fetchStudents()
    fetchResults()
    fetchAnnouncements()
  }, [])

  async function handleSignOut() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  function openAddForm() {
    setEditingId(null)
    setForm(emptyStudent)
    setError('')
    setSuccess('')
    setShowForm(true)
  }

  function openEditForm(student) {
    setEditingId(student.id)
    setForm({
      student_number: student.student_number || '',
      first_name: student.first_name || '',
      last_name: student.last_name || '',
      gender: student.gender || '',
      date_of_birth: student.date_of_birth || '',
      class_name: student.class_name || '',
      guardian_name: student.guardian_name || '',
      guardian_phone: student.guardian_phone || ''
    })
    setError('')
    setSuccess('')
    setShowForm(true)
  }

  function updateField(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    const studentData = {
      ...form,
      date_of_birth: form.date_of_birth || null,
      gender: form.gender || null,
      guardian_name: form.guardian_name || null,
      guardian_phone: form.guardian_phone || null
    }

    let result

    if (editingId) {
      result = await supabase
        .from('students')
        .update(studentData)
        .eq('id', editingId)
    } else {
      result = await supabase
        .from('students')
        .insert([studentData])
    }

    if (result.error) {
      setError(result.error.message)
      setSaving(false)
      return
    }

    setSuccess(editingId ? 'Student record updated successfully.' : 'Student registered successfully.')
    setShowForm(false)
    setForm(emptyStudent)
    setEditingId(null)
    await fetchStudents()
    setSaving(false)
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.first_name} ${student.last_name}? This cannot be undone.`
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    const { error: deleteError } = await supabase
      .from('students')
      .delete()
      .eq('id', student.id)

    if (deleteError) {
      setError(deleteError.message)
      return
    }

    setSuccess('Student record deleted successfully.')
    await fetchStudents()
    await fetchResults()
  }

  function openAddResultForm() {
    setEditingResultId(null)
    setResultForm(emptyResult)
    setError('')
    setSuccess('')
    setShowResultForm(true)
  }

  function openEditResultForm(result) {
    setEditingResultId(result.id)
    setResultForm({
      student_id: result.student_id,
      subject: result.subject || '',
      term: result.term || 'Term 1',
      academic_year: String(result.academic_year),
      score: String(result.score)
    })
    setError('')
    setSuccess('')
    setShowResultForm(true)
  }

  function updateResultField(e) {
    setResultForm({ ...resultForm, [e.target.name]: e.target.value })
  }

  async function handleSaveResult(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    const score = Number(resultForm.score)
    const academicYear = Number(resultForm.academic_year)

    if (!Number.isFinite(score) || score < 0 || score > 100) {
      setError('Please enter a score between 0 and 100.')
      setSaving(false)
      return
    }

    if (!Number.isInteger(academicYear) || academicYear < 2000 || academicYear > 2100) {
      setError('Please enter a valid academic year.')
      setSaving(false)
      return
    }

    const resultData = {
      student_id: resultForm.student_id,
      subject: resultForm.subject.trim(),
      term: resultForm.term,
      academic_year: academicYear,
      score
    }

    const response = editingResultId
      ? await supabase
          .from('results')
          .update(resultData)
          .eq('id', editingResultId)
      : await supabase
          .from('results')
          .insert([resultData])

    if (response.error) {
      setError(response.error.message)
      setSaving(false)
      return
    }

    setSuccess(editingResultId ? 'Academic result updated successfully.' : 'Academic result saved successfully.')
    setShowResultForm(false)
    setEditingResultId(null)
    setResultForm(emptyResult)
    await fetchResults()
    setSaving(false)
  }

  async function handleDeleteResult(result) {
    const student = students.find(item => item.id === result.student_id)
    const studentName = student
      ? `${student.first_name} ${student.last_name}`
      : 'this student'

    const confirmed = window.confirm(
      `Delete the ${result.subject} result for ${studentName}? This cannot be undone.`
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    const { error: deleteError } = await supabase
      .from('results')
      .delete()
      .eq('id', result.id)

    if (deleteError) {
      setError(deleteError.message)
      return
    }

    setSuccess('Academic result deleted successfully.')
    await fetchResults()
  }

  function openAddAnnouncementForm() {
    setEditingAnnouncementId(null)
    setAnnouncementForm(emptyAnnouncement)
    setError('')
    setSuccess('')
    setShowAnnouncementForm(true)
  }

  function openEditAnnouncementForm(announcement) {
    setEditingAnnouncementId(announcement.id)
    setAnnouncementForm({
      title: announcement.title || '',
      content: announcement.content || '',
      category: announcement.category || 'General'
    })
    setError('')
    setSuccess('')
    setShowAnnouncementForm(true)
  }

  function updateAnnouncementField(e) {
    setAnnouncementForm({
      ...announcementForm,
      [e.target.name]: e.target.value
    })
  }

  async function handleSaveAnnouncement(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    const announcementData = {
      title: announcementForm.title.trim(),
      content: announcementForm.content.trim(),
      category: announcementForm.category || null
    }

    let response

    if (editingAnnouncementId) {
      response = await supabase
        .from('announcements')
        .update(announcementData)
        .eq('id', editingAnnouncementId)
    } else {
      const { data: userData, error: userError } = await supabase.auth.getUser()

      if (userError || !userData.user) {
        setError('Your administrator session could not be verified. Please sign in again.')
        setSaving(false)
        return
      }

      response = await supabase
        .from('announcements')
        .insert([{
          ...announcementData,
          created_by: userData.user.id,
          is_published: false,
          published_at: null
        }])
    }

    if (response.error) {
      setError(response.error.message)
      setSaving(false)
      return
    }

    setSuccess(
      editingAnnouncementId
        ? 'Announcement updated successfully.'
        : 'Announcement created successfully. Publish it when ready.'
    )
    setShowAnnouncementForm(false)
    setEditingAnnouncementId(null)
    setAnnouncementForm(emptyAnnouncement)
    await fetchAnnouncements()
    setSaving(false)
  }

  async function handleToggleAnnouncement(announcement) {
    setError('')
    setSuccess('')

    const publish = !announcement.is_published
    const { error: updateError } = await supabase
      .from('announcements')
      .update({
        is_published: publish,
        published_at: publish ? new Date().toISOString() : null
      })
      .eq('id', announcement.id)

    if (updateError) {
      setError(updateError.message)
      return
    }

    setSuccess(publish ? 'Announcement published successfully.' : 'Announcement unpublished successfully.')
    await fetchAnnouncements()
  }

  async function handleDeleteAnnouncement(announcement) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${announcement.title}"? This cannot be undone.`
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    const { error: deleteError } = await supabase
      .from('announcements')
      .delete()
      .eq('id', announcement.id)

    if (deleteError) {
      setError(deleteError.message)
      return
    }

    setSuccess('Announcement deleted successfully.')
    await fetchAnnouncements()
  }

  const filteredStudents = students.filter(student => {
    const query = search.toLowerCase()
    return (
      student.first_name.toLowerCase().includes(query) ||
      student.last_name.toLowerCase().includes(query) ||
      student.student_number.toLowerCase().includes(query) ||
      student.class_name.toLowerCase().includes(query)
    )
  })

  const totalMarks = results.reduce((sum, item) => sum + Number(item.score || 0), 0)
  const overallAverage = results.length ? totalMarks / results.length : 0
  const passedResults = results.filter(item => Number(item.score) >= 40).length
  const failedResults = results.length - passedResults
  const gradeCounts = results.reduce((counts, item) => {
    const grade = getGrade(item.score).grade
    counts[grade] = (counts[grade] || 0) + 1
    return counts
  }, {})
  const classPerformance = Object.values(results.reduce((groups, item) => {
    const student = students.find(person => person.id === item.student_id)
    const className = student?.class_name || 'Unassigned'
    if (!groups[className]) groups[className] = { className, total: 0, count: 0, passes: 0 }
    groups[className].total += Number(item.score || 0)
    groups[className].count += 1
    if (Number(item.score) >= 40) groups[className].passes += 1
    return groups
  }, {})).map(group => ({
    ...group,
    average: group.total / group.count,
    passRate: (group.passes / group.count) * 100
  })).sort((a, b) => a.className.localeCompare(b.className))
  const subjectPerformance = Object.values(results.reduce((groups, item) => {
    const subject = item.subject || 'Unspecified'
    if (!groups[subject]) groups[subject] = { subject, total: 0, count: 0, passes: 0 }
    groups[subject].total += Number(item.score || 0)
    groups[subject].count += 1
    if (Number(item.score) >= 40) groups[subject].passes += 1
    return groups
  }, {})).map(group => ({
    ...group,
    average: group.total / group.count,
    passRate: (group.passes / group.count) * 100
  })).sort((a, b) => a.subject.localeCompare(b.subject))

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h2>MALAMBWA SCHOOL</h2>
          <p>Administrator Portal</p>
        </div>
        <button className="logout-button" onClick={handleSignOut}>Sign Out</button>
      </header>

      <main className="dashboard-content">
        <Link to="/" className="dashboard-back"><ArrowLeft size={16} /> Public Website</Link>

        <span className="eyebrow">ADMINISTRATION</span>
        <h1>Welcome, {profile?.full_name || 'Administrator'}</h1>
        <p>Manage student records and school information from your dashboard.</p>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <Users size={28} />
            <h3>Student Management</h3>
            <p>{students.length} registered student records.</p>
          </div>
          <div className="dashboard-card">
            <BookOpen size={28} />
            <h3>Academic Results</h3>
            <p>{results.length} academic results recorded.</p>
          </div>
          <div className="dashboard-card">
            <Megaphone size={28} />
            <h3>Announcements</h3>
            <p>{announcements.length} announcements created.</p>
          </div>
        </div>

        {error && <div className="student-alert error-alert">{error}</div>}
        {success && <div className="student-alert success-alert">{success}</div>}

        <section className="student-management">
          <div className="student-management-heading">
            <div>
              <h2><GraduationCap size={25} /> Student Management</h2>
              <p>Register and manage student records.</p>
            </div>
            <button className="add-student-button" onClick={openAddForm}>
              <Plus size={17} /> Register Student
            </button>
          </div>

          {showForm && (
            <div className="student-form-card">
              <div className="form-card-heading">
                <h3>{editingId ? 'Edit Student' : 'Register New Student'}</h3>
                <button className="close-form-button" onClick={() => setShowForm(false)} type="button">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave} className="student-form">
                <div className="student-form-grid">
                  <div>
                    <label>Student Number *</label>
                    <input name="student_number" value={form.student_number} onChange={updateField} required />
                  </div>
                  <div>
                    <label>First Name *</label>
                    <input name="first_name" value={form.first_name} onChange={updateField} required />
                  </div>
                  <div>
                    <label>Last Name *</label>
                    <input name="last_name" value={form.last_name} onChange={updateField} required />
                  </div>
                  <div>
                    <label>Gender</label>
                    <select name="gender" value={form.gender} onChange={updateField}>
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label>Date of Birth</label>
                    <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={updateField} />
                  </div>
                  <div>
                    <label>Class *</label>
                    <input name="class_name" value={form.class_name} onChange={updateField} placeholder="e.g. Grade 10" required />
                  </div>
                  <div>
                    <label>Guardian Name</label>
                    <input name="guardian_name" value={form.guardian_name} onChange={updateField} />
                  </div>
                  <div>
                    <label>Guardian Phone</label>
                    <input name="guardian_phone" value={form.guardian_phone} onChange={updateField} />
                  </div>
                </div>

                <div className="student-form-actions">
                  <button type="button" className="cancel-button" onClick={() => setShowForm(false)}>Cancel</button>
                  <button type="submit" className="add-student-button" disabled={saving}>
                    {saving ? 'Saving...' : editingId ? 'Update Student' : 'Save Student'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="student-list-card">
            <div className="student-list-heading">
              <h3>Registered Students ({filteredStudents.length})</h3>
              <div className="student-search">
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Search students..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            {loading ? (
              <p className="student-empty">Loading student records...</p>
            ) : filteredStudents.length === 0 ? (
              <p className="student-empty">
                {search ? 'No matching students found.' : 'No students registered yet. Select Register Student to begin.'}
              </p>
            ) : (
              <div className="student-table-wrapper">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>Student Number</th>
                      <th>Student Name</th>
                      <th>Gender</th>
                      <th>Class</th>
                      <th>Guardian</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map(student => (
                      <tr key={student.id}>
                        <td>{student.student_number}</td>
                        <td>{student.first_name} {student.last_name}</td>
                        <td>{student.gender || '—'}</td>
                        <td>{student.class_name}</td>
                        <td>{student.guardian_name || '—'}</td>
                        <td>
                          <div className="student-row-actions">
                            <button title="Edit student" onClick={() => openEditForm(student)}>
                              <Pencil size={16} />
                            </button>
                            <button title="Delete student" className="delete-student-button" onClick={() => handleDelete(student)}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        <section className="student-management performance-analytics">
          <div className="student-management-heading">
            <div>
              <h2><BarChart3 size={25} /> Academic Performance Analysis</h2>
              <p>Summary of recorded results using ECZ-aligned grading bands.</p>
            </div>
          </div>
          {results.length === 0 ? (
            <div className="student-list-card"><p className="student-empty">Performance analysis will appear after results have been recorded.</p></div>
          ) : (
            <>
              <div className="analytics-summary-grid">
                <div className="analytics-card"><span>Overall Average</span><strong>{overallAverage.toFixed(2)}%</strong></div>
                <div className="analytics-card"><span>Pass Rate (40%+)</span><strong>{((passedResults / results.length) * 100).toFixed(1)}%</strong></div>
                <div className="analytics-card"><span>Passed Results</span><strong>{passedResults}</strong></div>
                <div className="analytics-card"><span>Failed Results</span><strong>{failedResults}</strong></div>
              </div>
              <div className="analytics-panels">
                <div className="student-list-card">
                  <h3>Grade Distribution</h3>
                  <div className="grade-distribution">
                    {[1,2,3,4,5,6,7,8,9].map(grade => (
                      <div className="grade-distribution-row" key={grade}>
                        <b>Grade {grade}</b><div className="grade-track"><span style={{ width: `${(gradeCounts[String(grade)] || 0) / results.length * 100}%` }} /></div><span>{gradeCounts[String(grade)] || 0}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="student-list-card">
                  <h3>Class Performance</h3>
                  <div className="student-table-wrapper">
                    <table className="student-table"><thead><tr><th>Class</th><th>Average</th><th>Pass Rate</th><th>Results</th></tr></thead>
                      <tbody>{classPerformance.map(group => <tr key={group.className}><td>{group.className}</td><td>{group.average.toFixed(2)}%</td><td>{group.passRate.toFixed(1)}%</td><td>{group.count}</td></tr>)}</tbody>
                    </table>
                  </div>
                </div>
                <div className="student-list-card">
                  <h3>Subject Performance</h3>
                  <div className="student-table-wrapper">
                    <table className="student-table"><thead><tr><th>Subject</th><th>Average</th><th>Pass Rate</th><th>Results</th></tr></thead>
                      <tbody>{subjectPerformance.map(group => <tr key={group.subject}><td>{group.subject}</td><td>{group.average.toFixed(2)}%</td><td>{group.passRate.toFixed(1)}%</td><td>{group.count}</td></tr>)}</tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>

        <section className="student-management results-management">
          <div className="student-management-heading">
            <div>
              <h2><BookOpen size={25} /> Academic Results</h2>
              <p>Record and manage student academic performance.</p>
            </div>
            <button
              className="add-student-button"
              onClick={openAddResultForm}
              disabled={students.length === 0}
            >
              <Plus size={17} /> Add Result
            </button>
          </div>

          {students.length === 0 && !loading && (
            <p className="student-empty">
              Register at least one student before adding academic results.
            </p>
          )}

          {showResultForm && (
            <div className="student-form-card">
              <div className="form-card-heading">
                <h3>{editingResultId ? 'Edit Academic Result' : 'Add Academic Result'}</h3>
                <button
                  className="close-form-button"
                  onClick={() => setShowResultForm(false)}
                  type="button"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSaveResult} className="student-form">
                <div className="student-form-grid">
                  <div>
                    <label>Student *</label>
                    <select
                      name="student_id"
                      value={resultForm.student_id}
                      onChange={updateResultField}
                      required
                    >
                      <option value="">Select student</option>
                      {students.map(student => (
                        <option key={student.id} value={student.id}>
                          {student.student_number} - {student.first_name} {student.last_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label>Subject *</label>
                    <input
                      name="subject"
                      value={resultForm.subject}
                      onChange={updateResultField}
                      placeholder="e.g. Mathematics"
                      required
                    />
                  </div>

                  <div>
                    <label>Term *</label>
                    <select
                      name="term"
                      value={resultForm.term}
                      onChange={updateResultField}
                      required
                    >
                      <option value="Term 1">Term 1</option>
                      <option value="Term 2">Term 2</option>
                      <option value="Term 3">Term 3</option>
                    </select>
                  </div>

                  <div>
                    <label>Academic Year *</label>
                    <input
                      type="number"
                      name="academic_year"
                      min="2000"
                      max="2100"
                      value={resultForm.academic_year}
                      onChange={updateResultField}
                      required
                    />
                  </div>

                  <div>
                    <label>Score (0–100) *</label>
                    <input
                      type="number"
                      name="score"
                      min="0"
                      max="100"
                      step="0.01"
                      value={resultForm.score}
                      onChange={updateResultField}
                      placeholder="Enter score"
                      required
                    />
                  </div>
                </div>

                <div className="student-form-actions">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setShowResultForm(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="add-student-button" disabled={saving}>
                    {saving ? 'Saving...' : editingResultId ? 'Update Result' : 'Save Result'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="student-list-card">
            <div className="student-list-heading">
              <h3>Recorded Results ({results.length})</h3>
            </div>

            {resultsLoading ? (
              <p className="student-empty">Loading academic results...</p>
            ) : results.length === 0 ? (
              <p className="student-empty">No academic results have been recorded yet.</p>
            ) : (
              <div className="student-table-wrapper">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>Student Number</th>
                      <th>Student Name</th>
                      <th>Class</th>
                      <th>Subject</th>
                      <th>Term</th>
                      <th>Year</th>
                      <th>Score</th>
                      <th>Grade</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map(result => {
                      const student = students.find(item => item.id === result.student_id)

                      return (
                        <tr key={result.id}>
                          <td>{student?.student_number || 'Unknown'}</td>
                          <td>
                            {student
                              ? `${student.first_name} ${student.last_name}`
                              : 'Student not found'}
                          </td>
                          <td>{student?.class_name || '—'}</td>
                          <td>{result.subject}</td>
                          <td>{result.term}</td>
                          <td>{result.academic_year}</td>
                          <td>{Number(result.score).toFixed(2)}%</td>
                          <td><span className="grade-pill">{getGrade(result.score).grade} - {getGrade(result.score).description}</span></td>
                          <td>
                            <div className="student-row-actions">
                              {student && <button title="Download student report (PDF)" onClick={() => printStudentReport(student, results.filter(item => item.student_id === student.id))}><FileDown size={16} /></button>}
                              <button title="Edit result" onClick={() => openEditResultForm(result)}>
                                <Pencil size={16} />
                              </button>
                              <button
                                title="Delete result"
                                className="delete-student-button"
                                onClick={() => handleDeleteResult(result)}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        <section className="student-management announcements-management">
          <div className="student-management-heading">
            <div>
              <h2><Megaphone size={25} /> Announcements Management</h2>
              <p>Create, edit and publish school announcements.</p>
            </div>
            <button className="add-student-button" onClick={openAddAnnouncementForm}>
              <Plus size={17} /> Create Announcement
            </button>
          </div>

          {showAnnouncementForm && (
            <div className="student-form-card">
              <div className="form-card-heading">
                <h3>{editingAnnouncementId ? 'Edit Announcement' : 'Create Announcement'}</h3>
                <button
                  className="close-form-button"
                  onClick={() => setShowAnnouncementForm(false)}
                  type="button"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSaveAnnouncement} className="student-form">
                <div className="student-form-grid">
                  <div>
                    <label>Announcement Title *</label>
                    <input
                      name="title"
                      value={announcementForm.title}
                      onChange={updateAnnouncementField}
                      placeholder="Enter announcement title"
                      maxLength="150"
                      required
                    />
                  </div>

                  <div>
                    <label>Category</label>
                    <select
                      name="category"
                      value={announcementForm.category}
                      onChange={updateAnnouncementField}
                    >
                      <option value="General">General</option>
                      <option value="Academic">Academic</option>
                      <option value="Events">Events</option>
                      <option value="Admissions">Admissions</option>
                      <option value="Examinations">Examinations</option>
                    </select>
                  </div>

                  <div className="announcement-content-field">
                    <label>Announcement Content *</label>
                    <textarea
                      name="content"
                      value={announcementForm.content}
                      onChange={updateAnnouncementField}
                      placeholder="Write the announcement here..."
                      rows="5"
                      required
                    />
                  </div>
                </div>

                <div className="student-form-actions">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setShowAnnouncementForm(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="add-student-button" disabled={saving}>
                    {saving ? 'Saving...' : editingAnnouncementId ? 'Update Announcement' : 'Save Announcement'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="student-list-card">
            <div className="student-list-heading">
              <h3>All Announcements ({announcements.length})</h3>
            </div>

            {announcementsLoading ? (
              <p className="student-empty">Loading announcements...</p>
            ) : announcements.length === 0 ? (
              <p className="student-empty">No announcements created yet. Select Create Announcement to begin.</p>
            ) : (
              <div className="student-table-wrapper">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {announcements.map(announcement => (
                      <tr key={announcement.id}>
                        <td>{announcement.title}</td>
                        <td>{announcement.category || 'General'}</td>
                        <td>{announcement.is_published ? 'Published' : 'Draft'}</td>
                        <td>
                          {new Date(announcement.created_at).toLocaleDateString()}
                        </td>
                        <td>
                          <div className="student-row-actions">
                            <button
                              type="button"
                              title="Edit announcement"
                              onClick={() => openEditAnnouncementForm(announcement)}
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              type="button"
                              title={announcement.is_published ? 'Unpublish announcement' : 'Publish announcement'}
                              onClick={() => handleToggleAnnouncement(announcement)}
                            >
                              <Megaphone size={16} />
                            </button>
                            <button
                              type="button"
                              title="Delete announcement"
                              className="delete-student-button"
                              onClick={() => handleDeleteAnnouncement(announcement)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

function StudentDashboard({ profile }) {
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [results, setResults] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function fetchStudentPortalData() {
      setLoading(true)
      setError('')

      const { data: userData, error: userError } = await supabase.auth.getUser()

      if (userError || !userData.user) {
        if (active) {
          setError('Your login session could not be verified. Please sign in again.')
          setLoading(false)
        }
        return
      }

      const { data: studentData, error: studentError } = await supabase
        .from('students')
        .select('id, student_number, first_name, last_name, gender, date_of_birth, class_name, guardian_name, guardian_phone')
        .eq('user_id', userData.user.id)
        .maybeSingle()

      if (studentError) {
        if (active) {
          setError(studentError.message)
          setLoading(false)
        }
        return
      }

      if (!studentData) {
        if (active) {
          setStudent(null)
          setResults([])
          setError('No student record is linked to this account. Please contact the school administrator.')
        }
      } else {
        const { data: resultData, error: resultError } = await supabase
          .from('results')
          .select('id, subject, term, academic_year, score, created_at')
          .eq('student_id', studentData.id)
          .order('academic_year', { ascending: false })

        if (active) {
          setStudent(studentData)
          setResults(resultData || [])
          if (resultError) setError(`Your profile loaded, but results could not be retrieved: ${resultError.message}`)
        }
      }

      const { data: announcementData, error: announcementError } = await supabase
        .from('announcements')
        .select('id, title, content, category, published_at, created_at')
        .eq('is_published', true)
        .order('published_at', { ascending: false, nullsFirst: false })

      if (active) {
        setAnnouncements(announcementData || [])
        if (announcementError && !studentError) {
          setError(current => current || `Announcements could not be retrieved: ${announcementError.message}`)
        }
        setLoading(false)
      }
    }

    fetchStudentPortalData()

    return () => {
      active = false
    }
  }, [])

  async function handleSignOut() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  function formatDate(value) {
    if (!value) return '—'
    return new Date(`${value}T00:00:00`).toLocaleDateString()
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h2>MALAMBWA SCHOOL</h2>
          <p>Student Portal</p>
        </div>
        <button className="logout-button" onClick={handleSignOut}>Sign Out</button>
      </header>

      <main className="dashboard-content">
        <span className="eyebrow">STUDENT PORTAL</span>
        <h1>Welcome, {student?.first_name || profile?.full_name || 'Student'}</h1>
        <p>View your student information, academic performance and school updates.</p>

        {error && <div className="student-alert error-alert">{error}</div>}

        {loading ? (
          <p className="student-empty">Loading your student portal...</p>
        ) : (
          <>
            <section className="student-management">
              <div className="student-management-heading">
                <div>
                  <h2><GraduationCap size={25} /> My Student Profile</h2>
                  <p>Your registered student information.</p>
                </div>
              </div>

              {student ? (
                <div className="dashboard-grid">
                  <div className="dashboard-card">
                    <span className="eyebrow">STUDENT NUMBER</span>
                    <h3>{student.student_number}</h3>
                  </div>
                  <div className="dashboard-card">
                    <span className="eyebrow">FULL NAME</span>
                    <h3>{student.first_name} {student.last_name}</h3>
                  </div>
                  <div className="dashboard-card">
                    <span className="eyebrow">CLASS</span>
                    <h3>{student.class_name}</h3>
                  </div>
                  <div className="dashboard-card">
                    <span className="eyebrow">GENDER</span>
                    <h3>{student.gender || 'Not provided'}</h3>
                  </div>
                  <div className="dashboard-card">
                    <span className="eyebrow">DATE OF BIRTH</span>
                    <h3>{formatDate(student.date_of_birth)}</h3>
                  </div>
                  <div className="dashboard-card">
                    <span className="eyebrow">GUARDIAN</span>
                    <h3>{student.guardian_name || 'Not provided'}</h3>
                    {student.guardian_phone && <p>{student.guardian_phone}</p>}
                  </div>
                </div>
              ) : (
                <p className="student-empty">Your student profile is not available.</p>
              )}
            </section>

            <section className="student-management results-management">
              <div className="student-management-heading">
                <div>
                  <h2><BookOpen size={25} /> My Academic Results</h2>
                  <p>Your recorded subject results and grades.</p>
                </div>
                {student && results.length > 0 && <button className="add-student-button" onClick={() => printStudentReport(student, results)}><FileDown size={17} /> Download Report PDF</button>}
              </div>

              {!student ? (
                <p className="student-empty">A linked student profile is required to view results.</p>
              ) : results.length === 0 ? (
                <p className="student-empty">No academic results have been recorded for you yet.</p>
              ) : (
                <div className="student-list-card">
                  <div className="student-table-wrapper">
                    <table className="student-table">
                      <thead>
                        <tr>
                          <th>Subject</th>
                          <th>Term</th>
                          <th>Academic Year</th>
                          <th>Score</th>
                          <th>Grade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.map(result => (
                          <tr key={result.id}>
                            <td>{result.subject}</td>
                            <td>{result.term}</td>
                            <td>{result.academic_year}</td>
                            <td>{Number(result.score).toFixed(2)}%</td>
                            <td><span className="grade-pill">{getGrade(result.score).grade} - {getGrade(result.score).description}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>

            <section className="student-management announcements-management">
              <div className="student-management-heading">
                <div>
                  <h2><Megaphone size={25} /> School Announcements</h2>
                  <p>Latest updates published by the school.</p>
                </div>
              </div>

              {announcements.length === 0 ? (
                <p className="student-empty">There are no published announcements at the moment.</p>
              ) : (
                <div className="feature-grid">
                  {announcements.map(announcement => (
                    <article className="feature-card" key={announcement.id}>
                      <span className="eyebrow">{announcement.category || 'School Update'}</span>
                      <h3>{announcement.title}</h3>
                      <p>{announcement.content}</p>
                      <small>
                        {announcement.published_at
                          ? new Date(announcement.published_at).toLocaleDateString()
                          : new Date(announcement.created_at).toLocaleDateString()}
                      </small>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}

function App() {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [profileLoading, setProfileLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function loadSession() {
      const { data } = await supabase.auth.getSession()
      if (!active) return

      setSession(data.session)

      if (data.session) {
        const { data: userProfile } = await supabase
          .from('profiles')
          .select('full_name, role')
          .eq('id', data.session.user.id)
          .single()

        if (active) setProfile(userProfile || null)
      }

      if (active) setProfileLoading(false)
    }

    loadSession()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession)
        if (!newSession) {
          setProfile(null)
          setProfileLoading(false)
        } else {
          setProfileLoading(true)
        }
      }
    )

    return () => {
      active = false
      authListener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    let active = true

    async function loadProfile() {
      if (!session) {
        setProfile(null)
        setProfileLoading(false)
        return
      }

      setProfileLoading(true)

      const { data } = await supabase
        .from('profiles')
        .select('full_name, role')
        .eq('id', session.user.id)
        .single()

      if (active) {
        setProfile(data || null)
        setProfileLoading(false)
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [session])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            session
              ? profileLoading
                ? <p className="loading-message">Loading account...</p>
                : profile
                  ? <Navigate to={profile.role === 'admin' ? '/admin' : '/student'} replace />
                  : <Login setProfile={setProfile} />
              : <Login setProfile={setProfile} />
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              session={session}
              profile={profile}
              profileLoading={profileLoading}
              requiredRole="admin"
            >
              <AdminDashboard profile={profile} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student"
          element={
            <ProtectedRoute
              session={session}
              profile={profile}
              profileLoading={profileLoading}
              requiredRole="student"
            >
              <StudentDashboard profile={profile} />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App