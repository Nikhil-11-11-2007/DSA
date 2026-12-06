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

// class Solution {
//     towerOfHanoi(n, src, des, hel) {
//         // code here
//         if (n === 1) {
//             console.log(`move ${n}th plate from ${src} to ${des}`)
//             return 1
//         }
//         let count1 = console.log(this.towerOfHanoi(n - 1, src, hel, des));
//         console.log(`move ${n}th plate from ${src} to ${des} .`)
//         let count2 = console.log(this.towerOfHanoi(n - 1, hel, des, src));
//         return count1 + count2 + 1
//     }
// }

// let sol = new Solution()
// console.log(sol.towerOfHanoi(3, "src", "des", "hel"))

// que 3 leetcode -> 1823 (medium)

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
*/

// var solve = function(arr,k,i){
//     if(arr.length === 1) return arr[0]
//     let remove = (i+k)%arr.length
//     arr.splice(remove,1)
//     return solve(arr,k,remove)
// }
// var findTheWinner = function(n, k) {
//     let arr = []
//     for(let i = 1; i<=n; i++) arr.push(i)
//     k = k-1
//     return solve(arr,k,0)

//     // josephus approch TC = O(n)
//     // let winner = 0;
//     // for (let i = 2; i <= n; i++) {
//     //     winner = (winner + k) % i;
//     // }
//     // return winner + 1;
// }; // TC = O(n^2), SC = O(n)

// console.log(findTheWinner(5,2))

// que 4 leetcode -> 78 / gfg

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
// var solve = function (ans, curr, i, nums) {
//     if (i === nums.length) return ans.push([...curr])

//     // pick
//     curr.push(nums[i])
//     solve(ans, curr, i + 1, nums)
//     curr.pop()

//     // notPick

//     solve(ans, curr, i + 1, nums)
// }
// var subsets = function (nums) {
//     let ans = []
//     solve(ans, [], 0, nums)
//     return ans
// }; // TC = O(n*2^n), SC = O(n*2^n)

// console.log(subsets([1, 2, 3]))

// que 5 gfg power Set

/**
 * @param {string} s
 * @returns {string[]}
 */
// class Solution {
//     solve(ans, curr, i, str) {
//         if (i === str.length) return ans.push(curr)
        
//         this.solve(ans, curr+str[i], i + 1, str)

//         this.solve(ans, curr, i + 1, str)
//     }
//     powerSet(s) {
//         // code here
//         let ans = []
//         this.solve(ans, "", 0, s)
//         return ans
//     }
// }

// let sol = new Solution()
// console.log(sol.powerSet("abc"))