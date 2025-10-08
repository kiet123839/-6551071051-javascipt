


(function(){
  const TEN_THU=['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
  const $n=document.getElementById('nhapNgay');
  const $b=document.getElementById('btnKiemTra');
  const $s=document.getElementById('chonViTri');
  const $m=document.getElementById('ketQua');
  const $t=document.getElementById('ketQuaTren');
  const $d=document.getElementById('ketQuaDuoi');

  const fmt=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const nameOf=v=>{ if(!v) return null; 
    const d=new Date(v+'T00:00:00');
     return isNaN(d)?null:TEN_THU[d.getDay()]; 
    };
  const target=(sel)=> sel==='top' ? ($t||$m) : sel==='bottom' ? ($d||$m) : $m;

  const show=val=>{ const sel=($s&&$s.value)||'main'; const el=target(sel); [$m,$t,$d].forEach(x=>x&& (x.textContent='')); if(!el) return; if(!val){ 
    el.textContent='Vui lòng chọn một ngày.'; 
    return;
} 
const n=nameOf(val); if(!n){
     el.textContent='Ngày không hợp lệ.'; return;
    } el.textContent=`${fmt(new Date(val+'T00:00:00'))} là ${n}.`;
 };

  if($b) $b.addEventListener('click',()=> show($n? $n.value : null));
  if($n) $n.addEventListener('keydown',e=>{ if(e.key==='Enter') show($n.value); });
  if($n){ $n.value=fmt(new Date()); show($n.value); }
})();


