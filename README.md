<div align="center">

<img src="src/app/icon.svg" width="72" alt="Logo TeamLens" />

# TeamLens Landing Page

**Biết nhóm đang dùng AI viết code ra sao, và ai cần được chỉ thêm.**

Trang giới thiệu [TeamLens](https://github.com/MakitJenamin/TeamLens) dành cho người không rành kỹ thuật:<br />
chữ đời thường, chia theo vai trò trưởng nhóm / thành viên, có ảnh sản phẩm thật.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)

<img src="public/screens/overview.webp" width="760" alt="Trang Tổng quan của TeamLens (dữ liệu mẫu)" />

</div>

---

## Trang gồm những gì

| # | Mục | Nói gì |
| --- | --- | --- |
| 1 | **Hero** | Lợi ích trong một câu, hai nút "Tôi là trưởng nhóm" / "Tôi là thành viên", ảnh dashboard |
| 2 | **Vấn đề** | Hai cột "Khi chưa có / Với TeamLens" |
| 3 | **Cách hoạt động** | 4 bước, ghi rõ ai làm bước nào |
| 4 | **Giao diện** | Thư viện 8 ảnh chụp có tab |
| 5 | **Tính năng** | Gom 3 nhóm: Xem lại, Chấm điểm, Kèm cặp |
| 6 | **5 kỹ năng** | Điểm được chia theo 5 kỹ năng nào |
| 7 | **Quyền riêng tư** | Lấy gì, không lấy gì, bạn kiểm soát gì |
| 8 | **Bắt đầu** | Hướng dẫn theo vai trò, kèm lệnh sao chép nhanh và câu hỏi thường gặp |

Ngoài ra: thanh nút cố định trên điện thoại, điều hướng bằng bàn phím, hỗ trợ "giảm chuyển động", favicon và ảnh khi chia sẻ link.

## Chạy trên máy

Cần Node.js 18.18 trở lên.

```bash
npm install
npm run dev      # http://localhost:3000
```

Các lệnh khác:

```bash
npm run build    # build bản chính thức
npm run start    # chạy bản vừa build
npm run lint     # kiểm tra mã
```

## Sửa nội dung

**Toàn bộ chữ nằm trong một file:** [`src/content/landing.ts`](src/content/landing.ts). Sửa ở đó, không cần đụng vào component.

Quy ước khi viết:

- Câu ngắn, từ đời thường, thuật ngữ (session, VPS...) giải thích ngay lần đầu xuất hiện.
- Mọi con số phải có nguồn kiểm chứng trong repo [TeamLens](https://github.com/MakitJenamin/TeamLens). Nguồn ghi ở comment cạnh con số.
- Không viết tiêu đề tiếng Anh hay in hoa toàn bộ.

## Cấu trúc

```
src/
├── app/                  # layout, trang chính, favicon (icon.svg)
├── components/           # Navbar, Footer, MobileBar, CopyCommand, SectionHeading...
├── content/landing.ts    # toàn bộ chữ của trang
└── features/landing/     # mỗi mục một file: Hero, Problem, HowItWorks, Screens...
public/
├── screens/              # 8 ảnh giao diện (webp)
├── og.png                # ảnh hiện khi chia sẻ link
└── HUONG_DAN_SU_DUNG_TEAMLENS.pdf
```

## Ảnh giao diện

Ảnh trong `public/screens/` **chỉ được chụp từ cơ sở dữ liệu mẫu** ("Thành viên 1/2", máy `SEED-PC`). Trang này công khai, nên **không bao giờ** dùng ảnh có session, email, tên repo hay prompt thật.

## Đưa lên Vercel

1. Vào [vercel.com/new](https://vercel.com/new), đăng nhập bằng GitHub và Import repo này.
2. Giữ mặc định (Framework: Next.js), bấm **Deploy**.
3. Vào **Settings, Environment Variables**, thêm biến sau rồi **Redeploy**:

| Biến | Ví dụ | Dùng để |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://teamlens.congty.com` | Địa chỉ gốc để ảnh chia sẻ link hiện đúng |

Nếu không đặt biến này, ảnh chia sẻ link sẽ trỏ về `localhost` và không hiện.

## Công nghệ

[Next.js 15](https://nextjs.org) (App Router) · React 18 · TypeScript · [Tailwind CSS 3](https://tailwindcss.com) · [Framer Motion](https://www.framer.com/motion/) (chỉ cho hiệu ứng hiện dần nhẹ) · [Lucide](https://lucide.dev) (icon) · font Inter.

## Liên kết

- Dự án chính: [MakitJenamin/TeamLens](https://github.com/MakitJenamin/TeamLens)
- Hỏi đáp, báo lỗi: [GitHub Issues](https://github.com/MakitJenamin/TeamLens/issues)
