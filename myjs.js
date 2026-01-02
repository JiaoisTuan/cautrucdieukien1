function SubmitEvent() {
    let firstNumber = Number(document.getElementById('Max').value);
    let secondNumber = Number(document.getElementById('number').value);
    let thirdNumber = Number(document.getElementById('juni').value);

let Numbermax= Math.max(firstNumber, secondNumber, thirdNumber);
document.getElementById('result').innerHTML=`${Numbermax} is the largest number
`;
}
