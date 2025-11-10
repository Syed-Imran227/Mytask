
import React, { useState, useMemo } from 'react';
import { Task, TaskStatus } from '../../types';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

const initialTasks: Task[] = [
    { id: '1', title: 'Implement Login Page', description: 'Create the UI and logic for user login.', status: 'done' },
    { id: '2', title: 'Build Dashboard Layout', description: 'Setup the main dashboard layout with sidebar and header.', status: 'in-progress' },
    { id: '3', title: 'Create Task CRUD functionality', description: 'Allow users to create, read, update, and delete tasks.', status: 'todo' },
    { id: '4', title: 'Add responsive design', description: 'Ensure the app works on mobile devices.', status: 'todo' },
];

const Tasks: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');

    const handleAddTask = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const handleDeleteTask = (taskId: string) => {
        setTasks(tasks.filter(task => task.id !== taskId));
    };

    const handleSaveTask = (taskData: Omit<Task, 'id'>) => {
        if (editingTask) {
            setTasks(tasks.map(task => task.id === editingTask.id ? { ...task, ...taskData } : task));
        } else {
            const newTask: Task = { id: Date.now().toString(), ...taskData };
            setTasks([...tasks, newTask]);
        }
        setIsModalOpen(false);
        setEditingTask(null);
    };

    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [tasks, searchTerm, statusFilter]);
    
    const columns: Record<TaskStatus, Task[]> = {
        todo: filteredTasks.filter(t => t.status === 'todo'),
        'in-progress': filteredTasks.filter(t => t.status === 'in-progress'),
        done: filteredTasks.filter(t => t.status === 'done'),
    };

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:w-1/2 lg:w-1/3">
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border dark:border-gray-600 rounded-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value as TaskStatus | 'all')}
                        className="w-full md:w-auto border dark:border-gray-600 rounded-lg py-2 px-3 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="all">All Statuses</option>
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                    <Button onClick={handleAddTask} className="w-full md:w-auto flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Add Task
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(Object.keys(columns) as TaskStatus[]).map(status => (
                    <div key={status} className="bg-gray-200 dark:bg-gray-800/50 rounded-lg p-4">
                        <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-gray-200 capitalize flex items-center">
                           {status === 'todo' && <span className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></span>}
                           {status === 'in-progress' && <span className="w-3 h-3 rounded-full bg-blue-400 mr-2"></span>}
                           {status === 'done' && <span className="w-3 h-3 rounded-full bg-green-400 mr-2"></span>}
                           {status.replace('-', ' ')}
                           <span className="ml-2 text-sm text-gray-500 bg-gray-300 dark:bg-gray-700 rounded-full px-2 py-0.5">{columns[status].length}</span>
                        </h3>
                        <div className="space-y-4">
                            {columns[status].length > 0 ? (
                                columns[status].map(task => (
                                    <TaskItem
                                        key={task.id}
                                        task={task}
                                        onEdit={handleEditTask}
                                        onDelete={handleDeleteTask}
                                    />
                                ))
                            ) : (
                                <p className="text-gray-500 text-center py-4">No tasks in this category.</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingTask ? 'Edit Task' : 'Add New Task'}>
                <TaskForm
                    onSubmit={handleSaveTask}
                    initialData={editingTask}
                />
            </Modal>
        </div>
    );
};

export default Tasks;
