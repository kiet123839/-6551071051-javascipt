function tinhMu() {
  let b = parseInt(document.getElementById("b").value);
  let n = parseInt(document.getElementById("n").value);

  // Kiểm tra nhập hợp lệ
  if (isNaN(b) || isNaN(n) || b <= 0 || n < 0) {
    document.getElementById("ketqua").innerHTML = "Vui lòng nhập số nguyên dương!";
    return;
  }

  
  let kq = b ** n;

  document.getElementById("ketqua").innerHTML = `${b}<sup>${n}</sup> = ${kq}`;
}
