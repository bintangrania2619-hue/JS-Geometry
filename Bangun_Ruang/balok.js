const prompt = require("prompt-sync")();

let p = Number(prompt("Masukkan Panjang: "));
let l = Number(prompt("Masukkan Lebar: "));
let t = Number(prompt("Masukkan Tinggi: "));

let volume = p * l * t;
let luas = 2 * ((p * l) + (p * t) + (l * t));

console.log("Volume balok = " + volume);
console.log("Luas balok = " + luas);