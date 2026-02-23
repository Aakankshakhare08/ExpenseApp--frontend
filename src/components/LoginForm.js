import { useState } from 'react'
import axios from 'axios'


export default function LoginForm(props){
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    //const [formErrors,setFormErrors] = useState({ })
    const [serverErrors,setServerErrors] = useState('')
    
    const handleSubmit = async(e) => {
        e.preventDefault()
        const formData = {
            email,
            password
        }
        try{
          const response = await axios.post('http://127.0.0.1:3050/api/users/login', formData)
          const token = response.data.token
          localStorage.setItem('token',token)
          alert('sucessfully logged in')
          props.loginSucess()
        }catch(err){
          //setServerErrors(err.response.data.notice)
          console.log(setServerErrors)
        }

    }
   
   
    /*const handleSubmit = (e) => {
        e.preventDefault()
        const formData = {
            email,
            password
        }
        axios.post('http://127.0.0.1:3050/api/users/login', formData)
       .then((response) => {
           const token = response.data.token
           localStorage.setItem('token', token)
           alert('sucessfully logged in') 
           props.loginSucess()
           //console.log(response.data)
        })
        .catch((err) => {
            setServerErrors(err.response.data.notice)
         })

      } */ 

     return (
        <div>
            <h2>Login</h2>
            {serverErrors && <p style={{coloor: 'red'}}>{serverErrors}</p>}
            <form onSubmit={handleSubmit}>
                <label htmlFor='email'>Enter Email</label> <br />
                <input
                  type="text"
                  value={email}
                  onChange={(e)=> setEmail(e.target.value)}
                  id="email"
                  name="email"
                /> <br />
                <label htmlFor="password">Enter Password</label> <br />
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => {setPassword(e.target.value)}}
                  id="password"
                  name="password"
                /> <br />
                <input type="submit" />
            </form>
        </div>
     )  

}