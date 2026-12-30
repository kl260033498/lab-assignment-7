import { SearchX } from 'lucide-react'
import StudentCard from './StudentCard.jsx'

export default function StudentList({ students, onSelect }) {
  if (students.length === 0) {
    return <div className="empty-state"><span className="empty-icon"><SearchX size={24} /></span><h3>No students found</h3><p>Try another name, register number, or filter.</p></div>
  }
  return <div className="student-grid" aria-live="polite">
    {students.map((student) => <StudentCard key={student.id} student={student} onSelect={onSelect} />)}
  </div>
}
