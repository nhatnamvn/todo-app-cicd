# Báo cáo Thực hành CI/CD với GitHub Actions, Vercel và Giám sát Ứng dụng

## Thông tin sinh viên
- **Họ tên:** [Điền họ tên]
- **Mã số sinh viên:** [Điền MSSV]
- **Link GitHub repo:** [Điền link repo]
- **Link website production (Vercel):** [Điền link Vercel]

---

## Phần 1: Xây dựng website đơn giản kèm test
- **Số lượng Unit test (`src/lib/todo.test.js`):** 10 test
- **Số lượng Giao diện test (`src/App.test.jsx`):** 5 test
- **Số lượng E2E test (`e2e/todo.spec.js`):** 3 test
- **Ảnh chụp chạy `npm test` và `npm run test:e2e`:**
  - ![Kết quả npm test](images/phan1-npm-test.png)
  - ![Kết quả npm run test:e2e](images/phan1-e2e-test.png)

---

## Phần 2: GitHub Actions chạy test tự động
- **Ảnh workflow chạy xanh trên `main`:**
  - ![Workflow xanh](images/phan2-workflow-xanh.png)
- **Ảnh Pull Request bị CI báo đỏ kèm dòng log chỉ ra test sai (nhánh `thu-loi`):**
  - ![PR đỏ](images/phan2-pr-do.png)
  - ![Log lỗi](images/phan2-log-loi.png)

---

## Phần 3: Pull Request, bảo vệ nhánh `main` và Merge
- **Ảnh cấu hình bảo vệ nhánh (`main`):**
  - ![Branch protection](images/phan3-branch-protection.png)
- **Thông báo khi thử push thẳng lên `main`:**
  - `[Dán thông báo git push bị từ chối]`
- **Ảnh Pull Request đỏ bị khóa nút Merge:**
  - ![Nút Merge bị khóa](images/phan3-merge-locked.png)
- **Danh sách Pull Request đã merge (ít nhất 3 PR):**
  1. [Link PR #1 - ...]
  2. [Link PR #2 - ...]
  3. [Link PR #3 - ...]

---

## Phần 4: Deploy lên Vercel
- **Link bản Preview (từ PR):** [Điền link preview]
- **Link bản Production (`main`):** [Điền link production]
- **Thời gian đo được từ lúc bấm Merge đến lúc Production cập nhật:** `[Điền số giây/phút thật]`

---

## Phần mở rộng A: Theo dõi lỗi bằng Firebase Crashlytics (nếu thực hiện)
- **Ảnh lỗi thử (`?debug=1`) và thời gian chờ:**
  - ![Lỗi thử](images/mo-rong-a-loi-thu.png)
- **Ảnh issue crash từ dữ liệu hỏng `{hỏng` (có mã phiên bản commit):**
  - ![Issue crash](images/mo-rong-a-crash.png)
- **Link Pull Request sửa lỗi kèm test hồi quy:** [Điền link PR]
- **Ảnh lỗi đã bắt (handled) sau khi sửa:**
  - ![Handled error](images/mo-rong-a-handled.png)
- **Trả lời 2 câu hỏi cuối Phần A:**
  1. *Vì sao test ở Phần 1 không phát hiện lỗi này?* [Trả lời]
  2. *Bạn biết bản sửa đã có hiệu lực nhờ thông tin nào trên Crashlytics?* [Trả lời]

---

## Phần mở rộng B: Firebase Analytics (nếu thực hiện)
- **Ảnh DebugView có các sự kiện:**
  - ![DebugView](images/mo-rong-b-debugview.png)
- **Bảng số liệu thật (sau khi mời ≥ 5 người dùng thử):**
  - [Điền bảng số liệu thật]
- **3 nhận xét và 3 đề xuất cải thiện:**
  1. [Nhận xét 1 + Đề xuất 1]
  2. [Nhận xét 2 + Đề xuất 2]
  3. [Nhận xét 3 + Đề xuất 3]
