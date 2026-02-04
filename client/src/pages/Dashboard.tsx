import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

interface Task {
    id: string;
    title: string;
    description: string;
    status: string;
}

const Dashboard: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDesc, setNewTaskDesc] = useState('');
    const [user, setUser] = useState<any>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await api.get('/tasks');
            // response.data.data.tasks might be the structure from backend
            setTasks(response.data.data.tasks);
        } catch (error) {
            console.error('Failed to fetch tasks', error);
        }
    };

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/tasks', { title: newTaskTitle, description: newTaskDesc });
            setNewTaskTitle('');
            setNewTaskDesc('');
            fetchTasks();
        } catch (error) {
            console.error('Failed to create task', error);
        }
    };

    const handleDeleteTask = async (id: string) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter((t) => t.id !== id));
        } catch (error) {
            console.error('Failed to delete task', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-4xl">
                <div className="mb-8 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <div className="flex items-center gap-4">
                        {user && <span className="text-gray-600">Welcome, {user.email} ({user.role})</span>}
                        <button
                            onClick={handleLogout}
                            className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                <div className="mb-8 rounded-lg bg-white p-6 shadow-md">
                    <h2 className="mb-4 text-xl font-semibold">Create New Task</h2>
                    <form onSubmit={handleCreateTask} className="flex flex-col gap-4 md:flex-row">
                        <input
                            type="text"
                            placeholder="Task Title"
                            className="flex-1 rounded border px-3 py-2 outline-none focus:border-blue-500"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Description"
                            className="flex-1 rounded border px-3 py-2 outline-none focus:border-blue-500"
                            value={newTaskDesc}
                            onChange={(e) => setNewTaskDesc(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="rounded bg-green-500 px-6 py-2 text-white hover:bg-green-600"
                        >
                            Add Task
                        </button>
                    </form>
                </div>

                <div className="rounded-lg bg-white p-6 shadow-md">
                    <h2 className="mb-4 text-xl font-semibold">Your Tasks</h2>
                    {tasks.length === 0 ? (
                        <p className="text-gray-500">No tasks found. Create one above!</p>
                    ) : (
                        <ul className="space-y-4">
                            {tasks.map((task) => (
                                <li key={task.id} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                                    <div>
                                        <h3 className="font-medium">{task.title}</h3>
                                        <p className="text-sm text-gray-500">{task.description}</p>
                                        <span className="text-xs text-blue-500">{task.status}</span>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteTask(task.id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
