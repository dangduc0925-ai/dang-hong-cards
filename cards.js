// DANH SÁCH CARD: thêm sản phẩm bằng cách copy một object mẫu.
// Ảnh: đặt file vào assets/cards/ rồi ghi đúng đường dẫn, ví dụ "assets/cards/cong-phuong.jpg".
// Trạng thái hợp lệ: "available", "reserved", "sold".
// Giá là số, không cần ghi ký hiệu tiền tệ.
window.CARDS = [
  { id: "DH001", name: "Nguyễn Công Phượng", subtitle: "Vietnam National Team · 2026", category: "VIETNAM / LEGEND", price: 250000, status: "available", condition: "Mint", image: "", featured: true },
  { id: "DH002", name: "Nguyễn Quang Hải", subtitle: "Vietnam National Team · 2026", category: "VIETNAM / STAR", price: 220000, status: "available", condition: "Near Mint", image: "", featured: true },
  { id: "DH003", name: "Đoàn Văn Hậu", subtitle: "Vietnam National Team · Limited", category: "LIMITED EDITION", price: 300000, status: "reserved", condition: "Excellent", image: "", featured: true },
  { id: "DH004", name: "Lê Công Vinh", subtitle: "Vietnam National Team · Legend", category: "VIETNAM / LEGEND", price: 450000, status: "available", condition: "Mint", image: "", featured: true },
  { id: "DH005", name: "Đình Bắc", subtitle: "Vietnam National Team · 2026", category: "RISING STAR", price: 180000, status: "sold", condition: "Near Mint", image: "", featured: false },
  { id: "DH006", name: "Hoàng Đức", subtitle: "Vietnam National Team · 2026", category: "VIETNAM / STAR", price: 200000, status: "available", condition: "Mint", image: "", featured: false }
];