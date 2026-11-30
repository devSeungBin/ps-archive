/*

직사각형의 가로, 세로의 길이가 A, B로 주어졌을 때,
두 길이를 곱하여 넓이를 구한다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split('\n');

const [A, B] = input.map(Number);

console.log(A * B);