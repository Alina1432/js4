//1
let str1 = "Hello!";
let str2 = "";

if (str1 !=="" && str2 !=="") {
    console.log("Обидва поля заповнені")
} else {
    console.log("Не всі поля заповнені")
}

//2
let num1 = 5;
let num2 = 9;
let sum = num1 + num2;

if (sum > 10) {
    console.log("Сума більша за 10")
} else {
    console.log("Сума менша або дорівнює 10")
}

//3
let text = "JavaScript лучший!)";

if (text.includes("JavaScript")) {
    console.log("Текст містить слово JavaScript")
} else {
    console.log("Текст не містить слово JavaScript")
}

//4
let number = 16;

if (number >= 10 && number <= 20) {
    console.log("Число входить в діапазон від 10 до 20")
} else {
    console.log("Число не входить в діапазон від 10 до 20")
}

//5
let naame = "Alina";
let email = "Alina@gmail.com";
let password = "12345678";

if (naame.length >=3 && email.includes("@") && email.includes(".") && password.length >= 6) {
    console.log("Перенаправлення на іншу сторінку")
} else {
    console.log("Помилка: неправильне заповнення")
}