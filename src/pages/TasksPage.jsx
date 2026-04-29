import Todo from '../components/Todo'

const TasksPage = ({ tasks, setTasks }) => {
  return (
    <section className="page">
      <Todo tasks={tasks} setTasks={setTasks} />
    </section>
  )
}

export default TasksPage