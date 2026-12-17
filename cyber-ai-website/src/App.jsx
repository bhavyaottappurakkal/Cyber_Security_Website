import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollRevealManager from './components/ScrollRevealManager'
import OnePage from './pages/OnePage'
import About from './pages/About'
import Academics from './pages/Academics'
import Undergraduate from './pages/Undergraduate'
import Research from './pages/Research'
import ResearchDetail from './pages/ResearchDetail'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Publications from './pages/Publications'
import Whitepapers from './pages/Whitepapers'
import Placements from './pages/Placements'
import NewsEvents from './pages/NewsEvents'
import Contact from './pages/Contact'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import PostGraduate from './pages/PostGraduate'
import PhD from './pages/PhD'
import OnlineMCA from './pages/OnlineMCA'
import Leadership from './pages/Leadership'
import People from './pages/People'
import FacultyProfile from './pages/FacultyProfile'
import ProgramDetail from './pages/ProgramDetail'
import './App.css'

// Routes where Navbar and Footer should be hidden
const HIDDEN_CHROME_ROUTES = ['/cyber-panel', '/admin/dashboard']

function AppLayout() {
  const location = useLocation()
  const hideChrome = HIDDEN_CHROME_ROUTES.includes(location.pathname)

  return (
    <div className={hideChrome ? '' : 'app'}>
      {!hideChrome && <ScrollRevealManager />}
      {!hideChrome && <Navbar />}
      <main className={hideChrome ? '' : `main-content${location.pathname === '/' ? ' main-content--home' : ''}`}>
        <div key={location.pathname} className={hideChrome ? '' : 'page-enter'}>
          <Routes>
            <Route path="/" element={<OnePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/leadership" element={<Leadership />} />
            <Route path="/people" element={<People />} />
            <Route path="/people/:id" element={<FacultyProfile />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/academics/undergraduate" element={<Undergraduate />} />
            <Route path="/academics/postgraduate" element={<PostGraduate />} />
            <Route path="/academics/phd" element={<PhD />} />
            <Route path="/academics/online-mca" element={<OnlineMCA />} />
            <Route path="/academics/program/:id" element={<ProgramDetail />} />
            <Route path="/research" element={<Research />} />
            <Route path="/research/:slug" element={<ResearchDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/whitepapers" element={<Whitepapers />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/news-events" element={<NewsEvents />} />
            <Route path="/contact" element={<Contact />} />
            {/* Admin login — hidden from public nav */}
            <Route path="/cyber-panel" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </div>
      </main>
      {!hideChrome && <Footer />}
    </div>
  )
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppLayout />
    </Router>
  )
}

export default App
