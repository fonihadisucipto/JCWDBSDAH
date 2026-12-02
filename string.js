//Fungsi bawaan pendukung untuk tipe data string

let greeting = "Hello, Purwadhika Student, Hello Guys";

//length: menghitung panjang karakter pada data string

console.log(greeting.length);

//toLowerCase(); merubah semua karakter menjadi huruf kecil
console.log(greeting.toLocaleLowerCase());

//toUpperCase(); merubah semua karakter menjadi huruf besar
console.log(greeting.toUpperCase());

//includes ("findChar"): memastikan karakter yang diinputkan ada pada data string yang dituju
console.log(greeting.includes("Purwadhika"));

//replace ("findChar","newChar"): menggantikan kata/karakter tertentu yang diinginkan. Hanya ketemu karakter pertama
console.log(greeting.replace("Hello", "Halo"));

//replace All("findChar","newChar"): menggantikan kata/karakter tertentu yang diinginkan. Semua kata yang di cari
console.log(greeting.replaceAll("Hello", "Halo"));

// chartAt(Index); mengambil karakter tertentu berdasarakan urutannya
console.log(greeting.charAt(5));

//slice (startIndex, endIndex): mengambil sebagian data string berdasarkan rentang yang di inginkan
console.log(greeting.slice(7, 17));
