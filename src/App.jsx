import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import TasksPage from './pages/TasksPage'
import AboutPage from './pages/AboutPage'
import taskAPI from './api/tasksAPI'

const App = () => {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    taskAPI.getAll()
      .then(setTasks)
      .catch((error) => console.error('Ошибка загрузки:', error))
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={<TasksPage tasks={tasks} setTasks={setTasks} />}
          />
          <Route
            path="about"
            element={<AboutPage tasks={tasks} />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App