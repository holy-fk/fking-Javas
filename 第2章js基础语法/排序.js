/**
 * 1. 冒泡排序
 * 2. 选择排序
 * 3. 插入排序
 * 4. 快速排序
 * 5. 归并排序
 * 6. 堆排序
 * 7. 希尔排序
 * 8. 桶排序
 * 9. 基数排序
 * 10. 计数排序
 */

// 冒泡排序
// bubble sort => compare adjacent elements and swap if they are in the wrong order
/**
 * example: [5, 2, 9, 1, 5, 6]
 * pass i = 0, j = 0, compare 5 and 2, swap => [2, 5, 9, 1, 5, 6]
 * pass i = 0, j = 1, compare 5 and 9, no swap => [2, 5, 9, 1, 5, 6]
 * pass i = 0, j = 2, compare 9 and 1, swap => [2, 5, 1, 9, 5, 6]
 * pass i = 0, j = 3, compare 9 and 5, swap => [2, 5, 1, 5, 9, 6]
 * pass i = 0, j = 4, compare 9 and 6, swap => [2, 5, 1, 5, 6, 9]
 * pass i = 1, j = 0, compare 2 and 5, no swap => [2, 5, 1, 5, 6, 9]
 * pass i = 1, j = 1, compare 5 and 1, swap => [2, 1, 5, 5, 6, 9]
 * pass i = 1, j = 2, compare 5 and 5, no swap => [2, 1, 5, 5, 6, 9]
 * pass i = 1, j = 3, compare 5 and 6, no swap => [2, 1, 5, 5, 6, 9]
 * pass i = 2, j = 0, compare 2 and 1, swap => [1, 2, 5, 5, 6, 9]
 * pass i = 2, j = 1, compare 2 and 5, no swap => [1, 2, 5, 5, 6, 9]
 * pass i = 2, j = 2, compare 5 and 5, no swap => [1, 2, 5, 5, 6, 9]
 * pass i = 3, j = 0, compare 1 and 2, no swap => [1, 2, 5, 5, 6, 9]
 * pass i = 3, j = 1, compare 2 and 5, no swap => [1, 2, 5, 5, 6, 9]
 * pass i = 4, j = 0, compare 1 and 2, no swap => [1, 2, 5, 5, 6, 9]
 * j is meant to loop the index of the array, and i is meant to loop the number of passes, which is n - 1
 * sorted array: [1, 2, 5, 5, 6, 9]
 * time complexity: O(n^2)
 * space complexity: O(1)
 */

let arr = [5, 2, 9, 1, 5, 6];
console.log("Before sorting:", arr);
function bubbleSort(arr) {
    const n = arr.length;
    let isSorted = true; // flag to check if the array is already sorted
    for (let i = 0; i < n - 1; i++) {
    // from the beginning to the end
    // for (let j = 0; j < n - i - 1; j++) {
    //   if (arr[j] > arr[j + 1]) {
    //     // swap arr[j] and arr[j + 1]
    //     [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
    //   }
    // }

    // from the end to the beginning
    for (let j = n - 1; j > i; j--) {
      if (arr[j] < arr[j - 1]) {
        // swap arr[j] and arr[j - 1]
          [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
            isSorted = false; // if we had to swap, then the array is not sorted
      }
    }
    if (isSorted) {
      break; // if no swaps were made, the array is sorted
    }
  }
  return arr;
}

console.log("After sorting:", bubbleSort(arr));
