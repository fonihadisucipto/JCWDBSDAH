// BOOLEAN: tipe data yang hanya memiliki dua pilihan nilai yaitu true dan false
let isACTIVE = true;
let isDELETE = false;

// Menghasilkan nilai boolean selain disebutkan langsung
// 1. Berdasarkan konversi tipe dta lain dengan fungsi Boolean
// TRUTHY: tipe data yang masuk kategori true setelah dikonversi
console.log(Boolean("ABC"));
console.log(Boolean("  "));
console.log(Boolean("1"));
console.log(Boolean("-1"));
console.log(Boolean("[1,2,3]"));
console.log(Boolean(true));

//FALSY: tipe data yang masuk katergori false
console.log(Boolean(""));
console.log(Boolean(0));
console.log(Boolean(undefined));
console.log(Boolean(null));

//2. Comparation Operator >, <, >=, <=, ==, ===, !=

let angkaA = 12;
let angkaB = 15;

console.log(angkaA < angkaB);
console.log(angkaA > angkaB);
console.log(angkaA <= angkaB);
console.log(angkaA == 12);
console.log(angkaA == "12");
console.log(angkaA === "12");
console.log(angkaA <= 12);

//3. logical Operator: AND &&, OR ||, NOT !
// AND (&&): akan menghasilkan nilai TRUE, jika semua nilai yang dibandingkan bernilai TRUE
console.log(Boolean("ABC") && Boolean(2));

/**
 * TRUE TRUE = TRUE
 * TRUE FALSE = FALSE
 * FALSE TRUE = FALSE
 * FALSE FALSE = FALSE
 */

// OR (||): akan menghasilkan nilai TRUE, jika salah satu nilai yang dibandikan bernilai TRUE
console.log(Boolean(1) || Boolean(" "));
console.log(Boolean(1) || console.log(""));
console.log(Boolean(0) || Boolean(""));

/**
 * TRUE TRUE = TRUE
 * TRUE FALSE = TRUE
 * FALSE TRUE = TRUE
 * FALSE FALSE = FALSE
 */

// NOT (!): membalikkan nilai boolean asal suatu data
console.log(!Boolean(5));
console.log(!Boolean(""));
