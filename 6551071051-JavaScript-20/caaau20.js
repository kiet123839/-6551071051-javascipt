
function formatDate(d) {
	const pad = (n) => String(n).padStart(2, '0');
	const year = d.getFullYear();
	const month = pad(d.getMonth() + 1); 
	const day = pad(d.getDate());
	const hours = pad(d.getHours());
	const minutes = pad(d.getMinutes());
	const seconds = pad(d.getSeconds());
	return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

document.addEventListener('DOMContentLoaded', () => {
	const btn = document.getElementById('showBtn');
	if (!btn) return;

	btn.addEventListener('click', () => {
		
		const now = new Date();

		
		const text = 'Thời gian hiện tại: ' + (now);

		
		alert(text);
	});
});

