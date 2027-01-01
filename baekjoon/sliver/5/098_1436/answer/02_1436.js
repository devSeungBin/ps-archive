/*

수를 "앞부분", "뒤 3자리"로 나누고, 앞부분이 같은 1000개를 한 묶음으로 본다.
앞부분 0, 1, 2, ... 순서로 묶음마다 종말의 수가 몇 개인지 알아본다.

앞부분에 666이 포함된 경우
- 이미 666이 존재함
- 나머지 3자리에는 0~9까지 모든 수가 들어가도 됨
=> 1000개

앞부분이 66으로 끝나는 경우
- 뒤 3자리의 맨 앞이 6이어야 666이 이어짐 (6__)
- 나머지 2자리에는 0~9까지 모든 수가 들어가도 됨
=> 100개

앞부분이 6으로 끝나는 경우
- 뒤 3자리의 앞 두 개가 66이어야 666이 이어짐 (66_)
- 나머지 1자리에는 0~9까지 모든 수가 들어가도 됨
=> 10개

그 외의 경우
- 앞부분이 6으로 끝나지 않으므로 이어지는 6이 없음
- 뒤 3자리를 모두 666을 만드는 데 사용 (666)
=> 1개

N에서 묶음의 개수를 빼며 넘어가다가, 개수가 N 이상인 묶음에서 멈춘다.
그 묶음의 시작부터 1씩 올리며 종말의 수를 N번째까지 센다.

*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();

let N = Number(input);
let num = 0;

function has666 (val) {
    for (let i = val; i >= 666; i = Math.floor(i / 10)) {
        if (i % 1000 === 666) return true;
    }
    
    return false;
}

function getBlockType (front) {
    if (has666(front)) return 3;
    if (front % 100 === 66) return 2;
    if (front % 10 === 6) return 1;

    return 0;
}

while (true) {
    const count = 10 ** getBlockType(Math.floor(num / 1000));
    if (count >= N) break;
    N -= count;
    num += 1000;
}

while (true) {
    if (has666(num)) N--;
    if (N === 0) break;
    num++;
}

console.log(num);