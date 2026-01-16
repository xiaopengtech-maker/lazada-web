# Lazada MoMo Link Extractor - Web Version

Tool lấy link thanh toán MoMo từ Lazada sử dụng cookies. Có thể deploy lên Vercel!

## 🎯 Tính năng

✅ **Cookie-based** - Không cần Puppeteer  
✅ **Web-based** - Chạy hoàn toàn trên web  
✅ **Deploy Vercel** - Có thể deploy lên Vercel  
✅ **Tự động rút gọn link** - Tích hợp API shortlink  
✅ **Mobile-friendly** - Dùng được trên điện thoại  

## 🚀 Cài đặt

```bash
cd lazada-web
npm install
```

## 💻 Chạy local

```bash
npm start
```

Mở: http://localhost:4000

## 📱 Cách sử dụng

### Bước 1: Lấy cookies từ Lazada

1. Mở https://www.lazada.vn và đăng nhập
2. Nhấn F12 → Tab "Application" (Chrome) hoặc "Storage" (Firefox)
3. Chọn "Cookies" → "https://www.lazada.vn"
4. Copy tất cả cookies (Ctrl+A → Ctrl+C)

### Bước 2: Paste cookies vào tool

Paste cookies vào ô textarea. Hỗ trợ 2 format:

**Format 1: JSON Array**
```json
[
  {"name":"_gcl_au","value":"1.1.123456789"},
  {"name":"lzd_cid","value":"abc123"}
]
```

**Format 2: Cookie String**
```
_gcl_au=1.1.123456789; lzd_cid=abc123; ...
```

### Bước 3: Click "Lấy Link MoMo"

Tool sẽ:
1. Sử dụng cookies để truy cập Lazada
2. Lấy link thanh toán MoMo
3. Tự động rút gọn link
4. Hiển thị cả 2 link

## 🌐 Deploy lên Vercel

### Cách 1: Vercel CLI

```bash
# Cài Vercel CLI
npm install -g vercel

# Deploy
cd lazada-web
vercel
```

### Cách 2: Vercel Dashboard

1. Push code lên GitHub
2. Vào https://vercel.com
3. Import repository
4. Deploy!

### Cấu hình Environment Variables (Optional)

Trong Vercel Dashboard → Settings → Environment Variables:

```
SHORTLINK_API=https://shortlink-nu-ten.vercel.app/api/shorten
```

## 📊 API Endpoints

### POST /api/get-momo-link

Lấy link MoMo từ cookies.

**Request:**
```json
{
  "cookies": [
    {"name": "_gcl_au", "value": "1.1.123456789"},
    {"name": "lzd_cid", "value": "abc123"}
  ]
}
```

**Response:**
```json
{
  "status": "success",
  "paymentLink": "https://payment.momo.vn/v2/gateway/pay?t=xxx&s=yyy",
  "shortLink": "https://shortlink-nu-ten.vercel.app/abc123",
  "shortenError": null
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "ok"
}
```

## 🔧 Cách hoạt động

```
User paste cookies
    ↓
Server nhận cookies
    ↓
Fetch Lazada payment page với cookies
    ↓
Parse HTML để tìm MoMo link
    ↓
Gọi API rút gọn link
    ↓
Trả về cả 2 link
```

## ⚠️ Lưu ý

- Cookies có thời hạn, cần lấy lại khi hết hạn
- Không share cookies với người khác
- Link MoMo chỉ dùng được 1 lần
- Tool này chỉ parse HTML, không click thực sự

## 🆚 So sánh với bản Puppeteer

| Tính năng | Puppeteer Version | Web Version |
|-----------|------------------|-------------|
| Cần cài đặt | Puppeteer + Chrome | Chỉ Node.js |
| Deploy Vercel | ❌ Không | ✅ Được |
| Tốc độ | Chậm hơn | Nhanh hơn |
| Độ chính xác | Cao hơn | Thấp hơn |
| Dùng trên mobile | ❌ Không | ✅ Được |

## 🐛 Troubleshooting

### Lỗi "Could not find MoMo payment link"

**Nguyên nhân:**
- Cookies hết hạn
- Lazada thay đổi cấu trúc HTML
- Chưa có đơn hàng nào

**Giải pháp:**
- Lấy cookies mới
- Tạo đơn hàng trước
- Dùng bản Puppeteer thay thế

### Lỗi "Cookies are required"

**Nguyên nhân:**
- Chưa nhập cookies
- Format cookies sai

**Giải pháp:**
- Kiểm tra lại cookies đã paste
- Đảm bảo format đúng (JSON hoặc string)

## 📝 License

MIT
