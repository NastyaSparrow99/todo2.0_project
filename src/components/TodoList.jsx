import TodoItem from './TodoItem'


const TodoList = (props) => {
  const {
    tasks = [],
    filteredTasks,
    onDeleteTaskButtonClick,
    onTaskCompleteChange,
    searchQuery = '', 
  } = props

 const hasTasks = tasks.length>0
  if (!hasTasks) {
    return <div className="todo__empty-message">There are not task yet</div>
  }
 if (searchQuery && filteredTasks.length === 0) {
    return <div>🔍 Не найдено "{searchQuery}"</div>
  }
  return (
    <ul className="todo__list">
      {(filteredTasks ?? tasks).map((task) => ( // если filteredTasks не null то показываем его а если null то показываем tasks
      //  и перебираем список из  filteredTasks или tasks и для каждого элемента создаем компонент
        <TodoItem
          className="todo__item"
          key={task.id}
          onDeleteTaskButtonClick={onDeleteTaskButtonClick}
          onTaskCompleteChange={onTaskCompleteChange}
          {...task}
        />
      ))}
    </ul>
  )
}

export default TodoList
