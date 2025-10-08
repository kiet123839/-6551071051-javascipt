// cau17.js (phiên bản tiếng Việt)

// Hàm chuyển chuỗi nhị phân sang số thập phân dùng Math.pow
function nhiPhanSangThapPhan(chuoiNhi){
  chuoiNhi = String(chuoiNhi).trim();
  if(chuoiNhi.length === 0) throw new Error('Chuỗi rỗng. Vui lòng nhập số nhị phân.');
  if(!/^[01]+$/.test(chuoiNhi)) throw new Error('Dữ liệu không hợp lệ: chỉ chứa 0 và 1.');

  var ketQua = 0;
  var doDai = chuoiNhi.length;
  for(var i = 0; i < doDai; i++){
    var bit = Number(chuoiNhi[doDai - 1 - i]);
    if(bit === 1){
      ketQua += Math.pow(2, i);
    }
  }
  return ketQua;
}

document.addEventListener('DOMContentLoaded', function(){
  var nutChuyen = document.getElementById('convertBtn');
  var nutXoa = document.getElementById('clearBtn');

  if(nutChuyen){
    nutChuyen.addEventListener('click', function(){
      var chuoiNhi = document.getElementById('binInput').value;
      var idXuat = document.getElementById('outIdInput').value.trim() || 'result';
      try{
        var soThapPhan = nhiPhanSangThapPhan(chuoiNhi);
        var noiDung = chuoiNhi + '_2 = ' + soThapPhan + '_10';
        var phanTuXuat = document.getElementById(idXuat);
        if(phanTuXuat){
          phanTuXuat.textContent = noiDung;
        } else {
          var p = document.createElement('p');
          p.id = idXuat;
          p.className = 'output';
          p.textContent = noiDung;
          document.body.appendChild(p);
        }
      } catch(err){
        alert(err.message);
      }
    });
  }

  if(nutXoa){
    nutXoa.addEventListener('click', function(){
      var idXuat = document.getElementById('outIdInput').value.trim() || 'result';
      var phanTuXuat = document.getElementById(idXuat);
      if(phanTuXuat) phanTuXuat.textContent = '';
    });
  }

  // Tự chạy demo lúc tải trang (ví dụ: 11011011 -> 219)
  if(nutChuyen){
    nutChuyen.click();
  }
});
