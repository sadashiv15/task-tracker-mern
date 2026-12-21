import { useRef, useState } from 'react';

function TaskList({ tasks, onUpdateStatus, onDeleteTask }) {
  const [deletingIds, setDeletingIds] = useState(() => new Set());
  const deletingIdsRef = useRef(new Set());

  const handleDelete = async (task) => {
    if (deletingIdsRef.current.has(task._id)) return;
    if (!window.confirm(`Delete "${task.title}"?`)) return;

    deletingIdsRef.current.add(task._id);
    setDeletingIds((current) => new Set(current).add(task._id));
    try {
      await onDeleteTask(task._id);
    } finally {
      deletingIdsRef.current.delete(task._id);
      setDeletingIds((current) => {
        const next = new Set(current);
        next.delete(task._id);
        return next;
      });
    }
  };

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
            <button
              className="btn-delete"
              onClick={() => handleDelete(task)}
              disabled={deletingIds.has(task._id)}
            >
              {deletingIds.has(task._id) ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;