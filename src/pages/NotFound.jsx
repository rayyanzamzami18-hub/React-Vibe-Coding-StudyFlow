
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-slate-950 px-5 py-16 text-center text-white">
      <div className="max-w-xl">
        <p className="text-8xl font-black tracking-tighter text-indigo-500">
          404
        </p>

        <h1 className="mt-6 text-3xl font-bold">
          Page Not Found
        </h1>

        <p className="mt-4 leading-relaxed text-slate-400">
          Sorry, the page you are looking for does not exist or may have been moved.
          Let's get you back to your study planner.
        </p>

        <Link
          to="/"
          className="mt-8 inline-block rounded-xl bg-indigo-600 px-7 py-3 font-semibold transition hover:bg-indigo-500"
        >
          Back to Dashboard
        </Link>
      </div>
    </main>
  )
}

export default NotFound
