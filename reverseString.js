function reverseString(arr){
    if(arr.length === 0) return "";
    return arr[arr.length-1]+reverseString(arr.slice(0, -1))
}

console.log(reverseString("abc"))