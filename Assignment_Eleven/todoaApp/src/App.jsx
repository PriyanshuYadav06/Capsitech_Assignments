import { useState, useEffect } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [taskArr, setTaskArr] = useState(() =>
    JSON.parse(localStorage.getItem("tasks") || "[]")
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(taskArr));
  }, [taskArr]);

  function handleChange(e) {
    setTask(e.target.value);
  }

  function handleSubmit() {
    if (!task.trim()) return;
    const update = [...taskArr, task];
    setTaskArr(update);
    setTask("");
  }

  function handleKeyUp(e) {
    if (e.code === "Enter") {
      handleSubmit();
    }
  }

  function handleDelete(taskToDelete) {
    const updatedArr = taskArr.filter(
      (currentTask) => currentTask !== taskToDelete
    );
    setTaskArr(updatedArr);
  }

  return (
    <div className="bg-slate-100 min-h-screen flex items-start justify-center font-sans pt-16">
      <div className="w-full max-w-lg p-4">
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-6">
            My To-Do List
          </h1>
          <div className="flex gap-2 mb-6">
            <input
              value={task}
              onChange={handleChange}
              onKeyUp={handleKeyUp}
              type="text"
              placeholder="Add a new task..."
              autoFocus
              className="flex-grow px-4 py-3 border-2 border-slate-200 rounded-lg text-lg
                         focus:outline-none focus:border-blue-500 transition-colors duration-300"
            />
            <button
              onClick={handleSubmit}
              className="px-5 font-semibold text-white bg-blue-500 rounded-lg 
                         hover:bg-blue-600 transition-colors duration-300"
            >
              Add
            </button>
          </div>
          <ul className="list-none p-0 m-0 text-left">
            {taskArr.length === 0 && (
              <p className="text-slate-500 italic py-5 text-center">
                No tasks yet. Add one above!
              </p>
            )}

            {taskArr.map((item, idx) => (
              <li
                key={idx}
                className="flex justify-between items-center p-4 bg-slate-50 border-b border-slate-200
                           first:rounded-t-lg last:border-b-0 last:rounded-b-lg hover:bg-slate-100"
              >
                <span className="flex-grow break-all text-slate-700">
                  {item}
                </span>
                <button
                  className="ml-4 bg-transparent border-none text-red-500 text-2xl font-bold cursor-pointer
                             hover:text-red-700 transition-colors duration-300"
                  onClick={() => handleDelete(item)}
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
