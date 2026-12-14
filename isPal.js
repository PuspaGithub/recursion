function isPal(str, i=0){
    if(i >= (str.length-1-i)){
        return true;
    }
    if(str[i] !== str[str.length -1-i]){
        return false;
    }
    return isPal(str, i+1);

}

console.log(isPal("rayycar"))