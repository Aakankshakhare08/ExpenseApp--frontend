import ExpenseItem from "./ExpenseItem"

export default function ExpensesTable(props){
    /*const getCategoryName = (id) => {
        const category = props.categories.find((ele) => ele._id == id)
        if(category) {
            return category.name
        } else{
            return 'N/A'
        }
    } */
    return(
        
        <table border="1">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {props.expenses.map((ele) => {
                    return(
                        <ExpenseItem 
                         key={ele._id}
                         expenses={ele}
                         categories={ props.categories }
                         removeExpense={props.removeExpense}
                        />
                    )
                })}
            </tbody>
        </table>
    )
}