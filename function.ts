// FUNCTION: sekumpulan program yang dibungkus agar bisa digunakan berulang atau agar bisa dikelompokkan
/**
 * Function terdiri dari 2 tipe:
 * - Included Function
 * - User defined Function
 *
 * Rumus dasar deklarasi function:
 * without params:
 * Funtion namaFunction(){
 *  // taskcode
 * }
 *
 * with params: jika ada tujuan reusable
 * function namaFunction(param1, param2 ...){
 *  // taskcode
 * }
 */

function Penjumlahan(): void {
  let angkaA: number = 12;
  let angkaB: number = 15;

  const result: number = angkaA + angkaB;
  console.log(result);
}

const output = Penjumlahan();
console.log(output);

function Pengurangan(angkaA: number, angkaB: number) {
  const result: number = angkaA - angkaB;

  console.log(result);
  return result; // return bertugas untuk mengeluarkan nilai dari hasil proses sesuai function
}

const outputB: number = Pengurangan(15, 13);
console.log(outputB);
const outputC: number = Pengurangan(15, 43);
console.log(outputC);

// REST PARAMETER: cara agar function mampu menerima parameter secara fleksibel jumlahnya dan akan terbaca oleh function sebagai array.

function average(...value: number[]) {
  // menjumlahkan setiap data dari rest parameter
  let total: number = 0;
  for (const numbValue of value) {
    total += numbValue;
  }
  // membagi hasil penjumlahlan dengan banyak data parameter
  const avg = total / value.length;
  // return hasil average
  return avg;
}
average(12, 3, 5, 13, 14, 15);
console.log(average(12, 3, 5, 13, 14, 15));

// Function Expression: penulisan function dengan memasukkannya kedalam variable atau anonimous function untuk callback

const Multiply = function (a: number, b: number): number {
  return a * b;
};

console.log(Multiply(3, 4));

// ARROW FUNCTION: sama dengan Function expression tapi bedanya tidak membutuhkan keyword function, melainkan diganti simbol arrow

const divider = (a: number, b: number): number => {
  return a / b;
};
console.log(divider(18, 2));

// CALLBACK Function

function Calculator(
  numA: number,
  numB: number,
  operation: string,
  callbackfn: any,
): string {
  // mengakses angka yang ini dihitung
  const angkaA: number = numA;
  const angkaB: number = numB;

  // memasukkan angka kedalam callbackfn untuk dihitung
  const result: number = callbackfn(angkaA, angkaB);

  // Output: hasil (operation)  dari (numbA) dan (numB) adalah (result)
  return `Hasil ${operation} dari ${numA} dan ${numB} adalah ${result}`;
}

console.log(Calculator(40, 13, "pembagian", divider));
console.log(
  Calculator(40, 13, "modulus", (a: number, b: number) => {
    return a % b;
  }),
);

console.log(
  Calculator(8, 2, "modulus", function (a: number, b: number) {
    return a % b;
  }),
);

// ARRAY FUNCTION
// array.forEach(): Digunakan untuk mengakses setiap data dan index suatu array sebagai alternatif selain for

const cars: string[] = ["Swift", "Ertiga", "Karimun"];

cars.forEach(function (value) {
  console.log(value);
});

// note: forEach tidak bisa diberikan return

const dataNumb: number[] = [12, 3, 5, 13, 14, 15];

let total = 0;
let avg = 0;

dataNumb.forEach((value) => {
  total += value;
  avg = total / dataNumb.length;
});
console.log(avg);

// Array.map: mengakses setiap data pada array sekaligus menghasilkan array baru dari hasil proses pada call

const newNumb: number[] = dataNumb.map((value) => {
  return value * 2;
});

console.log(newNumb);

// array.filter: mengakses setiap data array untuk tujuan filtering sesuai condition yang diberikan
const filterNumb: number[] = dataNumb.filter((value) => {
  return value < 10;
});

console.log(filterNumb);
