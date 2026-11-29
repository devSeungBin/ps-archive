/*

해당 수가 소수인지 판별하기 위한 스택인 배열 A를 만들고
주어진 정수 N을 A에 넣는다.

여기서부터는 반복 작업이다.

A의 길이가 0이 아니라면 아래 과정을 수행한다.

A에서 숫자 n 하나를 뺀 뒤, 2부터 루트 n까지 나누며 약수가 나오는지 체크한다.

만약 약수가 나오면 n이 소수가 아니기에 구한 약수와 몫을 A에 넣는다.
만약 약수가 나오지 않으면 n이 소수이기에 output에 추가한다.

위의 첫 번째 과정으로 돌아간다.

작은 약수부터 오름차순으로 출력해야하므로 가장 작은 약수부터 output으로 빼기 위해서 i를 마지막에 넣기

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

const N = Number(input);
const A = [N];
const output = [];

while (A.length !== 0) {
    const n = A.pop();
    if (n === 1) continue;

    let isPrime = true;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            isPrime = false;
            A.push(n/i, i);
            break;
        }
    }

    if (isPrime) output.push(n);
}

console.log(output.join('\n'));