import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col shrink-0">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg text-white flex items-center justify-center">
            <span className="material-symbols-outlined block text-[24px]">bolt</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">SalesHub AI</h1>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        <Link
          className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-medium"
          href="#"
        >
          <span className="material-symbols-outlined">inbox</span>
          Inbox
          <span className="ml-auto bg-primary text-white text-xs px-2 py-0.5 rounded-full">
            12
          </span>
        </Link>
        <Link
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
          href="#"
        >
          <span className="material-symbols-outlined">group</span>
          Prospects
        </Link>
        <Link
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
          href="#"
        >
          <span className="material-symbols-outlined">send</span>
          Campaigns
        </Link>
        <Link
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
          href="#"
        >
          <span className="material-symbols-outlined">bar_chart</span>
          Analytics
        </Link>
        <Link
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
          href="#"
        >
          <span className="material-symbols-outlined">settings</span>
          Settings
        </Link>
      </nav>
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Jordan Doe</p>
            <p className="text-xs text-slate-500 truncate">Enterprise Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
