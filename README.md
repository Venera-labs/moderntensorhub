# ModernTensor Dashboard (ModernHub)

<div align="center">
  <img src="https://via.placeholder.com/1200x400.png?text=ModernTensor+Dashboard" alt="ModernTensor Banner" width="100%" />
</div>

## 🌟 Giới Thiệu (Introduction)

**ModernHub** là giao diện người dùng (Frontend Dashboard) chính thức cho mạng lưới blockchain **ModernTensor**. Ứng dụng cung cấp cái nhìn toàn diện về trạng thái mạng lưới, hoạt động của các Subnet, thông tin Tokenomics, và trình khám phá khối (Block Explorer).

Dự án được xây dựng với mục tiêu mang lại trải nghiệm người dùng cao cấp ("Premium Experience"), sử dụng các hiệu ứng Cyberpunk/Neon hiện đại và tối ưu hóa hiệu năng.

## 🚀 Tính Năng Chính (Key Features)

- **🔭 Network Explorer**: Theo dõi Blocks, Transactions, và Events trong thời gian thực.
- **🌐 Subnets Hub**: Trực quan hóa hoạt động của các màng lưới con (Subnets) và phân phối tài nguyên.
- **📊 Tokenomics & Staking**: Biểu đồ phân phối token theo thời gian thực và giao diện Staking/Delegation.
- **⚡ Real-time Stats**: Chỉ số TPS, Block Time, và Active Validators được cập nhật liên tục.
- **🎨 Premium UI/UX**: Giao diện Dark Mode với các hiệu ứng Glassmorphism và Neon.

## 🛠️ Công Nghệ (Tech Stack)

- **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
- **State Management**: React Hooks (useContext, useReducer)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/), Vanilla CSS Animations
- **Visualization**: [Recharts](https://recharts.org/)
- **Icons**: Material Symbols Outlined

## 📂 Cấu Trúc Dự Án (Project Structure)

Cấu trúc dự án đã được tái cấu trúc để tối ưu hóa khả năng mở rộng:

```
src/
├── assets/          # Static assets (images, fonts)
├── components/      # Reusable UI components (Buttons, Cards, Inputs)
├── layouts/         # Layout wrappers (Sidebar, Navbar)
├── pages/           # Main View Components (Home, Explorer, Subnets)
├── services/        # API calls & Mock Data Services
│   ├── mocks/       # Mock data generators (subnet.ts, explorer.ts)
│   └── api.ts       # Real API implementation (future)
├── types/           # TypeScript interfaces & types
└── styles/          # Global styles & Tailwind config
```

## 🏁 Bắt Đầu (Getting Started)

### Yêu Cầu (Prerequisites)

- [Node.js](https://nodejs.org/) (Version 18 trở lên)
- [npm](https://www.npmjs.com/) hoặc [yarn](https://yarnpkg.com/)

### Cài Đặt (Installation)

1. Clone dự án:

   ```bash
   git clone https://github.com/moderntensor/modernhub.git
   cd modernhub
   ```

2. Cài đặt dependencies:

   ```bash
   npm install
   ```

### Chạy Ứng Dụng (Running Locally)

Chạy server phát triển (Development Server):

```bash
npm run dev
```

Truy cập ứng dụng tại: `http://localhost:5173`

### Xây Dựng (Build for Production)

Để tạo bản build cho môi trường sản xuất:

```bash
npm run build
```

Kết quả sẽ được lưu trong thư mục `dist/`.

## 🤝 Đóng Góp (Contributing)

Chúng tôi hoan nghênh mọi đóng góp! Vui lòng đọc `CONTRIBUTING.md` (đang cập nhật) để biết thêm chi tiết về quy trình Pull Request.

## 📄 License

Dự án này được cấp phép theo [MIT License](LICENSE).
