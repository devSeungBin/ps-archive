/*

01의 개선안

x와 y좌표를 담는 배열을 따로 만들지 않고
각 좌표의 가장 작은 값과 가장 큰 값을 구할 때
원본 배열에서 바로 읽어서 쓰면

Math의 메서드를 스프레드를 쓰지 않아도 되므로 인자 개수 한계를 걱정하지 않아도댐
(Math.max(...arrX) -> Math.max(maxX, x))

또 배열 복사도 안해도댐

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const N = input[0];

let minX = Infinity, maxX = -Infinity;
let minY = Infinity, maxY = -Infinity;

for (let i = 0; i < N; i++) {
    const x = input[1 + 2 * i];
    const y = input[2 + 2 * i];

    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
}

console.log((maxX - minX) * (maxY - minY));