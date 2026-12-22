(() => {
    const nutGat = document.getElementById("nut-gat");
    const trangThai = document.getElementById("trang-thai");

    if (!nutGat || !trangThai) return;

    const STORAGE_KEY = "btqt_ex22_theme";

    function capNhatTrangThai() {
        const dangToi = document.body.classList.contains("toi");
        nutGat.setAttribute("aria-checked", String(dangToi));
        trangThai.textContent = dangToi
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }

    try {
        const cheDoDaLuu = localStorage.getItem(STORAGE_KEY);
        if (cheDoDaLuu === "sang") {
            document.body.classList.remove("toi");
        } else if (cheDoDaLuu === "toi") {
            document.body.classList.add("toi");
        }
    } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }

    nutGat.addEventListener("click", () => {
        const dangToi = document.body.classList.toggle("toi");
        try {
            localStorage.setItem(STORAGE_KEY, dangToi ? "toi" : "sang");
        } catch {
            // Bỏ qua nếu trình duyệt chặn localStorage
        }
        capNhatTrangThai();
    });

    capNhatTrangThai();
})();
