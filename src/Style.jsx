import { useState } from "react"

function Styles({onAdd}){
   const [text,setText]= useState('')
    return (
        <form onSubmit={(e)=>{
            e.preventDefault()
            onAdd(text);
            setText('')
        }}>
            <input type="text" value={text} onChange={(e)=>{

                    setText(e.target.value)
                
            }} />
            <button>add</button>
        </form>
    )
}
export default Styles