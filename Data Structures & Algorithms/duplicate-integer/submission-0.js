class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const counter = {};
        for(let i = 0; i < nums.length; i++){
            if(counter[nums[i]] === undefined){ //checking if nums[i] is in counter
                counter[nums[i]] = 1;
            } else {
                return true;
            }
        }
        console.log(counter)
        return false;
    }
}
