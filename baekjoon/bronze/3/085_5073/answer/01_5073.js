/*

세 변의 길이를 오름차순으로 정렬 후 아래 조건들을 순서대로 검사한다.

먼저 가장 큰 변의 길이가 나머지 두 변의 길이의 합보다 작은지 확인한다. 작지 않으면 Invalid.

작으면 세 변의 길이가 같은지 확인한다. 같으면 Equilateral.
이때 비교는 a와 c가 같은지만 확인한다. 
(a <= b <= c 이고 a = c이면 a <= b <= a, 즉 a = b가 되어 정삼각형이 성립)

같지 않으면 두 변의 길이가 같은지 확인한다. 같으면 Isosceles. 
이때 비교는 a와 b 또는 b와 c가 같은지만 확인한다.
(이유는 위와 같음)

같지 않으면 Scalene.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const output = [];
for (let i = 0; input[i] !== 0; i += 3) {
    const [shortest, middle, longest] = input.slice(i, i + 3).sort((a, b) => a - b);

    if (shortest + middle > longest) {
        if (shortest === longest) output.push("Equilateral");
        else if (shortest === middle || middle === longest) output.push("Isosceles");
        else output.push("Scalene");
    } else {
        output.push("Invalid");
    }
}

console.log(output.join('\n'));