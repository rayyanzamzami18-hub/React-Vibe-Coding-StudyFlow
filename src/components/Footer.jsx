
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold">
            Study<span className="text-indigo-400">Flow</span>
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Plan your learning. Build your future.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
          <Link to="/" className="transition hover:text-indigo-400">
            Dashboard
          </Link>
          <Link to="/explore" className="transition hover:text-indigo-400">
            Explore
          </Link>
          <Link to="/manage" className="transition hover:text-indigo-400">
            Manage
          </Link>
          <Link to="/about" className="transition hover:text-indigo-400">
            About
          </Link>
        </div>

      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-slate-800 pt-6 text-center">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} StudyFlow. Created by Roy ZX.
        </p>
        <p className="mt-2 text-xs text-slate-600">
          Built with React, Tailwind CSS, and JavaScript.
        </p>
      </div>
    </footer>
  )
}

export default Footer
