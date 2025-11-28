class DienThoai {
    constructor(ma, ten, hang, gia) {
        this._ma = ma;
        this._ten = ten;
        this._hang = hang;
        this._gia = gia;
    }
    getMa() { return this._ma; }
    getTen() { return this._ten; }
    getHang() { return this._hang; }
    getGia() { return this._gia; }
    toString() {
        return `[Mã: ${this._ma}, Tên: ${this._ten}, Hãng: ${this._hang}, Giá: ${this._gia}]`;
    }
}

let danhSachDT = [
    new DienThoai("DT01", "Samsung Galaxy S23", "Samsung", 20000000),
    new DienThoai("DT02", "iPhone 15 Pro", "Apple", 30000000),
    new DienThoai("DT03", "Xiaomi Redmi Note 12", "Xiaomi", 5000000)
];

function getBrandBadgeClass(brandName) {
    let lowerName = brandName.toLowerCase();
    if (lowerName.includes('apple')) return 'badge-apple';
    if (lowerName.includes('samsung')) return 'badge-samsung';
    if (lowerName.includes('xiaomi')) return 'badge-xiaomi';
    return 'badge-default';
}

function hienThiDanhSach() {
    let tableBody = document.getElementById("thanBang");
    tableBody.innerHTML = "";

    danhSachDT.sort((a, b) => a.getTen().localeCompare(b.getTen()));

    for (let dt of danhSachDT) {
        let formattedPrice = dt.getGia().toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
        let badgeClass = getBrandBadgeClass(dt.getHang());

        let row = `<tr>
            <td class="code-col">#${dt.getMa()}</td>
            <td class="name-col">${dt.getTen()}</td>
            
            <td class="text-center">
                <span class="brand-badge ${badgeClass}">${dt.getHang()}</span>
            </td>
            
            <td class="price-col text-right">${formattedPrice}</td>
            
            <td class="detail-col">${dt.toString()}</td>
        </tr>`;
        tableBody.innerHTML += row;
    }
}

function themDienThoai() {
    let ma = document.getElementById("ma").value;
    let ten = document.getElementById("ten").value;
    let hang = document.getElementById("hang").value;
    let gia = document.getElementById("gia").value;

    if (ma === "" || ten === "" || hang === "" || gia === "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    let dtMoi = new DienThoai(ma, ten, hang, Number(gia));
    danhSachDT.push(dtMoi);
    hienThiDanhSach();

    // Reset form
    document.getElementById("ma").value = "";
    document.getElementById("ten").value = "";
    document.getElementById("hang").value = "";
    document.getElementById("gia").value = "";
}

hienThiDanhSach();