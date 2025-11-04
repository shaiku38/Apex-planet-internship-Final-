import React, { useState, useEffect, useCallback } from 'react';
import { Task, Priority, TaskStatus } from '../types';
import { generateTaskDescription } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';
import { XIcon } from './icons/XIcon';
import { CalendarIcon } from './icons/CalendarIcon';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task | Omit<Task, 'id'>) => void;
  task: Task | null;
  categories: string[];
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, task, categories }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    newCategory: '',
    priority: Priority.Medium,
    dueDate: new Date().toISOString().split('T')[0],
    status: TaskStatus.Pending,
  });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        category: task.category,
        newCategory: '',
        priority: task.priority,
        dueDate: new Date(task.dueDate).toISOString().split('T')[0],
        status: task.status,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: categories.length > 1 ? categories.find(c => c !== 'New Category') || 'New Category' : 'New Category',
        newCategory: '',
        priority: Priority.Medium,
        dueDate: new Date().toISOString().split('T')[0],
        status: TaskStatus.Pending,
      });
    }
  }, [task, isOpen, categories]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateDescription = useCallback(async () => {
    if (!formData.title) return;
    setIsGenerating(true);
    const description = await generateTaskDescription(formData.title);
    setFormData(prev => ({ ...prev, description }));
    setIsGenerating(false);
  }, [formData.title]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalCategory = formData.category === 'New Category' ? formData.newCategory : formData.category;
    if (!finalCategory) {
      // Simple validation feedback
      const newCategoryInput = document.getElementById('newCategory');
      if(newCategoryInput) {
        newCategoryInput.focus();
        newCategoryInput.setAttribute('style', 'border-color: red');
      }
      return;
    }

    const taskData = { ...formData, category: finalCategory };
    delete (taskData as any).newCategory;

    if (task) {
      onSave({ ...task, ...taskData });
    } else {
      onSave(taskData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-surface rounded-xl shadow-2xl w-full max-w-lg max-h-full overflow-y-auto" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-6 sm:p-8">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-bold text-on-surface">{task ? 'Edit Task' : 'Create New Task'}</h2>
                <p className="text-sm text-on-surface-secondary">Add a new task to your workflow</p>
              </div>
              <button type="button" onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
                <XIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-5">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-on-surface-secondary mb-1">Task Title</label>
                <input type="text" name="title" id="title" placeholder="e.g. Design the new landing page" value={formData.title} onChange={handleChange} className="w-full border border-stroke rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-purple focus:border-transparent" required />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="description" className="block text-sm font-medium text-on-surface-secondary">Description</label>
                  <button
                      type="button"
                      onClick={handleGenerateDescription}
                      disabled={isGenerating || !formData.title}
                      className="flex items-center gap-1.5 text-xs text-brand-purple font-semibold px-2 py-1 rounded-md hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                      {isGenerating ? (
                          <div className="w-4 h-4 border-2 border-brand-purple border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                          <SparklesIcon className="w-4 h-4" />
                      )}
                      <span>AI Generate</span>
                  </button>
                </div>
                <textarea name="description" id="description" placeholder="Add a detailed description..." value={formData.description} onChange={handleChange} rows={3} className="w-full border border-stroke rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-purple focus:border-transparent resize-none"></textarea>
              </div>
              
              <div>
                  <label htmlFor="category" className="block text-sm font-medium text-on-surface-secondary mb-1">Category</label>
                  <select name="category" id="category" value={formData.category} onChange={handleChange} className="w-full border border-stroke rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-purple focus:border-transparent">
                      {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
              </div>
              {formData.category === 'New Category' && (
                  <div>
                      <label htmlFor="newCategory" className="block text-sm font-medium text-on-surface-secondary mb-1">New Category Name</label>
                      <input type="text" name="newCategory" id="newCategory" value={formData.newCategory} onChange={handleChange} placeholder="e.g., Marketing" className="w-full border border-stroke rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-purple focus:border-transparent" required />
                  </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="priority" className="block text-sm font-medium text-on-surface-secondary mb-1">Priority</label>
                  <select name="priority" id="priority" value={formData.priority} onChange={handleChange} className="w-full border border-stroke rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-purple focus:border-transparent">
                    {Object.values(Priority).map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className="relative">
                  <label htmlFor="dueDate" className="block text-sm font-medium text-on-surface-secondary mb-1">Due Date</label>
                  <input type="date" name="dueDate" id="dueDate" value={formData.dueDate} onChange={handleChange} className="w-full border border-stroke rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-purple focus:border-transparent" required />
                  <CalendarIcon className="absolute right-3 top-9 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-background px-6 py-4 flex justify-end">
            <button type="submit" className="bg-brand-dark text-white font-semibold py-2.5 px-6 rounded-lg shadow-sm hover:bg-brand-dark-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-dark transition-colors">
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
