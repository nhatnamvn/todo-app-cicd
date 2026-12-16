import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => {
  localStorage.clear()
})

describe('App - Giao diện quản lý công việc', () => {
  it('hiển thị trạng thái ban đầu đúng nhãn yêu cầu', () => {
    render(<App />)

    expect(screen.getByLabelText('Tên công việc')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Thêm' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Tất cả' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Chưa xong' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Đã xong' })).toBeInTheDocument()
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
  })

  it('thêm việc mới, cập nhật bộ đếm và lưu vào localStorage', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), 'Mua sữa')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    expect(screen.getByText('Mua sữa')).toBeInTheDocument()
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
    expect(screen.getByLabelText('Tên công việc')).toHaveValue('')

    const saved = JSON.parse(localStorage.getItem('todos'))
    expect(saved).toHaveLength(1)
    expect(saved[0].title).toBe('Mua sữa')
  })

  it('báo lỗi khi tên rỗng hoặc vượt quá 100 ký tự và không thêm công việc', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Tên công việc'), 'x'.repeat(101))
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(screen.getByRole('alert')).toHaveTextContent('100')
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
  })

  it('đánh dấu hoàn thành bằng checkbox tên việc và xóa việc', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), 'Ôn thi CI/CD')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()

    const checkbox = screen.getByRole('checkbox', { name: 'Ôn thi CI/CD' })
    await user.click(checkbox)
    expect(checkbox).toBeChecked()
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()

    const item = checkbox.closest('li')
    await user.click(within(item).getByRole('button', { name: 'Xóa' }))
    expect(screen.queryByText('Ôn thi CI/CD')).not.toBeInTheDocument()
  })

  it('lọc đúng giữa Tất cả, Chưa xong và Đã xong', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('Tên công việc')
    const addButton = screen.getByRole('button', { name: 'Thêm' })

    await user.type(input, 'Làm lab 1')
    await user.click(addButton)
    await user.type(input, 'Làm lab 2')
    await user.click(addButton)

    await user.click(screen.getByRole('checkbox', { name: 'Làm lab 1' }))

    await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
    expect(screen.queryByText('Làm lab 1')).not.toBeInTheDocument()
    expect(screen.getByText('Làm lab 2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Đã xong' }))
    expect(screen.getByText('Làm lab 1')).toBeInTheDocument()
    expect(screen.queryByText('Làm lab 2')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Tất cả' }))
    expect(screen.getByText('Làm lab 1')).toBeInTheDocument()
    expect(screen.getByText('Làm lab 2')).toBeInTheDocument()
  })

  it('hiển thị bộ đếm số ký tự theo nội dung đang nhập', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText('0/100 ký tự')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Tên công việc'), 'Học React')
    expect(screen.getByText('9/100 ký tự')).toBeInTheDocument()
  })

  it('hiển thị thông báo trống tương ứng khi chuyển bộ lọc', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText('Chưa có công việc nào phù hợp.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
    expect(screen.getByText('Không còn công việc nào chưa xong.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Đã xong' }))
    expect(screen.getByText('Chưa có công việc nào đã xong.')).toBeInTheDocument()
  })
})
