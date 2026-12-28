function isRepdigit(num) {
    let str = num.toString()
	if(str < 0 ){
        return false
    }
    else if (str.split("").every((ch) => ch === str[0])){
        return true
    }
    else{
        return false
    }

}

console.log(isRepdigit(66))

console.log(isRepdigit(0))

console.log(isRepdigit(-11))


