import React, { createContext, useState, useContext, useCallback } from 'react';
import api from '../config/api';

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    projectId: null,
    status: null,
    priority: null,
    search: ''
  });

  // PROYECTOS
  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/projects');
      setProjects(response.data.data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch projects'
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const createProject = async (projectData) => {
    try {
      const response = await api.post('/projects', projectData);
      setProjects((prev) => [response.data.data, ...prev]);
      return { success: true, data: response.data.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create project'
      };
    }
  };

  const updateProject = async (projectId, projectData) => {
    try {
      const response = await api.put(`/projects/${projectId}`, projectData);
      setProjects((prev) =>
        prev.map((p) => (p.id === projectId ? response.data.data : p))
      );
      return { success: true, data: response.data.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update project'
      };
    }
  };

  const deleteProject = async (projectId) => {
    try {
      await api.delete(`/projects/${projectId}`);
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
      setTasks((prev) => prev.filter((t) => t.projectId !== projectId));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete project'
      };
    }
  };

  // TAREAS
  const fetchTasks = useCallback(async (queryParams = {}) => {
    setLoading(true);
    try {
      const params = { ...filters, ...queryParams };
      const response = await api.get('/tasks', { params });
      setTasks(response.data.data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch tasks'
      };
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchMyTasks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/tasks/my-tasks');
      setTasks(response.data.data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch tasks'
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (taskData) => {
    try {
      const response = await api.post('/tasks', taskData);
      setTasks((prev) => [response.data.data, ...prev]);
      return { success: true, data: response.data.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create task'
      };
    }
  };

  const updateTask = async (taskId, taskData) => {
    try {
      const response = await api.put(`/tasks/${taskId}`, taskData);
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? response.data.data : t))
      );
      return { success: true, data: response.data.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update task'
      };
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete task'
      };
    }
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const value = {
    projects,
    tasks,
    loading,
    filters,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
    fetchTasks,
    fetchMyTasks,
    createTask,
    updateTask,
    deleteTask,
    updateFilters
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};