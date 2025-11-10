
import React from 'react';
import { Task } from '../../types';

interface TaskItemProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (taskId: string) => void;
}

const statusStyles: { [key in Task['status']]: { bg: string, text: string, border: string } } = {
    'todo': { bg: 'bg-yellow-100 dark:bg-yellow-900/50', text: 'text-yellow-800 dark:text-yellow-300', border: 'border-yellow-400' },
    'in-progress': { bg: 'bg-blue-100 dark:bg-blue-900/50', text: 'text-blue-800 dark:text-blue-300', border: 'border-blue-400' },
    'done': { bg: 'bg-green-100 dark:bg-green-900/50', text: 'text-green-800 dark:text-green-300', border: 'border-green-400' },
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
    const style = statusStyles[task.status];

    return (
        <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border-l-4 ${style.border}`}>
            <div className="flex justify-between items-start">
                <h4 className="font-bold text-gray-900 dark:text-white">{task.title}</h4>
                <div className="flex-shrink-0 relative group">
                    <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                    </button>
                     <div className="absolute right-0 mt-2 w-28 bg-white dark:bg-gray-900 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                        <button onClick={() => onEdit(task)} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">Edit</button>
                        <button onClick={() => onDelete(task.id)} className="flex items-center w-full px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800">Delete</button>
                    </div>
                </div>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{task.description}</p>
            <div className="mt-4">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${style.bg} ${style.text}`}>
                    {task.status.replace('-', ' ')}
                </span>
            </div>
        </div>
    );
};

export default TaskItem;
