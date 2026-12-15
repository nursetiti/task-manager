import { useRef, useState } from 'react'
import Card from '../ui/Card'
import TaskList from './TaskList'
import classes from './TaskManager.module.css'
import Stats from './Stats'

function TaskManager() {
    const taskEnteredRef= useRef()
    const [tasks, setTasks] = useState([])
    function submitHandler(e){
        e.preventDefault()

        
        // console.log(enteredTask)
        const newTaskData = {
            id:Date.now(),
            enteredTask: taskEnteredRef.current.value,
            done:false
        }

        setTasks([...tasks, newTaskData])
        taskEnteredRef.current.value =''


        // return enteredTask
    }
    function toggleHandler(id){
        setTasks(tasks.map(task =>(
            task.id === id? {...task, done: !task.done} : task
        )))
    }
    function deleteHandler(id){
        setTasks(tasks.filter(task =>(
            task.id !=id
        )))
    }

    const [filter, setFilter] = useState('all')

    const visibleTasks = tasks.filter(task =>{
        if(filter === 'all'){
            return true;
        }
        if(filter === 'active'){
            return !task.done
        }
        if(filter === 'done'){
            return task.done
        }
    })
    return (
        <div className={classes.page}>
            <h1 className={classes.workspace}>MY WORKSPACE</h1>

            <Card>
                <div className={classes.cardHeader}>
                    <p className={classes.taskP}>My tasks</p>
                    <p className={classes.taskText}>Stay on top of what matters</p>
                </div>

                <Stats tasks={tasks}/>

                <form className={classes.form} onSubmit={submitHandler}>
                    
                    <input type='text' placeholder='Add a new task' id="" ref={taskEnteredRef}/>
                    <button>Add</button>
                </form>

                <div className={classes.filters}>
                    <button onClick={() => setFilter('all')}>All</button>
                    <button onClick={() => setFilter('active')}>Active</button>
                    <button onClick={() => setFilter('done')}>Done</button>
                </div>
                <TaskList onAddTask={visibleTasks} onToggle={toggleHandler} onDelete={deleteHandler}/>
            </Card>
        </div>
    )
}

export default TaskManager