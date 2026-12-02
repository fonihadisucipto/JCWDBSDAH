//number: tipe data berbasis angka yang bisa di hitung
let jarak = 500; // data angka integer
let berat = 90.45; // data angka Float/Decimal

console.log(typeof berat);
console.log(typeof jarak);

//MATH Object: fungsi math yang disediakan oleh JS untuk membantu proses perhitungan
const PI = Math.PI;
console.log(PI);

//pembulatan
let angka = 25.4;
console.log(Math.round(angka));
console.log(Math.ceil(angka));
console.log(Math.floor(angka));

console.log(Math.sqrt(4));
console.log(Math.cbrt(8));

console.log(Math.random());

//MIN and MAX
console.log(Math.min(12, 1, -4, 20, -40));
console.log(Math.max(12, 1, -4, 20, -40));

//ARITMATIKA
let angkaA = 40;
let angkaB = 50;

const penjumlahan = angkaA + angkaB;

//INC
let count = 0;
count++;
count++;
console.log(count);
//operatornya di belakang count++ postfix (count dihitung setelahnya), diddepan ++count prefix (count dihitung diawal)

count += 5;
count += 5;
console.log(count);

//DEC

count--;
count--;
console.log(count);

//Parsing data

let angkaD = "123.456";
console.log(parseInt(angkaD));
console.log(parseFloat(angkaD));
console.log(parseInt("abc"));

let price = 5240;
console.log(price.toString())
console.log(price.toLocaleString("id-ID"))
console.log(
price.toLocaleString("id-ID",{
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0;
}

);