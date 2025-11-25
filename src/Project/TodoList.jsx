import React, { useState } from 'react'

const TodoList = () => {
    const [text, setText] = useState("");
    const [task, setTask] = useState([]);
   

    function addTask (e) {
      e.preventDefault() 
      if (text.trim() === "") return;
      setTask([...task, text])
      setText("");
    }

    function DelBtn (indexToDelete) {
      const newTask = task.filter((__, index) => index !==indexToDelete)
      setTask(newTask)
    }
  return (
    <div>
     <h2>Todo List</h2>
     <input type="text" 
      value={text}
       placeholder='Enter task'
       onChange={(e) => setText(e.target.value)}
     />
     <button onClick={addTask}>Add Task</button>

     {task.map((item, index) => (
      <ul>
        <li key={index}>
          {item}
          <button onClick={() => DelBtn(index)}>Delete</button>
        </li>
      </ul>
     ))}
    </div>
  )
}

export default TodoList