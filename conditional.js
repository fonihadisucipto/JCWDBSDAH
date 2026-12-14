// CONDITIONAL STATEMENT: code yang ditujukan untuk memberikan pilihan baris kode mana yang akan di eksekusi berdasarkan kondisi yang diinginkan
/**
 * IF STATEMENT: ketika hanya ada satu kondisi yang diharapkan
 *
 * Rumus penulisannya:
 * if(conditional) {
 * // task code
 *
 * }
 *
 * note:
 * - condition: kondisi nilai yang diharapkan menghasilkan TRUE dari (truthy/falsy/comparation/locial)
 * - taskcode: kumpulan baris code yang ingin dijalankan saat nilai condition TRUE
 *
 */
let usia = 16;

if (usia >= 16) {
  console.log("Dia Dewasa");
}

/**
 * IF...ELSE STATEMENT: ketika ada dua opsi taskcode yang ingin dijalankan
 *
 * Rumus penulisannya:
 * if(conditional) {
 * // taskcode A
 *
 * }else{
 * // taskcode B
 * }
 *
 * note:
 * - condition: kondisi nilai yang diharapkan menghasilkan TRUE dari (truthy/falsy/comparation/logical)
 * - taskcode: kumpulan baris code yang ingin dijalankan saat nilai condition TRUE
 *
 */

usia = 17;

if (usia >= 17) {
  console.log("Usia Terverifikasi");
} else {
  console.log("Usia terlalu dini");
}

//case: memeriksa sebuah angka ganjil atau genap

let angka = 9;

if (angka % 2 === 0) {
  console.log("bilangan genap");
} else {
  console.log("bilangan ganjil");
}

/**
 * IF...ELSE IF...STATEMENT: ketika ada lebih dari dua pengkondisian
 *
 * Rumus penulisannya:
 * if(conditional) {
 * // taskcode A
 * }else if{
 * // taskcode B
 * }else if{
 * // taskcode C
 * }
 *
 * note:
 * - condition: kondisi nilai yang diharapkan menghasilkan TRUE dari (truthy/falsy/comparation/logical)
 * - taskcode: kumpulan baris code yang ingin dijalankan saat nilai condition TRUE
 *
 */

// Case: pemisahan nilai ujian

//PROCESS
let examScore = 79e333;
let printResult = "";
if (examScore >= 90) {
  printResult = "A";
} else if (examScore >= 80 && examScore < 90) {
  printResult = "B";
} else if (examScore >= 60 && examScore < 80) {
  printResult = "C";
} else {
  printResult = "F";
}

//OUTPUT
console.log(printResult);

/**
 * SWITCH...CASE: pengkondisian yang ditujukan untuk memvalidasi kecocokan data
 * Rumus penulisan:
 * Switch (varibleOfValue) {
 *    case "A";
 *    // taskcode A
 *    break;
 *    case "B";
 *    // taskcode B
 *    break;
 *    case "C";
 *    // taskcode C
 *    break;
 *    default:
 *    // taskcode default
 * }
 *
 */

let job = "s";

switch (job) {
  case "Doctor":
    console.log("Placement at Hospital");
    break;
  case "Employee":
    console.log("Placement at Office");
    break;
  case "Programmer":
    console.log("Placement at Anywhere");
    break;
  default:
    console.log("I dont know");
}

// menggunakan switch cocok digunakan untuk mencari data yang equivalen, jika pencocokannya banyak

