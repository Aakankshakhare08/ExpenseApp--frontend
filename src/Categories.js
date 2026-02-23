import { useState } from 'react'
/*function Categories(){
    const[categories,setCategories] = useState([])
    const[name,setName] = useState('')
    /*const handleAdd = () => {
        const name = window.prompt("Enter Category Name")
        if(name){
            const category = {
                _id: Number(new Date()),
                name: name
            }
            const newArr = [...categories]
            newArr.push(category)
            setCategories(newArr)
        }
    } */

/*     const handleEdit = (obj) => {
        const input = prompt(`Update category name for ${obj.name}`)
        if(input.trim()){
            const newArr = categories.map((category) => {
                if(category._id == obj._id){
                    category.name = input
                    return category
                } else{
                    return category
                }
            })
            setCategories(newArr)
        }
    }

    const handleRemove = (id) => {
        const confirmation = window.confirm("Are you sure?")
        if(confirmation) {
          const newArr = categories.filter((ele) => {
            return ele._id != id
          })
          setCategories(newArr)
       }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const category = {
            _id: Number(new Date()),
            name: name
        }
        //client side validation
        //send the data to server
        //if success then add to state
        //else dispaly server error
        /*const newArr = [...categories]
        newArr.push(category)
        setCategories(newarr) */
       /* setCategories([...categories, category])
        setName('')
    
    return(
        <div>
            {categories.length == 0? <p>No categories found . Add your first category</p> : (
             <div>
               <h2>Listing Categories - {categories.length}</h2>
               <ul>
                   {categories.map((category) => {
                      return <li key={category._id}>{category.name}
                    <button onClick={() =>{
                        handleEdit(category)
                    }}>edit</button> 
                    <button onClick={()=> {
                        handleRemove(category._id)
                    }}>remove</button></li>
                  })
                  }
                </ul>
            </div>
            )}

             <h2>Add Category</h2>
             <form onSubmit={handleSubmit}>
                <label>Enter Name</label><br />
                <input
                type="text"
                value={name}
                onChange={(e) => {
                    setName(e.target.value)
                }} /><br />
                <input type="submit" />
             </form>
        </div>
    )
}
export default Categories */


function A() {
    const[msg,setMsg] = useState('this is a secret message')

 const changeText = (text) => {
      setMsg(text)
 }
    return (
        <div>
            <h1>Component A</h1>
            <B  text={msg} changeText={changeText}/>
            <C text={msg } />
        </div>
    )
}
function B(props){
    const handleTransform = () => {
        const input = prompt('Enter new text')
        props.changeText(input)

    }
    return(
        <div>
            <h1>Component B</h1>
            <p>{props.text}</p>
            <button onClick={handleTransform}>transform</button>
        </div>
    )
}
function C(props){
    return(
        <div>
            <h1>Component C</h1>
            <p>{props.text}</p>
        </div>
    )
}
export default A