// Biến lưu đối tượng người dùng (null khi chưa khởi tạo)
let nguoiDung = null;

// Hàm hiển thị dữ liệu vào thẻ <pre> theo id
function hienThiPre(id, duLieu) {
  const phanTu = document.getElementById(id);
  if (!phanTu) return;
  phanTu.textContent = duLieu;
}

// Hiển thị thông tin hiện tại
function hienThiHienTai() {
  hienThiPre('initial', nguoiDung ? JSON.stringify(nguoiDung, null, 2) : '(chưa có dữ liệu)');
}

// Hiển thị thông tin sau khi cập nhật
function hienThiCapNhat() {
  hienThiPre('updated', nguoiDung ? JSON.stringify(nguoiDung, null, 2) : '(chưa có dữ liệu)');
}


function taoUserTuInput() {
  const ten = document.getElementById('nameInput').value || 'Max';
  const giaTriTuoi = document.getElementById('ageInput').value;
  const tuoi = giaTriTuoi === '' ? 20 : Number(giaTriTuoi);

  nguoiDung = { Name: ten, Age: tuoi };
  console.log('Đã tạo người dùng:', nguoiDung);
  hienThiHienTai();
  hienThiCapNhat();
}


function themHoTuInput() {
  if (!nguoiDung) {
    console.warn('Chưa có người dùng. Vui lòng khởi tạo trước (a).');
    return;
  }

  const ho = document.getElementById('surnameInput').value || 'Lee';
  nguoiDung.Surname = ho;

  console.log('Đã thêm họ:', nguoiDung);
  hienThiCapNhat();
}

// (c) Cập nhật tuổi
function capNhatTuoiTuInput() {
  if (!nguoiDung) {
    console.warn('Chưa có người dùng. Vui lòng khởi tạo trước (a).');
    return;
  }

  const giaTriTuoi = document.getElementById('ageInput').value;
  const tuoi = giaTriTuoi === '' ? 30 : Number(giaTriTuoi);
  nguoiDung.Age = tuoi;

  console.log('Đã cập nhật tuổi:', nguoiDung);
  hienThiCapNhat();
}

// Đặt lại toàn bộ dữ liệu
function datLaiTatCa() {
  nguoiDung = null;
  document.getElementById('nameInput').value = '';
  document.getElementById('ageInput').value = '';
  document.getElementById('surnameInput').value = '';
  hienThiHienTai();
  hienThiCapNhat();
}

// Khi trang tải xong
document.addEventListener('DOMContentLoaded', () => {
  const nutTao = document.getElementById('createBtn');
  const nutThemHo = document.getElementById('addSurnameBtn');
  const nutCapNhatTuoi = document.getElementById('updateAgeBtn');
  const nutDatLai = document.getElementById('resetBtn');

  if (nutTao) nutTao.addEventListener('click', taoUserTuInput);
  if (nutThemHo) nutThemHo.addEventListener('click', themHoTuInput);
  if (nutCapNhatTuoi) nutCapNhatTuoi.addEventListener('click', capNhatTuoiTuInput);
  if (nutDatLai) nutDatLai.addEventListener('click', datLaiTatCa);

  hienThiHienTai();
  hienThiCapNhat();
});
