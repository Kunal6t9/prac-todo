import { useState } from "react";

function ToDoList() {

  const [tasks, setTasks] = useState(["Protein Lo","Go for walk","Go gym"]);
  const [newTask,setNewTask] = useState("");

  function handleInputChange(event){
    setNewTask(event.target.value);
  }
  // Add a task
  function addTask(){
    if(newTask.trim() !== ""){
      setTasks(t => [...t, newTask]);
      setNewTask("");
    }else{
      alert("Please add a task");
    }
  }

  // Delete a task
  function deleteTask(index){
    const updatedTask = tasks.filter((elemen,i) => i !== index);
    setTasks(updatedTask);
  }
  
  // Move a task up in the list
  function moveTaskUp(index){
    if(index > 0){
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index-1]] = [updatedTasks[index-1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }

  // Move a task down in the list
  function moveTaskDown(index){
    if(index < tasks.length - 1){
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index+1]] = [updatedTasks[index+1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }
  
  // component render
  return(<div className="todo-list">

    <h1> To-Do list</h1>

    <div>
      <input type="text"
             placeholder="Add a task"
             value={newTask} 
             onChange={handleInputChange}/>
      <button
        className="add-btn"
        onClick={addTask}>
          Add
        </button>
    </div>
  <ol>
    {tasks.map((task,index) => 
      <li key= {index}>

        <span className="text">{task}</span>
        <button
          className="del-btn"
          onClick={() => deleteTask(index)}>
            Delete
        </button>

        <button
          className="move-btn"
          onClick={() => moveTaskUp(index)}>
            MoveUp
        </button>

        <button
          className="move-btn"
          onClick={() => moveTaskDown(index)}>
            MoveDown
        </button>

      </li>
    
    )}
  </ol>

  </div>);
}

export default ToDoList;