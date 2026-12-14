function gcd(n, n2, d=1, result = 0){
    if(d>n || d>n2){
        return result;
    }

    if(n%d === 0 && n2%d === 0){
        if(d > result){
            result = d;
        }
    }

    result2 = gcd(n, n2, d+1, result)
    return result2
}

console.log(gcd(15, 18))