# Báo cáo Thực hành CI/CD với GitHub Actions, Vercel và Giám sát Ứng dụng

## Thông tin sinh viên
- **Họ tên:** Lưu Nhật Nam
- **Mã số sinh viên:** 23520973
- **Link GitHub repo:** https://github.com/nhatnamvn/todo-app-cicd
- **Link website production (Vercel):** https://todo-app-cicd-alpha.vercel.app

---

## Phần 1: Xây dựng website đơn giản kèm test
- **Số lượng test ban đầu ở Phần 1 (chụp trong ảnh bên dưới):**
  - Unit test (`src/lib/todo.test.js`): **10 test** (sau khi bổ sung 2 tính năng ở Phần 3 tăng lên **12 test**)
  - Giao diện / Integration test (`src/App.test.jsx`): **5 test** (sau khi bổ sung 2 tính năng ở Phần 3 tăng lên **7 test**)
  - E2E test (`e2e/todo.spec.js`): **3 test**
- **Ảnh chạy `npm test` và `npm run test:e2e`:**
  - Kết quả `npm test` (Unit + Integration):
    ![Kết quả npm test](images/Unit_Intergation.png)
  - Kết quả `npm run test:e2e` (Playwright):
    ![Kết quả npm run test:e2e](images/E2E.png)

---

## Phần 2: GitHub Actions chạy test tự động
- **Ảnh workflow `CI` chạy xanh trên nhánh `main`:**
  ![Workflow xanh trên main](images/CI.png)
- **Thực nghiệm Pull Request báo đỏ (nhánh `thu-loi`, PR #1 — https://github.com/nhatnamvn/todo-app-cicd/pull/1):**
  - Ảnh PR bị CI báo đỏ ở job `unit-and-build` (job `e2e` bị `Skipped` do `needs: unit-and-build`):
    ![PR bị CI báo đỏ](images/LoiCI.png)
  - Ảnh log chi tiết chỉ ra test sai (`Unable to find an element with the text: Còn 2 việc`):
    ![Chi tiết log lỗi CI](images/DetailLoiCI.png)

---

## Phần 3: Pull Request, bảo vệ nhánh `main` và Merge
- **Ảnh cấu hình bảo vệ nhánh `main`** (`Require a pull request before merging` với 0 approval, bắt buộc status checks `unit-and-build` & `e2e`, `Require branches to be up to date`, `Do not allow bypassing the above settings`):
  ![Cấu hình bảo vệ nhánh main](images/BranchProtection.png)
- **Thông báo thực tế khi thử `git push origin main` trực tiếp:**
  ```text
  remote: error: GH006: Protected branch update failed for refs/heads/main.
  remote:
  remote: - Changes must be made through a pull request.
  remote:
  remote: - 2 of 2 required status checks are expected.
  To https://github.com/nhatnamvn/todo-app-cicd.git
   ! [remote rejected] main -> main (protected branch hook declined)
  error: failed to push some refs to 'https://github.com/nhatnamvn/todo-app-cicd.git'
  ```
- **Danh sách Pull Request đã merge vào `main`:**
  1. **PR #2** (`feature/doi-tieu-de`): Cập nhật tiêu đề trang và bổ sung E2E test — https://github.com/nhatnamvn/todo-app-cicd/pull/2
  2. **PR #3** (`feature/dem-ky-tu`): Thêm bộ đếm số ký tự khi nhập tên công việc (`countTitleLength`) kèm unit/UI test — https://github.com/nhatnamvn/todo-app-cicd/pull/3
  3. **PR #4** (`feature/thong-bao-trong-theo-bo-loc`): Hiển thị thông báo danh sách trống theo bộ lọc (`getEmptyMessage`) kèm unit/UI test — https://github.com/nhatnamvn/todo-app-cicd/pull/4
  4. **PR #5** (`docs/hoan-thien-bao-cao`): Hoàn thiện `docs/BAO_CAO.md` và ảnh minh chứng — https://github.com/nhatnamvn/todo-app-cicd/pull/5

---

## Phần 4: Deploy lên Vercel
- **Link bản Preview (tạo từ PR #2):** https://todo-app-cicd-git-feature-doi-tieu-de-luu-nhat-nam.vercel.app
- **Link bản Production (`main`):** https://todo-app-cicd-alpha.vercel.app
- **Thời gian đo được từ lúc bấm Merge PR #2 đến lúc Production cập nhật tiêu đề trang mới (`Todo App - Quản lý công việc hằng ngày`):** **38,65 giây** (`00:00:38.65`).

---

## Phần mở rộng A & B
- Trong đợt nộp bài này tập trung hoàn thành đầy đủ Phần bắt buộc (Phần 1–4); chưa triển khai Phần mở rộng A (Firebase Crashlytics) và Phần mở rộng B (Firebase Analytics).
