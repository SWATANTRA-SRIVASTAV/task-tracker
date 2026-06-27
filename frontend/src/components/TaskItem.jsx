const statusLabels = {
  pending: 'Pending',
  'in-progress': 'In progress',
  completed: 'Completed',
};

const formatDate = (dateString) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  const dueDate = formatDate(task.dueDate);
  const isOverdue =
    task.dueDate && task.status !== 'completed' && new Date(task.dueDate) < new Date();

  return (
    <div className={`task-card task-card--${task.priority}`}>
      <div className="task-card__header">
        <h3>{task.title}</h3>
        <span className={`badge badge--${task.priority}`}>{task.priority}</span>
      </div>

      {task.description && <p className="task-card__description">{task.description}</p>}

      <div className="task-card__meta">
        {dueDate && (
          <span className={`task-card__due ${isOverdue ? 'task-card__due--overdue' : ''}`}>
            Due {dueDate}
          </span>
        )}
      </div>

      <div className="task-card__footer">
        <select
          className={`status-select status-select--${task.status}`}
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option value="pending">{statusLabels.pending}</option>
          <option value="in-progress">{statusLabels['in-progress']}</option>
          <option value="completed">{statusLabels.completed}</option>
        </select>

        <div className="task-card__actions">
          <button className="icon-btn" onClick={() => onEdit(task)} aria-label="Edit task">
            Edit
          </button>
          <button
            className="icon-btn icon-btn--danger"
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
