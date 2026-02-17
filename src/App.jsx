import React, { useState } from "react";
import NoteCard from "./assets/NoteCard.jsx";

const App = () => {

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState(null);


  const handleSubmit = (e) => {
    e.preventDefault();

    const newNote = {
      id: Date.now(),
      title,
      details,
    };

    setTasks((prevTasks) => [...prevTasks, newNote]);
    setTitle("");
    setDetails("");
  };


const confirmDelete = () => {
  setTasks((prev) => prev.filter((task) => task.id !== noteToDelete));
  setShowPopup(false);
  setNoteToDelete(null);
};

   const cancelDelete = () => {
  setShowPopup(false);
  setNoteToDelete(null);
};

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex">

      {/* LEFT SIDE – Notes List */}
      <div className="w-2/3 p-10 overflow-y-auto">
        <h2 className="text-3xl font-bold mb-8 text-indigo-400">
          Your Notes
        </h2>

        <div className="grid grid-cols-3 gap-6">
          {tasks.map(({ id, title, details }) => (
            <NoteCard 
              key={id}
              title={title}
              details={details}
              onDelete={() => {
              setNoteToDelete(id);
              setShowPopup(true);
}}
            />
          ))}
        </div>
      </div>

      {/* RIGHT SIDE – Form */}
      <div className="w-1/3 bg-white/5 backdrop-blur-lg border-l border-white/10 p-10 flex items-center">
        <form onSubmit={handleSubmit} className="w-full">

          <h2 className="text-2xl font-semibold mb-6 text-indigo-400">
            Add Notes
          </h2>

          <input
            type="text"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full mb-4 bg-black/40 border border-white/10 rounded-xl p-4 outline-none"
          />

          <textarea
            placeholder="Write your note here..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-4 outline-none resize-none" 
          />

          <button
            type="submit"
            className="mt-6 w-full bg-indigo-600 py-3 rounded-xl cursor-pointer hover:bg-indigo-500 transition-colors"
          >
            Save Note
          </button>

        </form>
      </div>
      {showPopup && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
    <div className="bg-gray-900 p-6 rounded-xl border border-white/10 w-80 text-center">
      <h3 className="text-xl text-red-400 mb-4">Delete Note?</h3>
      <p className="text-gray-300 mb-6">
        Are you sure you want to delete this note?
      </p>

      <div className="flex justify-between">
        <button
          onClick={cancelDelete}
          className="px-4 py-2 bg-gray-700 rounded-xl hover:bg-gray-600"
        >
          Cancel
        </button>

        <button
          onClick={confirmDelete}
          className="px-4 py-2 bg-red-600 rounded-xl hover:bg-red-500"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default App;
