const prettyPrint = function(ele) {
    console.log(ele.toUpperCase())
}

function seasonalFruits(callback){
    const fruits = ['orange', 'apple','panner']
    for(let i=0; i<fruits.length;i++){
         callback(fruits[i].charAt(0))//callback(fruits[i]) 
    }
}
seasonalFruits(prettyPrint)