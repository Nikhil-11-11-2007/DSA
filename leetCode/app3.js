// que 100 leetcode -> 27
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

const { createLinkedList, printList } = require("../linkList/LL-template");

// console.log(removeElement([3, 2, 2, 3], 3))

// que 2 leetcode -> 24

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
var swapPairs = function (head) {
    if (head === null || head.next === null) return head
    let curr = head, prev = null
    let newHead = head.next

    while (curr !== null && curr.next !== null) {

        let first = curr
        let second = curr.next
        let temp = second.next

        second.next = first
        first.next = temp

        if (prev !== null) prev.next = second
        prev = first
        curr = temp
    }

    return newHead

};

printList(swapPairs(createLinkedList([1, 2, 3, 4])))