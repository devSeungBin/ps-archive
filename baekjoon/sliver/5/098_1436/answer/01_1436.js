/*

666부터 시작해서 1씩 더해가며
666이 포함된 수인지 확인하기

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

let N = Number(input);
let num = 666;

while (true) {
    for (let i = num; i >= 666; i = Math.floor(i / 10)) {
        if (i % 1000 === 666) {
            N--;
            break;
        }
    }

    if (N === 0) break;
    num++;
}

console.log(num);