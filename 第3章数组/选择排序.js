// selection sort
// 把序列分为两个部分：已排和未排。从未排序序列中找到最小值与未排序序列第一个进行交换
let arr1=[9,3,5,2,7];
console.log("排序前:",arr1);
for (let i  = 0; i  < arr1.length-1; i ++) {
    // 定义最小值的位置pos
    let pos=i;
    // 查找最小值位置
    for (let j = 0; j < arr1.length-1; j++) {
        if (arr1[j]<arr1[pos]) {
            pos=j; 
        }
    }
    // 判断pos与i是否相等
    if (i!==pos) {
        let temp=arr1[i];
        arr1[i]=arr1[pos];
        arr1[pos]=temp;
    }
}
console.log("排序后：",arr1);