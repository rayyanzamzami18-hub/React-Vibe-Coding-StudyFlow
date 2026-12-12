
import { Link, useParams } from 'react-router-dom'

const tasks = [
  {
    id: 1,
    title: 'Learn React Fundamentals',
    category: 'Programming',
    description: 'Understand components, props, and state in React.',
    level: 'Beginner',
    duration: '2 Hours',
    details: 'Start learning React by understanding its fundamental concepts. Learn how components work, how to use props, and how state helps create interactive applications.',
  },
  {
    id: 2,
    title: 'Improve English Vocabulary',
    category: 'English',
    description: 'Learn new English words and improve your vocabulary.',
    level: 'Beginner',
    duration: '1 Hour',
    details: 'Expand your English vocabulary by learning new words, understanding their meanings, and practicing them in everyday sentences.',
  },
  {
    id: 3,
    title: 'Practice Mathematics',
    category: 'Mathematics',
    description: 'Practice mathematical problems and improve your skills.',
    level: 'Intermediate',
    duration: '90 Minutes',
    details: 'Improve your mathematical skills by solving practice problems and reviewing important mathematical concepts.',
  },
  {
    id: 4,
    title: 'Learn HTML & CSS',
    category: 'Programming',
    description: 'Build your first website using HTML and CSS.',
    level: 'Beginner',
    duration: '3 Hours',
    details: 'Learn how to structure web pages with HTML and style them using CSS. Build a simple website as your first project.',
  },
  {
    id: 5,
    title: 'Read a Book',
    category: 'Personal Development',
    description: 'Develop your knowledge through daily reading.',
    level: 'Easy',
    duration: '30 Minutes',
    details: 'Choose an interesting book, read for thirty minutes, and write down the important things you have learned.',
  },
  {
    id: 6,
    title: 'Practice JavaScript',
    category: 'Programming',
    description: 'Explore JavaScript fundamentals and basic logic.',
    level: 'Intermediate',
    duration: '2 Hours',
    details: 'Practice JavaScript variables, functions, conditions, loops, and basic programming logic through simple exercises.',
  },
]

function TaskDetail() {
  const { id } = useParams()

  const task = tasks.find((item) => item.id === Number(id))

  if (!task) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-3">
          Task Not Found
        </h1>

        <Link to="/explore" className="text-violet-400 hover:underline">
          Back to Explore
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      <Link
        to="/explore"
        className="text-violet-400 hover:text-violet-300"
      >
        ← Back to Explore
      </Link>

      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <span className="text-violet-400 text-sm font-medium">
          {task.category}
        </span>

        <h1 className="text-4xl font-bold mt-4 mb-4">
          {task.title}
        </h1>

        <p className="text-slate-400 leading-relaxed">
          {task.description}
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8">

          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-slate-400 text-sm">
              Difficulty
            </p>
            <h3 className="font-bold mt-2">
              {task.level}
            </h3>
          </div>

          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-slate-400 text-sm">
              Estimated Duration
            </p>
            <h3 className="font-bold mt-2">
              {task.duration}
            </h3>
          </div>

        </div>
      </section>

      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-4">
          About This Activity
        </h2>

        <p className="text-slate-400 leading-relaxed">
          {task.details}
        </p>
      </section>

      <Link
        to="/manage"
        className="inline-block bg-violet-600 hover:bg-violet-700 transition px-6 py-3 rounded-lg font-semibold"
      >
        Go to Manage Tasks
      </Link>

    </div>
  )
}

export default TaskDetail
