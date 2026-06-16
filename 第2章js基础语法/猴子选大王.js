/**
 * 猴子选大王
 */

// 如果猴子被踢出其值为0
const monkeys = [1, 1, 1, 1, 1];
const monkeyArr = [1, 1, 1, 1, 1];
let step = 0;
const KICK = 3;
let i = 0;
let monkeyNum = monkeys.length;
let N = monkeys.length;
while (monkeyNum > 1){
    // if (monkeys[i % N] === 0) {
    //     step++;
    // }

    // if (step % KICK === 0) {
    //     monkeys[i % N] = 0;
    //     monkeyNum--;
    // }
    // i++;
    // step++;
    // if (monkeyArr[i % N] !== 0) {
    //     if (step % KICK === 0) {
    //         monkeys[i % N] = 0;
    //         monkeyNum--;
    //     }
    // } else {
    //     step--;
    // }
    // i++;

    step++;
    let temp = monkeyArr.shift();
    if (step % KICK !== 0) {
        monkeyArr.push(temp);
    } else {
        monkeyNum--;
    }
}

console.log(monkeys);
