import { useState, useEffect, useRef } from 'react'
import Navbar from './components/navbar'
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';

function App() { 
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)
  const inputRef = useRef(null)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos")) 
      setTodos(todos)
    }
  }, [])
  
  const saveToLS = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  
  const handleEdit = (e, id) => { 
    let t = todos.find(i => i.id === id) 
    setTodo(t.todo)
    let newTodos = todos.filter(item => item.id !== id); 
    setTodos(newTodos) 
    saveToLS(newTodos)
    
    // Focus the input box after editing
    setTimeout(() => {
        if(inputRef.current) inputRef.current.focus();
    }, 50);
  }

  const handleDelete = (e, id) => {  
    let newTodos = todos.filter(item => item.id !== id); 
    setTodos(newTodos) 
    saveToLS(newTodos)
  }

  const handleAdd = () => {
    if (todo.trim().length <= 3) return;
    const newTodos = [...todos, {id: uuidv4(), todo: todo.trim(), isCompleted: false}];
    setTodos(newTodos)
    setTodo("") 
    saveToLS(newTodos)
  }
  
  const handleChange = (e) => { 
    setTodo(e.target.value)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && todo.trim().length > 3) {
      handleAdd();
    }
  }

  const handleCheckbox = (e) => { 
    let id = e.target.name;  
    let index = todos.findIndex(item => item.id === id); 
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS(newTodos)
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-slate-200 font-sans pb-10">
      <Navbar /> 
      <main className="container mx-auto my-12 rounded-3xl p-6 sm:p-10 bg-white/5 backdrop-blur-xl shadow-2xl min-h-[80vh] w-[95%] sm:w-4/5 max-w-3xl ring-1 ring-white/10">
        <h1 className='font-extrabold text-center text-4xl mb-8 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400'>
          Manage your tasks efficiently
        </h1>
        
        <div className="addTodo my-6 flex flex-col gap-4">
          <h2 className='text-xl font-semibold text-purple-200'>Add a Todo</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              ref={inputRef}
              onChange={handleChange} 
              onKeyDown={handleKeyDown}
              value={todo} 
              type="text" 
              placeholder="What needs to be done?"
              className='w-full rounded-2xl px-5 py-3 bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all text-white placeholder:text-gray-400 shadow-inner' 
            />
            <button 
              onClick={handleAdd} 
              disabled={todo.trim().length <= 3} 
              className='bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 active:scale-95 disabled:opacity-50 disabled:active:scale-100 rounded-2xl px-8 py-3 font-bold text-white shadow-lg transition-all duration-200 flex-shrink-0'>
              Save
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-3 my-6 text-slate-300">
          <div className="relative flex items-center justify-center w-5 h-5">
            <input 
              className='peer w-full h-full cursor-pointer rounded transition-all appearance-none border-2 border-white/20 checked:bg-purple-500 checked:border-purple-500' 
              id='show' 
              onChange={toggleFinished} 
              type="checkbox" 
              checked={showFinished} 
            /> 
            <svg 
              className="absolute pointer-events-none hidden peer-checked:block w-3.5 h-3.5 text-white" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <label className='font-medium cursor-pointer select-none text-lg' htmlFor="show">Show Finished</label> 
        </div>
        
        <div className='h-[1px] bg-white/10 w-full mx-auto my-8 rounded-full'></div>
        
        <h2 className='text-2xl font-bold text-purple-200 mb-6'>Your Todos</h2>
        
        <div className="todos flex flex-col gap-4">
          {todos.length === 0 && (
            <div className='flex flex-col items-center justify-center p-10 opacity-50 space-y-4 transition-all'>
              <svg className="w-20 h-20 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              <div className='text-2xl font-semibold'>No tasks currently</div>
              <div className='text-sm uppercase tracking-widest'>Get highly productive today!</div>
            </div>
          )}
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && (
              <div key={item.id} className="todo flex items-center justify-between bg-white/5 border border-white/5 hover:border-white/20 p-4 rounded-2xl transition-all duration-300 hover:shadow-lg group">
                <div className='flex items-center gap-4 flex-1 overflow-hidden'> 
                  <div className="relative flex justify-center items-center w-6 h-6 flex-shrink-0">
                    <input 
                       name={item.id} 
                       onChange={handleCheckbox} 
                       type="checkbox" 
                       checked={item.isCompleted} 
                       className="peer w-full h-full cursor-pointer transition-all appearance-none border-2 border-white/20 rounded-md checked:bg-pink-500 checked:border-pink-500"
                    />
                    <svg 
                      className="absolute pointer-events-none hidden peer-checked:block w-4 h-4 text-white hover:scale-105" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor" 
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className={`text-lg transition-all duration-300 break-words flex-1 pr-4 max-w-[80vw] ${item.isCompleted ? "line-through text-gray-400 opacity-60" : "text-white"}`}>
                     {item.todo}
                  </div>
                </div>
                <div className="buttons flex items-center gap-2 flex-shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                  <button 
                     onClick={(e) => handleEdit(e, item.id)} 
                     className='bg-white/10 hover:bg-purple-600 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] p-3 text-sm font-bold text-white rounded-xl transition-all active:scale-90'>
                       <FaEdit size={18} />
                  </button>
                  <button 
                     onClick={(e) => {handleDelete(e, item.id)}} 
                     className='bg-white/10 hover:bg-red-600 hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] p-3 text-sm font-bold text-white rounded-xl transition-all active:scale-90'>
                      <AiFillDelete size={18} />
                  </button>
                </div> 
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}

export default App