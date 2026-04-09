import React, { useState } from "react";
 
function TaskItem({ task, toggleComplete, deleteTask, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
 
  const handleSave = () => {
    onEdit(task.id, editText);
    setIsEditing(false);
  };
 
  return (
<li className={`task-item ${task.completed ? "is-completed" : ""}`}>
      {isEditing ? (
        /* REDIGERINGSMODUS */
<div className="edit-mode">
<input 
            type="text" 
            value={editText} 
            onChange={(e) => setEditText(e.target.value)} 
          />
<div className="button-group">
<button className="btn-save" onClick={handleSave}>Lagre</button>
<button className="btn-cancel" onClick={() => setIsEditing(false)}>Avbryt</button>
</div>
</div>
      ) : (
        /* VANLIG VISNING */
<div className="view-mode">
<span className={task.completed ? "completed" : ""}>
<strong>{task.text}</strong> {task.date && <small> (Frist: {task.date})</small>}
</span>
<div className="button-group">
<button className="btn-complete" onClick={() => toggleComplete(task.id)}>
              {task.completed ? "Angre" : "Ferdig"}
</button>
<button className="btn-edit" onClick={() => setIsEditing(true)}>Rediger</button>
<button className="btn-delete" onClick={() => deleteTask(task.id)}>Slett</button>
</div>
</div>
      )}
</li>
  );
}
 
export default TaskItem;