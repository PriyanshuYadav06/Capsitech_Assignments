import { nanoid } from 'nanoid';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const CreateTicket = ({ setTickets, isDark }) => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Low');
    const [titleError, setTitleError] = useState('');
    const [descriptionError, setDescriptionError] = useState('');

    const darkMode = isDark === "true"; // convert string to boolean

    const handleSubmit = (e) => {
        e.preventDefault();
        let isValid = true;

        if (title.trim() === '') {
            isValid = false;
            setTitleError('Please enter a title');
        } else {
            setTitleError('');
        }

        if (description.trim() === '') {
            isValid = false;
            setDescriptionError('Please enter a description');
        } else {
            setDescriptionError('');
        }

        if (isValid) {
            const newTicket = {
                id: `TICK-${nanoid(6)}`,
                title,
                description,
                priority,
                status: 'Open',
                createdAt: new Date().toISOString(),
            };
            setTickets(prev => [...prev, newTicket]);
            navigate('/');
            toast.success(`Ticket "${title}" created successfully!`);
        }
    };

    return (
        <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-slate-100 text-gray-900'}`}>
            <button
                className={`m-3.5 font-semibold px-4 py-2 rounded-lg shadow transition-colors duration-300 cursor-pointer ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-100' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                onClick={() => navigate('/')}
            >
                Back to Dashboard
            </button>

            <div className={`p-6 md:p-8 rounded-lg shadow-lg max-w-2xl mx-auto transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h1 className={`text-3xl font-bold mb-6 transition-colors duration-300 ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>Create New Ticket</h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="title" className={`block font-semibold mb-2 ${darkMode ? 'text-gray-100' : 'text-gray-700'}`}>Title</label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className={`w-full p-2 border rounded shadow-sm transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-white border-gray-300 text-gray-900'}`}
                        />
                        <p className="text-red-600 mt-0.5">{titleError}</p>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="description" className={`block font-semibold mb-2 ${darkMode ? 'text-gray-100' : 'text-gray-700'}`}>Description</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className={`w-full p-2 border rounded shadow-sm h-32 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-white border-gray-300 text-gray-900'}`}
                        />
                        <p className="text-red-600 mt-0.5">{descriptionError}</p>
                    </div>

                    <div className="mb-6">
                        <label htmlFor="priority" className={`block font-semibold mb-2 ${darkMode ? 'text-gray-100' : 'text-gray-700'}`}>Priority</label>
                        <select
                            id="priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className={`w-full p-2 border rounded shadow-sm cursor-pointer transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-white border-gray-300 text-gray-900'}`}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className={`w-full font-bold py-2 px-4 rounded transition-colors duration-300 cursor-pointer ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-100' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                    >
                        Create Ticket
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateTicket;
