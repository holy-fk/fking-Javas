/**
 * 菱形的数>=5, 是 奇数
 */

const N = 7;
const half = Math.floor(N / 2);
let line = '';
// for (let i = 0; i < N; i++) {
//   let line = '';
//   for (let j = 0; j < N; j++) {
//     if (Math.abs(i - half) + Math.abs(j - half) <= half) {
//       line += '#';
//     } else {
//       line += ' ';
//     }
//   }
//   console.log(line);
// }


// for (let i = 0; i < N; i++) {
//     if (i <= half) {
//         // nees to be empty inside
//             line = ' '.repeat(half - i) + '*'.repeat(2 * i + 1);
//     }
//     else {
//         line = ' '.repeat(i - half) + '*'.repeat(2 * (N - i) - 1);
//     }
//     console.log(line);
// }

// console.log('------------------');

// for (let i = 0; i < N; i++) {
//     if (i <= half) {
//         if (i === 0) {
//             line = ' '.repeat(half - i) + '*';
//         } else {
//             line = ' '.repeat(half - i) + '*' + ' '.repeat(2 * i - 1) + '*';
//         }
//     }
//     else {
//         if (i === N - 1) {
//             line = ' '.repeat(i - half) + '*';
//         } else {
//             line = ' '.repeat(i - half) + '*' + ' '.repeat(2 * (N - i) - 3) + '*';
//         }
//     }
//     console.log(line);
// }

// console.log('-----While Loop--------');

// // use while loop
// let i = 0;
// while (i < N) {
//     if (i <= half) {
//         line = ' '.repeat(half - i) + '*'.repeat(2 * i + 1);
//     }
//     else {
//         line = ' '.repeat(i - half) + '*'.repeat(2 * (N - i) - 1);
//     }
//     console.log(line);
//     i++;
// }

// console.log('-----While Loop--------');


// // use while loop for hollow diamond
// i = 0;
// while (i < N) {
//     if (i <= half) {
//         if (i === 0) {
//             line = ' '.repeat(half - i) + '*';
//         } else {
//             line = ' '.repeat(half - i) + '*' + ' '.repeat(2 * i - 1) + '*';
//         }
//     }
//     else {
//         if (i === N - 1) {
//             line = ' '.repeat(i - half) + '*';
//         } else {
//             line = ' '.repeat(i - half) + '*' + ' '.repeat(2 * (N - i) - 3) + '*';
//         }
//     }
//     console.log(line);
//     i++;
// }

// // use for loop instead of repeat function
// console.log('-----For Loop--------');
// for (let i = 0; i < N; i++) {
//     if (i <= half) {
//         line = '';
//         for (let j = 0; j < half - i; j++) {
//             line += ' ';
//         }
//         for (let j = 0; j < 2 * i + 1; j++) {
//             line += '*';
//         }
//     }
//     else {
//         line = '';
//         for (let j = 0; j < i - half; j++) {
//             line += ' ';
//         }
//         for (let j = 0; j < 2 * (N - i) - 1; j++) {
//             line += '*';
//         }
//     }
//     console.log(line);
// }

// // use for loop for hollow diamond
// console.log('-----For Loop--------');
// for (let i = 0; i < N; i++) {
//     if (i <= half) {
//         if (i === 0) {
//             line = '';
//             for (let j = 0; j < half - i; j++) {
//                 line += ' ';
//             }
//             line += '*';
//         } else {
//             line = '';
//             for (let j = 0; j < half - i; j++) {
//                 line += ' ';
//             }
//             line += '*';
//             for (let j = 0; j < 2 * i - 1; j++) {
//                 line += ' ';
//             }
//             line += '*';
//         }
//     }
//     else {
//         if (i === N - 1) {
//             line = '';
//             for (let j = 0; j < i - half; j++) {
//                 line += ' ';
//             }
//             line += '*';
//         } else {
//             line = '';
//             for (let j = 0; j < i - half; j++) {
//                 line += ' ';
//             }
//             line += '*';
//             for (let j = 0; j < 2 * (N - i) - 3; j++) {
//                 line += ' ';
//             }
//             line += '*';
//         }
//     }
//     console.log(line);
// }

console.log('--------While Loop--------');
// use while loop for hollow diamond without repeat function
i = 0;
while (i < N) {
    if (i <= half) {
        if (i === 0) {
            line = '';
            let j = 0;
            while (j < half - i) {
                line += ' ';
                j++;
            }
            line += '*';
        } else {
            line = '';
            let j = 0;
            while (j < half - i) {
                line += ' ';
                j++;
            }
            line += '*';
            j = 0;
            while (j < 2 * i - 1) {
                line += ' ';
                j++;
            }
            line += '*';
        }
    }
    else {
        if (i === N - 1) {
            line = '';
            let j = 0;
            while (j < i - half) {
                line += ' ';
                j++;
            }
            line += '*';
        } else {
            line = '';
            let j = 0;
            while (j < i - half) {
                line += ' ';
                j++;
            }
            line += '*';
            j = 0;
            while (j < 2 * (N - i) - 3) {
                line += ' ';
                j++;
            }
            line += '*';
        }
    }
    console.log(line);
    i++;
}

