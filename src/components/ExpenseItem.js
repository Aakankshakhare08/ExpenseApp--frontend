import axios from 'axios'
//import ExpenseForm from './ExpenseForm'
export default function ExpenseItem(props) {
    const getCategoryName = (id) => {
        const category = props.categories.find((ele) => ele._id === id)
        if(category) {
            return category.name
        } else{
            return 'N/A'
        }
    }

    const handleRemove = () => {
        const confirmation = window.confirm("Are you sure?")
            if(confirmation){
                axios.delete(`http//localhost:3050/api/expenses/${props.expenses._id}`, {
                    headers: {
                        Authorization: localStorage.getItem('token')
                    }
                })
                 .then((response) => {
                    const result = response.data
                    props.removeExpense(result._id)
                 })
                 .catch((err) => {
                    alert(err.message)
                 })
            }
        
    }

    return (
        
                        <tr >
                            <td>{ props.expenses.expenseDate }</td>
                            <td>{ props.expenses.amount }</td>
                            <td>{ props.expenses.description }</td>
                            <td>{ getCategoryName(props.expenses.categoryId) }</td>
                            <td>
                                <button onClick={handleRemove}>remove</button>
                            </td>
                        </tr>
    )

}