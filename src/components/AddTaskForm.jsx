import Field from './Field'
import Button from './Button'

const AddTaskForm = (props) => {
  const {
    addTask,
    newTaskTitle,
    setNewTaskTitle,
    newTaskInputRef,
  } = props

  const onSubmit = (event) => {
    event.preventDefault() /* Останавливаем перезагрузку страницы*/
    addTask()
  }

  return (
    <form className="todo__form" onSubmit={onSubmit}>
      <Field
        className="todo__field"
        label="Введи новую задачу"
        id="new-task"
        value={newTaskTitle} /* показывает текущий текст*/ 
        onInput={(event) => setNewTaskTitle(event.target.value)} /* сохраняет каждую букву */
        ref={newTaskInputRef}
      />
      <Button type="submit">Add</Button>
    </form>
  )
}

export default AddTaskForm