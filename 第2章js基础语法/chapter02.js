var n1 = 3 / 5;
n1 = 0x16;
n1 = 0o17;
n1 = 0b01010101001;

console.log(n1);

// 2. boolean
var b1 = true;
b1 = false;

console.log(b1);

// 3. string
let s1 = '';
s1 = ' ';
s1 = "hello";

// 4. undefined
let d1;
console.log(d1);

// 5. null
let n2 = null;
console.log(n2);

// typeof, 可以判断对象的类型
console.log(typeof n1);
console.log(typeof b1);
console.log(typeof d1);
console.log(typeof n2);


/**
 * 类型转换
 * （1） 数值型 ----》 字符串
 * （2） 字符串转换为 -----》 数值型
 * （3） 布尔型 ---》 数值型
 * （4） 数值型 ----》 布尔型
 */

// 7.1 数值型 ---》 字符串
// （1）通过空串进行
n1 = n1 + '';
console.log(typeof n1);
// (2) 使用string函数
console.log(typeof String(12));

// 7.2 字符串 转换为 数值型
// （2）parseInt, parseFloat 函数
// （2） Number() 函数`

console.log(parseInt('abcv10')); // NaN
console.log(parseInt('10abcv10')) // 10
console.log(parseInt("3.14abcv10")); // 3
console.log(parseFloat("3.14abcv10")); // 3.14
console.log(parseInt("")); // NaN
console.log(parseInt(" ")); // NaN
console.log(NaN == NaN)

console.log(Number('abcv10')); // NaN
console.log(Number('10abcv10')) // Nan
console.log(Number("3.14abcv10")); // Nan
console.log(Number("3.14abcv10")); // Nan

// 7.3 boolean ===> number
// true --> 1, false --> 0


// 7.4 number ===> boolean
// 0, NaN, '' --> false
// 其他的数值 --> true

console.log(Boolean(0));


for (var i = 1000; i >= 1; i--) {
    if (i % 7 === 0) {
        console.log(i);
        break
    }
}
