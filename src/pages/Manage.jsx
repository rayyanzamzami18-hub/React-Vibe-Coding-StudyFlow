
import { useState } from 'react'
import { useTasks } from '../context/TaskContext'

function Manage() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks()

  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('General')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim()) {
      setMessage('Please enter a task title.')
      return
    }

    addTask(title.trim(), category)
    setTitle('')
    setCategory('General')
    setMessage('Task added successfully!')
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.category.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' ||
      (filter === 'Completed' && task.completed) ||
      (filter === 'Pending' && !task.completed)

    return matchesSearch && matchesFilter
  })

  const completed = tasks.filter((task) => task.completed).length
  const pending = tasks.length - completed

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">

        <section className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Your Workspace
          </p>
          <h1 className="text-4xl font-bold md:text-5xl">
            Manage Your Tasks
          </h1>
          <p className="mt-4 max-w-2xl text-slate-400">
            Organize your activities, track your progress, and stay productive every day.
          </p>
        </section>

        <section className="mb-8 grid gap-5 sm:grid-cols-3">
          {[
            { label: 'Total Tasks', value: tasks.length, color: 'text-indigo-400' },
            { label: 'Completed', value: completed, color: 'text-emerald-400' },
            { label: 'Pending', value: pending, color: 'text-amber-400' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm text-slate-400">{stat.label}</p>
              <p className={`mt-3 text-4xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8">
          <h2 className="mb-2 text-2xl font-bold">Create New Task</h2>
          <p className="mb-6 text-sm text-slate-400">
            Add a new activity to your study planner.
          </p>

          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-[1fr_200px_auto]">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your task..."
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
            >
              <option>General</option>
              <option>Programming</option>
              <option>Mathematics</option>
              <option>English</option>
              <option>Science</option>
              <option>Personal</option>
            </select>

            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold transition hover:bg-indigo-500"
            >
              + Add Task
            </button>
          </form>

          {message && (
            <p className="mt-4 text-sm text-indigo-300">{message}</p>
          )}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8">
          <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold">My Tasks</h2>
              <p className="mt-1 text-sm text-slate-400">
                Keep track of everything you need to do.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:border-indigo-500"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none"
              >
                <option>All</option>
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => toggleTask(task.id)}
                      aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}
                      className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                        task.completed
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-slate-600'
                      }`}
                    >
                      {task.completed ? '✓' : ''}
                    </button>

                    <div>
                      <h3 className={`font-semibold ${
                        task.completed ? 'text-slate-500 line-through' : 'text-white'
                      }`}>
                        {task.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">{task.category}</p>
                      <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs ${
                        task.completed
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-amber-500/10 text-amber-400'
                      }`}>
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="rounded-lg border border-slate-700 px-4 py-2 text-sm transition hover:bg-slate-800"
                    >
                      {task.completed ? 'Undo' : 'Complete'}
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-slate-700 py-12 text-center">
                <p className="text-lg font-semibold text-slate-300">No tasks found</p>
                <p className="mt-2 text-sm text-slate-500">
                  Try adding a task or changing your search.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Manage
