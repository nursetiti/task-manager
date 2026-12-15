import classes from './TaskList.module.css'
function TaskList(props){
    return(
        <div>
            <div className={classes.taskList}>
                {props.onAddTask.map((task)=>
                    <div key={task.id} className={classes.taskItem}>
                        <input type='checkbox' checked={task.done} onChange={()=>props.onToggle(task.id)}/>
                        <p className={task.done ? classes.completed : ''}>{task.enteredTask}</p>
                        <button onClick={() => props.onDelete(task.id)}>X</button>
                    </div>
                )}
                </div>
        </div>
    )
}
export default TaskList