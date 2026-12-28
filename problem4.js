function hackerSpeak(str) {
	const letters = {
        a: "4",
        e: "3",
        i: "1",
        o: "0",
        s: "5"
    }
    const result = str.replace(/[aeios]/gi, (match) => letters[match.toLowerCase()]);
    return result
}

console.log(hackerSpeak("javascript is cool"))

console.log(hackerSpeak("programming is fun"))

console.log(hackerSpeak("become a coder"))
