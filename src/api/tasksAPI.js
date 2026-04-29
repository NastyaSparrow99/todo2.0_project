const URL = 'http://localhost:3001/tasks'
const headers = { 'Content-Type': 'application/json' }

const taskAPI = {
    // GET - получить все задачи
    getAll: () => {
        return fetch(URL)
            .then((response) => response.json())
    },

    // POST - добавить задачу
    add: (task) => {
        return fetch(URL, {
            method: 'POST',
            headers,
            body: JSON.stringify(task)
        })
        .then((response) => response.json())
    },

    // DELETE - удалить одну задачу
    delete: (id) => {
        return fetch(`${URL}/${id}`, {
            method: 'DELETE',
        })
    },

    // DELETE ALL - удалить все задачи
    deleteAll: (tasks) => {
        const deletePromises = tasks.map(task => 
            fetch(`${URL}/${task.id}`, {  // ← используем task.id
                method: 'DELETE',
            })
        )
        return Promise.all(deletePromises)  // ← return
    },

    // PATCH - обновить статус задачи
    toggleComplete: (id, isDone) => {
        return fetch(`${URL}/${id}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify({ isDone: isDone })
        })
        .then((response) => response.json())  // ← возвращаем обновленную задачу
    },
}

export default taskAPI