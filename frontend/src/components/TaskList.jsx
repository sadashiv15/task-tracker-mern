function TaskList({ tasks, onUpdateStatus, onDeleteTask }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks found. Add one above to get started!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className={`task-card priority-${task.priority.toLowerCase()}`}>
          <div className="task-header">
            <h3>{task.title}</h3>
            <span className={`badge badge-${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>
          </div>
          {task.description && <p className="task-desc">{task.description}</p>}
          <div className="task-actions">
            <select
              value={task.status}
              onChange={(e) => onUpdateStatus(task._id, e.target.value)}
            >
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            <button className="btn-delete" onClick={() => onDeleteTask(task._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;