import { useEffect, useState } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (filterStatus !== 'All') params.status = filterStatus;
      if (search.trim()) params.search = search.trim();

      const res = await axios.get(API_URL, { params });
      setTasks(res.data);
    } catch (err) {
      setError('Could not load tasks. Make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filterStatus, search]);

  const handleAddTask = async (taskData) => {
    try {
      setError('');
      await axios.post(API_URL, taskData);
      await fetchTasks();
    } catch (err) {
      setError('Failed to add task.');
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      setError('');
      await axios.put(`${API_URL}/${id}`, { status: newStatus });
      await fetchTasks();
    } catch (err) {
      setError('Failed to update task status.');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError('');
      await axios.delete(`${API_URL}/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  return (
    <div className="container">
      <header>
        <h1>MERN Task Tracker</h1>
        <p>Plan, prioritize, and track your tasks in real time.</p>
      </header>

      <TaskForm onAddTask={handleAddTask} />

      <div className="controls">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      {error && <div className="error-banner">{error}</div>}
      {loading ? (
        <p className="empty-state">Loading tasks...</p>
      ) : (
        <TaskList
          tasks={tasks}
          onUpdateStatus={handleUpdateStatus}
          onDeleteTask={handleDeleteTask}
        />
      )}
    </div>
  );
}

export default App;