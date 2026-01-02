function Calc(){
let diemkiemtra =Number(document.getElementById('Ktra').value);
let diemgiuaky = Number(document.getElementById('Giuaky').value);
let diemcuoiky = Number(document.getElementById('Cuoiky').value);
    let averagescore = 0.2 * diemkiemtra + 0.3 * diemgiuaky + 0.5 * diemcuoiky;
    if(averagescore >=9){
document.getElementById('Result').innerHTML=`${averagescore} Chúc mừng , học lực của bạn đạt loại giỏi.`

    }else if(averagescore>=7){
        document.getElementById('Result').innerHTML=`${averagescore} Chúc mừng , học lực của bạn đạt loại khá.`

    } else if (averagescore>=5){
        document.getElementById('Result').innerHTML=`${averagescore}  Học lực của bạn đạt loại trung bình , nỗ lực thêm nhé.`

    }else {
        document.getElementById('Result').innerHTML=`${averagescore}  Học lực của bạn đang thuộc loại yếu , nỗ lực thêm nhé.`

    }



}