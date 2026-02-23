import { useState, useEffect } from 'react';
import CategoriesContainer from "./components/CategoriesContainer";
import ExpensesContainer from './components/ExpensesContainer';
import LoginForm from './components/LoginForm';
//import ExpenseForm from './components/ExpenseForm';
import axios from 'axios'

function App() {
  const [categories, setCategories] = useState([])
  const [expenses, setExpenses] = useState([ ])
  const [userLoggedIn, setUserLoggedIn] = useState(false)

 
  useEffect(() => {
    if(userLoggedIn){
      (async function() {
        try{
          const categoryResponse = await axios.get('http://localhost:3050/api/categories', {
            headers: {
              Authorization: localStorage.getItem('token')
            }
          })
          setCategories(categoryResponse.data)
          const expenseResponse = await axios.get('http://localhost:3050/api/expenses', {
            headers: {
              Authorization: localStorage.getItem('token')
            }
          })
          setExpenses(expenseResponse.data)
        } catch(err){
          alert(err.message)
        }
      }) ();
    }
  },[userLoggedIn])
 /* useEffect(()=> {
    if(userLoggedIn){
       axios.get('http://localhost:3050/api/categories',{
        headers: {
          Authorization: localStorage.getItem('token')
        }
      })
      .then((response)=>{
          setCategories(response.data)
      })
      .catch((err) => {
          alert(err.message)
      })
      axios.get('http://localhost:3050/api/expenses', {
        headers: {
          Authorization: localStorage.getItem('token')
        }
      })
      .then((response) => {
        const result = response.data
        setExpenses(result)
      })
      .catch((err) => {
        alert(err.message)
      })
      } else {
        setCategories([])
        setExpenses([])
      }
  },[userLoggedIn]) */
 useEffect(() => {
      if(localStorage.getItem('token')){
        setUserLoggedIn(true)
      }
  },[])


  const addCategory = (category) => {
    setCategories([...categories,category])
  }

  const removeCategory = (id) => {
    const newArr = categories.filter((ele) => {
      return ele._id !==  id
    })
    setCategories(newArr)
  }

  const addExpense = (expense) => {
    setExpenses([...expenses,expense])
  }

  const removeExpense = (id) => {
    const newArr = expenses.filter((ele) => {
      return ele._id !== id
    })
    setExpenses(newArr)
  }

  const loginSucess = () => {
    setUserLoggedIn(true)
  }

  const logoutUser = () => {
    setUserLoggedIn(false)
  }

    return(
        <div>
            <h1>Expense App</h1>
              {userLoggedIn? (
               <div>
                <button onClick={logoutUser}>Logout</button>
               <CategoriesContainer 
                categories={categories}
                addCategory={addCategory}
                removeCategory={removeCategory}
               />
                <ExpensesContainer 
                 expenses={expenses}
                 categories={categories}
                 addExpense={addExpense}
                 removeExpense={removeExpense}
                />
                </div>
              ) : (
                <div>
                  <LoginForm  loginSucess={loginSucess} />
                </div>
              )}

         </div>
    )


}
export default App ;