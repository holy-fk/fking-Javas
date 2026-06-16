// (1)冒泡排序
// (2)插入排序
// (3)选择排序
// (4)快速排序
// 通过两两比较，移动元素进行排序
let arr1 = [9,3,5,2,7];
console.log("排序前:",arr1);

// n-1次排序
// 趟
for (let i  = 0; i  < arr1.length - 1; i ++) {
    // 趟内比较，模拟气泡上浮过程，从最大的元素开始，最小元素上浮
    for (let j = arr1.length - 1; j > i; j--) {
        // 两两比较，如果下面的数比上面的数小，需要进行交换
        if (arr1[j] < arr1[j-1]) {
            let temp = arr1[j];
            arr1[j] = arr1[j-1];
            arr1[j-1]=temp;
        }
    }
}
console.log("排序后：",arr1);