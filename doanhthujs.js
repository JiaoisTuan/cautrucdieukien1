const input = document.getElementById("doanhthu");

input.addEventListener("input", function () {

    this.value = this.value.replace(/[^\d]/g, "");
});

input.addEventListener("blur", function () {
    if (this.value === "") return;
    this.value = Number(this.value).toLocaleString("vi-VN") + " VND";
});
function SubmitEvent() {
    let total = Number(document.getElementById("doanhthu").value.replace(/\D/g, ""));
    let rate = 0;

    if (total >= 1000000000) {
        rate = 0.10;
    } else if (total >= 500000000) {
        rate = 0.08;
    } else if (total >= 100000000) {
        rate = 0.06;
    } else {
        rate = 0;
    }

    let hoahong = total * rate;

    if (rate > 0) {
        document.getElementById("result").innerHTML = `Hoa hồng của bạn là ${hoahong.toLocaleString("vi-VN")} VND`;
    } else {
        document.getElementById("result").innerHTML = "Bạn không có hoa hồng";
    }
}
