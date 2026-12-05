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