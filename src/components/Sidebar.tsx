"use client";
import Link from "next/link";
import { Plus, Book, LogOut } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import clsx from "clsx";

export function Sidebar({ onNewNote, isMobileOpen, setMobileOpen }: any) {
  const { data: session } = useSession();

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/50 z-20 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside className={clsx(
        "fixed md:static inset-y-0 left-0 z-30 w-64 bg-slate-800 border-r border-slate-700 flex flex-col transition-transform duration-300",
        isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-700">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center shrink-0">
            <Book className="w-5 h-5 text-slate-950" />
          </div>
          <span className="text-xl font-bold text-slate-50">DevNotes</span>
        </div>

        <div className="p-4 flex-1">
          <button
            onClick={() => {
               onNewNote();
               setMobileOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold py-2.5 px-4 rounded-xl transition-colors"
          >
            <Plus className="w-5 h-5" />
            New Note
          </button>

          <div className="mt-8">
            <h3 className="text-xs uppercase text-slate-400 font-semibold tracking-wider mb-3 px-2">Folders</h3>
            <nav className="space-y-1">
              <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-700/50 text-emerald-400 font-medium">
                <Book className="w-4 h-4" />
                All Notes
              </Link>
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                <span className="text-sm font-medium text-emerald-400">
                  {session?.user?.name?.charAt(0).toUpperCase() || "U"}
                </span>
              </div>
              <div className="truncate">
                <p className="text-sm font-medium text-slate-50 truncate">{session?.user?.name}</p>
                <p className="text-xs text-slate-400 truncate">{session?.user?.email}</p>
              </div>
            </div>
            <button 
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded-lg transition-colors shrink-0"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
