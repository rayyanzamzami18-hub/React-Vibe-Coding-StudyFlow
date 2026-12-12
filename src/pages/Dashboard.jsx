
import { Link } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'

function Dashboard() {
  const { tasks } = useTasks()

  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  const pending = total - completed
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

  const recentTasks = [...tasks].slice(-4).reverse()

  const stats = [
    {
      title: 'Total Tasks',
      value: total,
      icon: '📋',
      color: 'text-indigo-400',
      background: 'bg-indigo-500/10',
    },
    {
      title: 'Completed',
      value: completed,
      icon: '✅',
      color: 'text-green-400',
      background: 'bg-green-500/10',
    },
    {
      title: 'Pending',
      value: pending,
      icon: '⏳',
      color: 'text-yellow-400',
      background: 'bg-yellow-500/10',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Hero Section */}
        <section className="relative mb-10 overflow-hidden rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-950 via-slate-900 to-slate-900 p-8 md:p-12">
          <div className="relative z-10 max-w-2xl">
            <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-indigo-300">
              Your Learning Journey
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl">
              Welcome back to
              <span className="block text-indigo-400">StudyFlow!</span>
            </h1>

            <p className="mt-5 max-w-lg leading-7 text-slate-300">
              Stay organized, manage your learning activities, and make
              every day a step toward your goals.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/manage"
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold transition hover:bg-indigo-500"
              >
                Manage Tasks →
              </Link>

              <Link
                to="/explore"
                className="rounded-xl border border-slate-600 px-6 py-3 font-semibold transition hover:border-indigo-400 hover:bg-white/5"
              >
                Explore Activities
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-20 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" />
        </section>

        {/* Statistics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-2xl font-bold">Your Overview</h2>
            <p className="mt-1 text-sm text-slate-400">
              A quick look at your learning progress.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{stat.title}</p>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.background}`}>
                    {stat.icon}
                  </span>
                </div>

                <h3 className={`mt-5 text-4xl font-bold ${stat.color}`}>
                  {stat.value}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* Progress */}
        <section className="mb-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">Learning Progress</h2>
              <p className="mt-1 text-sm text-slate-400">
                Keep going, you're making progress!
              </p>
            </div>

            <span className="text-3xl font-extrabold text-indigo-400">
              {progress}%
            </span>
          </div>

          <div className="h-4 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-linear-to-r from-indigo-600 to-purple-500 transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-4 flex justify-between text-sm text-slate-400">
            <span>{completed} completed</span>
            <span>{pending} remaining</span>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-10">
          <h2 className="mb-5 text-2xl font-bold">Quick Actions</h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Link
              to="/manage"
              className="group rounded-2xl border border-indigo-500/20 bg-linear-to-br from-indigo-500/10 to-slate-900 p-6 transition hover:border-indigo-500/60"
            >
              <span className="text-3xl">📝</span>
              <h3 className="mt-4 text-xl font-bold group-hover:text-indigo-400">
                Manage Your Tasks →
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Create new tasks, update your progress, and organize
                your daily learning activities.
              </p>
            </Link>

            <Link
              to="/explore"
              className="group rounded-2xl border border-purple-500/20 bg-linear-to-br from-purple-500/10 to-slate-900 p-6 transition hover:border-purple-500/60"
            >
              <span className="text-3xl">🚀</span>
              <h3 className="mt-4 text-xl font-bold group-hover:text-purple-400">
                Discover Activities →
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Find interesting activities and add new learning
                goals to your personal planner.
              </p>
            </Link>
          </div>
        </section>

        {/* Recent Tasks */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">Recent Tasks</h2>
              <p className="mt-1 text-sm text-slate-400">
                Your latest learning activities.
              </p>
            </div>

            <Link
              to="/manage"
              className="text-sm font-semibold text-indigo-400 transition hover:text-indigo-300"
            >
              View All →
            </Link>
          </div>

          {recentTasks.length > 0 ? (
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className={`font-semibold ${task.completed ? 'text-slate-500 line-through' : 'text-white'}`}>
                      {task.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      {task.category}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                      task.completed
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-yellow-500/10 text-yellow-400'
                    }`}
                  >
                    {task.completed ? 'Completed' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-700 py-10 text-center">
              <p className="text-3xl">📚</p>
              <h3 className="mt-3 font-semibold">No tasks yet</h3>
              <p className="mt-2 text-sm text-slate-400">
                Start your learning journey by adding your first task.
              </p>

              <Link
                to="/explore"
                className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold hover:bg-indigo-500"
              >
                Explore Activities →
              </Link>
            </div>
          )}
        </section>

      </div>
    </div>
  )
}

export default Dashboard
