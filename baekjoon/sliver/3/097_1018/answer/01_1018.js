/*

M×N 크기의 보드
(8 <= M, N <= 50)


체스판 가장 좌측 상단의 보드 색상을 x라고 기준을 잡고 나머지 색을 y라고 하면
보드 색상의 규칙은 다음과 같다.

1. 홀수행 홀수열
x

2. 홀수행 짝수열
y

3. 짝수행 짝수열
x

4. 짝수행 홀수열
y

위 규칙을 더 간단하게 정리하면
행과 열의 홀짝이 같으면 x, 다르면 y인 것을 알 수 있다.

규칙은 간단하지만 이제 주어진 체스판은 보드의 색상이 불규칙하게 칠해져있어
위 규칙을 만족하도록 보드를 최소한의 수로 재도색하는 8*8 크기 체스판을 찾아야한다.

체스판 가장 좌측 상단의 보드를 기준으로 체스판은 도색의 경우의 수가 2가지로 나뉜다.
(체스판 가장 좌측 상단의 보드의 색상이 검은색 또는 하얀색)

두 경우는 모든 칸에서 기대하는 색이 반대라서,
한 칸은 둘 중 정확히 한 경우에서만 재도색해야 한다.
따라서 8*8 영역에서 두 재도색 수의 합은 항상 64이고,
x가 B인 경우만 세면 W인 경우는 64에서 빼면 된다.

그래서 x가 B인 경우를 기준으로 색상을 재도색해야하면 1, 유지한다면 0을 표시하자.
그럼 자연스럽게 x가 W인 경우에는 0과 1이 반대가 된다.

마지막으로 가능한 모든 8*8 영역에서 재도색 수(1의 합)를 구해
B 기준과 W 기준(64 - B 기준) 중 가장 작은 값을 출력한다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const [rows, cols, ...chessBoard] = input;
const rowCount = Number(rows);
const colCount = Number(cols);

function countRepaints (startRow, startCol, repaintMap) {
    let total = 0;

    for (let row = startRow; row < startRow + 8; row++) {
        for (let col = startCol; col < startCol + 8; col++) {
            if (repaintMap[row][col] === 1) total++;
        }
    }

    return total;
}

function createRepaintMap (rowCount, colCount) {
    const map = Array.from({ length: rowCount }, () => Array(colCount).fill(0));

    for (let row = 0; row < rowCount; row++) {
        for (let col = 0; col < colCount; col++) {
            const expected = row % 2 === col % 2 ? 'B' : 'W';
            if (chessBoard[row][col] !== expected) map[row][col] = 1;
        }
    }

    return map;
}

const repaintMapB = createRepaintMap(rowCount, colCount);
let minRepaints = Infinity;

for (let startRow = 0; startRow < rowCount - 7; startRow++) {
    for (let startCol = 0; startCol < colCount - 7; startCol++) {
        const repaintsB = countRepaints(startRow, startCol, repaintMapB);
        const repaintsW = 64 - repaintsB;
        
        minRepaints = Math.min(minRepaints, repaintsB, repaintsW);
    }
}

console.log(minRepaints);