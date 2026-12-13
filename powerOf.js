function powerOf(n, p){
    if(p === 1) return n;
    return n*powerOf(n,p-1)
}

console.log(powerOf(2,3))