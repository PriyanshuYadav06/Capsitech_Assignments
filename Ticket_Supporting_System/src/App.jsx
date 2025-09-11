import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { initialTickets } from './data/initialTickets';
import TicketList from './components/TicketList';
import CreateTicket from './components/CreateTicket';
import TicketDetail from './components/TicketDetail';

function App() {
  const [tickets, setTickets] = useState(() => {
    const savedTickets = localStorage.getItem('supportTickets');
    return savedTickets ? JSON.parse(savedTickets) : initialTickets;
  });

  const [isDark, setIsDark] = useState(() => localStorage.getItem("isDark") || "false");
  const darkMode = isDark === "true";

  useEffect(() => {
    localStorage.setItem('supportTickets', JSON.stringify(tickets));
    localStorage.setItem('isDark', isDark);
  }, [tickets, isDark]);

  return (
    <Router>
      <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-slate-100 text-gray-900'}`}>
        <header className={`p-4 shadow-md transition-colors duration-300 ${darkMode ? 'bg-gray-800 text-gray-100' : 'bg-blue-600 text-white'}`}>
          <nav className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
            <Link to="/" className="text-2xl font-bold">
              Support System
            </Link>
            <div className="flex gap-2">
              <Link
                to="/create"
                className={`font-semibold py-2 px-4 rounded transition-colors duration-300 ${darkMode ? 'bg-gray-700 text-gray-100 hover:bg-gray-600' : 'bg-white text-blue-600 hover:bg-slate-200'}`}
              >
                Create New Ticket
              </Link>
              <button
                onClick={() => setIsDark(darkMode ? "false" : "true")}
                className={`font-semibold py-2 px-4 rounded transition-colors duration-300 cursor-pointer ${darkMode ? 'bg-gray-700 text-gray-100 hover:bg-gray-600' : 'bg-white text-blue-600 hover:bg-slate-200'}`}
              >
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </nav>
        </header>

        <main className="container mx-auto p-4 md:p-8">
          <Routes>
            <Route
              path="/"
              element={
                <TicketList
                  tickets={tickets}
                  setTickets={setTickets}
                  isDark={isDark}
                  setIsDark={setIsDark}
                />
              }
            />
            <Route
              path="/ticket/:id"
              element={<TicketDetail isDark={isDark} tickets={tickets} setTickets={setTickets} />}
            />
            <Route
              path="/create"
              element={<CreateTicket isDark={isDark} setTickets={setTickets} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
