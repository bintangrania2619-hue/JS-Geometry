const prompt = require('prompt-sync')();

let r = Number(prompt('Masukkan Jari-Jari : '));
let t = Number(prompt('Masukkan Tinggi : '));

let phi = 3.14;

let garislukis = Math.sqrt((r * r) + (t * t));

let volume = (1 / 3) * phi * (r * r) * t;
let luas = phi * r * (r + garislukis); 

console.log('Garis Pelukis = ' + garislukis.toFixed());
console.log('Volume Kerucut = ' + volume.toFixed(3));
console.log('Luas permukaan Kerucut = ' + luas.toFixed(3));