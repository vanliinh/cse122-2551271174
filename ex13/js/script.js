const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-donvi");
const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-donvi");
const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-donvi");
const loiChao = document.getElementById("loi-chao");

function anhSo(so) {
    return `images/0${so}.gif`;
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    gioChuc.src = anhSo(Math.floor(gio / 10));
    gioDonVi.src = anhSo(gio % 10);

    phutChuc.src = anhSo(Math.floor(phut / 10));
    phutDonVi.src = anhSo(phut % 10);

    giayChuc.src = anhSo(Math.floor(giay / 10));
    giayDonVi.src = anhSo(giay % 10);

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều";
    } else {
        loiChao.textContent = "Chào buổi tối";
    }
}

capNhat();
setInterval(capNhat, 1000);
