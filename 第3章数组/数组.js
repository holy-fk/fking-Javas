// 定义数组,数组的下标从0开始
let arr1 = [];
// 数组赋值
arr1[0]= 3;
arr1[1]="hello world";
arr1[2]= true;
console.log(arr1,arr1[2]);

// 数组的遍历，访问数组的每个元素，必须要使用循环
// (1)in,index为数组的下标
for (index in arr1) {
    console.log(arr1[index]);
}
// (2)of,el表示数组中元素的值
for (el of arr1){
    console.log(el);
}
// (3)下标方式
for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
}
// 元素的删除，可以删除元素的值，不改变数组的长度
delete arr1[2];
console.log(arr1);
// Array来定义数组
// 如果Array参数超过一个，表示是数组的元素值，如果只有一个参数，表示数组的长度
let arr2 = Array(1,3,4,5,7);
console.log(arr2);
let arr3 = Array(10);
console.log(arr3);
