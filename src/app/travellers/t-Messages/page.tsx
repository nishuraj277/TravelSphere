'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import Image from 'next/image';
import {
  Search,
  SlidersHorizontal,
  Phone,
  Video,
  Info,
  Paperclip,
  Smile,
  Send,
  CheckCheck,
} from 'lucide-react';

interface ChatMessage {
  sender: 'them' | 'me';
  text: string;
  time: string;
}

// Initial chat users data
const initialChats = [
  {
    id: 1,
    name: "Ananya Sharma",
    msg: "Sounds great! Let's plan the trip.",
    time: "10:30 AM",
    badge: 2,
    online: true,
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 2,
    name: "Rohit Verma",
    msg: "Sure, I'll share the itinerary.",
    time: "Yesterday",
    badge: 1,
    online: true,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 3,
    name: "Neha Iyer",
    msg: "Thanks for the recommendations!",
    time: "Yesterday",
    badge: 0,
    online: false,
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 4,
    name: "Travel Buddy Group",
    msg: "Rohit: Where shall we meet?",
    time: "Mon",
    badge: 0,
    online: false,
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 5,
    name: "Aditya Singh",
    msg: "Okay, confirmed!",
    time: "Sun",
    badge: 0,
    online: false,
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
  },
];

export default function TMessages() {
  const [selectedChat, setSelectedChat] = useState(initialChats[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');

  // Reference for automatic scrolling to bottom
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Chat messages state mapped by user ID
  const [messagesMap, setMessagesMap] = useState<Record<number, ChatMessage[]>>({
    1: [
      {
        sender: 'them',
        text: "Hey! I saw your trip to Spiti Valley. It looks amazing! Can you share the itinerary?",
        time: "10:28 AM",
      },
      {
        sender: 'me',
        text: "Hey Ananya! Sure, I'll share it with you. It was an unforgettable experience.",
        time: "10:29 AM",
      },
      {
        sender: 'them',
        text: "Sounds great! Let's plan the trip together 😍",
        time: "10:30 AM",
      },
    ],
    2: [
      {
        sender: 'them',
        text: "Hey, are we still on for the Manali trip?",
        time: "Yesterday",
      },
      {
        sender: 'me',
        text: "Sure, I'll share the itinerary.",
        time: "Yesterday",
      },
    ],
    3: [
      {
        sender: 'them',
        text: "Thanks for the recommendations!",
        time: "Yesterday",
      },
    ],
  });

  const currentMessages = useMemo(
    () => messagesMap[selectedChat.id] || [],
    [messagesMap, selectedChat.id]
  );

  // Auto scroll effect whenever messages change or active chat changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages, selectedChat]);

  // Filtered chat list based on search
  const filteredChats = initialChats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle sending a new message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newMessage: ChatMessage = {
      sender: 'me',
      text: messageInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessagesMap((prev) => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), newMessage],
    }));

    setMessageInput('');
  };

  return (
    <div className="lg:col-span-9">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 lg:grid-cols-12 overflow-hidden min-h-155">
        {/* Left Section: Message List Sidebar (Col-4) */}
        <div className="lg:col-span-4 border-r border-slate-100 flex flex-col bg-white">
          <div className="p-4 border-b border-slate-100 flex items-center gap-2">
            <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
              <Search size={16} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xs text-slate-700 focus:outline-none w-full"
              />
            </div>
            <button className="p-2 border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 transition">
              <SlidersHorizontal size={16} />
            </button>
          </div>

          <div className="overflow-y-auto divide-y divide-slate-50 flex-1 max-h-135">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`flex items-center gap-3 p-3 cursor-pointer transition ${
                  selectedChat.id === chat.id
                    ? 'bg-blue-50/60 border-l-4 border-blue-600'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="relative shrink-0 w-11 h-11">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden">
                    <Image
                      src={chat.img}
                      alt={chat.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <h4 className="font-bold text-slate-900 text-xs truncate">
                      {chat.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {chat.time}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-slate-500 text-xs truncate max-w-35">
                      {chat.msg}
                    </p>
                    {chat.badge > 0 && (
                      <span className="bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shrink-0">
                        {chat.badge}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center/Right Section: Active Chat Area (Expanded to Col-8 since right panel is removed) */}
        <div className="lg:col-span-8 flex flex-col justify-between bg-slate-50/30">
          <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 shrink-0">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={selectedChat.img}
                    alt={selectedChat.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                {selectedChat.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                )}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">
                  {selectedChat.name}
                </h4>
                <p className="text-[11px] text-emerald-600 font-medium">
                  {selectedChat.online ? '● Online' : 'Offline'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-500">
              <button className="p-2 hover:bg-slate-100 rounded-full transition">
                <Phone size={18} />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-full transition">
                <Video size={18} />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-full transition">
                <Info size={18} />
              </button>
            </div>
          </div>

          <div className="p-4 space-y-4 overflow-y-auto flex-1 max-h-110">
            <div className="text-center my-2">
              <span className="bg-slate-200/60 text-slate-600 text-[10px] font-semibold px-3 py-1 rounded-full">
                Today
              </span>
            </div>

            {currentMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-end gap-2 max-w-[85%] ${
                  msg.sender === 'me' ? 'flex-col items-end ml-auto' : ''
                }`}
              >
                {msg.sender === 'them' && (
                  <div className="relative w-7 h-7 rounded-full overflow-hidden mb-1 shrink-0">
                    <Image
                      src={selectedChat.img}
                      alt="User"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <div
                    className={`p-3.5 rounded-2xl shadow-sm text-xs leading-relaxed ${
                      msg.sender === 'me'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-white border border-slate-100 text-slate-800 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <div
                    className={`flex items-center gap-1 mt-1 text-[10px] text-slate-400 ${
                      msg.sender === 'me' ? 'justify-end mr-1' : 'ml-1'
                    }`}
                  >
                    <span>{msg.time}</span>
                    {msg.sender === 'me' && (
                      <CheckCheck size={14} className="text-blue-600" />
                    )}
                  </div>
                </div>
              </div>
            ))}
            {/* Dummy element for automatic scroll target */}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white border-t border-slate-100 flex items-center gap-3"
          >
            <button
              type="button"
              className="text-slate-400 hover:text-slate-600 transition"
            >
              <Paperclip size={20} />
            </button>
            <div className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 flex items-center">
              <input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="bg-transparent text-xs text-slate-700 focus:outline-none w-full"
              />
              <Smile
                size={18}
                className="text-slate-400 cursor-pointer hover:text-slate-600"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-full shadow-md transition"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}