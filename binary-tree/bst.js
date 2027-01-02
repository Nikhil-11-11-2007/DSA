const { buildTree } = require("./tree-templete");

class TreeNode {
    constructor(val) {
        this.val = val,
            this.left = this.right = null
    }
}

class BST {
    constructor() {
        this.root = null;
    }
    insertNode(root, val) {
        if (root === null) {
            root = new TreeNode(val)
            return root
        }
        if (root.val > val) {
            root.left = this.insertNode(root.left, val)
        } else if (root.val < val) {
            root.right = this.insertNode(root.right, val)
        }
        return root
    }

    LDR(root) {
        if (root === null) return
        this.LDR(root.left)
        process.stdout.write(root.val + " ")
        this.LDR(root.right)
    }
}

// let obj = new BST()
// obj.root = obj.insertNode(obj.root, 50)
// obj.root = obj.insertNode(obj.root, 40)
// obj.root = obj.insertNode(obj.root, 30)
// obj.root = obj.insertNode(obj.root, 45)
// obj.root = obj.insertNode(obj.root, 55)
// obj.root = obj.insertNode(obj.root, 60)

// obj.LDR(obj.root)

// que 1 leetcode -> 98(medium)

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
// var solve = function (root, max, min) {
//     if (root === null) return true
//     if ((max !== null && max <= root.val) || (min !== null && min >= root.val)) return false
//     return solve(root.left, root.val, min) && solve(root.right, max, root.val)
// }
// var isValidBST = function (root) {
//     return solve(root, null, null)
// }; // TC = O(n), SC = O(n)

// console.log(isValidBST(buildTree([2, 1, 3])))

// que 2 leetcode -> 700 (easy)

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
 * @param {number} val
 * @return {TreeNode}
 */
// var searchBST = function (root, val) {
//     if (root !== null) {
//         if (root.val === val) return root
//         else if (root.val > val) return searchBST(root.left, val)
//         else if (root.val < val) return searchBST(root.right, val)
//     } else return null
// }; // TC = O(n), SC = O(n)

// console.log(searchBST(buildTree([4, 2, 7, 1, 3]), 2))

// que 3 leetcode -> 230 (medium)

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
 * @param {number} k
 * @return {number}
 */
// var kthSmallest = function (root, k) {
//     let arr = []
//     function solve(root, k) {
//         if (root == null) return
//         solve(root.left, k)
//         arr.push(root.val)
//         solve(root.right, k)
//     }
//     solve(root, k)
//     if (arr.length < k) return -1
//     return arr[k - 1]

//     // method 2 optimal 

//     let ans = -1
//     let count = 0
//     function solve(root) {
//         if (root == null || count >= k) return
//         solve(root.left, k)
//         count++
//         if (count === k) ans = root.val
//         solve(root.right, k)
//         return ans
//     }
//     solve(root)
//     return ans
// }; // TC = O(n), SC = O(n)

// console.log(kthSmallest(buildTree([5,3,6,2,4,null,null,1]),3))

// que 4  leetcode -> 450 (medium)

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
 * @param {number} key
 * @return {TreeNode}
 */
// var leftMostRightTree = function (root) {
//     while (root !== null && root.left !== null) {
//         root = root.left;
//     }
//     return root;
// }
// var deleteNode = function (root, key) {
//     if (root === null) return null
//     else if (root.val > key) root.left = deleteNode(root.left, key);
//     else if (root.val < key) root.right = deleteNode(root.right, key);
//     else {
//         if (root.left === null && root.right === null) return null
//         else if (root.right === null) return root.left
//         else if (root.left === null) return root.right
//         else {
//             let leftMost = leftMostRightTree(root.right)
//             root.val = leftMost.val
//             root.right = deleteNode(root.right, leftMost.val)
//         }
//     }
//     return root
// }; //TC = O(n), SC = O(n)

// console.log(deleteNode(buildTree([5, 3, 6, 2, 4, null, 7]),3))