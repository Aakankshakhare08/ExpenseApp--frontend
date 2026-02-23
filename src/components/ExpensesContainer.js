import ExpenseForm from "./ExpenseForm"
//import ExpenseItem from "./ExpenseItem"
import ExpensesTable from "./ExpensesTable"

export default function ExpensesContainer(props){

  const calcTotal = () => {
    const total = props.expenses.reduce((acc,cv) => {
         return acc + cv.amount
    }, 0)
    return total
  }
    return(
        <div>
            <h2>Listing Expenses- {props.expenses.length}</h2>
            <ExpensesTable 
              expenses={props.expenses}
              categories={props.categories}
              removeExpense={props.removeExpense} 
            />
            <h2>Total Expenses - { calcTotal() }</h2>
            <ExpenseForm
              categories={props.categories }
              addExpense={props.addExpense}
              

            />
            
        </div>
    )
}