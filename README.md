# 🌿 MindWell — Hướng Dẫn Cài Đặt Từng Bước

> Website theo dõi sức khỏe tâm lý học sinh THCS/THPT  
> Không cần biết code trước · Next.js · TypeScript · Tailwind CSS

---

## 📁 Cấu Trúc Project

```
mindwell/
│
├── app/                          ← Thư mục chính của Next.js App Router
│   │
│   ├── api/
│   │   └── chat/
│   │       └── route.ts         ← API route /api/chat (backend giả lập)
│   │
│   ├── components/              ← Các thành phần giao diện tái sử dụng
│   │   ├── ChatBubble.tsx       ← Bong bóng tin nhắn
│   │   ├── RiskAlert.tsx        ← Hộp cảnh báo (xanh/vàng/đỏ)
│   │   ├── StressBar.tsx        ← Thanh hiển thị mức stress
│   │   └── TypingIndicator.tsx  ← 3 chấm nhấp nháy khi AI đang trả lời
│   │
│   ├── history/
│   │   ├── mockData.ts          ← Dữ liệu giả lập 14 ngày
│   │   └── page.tsx             ← Trang /history với biểu đồ
│   │
│   ├── globals.css              ← CSS toàn cục + import font
│   ├── layout.tsx               ← Layout gốc (navbar + footer)
│   ├── page.tsx                 ← Trang chính: giao diện chat
│   └── types.ts                 ← Định nghĩa kiểu dữ liệu TypeScript
│
├── public/                      ← File tĩnh (favicon, ảnh...)
├── next.config.js               ← Cấu hình Next.js
├── package.json                 ← Danh sách thư viện
├── postcss.config.js            ← Cấu hình PostCSS (cần cho Tailwind)
├── tailwind.config.ts           ← Cấu hình Tailwind CSS
└── tsconfig.json                ← Cấu hình TypeScript
```

---

## 🔧 Bước 1: Cài Node.js

Node.js là "động cơ" để chạy JavaScript/TypeScript trên máy tính.

### Windows:
1. Mở trình duyệt → vào **https://nodejs.org**
2. Click nút **"LTS"** (màu xanh lá) để tải phiên bản ổn định
3. Mở file `.msi` vừa tải → bấm **Next → Next → Install**
4. Sau khi xong, mở **Command Prompt**:
   - Nhấn `Windows + R` → gõ `cmd` → Enter
5. Kiểm tra bằng lệnh:
   ```
   node --version
   npm --version
   ```
   Kết quả đúng trông như: `v20.11.0` và `10.2.4`

### macOS:
1. Vào **https://nodejs.org** → tải **LTS**
2. Mở file `.pkg` → cài đặt bình thường
3. Mở **Terminal** (Spotlight: `Cmd+Space` → gõ "Terminal")
4. Kiểm tra: `node --version`

### Linux (Ubuntu/Debian):
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

---

## 📂 Bước 2: Tạo Project

### Option A — Tải ZIP (dễ nhất, dành cho người mới):
1. Tải file ZIP của project này về máy
2. Giải nén ra Desktop hoặc thư mục bạn muốn
3. Mở Terminal/Command Prompt
4. Di chuyển vào thư mục vừa giải nén:

```bash
# Windows (thay "TenThuMuc" bằng tên thư mục thật):
cd C:\Users\TenBan\Desktop\mindwell

# macOS/Linux:
cd ~/Desktop/mindwell
```

### Option B — Tạo mới từ đầu với Next.js:
```bash
npx create-next-app@14.2.5 mindwell --typescript --tailwind --app --no-src-dir
cd mindwell
```
Sau đó thay thế các file theo code trong project này.

### Cài thư viện:
```bash
npm install
```

> ⏳ Chờ khoảng 1–3 phút, npm sẽ tải tất cả thư viện cần thiết vào thư mục `node_modules/`.

---

## 🚀 Bước 3: Chạy Trên Máy Tính (Local)

```bash
npm run dev
```

Bạn sẽ thấy thông báo:
```
▲ Next.js 14.2.5
- Local: http://localhost:3000
```

Mở trình duyệt và vào: **http://localhost:3000**

🎉 **Website đã chạy!**

| Trang | Địa chỉ |
|---|---|
| Chat chính | http://localhost:3000 |
| Lịch sử | http://localhost:3000/history |
| API | http://localhost:3000/api/chat |

