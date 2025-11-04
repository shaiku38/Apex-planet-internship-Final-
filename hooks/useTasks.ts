import { useState, useCallback, useMemo } from 'react';
import { Task, TaskStatus, Priority } from '../types';

const initialTasks: Task[] = [
    { id: '1', title: 'breakfast', description: 'eat healty food', category: 'health', priority: Priority.High, dueDate: new Date('2025-10-24').toISOString().split('T')[0], status: TaskStatus.Pending },
    { id: '2', title: 'Develop Authentication API', description: 'Implement JWT-based authentication endpoints for user registration and login.', category: 'Backend', priority: Priority.High, dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], status: TaskStatus.Pending },
    { id: '3', title: 'Setup CI/CD Pipeline', description: 'Configure GitHub Actions for automated testing and deployment.', category: 'DevOps', priority: Priority.Medium, dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], status: TaskStatus.Pending },
    { id: '4', title: 'Write User Documentation', description: 'Draft the initial version of the user guide for the main features.', category: 'Content', priority: Priority.Low, dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], status: TaskStatus.Pending },
    { id: '5', title: 'Review Q2 Marketing Plan', description: 'Go over the proposed marketing plan for the second quarter and provide feedback.', category: 'Marketing', priority: Priority.Medium, dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], status: TaskStatus.Completed },
];

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'All'>('All');

  const addTask = useCallback((task: Omit<Task, 'id'>) => {
    const newTask: Task = { ...task, id: Date.now().toString() };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  }, []);

  const updateTask = useCallback((updatedTask: Task) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  }, []);
  
  const updateTaskStatus = useCallback((taskId: string, status: TaskStatus) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === taskId ? { ...task, status } : task));
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter(task => filterStatus === 'All' || task.status === filterStatus)
      .filter(task => task.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [tasks, filterStatus, searchTerm]);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.status === TaskStatus.Completed).length,
      inProgress: tasks.filter(t => t.status === TaskStatus.InProgress).length,
      pending: tasks.filter(t => t.status === TaskStatus.Pending).length,
    };
  }, [tasks]);
  
  const categories = useMemo(() => {
    const uniqueCategories = new Set(tasks.map(task => task.category));
    return ['New Category', ...Array.from(uniqueCategories)];
  }, [tasks]);

  return { tasks: filteredTasks, addTask, updateTask, deleteTask, stats, setSearchTerm, setFilterStatus, categories, updateTaskStatus };
};