const prompt = require("prompt-sync")();

let d1 = Number(prompt("Masukkan Diagonal 1: "));
let d2 = Number(prompt("Masukkan Diagonal 2: "));
let sisi = Number(prompt("Masukkan Sisi: "));

let luas = (d1 * d2) / 2;
let keliling = 4 * sisi;

console.log("Luas = " + luas);
console.log("Keliling = " + keliling);