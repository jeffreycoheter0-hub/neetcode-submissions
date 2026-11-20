class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let output = [];
        let post = 1;
        let pre = 1;

        // pre
        for(let i = 0; i < nums.length; i++){
            output.push(pre);
            pre *= nums[i];
        }

        // post 
        for(let i = nums.length - 1; i >= 0; i--){
            output[i] *= post;
            post *= nums[i];
        }
        return output;
    }
}
