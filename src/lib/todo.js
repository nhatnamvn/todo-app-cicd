export const STORAGE_KEY = 'todos'
export const MAX_TITLE_LENGTH = 100

/**
 * Tạo đối tượng công việc mới từ tiêu đề nhập vào.
 * Tên sau khi cắt khoảng trắng hai đầu phải dài từ 1 đến 100 ký tự.
 */
export function createTask(title) {
  const trimmed = String(title ?? '').trim()
  if (trimmed.length === 0) {
    throw new Error('Vui lòng nhập tên công việc.')
  }
  if (trimmed.length > MAX_TITLE_LENGTH) {
    throw new Error(`Tên công việc không được vượt quá ${MAX_TITLE_LENGTH} ký tự.`)
  }

  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`

  return {
    id,
    title: trimmed,
    completed: false,
  }
}

/**
 * Đảo trạng thái hoàn thành của công việc có id tương ứng.
 */
export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  )
}

/**
 * Xóa công việc có id tương ứng khỏi danh sách.
 */
export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id)
}

/**
 * Lọc danh sách công việc theo trạng thái: 'all' | 'active' | 'done'.
 */
export function filterTasks(tasks, filter) {
  if (filter === 'active') {
    return tasks.filter((task) => !task.completed)
  }
  if (filter === 'done') {
    return tasks.filter((task) => task.completed)
  }
  return tasks
}

/**
 * Đếm số công việc chưa hoàn thành.
 */
export function countRemaining(tasks) {
  return tasks.filter((task) => !task.completed).length
}

/**
 * Đếm độ dài tiêu đề sau khi cắt khoảng trắng hai đầu.
 */
export function countTitleLength(title) {
  return String(title ?? '').trim().length
}

/**
 * Trả về thông báo danh sách trống phù hợp với bộ lọc hiện tại.
 */
export function getEmptyMessage(filter) {
  if (filter === 'active') {
    return 'Không còn công việc nào chưa xong.'
  }
  if (filter === 'done') {
    return 'Chưa có công việc nào đã xong.'
  }
  return 'Chưa có công việc nào phù hợp.'
}

/**
 * Đọc danh sách công việc từ localStorage.
 * Ở Phần 1 cố tình giữ đơn giản (chưa bọc try/catch) đúng theo hướng dẫn bài thực hành
 * để Phần mở rộng A minh họa lỗi crash khi dữ liệu localStorage bị hỏng.
 */
export function loadTasks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
}
