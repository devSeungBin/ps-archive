/*

미지수도 2개, 주어진 방정식도 2개이고
방정식을 만족하는 (x, y)가 유일하게 존재하는 입력이 주어진다.
(-999 <= x, y <= 999, x와 y는 정수)

x와 y를 -999부터 999까지 대입해가며
주어진 2개의 방정식을 모두 만족하는 x, y값을 찾는다.

-999 ~ 999까지의 정수는 1,999개이며
모든 x, y값을 시도하게 된다면 1,999 * 1,999으로 대략 4.0 * 10^6번 연산을 수행한다.
JS는 1초에 단순 연산을 약 10^8번 처리할 수 있으므로 시간제한 1초 내에 계산할 수 있다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(' ');

const [a, b, c, d, e, f] = input.map(Number);

function findSolution () {
    for (let x = -999; x <= 999; x++) {
        for (let y = -999; y <= 999; y++) {
            if (a*x + b*y === c && d*x + e*y === f)
                return [x, y];
        }
    }
}

console.log(...findSolution());