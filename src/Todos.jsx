import TodoItem from "./Todoitem"

function Todos({todos,onThlit,onChange}){
    return (
        <div>
            {
                todos.map((e)=>{
                    return <TodoItem key={e.id} todo={e} onChange={onChange} onThlit={onThlit}/>
                })
            }
        </div>
    )
}
export default Todos