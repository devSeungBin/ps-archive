/*

01과 다른 풀이 방법

세 값 중 두 값이 같고 하나만 다를 때, 세 값을 모두 XOR하면 혼자인 값을 구할 수 있다.

같은 두 값을 XOR하면 모든 비트가 0이 되어 0이 된다. (a ^ a = 0)
0과 XOR한 값은 그대로다. (0 ^ b = b)
XOR은 순서를 바꿔도 결과가 같다.

따라서 혼자인 값이 어디에 있어도 같은 값을 지닌 짝이 지워지고 혼자인 값만 남는다.

이 문제는 직사각형의 세 점이 주어지므로 x, y 각각 정확히 두 값이 같다는 조건이 항상 성립한다..

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const [x1, y1, x2, y2, x3, y3] = input;

console.log(x1 ^ x2 ^ x3, y1 ^ y2 ^ y3);