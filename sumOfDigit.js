// Function to check sum of digit using recursion 
function sum_of_digit(n){
    if(String(n).length === 1) return n;
  return n%10+sum_of_digit(Math.floor(n/10));
}

console.log(sum_of_digit(1234))