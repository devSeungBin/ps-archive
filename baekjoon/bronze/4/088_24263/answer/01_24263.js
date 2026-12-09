/*

MenOfPassion(A[], n) {
    sum <- 0;
    for i <- 1 to n
        sum <- sum + A[i]; # 코드1
    return sum;
}

위 함수는 반복문이 총 n번 반복되는 구조를 가진다.
[# 코드1]의 부분은 반복문 내에 있으므로 총 n번 수행된다.

그래서 [# 코드1]의 수행 횟수를 다항식으로 표현하면 
f(n) = 1 * n^1 = n이 되므로 (수행 횟수가 n에 비례해서 늘어남)
시간복잡도는 O(n)이 된다.

따라서 수행 횟수는 n, 수행 횟수를 다항식으로 나타내었을 때 최고차항의 차수는 1이 된다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

const n = Number(input);

console.log(`${n}\n1`);