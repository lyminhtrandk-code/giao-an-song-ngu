# Giáo án Song ngữ

Web app dịch giáo án, đề kiểm tra, phiếu học tập (file Word `.docx`) sang song ngữ, **giữ nguyên định dạng**: bảng biểu, chữ đậm/nghiêng, căn lề, đầu/chân trang và **công thức toán (Equation)**.

## Tính năng

- Tải file `.docx` hoặc dán văn bản.
- 3 cách trình bày: bản dịch ở dòng ngay dưới · bản dịch trong ngoặc cùng đoạn · chỉ giữ bản dịch.
- Bản dịch in nghiêng, đổi được màu.
- Xem trước gốc – dịch song song, sửa từng đoạn, dịch lại đoạn lỗi.
- Hai công cụ dịch:
  - **Gemini AI** – nhiều ngôn ngữ, theo ngữ cảnh môn học và bảng thuật ngữ. Mỗi người dùng nhập API key của mình (lấy tại https://aistudio.google.com/api-keys); có thể nhập nhiều key để tự xoay vòng. Ưu tiên 1 là model **Gemini 4 Hydrogen** (`gemini-4-hydrogen`): mỗi lượt gọi dùng key kế tiếp; key nào hết lượt với Hydrogen thì chuyển key khác, hết tất cả key mới lùi xuống Gemini 2.5 Flash → 3 Flash → 2.5 Flash-Lite. Key chỉ lưu trên trình duyệt.
  - **Offline trên máy** – Việt ↔ Anh bằng mô hình OPUS-MT (Helsinki-NLP) chạy ngay trong trình duyệt. Lần đầu tải mô hình ~100 MB, sau đó dịch không cần mạng và không cần key.

## Chạy trên máy

Bấm đúp `Mo-app.bat` (cần Python), hoặc:

```
python -m http.server 8765
```

rồi mở http://localhost:8765.

## Triển khai

Trang tĩnh, không cần build: kết nối repo với Vercel (Framework: Other) là chạy.

## Ghi chú kỹ thuật

- `index.html` – toàn bộ giao diện và xử lý DOCX (JSZip + DOM XML), gọi Gemini API.
- `offline-worker.js` – Web Worker chạy transformers.js + mô hình OPUS-MT.
- `sw.js` – service worker lưu app và thư viện để dùng khi mất mạng.
