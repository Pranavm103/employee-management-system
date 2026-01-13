import React, { useState } from 'react';
import { LogOut, Plus, Trash2 } from 'lucide-react';

function AdminDashboard({ currentUser, tasks, users, onLogout, onCreateTask, onDeleteTask }) {
  const [newTask, setNewTask] = useState({ title: '', description: '', assignedTo: '' });
  const [error, setError] = useState('');

  const employees = users.filter(u => u.role === 'employee');

  const handleCreateTask = () => {
    if (!newTask.title || !newTask.assignedTo) {
      setError('Please fill in all required fields');
      return;
    }
    onCreateTask({
      title: newTask.title,
      description: newTask.description,
      assignedTo: parseInt(newTask.assignedTo)
    });
    setNewTask({ title: '', description: '', assignedTo: '' });
    setError('');
  };

  const getEmployeeName = (employeeId) => {
    const employee = users.find(u => u.id === employeeId);
    return employee ? employee.name : 'Unknown';
  };

  return (
    <div className="dashboard">
      <div className="header header-admin">
        <div className="header-content">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="header-subtitle">Welcome, {currentUser.name}</p>
          </div>
          <button onClick={onLogout} className="btn-logout">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p className="stat-number">{tasks.length}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <p className="stat-number stat-pending">
              {tasks.filter(t => t.status === 'pending').length}
            </p>
          </div>
          <div className="stat-card">
            <h3>Completed Tasks</h3>
            <p className="stat-number stat-completed">
              {tasks.filter(t => t.status === 'completed').length}
            </p>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">
            <Plus size={20} />
            Create New Task
          </h2>
          <div className="create-task-form">
            <div className="form-row">
              <div className="form-group">
                <label>Task Title *</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="Enter task title"
                />
              </div>
              <div className="form-group">
                <label>Assign To *</label>
                <select
                  value={newTask.assignedTo}
                  onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                >
                  <option value="">Select Employee</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                rows="3"
                placeholder="Enter task description"
              />
            </div>
            {error && <p className="error-message">{error}</p>}
            <button onClick={handleCreateTask} className="btn-primary">
              Create Task
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>All Tasks</h2>
          </div>
          <div className="card-content">
            {tasks.length === 0 ? (
              <p className="empty-message">No tasks created yet</p>
            ) : (
              <div className="tasks-list">
                {tasks.map(task => (
                  <div key={task.id} className="task-item">
                    <div className="task-content">
                      <div className="task-header">
                        <h3>{task.title}</h3>
                        <button
                          onClick={() => onDeleteTask(task.id)}
                          className="btn-delete"
                          title="Delete task"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <p className="task-description">{task.description}</p>
                      <div className="task-meta">
                        <span><strong>Assigned to:</strong> {getEmployeeName(task.assignedTo)}</span>
                        <span><strong>Created:</strong> {task.createdAt}</span>
                        <span className={`badge badge-${task.status}`}>
                          {task.status === 'completed' ? '✓ Completed' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;