export default function UsersList(props){
     const handleRemoveAll = () => {
        props.removeAll()
    }
    return(
        <div>
            <h2>Listing User - {props.users.length}</h2>
            <ul>
                {props.users.map((ele) => {
                    return <li key={ele.id}>{ ele.name }</li>
                })}
            </ul>
            <button onClick={handleRemoveAll}>removeall</button>
        </div>
    )
    
        
    
}