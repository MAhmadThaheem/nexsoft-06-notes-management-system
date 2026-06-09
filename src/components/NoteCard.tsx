import { Pencil, Trash2 } from "lucide-react";

export function NoteCard({ note, onEdit, onDelete }: any) {
  return (
    <div className="group bg-slate-800 border border-slate-700 rounded-xl p-5 hover:-translate-y-1 hover:border-emerald-500/50 transition-all duration-300 flex flex-col h-[200px]">
      <h3 className="font-bold text-slate-50 text-lg mb-2 truncate">{note.title}</h3>
      <p className="text-slate-400 text-sm flex-1 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical' }}>
        {note.content}
      </p>
      
      <div className="mt-4 pt-4 border-t border-slate-700/50 flex items-center justify-between">
        <span className="text-xs text-slate-500">
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(note)}
            className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-700 rounded-md transition-colors"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(note._id)}
            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded-md transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
