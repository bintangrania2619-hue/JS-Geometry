const prompt = require("prompt-sync")();

let alas = Number(prompt("Masukkan Alas: "));
let tinggi = Number(prompt("Masukkan Alas: "));

let a = Number(prompt("Masukkan Sisi 1: "));
let b = Number(prompt("Masukkan Sisi 2: "));
let c = Number(prompt("Masukkan Sisi 3: "));

let luas = 0.5 * (alas * tinggi);
let keliling = a + b + c;

console.log("Luas = " + luas);
console.log("Keliling = " + keliling);