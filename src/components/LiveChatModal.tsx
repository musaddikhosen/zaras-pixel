import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { STORE_SETTINGS } from '../data/storeData';
import { useStore } from '../context/StoreContext';

const QUICK_TOPICS = [
  'Delivery charges across Bangladesh?',
  'Do you offer Cash on Delivery?',
  'What is the sample return policy?',
];

export function LiveChatModal() {
  const { isChatOpen, closeChat } = useStore();
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'store',
      text: 'Welcome to Zaras Enterprise! This is a frontend support demonstration. Ask a quick question below or use the editable WhatsApp placeholder link.',
    },
  ]);
  const [draft, setDraft] = useState('');

  if (!isChatOpen) return null;

  const sendReply = (userText: string) => {
    const trimmed = userText.trim();
    if (!trimmed) return;

    let reply =
      'Thank you for reaching out! In production, this widget connects to your configured Zaras Enterprise WhatsApp or live support desk.';
    const lower = trimmed.toLowerCase();
    if (lower.includes('delivery') || lower.includes('shipping')) {
      reply = `Standard nationwide delivery is ৳${STORE_SETTINGS.standardDeliveryFee}, and free on orders over ৳${STORE_SETTINGS.freeDeliveryThreshold.toLocaleString('en-US')}.`;
    } else if (lower.includes('cash') || lower.includes('cod') || lower.includes('payment')) {
      reply = 'Yes! Cash on Delivery (COD) is available across all 8 divisions of Bangladesh.';
    } else if (lower.includes('return') || lower.includes('exchange')) {
      reply =
        'Our sample storefront policy displays a 3-day return & exchange window, configurable in store settings.';
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `s-${Date.now() + 1}`, sender: 'store', text: reply },
    ]);
    setDraft('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Zaras Enterprise Customer Support"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4"
    >
      <div className="w-full sm:max-w-md bg-[#FFF7EF] rounded-t-3xl sm:rounded-2xl border border-[#EEDBCD] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">
        <div className="bg-[#FD5D02] text-white px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-5 h-5" />
            <div>
              <h2 className="text-sm font-bold leading-tight">Zaras Support Desk</h2>
              <p className="text-[11px] text-white/90">Frontend Demo Concierge</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeChat}
            aria-label="Close support chat"
            className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FFF7EF]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#FD5D02] text-white rounded-br-sm'
                    : 'bg-white border border-[#EEDBCD] text-[#30261F] rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          <div className="pt-2 flex flex-wrap gap-1.5">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => sendReply(topic)}
                className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FCEBDD] text-[#E94D00] hover:bg-[#FD5D02] hover:text-white transition-colors cursor-pointer"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-2 bg-[#FCEBDD]/60 border-t border-[#EEDBCD] flex items-center justify-between text-xs text-[#786B60]">
          <span>WhatsApp Link (Editable Placeholder)</span>
          <a
            href={STORE_SETTINGS.whatsappPlaceholder}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#FD5D02] hover:underline"
          >
            Open WhatsApp Placeholder
          </a>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendReply(draft);
          }}
          className="p-3 bg-white border-t border-[#EEDBCD] flex items-center gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask about décor, COD, or sizing..."
            className="flex-1 text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-full px-3.5 py-2 focus:outline-none focus:border-[#FD5D02]"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-9 h-9 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
