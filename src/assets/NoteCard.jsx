export default function NoteCard() {
  return (
    <div
      className="bg-white/5 backdrop-blur-lg p-6 rounded-xl border border-white/10 shadow-lg
      hover:shadow-indigo-500/30 hover:border-indigo-500 transition-all duration-300
      hover:-translate-y-2 cursor-pointer group relative"
    >
      <p className="text-gray-200 leading-relaxed">
        This is a sample note. Clean UI, soft glass effect and smooth hover animation.
      </p>

      <span className="absolute top-3 right-4 text-red-400 opacity-0 group-hover:opacity-100 transition">
        ✕
      </span>
    </div>
  );
}
