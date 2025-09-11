import React, { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import { AiOutlineEye } from 'react-icons/ai';
import { FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const TicketList = ({ tickets, setTickets, isDark }) => {
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const ticketsPerPage = 10;

    const darkMode = isDark === "true";

    const filteredTickets = useMemo(() => {
        return tickets.filter(ticket => {
            const statusMatch = statusFilter === 'All' || ticket.status === statusFilter;
            const priorityMatch = priorityFilter === 'All' || ticket.priority === priorityFilter;
            const searchMatch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase());
            return statusMatch && priorityMatch && searchMatch;
        });
    }, [tickets, statusFilter, priorityFilter, searchTerm]);

    // Pagination logic
    const indexOfLastTicket = currentPage * ticketsPerPage;
    const indexOfFirstTicket = indexOfLastTicket - ticketsPerPage;
    const currentTickets = filteredTickets.slice(indexOfFirstTicket, indexOfLastTicket);
    const totalPages = Math.ceil(filteredTickets.length / ticketsPerPage);

    const updateStatus = (id, newStatus) => {
        setTickets(prevTickets =>
            prevTickets.map(ticket =>
                ticket.id === id ? { ...ticket, status: newStatus } : ticket
            )
        );
        toast.success(`Ticket status changed to ${newStatus}!`);
    };

    const deleteTicket = (id) => {
        setTickets(prevTickets => prevTickets.filter(ticket => ticket.id !== id));
        toast.success('Ticket deleted successfully!');
    };

    const getPriorityClass = (priority) => {
        switch (priority) {
            case 'High': return darkMode ? 'bg-red-700 text-red-100' : 'bg-red-100 text-red-800';
            case 'Medium': return darkMode ? 'bg-yellow-700 text-yellow-100' : 'bg-yellow-100 text-yellow-800';
            case 'Low': return darkMode ? 'bg-green-700 text-green-100' : 'bg-green-100 text-green-800';
            default: return darkMode ? 'bg-gray-700 text-gray-100' : 'bg-gray-100 text-gray-800';
        }
    }

    const handlePageChange = (page) => {
        setCurrentPage(page);
    }

    return (
        <div className={`p-6 rounded-lg shadow-lg transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-900'}`}>
            <h1 className="text-3xl font-bold mb-6">{darkMode ? 'Ticket Dashboard 🌙' : 'Ticket Dashboard ☀️'}</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Search by title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300 ${darkMode ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-white text-gray-900 border-gray-300'}`}
                />
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className={`p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors duration-300 ${darkMode ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-white text-gray-900 border-gray-300'}`}
                >
                    <option value="All">All Statuses</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                </select>
                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className={`p-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors duration-300 ${darkMode ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-white text-gray-900 border-gray-300'}`}
                >
                    <option value="All">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>

            <div className="overflow-x-auto">
                <table className={`min-w-full transition-colors duration-300 ${darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900'}`}>
                    <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                        <tr>
                            <th className="text-left py-3 px-4 uppercase font-semibold text-sm">ID</th>
                            <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Title</th>
                            <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Priority</th>
                            <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Status</th>
                            <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Created On</th>
                            <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Actions</th>
                        </tr>
                    </thead>
                    <tbody className={`${darkMode ? 'text-gray-100' : 'text-gray-700'}`}>
                        {currentTickets.length == 0 ? (
                            <tr>
                                <td colSpan={6} className={`text-center py-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                    No Ticket Found
                                </td>
                            </tr>
                        ) :
                            (currentTickets.map(ticket => (
                                <tr key={ticket.id} className={`border-b transition-colors duration-300 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                                    <td className="py-3 px-4">
                                        <Link className={`hover:underline transition-colors ${darkMode ? 'hover:text-blue-300' : 'hover:text-blue-400'}`} to={`/ticket/${ticket.id}`}>{ticket.id}</Link>
                                    </td>
                                    <td className="py-3 px-4">{ticket.title}</td>
                                    <td className="py-3 px-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityClass(ticket.priority)}`}>
                                            {ticket.priority}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <select
                                            value={ticket.status}
                                            onChange={(e) => updateStatus(ticket.id, e.target.value)}
                                            className={`p-1 border rounded cursor-pointer transition-colors duration-300 ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
                                        >
                                            <option value="Open">Open</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Resolved">Resolved</option>
                                        </select>
                                    </td>
                                    <td className="py-3 px-4">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                                    <td className="py-3 px-4">
                                        <div className='flex'>
                                            <Link to={`/ticket/${ticket.id}`} className={`mr-2 my-auto transition-colors ${darkMode ? 'text-blue-300 hover:text-blue-400' : 'text-blue-600 hover:text-blue-800'}`}><AiOutlineEye size={20} /></Link>
                                            <button onClick={() => deleteTicket(ticket.id)} className={`transition-colors cursor-pointer ${darkMode ? 'text-red-400 hover:text-red-500' : 'text-red-600 hover:text-red-800'}`}><FiTrash2 size={20} /></button>
                                        </div>
                                    </td>
                                </tr>
                            )))
                        }
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-4 space-x-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-3 py-1 rounded border cursor-pointer ${currentPage === page ? (darkMode ? 'bg-blue-700 text-white' : 'bg-blue-500 text-white') : (darkMode ? 'bg-gray-700 text-gray-100' : 'bg-gray-100 text-gray-900')} hover:opacity-80 transition-colors`}
                    >
                        {page}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TicketList;
