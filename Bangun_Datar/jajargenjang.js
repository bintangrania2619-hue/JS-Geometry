const prompt = require("prompt-sync")();

let alas = Number(prompt("Masukkan Alas: "));
let tinggi = Number(prompt("Masukkan Tinggi: "));
let sisi = Number(prompt("Masukkan Sisi : "));

let luas = alas * tinggi;
let keliling = 2 * (alas + sisi);

console.log("Luas = " + luas);
console.log("Keliling = " + keliling);