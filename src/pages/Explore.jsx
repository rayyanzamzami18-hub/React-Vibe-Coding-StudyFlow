
import { useState } from 'react'
import { useTasks } from '../context/TaskContext'

const activities = [
  { id: 1, title: 'Learn React Fundamentals', category: 'Programming', description: 'Understand components, props, state, and hooks in React.', duration: '45 minutes', level: 'Beginner', icon: '⚛️' },
  { id: 2, title: 'Practice JavaScript', category: 'Programming', description: 'Improve your JavaScript skills through practical exercises.', duration: '30 minutes', level: 'Beginner', icon: '💻' },
  { id: 3, title: 'Study Mathematics', category: 'Mathematics', description: 'Practice mathematical problems and improve your understanding.', duration: '40 minutes', level: 'Intermediate', icon: '📐' },
  { id: 4, title: 'Read English Articles', category: 'English', description: 'Improve your vocabulary and reading comprehension.', duration: '25 minutes', level: 'Beginner', icon: '📚' },
  { id: 5, title: 'Learn Basic Science', category: 'Science', description: 'Explore scientific concepts and understand how things work.', duration: '35 minutes', level: 'Beginner', icon: '🔬' },
  { id: 6, title: 'Build a Personal Project', category: 'Programming', description: 'Apply your coding knowledge by building a small project.', duration: '60 minutes', level: 'Intermediate', icon: '🚀' },
]

function Explore() {
  const { addTask } = useTasks()
  const [addedTasks, setAddedTasks] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [notification, setNotification] = useState('')

  const categories = ['All', 'Programming', 'Mathematics', 'English', 'Science']

  const filteredActivities = activities.filter((activity) => {
    const matchesCategory =
      selectedCategory === 'All' || activity.category === selectedCategory

    const matchesSearch =
      activity.title.toLowerCase().includes(search.toLowerCase()) ||
      activity.category.toLowerCase().includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  function handleAdd(activity) {
    addTask(activity.title, activity.category)
    setAddedTasks((previous) => [...previous, activity.id])
    setNotification(`${activity.title} added to your tasks!`)
  }

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Discover & Learn
          </p>
          <h1 className="text-4xl font-bold">Explore Activities</h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Discover new learning activities and develop your skills.
          </p>
        </div>

        {notification && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-green-500/30 bg-green-500/10 p-4">
            <p className="text-sm text-green-400">✓ {notification}</p>
            <button onClick={() => setNotification('')}>✕</button>
          </div>
        )}

        <div className="mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activities..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-5 py-4 text-white outline-none focus:border-indigo-500"
          />
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-indigo-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mb-5 flex justify-between">
          <h2 className="text-xl font-bold">Recommended Activities</h2>
          <p className="text-sm text-slate-400">
            {filteredActivities.length} activities
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity) => {
              const isAdded = addedTasks.includes(activity.id)

              return (
                <div key={activity.id} className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-indigo-500/60">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-3xl">
                    {activity.icon}
                  </div>

                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs text-indigo-400">
                      {activity.category}
                    </span>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                      {activity.level}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-bold">{activity.title}</h3>
                  <p className="mb-5 flex-1 text-sm leading-6 text-slate-400">
                    {activity.description}
                  </p>
                  <p className="mb-5 text-sm text-slate-400">
                    ⏱️ {activity.duration}
                  </p>

                  <button
                    onClick={() => handleAdd(activity)}
                    disabled={isAdded}
                    className={`w-full rounded-xl px-4 py-3 text-sm font-semibold ${
                      isAdded
                        ? 'cursor-not-allowed bg-green-500/10 text-green-400'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500'
                    }`}
                  >
                    {isAdded ? '✓ Added to My Tasks' : '+ Add to My Tasks'}
                  </button>
                </div>
              )
            })
          ) : (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-700 p-10 text-center">
              <h3 className="text-lg font-semibold">No activities found</h3>
              <p className="mt-2 text-sm text-slate-400">
                Try another keyword or category.
              </p>
            </div>
          )}
        </div>

        <div className="mt-12 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6">
          <h2 className="mb-2 text-xl font-bold">Keep Learning, Keep Growing!</h2>
          <p className="text-sm leading-6 text-slate-400">
            Every small learning step brings you closer to your goals.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Explore
