const prompt = require("prompt-sync")();

let a = Number(prompt("Masukkan sisi sejajar atas: "));
let b = Number(prompt("Masukkan sisi sejajar bawah: "));
let tinggi = Number(prompt("Masukkan Tinggi: "));

let c = Number(prompt("Masukkan sisi miring 1: "));
let d = Number(prompt("Masukkan sisi miring 2: "));

let luas = 0.5 * (a + b) * tinggi;
let keliling = a + b + c + d;

console.log("Luas trapesium = " + luas);
console.log("Keliling trapesium = " + keliling);
