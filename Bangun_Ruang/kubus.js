const prompt = require("prompt-sync")();

let sisi = Number(prompt("Masukkan sisi: "));

let volume = sisi * sisi * sisi;
let luas = 6 * (sisi * sisi);

console.log("Volume kubus = " + volume);
console.log("Luas kubus = " + luas);