function fibo(n){
    if(n<=1) return [0, 1]
    const rest = fibo(n-1)
    const f = rest[n-1]+rest[n-2]
    rest.push(f)
    return rest
}
console.log(fibo(8))