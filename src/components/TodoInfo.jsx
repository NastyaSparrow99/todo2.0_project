const TodoInfo = (props) => {
  const {
    total,
    done,
    onDeleteAllButtonClick,
  } = props

const hasTasks = total > 0  // true если есть хотя бы одна задача

  return (
    <div className="todo__info">
      <div className="todo__total-tasks">
        Выполнено {done} из {total}
      </div>
      {hasTasks && ( //если hasTasks(total > 0) это true то возвр все что после && 
        <button
          className="todo__delete-all-button"
          type="button"
          onClick={onDeleteAllButtonClick}
        >
          Удалить все
        </button>
      )}
    </div>
  
}

export default TodoInfo