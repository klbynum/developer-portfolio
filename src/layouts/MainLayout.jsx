import Sidebar from '../components/Sidebar.jsx'
import Header from '../components/Header.jsx'
import '../styles/layout.css'
function MainLayout({ children }) {
  return (
    <div className="app-layout">
        <Sidebar />
        <div className="page-container">
            <Header title="Dashboard" />
            <main>
                {children}
            </main>
        </div>
    </div>
  )
}

export default MainLayout