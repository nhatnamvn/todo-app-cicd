import { beforeEach, describe, expect, it } from 'vitest'
import {
  STORAGE_KEY,
  countRemaining,
  countTitleLength,
  createTask,
  filterTasks,
  getEmptyMessage,
  loadTasks,
  removeTask,
  toggleTask,
} from './todo'

describe('createTask', () => {
  it('từ chối chuỗi rỗng (0 ký tự)', () => {
    expect(() => createTask('')).toThrow()
  })

  it('từ chối tên chỉ có khoảng trắng', () => {
    expect(() => createTask('   ')).toThrow()
  })

  it('chấp nhận tên đúng 1 ký tự và cắt khoảng trắng hai đầu', () => {
    const task = createTask('  A  ')
    expect(task.title).toBe('A')
    expect(task.title).toHaveLength(1)
    expect(task.completed).toBe(false)
    expect(task.id).toBeTruthy()
  })

  it('chấp nhận tên đúng 100 ký tự (biên trên)', () => {
    const task = createTask('a'.repeat(100))
    expect(task.title).toHaveLength(100)
  })

  it('từ chối tên dài 101 ký tự (vượt biên)', () => {
    expect(() => createTask('a'.repeat(101))).toThrow()
  })
})

describe('toggleTask & removeTask', () => {
  it('đảo trạng thái completed mà không sửa mảng gốc', () => {
    const tasks = [
      { id: '1', title: 'Việc 1', completed: false },
      { id: '2', title: 'Việc 2', completed: true },
    ]
    const next = toggleTask(tasks, '1')
    expect(next[0].completed).toBe(true)
    expect(next[1].completed).toBe(true)
    expect(tasks[0].completed).toBe(false)
  })

  it('xóa đúng công việc theo id', () => {
    const tasks = [
      { id: '1', title: 'Việc 1', completed: false },
      { id: '2', title: 'Việc 2', completed: true },
    ]
    const next = removeTask(tasks, '1')
    expect(next).toEqual([{ id: '2', title: 'Việc 2', completed: true }])
  })
})

describe('filterTasks & countRemaining & loadTasks', () => {
  const sample = [
    { id: '1', title: 'Việc 1', completed: false },
    { id: '2', title: 'Việc 2', completed: true },
    { id: '3', title: 'Việc 3', completed: false },
  ]

  it('lọc đúng theo all, active, done', () => {
    expect(filterTasks(sample, 'all')).toHaveLength(3)
    expect(filterTasks(sample, 'active').map((t) => t.id)).toEqual(['1', '3'])
    expect(filterTasks(sample, 'done').map((t) => t.id)).toEqual(['2'])
  })

  it('đếm đúng số công việc chưa hoàn thành', () => {
    expect(countRemaining(sample)).toBe(2)
    expect(countRemaining([])).toBe(0)
  })

  it('đếm đúng độ dài tiêu đề sau khi cắt khoảng trắng', () => {
    expect(countTitleLength('   ')).toBe(0)
    expect(countTitleLength('  Học CI/CD  ')).toBe(9)
  })

  it('trả về thông báo danh sách trống đúng theo từng bộ lọc', () => {
    expect(getEmptyMessage('all')).toBe('Chưa có công việc nào phù hợp.')
    expect(getEmptyMessage('active')).toBe('Không còn công việc nào chưa xong.')
    expect(getEmptyMessage('done')).toBe('Chưa có công việc nào đã xong.')
  })

  describe('loadTasks', () => {
    beforeEach(() => {
      localStorage.clear()
    })

    it('trả về mảng rỗng khi localStorage chưa có dữ liệu và đọc đúng dữ liệu đã lưu', () => {
      expect(loadTasks()).toEqual([])
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sample))
      expect(loadTasks()).toEqual(sample)
    })
  })
})
