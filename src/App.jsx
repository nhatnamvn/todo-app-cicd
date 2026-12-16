import { useEffect, useState } from 'react'
import {
  MAX_TITLE_LENGTH,
  STORAGE_KEY,
  countRemaining,
  countTitleLength,
  createTask,
  filterTasks,
  getEmptyMessage,
  loadTasks,
  removeTask,
  toggleTask,
} from './lib/todo'
import './App.css'

const FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'active', label: 'Chưa xong' },
  { key: 'done', label: 'Đã xong' },
]

function App() {
  const [tasks, setTasks] = useState(() => loadTasks())
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function handleAdd(event) {
    event.preventDefault()
    try {
      const nextTask = createTask(title)
      setTasks((prev) => [...prev, nextTask])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tên công việc không hợp lệ.')
    }
  }

  function handleToggle(id) {
    setTasks((prev) => toggleTask(prev, id))
  }

  function handleDelete(id) {
    setTasks((prev) => removeTask(prev, id))
  }

  const visibleTasks = filterTasks(tasks, filter)
  const remaining = countRemaining(tasks)
  const titleLength = countTitleLength(title)

  return (
    <main className="todo-app">
      <header className="todo-header">
        <h1>Quản lý công việc</h1>
        <p className="todo-count">Còn {remaining} việc</p>
      </header>

      <form className="todo-form" onSubmit={handleAdd} noValidate>
        <div className="todo-input-group">
          <div className="todo-label-row">
            <label htmlFor="todo-input" className="todo-label-text">
              Tên công việc
            </label>
            <span
              className={
                titleLength > MAX_TITLE_LENGTH
                  ? 'todo-char-count over'
                  : 'todo-char-count'
              }
            >
              {titleLength}/{MAX_TITLE_LENGTH} ký tự
            </span>
          </div>
          <div className="todo-input-row">
            <input
              id="todo-input"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value)
                if (error) setError('')
              }}
              placeholder="Nhập tên công việc (1–100 ký tự)..."
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'todo-error' : undefined}
            />
            <button type="submit" className="btn-primary">
              Thêm
            </button>
          </div>
          {error && (
            <p id="todo-error" role="alert" className="todo-error">
              {error}
            </p>
          )}
        </div>
      </form>

      <div className="todo-filters" role="group" aria-label="Bộ lọc công việc">
        {FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={filter === item.key}
            className={filter === item.key ? 'btn-filter active' : 'btn-filter'}
            onClick={() => setFilter(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 ? (
        <p className="todo-empty">{getEmptyMessage(filter)}</p>
      ) : (
        <ul className="todo-list">
          {visibleTasks.map((task) => (
            <li key={task.id} className="todo-item">
              <label className="todo-item-label">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task.id)}
                />
                <span className={task.completed ? 'todo-title done' : 'todo-title'}>
                  {task.title}
                </span>
              </label>
              <button
                type="button"
                className="btn-delete"
                onClick={() => handleDelete(task.id)}
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
