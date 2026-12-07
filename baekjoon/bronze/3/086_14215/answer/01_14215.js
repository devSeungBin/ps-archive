/*

세 변중 가장 긴 변이 나머지 두 변 길이의 합보다 작은 경우,
삼각형이 만들어질 수 있기 때문에 다 더한 값이 최대 둘레가 나온다.

아닌 경우,
긴 변의 길이를 "나머지 두 변의 길이의 합 - 1"로 줄여 최대한 큰 둘레가 나올 수 있는 삼각형을 만든다.
(삼각형 조건은 긴 변이 나머지 두 변 길이의 합보다 작아야 하고 길이가 정수라서 합 - 1이 최댓값)

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(' ').map(Number);

let [shortest, middle, longest] = input.sort((a, b) => a - b);

if (shortest + middle <= longest) longest = shortest + middle - 1;

console.log(shortest + middle + longest);
