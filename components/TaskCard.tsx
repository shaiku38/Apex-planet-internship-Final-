import React from 'react';
import { Task, Priority, TaskStatus } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { FlagIcon } from './icons/FlagIcon';
import { TagIcon } from './icons/TagIcon';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
}

const priorityClasses: Record<Priority, { bg: string; text: string; icon: string }> = {
  [Priority.Low]: { bg: 'bg-blue-100', text: 'text-blue-700', icon: 'text-blue-500' },
  [Priority.Medium]: { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: 'text-yellow-500' },
  [Priority.High]: { bg: 'bg-red-100', text: 'text-red-700', icon: 'text-red-500' },
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const priorityStyle = priorityClasses[task.priority];

  return (
    <div className="bg-surface rounded-xl border border-stroke p-5 flex flex-col justify-between transition-shadow hover:shadow-lg">
      <div>
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-bold text-lg text-on-surface pr-2 cursor-pointer" onClick={() => onEdit(task)}>{task.title}</h3>
          <button onClick={() => onDelete(task.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors" aria-label="Delete task">
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
        <p className="text-sm text-on-surface-secondary mb-4">{task.description}</p>
        <div className="flex items-center space-x-2 mb-4">
          <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md ${priorityStyle.bg} ${priorityStyle.text}`}>
             <FlagIcon className={`w-3.5 h-3.5 ${priorityStyle.icon}`} />
             {task.priority}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md bg-gray-100 text-gray-700">
             <TagIcon className="w-3.5 h-3.5 text-gray-500" />
             {task.category}
          </div>
        </div>
      </div>
      <div className="border-t border-stroke pt-4">
        <div className="flex justify-between items-center">
          <div>
            <label htmlFor={`status-${task.id}`} className="sr-only">Status</label>
            <select
                id={`status-${task.id}`}
                value={task.status}
                onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
                className="text-sm font-medium border border-stroke rounded-lg px-3 py-1.5 bg-background focus:ring-2 focus:ring-brand-purple focus:border-transparent w-full"
            >
              {Object.values(TaskStatus).map(status => (
                  <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          <span className="text-xs text-on-surface-secondary">
            Created: {new Date(task.dueDate).toLocaleDateString(undefined, { month: '2-digit', day: '2-digit', year: 'numeric' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
