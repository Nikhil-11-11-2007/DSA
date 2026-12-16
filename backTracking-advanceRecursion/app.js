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

// // optmized TC = O(n), SC = O(n)
// if (n === 1) return 1;
// return ((josephus(n - 1, k) + k - 1) % n) + 1;
// }; // TC = O(n^2), SC = O(n)

// console.log(findTheWinner(5,2))

// que 4 leetcode -> 78 (medium) / gfg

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

// que 6 leetcode -> 37 (hard)

/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
// function isValid(mat, i, j, ch) {
//     for (let k = 0; k < 9; k++) {
//         if (mat[i][k] === ch) return false
//         if (mat[k][j] === ch) return false
//     }
//     let subMatI = Math.floor(i / 3) * 3, subMatJ = Math.floor(j / 3) * 3
//     for (let x = 0; x < 3; x++) {
//         for (let y = 0; y < 3; y++) {
//             if (mat[subMatI + x][subMatJ + y] == ch) return false
//         }
//     }
//     return true
// }
// function solve(mat, i, j) {
//     if (i === mat.length) return true
//     let nextI = 0, nextJ = 0
//     if (j === mat[0].length) {
//         nextJ = 0
//         nextI = i + 1
//     } else {
//         nextJ = j + 1
//         nextI = i
//     }
//     if (mat[i][j] !== ".") {
//         if (solve(mat, nextI, nextJ)) return true
//     } else {
//         for (let num = 1; num <= 9; num++) {
//             let ch = String(num)
//             if (isValid(mat, i, j, ch)) {
//                 mat[i][j] = ch
//                 if (solve(mat, nextI, nextJ)) return true
//                 mat[i][j] = "."
//             }
//         }
//     }
//     return false
// }
// var solveSudoku = function (board) {
//     solve(board, 0, 0)
//     return board
// };

// console.log(solveSudoku(
//     [["5", "3", ".", ".", "7", ".", ".", ".", "."],
//     ["6", ".", ".", "1", "9", "5", ".", ".", "."],
//     [".", "9", "8", ".", ".", ".", ".", "6", "."],
//     ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
//     ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
//     ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
//     [".", "6", ".", ".", ".", ".", "2", "8", "."],
//     [".", ".", ".", "4", "1", "9", ".", ".", "5"],
//     [".", ".", ".", ".", "8", ".", ".", "7", "9"]]
// ))

// optmized que 5 again

/**
 * Generate power set of a string in lexicographical order.
 * @param {string} s
 * @return {string[]}
 */
// function powerSet(s) {
//     // Write your code here
//     let ans = []
//     function backTrack(idx, str) {
//         ans.push(str)
//         for (let i = idx; i < s.length; i++) {
//             backTrack(i + 1, str + s[i])

//         }
//     }
//     backTrack(0, "")
//     return ans

// }  

// https://github.com/microsoft/ai-agents-for-beginners

// que 7 leetcode -> 51 (hard)

/**
 * @param {number} n
 * @return {string[][]}
 */
// var isValid = function (mat, row, col) {
//     let i = row, j = col
//     while (i >= 0) {
//         if (mat[i--][j] === "Q") return false
//     }
//     i = row, j = col
//     while (i >= 0 && j >= 0) {
//         if (mat[i--][j--] === "Q") return false
//     }
//     i = row, j = col
//     while (i >= 0 && j < mat.length) {
//         if (mat[i--][j++] === "Q") return false
//     }
//     return true
// }
// var solve = function (arr, ans, n, i) {
//     if (i === n) {
//         let curr = []
//         for (let row = 0; row < n; row++) {
//             let s = ""
//             for (let col = 0; col < n; col++) {
//                 if (arr[row][col] === "Q") s += "Q"
//                 else s += "."
//             }
//             curr.push(s)
//         }
//         return ans.push(curr)
//     }
//     for (let y = 0; y < n; y++) {
//         if (isValid(arr, i, y)) {
//             arr[i][y] = "Q"
//             solve(arr, ans, n, i + 1)
//             arr[i][y] = "."
//         }
//     }
// }
// var solveNQueens = function (n) {
//     let ans = []
//     let arr = Array.from(
//         { length: n },
//         () => Array(n).fill(".")
//     );
//     solve(arr, ans, n, 0)
//     return ans

// }; // TC = O(n^n+1), SC = O(n^2)

// console.log(solveNQueens(4))

// que 8 leetcode -> 52 (hard)

/**
 * @param {number} n
 * @return {number}
 */
// var isValid = function (mat, row, col) {
//     let i = row, j = col
//     while (i >= 0) {
//         if (mat[i--][j] === "Q") return false
//     }
//     i = row, j = col
//     while (i >= 0 && j >= 0) {
//         if (mat[i--][j--] === "Q") return false
//     }
//     i = row, j = col
//     while (i >= 0 && j < mat.length) {
//         if (mat[i--][j++] === "Q") return false
//     }
//     return true
// }
// var solve = function (arr, count, n, i) {
//     if (i === n) return count.val++;
//     for (let y = 0; y < n; y++) {
//         if (isValid(arr, i, y)) {
//             arr[i][y] = "Q"
//             solve(arr, count, n, i + 1)
//             arr[i][y] = "."
//         }
//     }
// }
// var totalNQueens = function (n) {
//     let arr = Array.from(
//         { length: n },
//         () => Array(n).fill(".")
//     );
//     let count = { val: 0 }
//     solve(arr, count, n, 0)
//     return count.val
// };

// que 9 leetcode -> 79 (medium)

