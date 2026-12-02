// VARIABLE: Penampung data yang kita beri nama
/**
 * Rumus penulisan variable:
 *  keywordVariable namaVariable = data;
 * Jenis keywordVariable ada 3, yaitu var, let, const
 *
 * Aturan nama variable
 * - harus diawali dengan huruf atau symbol $ atau _
 * - tidak boleh diawali dengan angka
 * - bersifat case-sensitive
 * - tidak boleh sama dengan nama fungsi yang sudah ada pada javascript
 * - sesuaikan penamaan variable sesuai konteks data yang ingin disimpan
 *
 * Tipe Data:
 * 1. PRIMITIVE: string, number, boolean, null, undefined
 * 2. NON-PRIMITIVE: array, object
 */

// variable declaration
var message;
// assign variable
message = "halo bro";
console.log(message);

// variable initialization
var nama = "Abdi";

// Memanggil data dari variable untuk ditampilkan keterminal
console.log(nama);

// Perbedaan sifat dari tiap keyword variable
// var bersifat redeclare dan reassign
var usia = 40;
var usia = 50;
usia = 60;
console.log(usia);

// let: bersifat non-redeclare dan reassign
let email = "abdi@gmail.com";
//let email = "abdi@gmail.com";
email = "abdi@gmail.com";
console.log(email);

// const: bersifat non-redeclare dan non-reassign
const PI = 3.14;
// const PI = 22;
//PI = 22;
console.log(PI);

/**
 * TIPE DATA
 *
 * String: data yang berupa karakter huruf, symbol, dan angka. Yang ditandai dengan symbol quotes ("",'',``)
 *
 */
let alamat = "Pagedangan,BSD";
console.log(alamat);

//Merge beberapa data string menjadi menjadi satu data baru
//1. Memanfaatkan konsep penjumlahan
const alamatLengkap = nama + " " + email + " " + alamat;
console.log(alamatLengkap);

//2. Menggunakan backthick/Template Literal
const alamatLengkapB = `${nama} ${email}, ${alamat} No B-5`;
console.log(alamatLengkapB);

