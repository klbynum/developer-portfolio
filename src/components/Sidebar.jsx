import { useState } from 'react'

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <aside className="sidebar">
      <h2>KB. Portfolio</h2>
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setIsOpen(previous => !previous)}
        aria-expanded={isOpen}
        aria-controls="sidebar-navigation"
      >
        {isOpen ? 'Close Menu' : 'Menu'}
      </button>
      <nav 
        id="sidebar-navigation" 
        aria-label="Main navigation"
        className={isOpen ? 'sidebar-nav open' : 'sidebar-nav'}
      > 
        <ul>
            <li>Dashboard</li>
            <li>Software Development</li>
            <li>Cybersecurity</li>
            <li>Data Science & Machine Learning</li>
            <li>About Me</li>
            <li>Download Resume</li>
            <li>Contact</li>
        </ul>  
      </nav>
    </aside>
  )
}

export default Sidebar