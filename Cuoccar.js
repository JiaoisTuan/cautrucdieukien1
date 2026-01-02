function Submit() {
    let input = Number(document.getElementById("input").value);
    if (input < 0) {
        document.getElementById("result").innerHTML = "Pls enter the exact time ";
        return;
    }
    let giacuoc = input;
    let tongtien = 0


    if (giacuoc > 0) {
        let gio = Math.min(giacuoc, 2)
        tongtien += gio * 5000
        giacuoc -= gio
    }
    if (giacuoc > 0) {
        let gio = Math.min(giacuoc, 3)
        tongtien += gio * 3000
        giacuoc -= gio
    }
    if (giacuoc > 0) {
        tongtien += giacuoc * 2000
    }
    document.getElementById("result").innerHTML = `Giờ gửi xe của quý khách là ${input} giờ, cước sẽ là ${tongtien.toLocaleString("vi-VN")} VND`;
}

