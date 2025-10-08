function tinhLaiDon(soTienGoc, laiHangNam, soNam) {
  const soTien = Number(soTienGoc);
  const lai = Number(laiHangNam);
  const nam = Number(soNam);
  if (!isFinite(soTien) || !isFinite(lai) || !isFinite(nam)) throw new TypeError('Các tham số phải là số hợp lệ');
  const tienGocKhongAm = Math.max(0, soTien);
  const namKhongAm = Math.max(0, nam);
  const tongTien = tienGocKhongAm * (1 + (lai / 100) * namKhongAm);
  return Math.round(tongTien * 100) / 100;
}

function dinhDangTien(amount) {
  if (typeof Intl !== 'undefined' && Intl.NumberFormat) {
    try {
      return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    } catch (e) {}
  }
  return (Math.round(amount * 100) / 100).toFixed(2);
}

if (typeof process !== 'undefined' && process.argv) {
  const args = process.argv.slice(2);
  if (args.length >= 3) {
    try {
      const [soTien, lai, nam] = args;
      const tong = tinhLaiDon(soTien, lai, nam);
      console.log(`Số tiền gốc: ${soTien}`);
      console.log(`Lãi suất hàng năm: ${lai}%`);
      console.log(`Số năm: ${nam}`);
      console.log(`Tổng tiền sau ${nam} năm: ${dinhDangTien(tong)}`);
    } catch (err) {
      console.error('Lỗi:', err.message || err);
      process.exitCode = 2;
    }
  } else {
    const mauTien = 1000;
    const mauLai = 5;
    const mauNam = 3;
    const mauTong = tinhLaiDon(mauTien, mauLai, mauNam);
    console.log('Ví dụ: tính lãi suất đơn');
    console.log(`Gốc = ${mauTien}, lãi = ${mauLai}%, năm = ${mauNam}`);
    console.log(`Tổng tiền sau ${mauNam} năm: ${dinhDangTien(mauTong)}`);
    console.log('\nCách dùng: node cau19.js <soTienGoc> <laiHangNam> <soNam>');
    console.log('Ví dụ: node cau19.js 5000 3.5 4');
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { tinhLaiDon, dinhDangTien };
}

if (typeof window !== 'undefined') {
  window.tinhLaiDon = tinhLaiDon;
  window.dinhDangTien = dinhDangTien;
}
