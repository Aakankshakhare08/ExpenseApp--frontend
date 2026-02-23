const numbers = [10,11,12,13,14]

Array.prototype.dctMap = function(callback){
    const output = []
    for(let i=0; i<this.length; i++){
        output.push(callback(this[i]))
    }
    return output
}

const result = numbers.map((ele) => {
    return ele + 3
})
console.log(result)