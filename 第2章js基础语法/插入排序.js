/**
 * insert sort
 */

// insertion sort => divide the array into sorted and unsorted parts, and insert each element from the unsorted part into the correct position in the sorted part
/**
 * example: [5, 2, 9, 1, 5, 6]
 * pass i = 1, current = 2, compare with 5, 2 < 5, shift 5 to the right => [5, 5, 9, 1, 5, 6], insert 2 at index 0 => [2, 5, 9, 1, 5, 6]
 * pass i = 2, current = 9, compare with 5, 9 > 5, insert 9 at index 2 => [2, 5, 9, 1, 5, 6]
 * pass i = 3, current = 1, compare with 9, 1 < 9, shift 9 to the right => [2, 5, 9, 9, 5, 6], compare with 5, 1 < 5, shift 5 to the right => [2, 5, 5, 9, 5, 6], compare with 2, 1 < 2, shift 2 to the right => [2, 2, 5, 9, 5, 6], insert 1 at index 0 => [1, 2, 5, 9, 5, 6]
 * pass i = 4, current = 5, compare with 9, 5 < 9, shift 9 to the right => [1, 2, 5, 9, 9, 6], compare with 5, 5 == 5, insert 5 at index 3 => [1, 2, 5, 5, 9, 6]
 * pass i = 5, current = 6, compare with 9, 6 < 9, shift 9 to the right => [1, 2, 5, 5, 9, 9], compare with 5, 6 > 5, insert 6 at index 4 => [1, 2, 5, 5, 6, 9]
 * sorted array: [1, 2, 5, 5, 6, 9]
 * time complexity: O(n^2)
 * space complexity: O(1)
 */

function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let current = arr[i];
        for (let j = i - 1; j >= 0; j--) {
            if (arr[j] > current) {
                arr[j + 1] = arr[j]; // shift arr[j] to the right
            } else {
                break;
            }
        }
        arr[j + 1] = current; // insert current into its correct position
    }
    return arr;
}
