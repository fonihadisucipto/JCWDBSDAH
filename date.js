//DATE: Class data yang berhubungan dengan satuan waktu

const now = new Date();
console.log(now);
console.log(now.toLocaleString("id-ID"));

console.log(now.getFullYear());
console.log(now.getMonth()); // dimulai dari Index(0)
console.log(now.getDate());
console.log(now.getDay()); // dimulai dari Index(0)
console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getSeconds());
d;
console.log(now.getMilliseconds());
console.log(now.getTime());

//spesifik date

const dateA = new Date("2025-01-30");
console.log(dateA.toLocaleString("id-ID"));
