const axios = require('axios')
const id = '6753590a2ee7b6e9a0b6b675'

const url = `http://localhost:3050/api/categories/${id}`
axios.delete(url)
.then(function(response) {
    console.log(response.data)
})
.catch(function(err) {
    console.log(err)
})