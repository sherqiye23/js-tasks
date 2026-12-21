// 'use strict'
//task 1
// let userName = prompt("Adini yazginen");
// let userSurname = prompt("Soyadini yazginen");
// let userAge = prompt("Yasini yazginen");

// // console.log(`${userName} ${userSurname}. ${userAge} yasiniz var.`);

// //task 2
function Sum(a, b, operation) {
    try {
        a = Number(a);
        b = Number(b);
        if (Number.isNaN(a) || Number.isNaN(b)) {
            console.log('oho oho');
            return;
        }
        if (operation == '+') {
            console.log(a + b);
        } else if (operation == '-') {
            console.log(a - b);
        } else if (operation == '/') {
            if (b != 0) {
                console.log(a / b);
                console.log("asas")
                return;
            }
            console.log("Agilli 0-a bolme var kitabmizda?");
        } else if (operation == '*') {
            console.log(a * b);
        } else {
            console.log("");
        }
    } catch (error) {
        console.log('Ne sehv edirsen? adam kimi islet funksiyani');
    }
}
// Sum(2,3, 'd');

// task 3
function Endirim(qiymet, endirim) {
    let newPrice = (qiymet * (100 - endirim)) / 100;
    console.log("Teze qiymet " + newPrice);
}
// Endirim(121, 11)

// task 4
function EdedNedi(num) {
    if (num > 0) {
        console.log("Eded musbetdi");
    } else if (num < 0) {
        console.log("Eded menfidi");
    } else if (num == 0) {
        console.log("Eded sifirdi");
    } else {
        console.log("Ne gondermisen sen mene?");
    }
}
// EdedNedi("2df")

// task 5
function OddEven(num) {
    if (typeof num != 'number') {
        console.log("Ne gondermisen sen mene?");
    } else if (num % 2 != 0) {
        console.log("Eded tenhadir");
    } else {
        console.log("Eded cutdur");
    }
}
// OddEven(1);

// task 6
function EnBoyuyuTap(a, b, c) {
    if (a > b && a > c) {
        console.log(`${a} boyukdu`);
    } else if (b > a && b > c) {
        console.log(`${b} boyukdu`);
    } else {
        console.log(`${c} boyukdu`);
    }
}

// EnBoyuyuTap(2,5,3)

// task 7
function TelebeBal(point) {
    switch (true) {
        case point >= 91:
            console.log("A");
            break;
        case point >= 81:
            console.log("B");
            break;
        case point >= 71:
            console.log("C");
            break;
        case point >= 61:
            console.log("D");
            break;
        case point >= 51:
            console.log("E");
            break;
        case point < 51:
            console.log("F");
            break;
        default:
            console.log("Basa dusmedim");
    }
}
// TelebeBal(99);

// task 8
function WeekDay(num) {
    switch (num) {
        case '1' || 1:
            console.log("bazar ertesi");
            break;
        case '2' || 2:
            console.log("cersenbe axsami");
            break;
        case '3' || 3:
            console.log("cersenbe");
            break;
        case '4' || 4:
            console.log("cume axsami");
            break;
        case '5' || 5:
            console.log("cume");
            break;
        case '6' || 6:
            console.log("senbe");
            break;
        case '7' || 7:
            console.log("bazar");
            break;
        default:
            console.log("Basa dusmedim");
    }
}

// task 9
// for (let index = 0; index <= 100; index++) {
//     if (index % 2 == 0) {
//        console.log(index);
//     }
// }

// task 10
// let sum = 0;
// for (let index = 0; index <= 100; index++) {
//     sum += index
// }
// console.log(sum);

// task 11
// let hasil = 1;
// function FaktorialHesabla(num) {
//     for (let index = 1; index <= num; index++) {
//         hasil*=index;
//     }
//     console.log(hasil);
// }
// FaktorialHesabla(9)


// task 12
// let res = 0;
// function Sadedirmi(num) {
//     for (let index = 1; index <= num/2 ; index++) {
//         if (num % index == 0) {
//             res+=1
//         }
//     }
//     if (res > 1) console.log("Sade doul");
//     else console.log("Sadedi");
// }
// Sadedirmi(13)

// task 13
// for (let i = 2; i < 10; i++) {
//     for (let j = 2; j < 10; j++) {
//         console.log(`${i} * ${j} = ${i*j}`);
//     }
// }

// task 14
// let arr = [5, 3, 89, 34]
// let min = arr[0];
// let max = arr[0];
// for (let i = 0; i < arr.length; i++) {
//     if (min > arr[i]) min = arr[i];
//     if (max < arr[i]) max = arr[i];
// }
// console.log(min, max);





