import React, { useState, useRef, useEffect } from "react";
import { X, Send, Sparkles, Loader2, Bot } from "lucide-react";

type Role = "user" | "bot";

interface ChatMessage {
  role: Role;
  text: string;
}

const PRESET_REPLIES: Record<string, string> = {
  hello: "Hello 👋 I'm Ngoc's portfolio assistant!",
  contact: "You can contact Ngoc via the Contact section below 😊",
  skills: "Ngoc works mainly with React, TypeScript and UI/UX design.",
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

    const key = userMessage.toLowerCase();
    const reply = Object.keys(PRESET_REPLIES).find((k) => key.includes(k))
      ? PRESET_REPLIES[
          Object.keys(PRESET_REPLIES).find((k) => key.includes(k))!
        ]
      : "This feature is currently under development. Stay tuned! ✨";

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
