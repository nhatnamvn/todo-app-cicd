import { test, expect } from '@playwright/test'

test.describe('Todo App E2E', () => {
  test('thêm, đánh dấu hoàn thành và lọc công việc', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle('Todo App - Quản lý công việc hằng ngày')

    await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
    await page.getByRole('button', { name: 'Thêm' }).click()

    await page.getByLabel('Tên công việc').fill('Đọc tài liệu')
    await page.getByRole('button', { name: 'Thêm' }).click()

    await expect(page.getByText('Còn 2 việc')).toBeVisible()

    await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
    await expect(page.getByText('Còn 1 việc')).toBeVisible()

    await page.getByRole('button', { name: 'Chưa xong' }).click()
    await expect(page.getByText('Đọc tài liệu')).toBeVisible()
    await expect(page.getByText('Nộp báo cáo')).toBeHidden()

    await page.getByRole('button', { name: 'Đã xong' }).click()
    await expect(page.getByText('Nộp báo cáo')).toBeVisible()
    await expect(page.getByText('Đọc tài liệu')).toBeHidden()

    await page.getByRole('button', { name: 'Tất cả' }).click()
    await expect(page.getByText('Nộp báo cáo')).toBeVisible()
    await expect(page.getByText('Đọc tài liệu')).toBeVisible()
  })

  test('tải lại trang vẫn còn dữ liệu trong localStorage', async ({ page }) => {
    await page.goto('/')

    await page.getByLabel('Tên công việc').fill('Kiểm thử Playwright')
    await page.getByRole('button', { name: 'Thêm' }).click()
    await page.getByRole('checkbox', { name: 'Kiểm thử Playwright' }).check()

    await page.reload()

    const checkbox = page.getByRole('checkbox', { name: 'Kiểm thử Playwright' })
    await expect(checkbox).toBeChecked()
    await expect(page.getByText('Còn 0 việc')).toBeVisible()
  })

  test('hiển thị lỗi khi nhập sai quy tắc và xóa công việc thành công', async ({ page }) => {
    await page.goto('/')

    await page.getByLabel('Tên công việc').fill('   ')
    await page.getByRole('button', { name: 'Thêm' }).click()
    await expect(page.getByRole('alert')).toBeVisible()

    await page.getByLabel('Tên công việc').fill('Việc cần xóa')
    await page.getByRole('button', { name: 'Thêm' }).click()
    await expect(page.getByText('Việc cần xóa')).toBeVisible()

    await page.locator('li', { hasText: 'Việc cần xóa' }).getByRole('button', { name: 'Xóa' }).click()
    await expect(page.getByText('Việc cần xóa')).toBeHidden()
    await expect(page.getByText('Còn 0 việc')).toBeVisible()
  })
})
