const prompt = require("prompt-sync")();

let d1 = Number(prompt("Masukkan Diagonal 1: "));
let d2 = Number(prompt("Masukkan Diagonal 2: "));
let s1 = Number(prompt("Masukkan sisi 1: "));
let s2 = Number(prompt("Masukkan sisi 2: "));

let luas = 0.5 * (d1 * d2);
let keliling = 2 * (s1 * s2);

console.log("Luas layang layang = " + luas);
console.log("Keliling layang layang = " + keliling);