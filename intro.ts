// TYPESCRIPT: JS versi upgrade, yang ditambahkan aturan terutama masalah penyebutan tipe data

// Data string
let nama: string = "Abdi";
let harga: number = 123;
harga = 456;

// data boolean
let isActive: boolean = true;

// data array
const cars: string[] = ["Toyota", "Daihatsu"];
const distance: number[] = [12.4, 13.6];

const ages: number[] = [10, 18, 20, 5, 45, 3];
let verify: string = "";

for (let index: number = 0; index < ages.length; index++) {
  if (ages[index] < 17) {
    //console.log(age[index] + " tahun = " + "bocah");
    verify = verify + `(${index + 1}).` + "Bocah = " + ages[index] + " Tahun ";
  } else {
    verify = verify + `(${index + 1}).` + "Dewasa " + ages[index] + " Tahun ";
  }
}

console.log(verify);

let getCountDates: number = 400;

const consYears: number = Math.floor(getCountDates / 365);
const consMonth: number = Math.floor((getCountDates % 365) / 30);
const consDate: number = Math.floor((getCountDates % 365) % 30);

console.log(
  `${getCountDates} days → ${consYears} years, ${consMonth} month, ${consDate} days`,
);

const produkBajuA: any[] = ["Kaos", 13, 45000];
const produkBajuB: (string | number)[] = ["Kaos", 13, 45000];
const produkBajuC: [string, number, number] = ["Kaos", 13, 45000];

// 12.750.000

//spread operator: operator yang biasa digunakan untuk tujuan menyalin data suatu array untuk digunakan ke array lain

//konsep muttable
const dataA = ["Andi", "Edo", "David"];
const dataB = dataA;
dataB.push("Daniels");
console.log(dataA);
console.log(dataB);

// konsep spreed operator (sifat immutable)

const dataC = [...dataA]; // menyalin
dataC.push("Tom");
console.log(dataC);
console.log(dataA);

//Looping array dengan for...of
for (let value of dataC) {
  if (value === "Edo") {
    console.log(value);
    continue; // melewatkan data yang sesuai dengan pengkondisian
    //break; menghentikan laju proses looping ketika pengkondisian terpenuhi
  }
  console.log(value);
}

// Array 2 dimensi
const dataD = [
  ["Kaos", 20, 45000],
  ["Topi", 20, 35000],
  ["Kaos Kaki", 10, 35000],
];

console.log(dataD[2][0]);
