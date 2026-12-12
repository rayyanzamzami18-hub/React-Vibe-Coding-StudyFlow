
import { Link } from 'react-router-dom'

function About() {
  const features = [
    {
      icon: '📋',
      title: 'Task Management',
      description: 'Create, update, complete, and organize your daily tasks.',
    },
    {
      icon: '📊',
      title: 'Progress Tracking',
      description: 'Monitor your learning progress and completed activities.',
    },
    {
      icon: '🔎',
      title: 'Explore Learning',
      description: 'Discover useful activities and add them to your planner.',
    },
    {
      icon: '💾',
      title: 'Data Persistence',
      description: 'Your tasks stay saved using browser local storage.',
    },
  ]

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <div className="mx-auto max-w-5xl">

        <section className="mb-16 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-600 text-4xl font-bold shadow-lg shadow-indigo-600/20">
            S
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
            About Our Project
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            About StudyFlow
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            StudyFlow is a simple and modern study planner designed to help
            students organize their learning activities, manage daily tasks,
            and build productive study habits.
          </p>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <h2 className="mb-4 text-2xl font-bold text-indigo-400">Our Mission</h2>
            <p className="leading-relaxed text-slate-400">
              To make learning more organized, manageable, and enjoyable
              through a simple digital platform that supports students
              in achieving their goals.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <h2 className="mb-4 text-2xl font-bold text-indigo-400">Our Vision</h2>
            <p className="leading-relaxed text-slate-400">
              To encourage students to develop consistency, responsibility,
              and better time management in their everyday learning journey.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">Main Features</h2>
            <p className="mt-3 text-slate-400">
              Everything you need to organize your study routine.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-indigo-500/50"
              >
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-4 text-xl font-bold">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-950 to-slate-900 p-8 text-center md:p-12">
          <h2 className="text-3xl font-bold">Start Your Learning Journey</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Plan your activities, stay consistent, and make every learning
            session count with StudyFlow.
          </p>
          <Link
            to="/"
            className="mt-7 inline-block rounded-xl bg-indigo-600 px-7 py-3 font-semibold transition hover:bg-indigo-500"
          >
            Go to Dashboard
          </Link>
        </section>

        <p className="mt-12 text-center text-sm text-slate-500">
          Developed by Roy ZX · Beginner Front-End Developer
        </p>
      </div>
    </main>
  )
}

export default About
