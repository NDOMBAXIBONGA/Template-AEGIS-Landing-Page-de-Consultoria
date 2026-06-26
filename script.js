const _0x_tbl = ["RE9NQ29udGVudExvYWRlZA==","bmF2YmFy","c2Nyb2xs","c2Nyb2xsZWQ=","bWVudS10b2dnbGU=","bmF2LWxpbmtz","Y2xpY2s=","bWVudS1hY3RpdmU=","YXJpYS1leHBhbmRlZA==","aGlkZGVu","","YQ==","ZmFsc2U=","LnJldmVhbA==","MHB4","cmV2ZWFsZWQ=","LmZhcS1pdGVt","LmZhcS1oZWFkZXI=","YWN0aXZl","dHJ1ZQ==","Y29uc3VsdC1mb3Jt","Zm9ybS1zdWNjZXNz","c3VibWl0","LmZvcm0tY29udHJvbFtyZXF1aXJlZF0=","dmFyKC0tZ29sZC1kYXJrKQ==","LnN1Ym1pdC1idG4=","UmVnaXN0cmFuZG8gRGlhZ27Ds3N0aWNvIGNvbSBTZWd1cmFuw6dhLi4u","MC43"];
function _0x_str(i) { return atob(_0x_tbl[i]); }
document.addEventListener(_0x_str(0), () => {
_0x_v1();
_0x_v5();
_0x_v0();
_0x_v2();
_0x_v4();
});
function _0x_v1() {
const _0x_v16 = document.getElementById(_0x_str(1));
if (!_0x_v16) return;
window.addEventListener(_0x_str(2), () => {
if (window.scrollY > 50) {
_0x_v16.classList.add(_0x_str(3));
} else {
_0x_v16.classList.remove(_0x_str(3));
}
});
if (window.scrollY > 50) {
_0x_v16.classList.add(_0x_str(3));
}
}
function _0x_v5() {
const _0x_vb = document.getElementById(_0x_str(4));
const _0x_vf = document.getElementById(_0x_str(5));
const _0x_v16 = document.getElementById(_0x_str(1));
if (!_0x_vb || !_0x_vf) return;
_0x_vb.addEventListener(_0x_str(6), () => {
const _0x_v10 = _0x_v16.classList.toggle(_0x_str(7));
_0x_vb.setAttribute(_0x_str(8), _0x_v10);
if (_0x_v10) {
document._0x_v1c.style.overflow = _0x_str(9);
} else {
document._0x_v1c.style.overflow = _0x_str(10);
}
});
const _0x_v17 = _0x_vf.querySelectorAll(_0x_str(11));
_0x_v17.forEach(_0x_v1d => {
_0x_v1d.addEventListener(_0x_str(6), () => {
_0x_v16.classList.remove(_0x_str(7));
_0x_vb.setAttribute(_0x_str(8), _0x_str(12));
document._0x_v1c.style.overflow = _0x_str(10);
});
});
}
function _0x_v0() {
const _0x_v6 = document.querySelectorAll(_0x_str(13));
if (_0x_v6.length === 0) return;
const _0x_v3 = {
root: null,
rootMargin: _0x_str(14),
threshold: 0.15
};
const observer = new IntersectionObserver((entries, observer) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add(_0x_str(15));
observer.unobserve(entry.target);
}
});
}, _0x_v3);
_0x_v6.forEach(_0x_v12 => {
observer.observe(_0x_v12);
});
}
function _0x_v2() {
const _0x_ve = document.querySelectorAll(_0x_str(16));
_0x_ve.forEach(_0x_v1b => {
const _0x_v15 = _0x_v1b.querySelector(_0x_str(17));
if (!_0x_v15) return;
_0x_v15.addEventListener(_0x_str(6), () => {
const _0x_v14 = _0x_v1b.classList.contains(_0x_str(18));
_0x_ve.forEach(_0x_vd => {
if (_0x_vd !== _0x_v1b && _0x_vd.classList.contains(_0x_str(18))) {
_0x_vd.classList.remove(_0x_str(18));
const _0x_v9 = _0x_vd.querySelector(_0x_str(17));
if (_0x_v9) {
_0x_v9.setAttribute(_0x_str(8), _0x_str(12));
}
}
});
if (_0x_v14) {
_0x_v1b.classList.remove(_0x_str(18));
_0x_v15.setAttribute(_0x_str(8), _0x_str(12));
} else {
_0x_v1b.classList.add(_0x_str(18));
_0x_v15.setAttribute(_0x_str(8), _0x_str(19));
}
});
});
}
function _0x_v4() {
const _0x_v1a = document.getElementById(_0x_str(20));
const _0x_v7 = document.getElementById(_0x_str(21));
if (!_0x_v1a || !_0x_v7) return;
_0x_v1a.addEventListener(_0x_str(22), (_0x_v1e) => {
_0x_v1e.preventDefault();
const _0x_v13 = _0x_v1a.querySelectorAll(_0x_str(23));
let _0x_v11 = true;
_0x_v13.forEach(_0x_v19 => {
if (!_0x_v19.value.trim()) {
_0x_v11 = false;
_0x_v19.style._0x_va = _0x_str(24);
} else {
_0x_v19.style._0x_va = _0x_str(10);
}
});
if (!_0x_v11) return;
const _0x_vc = _0x_v1a.querySelector(_0x_str(25));
const _0x_v8 = _0x_vc.textContent;
_0x_vc.disabled = true;
_0x_vc.textContent = _0x_str(26);
_0x_vc.style.opacity = _0x_str(27);
setTimeout(() => {
_0x_vc.disabled = false;
_0x_vc.textContent = _0x_v8;
_0x_vc.style.opacity = _0x_str(10);
_0x_v7.classList.add(_0x_str(18));
_0x_v1a._0x_v18();
}, 1500);
});
}
window.resetFormState = function() {
const _0x_v7 = document.getElementById(_0x_str(21));
if (_0x_v7) {
_0x_v7.classList.remove(_0x_str(18));
}
};