// que 1 sort the List/array/stack (interview)

function placeAtRight(arr, a) {
    if (arr.length === 0 || arr[arr.length - 1] <= a) return arr.push(a)
    let x = arr.pop()
    placeAtRight(arr, a)
    arr.push(x)

}

function sort(arr) {
    if (arr.length === 0) return
    let a = arr.pop()
    sort(arr)
    placeAtRight(arr, a)
    return arr
} // TC = O(n^2), SC = O(n)

console.log(sort([10, 2, 15, 6, 9]))