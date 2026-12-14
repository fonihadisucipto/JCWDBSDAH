// ARRAY: tipe data non-primitive yang mampu menampung kumpulan data
/**
 * Rumus penulisan deklarasi variable array;
 * const namaVariable = [data1, data2, data3];
 * teorinya mirip membuat function
 * note:
 * - idealnya, data yang disimpan semua bertipe sama
 * - Data didefinisikan dengan tanda siku "[]" atau object new Array()
 * - tiap data memiliki alamat akses yaitu berupa index. Dimulai dari 0 dan bertipe number
 */

const buah = ["Melon", "Apel", "Nanas"];
const produkBuahA = ["Melon", 20, 15000];

// cara akses data array: namaVariable[selectedIndex]
console.log(buah[1]);
console.log(produkBuahA[2]);

//Fungsi bawaan array
//length: menghitung total data yang disimpan kedalam array
console.log(buah.length);

//push: untuk menambahkan data dari belakang pada array --> namaVariable.push(dataBaru)
buah.push("mangga");
console.log(buah);
buah.push("Pir");
console.log(buah);

//pop: untuk menghapus satu buah data dari belakang Array --> namaVariable.pop()
buah.pop();
console.log(buah);

//unshift: untuk menambah data dari depan --> namaVariable.unshift()
buah.unshift("Buah Naga");
console.log(buah);

//shift: untuk menghapus satu data dari depan --> namaVariable.shift()
buah.shift();
console.log(buah);

//splice: digunakan untuk menghapus data tertentu, mengganti dan menyisipkan data baru dimanapun
// 1. Menghapus index yang diinginkan --> namaVarible.splice(selectedIndex, deleteCount
buah.splice(2, 1);
console.log(buah);
// 2. mengganti data --> namaVariable.splice(selectedIndex, deleteCount, newData)
buah.splice(1, 1, "nangka");
console.log(buah);
// 3. Menyisipkan data --> namaVariable.splice(selectedIndex, deleteCount, newData1, newData2...)
buah.splice(0, 0, "Salak", "Kelapa");
console.log(buah);

//Array berkaitan dengan for-loop
//Case: Kita perlu mengolah data array dengan metode yang sama secara berulang
//Contoh, membuat penomoran data produk
/**
 * OUTPUT:
 * 1. Salak
 * 2. Kelapa
 * 3. Melon
 * 4. Nangka
 * 5. Mangga
 */

for (let index = 0; index < buah.length; index++) {
  console.log(`${index + 1}.` + buah[index]);
}

const age = [10, 18, 20, 5, 45, 3];
let verified = "";

for (let index = 0; index < age.length; index++) {
  //console.log(age[index]);
  if (age[index] < 17) {
    //console.log(age[index] + " tahun = " + "bocah");
    verified =
      verified + `(${index + 1}).` + "Bocah = " + age[index] + " Tahun ";
  } else {
    verified =
      verified + `(${index + 1}).` + "Dewasa " + age[index] + " Tahun ";
  }
}
console.log(verified);

//Akses data array tingkat lanjutan
//Akses data array dengan didefinisikan sebagai variable disebut array destructure
//Ini terjadi ketika data array memiliki tipe berbeda-beda dalam satu kumpulan dan datanya tidak banyak
//tetapi konteks datanya berkaitan
/**
 * Rumus penulisannya
 * keywordVariable [namaVariable1, namaVariable2...] = dataArraySumbernya
 *
 *
 */
//const produkBuahB = ["Apple", 20, 14000];
//const produkBuahB: any[] = ["Apple", 20, 14000];
//const [namaBuahB, stockBuahB, hargaBuahB] = produkBuahB;
//console.log(produkBuahB[0]);
//console.log(namaBuahB);
