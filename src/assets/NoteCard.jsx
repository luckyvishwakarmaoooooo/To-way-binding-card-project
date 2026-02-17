const NoteCard = ({ title, details, onDelete }) => {
  return (
    <div className="bg-white/10 p-5 rounded-xl border border-white/10">
      <h3 className="text-lg font-semibold text-indigo-400">
        {title}
      </h3>
      <p className="text-gray-300 mt-2">
        {details}
      </p>
      <button 
        onClick={onDelete}
        className="mt-4 text-red-500 hover:text-red-400 cursor-pointer backdrop-blur-lg border border-red-500 rounded-xl px-3 py-1 transition-colors"
      >
        Delete
      </button>
    </div>
  );
};

export default NoteCard;
