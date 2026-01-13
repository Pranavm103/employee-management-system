import React, { useState } from 'react';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users] = useState([
    { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Admin User' },
    { id: 2, username: 'john', password: 'john123', role: 'employee', name: 'John Doe' },
    { id: 3, username: 'jane', password: 'jane123', role: 'employee', name: 'Jane Smith' }
  ]);
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Complete Project Documentation', description: 'Write comprehensive documentation for the new feature', assignedTo: 2, status: 'pending', createdAt: '2026-01-10' },
    { id: 2, title: 'Review Code Changes', description: 'Review pull requests from the development team', assignedTo: 2, status: 'completed', createdAt: '2026-01-09' },
    { id: 3, title: 'Update Database Schema', description: 'Modify database schema for new requirements', assignedTo: 3, status: 'pending', createdAt: '2026-01-11' }
  ]);

  const handleLogin = (username, password) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, error: 'Invalid username or password' };
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleCreateTask = (taskData) => {
    const newTask = {
      id: tasks.length + 1,
      ...taskData,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setTasks([...tasks, newTask]);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleMarkComplete = (taskId) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: 'completed' } : t));
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  if (currentUser.role === 'admin') {
    return (
      <AdminDashboard
        currentUser={currentUser}
        tasks={tasks}
        users={users}
        onLogout={handleLogout}
        onCreateTask={handleCreateTask}
        onDeleteTask={handleDeleteTask}
      />
    );
  }

  return (
    <EmployeeDashboard
      currentUser={currentUser}
      tasks={tasks.filter(t => t.assignedTo === currentUser.id)}
      onLogout={handleLogout}
      onMarkComplete={handleMarkComplete}
    />
  );
}

export default App;