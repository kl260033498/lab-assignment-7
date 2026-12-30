import { ArrowUpRight } from 'lucide-react'

const statusClass = (status) => status.toLowerCase().replaceAll(' ', '-')

export default function StudentCard({ student, onSelect }) {
  const progressWidth = Math.max(4, Math.min(100, (student.cgpa / 4) * 100))

  return (
    <article className="student-card">
      <div className="card-topline">
        <div className={`student-avatar avatar-${student.accent}`} aria-hidden="true">{student.initials}</div>
        <span className={`status-pill status-${statusClass(student.status)}`}><span className="status-dot" />{student.status}</span>
      </div>
      <div className="student-identity">
        <h3>{student.name}</h3>
        <p>{student.department}</p>
      </div>
      <div className="student-reg">{student.registerNumber}</div>
      <div className="card-bottomline">
        <div className="cgpa-block">
          <div className="cgpa-label"><span>CGPA</span><strong>{student.cgpa.toFixed(2)}<small> / 4.00</small></strong></div>
          <div className="progress-track" role="img" aria-label={`CGPA ${student.cgpa.toFixed(2)} out of 4.00`}><span style={{ width: `${progressWidth}%` }} /></div>
        </div>
        <button className="details-button" onClick={() => onSelect(student)} aria-label={`View details for ${student.name}`}>
          <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
