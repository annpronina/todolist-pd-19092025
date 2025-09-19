import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [task, setTask] = useState("No tasks yet")

  return (
    <>
    <h1>ToDo List</h1>
      <input type="text" placeholder='What needs to be done?' />
      <button onClick={setTask}>Add</button>

      <p>No tasks yet - add one above!</p>
      
    </>
  )
}

export default App