**Để dừng server:** Nhấn `Ctrl + C` trong Terminal.

---

## 🌐 Bước 4: Deploy Lên Vercel (Miễn Phí)

Vercel sẽ tạo cho bạn một URL công khai để chia sẻ với bạn bè.

### 4.1 — Đưa code lên GitHub:
1. Tạo tài khoản tại **https://github.com**
2. Click **"New repository"** (nút xanh)
3. Đặt tên "mindwell" → **Create repository**
4. Làm theo hướng dẫn "push an existing repository":
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TenBan/mindwell.git
git push -u origin main
```
> Lần đầu cần cài Git: https://git-scm.com/downloads

### 4.2 — Deploy lên Vercel:
1. Vào **https://vercel.com** → Đăng ký bằng tài khoản GitHub
2. Click **"Add New Project"**
3. Chọn repo "mindwell" → **Import**
4. Không cần thay đổi gì → click **Deploy**
5. Chờ ~1 phút → Vercel tặng bạn link:

```
https://mindwell-abc123.vercel.app
```

Chia sẻ link này để mọi người truy cập! 🚀

---

## 📖 Giải Thích Code Từng File

### `app/api/chat/route.ts` — Backend (Mock API)
```
Nhận POST request → Phân tích từ khóa → Trả về JSON:
{
  "stress_level": 3,
  "detected_issues": ["lo âu", "stress học tập"],
  "risk_level": "medium",
  "support_message": "Mình hiểu bạn đang..."
}
```
**Sau này:** Thay phần `analyzeMessage()` bằng lời gọi AI thật (Claude, OpenAI...).

### `app/page.tsx` — Trang Chat
- Quản lý danh sách tin nhắn bằng React `useState`
- Gọi API khi người dùng gửi tin nhắn
- Hiển thị kết quả phân tích trên sidebar

### `app/history/page.tsx` — Trang Lịch Sử
- Dữ liệu giả lập từ `mockData.ts`
- Biểu đồ vẽ bằng thư viện `recharts`
- Danh sách các phiên chat sắp xếp theo thời gian

### `app/components/` — Các Component
| File | Chức năng |
|---|---|
| `ChatBubble.tsx` | Bong bóng tin nhắn xanh (AI) / hồng (user) |
| `StressBar.tsx` | Thanh màu + 5 chấm tròn theo mức stress |
| `RiskAlert.tsx` | Hộp cảnh báo xanh/vàng/đỏ + hotline |
| `TypingIndicator.tsx` | 3 chấm nhấp nháy khi AI đang trả lời |

---

## 🔄 Nâng Cấp: Kết Nối AI Thật

Khi sẵn sàng, mở file `app/api/chat/route.ts` và thay:

```typescript
// XÓA: Phần mock phân tích từ khóa
const result = analyzeMessage(userMessage);

// THÊM: Gọi Anthropic Claude
import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const response = await client.messages.create({
  model: "claude-sonnet-4-6",
  max_tokens: 1024,
  messages: [{ role: "user", content: userMessage }],
  system: "... (prompt phân tích tâm lý) ..."
});
```

Và thêm vào file `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-api03-xxxx
```

---

## ❓ Xử Lý Lỗi Thường Gặp

| Lỗi | Nguyên nhân | Cách sửa |
|---|---|---|
| `'node' is not recognized` | Chưa cài Node.js | Xem Bước 1 |
| `Cannot find module 'next'` | Chưa chạy `npm install` | Chạy `npm install` |
| `EADDRINUSE port 3000` | Cổng 3000 đang bận | Chạy `npm run dev -- -p 3001` |
| Trang trắng không có gì | Lỗi JavaScript | Xem Console trình duyệt (F12) |
| Biểu đồ không hiện | Chưa cài recharts | Chạy `npm install recharts` |

---

## 💙 Ghi Chú Quan Trọng

Website này được xây dựng để **hỗ trợ phát hiện sớm**, không thay thế chuyên gia.

Nếu cần hỗ trợ khẩn cấp:
- **Đường dây sức khỏe tâm thần:** 1800 599 920 (miễn phí, 24/7)
- **Cấp cứu:** 115
- Nói chuyện với thầy cô, cha mẹ, hoặc người lớn đáng tin cậy

---

*Xây dựng với ❤️ để hỗ trợ học sinh Việt Nam*
