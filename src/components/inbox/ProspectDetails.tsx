import { ActivityEvent, AIContext, Prospect } from "@/services/mockData";
import Link from "next/link";

export default function ProspectDetails({
  activeProspect,
  aiContexts,
  activityEvents,
}: {
  activeProspect: Prospect | undefined;
  aiContexts: AIContext[];
  activityEvents: ActivityEvent[];
}) {
  if (!activeProspect) return <div className="w-72 border-l border-slate-200 dark:border-slate-800" />;

  return (
    <section className="w-72 border-l border-slate-200 dark:border-slate-800 flex flex-col bg-white dark:bg-slate-900 overflow-y-auto shrink-0">
      <div className="p-6 text-center border-b border-slate-100 dark:border-slate-800">
        <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
          <span className="text-primary font-bold text-2xl">
            {activeProspect.initials}
          </span>
        </div>
        <h2 className="font-bold text-lg">{activeProspect.name}</h2>
        <p className="text-sm text-slate-500">
          {activeProspect.role} @ {activeProspect.company}
        </p>
        <div className="mt-4 flex justify-center gap-2">
          <Link
            href="#"
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">alternate_email</span>
          </Link>
          <Link
            href="#"
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">link</span>
          </Link>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Lead Score Card */}
        <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase">
              Lead Score
            </span>
            <span className="text-primary font-bold">{activeProspect.score}/100</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-primary h-full transition-all duration-500"
              style={{ width: `${activeProspect.score}%` }}
            ></div>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            High intent: Visited documentation 4 times in 24h.
          </p>
        </div>

        {/* AI Context */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            AI Context
          </h3>
          <ul className="space-y-3">
            {aiContexts.map((ctx) => (
              <li key={ctx.id} className="flex gap-3">
                <span className="material-symbols-outlined text-primary text-sm shrink-0">
                  {ctx.icon}
                </span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {ctx.text.split(ctx.highlight).map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {ctx.highlight}
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Recent Activity
          </h3>
          <div className="space-y-4 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-200 dark:before:bg-slate-800">
            {activityEvents.map((event, index) => (
              <div key={event.id} className="relative pl-6">
                <div
                  className={`absolute left-0 top-1 w-[15px] h-[15px] rounded-full border-2 border-white dark:border-slate-900 ${
                    index === 0
                      ? "bg-primary"
                      : "bg-slate-300 dark:bg-slate-700"
                  }`}
                ></div>
                <p className="text-xs font-semibold">{event.title}</p>
                <p className="text-[10px] text-slate-400">{event.timeAgo}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
