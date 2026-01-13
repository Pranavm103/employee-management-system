import React from 'react';
import { LogOut, Clock, CheckCircle } from 'lucide-react';

function EmployeeDashboard({ currentUser, tasks, onLogout, onMarkComplete }) {
  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div className="dashboard">
      <div className="header header-employee">
        <div className="header-content">
          <div>
            <h1>Employee Dashboard</h1>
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
            <h3>My Tasks</h3>
            <p className="stat-number">{tasks.length}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p className="stat-number stat-pending">{pendingTasks.length}</p>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <p className="stat-number stat-completed">{completedTasks.length}</p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <Clock size={20} className="icon-pending" />
            <h2>Pending Tasks</h2>
          </div>
          <div className="card-content">
            {pendingTasks.length === 0 ? (
              <p className="empty-message">No pending tasks</p>
            ) : (
              <div className="tasks-list">
                {pendingTasks.map(task => (
                  <div key={task.id} className="task-item">
                    <div className="task-content">
                      <h3>{task.title}</h3>
                      <p className="task-description">{task.description}</p>
                      <p className="task-date">Created: {task.createdAt}</p>
                    </div>
                    <button
                      onClick={() => onMarkComplete(task.id)}
                      className="btn-complete"
                    >
                      <CheckCircle size={16} />
                      Mark Complete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <CheckCircle size={20} className="icon-completed" />
            <h2>Completed Tasks</h2>
          </div>
          <div className="card-content">
            {completedTasks.length === 0 ? (
              <p className="empty-message">No completed tasks yet</p>
            ) : (
              <div className="tasks-list">
                {completedTasks.map(task => (
                  <div key={task.id} className="task-item task-completed">
                    <div className="task-content">
                      <h3>{task.title}</h3>
                      <p className="task-description">{task.description}</p>
                      <div className="task-meta">
                        <span className="badge badge-completed">✓ Completed</span>
                        <span className="task-date">Created: {task.createdAt}</span>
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

export default EmployeeDashboard;