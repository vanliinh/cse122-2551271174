(() => {
    const manPhepTinh = document.getElementById("phep-tinh");
    const manKetQua = document.getElementById("ket-qua");
    const banPhim = document.getElementById("ban-phim");

    if (!manPhepTinh || !manKetQua || !banPhim) return;

    let bieuThuc = "";
    let vuaTinhXong = false;

    function capNhatManHinh(ketQuaHienTai) {
        manPhepTinh.textContent = bieuThuc;
        if (ketQuaHienTai !== undefined) {
            manKetQua.textContent = ketQuaHienTai;
        } else {
            manKetQua.textContent = bieuThuc === "" ? "0" : bieuThuc;
        }
    }

    function tachToken(chuoi) {
        const tokens = [];
        let i = 0;
        while (i < chuoi.length) {
            const kyTu = chuoi[i];
            if (kyTu === " ") {
                i++;
                continue;
            }
            if ((kyTu >= "0" && kyTu <= "9") || kyTu === ".") {
                let so = "";
                let coCham = false;
                while (i < chuoi.length && ((chuoi[i] >= "0" && chuoi[i] <= "9") || chuoi[i] === ".")) {
                    if (chuoi[i] === ".") {
                        if (coCham) throw new Error("So thap phan khong hop le");
                        coCham = true;
                    }
                    so += chuoi[i++];
                }
                tokens.push({ type: "number", value: parseFloat(so) });
            } else if ("+-*/%()".includes(kyTu)) {
                tokens.push({ type: "op", value: kyTu });
                i++;
            } else {
                throw new Error("Ky tu khong hop le");
            }
        }
        return tokens;
    }

    // Bộ phân tích biểu thức toán học an toàn (không dùng eval / Function)
    function tinhBieuThucAnToan(chuoi) {
        const tokens = tachToken(chuoi);
        let pos = 0;

        function peek() {
            return tokens[pos];
        }

        function consume() {
            return tokens[pos++];
        }

        function parseExpression() {
            let value = parseTerm();
            while (peek() && (peek().value === "+" || peek().value === "-")) {
                const op = consume().value;
                const right = parseTerm();
                value = op === "+" ? value + right : value - right;
            }
            return value;
        }

        function parseTerm() {
            let value = parseFactor();
            while (peek() && (peek().value === "*" || peek().value === "/")) {
                const op = consume().value;
                const right = parseFactor();
                if (op === "/") {
                    if (right === 0) throw new Error("Chia cho 0");
                    value /= right;
                } else {
                    value *= right;
                }
            }
            return value;
        }

        function parseFactor() {
            let value = parsePrimary();
            while (peek() && peek().value === "%") {
                consume();
                value /= 100;
            }
            return value;
        }

        function parsePrimary() {
            const token = peek();
            if (!token) throw new Error("Thieu toan hang");

            if (token.type === "op" && (token.value === "+" || token.value === "-")) {
                consume();
                const val = parsePrimary();
                return token.value === "-" ? -val : val;
            }

            if (token.type === "op" && token.value === "(") {
                consume();
                const val = parseExpression();
                if (!peek() || peek().value !== ")") {
                    throw new Error("Thieu dau ngoac dong");
                }
                consume();
                return val;
            }

            if (token.type === "number") {
                consume();
                return token.value;
            }

            throw new Error("Cu phap khong hop le");
        }

        const ketQua = parseExpression();
        if (pos !== tokens.length) {
            throw new Error("Bieu thuc du ky tu");
        }
        return ketQua;
    }

    function themNgoac() {
        const soMo = (bieuThuc.match(/\(/g) || []).length;
        const soDong = (bieuThuc.match(/\)/g) || []).length;
        const kyTuCuoi = bieuThuc.slice(-1);

        if (soMo > soDong && /[0-9)%]/.test(kyTuCuoi)) {
            bieuThuc += ")";
        } else if (/[0-9)%]/.test(kyTuCuoi)) {
            bieuThuc += "×(";
        } else {
            bieuThuc += "(";
        }
        vuaTinhXong = false;
        capNhatManHinh();
    }

    function tinhToan() {
        if (!bieuThuc.trim()) return;

        const chuanHoa = bieuThuc
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

        try {
            const ketQua = tinhBieuThucAnToan(chuanHoa);
            if (!Number.isFinite(ketQua)) {
                throw new Error("Ket qua khong huu han");
            }
            const ketQuaDep = Number(ketQua.toPrecision(12)).toString();
            manPhepTinh.textContent = bieuThuc;
            manKetQua.textContent = ketQuaDep;
            bieuThuc = ketQuaDep;
            vuaTinhXong = true;
        } catch {
            capNhatManHinh("Lỗi");
            bieuThuc = "";
            vuaTinhXong = true;
        }
    }

    function nhapGiaTri(giaTri) {
        const laToanTu = ["+", "−", "×", "÷", "%"].includes(giaTri);

        if (vuaTinhXong) {
            if (!laToanTu) {
                bieuThuc = "";
            }
            vuaTinhXong = false;
        }

        bieuThuc += giaTri;
        capNhatManHinh();
    }

    function xoaTatCa() {
        bieuThuc = "";
        vuaTinhXong = false;
        capNhatManHinh("0");
    }

    banPhim.addEventListener("click", (event) => {
        const nut = event.target.closest("button");
        if (!nut) return;

        const { action, value } = nut.dataset;
        if (action === "clear") {
            xoaTatCa();
        } else if (action === "equal") {
            tinhToan();
        } else if (action === "paren") {
            themNgoac();
        } else if (value) {
            nhapGiaTri(value);
        }
    });

    document.addEventListener("keydown", (event) => {
        const phim = event.key;
        if (/^[0-9.]$/.test(phim)) {
            nhapGiaTri(phim);
        } else if (phim === "+") {
            nhapGiaTri("+");
        } else if (phim === "-") {
            nhapGiaTri("−");
        } else if (phim === "*") {
            nhapGiaTri("×");
        } else if (phim === "/") {
            event.preventDefault();
            nhapGiaTri("÷");
        } else if (phim === "%") {
            nhapGiaTri("%");
        } else if (phim === "(" || phim === ")") {
            nhapGiaTri(phim);
        } else if (phim === "Enter" || phim === "=") {
            event.preventDefault();
            tinhToan();
        } else if (phim === "Escape") {
            xoaTatCa();
        } else if (phim === "Backspace") {
            bieuThuc = bieuThuc.slice(0, -1);
            capNhatManHinh();
        }
    });
})();
