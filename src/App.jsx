import { useState, useEffect } from 'react'

import './App.css'

 function createTask(){
     if (!taskName.trim()) return; 
      setTask([...task, { name: task, status: false }]);
      setTaskName(""); 

  const [task, setTask] = useState("No tasks yet - add one above!")
  const [taskName, setTaskName] = useState("");

  useEffect(() => {
    setTask() ;
    }, [task]);

  // setTask(`${task.title}`)
    return (
    <>
    <h1>ToDo List</h1>
      <input type="text" placeholder='What needs to be done?' />
      <button onChange={createTask}>Add</button>

    <p>{task}</p>
    <button onClick={deleteTask}>x</button>
  
    </>
  )
}

function deleteTask() {

}
    
  
export default createTask
