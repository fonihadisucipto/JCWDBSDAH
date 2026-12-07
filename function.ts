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
 * with params:
 * function namaFunction(param1, param2 ...){
 *  // taskcode
 * }
 */

function Penjumlahan() {
  let angkaA: number = 12;
  let angkaB: number = 15;

  const result: number = angkaA + angkaB;
  console.log(result);
}

Penjumlahan();

function Pengurangan(angkaA: number, angkaB: number) {
  const result: number = angkaA - angkaB;

  console.log(result);
}

Pengurangan(15, 13);
