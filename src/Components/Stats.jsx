import classes from './Stats.module.css'

function Stats(props){
    const stats =[
            {label: 'Total', value: props.tasks.length, class:classes.totalNum},
            {label:'Done', value:props.tasks.filter(t => t.done).length, class:classes.totalDone},
            {label:'Remaining', value:props.tasks.filter(t => !t.done).length, class:classes.totalRemaining},
        ]
    return(
        <div className={classes.stats}>
            {stats.map((stat)=>(
                <div className={classes.statItem}>
                    <p className={classes.statTitle}>{stat.label}</p>
                    <p className={stat.class}>{stat.value}</p>
                </div>
            ))}
                {/* // <div className={classes.statItem}>
                //     <p className={classes.statTitle}>Done</p>
                //     <p className={classes.totalDone}>2</p>
                // </div>
                // <div className={classes.statItem}>
                //     <p className={classes.statTitle}>Remaining</p>
                //     <p className={classes.totalRemaining}>3</p>
                // </div> */}
            
            </div>
        
    )
}
export default Stats