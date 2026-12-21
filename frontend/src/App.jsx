import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const requestSequence = useRef(0);
  const debouncedSearchRef = useRef('');

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const nextSearch = search.trim();
      if (nextSearch !== debouncedSearchRef.current) {
        debouncedSearchRef.current = nextSearch;
        requestSequence.current += 1;
        setLoading(true);
        setError('');
        setDebouncedSearch(nextSearch);
      }
    }, 350);

    return () => window.clearTimeout(timeoutId);
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();
    const currentRequest = ++requestSequence.current;
    const params = {};

    if (filterStatus !== 'All') params.status = filterStatus;
    if (debouncedSearch) params.search = debouncedSearch;

    axios
      .get(API_URL, { params, signal: controller.signal })
      .then((res) => {
        if (currentRequest === requestSequence.current) {
          setTasks(res.data);
        }
      })
      .catch((err) => {
        if (axios.isCancel(err) || currentRequest !== requestSequence.current) return;
        setError('Could not load tasks. Check your connection and try again.');
      })
      .finally(() => {
        if (currentRequest === requestSequence.current) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [filterStatus, debouncedSearch, refreshKey]);

  const refreshTasks = () => {
    requestSequence.current += 1;
    setLoading(true);
    setError('');
    setRefreshKey((key) => key + 1);
  };

  const handleStatusFilterChange = (event) => {
    const nextStatus = event.target.value;
    if (nextStatus === filterStatus) return;

    requestSequence.current += 1;
    setLoading(true);
    setError('');
    setFilterStatus(nextStatus);
  };

  const handleAddTask = async (taskData) => {
    try {
      setError('');
      await axios.post(API_URL, taskData);
      refreshTasks();
      return true;
    } catch {
      setError('Could not add the task. Please try again.');
      return false;
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      setError('');
      await axios.put(`${API_URL}/${id}`, { status: newStatus });
      refreshTasks();
    } catch {
      setError('Could not update the task status. Please try again.');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError('');
      await axios.delete(`${API_URL}/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError('Could not delete the task. Please try again.');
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
        <select value={filterStatus} onChange={handleStatusFilterChange}>
          <option value="All">All Statuses</option>
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      {error && (
        <div className="error-banner" role="alert">
          {error}
        </div>
      )}
      {loading ? (
        <p className="empty-state loading-state" role="status" aria-live="polite">
          Loading tasks...
        </p>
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