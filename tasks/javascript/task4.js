function  isSame(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    } else if (arr1.length !== arr2.length) {
        return false;
    } else {
        for (const i in arr1) {
            if (arr1[i] !== arr2[i]) {
                return false;
            }
        }
        return true;
    }
}


const check = isSame([1, undefined, 3] , [1, null, 3]);

console.log(check);