/**
 * Exercise 1: Convert Days to Years, Months, and Days
Deskripsi Soal
Write a code to convert days to years, months and days (Notes: 1 year = 365 days, 1 month = 30 days).
Contoh Kasus Uji (Examples)
●	Example 1: 400 days → 1 year, 1 month, 5 days
●	Example 2: 366 days → 1 year, 0 month, 1 day
 * 
 */

let getCountDate = 400;

const conYears = Math.floor(getCountDate / 365);
const conMonth = Math.floor((getCountDate % 365) / 30);
const conDate = Math.floor((getCountDate % 365) % 30);

console.log(
  `${getCountDate} days → ${conYears} years, ${conMonth} month, ${conDate} days`,
);
console.log("Nilai harus bernilai angka");

/**
 * Exercise 2: Difference Between Two Dates in Days
Deskripsi Soal
Write a code to get difference between dates in days.
Contoh Kasus Uji (Example)
●	Input: date1 = 2022-01-20, date2 = 2022-01-22
●	Output: 2
 * 
 */

let date01 = new Date("2022-01-20");
let date02 = new Date("2022-01-22");

const getTotal01 =
  Date.UTC(date01.getFullYear(), date01.getMonth(), date01.getDate()) /
  (1000 * 60 * 60 * 24);

const getTotal02 =
  Date.UTC(date02.getFullYear(), date02.getMonth(), date02.getDate()) /
  (1000 * 60 * 60 * 24);

const getCount = Math.round(getTotal02 - getTotal01);

if (getCount <= -1) {
  console.log(
    "Date pembanding tidak boleh lebih kecil dari date yang di bandingkan ",
  );
} else if (Number.isNaN(getCount)) {
  console.log("Format tanggal yang anda masukan salah");
} else {
  console.log(`selisih jumlah hari ${getCount} hari `);
}

/**
 * Exercise 3: Conditional Statement & Looping
Deskripsi Soal
Write a code to calculate the Total Energy Points collected from day 1 to day N (Note: the value of N can be changed dynamically to test different scenarios). On each day i (from 1 to N), the points earned follow these rules:
●	If day i is a multiple of 4 (Rest Day), no points are added (0 points), and the loop skips to the next day.
●	If day i is an even number (and not a multiple of 4), add 10 points.
●	If day i is an odd number, add 5 points.
●	At the end of the loop, print the total accumulated points. If the total points reach 30 or more, also print "Target Achieved!", otherwise print "Keep Going!".
Contoh Kasus Uji (Examples)
●	Example 1 (N = 5):
○	Day 1 (Odd): +5
○	Day 2 (Even): +10
○	Day 3 (Odd): +5
○	Day 4 (Multiple of 4 - Rest Day): +0
○	Day 5 (Odd): +5
○	Output:
■	Total Points: 25
■	Status: Keep Going!
●	Example 2 (N = 6):
○	Day 6 (Even): +10 (added to previous 25)
○	Output:
■	Total Points: 35
■	Status: Target Achieved!
 * 
 */

let countDays = 10;
let valBil = 0;

for (let i = 1; i <= countDays; i++) {
  console.log(i);
  if (i % 4 === 0) {
    valBil += 0;
    console.log(countDays);
  } else if (i % 2 === 0 && i % 4 !== 0) {
    valBil += 10;
    console.log(countDays);
  } else if (i % 2 !== 0) {
    valBil += 5;
    console.log(countDays);
  }
}
console.log(valBil);

if (valBil >= 30) {
  console.log(`Target Achieved!, your point: ${valBil}`);
} else {
  console.log(`Keep Going!, your point: ${valBil}`);
}
