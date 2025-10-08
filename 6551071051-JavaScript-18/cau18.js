
function factorial(n) {
	// Chuẩn hóa đầu vào: dùng Math.floor để lấy phần nguyên, đảm bảo không âm
	const nn = Math.floor(Number(n));
	if (!Number.isFinite(nn)) throw new TypeError('n phải là một số hữu hạn');
	if (nn < 0) throw new RangeError('n phải là số nguyên không âm');

	// Dùng BigInt để tích lũy
	let res = 1n;
	for (let i = 2n; i <= BigInt(nn); i++) res *= i;
	return res;
}

document.addEventListener('DOMContentLoaded', () => {
	const input = document.getElementById('n');
	const out = document.getElementById('output');
	const btn = document.getElementById('calc');
	const clear = document.getElementById('clear');

	function show(text) {
		out.textContent = text;
		out.focus();
	}

	btn.addEventListener('click', () => {
		try {
			const raw = input.value;
			const nVal = Math.floor(Math.abs(Number(raw)));
			if (!Number.isFinite(nVal) || Number.isNaN(nVal)) throw new Error('Giá trị nhập không hợp lệ');

			// Giới hạn để tránh treo trình duyệt
			if (nVal > 5000) {
				show('n quá lớn (>5000). Vui lòng nhập số nhỏ hơn để tránh treo trình duyệt.');
				return;
			}

			const t0 = performance.now();
			const f = factorial(nVal);
			const t1 = performance.now();

			show(`n = ${nVal}\nGiai thừa = ${f.toString()}\n(thời gian: ${Math.round(t1 - t0)} ms)`);
		} catch (err) {
			show('Lỗi: ' + err.message);
		}
	});

	clear.addEventListener('click', () => {
		input.value = '';
		show('');
	});
});

