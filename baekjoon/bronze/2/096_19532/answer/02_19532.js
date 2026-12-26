/*

연립방정식은 주어진 식 2개에서 임의의 같은 미지수를 하나 고른뒤
계수를 맞춘 뒤 식의 차를 이용해 고른 미지수가 포함된 항을 제거하여
다른 미지수 값을 먼저 구하고, 2개의 식 중 하나에 이를 대입해
나머지 미지수 값도 구하면 된다.

이때, 미지수의 계수가 0인 경우 차를 이용한 제거가 불가능하므로
0의 개수가 몇 개이고, 어느 방정식에 있느냐에 따라 처리를 다르게 해야한다.

0이 없는 경우
일반적인 연립방정식 풀이로 해결하면 된다.

0이 한 개인 경우
0이 포함된 방정식에서 바로 0이 아닌 계수를 가진 미지수 값을 바로 구할 수 있으므로
그 값을 다른 방정식에 대입해서 나머지 미지수 값도 구한다.

0이 두 개이고, 같은 방정식에 있는 경우
해당 경우에는 사실상 방정식 1개에 미지수 2개가 주어진 꼴이므로 미지수 값을 구할 수 없는 상황이다.
문제에서는 미지수 값이 반드시 존재하는 경우만 생각하므로 제외한다.

0이 두 개이고, 다른 방정식에 있는 경우
다른 미지수에 0이 붙은 경우 각 방정식에서 0이 아닌 다른 미지수 값을 바로 구할 수 있다.
그러나 같은 미지수에 0이 붙은 경우 0이 붙은 미지수는 값이 유일한 값이 정해질 수 없으므로 제외한다.

0이 세 개인 경우
같은 미지수에 0이 붙은 경우가 반드시 생기고
0이 붙은 미지수는 값이 유일한 값이 정해질 수 없으므로 제외한다.

0이 네 개인 경우
이건... 생략하겠다...

  ax + by = c
  dx + ey = f

  x항을 지우는 예시
  d(ax + by) = d(c)
  a(dx + ey) = a(f)

  adx + bdy =  cd
- adx - aey = -af
--------------------
  bdy - aey = cd - af

  y = (cd - af) / (bd - ae)
  ax - by = c 에 y 대입
  x = (c - by) / a

*/

function getPrimeFactors (num) {
    let remaining = Math.abs(num);
    const primeExponents = new Map();

    for (let divisor = 2; divisor * divisor <= remaining; divisor++) {
        while (remaining % divisor === 0) {
            primeExponents.set(divisor, (primeExponents.get(divisor) || 0) + 1);
            remaining /= divisor;
        }
    }

    if (remaining > 1) primeExponents.set(remaining, (primeExponents.get(remaining) || 0) + 1);

    return primeExponents;
}

function findLCM (exponentsA, exponentsB) {
    const maxExponents = new Map(exponentsA);

    for (const [prime, exponentB] of exponentsB) {
        const exponentA = maxExponents.get(prime) || 0;

        maxExponents.set(prime, Math.max(exponentA, exponentB));
    }

    let lcm = 1;
    for (const [prime, exponent] of maxExponents) {
        lcm = lcm * (Number(prime) ** exponent);
    }

    return lcm;
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(' ');

const [a, b, c, d, e, f] = input.map(Number);
let x, y;

if (a === 0 && e === 0) {
    x = f / d;
    y = c / b;

} else if (b === 0 && d === 0) {
    x = c / a;
    y = f / e;
    
} else if (a === 0) {
    y = c / b;
    x = (f - e * y) / d;

} else if (b === 0) {
    x = c / a;
    y = (f - d * x) / e;

} else if (d === 0) {
    y = f / e;
    x = (c - b * y) / a;

} else if (e === 0) {
    x = f / d;
    y = (c - a * x) / b;

} else {
    const xLCM = findLCM(getPrimeFactors(a), getPrimeFactors(d));
    const v1 = xLCM / a;
    const v2 = xLCM / d;

	y = (c * v1 - f * v2) / (b * v1 - e * v2);
    x = (c - b * y) / a;

}

console.log(x + 0, y + 0);
