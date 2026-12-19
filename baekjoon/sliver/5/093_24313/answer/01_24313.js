/*

O(g(n)) = {f(n) | 모든 n ≥ n0에 대하여 f(n) ≤ c × g(n)인 양의 상수 c와 n0가 존재한다}
여기서 O(n)의 정의를 만족하는지 보는 것이므로,

f(n) = a1n + a0, g(n) = n이고
정수 ai와 양의 상수 c와 n0가 주어졌으므로
모든 n ≥ n0에 대하여 a1n + a0 ≤ cn가 성립하는지 확인하면 된다.
(0 ≤ |ai| ≤ 100, 1 ≤ c ≤ 100, 1 ≤ n0 ≤ 100)

따라서 정의를 만족하려면 
(c - a1)n ≥ a0가 모든 n ≥ n0에서 성립해야 한다.

c > a1인 경우, n ≥ a0 / (c - a1)이 되므로 a0 / (c - a1) ≤ n0이면 된다.
c = a1인 경우, 0 ≥ a0이므로 a0 ≤ 0이면 된다.

c < a1인 경우, (c - a1)이 음수라서 n ≤ a0 / (c - a1)이 되어
n에 위쪽 한계가 생기므로 모든 n ≥ n0에서 성립할 수 없다.

O(n) 정의를 만족하면 1, 아니면 0을 출력한다

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const [a1, a0, c, n0] = input;

if (c > a1 && a0 / (c - a1) - n0 <= 0) console.log(1);
else if (c === a1 && a0 <= 0) console.log(1);
else console.log(0);