/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
// var solve = function (board, word, i, j, t) {
//     if (t === word.length) return true
//     if (i === -1 || i === board.length || j === -1 || j === board[0].length || board[i][j] !== word[t]) return false
//     let temp = board[i][j]
//     board[i][j] = "."
//     let isFlag =
//         solve(board, word, i, j + 1, t + 1) ||
//         solve(board, word, i + 1, j, t + 1) ||
//         solve(board, word, i, j - 1, t + 1) ||
//         solve(board, word, i - 1, j, t + 1)
//     board[i][j] = temp
//     return isFlag

// };

// var exist = function (board, word) {
//     for (let i = 0; i < board.length; i++) {
//         for (let j = 0; j < board[0].length; j++) {
//             if (solve(board, word, i, j, 0)) return true
//         }
//     }

//     return false
// }; // TC O(m*n*3^L), SC = O(L), where L = words ki length

// const board = [
//     ["A", "B", "C", "E"],
//     ["S", "F", "C", "S"],
//     ["A", "D", "E", "E"]
// ];
// const word = "ABCCED";

// console.log(exist(board, word))

// que 10 leetcode -> 46 (medium)

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
// method 1 brootforce
// var solve = function (ans, curr, isVisited, i, nums) {
//     if (i === nums.length) return ans.push([...curr])
//     for (let j = 0; j < nums.length; j++) {
//         if(!isVisited[j]){
//             curr.push(nums[j])
//             isVisited[j] = true
//             solve(ans,curr,isVisited,i+1,nums)
//             curr.pop()
//             isVisited[j] = false
//         }
//     }
// }
// var permute = function (nums) {
//     let ans = []
//     solve(ans, [], [], 0, nums)
//     return ans
// }; // TC = O(n*n!), SC = O(n*n!)

// method 2

// var solve = function (ans, i, nums) {
//     if (i === nums.length - 1) return ans.push([...nums])
//     for (let j = i; j < nums.length; j++) {
//         [nums[i], nums[j]] = [nums[j], nums[i]];
//         solve(ans, i + 1, nums);
//         [nums[i], nums[j]] = [nums[j], nums[i]];
//     }
// }
// var permute = function (nums) {
//     let ans = []
//     solve(ans, 0, nums)
//     return ans
// }; // TC = O(n*n!), SC = O(n*n!)

// console.log(permute([1, 2, 3]))

// que 11 leetcode -> 90 (medium)

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
// method 1 brootforce
// var solve = function (ans, curr, i, nums) {
//     ans.push([...curr])
//     let set = new Set()
//     for (let j = i; j < nums.length; j++) {
//         if (set.has(nums[j])) continue
//         set.add(nums[j])
//         curr.push(nums[j])
//         solve(ans, curr, j + 1, nums)
//         curr.pop()
//     }

// }
// var subsetsWithDup = function (nums) {
//     nums.sort((a, b) => a - b)
//     let ans = []
//     solve(ans, [], 0, nums)
//     return ans
// }; // TC = O(n*2^n), SC = O(n*2^n)

// method 2 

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
//     while (i + 1 < nums.length && nums[i] === nums[i + 1]) i++
//     solve(ans, curr, i + 1, nums)
// }
// var subsetsWithDup = function (nums) {
//     nums.sort((a, b) => a - b)
//     let ans = []
//     solve(ans, [], 0, nums)
//     return ans
// };

// console.log(subsetsWithDup([1, 2, 2]))

// que 12 leetcode -> 17 (medium)

/**
 * @param {string} digits
 * @return {string[]}
 */
// var solve = function (ans, cur, i, digits, map) {
//     if (i === digits.length) return ans.push(cur)
//     let temp = map.get(digits[i])
//     for (let j = 0; j < temp.length; j++) {
//         solve(ans, cur + temp[j], i + 1, digits, map)
//     }
// }
// var letterCombinations = function (digits) {
//     let map = new Map()
//     map.set("2", "abc")
//     map.set("3", "def")
//     map.set("4", "ghi")
//     map.set("5", "jkl")
//     map.set("6", "mno")
//     map.set("7", "pqrs")
//     map.set("8", "tuv")
//     map.set("9", "wxyz")
//     let ans = []
//     solve(ans, "", 0, digits, map)
//     return ans
// }; // TC = O(n*4^n), SC = O(n*4^n)

// console.log(letterCombinations("33"))

// que 13 leetcode -> 39 (medium)

/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
// method 1
// var solve = function (ans, curr, i, arr, target) {
//     if (i === arr.length) {
//         if (target === 0) return ans.push([...curr])
//         else return
//     }

//     if (arr[i] <= target) {
//         curr.push(arr[i])
//         solve(ans, curr, i, arr, target - arr[i])
//         curr.pop()
//     } 
//     solve(ans, curr, i + 1, arr, target)


// }
// var combinationSum = function (candidates, target) {
//     let ans = []
//     solve(ans, [], 0, candidates, target)
//     return ans
// }; // TC = O(2^n+T/m), SC = O(k*T/m) where  n = canidates length, T = target, m = minimum candidate, k = total valid combination
// method 2 efficient
// var solve = function (ans, curr, i, nums, target) {
//     if (target === 0) return ans.push([...curr])
//     for (let j = i; j < nums.length; j++) {
//         if (nums[j] > target) continue
//         curr.push(nums[j])
//         solve(ans, curr, j, nums, target - nums[j])
//         curr.pop()
//     }
// }
// var combinationSum = function (candidates, target) {
//     let ans = []
//     solve(ans, [], 0, candidates, target)
//     return ans
// };
// console.log(combinationSum([2, 3, 5], 8))