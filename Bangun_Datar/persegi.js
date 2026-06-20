const prompt = require("prompt-sync")();

let sisi = Number(prompt("Masukkan Sisi: "));

let luas = sisi * sisi;
let keliling = 4 * sisi;

console.log("Luas persegi = " + luas);
console.log("Keliling persegi = " + keliling);