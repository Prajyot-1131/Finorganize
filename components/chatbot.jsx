"use client";

import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";

const Chatbot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi there! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  if (!isOpen) return null;

  // 🆕 Handle sending message
  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();
      // remove stars & format into paragraphs
      const cleanText = data.reply
        .replace(/\*\*/g, "") // remove markdown stars
        .split(/\n+/) // split into paragraphs
        .map((p) => p.trim())
        .filter(Boolean)
        .join("\n\n");

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: cleanText },
      ]);
    } catch (err) {
      console.error("Chat error:", err);
    }
  };

  // 🆕 Handle new chat
  const handleNewChat = () => {
    setMessages([
      { role: "assistant", content: "Hi there! How can I help you today?" },
    ]);
  };

  return (
    <div
      className="fixed inset-0 z-[1000] bg-white flex"
      style={{ height: "100vh", width: "100vw" }}
    >
      {/* Sidebar */}
      <div className="w-64 bg-gray-100 border-r hidden md:flex flex-col">
        <div className="p-4 font-semibold border-b">assistant-ui</div>
        <div className="p-4 flex-1 space-y-2">
          <button
            className="w-full text-left py-2 px-3 rounded hover:bg-gray-200"
            onClick={handleNewChat}
          >
            + New Thread
          </button>
          <button
            className="w-full text-left py-2 px-3 rounded hover:bg-gray-200"
            onClick={handleNewChat}
          >
            New Chat
          </button>
        </div>
      </div>

      {/* Main Chat Window */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b bg-white shadow">
          <h2 className="font-semibold">AI Assistant</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded">
            <AiOutlineClose size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`rounded-lg p-3 max-w-lg whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-900"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t flex items-center gap-2 bg-white">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault(); // prevent newline
                handleSend();
              }
            }}
            placeholder="Send a message..."
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
