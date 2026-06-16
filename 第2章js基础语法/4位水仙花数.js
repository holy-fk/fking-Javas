// 3 位水仙花数，
// 100 -- 999, 153 = 1^3 + 5^3 + 3^3
for (let i = 100; i <= 999; i++){
    let g = i % 10;
    let s = Math.floor(i / 10) % 10;
    let b = Math.floor(i / 100) % 10;
    if (g ** 3 + s ** 3 + b ** 3 === i) {
        console.log(i);
    }
}

console.log('------------------');

// 4 位水仙花数，
//  1000 -- 9999, 1234 = 1^4 + 2^4 + 3^4 + 4^4

for (let i = 1000; i <= 9999; i++){
    let g = i % 10;
    let s = Math.floor(i / 10) % 10;
    let b = Math.floor(i / 100) % 10;
    let q = Math.floor(i / 1000) % 10;
    if (g ** 4 + s ** 4 + b ** 4 + q ** 4 === i) {
        console.log(i);
    }
}
console.log('------------------');

// 5 位水仙花数，
// 10000 -- 99999, 12345 = 1^5 + 2^5 + 3^5 + 4^5 + 5^5
for (let i = 10000; i <= 99999; i++){
    let g = i % 10;
    let s = Math.floor(i / 10) % 10;
    let b = Math.floor(i / 100) % 10;
    let q = Math.floor(i / 1000) % 10;
    let w = Math.floor(i / 10000) % 10;
    if (g ** 5 + s ** 5 + b ** 5 + q ** 5 + w ** 5 === i) {
        console.log(i);
    }
}
console.log('------------------');


// 6 位水仙花数，
// 100000 -- 999999, 123456 = 1^6 + 2^6 + 3^6 + 4^6 + 5^6 + 6^6
for (let i = 100000; i <= 999999; i++){
    let g = i % 10;
    let s = Math.floor(i / 10) % 10;
    let b = Math.floor(i / 100) % 10;
    let q = Math.floor(i / 1000) % 10;
    let w = Math.floor(i / 10000) % 10;
    let e = Math.floor(i / 100000) % 10;
    if (g ** 6 + s ** 6 + b ** 6 + q ** 6 + w ** 6 + e ** 6 === i) {
        console.log(i);
    }
}
