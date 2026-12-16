class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;

        const tracker = {};
        for(const letter of s){
            tracker[letter] = (tracker[letter] || 0) + 1;
        }
        for(const letter of t){
            if(!tracker[letter]) return false;
            tracker[letter]--;
        }
        return true;
    }
}
