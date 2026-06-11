
function chonMuc(muc){
    document.getElementById("mucchon").innerHTML = muc;
}

function hienThi(ten, gia){
    document.getElementById("tenDoUong").innerHTML = ten;
    document.getElementById("giaTien").innerHTML = gia;
    document.getElementById("thongBao").innerHTML =
    "Bạn đã chọn " + ten + " với giá " + gia;
}
