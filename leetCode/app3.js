// que 100 leetcode -> 27
const { createLinkedList, printList } = require("../linkList/LL-template");
/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
// var removeElement = function (nums, val) {
//     let k = 0;
//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i] !== val) {
//             nums[k] = nums[i]
//             k++;
//         }
//     }
//     return k
// };


// console.log(removeElement([3, 2, 2, 3], 3))

// que 101 leetcode -> 24

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
// var swapPairs = function (head) {
//     if (head === null || head.next === null) return head
//     let curr = head, prev = null
//     let newHead = head.next

//     while (curr !== null && curr.next !== null) {

//         let first = curr
//         let second = curr.next
//         let temp = second.next

//         second.next = first
//         first.next = temp

//         if (prev !== null) prev.next = second
//         prev = first
//         curr = temp
//     }

//     return newHead

// };

// printList(swapPairs(createLinkedList([1, 2, 3, 4])))

// que 102 leetcode -> 1823 (medium)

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

// que 103 leetcode -> 78 / gfg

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

// que 104 leetcode -> 37 (hard)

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

// } // TC = O(n*2^n), SC = O(n*2^n)

// https://github.com/microsoft/ai-agents-for-beginners

// que 105 leetcode -> 51 (hard)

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

// que 106 leetcode -> 52 (hard)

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

// que 107 leetcode -> 79 (medium)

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

// que 108 leetcode -> 46 (medium)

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

// que 109 leetcode -> 90 (medium)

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

// que 110 leetcode -> 17 (medium)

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

// que 111 leetcode -> 39 (medium)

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

// que 112 leetcode -> 94(easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
// function solve(root, ans) {
//     if (root === null) return
//     solve(root.left, ans)
//     ans.push(root.val)
//     solve(root.right, ans)
// }
// var inorderTraversal = function (root) {
//     let ans = []
//     solve(root, ans)
//     return ans
// }; // TC = O(n), SC = O(n)

// console.log(inorderTraversal(buildTree([1, null, 2, 3])))

// que 113 leetcode -> 144(easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
// var solve = function (root, ans) {
//     if (root === null) return
//     ans.push(root.val)
//     solve(root.left, ans)
//     solve(root.right, ans)
// }
// var preorderTraversal = function (root) {
//     let ans = []
//     solve(root, ans)
//     return ans
// }; // TC = O(n), SC = O(n)

// console.log(preorderTraversal(buildTree([1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9])))

// que 114 leetcode -> 145(easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
// var solve = function (root, ans) {
//     if (root === null) return
//     solve(root.left, ans)
//     solve(root.right, ans)
//     ans.push(root.val)
// }
// var postorderTraversal = function (root) {
//     let ans = []
//     solve(root, ans)
//     return ans
// }; // // TC = O(n), SC = O(n)

// console.log(postorderTraversal(buildTree([1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9])))

// que 115 leetcode -> 104(easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
// var maxDepth = function (root) {
//     if (root === null) return 0
//     return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1
// }; // TC = O(n), SC = O(h) where h = tree ki height

// console.log(maxDepth(buildTree([3, 9, 20, null, null, 15, 7])))

// que 116 leetcode -> 102 (medium)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[][]}
 */

// this ques is also algorithem BFS
// var levelOrder = function (root) {
//     let ans = []
//     if (root === null) return ans
//     let q = []
//     q.push(root)

//     while (q.length !== 0) {
//         let size = q.length
//         let curr = []
//         for (let i = 0; i < size; i++) {
//             let temp = q.shift()
//             curr.push(temp.val)
//             if (temp.left !== null) q.push(temp.left)
//             if (temp.right !== null) q.push(temp.right)
//         }
//         ans.push([...curr])
//     }
//     return ans
// }; // TC O(n^2), SC = O(n)

// method 2

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
// var levelOrder = function (root) {
//     let ans = []
//     if (root === null) return ans
//     let q = []
//     q.push(root)
//     let j = 0

//     while (q.length > j) {
//         let size = q.length - j
//         let curr = []
//         for (let i = 0; i < size; i++) {
//             let temp = q[j++];
//             curr.push(temp.val)
//             if (temp.left !== null) q.push(temp.left)
//             if (temp.right !== null) q.push(temp.right)
//         }
//         ans.push(curr)
//     }
//     return ans
// }; // TC O(n), SC = O(n)

