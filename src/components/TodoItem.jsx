import {useState} from 'react'
import { useTodo } from '../context/TodoProvider'
function TodoItem({todo}) {
  const [isTodoEditable , setIsTodoEditable]=useState(false);
  const [todoMsg , setTodoMsg]=useState(todo.todo);
  const {updateTodo,deleteTodo,toggleComplete}=useTodo();
  const edit=()=>{
    updateTodo(todo.id,{...todo , todo:todoMsg})
    setIsTodoEditable(false)
  }
  const toggleCompleted=()=>{
    toggleComplete(todo.id)
  }
  return (
    <div className='w-full px-5 py-4 flex'>
        <input
        type='checkbox'
        checked={todo.complete}
        onChange={toggleCompleted}
        className='mr-2'
        />
        <input
        type='text'
        value={todoMsg}
        onChange={(e)=>{setTodoMsg(e.target.value)}}
        readOnly={!isTodoEditable}
        className={`w-85 rounded-l-lg px-3 py-1 font-mono ${todo.complete?'bg-green-400 line-through ':'bg-blue-400'}  ${isTodoEditable?"focus:outline-black":"border-none focus:outline-none"}`}
        />
        <div className='bg-blue-700 rounded-r-lg px-2 py-1'>
        <button onClick={()=>{
            if(todo.complete) return;
            if(isTodoEditable){
            edit();
            }
            else setIsTodoEditable(true)}}
            disabled={todo.complete}
           
        >{isTodoEditable?"📁" :"✏️"}</button>
       
        <button onClick={()=>deleteTodo(todo.id)}
          > ❌</button></div>

    </div>
  )
}

export default TodoItem