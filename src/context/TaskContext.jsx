
import { createContext, useContext, useEffect, useState } from 'react'

const TaskContext = createContext()

const initialTasks = [
  {
    id: 1,
    title: 'Learn React Basics',
    category: 'Programming',
    completed: true,
  },
  {
    id: 2,
    title: 'Complete Math Homework',
    category: 'Mathematics',
    completed: false,
  },
  {
    id: 3,
    title: 'Read English Book',
    category: 'English',
    completed: false,
  },
]

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('studyflow-tasks')
      return savedTasks ? JSON.parse(savedTasks) : initialTasks
    } catch {
      return initialTasks
    }
  })

  useEffect(() => {
    localStorage.setItem('studyflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask(title, category) {
    const newTask = {
      id: Date.now(),
      title,
      category,
      completed: false,
    }

    setTasks((previousTasks) => [...previousTasks, newTask])
  }

  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    )
  }

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, toggleTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  return useContext(TaskContext)
}
