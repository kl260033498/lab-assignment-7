import { BookOpen, CalendarDays, Check, GraduationCap, Mail, ShieldCheck, UserRound } from 'lucide-react'
import Dialog from './Dialog.jsx'

const statusClass = (status) => status.toLowerCase().replaceAll(' ', '-')

export default function StudentDetails({ student, open, onClose }) {
  if (!student) return null

  return (
    <Dialog open={open} onClose={onClose} titleId="student-details-title" descriptionId="student-details-description" label="Student details">
      <div className="detail-hero">
        <div className={`detail-avatar avatar-${student.accent}`}>{student.initials}</div>
        <div className="detail-hero-copy">
          <span className={`status-pill status-${statusClass(student.status)}`}><span className="status-dot" />{student.status}</span>
          <h2 id="student-details-title">{student.name}</h2>
          <p id="student-details-description">{student.program} <span>·</span> {student.year}</p>
        </div>
      </div>
      <div className="detail-cgpa">
        <div><span className="eyebrow">Cumulative GPA</span><strong>{student.cgpa.toFixed(2)}<small> / 4.00</small></strong></div>
        <div className="detail-score-badge"><GraduationCap size={18} />{student.cgpa >= 3.7 ? 'Dean’s list range' : student.cgpa >= 2.5 ? 'On track' : 'Advisor review'}</div>
        <div className="detail-progress"><span style={{ width: `${(student.cgpa / 4) * 100}%` }} /></div>
      </div>
      <div className="detail-section">
        <h3>Student information</h3>
        <dl className="detail-grid">
          <div className="detail-field"><dt><UserRound size={15} />Register number</dt><dd>{student.registerNumber}</dd></div>
          <div className="detail-field"><dt><BookOpen size={15} />Department</dt><dd>{student.department}</dd></div>
          <div className="detail-field"><dt><Mail size={15} />University email</dt><dd><a href={`mailto:${student.email}`}>{student.email}</a></dd></div>
          <div className="detail-field"><dt><CalendarDays size={15} />Attendance</dt><dd>{student.attendance}% <span className="field-subtle">this term</span></dd></div>
          <div className="detail-field"><dt><GraduationCap size={15} />Credits completed</dt><dd>{student.credits} credits</dd></div>
          <div className="detail-field"><dt><ShieldCheck size={15} />Academic advisor</dt><dd>{student.advisor}</dd></div>
        </dl>
      </div>
      <div className="detail-footer"><span><Check size={15} />Record updated this semester</span><button type="button" className="done-button" onClick={onClose}>Done</button></div>
    </Dialog>
  )
}
