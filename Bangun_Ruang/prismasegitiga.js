const prompt = require("prompt-sync")();

let alas = Number(prompt('Masukkan alas segitiga: '));
let ts =  Number(prompt('Masukkan tinggi segitiga: '));
let tp = Number(prompt('Masukkan tinggi prisma: '));

let s1 = Number(prompt('Masukkan sisi 1 segitiga: '));
let s2 = Number(prompt('Masukkan sisi 2 segitiga: '));
let s3 = Number(prompt('Masukkan sisi 3 segitiga: '));

let luas = (alas * ts) / 2;

let volume = luas * tp;

let keliling = s1 + s2 + s3;  

let luas = (2 * luas) + (keliling * tp);

console.log('Volume prisma segitiga = ' + volume);
console.log('luas permukaan segitiga = ' + luas);
