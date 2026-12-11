"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
  createdAt: string;
}

const STORAGE_VISITOR_KEY = "pbf_chat_visitor_v1";
const STORAGE_SESSION_KEY = "pbf_chat_session_v1";
const STORAGE_MESSAGES_KEY = "pbf_chat_messages_v1";

const QUICK_PROMPTS = [
  "Why don't all 1,500-piece puzzles fit a 35\" x 26\" board?",
  "Best slim board that slides under a 2.5\" couch?",
  "Rotating Lazy Susan vs tilting puzzle table for neck pain?",
  "Neoprene roll-up mat vs zippered Portapuzzle folder?",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [visitorId, setVisitorId] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [welcome, setWelcome] = useState(
    "Hi! Tell me your finished puzzle dimensions (or brand & piece count), sorting space preference, and where you plan to store the board. I'll match you to the right board."
  );
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem(STORAGE_VISITOR_KEY);
      if (!vid) {
        vid = `pbf-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;
        localStorage.setItem(STORAGE_VISITOR_KEY, vid);
      }
      setVisitorId(vid);

      const savedSess = localStorage.getItem(STORAGE_SESSION_KEY);
      if (savedSess) setSessionId(savedSess);

      const savedMsgs = localStorage.getItem(STORAGE_MESSAGES_KEY);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs);
        if (Array.isArray(parsed)) setMessages(parsed);
      }
    } catch {
      // Ignore storage restrictions
    }

    fetch(CHAT_ENDPOINT, { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        if (typeof data?.config?.is_enabled === "boolean") {
          setIsEnabled(data.config.is_enabled);
        }
        if (data?.config?.welcome_message) {
          setWelcome(data.config.welcome_message);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      createdAt: new Date().toISOString(),
    };
    const nextList = [...messages, userMsg];
    setMessages(nextList);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId || "anon",
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "",
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data?.session_id) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem(STORAGE_SESSION_KEY, data.session_id);
        } catch {}
      }

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content:
          data?.reply ||
          "Use our Puzzle Board Fit Finder at the top of PuzzleBoardFit.com to check your exact finished dimensions and under-couch clearance.",
        suggestedOptions: Array.isArray(data?.suggested_options) ? data.suggested_options : [],
        createdAt: new Date().toISOString(),
      };
      const updated = [...nextList, botMsg];
      setMessages(updated);
      try {
        localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(updated.slice(-24)));
      } catch {}
    } catch {
      const errMsg: ChatMessage = {
        id: `e-${Date.now()}`,
        role: "assistant",
        content:
          "Connection hiccup—please try again in a moment or use the interactive Board Fit Finder on this page.",
        createdAt: new Date().toISOString(),
      };
      setMessages([...nextList, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setIsOpen(true);
      if (custom.detail?.prompt) {
        sendMessage(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visitorId, sessionId, messages, isLoading]);

  if (!isEnabled) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen && (
        <div className="mb-3 flex h-[470px] w-[min(370px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#dfd9cc] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-gradient-to-r from-[#0c1821] to-[#1d313f] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/15 text-base">
                🧩
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  PuzzleBoardFit Advisor
                </p>
                <p className="text-[11px] text-[#6ee7b7]">Online · Board &amp; Storage Fit AI</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-xs hover:bg-white/20"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#f8f7f3] p-4 text-xs">
            <div className="rounded-2xl rounded-tl-sm border border-[#e5dfd3] bg-white p-3 leading-relaxed text-[#1f303d] shadow-xs">
              {welcome}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-[#d97706]/35 bg-white px-3 py-1.5 text-left text-[11px] font-semibold text-[#92400e] transition hover:bg-[#fffbeb]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[86%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "rounded-tr-sm bg-[#0f1b24] text-white"
                      : "rounded-tl-sm border border-[#e5dfd3] bg-white text-[#1f303d]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.suggestedOptions && m.suggestedOptions.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {m.suggestedOptions.slice(0, 2).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#dfd9cc] bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#0284c7] hover:border-[#d97706] hover:text-[#d97706]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3 py-2 text-[11px] text-[#4b5c6b]">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#d97706]" />
                Checking board clearances...
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#dfd9cc] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about puzzle size, drawers, or couch height..."
              className="flex-1 rounded-full border border-[#dfd9cc] bg-[#f8f7f3] px-3.5 py-2 text-xs text-[#0f1b24] focus:border-[#d97706] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="rounded-full bg-[#d97706] px-4 py-2 font-display text-xs font-bold text-white transition hover:bg-[#b45309] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-[#0c1821] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl ring-2 ring-[#fbbf24]/50 transition hover:bg-[#d97706]"
      >
        <span aria-hidden="true">🧩</span>
        <span>{isOpen ? "Hide Fit Advisor" : "Board Fit Advisor"}</span>
      </button>
    </div>
  );
}
