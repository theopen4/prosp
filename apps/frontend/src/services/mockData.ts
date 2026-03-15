export interface Prospect {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  status: "replied" | "follow-up" | "read" | "all";
  timeAgo: string;
  preview: string;
  isActive: boolean;
  score: number;
  avatarUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: "ai" | "prospect";
  text: string;
  timestamp: string;
}

export interface ActivityEvent {
  id: string;
  title: string;
  timeAgo: string;
  type: "email" | "page_view" | "search";
}

export interface AIContext {
  id: string;
  icon: string;
  text: string;
  highlight: string;
}

export const mockProspects: Prospect[] = [
  {
    id: "p1",
    name: "Sarah Jenkins",
    initials: "SJ",
    role: "Head of Growth",
    company: "TechScale",
    status: "replied",
    timeAgo: "2m ago",
    preview: "Looking forward to the demo next week. Can we...",
    isActive: true,
    score: 94,
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJzsB-pjnm8TMx_zN-z8GKC-01msBUEzTWSteM0YXdc_PITu7aeck91I_MsyuLLkS4S3hFSwC4lHpeQ4Nha-ftHoOAwFgjUvRxpY3TraxKatwqhx1WYDQE64Yr8oULuA-w9pmassNvGYoInKEUD8nriD5oKaAxORcWZaWgTEp30HSe9zuITXlX39SbX-Zvh8eSOWFYPRu-EdgeHwGDC0pH6Rein_Bkyh5FLAxXFqF06IoF2AeiGXDI2VaJfvNSYNrEk6DDwP-Clwg",
  },
  {
    id: "p2",
    name: "Michael Chen",
    initials: "MC",
    role: "CTO",
    company: "CloudScale AI",
    status: "follow-up",
    timeAgo: "45m ago",
    preview: "Can we reschedule the call to Tuesday?",
    isActive: false,
    score: 92,
  },
  {
    id: "p3",
    name: "Emily Rodriguez",
    initials: "ER",
    role: "VP Sales",
    company: "DataLink Systems",
    status: "read",
    timeAgo: "2h ago",
    preview: "Thanks for the resources you sent over!",
    isActive: false,
    score: 85,
  },
];

export const mockChatHistory: ChatMessage[] = [
  {
    id: "c1",
    sender: "ai",
    text: "Hi Sarah, I noticed you were looking at our API documentation. Would you like me to set up a quick technical demo with our solutions engineer?",
    timestamp: "2:14 PM",
  },
  {
    id: "c2",
    sender: "prospect",
    text: "Hey! Yes, that would be great. We are specifically interested in the webhooks integration for our CRM.",
    timestamp: "3:45 PM",
  },
  {
    id: "c3",
    sender: "ai",
    text: "Understood. I've flagged that for the demo. How does next Wednesday at 10 AM PST sound for you?",
    timestamp: "3:46 PM",
  },
  {
    id: "c4",
    sender: "prospect",
    text: "Looking forward to the demo next week. Can we also invite my lead developer? His name is Mark.",
    timestamp: "2m ago",
  },
];

export const mockAiContexts: AIContext[] = [
  {
    id: "ctx1",
    icon: "lightbulb",
    text: "Interested in Webhook Integration for CRM synchronization.",
    highlight: "Webhook Integration",
  },
  {
    id: "ctx2",
    icon: "event",
    text: "Goal: Schedule demo for Next Wednesday.",
    highlight: "Next Wednesday",
  },
];

export const mockActivityEvents: ActivityEvent[] = [
  {
    id: "a1",
    title: 'Opened Email: "Integration Guide"',
    timeAgo: "10m ago",
    type: "email",
  },
  {
    id: "a2",
    title: "Viewed Pricing Page",
    timeAgo: "1h ago",
    type: "page_view",
  },
  {
    id: "a3",
    title: 'Documentation Search: "API Auth"',
    timeAgo: "Yesterday",
    type: "search",
  },
];
