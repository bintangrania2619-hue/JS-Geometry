const prompt = require('prompt-sync')();

let luasalas = Number(prompt('Masukkan luas alas : '));
let t = Number(prompt('Masukkan Tinggi : '));
let luasselubung = Number(prompt('Masukkan luas selubung : '));

let volume = (1 / 3) * luasalas * t;

let luas = luasalas + luasselubung;

console.log('Volume Limas = ' + volume.toFixed(3));
console.log('Luas permukaan limas = ' + luas);