// console.log(levelOrder(buildTree([3, 9, 20, null, null, 15, 7])))

// que 117 leetcode -> 100(easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
// var isSameTree = function (p, q) {
//     if (p === null && q === null) return true
//     if ((p !== null && q === null) || (p === null && q !== null)) return false
//     if (p.val === q.val) {
//         return isSameTree(p.left, q.left) && isSameTree(p.right, q.right)
//     }
//     return false
// }; // TC = O(n), SC = O(h)

// que 118 leetcode -> 101 (easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
// function solve(p, q) {
//     if (p === null && q === null) return true
//     if ((p !== null && q === null) || (p === null && q !== null)) return false
//     if (p.val === q.val) {
//         return solve(p.left, q.right) && solve(p.right, q.left)
//     }
//     return false
// }
// var isSymmetric = function (root) {
//     return solve(root.left, root.right)
// }; // TC = O(n), SC = O(h)

// console.log(isSymmetric(buildTree([1, 2, 2, 3, 4, 4, 3])))

// que 119 leetcode -> 112 (easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {boolean}
 */
// var hasPathSum = function (root, targetSum) {
//     if (root == null) return false
//     if (root.left === null && root.right === null && root.val === targetSum) return true
//     return hasPathSum(root.left, targetSum - root.val) || hasPathSum(root.right, targetSum - root.val)
// }; // TC = O(n), SC = O(h)
// console.log(hasPathSum(buildTree([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]), 22))

// que 120 leetcode -> 113(medium)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {number[][]}
 */
// var solve = function (ans, curr, root, target) {
//     if (root == null) return;
//     curr.push(root.val)
//     if (root.left === null && root.right === null && root.val === target) {
//         ans.push([...curr])
//         return curr.pop()
//     }
//     solve(ans, curr, root.left, target - root.val)
//     solve(ans, curr, root.right, target - root.val)
//     curr.pop()

// }
// var pathSum = function (root, targetSum) {
//     let ans = []
//     solve(ans, [], root, targetSum)
//     return ans
// }; // TC = O(n^2), SC = O(h)

// console.log(pathSum(buildTree([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]), 22))

// que 121 leetcode -> 226(easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
// var invertTree = function (root) {
//     if (root === null) return root
//     let left = invertTree(root.left);
//     let right = invertTree(root.right);
//     [root.left, root.right] = [right, left]
//     return root
// }; // TC = O(n), SC = O(h)

// console.log(invertTree(buildTree([4, 2, 7, 1, 3, 6, 9])))

// que 122 leetcode -> 543(easy)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
// var diameterOfBinaryTree = function (root) {
//     let diameter = 0
//     function solve(root) {
//         if (root === null) return 0
//         let left = solve(root.left)
//         let right = solve(root.right);
//         diameter = Math.max(diameter, left + right)
//         return Math.max(left, right) + 1
//     }
//     solve(root)
//     return diameter
// }; // TC = O(n), SC = O(h)

// console.log(diameterOfBinaryTree(buildTree([1,2,3,4,5])))

// que 123 leetcode -> 199

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
// var rightSideView = function (root) {
//     // method 1 BFS
//     // let ans = [];
//     // if (root === null) return ans;
//     // let q = [];
//     // q.push(root);
//     // let j = 0
//     // while (q.length > j) {
//     //     let size = q.length - j;
//     //     for (let i = 0; i < size; i++) {
//     //         let temp = q[j++];
//     //         if (i == size - 1) ans.push(temp.val);
//     //         if (temp.left !== null) q.push(temp.left);
//     //         if (temp.right !== null) q.push(temp.right);
//     //     }
//     // }

//     // return ans;

//     // method 2 DFS TC = O(n), SC = O(n)

//     let ans = []
//     if (root === null) return ans
//     let level = 0
//     function solve(ans, root, level) {
//         if (root === null) return
//         if (level === ans.length) ans.push(root.val)
//         solve(ans, root.right, level + 1)
//         solve(ans, root.left, level + 1)
//     }
//     solve(ans, root, level)
//     return ans

