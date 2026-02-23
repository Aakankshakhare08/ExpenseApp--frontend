const axios = require ('axios')
const url = 'http://localhost:3050/api/categories'

const category = {
    name: 'bills'
}
axios.post(url,category)
.then(function(response) {
    console.log(response.data)
})
.catch(function(err){
    console.log(err)
})
