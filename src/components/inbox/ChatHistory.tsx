import { ChatMessage, Prospect } from "@/services/mockData";

export default function ChatHistory({
  messages,
  activeProspect,
}: {
  messages: ChatMessage[];
  activeProspect: Prospect | undefined;
}) {
  if (!activeProspect) return <div className="flex-1" />;

  return (
    <section className="flex-1 flex flex-col relative bg-slate-50 dark:bg-slate-950 min-w-0">
      {/* Chat Header */}
      <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full bg-slate-200 bg-cover bg-center"
            style={{
              backgroundImage: activeProspect.avatarUrl
                ? `url('${activeProspect.avatarUrl}')`
                : "none",
            }}
          ></div>
          <div>
            <h2 className="font-bold text-base leading-tight">
              {activeProspect.name}
            </h2>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{" "}
              Online
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-slate-500">
              videocam
            </span>
          </button>
          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-slate-500">
              call
            </span>
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Yesterday
          </span>
        </div>
        {messages.map((msg) =>
          msg.sender === "ai" ? (
            <div key={msg.id} className="flex flex-col items-end gap-1">
              <div className="max-w-[80%] bg-primary text-white p-4 rounded-xl rounded-tr-none shadow-sm">
                <p className="text-sm">{msg.text}</p>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="material-symbols-outlined text-xs text-primary">
                  smart_toy
                </span>
                <span className="text-[10px] font-medium text-slate-400">
                  Sent by AI Assistant • {msg.timestamp}
                </span>
              </div>
            </div>
          ) : (
            <div key={msg.id} className="flex flex-col items-start gap-1">
              <div className="max-w-[80%] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-xl rounded-tl-none shadow-sm">
                <p className="text-sm">{msg.text}</p>
              </div>
              <span className="text-[10px] font-medium text-slate-400 ml-1">
                {activeProspect.name} • {msg.timestamp}
              </span>
            </div>
          )
        )}
      </div>

      {/* Message Input Area */}
      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shrink-0">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" defaultChecked />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              <span className="ml-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                Manual Takeover
              </span>
            </label>
            <button className="text-xs font-semibold text-primary flex items-center gap-1 hover:underline">
              <span className="material-symbols-outlined text-sm">refresh</span>
              Regenerate AI Response
            </button>
          </div>
        </div>
        <div className="relative">
          <textarea
            className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-4 pr-32 text-sm focus:ring-primary focus:border-primary resize-none outline-none"
            placeholder="Type a message or let AI draft one..."
            rows={2}
          ></textarea>
          <div className="absolute right-3 bottom-3 flex gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <span className="material-symbols-outlined">attach_file</span>
            </button>
            <button className="bg-primary text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-primary/90 transition-colors">
              Send
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
