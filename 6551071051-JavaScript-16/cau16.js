// Interactive script for HinhTru calculations

const DEFAULT = { radius: 0, height: 0 };

function createHinhTru(r, h) {
  return {
    radius: Number(r),
    height: Number(h),
    volume() {
      return Math.PI * this.radius * this.radius * this.height;
    },
    surfaceArea() {
      return 2 * Math.PI * this.radius * (this.radius + this.height);
    }
  };
}

function renderOutput(hinhTru) {
  const out = document.getElementById('output');
  if (!out) return;
  const v = hinhTru.volume();
  const s = hinhTru.surfaceArea();
  out.textContent = `Bán kính: ${hinhTru.radius}\nChiều cao: ${hinhTru.height}\nThể tích: ${v.toFixed(4)}\nDiện tích toàn phần: ${s.toFixed(4)}`;
}

function getInputs() {
  const rEl = document.getElementById('radius');
  const hEl = document.getElementById('height');
  return { rEl, hEl };
}

function validateNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0;
}

window.addEventListener('DOMContentLoaded', () => {
  const { rEl, hEl } = getInputs();
  const computeBtn = document.getElementById('computeBtn');
  const set30Btn = document.getElementById('set30Btn');
  const resetBtn = document.getElementById('resetBtn');

  function computeAndRender() {
    const r = rEl.value;
    const h = hEl.value;
    if (!validateNumber(r) || !validateNumber(h)) {
      alert('Vui lòng nhập số hợp lệ (không âm) cho r và h.');
      return;
    }
    const ht = createHinhTru(r, h);
    renderOutput(ht);
    console.log('Computed:', ht);
  }

  computeBtn.addEventListener('click', computeAndRender);

  set30Btn.addEventListener('click', () => {
    const r = rEl.value;
    if (!validateNumber(r)) {
      alert('Vui lòng nhập bán kính hợp lệ trước khi cập nhật height.');
      return;
    }
    const ht = createHinhTru(r, 30);
    hEl.value = 30; // reflect change in UI
    renderOutput(ht);
    console.log('Set height to 30:', ht);
  });

  resetBtn.addEventListener('click', () => {
    rEl.value = DEFAULT.radius;
    hEl.value = DEFAULT.height;
    renderOutput(createHinhTru(DEFAULT.radius, DEFAULT.height));
  });

  // initial render
  renderOutput(createHinhTru(rEl.value || DEFAULT.radius, hEl.value || DEFAULT.height));
});
