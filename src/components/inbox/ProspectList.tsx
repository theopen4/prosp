import { Prospect } from "@/services/mockData";

export default function ProspectList({ prospects }: { prospects: Prospect[] }) {
  return (
    <section className="w-80 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50/50 dark:bg-slate-900/50 shrink-0">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button className="flex-1 py-1.5 text-xs font-bold rounded bg-white dark:bg-slate-700 shadow-sm transition-colors">
            All
          </button>
          <button className="flex-1 py-1.5 text-xs font-bold text-slate-500 rounded hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors">
            Replied
          </button>
          <button className="flex-1 py-1.5 text-xs font-bold text-slate-500 rounded hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors">
            Follow-up
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {prospects.map((prospect) => (
          <div
            key={prospect.id}
            className={`p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer transition-colors ${
              prospect.isActive
                ? "bg-white dark:bg-slate-800 border-l-4 border-l-primary"
                : "hover:bg-white dark:hover:bg-slate-800"
            }`}
          >
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-semibold text-sm">{prospect.name}</h3>
              <span className="text-[10px] text-slate-400">{prospect.timeAgo}</span>
            </div>
            <p className="text-xs text-slate-500 line-clamp-1 mb-2">
              {prospect.preview}
            </p>
            <div className="flex gap-2">
              {prospect.status === "replied" && (
                <span className="px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-[10px] font-bold">
                  Replied
                </span>
              )}
              {prospect.status === "follow-up" && (
                <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-[10px] font-bold">
                  Follow-up
                </span>
              )}
              {prospect.status === "read" && (
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 text-[10px] font-bold">
                  Read
                </span>
              )}
              {prospect.isActive && (
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                  AI Active
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
