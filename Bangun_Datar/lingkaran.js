const prompt = require("prompt-sync")();

let r = parseInt(prompt("Masukkan Jari-Jari: "));

let luas = 2 * (r * 2);
let keliling = 2 * Math.PI * r;

console.log("Luas lingkaran = " + luas);
console.log("Keliling lingkaran = " + keliling.toFixed(3));