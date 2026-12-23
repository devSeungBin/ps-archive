/*

문제의 N의 범위가 N(1 ≤ N ≤ 1,000,000)이고
생성자는 분해합보다 작으므로

생성자를 1부터 N까지 올려가며
생성자에 각 자릿수의 숫자를 모두 더한 합이
주어진 분해합 N이 되는지 확인할 수 있다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

const N = Number(input);
let found = 0;

for (let i = 1; i < N; i++) {
    let sum = i;
    for (let j = i; j > 0; j = Math.floor(j / 10)) 
        sum += j % 10;

    if (sum === N) { 
        found = i; 
        break; 
    }
}

console.log(found);