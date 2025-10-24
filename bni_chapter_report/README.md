# BNI Chapter Report 

## 💻 Yêu cầu hệ thống

- Visual Studio 2017 trở lên
- .NET Framework 4.7.2
- IIS Express hoặc IIS

---

## 🚀 Hướng dẫn cài đặt

### 1. Clone project
```bash
git clone <repository-url>
cd bni_chapter_report
```

### 2. Restore NuGet packages (CỰC NHANH!)
```
Mở Visual Studio > Restore NuGet Packages
```
**Chỉ mất ~30 giây!** (chỉ 5 packages)

### 3. Build và chạy
```
Build > Rebuild Solution
F5 để chạy
```

### ASP.NET MVC 5:
- Microsoft.AspNet.Mvc 5.2.9
- Microsoft.AspNet.Razor 3.2.9
- Microsoft.AspNet.WebPages 3.2.9
- Microsoft.Web.Infrastructure 2.0.0
- Newtonsoft.Json 13.0.3

## 🗂️ Cấu trúc thư mục

```
bni_chapter_report/
├── content/           # CSS, images
├── scripts/           # JavaScript
├── views/             # Razor views (.vbhtml)
├── controllers/       # MVC Controllers (chỉ còn Index())
├── models/            # Models (có thể dùng cho data models)
├── packages/          # NuGet (5 packages - rất nhẹ!)
└── bin/              # Build output
```


### Files giao diện:
- `/views/Home/Index.vbhtml` - Trang chính
- `/views/Shared/_Layout.vbhtml` - Layout master
- `/views/Shared/_Header.vbhtml`
- `/views/Shared/_Sidebar.vbhtml`
- `/views/Shared/_Footer.vbhtml`
- ... và các partials khác

### CSS:
- `/content/Styles/main.css`
- `/content/Styles/sidebar.css`
- `/content/Styles/upload.css`
- `/content/Styles/footer.css`
- ... và các CSS khác

### JavaScript:
- `/scripts/app.js`
- `/scripts/sidebar.js`
- `/scripts/upload.js`
- `/scripts/modal.js`
- ... và các JS khác
