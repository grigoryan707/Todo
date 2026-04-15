function Completed({todos,onClear}){
   const complet= todos.filter((todo)=>todo.isCompleted).length
    return (
        <div>
            <span>{complet}/{todos.length}</span>
            <button onClick={onClear}>Clear Completed</button>
        </div>
    )
}
export default Completed