// };

// console.log(rightSideView(buildTree([1, 2, 3, 4, null, null, null, 5])))

// GFG

/**
 * @param {Node} root
 * @returns {number[]}
 */

/*
class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
} */

// method 1 DFS 

// class Pair {
//     constructor(ele, level) {
//         this.ele = ele,
//             this.level = level
//     }
// }
// function solve(root, hd, level, map) {
//     if (root === null) return
//     if (!map.has(hd) || level < map.get(hd).level) {
//         map.set(hd, new Pair(root.val, level))
//     }
//     solve(root.left, hd - 1, level + 1, map)
//     solve(root.right, hd + 1, level + 1, map)
// } // TC = O(n)
// function topView(root) {
//     // code here
//     let ans = []
//     if (root === null) return ans
//     let map = new Map()
//     solve(root, 0, 0, map, ans)
//     let sortedKeys = [...map.keys()].sort((a, b) => a - b)
//     for (let i = 0; i < sortedKeys.length; i++) {
//         ans.push(map.get(sortedKeys[i]).ele)
//     }
//     return ans
// } // ye sorting or copy ke wajha se NlogN to tolal O(n)+O(nlogn) = O(nlog(n)), SC = O(n)

// method 2 BFS

// class Pair {
//     constructor(ele, hd) {
//         this.ele = ele,
//             this.hd = hd
//     }
// }

// function topView(root) {
//     // code here
//     let ans = []
//     if (root === null) return ans
//     let q = []
//     q.push(new Pair(root, 0))
//     let map = new Map()
//     let j = 0
//     while (q.length > j) {
//         let size = q.length - j;
//         for (let i = 0; i < size; i++) {
//             let temp = q[j++]
//             let node = temp.ele
//             let hd = temp.hd

//             if (!map.has(hd)) map.set(hd, node.val)
//             if (node.left !== null) q.push(new Pair(node.left, hd - 1))
//             if (node.right !== null) q.push(new Pair(node.right, hd + 1))
//         }
//     } // in dono lop se O(n) bni TC 

//     let SortedKey = [...map.keys()].sort((a, b) => a - b)
//     for (let i = 0; i < SortedKey.length; i++) {
//         ans.push(map.get(SortedKey[i]))
//     }
//     return ans
// } // ye sorting or copy ke wajha se NlogN to tolal O(n)+O(nlogn) = O(nlog(n)), SC = O(n)

// console.log(topView(buildTree([10, 20, 30, 40, 60, 90, 100])))

// que 124 leetcode -> 987(hard)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
// class Pair {
//     constructor(ele, level) {
//         this.ele = ele,
//             this.level = level
//     }
// }
// var verticalTraversal = function (root) {
//     let ans = []
//     if (root === null) return ans
//     let map = new Map()
//     function solve(root, level, hd, map) {
//         if (root === null) return

//         if (!map.has(hd)) map.set(hd, [])
//         map.get(hd).push(new Pair(root.val, level))
//         solve(root.left, level + 1, hd - 1, map)
//         solve(root.right, level + 1, hd + 1, map)
//     }
//     solve(root, 0, 0, map)

//     let sortedKeys = [...map.keys()].sort((a, b) => a - b)

//     for (let i = 0; i < sortedKeys.length; i++) {
//         let temp = map.get(sortedKeys[i])
//         temp.sort((a, b) => {
//             if (a.level !== b.level) return a.level - b.level
//             return a.ele - b.ele
//         })

//         let arr = []

//         for (let j = 0; j < temp.length; j++) {
//             arr.push(temp[j].ele)
//         }
//         ans.push(arr)
//     }

//     return ans
// }; // TC = O(nlog(n)), SC = O(n)

// 2nd mthod 


// class Pair {
//     constructor(ele, level, hd) {
//         this.ele = ele;
//         this.level = level;
//         this.hd = hd;
//     }
// }

// var verticalTraversal = function (root) {
//     let ans = [];
//     if (root === null) return ans;
//     let q = [];
//     let map = new Map();
//     let j = 0;
//     q.push(new Pair(root, 0, 0));

//     while (q.length > j) {
//         let size = q.length - j;
//         for (let i = 0; i < size; i++) {
//             let temp = q[j++];

