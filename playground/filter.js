const numbers = [10,11,12,13,14]

Array.prototype.dctFilter = function(callback){
    const arr = this
    const result = []
    for(let i=0; i<arr.length;i++){
        const result = callback(arr[i])
        if(result){
            output.push(push[i])
        }
    }
    return output
}

const result = numbers.filter((ele) => {
    return ele % 2 == 0
})
console.log(result)