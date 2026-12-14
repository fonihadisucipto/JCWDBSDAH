console.log("test");

// varible
// variable itu ada 2 jenis
// variable declaration
let nama;
nama = "Fonihadi";
console.log(nama);

// variable initialization
let namaA = "Sucipto";
console.log(namaA);

/**
 * Penamaan variable
 * 1. bisa berbentuk huruf, angka atau symbol ($ dan _)
 * 2. didepan penamaan variable tidak boleh angka
 * 3. case sensitive
 * 4. Tidak boleh menggunakan penamaan yang ada di javascript (Reserved words)
 *
 *
 * variable declaration
 * var: bersifat variable global
 * let: bersifat variable scope yang ada di areanya
 * const: bersifat tetap dan tidak bisa berubah
 *
 */

// VAR: Redeclare dan Reassigment

var intUsia = 30;
var intUsia = 80;
intUsia = 40;

console.log(intUsia);

//LET : Non-Redeclare dan Reassigment
let cARR = "BMW";
//let cARR = "audi" --> tidak bisa redeclare
cARR = "TIMOR";
console.log(cARR);

//CONST : Non Redeclare and Non Reassigment
const Motor = "Harley";
//const Motor = "democini"
console.log(Motor);

//TIPE DATA
/**
 * //Primitive Tipe Data
 * 1. String (karakter atau huruf)
 * 2. number / bigint (angka saja)
 * 3. Boolean (True / False)
 * 4. undefined (variable yang tidak mempunyai isi)
 * 5. null (variable yang sengaja untuk dikosongkan)
 *
 * //Non Primitive
 * 1. Object
 * 2. Array
 *
 * //Perilaku konversi tipe data
 */

let dataA = 1283.45;
console.log(parseInt(dataA));
console.log(parseFloat(dataA));
console.log(dataA.toString());
console.log(dataA.toLocaleString("id-ID"));
console.log(dataA.toLocaleString("id-ID"));

const valDate = new Date();

console.log(valDate.getFullYear(), valDate.getMonth(), valDate.getDay());
console.log(
  valDate.getHours(),
  valDate.getMinutes(),
  valDate.getMilliseconds(),
);
console.log(valDate.toLocaleString("id-ID"));

const Cases = 400;

const conYearly = Math.round(Cases / 365);
const conMonthly = Math.round((Cases % 365) / 30);
const conDating = Math.round((Cases % 365) % 30);

console.log(`${conYearly} Tahun, ${conMonthly} Bulan, ${conDating} Hari`);

let preCounter = 0;
console.log(++preCounter);
console.log(preCounter++);

//ARRAY
const varARR1 = [];
const varARR2 = new Array();

const varARR3 = [11, 32, 43, 45, 25];
const varARR4 = new Array(22, 54, 11, 89);

const varARR5 = [
  {
    nama: "fonihadi",
    dates: "1979-03-15",
    marriage: true,
  },
  {
    nama: "alvira",
    dates: "2008-12-05",
    marriage: false,
  },
  {
    nama: "All",
    dates: "2018-10-05",
    marriage: true,
  },
];

// cara mengakses array
console.log(varARR3[4]);
console.log(varARR4[1]);
console.log(varARR5[1].nama);

// menggunakan for of
for (const valCount of varARR3) {
  console.log(valCount);
}

for (let indexs = 0; indexs < varARR3.length; indexs++) {
  console.log(varARR3[indexs]);
}

let varCount = 0;
while (varCount < varARR3.length) {
  console.log(varARR3[varCount]);
  varCount++;
}

//add & remove array
const arrChecker = [55, 56, 57, 58, 59, 60];
console.log(arrChecker);
arrChecker.push(61, 62, 63);
console.log(arrChecker);
arrChecker.pop();
console.log(arrChecker);
arrChecker.unshift(54);
console.log(arrChecker);
arrChecker.unshift(50, 51, 52, 53);
console.log(arrChecker);
arrChecker.shift();
console.log(arrChecker);
arrChecker.splice(4, 1);
console.log(arrChecker);
arrChecker.splice(4, 3);
console.log(arrChecker);
