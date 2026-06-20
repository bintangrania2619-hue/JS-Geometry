const prompt = require("prompt-sync")();

let p = Number(prompt("Masukkan Panjang: "));
let l = Number(prompt("Masukkan Lebar: "));

let luas = p * l;
let keliling = 2 * (p + l);

console.log("Luas = " + luas);
console.log("Keliling = " + keliling);