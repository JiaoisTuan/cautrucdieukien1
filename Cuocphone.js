function SubmitEvent() {
    let calcphone = Number(document.getElementById('call').value);

    if (calcphone <= 0) {
        document.getElementById('result').innerHTML = "Vui lòng nhập số phút hợp lệ";
        return;
    }

    let phutConLai = calcphone;
    let tongTien = 0;


    if (phutConLai > 0) {
        let phut = Math.min(phutConLai, 50);
        tongTien += phut * 1000;
        phutConLai -= phut;
    }


    if (phutConLai > 0) {
        let phut = Math.min(phutConLai, 50);
        tongTien += phut * 800;
        phutConLai -= phut;
    }

    if (phutConLai > 0) {
        let phut = Math.min(phutConLai, 100);
        tongTien += phut * 500;
        phutConLai -= phut;
    }

    if (phutConLai > 0) {
        tongTien += phutConLai * 300;
    }

    document.getElementById('result').innerHTML =
        `Tổng cước cho ${calcphone} phút là ${tongTien.toLocaleString("vi-VN")} VND`;
}