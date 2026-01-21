import { useState ,useEffect } from 'react'
import './App.css'
import { TodoProvider } from './context/TodoProvider'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import ThemeProvider from './context/ThemeProvider'
import Themebtn from './components/Themebtn'
function App() {
   const [todos , setTodos]=useState([])

   const addTodo=(todo)=>{
      setTodos((prev)=>([ {id:Date.now(),...todo},...prev]))
   }

   const updateTodo=(id,todo)=>{
    setTodos((prev)=>(prev.map((prevTodo)=>(
      prevTodo.id===id?todo:prevTodo
    ))))
   }

   const deleteTodo=(id)=>{
   setTodos((prev)=>prev.filter((prevTodo)=>prevTodo.id!=id))
   }

   const toggleComplete=(id)=>{
    setTodos((prev)=>prev.map((prevTodo)=>(
      prevTodo.id===id?{...prevTodo,complete:!prevTodo.complete}:prevTodo
    )))
   }

   useEffect(()=>{
    const items = JSON.parse(localStorage.getItem("todos"));
    if(items && items.length>0){
      setTodos(items);
    }
   },[])
   
   useEffect(()=>{
   localStorage.setItem("todos",JSON.stringify(todos))
   },[todos])

   return (
    <ThemeProvider>
    <div className='flex justify-center items-center w-full h-screen bg-blue-700 dark:bg-gray-900'>
      <div className='bg-blue-300 w-130 px-6 py-5 h-150 rounded-xl dark:bg-gray-700'>
        <div className='flex justify-end'><Themebtn/></div>
        <div className='flex justify-center mb-6 w-full'><h1 className='text-3xl font-serif font-bold dark:text-white '>To-do List</h1></div>
        
    <TodoProvider value={{todos , addTodo , deleteTodo , updateTodo , toggleComplete}}>
    <TodoForm/>
    {todos.map((todo)=>(
    <div key={todo.id} className='w-full'>
    <TodoItem todo={todo}/></div>))}
    </TodoProvider></div></div>
     </ThemeProvider>
  )
}
export default App
