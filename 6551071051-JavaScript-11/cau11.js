// Hàm đảo ngược số nguyên
function reverseNumber(n) {
  // Chuyển số thành chuỗi, tách thành mảng, đảo ngược, nối lại, rồi ép thành số
  const reversed = Math.abs(n).toString().split("").reverse().join("");
  // Giữ dấu âm nếu n < 0
  return n < 0 ? -parseInt(reversed, 10) : parseInt(reversed, 10);
}

// Bắt sự kiện click nút
document.getElementById("reverseBtn").addEventListener("click", function() {
  const inputVal = document.getElementById("numInput").value;
  const num = parseInt(inputVal, 10);

  if (isNaN(num)) {
    document.getElementById("result").innerText = "Vui lòng nhập một số nguyên hợp lệ!";
    return;
  }

  const result = reverseNumber(num);
  document.getElementById("result").innerText = `Số đảo ngược của ${num} là: ${result}`;
});
