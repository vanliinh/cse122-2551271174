(() => {
    const anhMau = document.getElementById("anh-mau");
    const thanhNut = document.getElementById("thanh-nut");
    const trangThaiFx = document.getElementById("trang-thai-fx");

    if (!anhMau || !thanhNut) return;

    const danhSachNut = thanhNut.querySelectorAll(".nut");

    thanhNut.addEventListener("click", (event) => {
        const nut = event.target.closest(".nut");
        if (!nut || !nut.dataset.fx) return;

        danhSachNut.forEach((btn) => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        nut.classList.add("active");
        nut.setAttribute("aria-pressed", "true");
        anhMau.className = nut.dataset.fx;

        if (trangThaiFx) {
            trangThaiFx.textContent = `Hiệu ứng hiện tại: ${nut.textContent.trim()}`;
        }
    });
})();
