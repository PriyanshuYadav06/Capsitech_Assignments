import { nanoid } from 'nanoid';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useParams, Link, useNavigate } from 'react-router-dom';
const TicketDetail = ({ tickets, setTickets, isDark }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const ticket = tickets.find(t => t.id === id);
    const [comments, setComments] = useState([
        { id: 1, author: 'Support Team', text: 'We are looking into this issue.' }
    ]);
    const [newComment, setNewComment] = useState('');
    const [commentError, setCommentError] = useState("");
    const darkMode = isDark === "true";
    if (!ticket) {
        return (
            <div className={`text-center py-10 ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
                <h2 className="text-2xl">Ticket not found</h2>
                <Link to="/" className="text-blue-500 hover:underline">Back to Dashboard</Link>
            </div>
        );
    }

    const handleStatusChange = (e) => {
        const newStatus = e.target.value;
        setTickets(prevTickets =>
            prevTickets.map(t => (t.id === id ? { ...t, status: newStatus } : t))
        );
        toast.success(`Ticket status changed to ${newStatus}!`);
    };

    const handleAddComment = (e) => {
        e.preventDefault();
        if (!newComment.trim()) {
            setCommentError("please enter comment!");
            return;
        } else {
            setCommentError("");
        }
        const commentToAdd = {
            id: nanoid(6),
            author: 'You',
            text: newComment,
        };
        setComments([...comments, commentToAdd]);
        setNewComment('');
    };

    return (
        <div className={`max-w-4xl mx-auto transition-colors duration-300 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
            <button
                className={`m-3.5 font-semibold px-4 py-2 rounded-lg shadow transition-colors duration-300 cursor-pointer ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-100' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                onClick={() => navigate("/")}
            >
                Back to Dashboard
            </button>

            <div className={`p-6 md:p-8 rounded-lg shadow-lg max-w-4xl mx-auto transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <div className={`border-b pb-4 mb-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <h1 className="text-3xl font-bold">{ticket.title}</h1>
                    <div className={`flex items-center space-x-4 text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span>ID: {ticket.id}</span>
                        <span>Created: {new Date(ticket.createdAt).toLocaleString()}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                        <h2 className="text-xl font-semibold mb-2">Description</h2>
                        <p className={`${darkMode ? 'text-gray-200' : 'text-gray-700'} whitespace-pre-wrap`}>{ticket.description}</p>
                    </div>
                    <div className={`p-4 rounded-lg transition-colors duration-300 ${darkMode ? 'bg-gray-700' : 'bg-slate-50'}`}>
                        <h2 className="text-xl font-semibold mb-3">Details</h2>
                        <div className="mb-3">
                            <span className="font-semibold block">Priority:</span>
                            <span>{ticket.priority}</span>
                        </div>
                        <div>
                            <label htmlFor="status" className="font-semibold block">Status:</label>
                            <select
                                id="status"
                                value={ticket.status}
                                onChange={handleStatusChange}
                                className={`w-full p-2 border rounded mt-1 cursor-pointer transition-colors duration-300 ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
                            >
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4">Comment History</h2>
                    <div className="space-y-4 mb-6">
                        {comments.map(comment => (
                            <div key={comment.id} className={`p-3 rounded-lg transition-colors duration-300 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                                <p className="font-semibold">{comment.author}</p>
                                <p className={`${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{comment.text}</p>
                            </div>
                        ))}
                    </div>
                    <form onSubmit={handleAddComment}>
                        <textarea
                            value={newComment}
                            onChange={(e) => {
                                setNewComment(e.target.value);
                                if (commentError) setCommentError("");
                            }}
                            placeholder="Add a new note..."
                            className={`w-full p-2 border rounded h-24 transition-colors duration-300 ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-white border-gray-300 text-gray-900'}`}
                        ></textarea>
                        <p className="text-red-600 mt-0.5">{commentError}</p>
                        <button
                            type="submit"
                            className={`mt-2 font-semibold py-2 px-4 rounded transition-colors duration-300 cursor-pointer ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-100' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                        >
                            Add Comment
                        </button>
                    </form>
                </div>
            </div>
        </div >
    );
};

export default TicketDetail;
