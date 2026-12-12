
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { TaskProvider } from './context/TaskContext'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import TaskDetail from './pages/TaskDetail'
import Manage from './pages/Manage'
import About from './pages/About'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <TaskProvider>
        <div className="min-h-screen bg-slate-950 text-white flex flex-col">

          <Navbar />

          <main className="p-8 flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/explore/:id" element={<TaskDetail />} />
              <Route path="/manage" element={<Manage />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />

        </div>
      </TaskProvider>
    </BrowserRouter>
  )
}

export default App
