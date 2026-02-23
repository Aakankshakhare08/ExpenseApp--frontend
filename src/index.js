//import React from "react";
import ReactDOM from "react-dom/client";
//import App from './excercises/InterviewApp'
import App from './App'
//import User from './User'
//import { useState } from 'react';
const root = ReactDOM.createRoot(document.getElementById('root'))
//root.render(<App />) 
root.render(<App />)


    /*const city = 'Bangalore'
    return (
      <div>
      <h1>Weather is in { city } is very good</h1>
      <p>{ city } is capital of the state</p>
      </div>
    ) 
   /*const categories = [
    { _id: 'dct123', name:'Food'},
    { _id: 'dct124', name:'Travel'},
    { _id: 'dct125', name: 'Rent'},
    {_id: 'dct126', name:'Bills'}
    ]
    const users = [
        {_id:1,name:'john',email:'j@gmail.com'},
        {_id:2,name:'mark',email:'m@gmail.com'}
      ] 
      const seasons = ['summer','winter','monsoon','rainy']


    const handleClick=() => {
        alert(`Total Categories - ${categories.length}`)
    }
    const handleView = (obj) => {
        alert('you selected ' + obj._id + ' ' + obj.name)
    } 
    const handleDisplay = (obj) => {
        alert(obj._id+  obj.name+ obj.email)
    }  

    const handleShow = (name) => {
      const vowels = 'aeiou'
      let count = 0
      for(let i=0;i<name.length; i++){
        if(vowels.includes(name[i])){
            count++
        }
      }
      alert(count)
    }

    return (
        <div>
            <h1>Expense App</h1>
            <h2>Listing Categories</h2>
            <button onClick={handleClick}>show count</button>
            <ul>
                {
                    categories.map((ele) => {
                        return <li value={ele._id}>{ele.name}<button onClick={()=> {
                            handleView(ele)
                        }}>view</button></li>
                    })
                }
            </ul>
            <h2>Listing users - {users.length}</h2>
            
        <ul>
            {
                users.map((ele) => {
                    return <li key={ele._id}>{ele.name} <button onClick={() => {
                        handleDisplay(ele)
                    }}>view</button></li>
                })
            }
        </ul>
        <ul>
            {seasons.map((ele,i) => {
                return <li value={i}>{ele}<button onClick={()=>{
                    handleShow(ele)
                }}>show</button></li>
            })}
        </ul>

        </div>
    ) 

        /*const words = ['Javascript','React','Node']
        {words.map((tech,i)=> {
            return(
                <div key={i}>
                <h2>{tech}</h2>
                <u>
                    {tech.split('').map((char,i) =>{
                        return<li key={i}>{char.toUpperCase()}</li>
                    })

                    }
                </u>
                </div>
            )
        })}*/


            /*const [count,setCount] = useState(0)
            const handleUp = () => {
                setCount(count+1)
            }
            const handleDown = () =>{
                setCount(count - 1)
            }
            const handleReset = () => {
                setCount(0)
            }

            return(
                <div>
                    <h12>Counter - {count}</h12>
                    <button onClick={handleUp}>+1</button>
                    <button onClick={handleDown} disabled={count==0}>-1</button>
                    <button onClick={handleReset}>reset</button>


                </div>
            ) */

