import { useState, useEffect, useCallback } from 'react';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import Toast from './components/Toast';
import * as taskApi from './api/taskApi';

const defaultFilters = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'newest',
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(defaultFilters);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.sortBy !== 'newest') params.sortBy = filters.sortBy;

      const response = await taskApi.fetchTasks(params);
      setTasks(response.data.data);
    } catch (error) {
      showToast('Could not load tasks. Check if the server is running.', 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeoutId = setTimeout(loadTasks, 300);
    return () => clearTimeout(timeoutId);
  }, [loadTasks]);

  const handleAddClick = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleFormCancel = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingTask) {
        const response = await taskApi.updateTask(editingTask._id, formData);
        setTasks((prev) =>
          prev.map((task) => (task._id === editingTask._id ? response.data.data : task))
        );
        showToast('Task updated successfully');
      } else {
        const response = await taskApi.createTask(formData);
        setTasks((prev) => [response.data.data, ...prev]);
        showToast('Task added successfully');
      }
      setIsFormOpen(false);
      setEditingTask(null);
    } catch (error) {
      const message = error.response?.data?.message || 'Something went wrong. Please try again.';
      showToast(message, 'error');
    }
  };

  const handleDelete = async (taskId) => {
    const confirmed = window.confirm('Delete this task? This cannot be undone.');
    if (!confirmed) return;

    try {
      await taskApi.deleteTask(taskId);
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
      showToast('Task deleted');
    } catch (error) {
      showToast('Could not delete the task', 'error');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const response = await taskApi.updateTask(taskId, { status: newStatus });
      setTasks((prev) =>
        prev.map((task) => (task._id === taskId ? response.data.data : task))
      );
    } catch (error) {
      showToast('Could not update the task status', 'error');
    }
  };

  const taskCounts = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  return (
    <div className="app">
      <header className="app__header">
        <div>
          <h1>Task Tracker</h1>
          <p className="app__subtitle">
            {taskCounts.completed} of {taskCounts.total} tasks completed
          </p>
        </div>
      </header>

      <main className="app__main">
        <FilterBar filters={filters} onFilterChange={setFilters} onAddClick={handleAddClick} />

        <TaskList
          tasks={tasks}
          loading={loading}
          onEdit={handleEditClick}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      </main>

      {isFormOpen && (
        <div className="modal-overlay" onClick={handleFormCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <TaskForm
              initialData={editingTask}
              onSubmit={handleFormSubmit}
              onCancel={handleFormCancel}
            />
          </div>
        </div>
      )}

      <Toast
        message={toast?.message}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
}

export default App;
