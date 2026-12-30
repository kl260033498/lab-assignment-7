import { Bell, ChevronDown, Search } from 'lucide-react'

export default function Header({ searchValue, onSearchChange }) {
  return (
    <header className="topbar">
      <div className="mobile-brand"><span className="brand-mark">✳</span><span>northstar</span></div>
      <label className="searchbox">
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">Search students</span>
        <input value={searchValue} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search students, register no…" />
        <kbd>⌘ K</kbd>
      </label>
      <div className="topbar-right">
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><span className="notification-dot" /></button>
        <span className="topbar-divider" />
        <button className="profile-menu" aria-label="Account menu for Dr. Taylor Morgan">
          <span className="user-avatar">TM</span>
          <span className="user-meta"><strong>Dr. Taylor Morgan</strong><small>Faculty</small></span>
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
