// que 1 gfg Max Sum Subarray of Size K

// class Solution {
//     /**
//      * @param {number[]} arr
//      * @param {number} k
//      * @returns {number}
//      */
//     maxSubarraySum(arr, k) {
//         // code here
//         // brootForce TC = O(n^2), SC =O (1)
//         // let ans = -Infinity;
//         // for (let i = 0; i <= arr.length - k; i++) {
//         //     let sum = 0;
//         //     for (let j = i; j < k + i; j++) {
//         //         sum += arr[j];
//         //     }
//         //     ans = Math.max(ans, sum);
//         // }
//         // return ans;

//         // method 2 Optimal

//         let i = 0,
//             j = 0,
//             sum = 0,
//             ans = 0;
//         while (j < arr.length) {
//             sum += arr[j];
//             if (j - i + 1 < k) j++;
//             else {
//                 ans = Math.max(ans, sum);
//                 sum -= arr[i];
//                 i++;
//                 j++;
//             }
//         }

//         return ans
//     }
// }

// let sol = new Solution()
// console.log(sol.maxSubarraySum([1, 4, 2, 10, 23, 3, 1, 0, 20], 4))

// que 2 leetcode -> 643 (easy)

// var findMaxAverage = function (nums, k) {
//     let i = 0, j = 0, sum = 0, ans = -Infinity
//     while (j < nums.length) {
//         sum += nums[j]
//         if (j - i + 1 < k) j++;
//         else {
//             ans = Math.max(ans, sum / k)
//             sum -= nums[i]
//             i++;
//             j++;
//         }
//     }
//     return ans
// }; // TC = O(n), SC = O(1)

// console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4))