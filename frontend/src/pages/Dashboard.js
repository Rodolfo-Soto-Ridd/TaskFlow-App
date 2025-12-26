import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTask } from '../contexts/TaskContext';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const { projects, tasks, fetchProjects, fetchTasks, loading } = useTask();
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    urgentTasks: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    calculateStats();
    // eslint-disable-next-line
  }, [projects, tasks]);

  const loadData = async () => {
    await fetchProjects();
    await fetchTasks();
  };

  const calculateStats = () => {
    const totalProjects = projects.length;
    const activeProjects = projects.filter(p => p.status === 'active').length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const pendingTasks = tasks.filter(t => ['todo', 'in-progress'].includes(t.status)).length;
    const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'done').length;

    setStats({
      totalProjects,
      activeProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      urgentTasks
    });
  };

  const getStatusBadgeClass = (status) => {
    const badges = {
      'todo': 'badge-gray',
      'in-progress': 'badge-primary',
      'review': 'badge-warning',
      'done': 'badge-success',
      'cancelled': 'badge-danger'
    };
    return badges[status] || 'badge-gray';
  };

  const getPriorityBadgeClass = (priority) => {
    const badges = {
      'low': 'badge-gray',
      'medium': 'badge-primary',
      'high': 'badge-warning',
      'urgent': 'badge-danger'
    };
    return badges[priority] || 'badge-gray';
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user?.firstName || user?.username}! 👋</h1>
            <p>Here's what's happening with your projects today.</p>
          </div>
          <div className="dashboard-actions">
            <button
              className="btn btn-outline"
              onClick={() => navigate('/projects')}
            >
              View All Projects
            </button>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/projects')}
            >
              + New Project
            </button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📁</div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalProjects}</div>
              <div className="stat-label">Total Projects</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon active">🚀</div>
            <div className="stat-content">
              <div className="stat-value">{stats.activeProjects}</div>
              <div className="stat-label">Active Projects</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">
                {stats.completedTasks}/{stats.totalTasks}
              </div>
              <div className="stat-label">Tasks Completed</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon urgent">🔥</div>
            <div className="stat-content">
              <div className="stat-value">{stats.urgentTasks}</div>
              <div className="stat-label">Urgent Tasks</div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recent Projects</h2>
              <button
                className="btn btn-sm btn-outline"
                onClick={() => navigate('/projects')}
              >
                View All
              </button>
            </div>
            <div className="projects-list">
              {projects.slice(0, 5).map((project) => (
                <div
                  key={project.id}
                  className="project-item"
                  onClick={() => navigate(`/projects/${project.id}`)}
                >
                  <div className="project-color" style={{ backgroundColor: project.color }}></div>
                  <div className="project-info">
                    <h3>{project.name}</h3>
                    <p>{project.description || 'No description'}</p>
                    <div className="project-meta">
                      <span className={`badge ${getStatusBadgeClass(project.status)}`}>
                        {project.status}
                      </span>
                      <span className={`badge ${getPriorityBadgeClass(project.priority)}`}>
                        {project.priority}
                      </span>
                      {project.taskStats && (
                        <span className="task-count">
                          {project.taskStats.done}/{project.taskStats.total} tasks
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {projects.length === 0 && (
                <div className="empty-state">
                  <p>No projects yet. Create your first project!</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate('/projects')}
                  >
                    Create Project
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recent Tasks</h2>
              <button
                className="btn btn-sm btn-outline"
                onClick={() => navigate('/tasks')}
              >
                View All
              </button>
            </div>
            <div className="tasks-list">
              {tasks.slice(0, 8).map((task) => (
                <div key={task.id} className="task-item">
                  <div className="task-info">
                    <h4>{task.title}</h4>
                    {task.project && (
                      <span className="task-project">{task.project.name}</span>
                    )}
                  </div>
                  <div className="task-badges">
                    <span className={`badge ${getStatusBadgeClass(task.status)}`}>
                      {task.status}
                    </span>
                    <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))}

              {tasks.length === 0 && (
                <div className="empty-state">
                  <p>No tasks yet. Start by creating a project!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;