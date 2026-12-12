
import { NavLink, Link } from 'react-router-dom'

function Navbar() {
  const links = [
    { name: 'Dashboard', path: '/', end: true },
    { name: 'Explore', path: '/explore' },
    { name: 'Manage', path: '/manage' },
    { name: 'About', path: '/about' },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-black text-white shadow-lg shadow-indigo-600/20">
            S
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              StudyFlow
            </h1>
            <p className="text-xs text-slate-400">
              Plan. Learn. Grow.
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="flex flex-wrap items-center gap-2">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2 text-sm font-medium transition duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

      </div>
    </nav>
  )
}

export default Navbar
