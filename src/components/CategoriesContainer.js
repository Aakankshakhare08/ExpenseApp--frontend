import CategoriesList from "./CategoriesList"
//import CategoryItem from "./CategoryItem"
import CategoriesForm from "./CategoriesForm"
export default function CategoriesContainer(props){
    return(
        <div>
            <h2>Listing Categories - {props.categories.length}</h2> 
            {props.categories.length == 0? <p>No categories found add your first category</p> :(           
              <CategoriesList 
                 categories={props.categories} 
                 removeCategory={props.removeCategory} 
              />
            )}
            <CategoriesForm addCategory={props.addCategory} />

        </div>
    )
}