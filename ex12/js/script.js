const formLich = document.getElementById("form-lich");
const nhapNgay = document.getElementById("nhap-ngay");
const nhapThang = document.getElementById("nhap-thang");
const nhapNam = document.getElementById("nhap-nam");

const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");

function capNhatLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

function dinhDangThu(date) {
    const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
    return thu.charAt(0).toUpperCase() + thu.slice(1);
}

function inLich(ngay, thang, nam) {
    const ngayHopLe = new Date(nam, thang - 1, ngay);
    if (
        Number.isNaN(ngayHopLe.getTime()) ||
        ngayHopLe.getDate() !== ngay ||
        ngayHopLe.getMonth() !== thang - 1 ||
        ngayHopLe.getFullYear() !== nam
    ) {
        alert("Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.");
        return;
    }

    hienNam.textContent = ngayHopLe.getFullYear();
    hienThang.textContent = `Tháng ${ngayHopLe.getMonth() + 1}`;
    hienNgay.textContent = ngayHopLe.getDate();
    hienThu.textContent = dinhDangThu(ngayHopLe);
}

formLich.addEventListener("submit", function (event) {
    event.preventDefault();
    const ngay = parseInt(nhapNgay.value, 10);
    const thang = parseInt(nhapThang.value, 10);
    const nam = parseInt(nhapNam.value, 10);
    inLich(ngay, thang, nam);
    capNhatLoiChao();
});

const homNay = new Date();
nhapNgay.value = homNay.getDate();
nhapThang.value = homNay.getMonth() + 1;
nhapNam.value = homNay.getFullYear();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
capNhatLoiChao();
