import {useState} from 'react'
import { useTodo } from '../context/TodoProvider';

function TodoForm() {
  const [todo , setTodo]=useState("");
  const {addTodo} = useTodo()
  const add=()=>{
    if(todo.length>0){
        addTodo({todo,complete:false})
        setTodo("")
    }
  }
  return (
    <div className='w-full flex justify justify-center'>
        <form 
        onSubmit={(e)=>{
            e.preventDefault(),
            add()
        }}>
            <input
            type='text'
            placeholder='Enter your task'
            id='todoform'
            value={todo}
            onChange={(e)=>setTodo(e.target.value)}
            className='w-90 bg-gray-300 h-9 px-3 rounded-l-xl'
            />
           <button type='submit' className='bg-green-700 px-4 py-1 rounded-r-xl text-lg shadow-2xl'>Add</button>
        </form>
    </div>
    
  )
}

export default TodoForm