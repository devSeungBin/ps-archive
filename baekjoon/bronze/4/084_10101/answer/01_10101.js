/*

세 각의 합이 180이 아니면 Error.

180이라면
1. 세 각이 모두 같으면 정삼각형
2. 아니고, 두 각이라도 같으면 이등변 삼각형 (정삼각형인지 먼저 확인한 이후)
3. 모두 다르면 부등변 삼각형

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split('\n').map(Number);

const [a, b, c] = input;
const triangle = ["Error", "Scalene", "Isosceles", "Equilateral"];

let idx = 0;
if (a + b + c === 180) {
    if (a === b && b === c) idx = 3;
    else if (a === b || a === c || b === c) idx = 2;
    else idx = 1;
}

console.log(triangle[idx]);