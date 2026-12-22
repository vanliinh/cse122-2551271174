(() => {
    const formViec = document.getElementById("form-viec");
    const nhapViec = document.getElementById("nhap-viec");
    const danhSachEl = document.getElementById("danh-sach-viec");
    const thongKeEl = document.getElementById("thong-ke");

    if (!formViec || !nhapViec || !danhSachEl || !thongKeEl) return;

    const STORAGE_KEY = "btqt_ex16_todos";
    const duLieuMacDinh = [
        { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
        { id: 2, ten: "Làm bài tập CSS Grid", done: false },
        { id: 3, ten: "Quay video OBS nộp bài", done: false }
    ];

    function taiDuLieu() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return duLieuMacDinh.slice();
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : duLieuMacDinh.slice();
        } catch {
            return duLieuMacDinh.slice();
        }
    }

    function luuDuLieu() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(danhSachViec));
        } catch {
            // Bỏ qua nếu trình duyệt chặn localStorage
        }
    }

    let danhSachViec = taiDuLieu();
    let idTiepTheo = danhSachViec.reduce((max, item) => Math.max(max, item.id || 0), 0) + 1;

    function ketXuat() {
        danhSachEl.innerHTML = "";

        danhSachViec.forEach((viec) => {
            const li = document.createElement("li");
            if (viec.done) {
                li.classList.add("done");
            }

            const nutChinh = document.createElement("button");
            nutChinh.type = "button";
            nutChinh.className = "viec-chinh";
            nutChinh.setAttribute("role", "checkbox");
            nutChinh.setAttribute("aria-checked", String(Boolean(viec.done)));
            nutChinh.addEventListener("click", () => {
                viec.done = !viec.done;
                luuDuLieu();
                ketXuat();
            });

            const oKiem = document.createElement("span");
            oKiem.className = "o-kiem";
            oKiem.setAttribute("aria-hidden", "true");

            const tenViec = document.createElement("span");
            tenViec.className = "ten-viec";
            tenViec.textContent = viec.ten;

            nutChinh.appendChild(oKiem);
            nutChinh.appendChild(tenViec);

            const nutXoa = document.createElement("button");
            nutXoa.type = "button";
            nutXoa.className = "nut-xoa";
            nutXoa.textContent = "Xoá";
            nutXoa.setAttribute("aria-label", `Xoá công việc ${viec.ten}`);
            nutXoa.addEventListener("click", () => {
                danhSachViec = danhSachViec.filter((item) => item.id !== viec.id);
                luuDuLieu();
                ketXuat();
            });

            li.appendChild(nutChinh);
            li.appendChild(nutXoa);
            danhSachEl.appendChild(li);
        });

        const chuaXong = danhSachViec.filter((viec) => !viec.done).length;
        thongKeEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
    }

    formViec.addEventListener("submit", (event) => {
        event.preventDefault();
        const tenMoi = nhapViec.value.trim();
        if (!tenMoi) return;

        danhSachViec.push({
            id: idTiepTheo++,
            ten: tenMoi,
            done: false
        });

        luuDuLieu();
        nhapViec.value = "";
        nhapViec.focus();
        ketXuat();
    });

    ketXuat();
})();
