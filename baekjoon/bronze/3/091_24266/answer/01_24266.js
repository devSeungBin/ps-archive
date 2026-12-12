/*

MenOfPassion(A[], n) {
    sum <- 0;
    for i <- 1 to n
        for j <- 1 to n
            for k <- 1 to n
                sum <- sum + A[i] × A[j] × A[k]; # 코드1
    return sum;
}

가장 바깥에 있는 반복문부터 안쪽으로 순서대로 1, 2, 3 반복문이라고 하자.

1, 2, 3 반복문의 반복 순서를 각각 구해보면
1 반복문은 총 n번
2 반복문은 1 반복문이 한 번 반복될 때 n번
3 반복문은 2 반복문이 한 번 반복될 때 n번
3 반복문 내에 위치한 [# 코드1]은 n * n * n = n^3번 수행된다.

그래서 [# 코드1]의 수행 횟수를 다항식으로 표현하면 
f(n) = 1 * n * n * n = n^3가 되므로 시간복잡도는 O(n^3)이 된다.

따라서 수행 횟수는 n^3, 최고차항의 차수는 3이 된다.

## 주의!! ##
이 문제는 n이 최대 500,000이라 n^3이 최대 1.25×10^17값을 가진다. 
JS의 Number는 0을 포함해 2^53, 즉 최대 9.0×10^15까지만 정확하게 표현하므로, 이보다 큰 값은 끝자리가 부정확해질 수 있다.
따라서 Number가 아닌, BigInt를 사용해 값을 표시해야한다.

또 Number와 BigInt끼리는 타입이 달라 산술 연산이 불가능하다. (TypeError)
만약 계산하고 싶으면 형변환이 필요하다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

const n  = BigInt(input);

console.log(`${n * n * n}\n3`);