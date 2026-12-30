import { useCallback, useMemo, useState } from 'react'
import { Activity, ArrowDownUp, BookOpen, ChevronDown, GraduationCap, LayoutDashboard, SlidersHorizontal, Users } from 'lucide-react'
import Header from './components/Header.jsx'
import StudentList from './components/StudentList.jsx'
import StudentDetails from './components/StudentDetails.jsx'
import { students } from './data/students.js'

const departments = ['All departments', ...new Set(students.map((student) => student.department))]
const statusOptions = ['All statuses', ...new Set(students.map((student) => student.status))]

export default function App() {
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [department, setDepartment] = useState('All departments')
  const [status, setStatus] = useState('All statuses')

  const filteredStudents = useMemo(() => {
    const query = searchValue.trim().toLowerCase()
    return students.filter((student) => {
      const matchesSearch = !query || `${student.name} ${student.registerNumber} ${student.department}`.toLowerCase().includes(query)
      return matchesSearch && (department === 'All departments' || student.department === department) && (status === 'All statuses' || student.status === status)
    })
  }, [searchValue, department, status])

  function openStudent(student) {
    setSelectedStudent(student)
    setIsDialogOpen(true)
  }

  const closeDialog = useCallback(() => setIsDialogOpen(false), [])

  const excellentCount = students.filter((student) => student.status === 'Excellent').length
  const averageCgpa = (students.reduce((sum, student) => sum + student.cgpa, 0) / students.length).toFixed(2)

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Northstar University home">
          <span className="brand-mark">✳</span>
          <span className="brand-name">northstar<small>UNIVERSITY</small></span>
        </a>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="main-nav">
          <a href="#overview" className="nav-item"><LayoutDashboard size={18} />Overview</a>
          <a href="#students" className="nav-item active" aria-current="page"><Users size={18} />Students<span className="nav-count">08</span></a>
          <a href="#academics" className="nav-item"><BookOpen size={18} />Academics</a>
          <a href="#reports" className="nav-item"><Activity size={18} />Reports</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="term-card"><span className="term-icon"><GraduationCap size={17} /></span><div><span>ACADEMIC TERM</span><strong>Fall 2025</strong></div><ChevronDown size={15} /></div>
          <div className="sidebar-user"><span className="user-avatar">TM</span><div><strong>Dr. Taylor Morgan</strong><span>Faculty account</span></div></div>
        </div>
      </aside>

      <main className="main-area" id="students">
        <Header searchValue={searchValue} onSearchChange={setSearchValue} />
        <section className="page-content" aria-labelledby="page-title">
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Students</strong></div>
          <div className="page-heading">
            <div><div className="season-label"><span className="season-dot" />FALL SEMESTER 2025</div><h1 id="page-title">Student directory<span className="heading-period">.</span></h1><p>A closer look at your students’ academic journey.</p></div>
            <button className="export-button" type="button" onClick={() => window.print()}><ArrowDownUp size={16} />Export overview</button>
          </div>

          <div className="overview-strip" aria-label="Student overview">
            <div className="overview-stat"><span className="stat-icon stat-icon-blue"><Users size={18} /></span><div><span>Total students</span><strong>{students.length}<small> records</small></strong></div><span className="stat-note">+2 this term</span></div>
            <span className="stat-separator" />
            <div className="overview-stat"><span className="stat-icon stat-icon-green"><GraduationCap size={19} /></span><div><span>Average CGPA</span><strong>{averageCgpa}<small> / 4.00</small></strong></div><span className="stat-note positive">↗ 0.14</span></div>
            <span className="stat-separator" />
            <div className="overview-stat"><span className="stat-icon stat-icon-orange"><Activity size={18} /></span><div><span>Dean’s list</span><strong>{excellentCount}<small> students</small></strong></div><span className="stat-note">This semester</span></div>
          </div>

          <div className="directory-heading"><div><h2>All students <span>{filteredStudents.length}</span></h2><p>Manage and review academic records</p></div><button className="filter-button" type="button" onClick={() => { setDepartment('All departments'); setStatus('All statuses'); setSearchValue('') }}><SlidersHorizontal size={16} />Reset filters</button></div>
          <div className="filters-row">
            <label className="select-wrap"><span className="sr-only">Filter by department</span><select value={department} onChange={(event) => setDepartment(event.target.value)}>{departments.map((value) => <option key={value}>{value}</option>)}</select><ChevronDown size={15} /></label>
            <label className="select-wrap"><span className="sr-only">Filter by academic status</span><select value={status} onChange={(event) => setStatus(event.target.value)}>{statusOptions.map((value) => <option key={value}>{value}</option>)}</select><ChevronDown size={15} /></label>
            <span className="results-label">Showing <strong>{filteredStudents.length}</strong> of {students.length}</span>
          </div>
          <StudentList students={filteredStudents} onSelect={openStudent} />
          <footer className="page-footer"><span>Northstar University · Registrar’s Office</span><span>Student records are confidential</span></footer>
        </section>
      </main>
      <StudentDetails student={selectedStudent} open={isDialogOpen} onClose={closeDialog} />
    </div>
  )
}
