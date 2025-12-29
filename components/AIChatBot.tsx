import React, { useState, useRef, useEffect } from "react";
import { X, Send, Sparkles, Loader2, Bot } from "lucide-react";

type Role = "user" | "bot";

interface ChatMessage {
  role: Role;
  text: string;
}

type QA = {
  keywords: string[];
  reply: string;
};

const PRESET_REPLIES = [
  {
    keywords: ["hello", "hi", "hey", "yo"],
    reply: "Hello 👋 I'm Ngoc's portfolio assistant!",
  },
  {
    keywords: ["who are you", "who", "you"],
    reply: "I'm a tiny assistant living inside Ngoc's portfolio ✨",
  },
  {
    keywords: ["name", "your name"],
    reply: "You can call me Ngoc's Assistant 🤖",
  },
  {
    keywords: ["contact", "email", "reach", "message"],
    reply: "You can contact Ngoc via the Contact section below 😊",
  },
  {
    keywords: ["location", "where", "live", "city"],
    reply: "Ngoc is currently based in Ha Noi City 🇻🇳",
  },
  {
    keywords: ["skill", "skills", "tech", "stack", "technology"],
    reply:
      "Ngoc works mainly with React, TypeScript, Tailwind CSS and UI/UX design.",
  },
  {
    keywords: ["react", "next", "frontend"],
    reply:
      "Ngoc specializes in frontend development with React, Next.js and modern UI frameworks ✨",
  },
  {
    keywords: ["backend", "server", "api"],
    reply:
      "Ngoc has experience with Node.js, PostgreSQL and building REST APIs.",
  },
  {
    keywords: ["project", "projects", "work", "portfolio"],
    reply:
      "You can scroll down to see Ngoc's featured projects in the Projects section 💼",
  },
  {
    keywords: ["experience", "exp", "worked"],
    reply:
      "Ngoc has experience in media, design and technical clubs from high school to university.",
  },
  {
    keywords: ["education", "study", "university", "school"],
    reply:
      "Ngoc is studying Information and Communication Technology at USTH 🎓",
  },
  {
    keywords: ["usth"],
    reply: "USTH stands for University of Science and Technology of Hanoi.",
  },
  {
    keywords: ["thanks", "thank", "thx"],
    reply: "You're welcome! 💖",
  },
  {
    keywords: ["bye", "goodbye", "see you"],
    reply: "Bye bye 👋 Have a lovely day!",
  },
  {
    keywords: ["help", "what can you do"],
    reply:
      "I can answer questions about Ngoc, her skills, projects, or how to contact her 😊",
  },
  {
    keywords: ["cv", "resume"],
    reply:
      "Ngoc's CV information is summarized across this portfolio. Scroll around to explore!",
  },
];

const FALLBACK_REPLY =
  "This feature is currently under development. Stay tuned! ✨";

const findReply = (input: string): string => {
  const text = input.toLowerCase();

  const found = PRESET_REPLIES.find((item) =>
    item.keywords.some((k) => text.includes(k))
  );

  return found ? found.reply : FALLBACK_REPLY;
};

const AIChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "bot", text: "Hi! I'm Ngoc's portfolio assistant 😊" },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    const reply = findReply(userMessage);

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[350px] h-[500px] glass-card flex flex-col">
          <div className="p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" />
              <span className="font-semibold text-fuchsia-700 dark:text-fuchsia-300">
                Assistant
              </span>
            </div>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`p-2 rounded-xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-white"
                      : "bg-pink-50 text-pink-700 dark:bg-white/10 dark:text-pink-300"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3">
            <div className="relative">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="w-full rounded-xl px-3 py-2"
                placeholder="Type..."
              />
              <button
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-primary text-white rounded-full"
      >
        <Sparkles className="w-4 h-4" />
      </button>
    </div>
  );
};

export default AIChatBot;
