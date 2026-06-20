const prompt = require('prompt-sync')();

let r = Number(prompt('Masukkan Jari-Jari : '));
let t = Number(prompt('Masukkan Tinggi : '));

let phi = 3.14;

let volume = phi * (r * 2) * t;
let luas = 2 * phi * r * (r + t);

console.log('volume Tabung = ' + volume);
console.log('Luas permukaan Tabung = ' + luas);