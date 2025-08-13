import { useState, useEffect } from 'react'
import Navbar from './Components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";


function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])



  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isComplete: false }])
    setTodo(" ")
    console.log(todo)
    saveToLS()
  }
  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)

    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }
  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isComplete = !newTodos[index].isComplete
    setTodos(newTodos)
    saveToLS()
  }

  return (
    <>
      <Navbar />
      <div className=" mx-3 md:container md:mx-auto p-5 rounded-xl my-4 bg-violet-200 min-h-[80vh] md:w-1/2">
        <div className="heading text-xl font-bold text-center my-3 mb-3"><h1 className='text-violet-800'>Task Manager</h1> Ready to manage your all Task </div>
        <div className="add flex flex-col gap-2 m-2">
          <h2 className="text-lg font-bold">Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='w-full rounded-lg py-2 ' />
          <button onClick={handleAdd} disabled={todo.length <= 3} className='bg-violet-800 hover:bg-violet-950 px-3 py-1 text-white rounded-md m-4 disabled:bg-purple-400 w-auto mx-20 '>Save</button>
        </div>
        <input type="checkbox" checked={showFinished} onChange={toggleFinished} />  Show Finished
        <h2 className='text-lg font-bold my-2'>Your Todo list </h2>
        <div className="todos">
          {todo.length === 0 && <div className='m-5'>No Todo to display </div>}
          {todos.map(item => {
            return (showFinished || !item.isComplete) && < div key={item.id} className="todo flex  justify-between my-2  " >
              <div className='flex gap-6 my-2 '>
                <input name={item.id} className='' onChange={handleCheckbox} type="checkbox" checked={item.isComplete} id="" />
                <div className={item.isComplete ? "line-through" : ""} > {item.todo} </div>
              </div>
              <div className="button flex h-full ">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 px-4 py-2  text-white rounded-md m-2 text-lg font-bold' > <CiEdit /> </button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 px-4 py-2 text-lg text-white rounded-md m-2 ' > <MdDeleteOutline /> </button>
              </div>
            </div>
          })}
        </div>
      </div >
    </>
  )
}

export default App
