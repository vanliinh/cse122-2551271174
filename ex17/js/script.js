(() => {
    const formDangKy = document.getElementById("form-dang-ky");
    const hoTenInput = document.getElementById("ho-ten");
    const emailInput = document.getElementById("email");
    const matKhauInput = document.getElementById("mat-khau");
    const xacNhanInput = document.getElementById("xac-nhan");

    const tbHoTen = document.getElementById("tb-ho-ten");
    const tbEmail = document.getElementById("tb-email");
    const tbMatKhau = document.getElementById("tb-mat-khau");
    const tbXacNhan = document.getElementById("tb-xac-nhan");
    const tbTong = document.getElementById("tb-tong");

    if (
        !formDangKy ||
        !hoTenInput ||
        !emailInput ||
        !matKhauInput ||
        !xacNhanInput ||
        !tbHoTen ||
        !tbEmail ||
        !tbMatKhau ||
        !tbXacNhan ||
        !tbTong
    ) {
        return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function datTrangThai(input, tbEl, hopLe, thongBao = "") {
        input.classList.remove("loi", "ok");
        tbEl.classList.remove("loi", "ok");
        input.setAttribute("aria-invalid", String(!hopLe));

        if (hopLe) {
            input.classList.add("ok");
            tbEl.classList.add("ok");
            tbEl.textContent = "✓ Hợp lệ";
        } else {
            input.classList.add("loi");
            tbEl.classList.add("loi");
            tbEl.textContent = `✗ ${thongBao}`;
        }
        return hopLe;
    }

    function kiemTraHoTen() {
        const giaTri = hoTenInput.value.trim();
        if (!giaTri) {
            return datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên không được để trống");
        }
        if (giaTri.length < 2) {
            return datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
        }
        return datTrangThai(hoTenInput, tbHoTen, true);
    }

    function kiemTraEmail() {
        const giaTri = emailInput.value.trim();
        if (!giaTri) {
            return datTrangThai(emailInput, tbEmail, false, "Email không được để trống");
        }
        if (!regexEmail.test(giaTri)) {
            return datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
        }
        return datTrangThai(emailInput, tbEmail, true);
    }

    function kiemTraMatKhau() {
        const giaTri = matKhauInput.value;
        if (giaTri.length < 6) {
            return datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
        }
        return datTrangThai(matKhauInput, tbMatKhau, true);
    }

    function kiemTraXacNhan() {
        const giaTri = xacNhanInput.value;
        if (!giaTri) {
            return datTrangThai(xacNhanInput, tbXacNhan, false, "Vui lòng xác nhận mật khẩu");
        }
        if (giaTri !== matKhauInput.value) {
            return datTrangThai(xacNhanInput, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
        }
        return datTrangThai(xacNhanInput, tbXacNhan, true);
    }

    hoTenInput.addEventListener("input", kiemTraHoTen);
    emailInput.addEventListener("input", kiemTraEmail);
    matKhauInput.addEventListener("input", () => {
        kiemTraMatKhau();
        if (xacNhanInput.value.length > 0) {
            kiemTraXacNhan();
        }
    });
    xacNhanInput.addEventListener("input", kiemTraXacNhan);

    formDangKy.addEventListener("submit", (event) => {
        event.preventDefault();
        const ok1 = kiemTraHoTen();
        const ok2 = kiemTraEmail();
        const ok3 = kiemTraMatKhau();
        const ok4 = kiemTraXacNhan();

        if (ok1 && ok2 && ok3 && ok4) {
            tbTong.textContent = "✓ Đăng ký tài khoản thành công!";
        } else {
            tbTong.textContent = "";
        }
    });
})();
