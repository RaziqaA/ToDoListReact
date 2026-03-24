import React , {useState} from 'react';
function ToDoList () {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState ("");

    function handleInputChange(event) {
        setNewTask(event.target.value);

    }
    function addTask () {
        if(newTask.trim() !== ""){
        setTasks(t => [...t , newTask]);
      
        setNewTask("");
    
    }}
    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i ) => i !== index); /* index is the position of the task the user wants to delete
       _(underscoreis  the actual task text like "Eat Breakfast" we don't need it so we use _ to ignore it 
       i → the position of each task as filter loops through
       i !== index → keep every task whose position is NOT equal to the one we want to delete*/
        setTasks(updatedTasks);


    }
    function moveTaskUp(index) {
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index -1]] = [updatedTasks[index-1], updatedTasks[index]];
            setTasks(updatedTasks); /* checking for the condition if there is more than 1 element then we swap */
        }

    }
    function moveTaskDown(index){
         if(index < tasks.length -1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks); /* checking for the condition if there is more than 1 element then we swap */
        }

    }

    return (
        <div className = "to-do-list">
            <h1>To-Do-List</h1>
            <div>
                <input type = "text"placeholder = "Enter a task" value = {newTask}
                onChange = {handleInputChange} />
                <button className = "add-button" onClick = {addTask}>Add</button>
                <div style={{textAlign: "center", display: "flex", justifyContent: "center"}}>
                <ol>
                    {tasks.map((task, index) => <li key = {index}>
                        <span className = "text">{task}</span>
                            <button className = "delete-button" onClick = { () =>deleteTask(index)} >Delete</button>
                             <button className = "move-button" onClick = { () =>moveTaskUp(index)} >TaskUp</button>
                             <button className = "move-button" onClick = { () =>moveTaskDown(index)} >TaskDown</button>
                             
                

                    </li>)}
                </ol>
                </div>
            </div>

        
        
        
        
        
        
        
        
        </div>

    );

}
export default ToDoList