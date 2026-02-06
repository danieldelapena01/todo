import { useState } from 'react';

export default function ToDo() {   
    const [taskID, setTaskID] = useState(0);
    const [tasks, setTasks] = useState('');
    const [newTask, setNewTask] = useState([]);

    return (
        <>
            <h1>To-Do List</h1>
            <textarea 
            className='textarea' 
            placeholder='What da dog doin?' 
            value={tasks} 
            onChange={(e) => setTasks(e.target.value)} 
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    setTaskID(taskID + 1);
                    setNewTask([...newTask,
                         {id: taskID + 1, todo: tasks}]);
                    setTasks('');
                }
            }}
            />
                <ul>
                    {newTask.map((task) => (
                        <li key={task.id}>{task.todo}
                            <button onClick={() => setNewTask(newTask.filter((t) => t.id !== task.id))}>Delete</button>
                        </li>
                    ))}
                </ul>
            </>
        );
    }