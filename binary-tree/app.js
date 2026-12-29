const { buildTree } = require("./tree-templete")

let prompt = require("prompt-sync")()

// class Node {
//     constructor(val) {
//         this.data = val
//         this.left = this.rigth = null
//     }
// }
// class Tree {
//     constructor() {
//         this.root = null
//     }
//     buildTree() {
//         let data = +prompt("Enter a number ")
//         if (data === -1) return null
//         let newRoot = new Node(data)
//         console.log("enter left child for " + data)
//         newRoot.left = this.buildTree()
//         console.log("enter right child for " + data)
//         newRoot.rigth = this.buildTree()
//         return newRoot
//     }
//     // this is pree order traversel
//     preeOrder(root) {
//         if (root === null) return
//         process.stdout.write(root.data + " ")
//         this.preeOrder(root.left)
//         this.preeOrder(root.rigth)
//     }
//     inOrder(root) {
//         if (root === null) return
//         this.inOrder(root.left)
//         process.stdout.write(root.data + " ")
//         this.inOrder(root.rigth)
//     }
//     postOrder(root) {
//         if (root === null) return
//         this.postOrder(root.left)
//         this.postOrder(root.rigth)
//         process.stdout.write(root.data + " ")
//     }
// } // 2^n time complexity to khalayegi

// let obj = new Tree()

// this.root = obj.buildTree()
// obj.preeOrder(this.root) // 10 20 40 50 30 60 70
// obj.inOrder(this.root) // 40 20 50 10 60 30 70
// obj.postOrder(this.root) // 40 50 20 60 70 30 10

// que 1 leetcode -> 94(easy)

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

// que 2 leetcode -> 144(easy)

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

// que 3 leetcode -> 145(easy)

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

// que 4 leetcode -> 104(easy)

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

// que 5 leetcode -> 102 (medium)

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

// que 6 leetcode -> 100(easy)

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

// que 7 leetcode -> 101 (easy)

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

// que 8 leetcode -> 112 (easy)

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

// que 9 leetcode -> 113(medium)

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

// que 10 leetcode -> 226(easy)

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

// que 11 leetcode -> 543(easy)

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

// que 12 gfg 

/**
 * @param {Node} root
 * @returns {number[]}
 */

/* Structure of Binary Tree Node
class Node {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}*/


// function leftView(root) {
//     // code here
//     // method 1 bfs approch TC = O(n), SC = O(n)
//     // let ans = [];
//     // if (root === null) return ans;
//     // let q = [];
//     // q.push(root);
//     // let j = 0
//     // while (q.length !== j) {
//     //     let size = q.length - j;
//     //     for (let i = 0; i < size; i++) {
//     //         let temp = q[j++];
//     //         if (i === 0) ans.push(temp.val);
//     //         if (temp.left !== null) q.push(temp.left);
//     //         if (temp.right !== null) q.push(temp.right);
//     //     }
//     // }

//     // return ans;

//     // method 2 DFS TC = O(n), SC = O(n)

// let ans = []
// if (root === null) return ans
// let level = 0
// function solve(ans, root, level) {
//     if (root === null) return
//     if (level === ans.length) ans.push(root.val)
//     solve(ans, root.left, level + 1)
//     solve(ans, root.right, level + 1)
// }
// solve(ans, root, level)
// return ans


// }

// console.log(leftView(buildTree([10, 20, 30, 40, 50, null, null])))

// que 13 leetcode -> 199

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

// que 14 GFG Top View Of Binary Tree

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

// 15 gfg bottom view 

/* Definition for Node
class Node {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
} */

/**
 * @param {Node} root
 * @returns {number[]}
 */
// method 1 DFS
// class Pair {
//     constructor(ele, level) {
//         (this.ele = ele), (this.level = level);
//     }
// }

// class Solution {
//     solve(root, hd, level, map) {
//         if (root === null) return;
//         if (!map.has(hd) || level >= map.get(hd).level) {
//             map.set(hd, new Pair(root.data, level));
//         }
//         this.solve(root.left, hd - 1, level + 1, map);
//         this.solve(root.right, hd + 1, level + 1, map);
//     }
//     bottomView(root) {
//         // code here
//         let ans = [];
//         if (root === null) return ans;
//         let map = new Map();
//         this.solve(root, 0, 0, map, ans);
//         let sortedKeys = [...map.keys()].sort((a, b) => a - b);
//         for (let i = 0; i < sortedKeys.length; i++) {
//             ans.push(map.get(sortedKeys[i]).ele);
//         }
//         return ans;
//     }
// }

// method 2 BFS

// class Pair {
//     constructor(ele, hd) {
//         (this.ele = ele), (this.hd = hd);
//     }
// }
// class Solution {
//     bottomView(root) {
//         // code here
//         let ans = [];
//         if (root === null) return ans;
//         let q = [];
//         q.push(new Pair(root, 0));
//         let map = new Map();
//         let j = 0;
//         while (q.length > j) {
//             let size = q.length - j;
//             for (let i = 0; i < size; i++) {
//                 let temp = q[j++];
//                 let node = temp.ele, hd = temp.hd;
//                 map.set(hd, node.data);
//                 if (map.has(hd)) map.set(hd, node.data);
//                 if (node.left !== null) q.push(new Pair(node.left, hd - 1));
//                 if (node.right !== null) q.push(new Pair(node.right, hd + 1));
//             }
//         }
//         let sortedKeys = [...map.keys()].sort((a, b) => a - b);
//         for (let i = 0; i < sortedKeys.length; i++) {
//             ans.push(map.get(sortedKeys[i]));
//         }
//         return ans;
//     }
// }


// que 16 leetcode -> 987(hard)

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

// que 17 leetcode -> 236 (medium)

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

// que 18 leetcode -> 437 (medium)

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

// let map = new Map
// map.set(0, 1)
// let count = 0
// function solve(root, currSum) {
//     if (root === null) return
//     currSum += root.val
//     let rem = currSum - targetSum
//     count += map.get(rem) || 0
//     map.set(currSum, (map.get(currSum) || 0) + 1)
//     solve(root.left,currSum)
//     solve(root.right,currSum)
//     map.set(currSum,map.get(currSum) - 1)
// }

// solve(root, 0)
// return count
// };

// console.log(pathSum(buildTree([10, 5, -3, 3, 2, null, 11, 3, -2, null, 1]), 8))

// que 19 leetcode -> 105(medium)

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