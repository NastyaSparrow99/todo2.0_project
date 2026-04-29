import { useState, useEffect, useRef } from 'react'
import AddTaskForm from './AddTaskForm'
import SearchTaskForm from './SearchTaskForm'
import TodoInfo from './TodoInfo'
import TodoList from './TodoList'
import taskAPI from '../api/tasksAPI'

const Todo = ({ tasks, setTasks }) => {
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const newTaskInputRef = useRef(null)

  useEffect(() => {
    newTaskInputRef.current?.focus()
  }, [])

  const addTask = () => {
    if (newTaskTitle.trim().length > 0) {
      const newTask = {
        title: newTaskTitle.trim(),
        isDone: false,
      }

      taskAPI.add(newTask)
        .then((addedTask) => {
          setTasks((prevTasks) => [...prevTasks, addedTask])
          setNewTaskTitle('')
          newTaskInputRef.current?.focus()
        })
        .catch((error) => console.error('Ошибка добавления:', error))
    }
  }

  const deleteAllTasks = () => {
    taskAPI.deleteAll(tasks)
      .then(() => {
        setTasks([])
      })
      .catch((error) => console.error('Ошибка удаления всех задач:', error))
  }

  const deleteTask = (taskId) => {
    taskAPI.delete(taskId)
      .then(() => {
        setTasks((prevTasks) =>
          prevTasks.filter((task) => task.id !== taskId)
        )
      })
      .catch((error) => console.error('Ошибка удаления задачи:', error))
  }

  const toggleTaskComplete = (taskId, isDone) => {
    taskAPI.toggleComplete(taskId, isDone)
      .then((updatedTask) => {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task.id === taskId ? updatedTask : task
          )
        )
      })
      .catch((error) => console.error('Ошибка обновления задачи:', error))
  }

  const clearSearchQuery = searchQuery.trim().toLowerCase()

  const filteredTasks = clearSearchQuery.length > 0
    ? tasks.filter((task) =>
        task.title.toLowerCase().includes(clearSearchQuery)
      )
    : tasks

  return (
    <div className="todo">
      <h1 className="todo__title">To Do Лист</h1>

      <AddTaskForm
        addTask={addTask}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
        newTaskInputRef={newTaskInputRef}
      />

      <SearchTaskForm
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <TodoInfo
        total={tasks.length}
        done={tasks.filter(({ isDone }) => isDone).length}
        onDeleteAllButtonClick={deleteAllTasks}
      />

      <TodoList
        tasks={tasks}
        searchQuery={searchQuery}
        filteredTasks={filteredTasks}
        onDeleteTaskButtonClick={deleteTask}
        onTaskCompleteChange={toggleTaskComplete}
      />
    </div>
  )
}

export default Todo