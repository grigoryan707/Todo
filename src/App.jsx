import { useState } from 'react'
 import './App.css'
import Todos from './Todos'
import Styles from './Style'
import Completed from './Completed'
function App() {
   const [todos,setTodos] = useState([
    {
      id:Math.random(),
      text:'Learn js',
      isCompleted:false
    },
    {
      id:Math.random(),
      text:'Learn CSS',
      isCompleted:false
    },
    {
      id:Math.random(),
      text:'Learn REACT',
      isCompleted:false
    }
   ])
  return (
    
    <div className='App'>
      <Styles onAdd={(text)=>{
        setTodos([
          ...todos,{
            id:Math.random(),
            text:text,
            isCompleted:false
          }
        ])
      }} />
      <Todos todos={todos} 
      onThlit={(todo)=>{
          setTodos(todos.filter((t)=>t.id!==todo.id))
      }}
      onChange={(newTodo)=>{
       setTodos( todos.map((todo)=>{
          if(todo.id===newTodo.id){
            return newTodo
          }
          return todo
        }))
      }}
      />
      <Completed todos={todos} onClear={()=>{
       setTodos( todos.filter((todo)=>!todo.isCompleted))
      }}/>
    </div>
    
  )
}

export default App
