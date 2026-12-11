/*

MenOfPassion(A[], n) {
    sum <- 0;
    for i <- 1 to n
        for j <- 1 to n
            sum <- sum + A[i] × A[j]; # 코드1
    return sum;
}

위 함수의 알고리즘은 반복문 내에 다른 반복문이 존재하는 구조를 가진다.
바깥쪽 반복문은 입력 n만큼 반복하고, 안쪽 반복문도 입력 n만큼 반복한다.
따라서 안쪽 반복문 내에 위치한 [# 코드1]은 n * n번 수행된다.
(바깥 반복문이 한 번 돌 때마다 안쪽 반복문이 n번 돌기 때문에 n + n이 아니라 n * n)

그래서 [# 코드1]의 수행 횟수를 다항식으로 표현하면 
f(n) = 1 * n * n = n^2이 되므로 시간복잡도는 O(n^2)이 된다.

따라서 수행 횟수는 n^2, 수행 횟수를 다항식으로 나타내었을 때 최고차항의 차수는 2가 된다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

const n = Number(input);

console.log(`${n*n}\n2`);