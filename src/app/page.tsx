import Header from "@/components/layout/Header";
import ProspectList from "@/components/inbox/ProspectList";
import ChatHistory from "@/components/inbox/ChatHistory";
import ProspectDetails from "@/components/inbox/ProspectDetails";
import {
  mockProspects,
  mockChatHistory,
  mockAiContexts,
  mockActivityEvents,
} from "@/services/mockData";

export default function Home() {
  const activeProspect = mockProspects.find((p) => p.isActive);

  return (
    <>
      {/* Header */}
      <Header />

      {/* Main Content: 3-Column Split View */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Pane: Prospect List */}
        <ProspectList prospects={mockProspects} />

        {/* Center Pane: Chat History */}
        <ChatHistory
          messages={mockChatHistory}
          activeProspect={activeProspect}
        />

        {/* Right Pane: Prospect Details & AI Context */}
        <ProspectDetails
          activeProspect={activeProspect}
          aiContexts={mockAiContexts}
          activityEvents={mockActivityEvents}
        />
      </main>
    </>
  );
}
