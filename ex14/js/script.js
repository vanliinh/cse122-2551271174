const danhSachKyQuan = [
    {
        so: 1,
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg"
    },
    {
        so: 2,
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg"
    },
    {
        so: 3,
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg"
    },
    {
        so: 4,
        ten: "Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg"
    },
    {
        so: 5,
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg"
    },
    {
        so: 6,
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg"
    }
];

const khungLuoi = document.getElementById("danh-sach-ky-quan");

khungLuoi.innerHTML = danhSachKyQuan
    .map(
        (kyQuan) => `
        <article class="the">
            <img src="${kyQuan.anh}" alt="${kyQuan.ten}">
            <div class="the-noi-dung">
                <h2>${kyQuan.so}. ${kyQuan.ten}</h2>
                <p>${kyQuan.moTa}</p>
            </div>
        </article>
    `
    )
    .join("");
