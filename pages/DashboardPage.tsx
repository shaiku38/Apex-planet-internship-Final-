import React, { useState } from 'react';
import { User, Task, TaskStatus } from '../types';
import { useTasks } from '../hooks/useTasks';
import Header from '../components/Header';
import SummaryCard from '../components/SummaryCard';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { PlusIcon } from '../components/icons/PlusIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { FilterIcon } from '../components/icons/FilterIcon';
import { TrendUpIcon } from '../components/icons/TrendUpIcon';
import { CheckCircleIcon } from '../components/icons/CheckCircleIcon';
import { ClockIcon } from '../components/icons/ClockIcon';
import { ExclamationCircleIcon } from '../components/icons/ExclamationCircleIcon';


interface DashboardPageProps {
  user: User;
  onLogout: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user, onLogout }) => {
  const { tasks, addTask, updateTask, deleteTask, stats, setSearchTerm, setFilterStatus, categories, updateTaskStatus } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (task: Task | Omit<Task, 'id'>) => {
    if ('id' in task) {
      updateTask(task as Task);
    } else {
      addTask(task);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="bg-background min-h-screen">
      <Header user={user} onLogout={onLogout} />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard title="Total Tasks" value={stats.total.toString()} icon={<TrendUpIcon className="w-6 h-6 text-gray-400" />} />
          <SummaryCard title="Completed" value={stats.completed.toString()} icon={<CheckCircleIcon className="w-6 h-6 text-green-500" />} />
          <SummaryCard title="In Progress" value={stats.inProgress.toString()} icon={<ClockIcon className="w-6 h-6 text-blue-500" />} />
          <SummaryCard title="Pending" value={stats.pending.toString()} icon={<ExclamationCircleIcon className="w-6 h-6 text-yellow-500" />} />
        </div>

        <div className="bg-surface rounded-xl border border-stroke p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-1 md:max-w-xs">
              <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-background pl-10 pr-4 py-2 border border-stroke rounded-lg focus:ring-2 focus:ring-brand-purple focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                 <FilterIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                 <select 
                    onChange={(e) => setFilterStatus(e.target.value as TaskStatus | 'All')}
                    className="appearance-none border border-stroke rounded-lg pl-10 pr-4 py-2 bg-background focus:ring-2 focus:ring-brand-purple focus:border-transparent"
                  >
                    <option value="All">All Tasks</option>
                    {Object.values(TaskStatus).map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
              </div>
              <button
                onClick={handleCreateTask}
                className="bg-brand-purple text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple flex items-center gap-2 transition-opacity"
              >
                <PlusIcon className="h-5 w-5" />
                <span>Create Task</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.length > 0 ? (
            tasks.map(task => (
              <TaskCard key={task.id} task={task} onEdit={handleEditTask} onDelete={deleteTask} onStatusChange={updateTaskStatus} />
            ))
          ) : (
            <div className="col-span-full text-center py-16 bg-surface rounded-lg border border-stroke">
                <p className="text-on-surface-secondary">No tasks found. Create a new task to get started!</p>
            </div>
          )}
        </div>
      </main>

      {isModalOpen && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTask}
          task={editingTask}
          categories={categories}
        />
      )}
    </div>
  );
};

export default DashboardPage;