(() => {
  const frmClb = document.getElementById('frmClb');
  const ketQua = document.getElementById('ketQua');
  const hoTenInput = document.getElementById('hoTen');
  const maSvInput = document.getElementById('maSv');
  const lopSelect = document.getElementById('lop');

  if (!frmClb || !ketQua || !hoTenInput || !maSvInput || !lopSelect) return;

  frmClb.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!frmClb.checkValidity()) {
      frmClb.reportValidity();
      return;
    }

    const hoTen = hoTenInput.value.trim();
    const maSv = maSvInput.value.trim();
    const lop = lopSelect.value;
    const kyNangEl = document.querySelector('input[name="kn"]:checked');
    const kyNang = kyNangEl ? kyNangEl.value : '';

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove('d-none');
  });

  frmClb.addEventListener('reset', () => {
    ketQua.classList.add('d-none');
    ketQua.textContent = '';
  });
})();
