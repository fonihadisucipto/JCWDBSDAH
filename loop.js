// LOOPING STATEMENT: code yang ditujukan untuk menjalankan program secara berulang

/**
 * FOR LOOP: pengulangan yang digunakan jika batas banyaknya looping sudah ditentukan
 * Rumus penulisannya:
 * for(startCount; limitCount; processCount){
 *  // taskcode
 *
 * }
 *
 * note:
 * - startCount: pendefinisian variable yang mempresentasikan nilai hitungan awal banyaknya looping
 * - limitCount: pengkodisian (comparation operator) yang menentukan batas banyak dilakukannya perulangan
 * - processCount: perhitungan increment atau decrement dari startCount hingga menjadi limitCount
 */

for (let start = 1; start <= 5; start++) {
  console.log(start);
  console.log(`cetak ke-${start}`);
}

/**
 * WHILE LOOP: perulangan yang batas loopingnya tidak pasti
 * Rumus penulisan:
 * while (condition){
 *  // taskcode
 * }
 *
 */

let count = 0;
while (count < 3) {
  console.log(`while loop ke-${count}`);
  count++;
}

while (true) {
  let random = Math.random() * 10;
  console.log(Math.floor(random));

  if (Math.floor(random) % 4 === 0) {
    break;
  }
}

/**
 * DO...WHILE: sama dengan while loop, tetapi do....while bisa dipastikan mengeksekusi taskcode minimal 1x. gunakan ketika tidak diketahui
 * do {
 *  // taskcode
 * }while(condition);
 *
 */

do {
  console.log("cetak");
  //
  break;
} while (true);
