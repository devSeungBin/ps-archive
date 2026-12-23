/*

01의 풀이에서 개선한 점은 2가지이다.

1. 작은 숫자부터 넣어서, 처음 찾은 생성자에서 탐색을 끝낸다.
01의 풀이는 큰 숫자부터 넣었기 때문에 생성자가 큰 값부터 찾아졌다.
그래서 가장 작은 생성자를 알려면 모든 생성자를 다 찾은 뒤 배열의 마지막 값을 봐야했다.
숫자를 0부터 넣으면 생성자가 작은 값부터 찾아지므로
처음 찾은 값이 가장 작은 생성자이고, 그 즉시 탐색을 끝낼 수 있다.

2. 아래 자리로 만들 수 없는 경우는 더 내려가지 않고 미리 버린다.
01의 풀이는 마지막 자리까지 내려간 뒤 나머지가 18보다 크거나 홀수인 경우에 실패인 것을 알았다.
따라서 임의의 자리에서 숫자를 정하고 남은 나머지가,
그 아래 자리를 모두 9로 채워 만들 수 있는 최댓값보다 크면
아래 자리를 어떻게 정해도 나머지를 0으로 만들 수 없으므로 바로 버릴 수 있다.

가장 큰 자리부터 숫자 d를 0부터 9까지 넣어 보며 나머지에서 d * (10^p + 1)을 뺀다.
- d * (10^p + 1)이 나머지보다 크면, 더 큰 d도 안 되므로 그 자리의 반복을 끝낸다.
- 뺀 나머지가 maxRest[p-1]보다 크면 만들 수 없으므로 그 d는 건너뛴다.
- 모든 자리를 정한 뒤 rest가 0이면 생성자이고, 이 값을 반환해서 탐색을 끝낸다.

예) N = 203, L = 3
자리 2: d = 0 -> 203 - 0 = 203    (203 > 117 이므로 건너뜀)
자리 2: d = 1 -> 203 - 101 = 102  (102 <= 117 이므로 계속)

자리 1: d = 0 -> 102 - 0 = 102    (102 > 18 이므로 건너뜀)
자리 1: d = 1 -> 102 - 11 = 91    (91 > 18 이므로 건너뜀)
...
자리 1: d = 7 -> 102 - 77 = 25    (25 > 18 이므로 건너뜀)
자리 1: d = 8 -> 102 - 88 = 14    (14 <= 18 이므로 계속)

자리 0: d = 7 -> 14 - 14 = 0      (rest가 0 이므로 생성자 완성)
생성자는 187

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

const N = Number(input);
const L = String(input).length;

const maxRest = [];
let acc = 0;
for (let p = 0; p < L; p++) {
    acc += 9 * (10 ** p + 1);
    maxRest[p] = acc;
}

function findMinGenerator(rest, pos, val) {
    if (pos < 0) return rest === 0 ? val : 0;

    const coef = 10 ** pos + 1;
    for (let d = 0; d <= 9 && coef * d <= rest; d++) {
        const next = rest - coef * d;
        if (pos > 0 && next > maxRest[pos - 1]) continue;

        const found = findMinGenerator(next, pos - 1, val * 10 + d);
        if (found > 0) return found;
    }

    return 0;
}

console.log(findMinGenerator(N, L - 1, 0));
