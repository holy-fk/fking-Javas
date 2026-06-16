function bubbleSort(arr) {
    const n = arr.length;
    // simple bubble sort
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let current = arr[i];
        let j;
        for (j = i - 1; j >= 0; j--) {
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
