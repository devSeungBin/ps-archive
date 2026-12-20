/*

N개의 카드 중에서 3고르고 순서있게 고르고, 
같은 숫자의 조합은 모두 중복으로 간주했을 때
나오는 경우의 수는 (N * (N-1) * (N-2)) / (3 * 2 * 1).
(N은 3부터 100까지이므로 N^3은 1.0*10^6로 그렇게 크지 않다.)

경우의 수로 나올 수 있는 조합의 합을 하나씩 구한다.
합이 M을 넘을 경우에는 다음 조합의 합으로 넘어간다.
M과의 차를 비교하며, 더 적은 차를 가진 합을 저장해놓는다.
만약 차가 0이라면 합이 M인 조합면 찾은 것이므로 바로 종료한다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const [N, M, ...cards] = input;
let minDiff = Infinity;

function blackJack() {
    let totalSum;

    for (let i = 0; i < N-2; i++) {
        for (let j = i+1; j < N-1; j++) {
            for (let k = j+1; k < N; k++) {
                const sum = cards[i] + cards[j] + cards[k];
                if (sum > M) continue;

                const diff = M - sum;
                if (diff < minDiff) {
                    minDiff = diff;
                    totalSum = sum;
                }

                if (minDiff === 0) return totalSum;
            }
        }
    }

    return totalSum;
}

console.log(blackJack());