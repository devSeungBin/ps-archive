/*

1 ≤ w, h ≤ 1,000
1 ≤ x ≤ w-1
1 ≤ y ≤ h-1
x, y, w, h는 정수

위 조건을 적용시키면, 한수가 있는 좌표 (x, y)는 항상 직사각형 내에 존재하는 점이다.

가장 최소한의 거리로 직사각형의 경계선으로 이동하기 위해서는 좌표와 경계선 사이를 직선으로 이동하면 된다.

(x, y)를 기준으로 이동할 수 있는 직선 거리의 종류는 총 4가지가 존재한다.
1. (x, y) -> (0, y) >> x
2. (x, y) -> (w, y) >> w-h
3. (x, y) -> (x, 0) >> y
4. (x, y) -> (x, h) >> h-y

따라서 w-x와 x, h-y와 y의 크기를 모두 비교해 거리가 더 적은 곳으로 이동하면 된다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(' ');

const [x, y, w, h] = input.map(Number);

const dx = w-x < x ? w-x : x;
const dy = h-y < y ? h-y : y;

console.log(dx < dy ? dx : dy);