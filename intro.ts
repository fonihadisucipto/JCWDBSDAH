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
