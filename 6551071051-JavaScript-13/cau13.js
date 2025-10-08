// Hàm kiểm tra số nguyên tố
function laNguyenTo(x) {
  if (x < 2) return false;
  for (let i = 2; i <= Math.sqrt(x); i++) {
    if (x % i === 0) return false;
  }
  return true;
}

// Hàm chính để liệt kê
function lietKeNT() {
  let n = parseInt(document.getElementById("n").value);
  let kq = "";

  if (isNaN(n) || n < 2) {
    document.getElementById("ketqua").innerHTML = "Vui lòng nhập số nguyên dương ≥ 2!";
    return;
  }

  for (let i = 2; i < n; i++) {
    if (laNguyenTo(i)) kq += i + " ";
  }

  document.getElementById("ketqua").innerHTML = 
    `Các số nguyên tố nhỏ hơn ${n} là:<br>${kq}`;
}