//             let node = temp.ele;
//             let level = temp.level;
//             let hd = temp.hd;

//             if (!map.has(hd)) map.set(hd, []);
//             map.get(hd).push(new Pair(node.val, level));

//             if (node.left !== null) q.push(new Pair(node.left, level + 1, hd - 1));
//             if (node.right !== null) q.push(new Pair(node.right, level + 1, hd + 1));
//         }
//     }

//     let sortedKeys = [...map.keys()].sort((a, b) => a - b);

//     for (let i = 0; i < sortedKeys.length; i++) {
//         let temp = map.get(sortedKeys[i]);

//         temp.sort((a, b) => {
//             if (a.level !== b.level) {
//                 return a.level - b.level;
//             }
//             return a.ele - b.ele;
//         });

//         let arr = [];

//         for (let j = 0; j < temp.length; j++) {
//             arr.push(temp[j].ele);
//         }

//         ans.push(arr);
//     }

//     return ans;
// };


// console.log(verticalTraversal(buildTree([1, 2, 3, 4, 5, 6, 7])))

// que 125 leetcode -> 236 (medium)

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
// var lowestCommonAncestor = function (root, p, q) {
//     if (root === null) return null
//     if (root === p || root === q) return root

//     let left = lowestCommonAncestor(root.left, p, q)
//     let right = lowestCommonAncestor(root.right, p, q)
//     if (left === null) return right
//     if (right === null) return left
//     return root
// }; // TC = O(n), SC = O(n)

// que 126 leetcode -> 437 (medium)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {number}
 */
// var pathSum = function (root, targetSum) {
//     // method 1 TC = O(n^2), SC = O(n)
//     // function dfs(root, target) {
//     //     if (root === null) return 0
//     //     let count = solve(root, target)
//     //     count += dfs(root.left, target)
//     //     count += dfs(root.right, target)
//     //     return count
//     // }
//     // function solve(root, target) {
//     //     if (root === null) return 0
//     //     let count = 0
//     //     if (root.val === target) count++;
//     //     count += solve(root.left, target - root.val)
//     //     count += solve(root.right, target - root.val)
//     //     return count
//     // }
//     // return dfs(root, targetSum)

//     // method 2 TC =O(n^2), SC = O(n)
//     // let total = 0
//     // function dfs(root, target) {
//     //     if (root === null) return
//     //     solve(root, target, 0)
//     //     dfs(root.left, target, 0)
//     //     dfs(root.right, target, 0)
//     // }
//     // function solve(root, target, currSum) {
//     //     if (root === null) return
//     //     currSum += root.val
//     //     if (currSum === target) total += 1
//     //     solve(root.left, target, currSum)
//     //     solve(root.right, target, currSum)
//     // }
//     // dfs(root, targetSum)
//     // return total

//     // method 3 optimal TC = O(n), SC = O(n)

//     let map = new Map
//     map.set(0, 1)
//     let count = 0
//     function solve(root, currSum) {
//         if (root === null) return
//         currSum += root.val
//         let rem = currSum - targetSum
//         count += map.get(rem) || 0
//         map.set(currSum, (map.get(currSum) || 0) + 1)
//         solve(root.left,currSum)
//         solve(root.right,currSum)
//         map.set(currSum,map.get(currSum) - 1)
//     }

//     solve(root, 0)
//     return count
// };

// console.log(pathSum(buildTree([10, 5, -3, 3, 2, null, 11, 3, -2, null, 1]), 8))

// que 126 leetcode -> 105(medium)

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
// var buildTree = function (preorder, inorder) {
//     let i = 0
//     let map = new Map()
//     for (let j = 0; j < inorder.length; j++) {
//         map.set(inorder[j], j)
//     }
//     function solve(pre, ino, st, end, map) {
//         if (st > end) return null
//         let node = new TreeNode(pre[i++])
//         node.left = solve(pre, ino, st, map.get(node.val) - 1, map)
//         node.right = solve(pre, ino, map.get(node.val) + 1, end, map)
//         return node
//     }

//     return solve(preorder, inorder, 0, preorder.length - 1, map)
// }; // TC = O(n), SC = O(n)