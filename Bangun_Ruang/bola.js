const prompt = require('prompt-sync')();

let r = Number(prompt('Masukkan Jari-Jari : '));

let phi = 3.14;

let volume = (4 / 3) * phi * (r*r*r);
let luas = 4 * phi * (r * r);

console.log('Volume Bola = ' + volume.toFixed());
console.log('Luas permukaan Bola = ' + luas.toFixed());