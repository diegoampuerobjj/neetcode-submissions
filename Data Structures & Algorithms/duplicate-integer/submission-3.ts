class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let viewed = new Set<number>();
        for (const num of nums) {
            if (viewed.has(num)) {
                return true
            }
            viewed.add(num);
        }
        return false;
    }
}
