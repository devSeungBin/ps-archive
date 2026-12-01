/*

Math.min()을 사용해 더 직관적으로 표현할 수도 있음

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(' ');

const [x, y, w, h] = input.map(Number);

console.log(Math.min(x, w-x, y, h-y));