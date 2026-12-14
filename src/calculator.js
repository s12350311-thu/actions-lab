export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function multiply(a, b) {
    return a * b;
}

// 為了讓 CI 偵測到 bug，故意不在 divide 中處理 "除以 0" 的情況
 export function divide(a, b) {
    return a / b;
 }