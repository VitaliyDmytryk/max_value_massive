function findMax(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error("Масив не повинен бути порожнім");
    }

    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

const numbers = [12, -5, 7, 100, 34];
const maxValue = findMax(numbers);

console.log("Масив:", numbers);
console.log("Найбільший елемент масиву:", maxValue);
