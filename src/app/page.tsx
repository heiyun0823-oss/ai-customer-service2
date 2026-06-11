"use client";

import { useState } from "react";
import { ChatPanel } from "@/components/chat-panel";
import { IntentsPanel } from "@/components/intents-panel";
import { TemplatesPanel } from "@/components/templates-panel";

type TabType = "chat" | "intents" | "templates";

const NAV_ITEMS: { key: TabType; label: string; icon: string }[] = [
  { key: "chat", label: "智能对话", icon: "💬" },
  { key: "intents", label: "意图配置", icon: "🎯" },
  { key: "templates", label: "回复模板", icon: "📋" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("chat");

  return (
    <div className="flex h-screen" style={{ backgroundColor: "#FAF8F6" }}>
      {/* Sidebar */}
      <div
        className="flex w-16 flex-col items-center border-r py-4 md:w-56 md:items-stretch md:px-3"
        style={{ borderColor: "#E8E4E0", backgroundColor: "#FFFFFF" }}
      >
        {/* Logo */}
        <div className="mb-6 flex items-center gap-2 px-2">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base"
            style={{ backgroundColor: "#F5E6DF" }}
          >
            🏠
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold" style={{ color: "#2D2D2D" }}>
              晓多客服
            </p>
            <p className="text-xs" style={{ color: "#7A7A7A" }}>
              Agent 平台
            </p>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all"
              style={{
                backgroundColor:
                  activeTab === item.key ? "#F5E6DF" : "transparent",
                color: activeTab === item.key ? "#C4836A" : "#7A7A7A",
                fontWeight: activeTab === item.key ? 600 : 400,
              }}
            >
              <span className="text-base">{item.icon}</span>
              <span className="hidden md:inline">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="mt-auto px-2">
          <div
            className="rounded-xl p-3 text-center"
            style={{ backgroundColor: "#FAF8F6" }}
          >
            <p className="text-xs" style={{ color: "#7A7A7A" }}>
              电商智能客服
            </p>
            <p className="text-xs" style={{ color: "#7A7A7A" }}>
              v1.0
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === "chat" && <ChatPanel />}
        {activeTab === "intents" && <IntentsPanel />}
        {activeTab === "templates" && <TemplatesPanel />}
      </div>
    </div>
  );
}
