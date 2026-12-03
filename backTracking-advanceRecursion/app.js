// que 1 sort the List/array/stack (interview)

// function placeAtRight(arr, a) {
//     if (arr.length === 0 || arr[arr.length - 1] <= a) return arr.push(a)
//     let x = arr.pop()
//     placeAtRight(arr, a)
//     arr.push(x)

// }

// function sort(arr) {
//     if (arr.length === 0) return
//     let a = arr.pop()
//     sort(arr)
//     placeAtRight(arr, a)
//     return arr
// } // TC = O(n^2), SC = O(n)

// console.log(sort([10, 2, 15, 6, 9]))

// que 2 Tower of hanoi / tower of brahma gfg

/**
 * @param {number} n
 * @param {number} from
 * @param {number} to
 * @param {number} aux
 * @returns {number}
 */

class Solution {
    towerOfHanoi(n, src, des, hel) {
        // code here
        if (n === 1) {
            console.log(`move ${n}th plate from ${src} to ${des}`)
            return 1
        }
        let count1 = console.log(this.towerOfHanoi(n - 1, src, hel, des));
        console.log(`move ${n}th plate from ${src} to ${des} .`)
        let count2 = console.log(this.towerOfHanoi(n - 1, hel, des, src));
        return count1 + count2 + 1
    }
}

let sol = new Solution()
console.log(sol.towerOfHanoi(3, "src", "des", "hel"))