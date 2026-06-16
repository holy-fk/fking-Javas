/**
 * selection sort
 */

function selectionSort(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        let pos = i; // minIndex
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[pos]) {
                pos = j;
            }
        }
        if (pos !== i) {
            [arr[i], arr[pos]] = [arr[pos], arr[i]];
        }
    }
    return arr;
}

// Example usage:
const array = [64, 25, 12, 22, 11];
console.log(selectionSort(array)); // Output: [11, 12, 22, 25, 64]
