import React from "react";
import { useState } from "react";
import NoteCard from "./assets/NoteCard.jsx";

const App = () => {

  const handleSubmit = (e) => {
  e.preventDefault();

  const newNote = {
    title: tittle,
    details: details,
  };

  setTask([...task, newNote]);

  setTittle("");
  setDetails("");
};

  const [tittle , setTittle] = useState('');
  const [details , setDetails] = useState('');
  const [task , setTask] = useState([]);

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex">

      {/* Left – Notes List */}
      <div className="w-2/3 p-10 overflow-y-auto">
        <h2 className="text-3xl font-bold mb-8 text-indigo-400">
          Your Notes
        </h2>

        <div className="grid grid-cols-3 gap-6">
  {task.map((note, index) => (
    <NoteCard 
      key={index}
      title={note.title}
      details={note.details}
    />
  ))}
</div>
      </div>

      {/* Right – Form */}
      <div className="w-1/3 bg-white/5 backdrop-blur-lg border-l border-white/10 p-10 flex items-center">
        <form onSubmit={handleSubmit} className="w-full">
          <h2 className="text-2xl font-semibold mb-6 text-indigo-400">
            Add Notes
          </h2>
          
          <input type="text" 
            placeholder="Note Title"
            value={tittle}
            onChange={(e) => setTittle(e.target.value)}
            className="w-full mb-4 bg-black/40 border border-white/10 rounded-xl p-4 outline-none text-white placeholder-gray-400 focus:border-indigo-500 transition"
          />

          <textarea
            placeholder="Write your note here..."
            className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-4 outline-none text-white placeholder-gray-400 resize-none focus:border-indigo-500 transition"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <button
            type="submit"
            className="mt-6 w-full bg-indigo-600 py-3 rounded-xl hover:bg-indigo-700 transition transform hover:scale-105 active:scale-95 shadow-lg"
          >
            Save Note
          </button>
        </form>
      </div>
    </div>  
  );
};

export default App;
