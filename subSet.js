// ===================  PROBLEM - 2 ======================

/*
    FIND THE SUBSET


function subSet(arr, i=0, result=[], current=[]){
    if(i === arr.length){
        result.push([...current])
        return result;
    }

    //Include
    current.push(arr[i]);
    subSet(arr, i+1, result, current)

    //Exclude
    current.pop()
    subSet(arr, i+1, result, current)

    return result

}

console.log(subSet([1,2,3]))

*/

// ===================  PROBLEM - 2 ======================

/* 

1. Subsets of a given size. Return only the subsets with exactly k elements.
combine([1,2,3,4], 2) → [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
Hint: add a check in the base case. Bonus: stop early once current already has k elements.


function subSet(arr, n, i, result = [], current = []){
  if(i===arr.length){
    if(current.length === 2){
      result.push([...current])
    }
    return result
  }
  
  current.push(arr[i])
  subSet(arr, n, i+1, result, current)
  
  current.pop()
  subSet(arr, n, i+1, result, current)
  
  return result;
}

console.log(subSet([1,2,3,4], 0, 0))

*/

// ===================  PROBLEM - 3 ======================
/*

2. Subsets of a string. Return every subsequence of a string.
subseq("abc") → ["abc","ab","ac","a","bc","b","c",""]
Hint: same tree, but current is a string, or an array you join at the end.


function subSet(str, current="", result = [], i=0){
    if(i === str.length){
        result.push(current);
        return result;
    }

    // Include
    current = current+str[i];
    subSet(str, current, result, i+1);

    // Exclude
    current = current.slice(0, -1);
    subSet(str, current, result, i+1)

    return result
}

console.log(subSet("abc"))

*/