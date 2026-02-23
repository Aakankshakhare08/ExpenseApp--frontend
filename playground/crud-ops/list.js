const axios = require('axios')

const url ='http://localhost:3050/api/categories'

axios.get(url)
.then(function(response) {
    console.log(response.data)
})
.catch(function(err) {
    console.log(err)
})