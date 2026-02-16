const NoteCard = ({ title, details }) => {
  return (
    <div className="bg-white/10 p-5 rounded-xl border border-white/10">
      <h3 className="text-lg font-semibold text-indigo-400">
        {title}
      </h3>
      <p className="text-gray-300 mt-2">
        {details}
      </p>
    </div>
  );
};

export default NoteCard;