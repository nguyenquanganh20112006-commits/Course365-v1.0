# Course365 v1.0 – Course Management Dashboard

Course365 là dashboard quản lý khoá học được xây dựng bằng React. App cho phép quản lý toàn bộ khoá học với đầy đủ chức năng CRUD, tìm kiếm, lọc theo danh mục và cấp độ, giao diện bám sát Design System.

## Live Demo
🔗   https://course365.vercel.app

## Screenshots
![Course List](src\components\screenshot\imageUI.png)

## Features
- 📋 Load danh sách khoá học từ API
- ➕ Create khoá học mới
- ✏️ Edit thông tin khoá học
- 🗑️ Delete khoá học
- 🔍 Search theo tên khoá học
- 🔽 Filter theo Category và Level
- 📊 Stats: số lượng Active / Draft
- 🔄 Auto Refresh mỗi 30 giây

## Tech Stack
- **React** (Vite)
- **Fetch API** — gọi REST API
- **CSS thuần** — không dùng UI library

## Run Locally

1. Clone repo:
```bash
   git clone <your-repo-url>
   cd course365
```

2. Cài dependencies:
```bash
   npm install
```

3. Chạy dev server:
```bash
   npm run dev
```

4. Mở trình duyệt tại `http://localhost:5173`

> API: `https://course365-api.onschoolbootcamp.edu.vn/courses/`

## Build
```bash
npm run build
```