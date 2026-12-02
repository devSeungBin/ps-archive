/*

직사각형의 4개의 꼭짓점 중 왼쪽 아래의 좌표를 (x1, y1), 오른쪽 위의 좌표를 (x2, y2)라고 하면
왼쪽 위의 좌표는 (x1, y2), 오른쪽 아래의 좌표는 (x2, y1)이 되므로
따라서 x1, x2, y1, y2는 각각 2번씩 등장해야한다.

그러므로 x와 y에서 주어진 세 값 중, 한 번만 나오는 값들로 이루어진 좌표가 없는 좌표가 된다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const arrX = input.filter((_, idx) => idx % 2 === 0);
const arrY = input.filter((_, idx) => idx % 2 !== 0);

function findSingle(a, b, c) {
    if (a === b) return c;
    if (a === c) return b;
    return a;
}

const x = findSingle(...arrX);

const y = findSingle(...arrY);

console.log(x, y);