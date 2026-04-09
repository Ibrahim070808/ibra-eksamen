import React from "react";

import TaskItem from "./taskitem";
 
function TaskList({ tasks, toggleComplete, deleteTask, onEdit }) {

  return (
<ul>

      {tasks.map((task) => (
<TaskItem

          key={task.id}

          task={task}

          toggleComplete={toggleComplete}

          deleteTask={deleteTask}

          onEdit={onEdit} 

        />

      ))}
</ul>

  );

}
 
export default TaskList;
 