/*

3. Count, don't collect. Return how many subsets of the array add up to target, without building any subset arrays.

js
countSubsets([2, 4, 6, 10], 16)  // → 2

The two subsets that add up to 16 are [6, 10] and [2, 4, 10].

Hints:

Instead of current, pass a running sum.
The function returns a number, not an array.
Base case: when i === arr.length, return 1 if sum === target, otherwise 0.
Recursive case: count the "include" branch plus the "exclude" branch, and return the total.

So there's no result array, no push, no pop, and nothing to undo, because sum is a number and each call gets its own.

Bonus: if every number is positive, you can stop early once sum > target.

*/

// function subSet(arr, current=[], result =[], i=0){
//     if(i === arr.length){
//         result.push([...current])
//         return result;
//     }

//     current.push(arr[i]);
//     subSet(arr, current, result, i+1)

//     current.pop()
//     subSet(arr, current, result, i+1);

//     return result
// }

function subSet(arr, i=0, result=0, current=0){
    if(i === arr.length || current === 6){
        result++
        return result;
    }

    //Include
    current+=arr[i];
    subSet(arr, i+1, result, current)

    return result

}

console.log(subSet([1,2,3]))