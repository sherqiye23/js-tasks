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
    if (a >= b && a >= c) {
        console.log(`${a} boyukdu`);
    } else if (b >= a && b >= c) {
        console.log(`${b} boyukdu`);
    } else {
        console.log(`${c} boyukdu`);
    }
}

// EnBoyuyuTap(2,5,3)

// task 7
function TelebeBal(point) {
    if (point < 0 || point > 100) {
        console.log("Yanlis bal");
        return;
    }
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
        case '1':
        case 1:
            console.log("bazar ertesi");
            break;
        case '2':
        case 2:
            console.log("cersenbe axsami");
            break;
        case '3':
        case 3:
            console.log("cersenbe");
            break;
        case '4':
        case 4:
            console.log("cume axsami");
            break;
        case '5':
        case 5:
            console.log("cume");
            break;
        case '6':
        case 6:
            console.log("senbe");
            break;
        case '7':
        case 7:
            console.log("bazar");
            break;
        default:
            console.log("Basa dusmedim");
    }
}

// task 9
function cutEdedleriGoster() {
    for (let i = 1; i <= 100; i++) {
        if (i % 2 == 0) {
            console.log(i);
        }
    }
}
// cutEdedleriGoster();

// task 10
function cemHesabla() {
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum += i;
    }
    return sum;
}

// console.log(cemHesabla()); 

// task 11
function FaktorialHesabla(num) {
let hasil = 1;
    for (let index = 1; index <= num; index++) {
        hasil*=index;
    }
    console.log(hasil);
}
// FaktorialHesabla(9)


// task 12
function Sadedirmi(num) {
    let res = 0;
    if (num < 2 || !Number.isInteger(num)) {
        console.log("Sade deyil");
        return;
    }
    for (let i = 1; i <= num / 2; i++) {
        if (num % i == 0) {
            res++;
        }
    }
    if (res > 1) console.log("Sade deyil");
    else console.log("Sadedi");
}

// task 13
// defter arxasinda 2den 9a qeder olur deye bele yazdim
function vurmaCedveli() {
    for (let i = 2; i < 10; i++) {
        for (let j = 2; j < 10; j++) {
            console.log(`${i} * ${j} = ${i * j}`);
        }
    }
}
// vurmaCedveli();

// task 14
function minMaxTap(arr) {
    let min = arr[0];
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (min > arr[i]) min = arr[i];
        if (max < arr[i]) max = arr[i];
    }
    return [min, max];
}
// console.log(minMaxTap([5, 3, 89, 34]));


// task 15
function edediOrta(arr) {
    let sum = 0;
    let count = arr.length;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum / count;
}

// console.log(edediOrta([1, 4, 6, 23, 4]));

// task 16
function tekrarlananElementler(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] == arr[j] && !newArr.includes(arr[i])) {
                newArr.push(arr[i]);
            }
        }
    }
    console.log(newArr);
}
// tekrarlananElementler([1, 2, 2, 3, 3, 3, 5]);


// task 17
function menfiEdedler(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            newArr.push(arr[i])
        }
    }
    console.log(newArr)
}
// menfiEdedler([-1, 2, 2, -3, 3, 3, 5]);

// task 18
function customReverse(arr) {
    let newArr = [];
    for (let i = arr.length-1; i >= 0; i--) {
        newArr[arr.length-1-i] = arr[i]
    }
    console.log(newArr)
}

// task 19
function sum(a, b) {
    return a+b
}
// console.log(sum(1,6));

// task 20
function saitSayi(word) {
    let saitler = 'aıoueəiöüAIOUEƏİÖÜ';
    let count = 0
    for (let i = 0; i < word.length; i++) {
        if (saitler.includes(arr[i])) {
            count++;
        }
    }
    return count;
}

// task 21
function polindromdurmu(word) {
    let newWord = '';
    for (let i = word.length - 1; i >= 0; i--) {
        newWord += word[i];
    }
    if (newWord == word) console.log('he polindromdu');
    else console.log('yox deyil');
}

// task 22
function cutEdedler(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) newArr.push(arr[i])
    }
    return newArr;
}
