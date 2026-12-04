/*

점의 개수가 1부터 100,000 사이의 값을 가진다.

주어진 점들 중에서 x, y좌표 각각 가장 작은 것과 가장 큰 것을 구한 뒤 
그 차이를 구해 가로와 세로의 길이를 구하고 
그 둘을 곱해 넓이를 구한다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const N = input.shift();
const arrX = input.filter((_, idx) => idx % 2 === 0);
const arrY = input.filter((_, idx) => idx % 2 !== 0);

let minX = Infinity, maxX = -Infinity;
let minY = Infinity, maxY = -Infinity;

for (let i = 0; i < N; i++) {
    if (arrX[i] < minX) minX = arrX[i];
    if (arrX[i] > maxX) maxX = arrX[i];

    if (arrY[i] < minY) minY = arrY[i];
    if (arrY[i] > maxY) maxY = arrY[i]
}

console.log((maxX - minX) * (maxY - minY));