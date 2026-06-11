"use client";

import { useState } from "react";
import { INTENTS, FALLBACK_RESPONSE } from "@/lib/intents";
import type { Intent } from "@/lib/intents";

export function TemplatesPanel() {
  const [activeTab, setActiveTab] = useState<string>("return_exchange");
  const activeIntent = INTENTS.find((i) => i.id === activeTab);

  return (
    <div className="h-full overflow-y-auto px-6 py-6" style={{ backgroundColor: "#FAF8F6" }}>
      <div className="mx-auto max-w-4xl">
        <div className="mb-6">
          <h2 className="mb-2 text-xl font-semibold" style={{ color: "#2D2D2D" }}>
            回复模板
          </h2>
          <p className="text-sm" style={{ color: "#7A7A7A" }}>
            每个意图对应一个标准回复模板，包含槽位填充和兜底策略
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-2">
          {INTENTS.map((intent: Intent) => (
            <button
              key={intent.id}
              onClick={() => setActiveTab(intent.id)}
              className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition-all"
              style={{
                borderColor: activeTab === intent.id ? intent.color : "#E8E4E0",
                backgroundColor: activeTab === intent.id ? `${intent.color}10` : "#FFFFFF",
                color: activeTab === intent.id ? intent.color : "#7A7A7A",
                fontWeight: activeTab === intent.id ? 600 : 400,
              }}
            >
              <span>{intent.icon}</span>
              {intent.name}
            </button>
          ))}
          <button
            onClick={() => setActiveTab("fallback")}
            className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition-all"
            style={{
              borderColor: activeTab === "fallback" ? "#7A7A7A" : "#E8E4E0",
              backgroundColor: activeTab === "fallback" ? "#F5F5F5" : "#FFFFFF",
              color: activeTab === "fallback" ? "#2D2D2D" : "#7A7A7A",
              fontWeight: activeTab === "fallback" ? 600 : 400,
            }}
          >
            🔄 兜底回复
          </button>
        </div>

        {/* Content */}
        {activeTab === "fallback" ? (
          <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#E8E4E0" }}>
            <div className="mb-4 flex items-center gap-2">
              <span className="text-lg">🔄</span>
              <h3 className="text-base font-semibold" style={{ color: "#2D2D2D" }}>
                兜底回复策略
              </h3>
            </div>
            <p className="mb-4 text-xs" style={{ color: "#7A7A7A" }}>
              当无法识别用户意图时，使用此兜底回复引导用户
            </p>
            <div
              className="rounded-xl p-5 text-sm leading-relaxed whitespace-pre-wrap"
              style={{ backgroundColor: "#FAF8F6", color: "#2D2D2D" }}
            >
              {FALLBACK_RESPONSE}
            </div>
            <div className="mt-4 rounded-lg border p-4" style={{ borderColor: "#E8E4E0" }}>
              <p className="text-xs font-medium" style={{ color: "#2D2D2D" }}>
                策略说明
              </p>
              <ul className="mt-2 space-y-1 text-xs" style={{ color: "#7A7A7A" }}>
                <li>• 当 LLM 无法判断用户意图时触发</li>
                <li>• 列出所有可用意图，引导用户选择</li>
                <li>• 给出具体问题示例降低用户表达门槛</li>
                <li>• 语气友好，避免用户产生挫败感</li>
              </ul>
            </div>
          </div>
        ) : (
          activeIntent && (
            <div className="space-y-4">
              {/* Response Template */}
              <div className="rounded-xl border bg-white p-6" style={{ borderColor: activeIntent.color }}>
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-lg">{activeIntent.icon}</span>
                  <h3 className="text-base font-semibold" style={{ color: "#2D2D2D" }}>
                    {activeIntent.name} — 回复模板
                  </h3>
                </div>

                {/* Slot info */}
                <div className="mb-4 flex flex-wrap gap-2">
                  {activeIntent.requiredSlots.map((slot) => (
                    <span
                      key={slot.name}
                      className="rounded-md px-2 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: `${activeIntent.color}15`,
                        color: activeIntent.color,
                      }}
                    >
                      {`{${slot.name}}`} = {slot.label}
                    </span>
                  ))}
                </div>

                <div
                  className="rounded-xl p-5 text-sm leading-relaxed whitespace-pre-wrap"
                  style={{ backgroundColor: "#FAF8F6", color: "#2D2D2D" }}
                >
                  {activeIntent.responseTemplate}
                </div>
              </div>

              {/* Multi-turn追问策略 */}
              <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#E8E4E0" }}>
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-lg">💬</span>
                  <h3 className="text-base font-semibold" style={{ color: "#2D2D2D" }}>
                    多轮追问策略
                  </h3>
                </div>
                <p className="mb-3 text-xs" style={{ color: "#7A7A7A" }}>
                  当用户信息不全时，Agent 按以下顺序主动追问
                </p>
                <div className="space-y-2">
                  {activeIntent.requiredSlots.map((slot, index) => (
                    <div
                      key={slot.name}
                      className="flex items-start gap-3 rounded-lg border p-3"
                      style={{ borderColor: "#E8E4E0" }}
                    >
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: activeIntent.color }}
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium" style={{ color: "#2D2D2D" }}>
                          追问「{slot.label}」
                        </p>
                        <p className="text-xs" style={{ color: "#7A7A7A" }}>
                          {slot.description}，例如：&ldquo;{slot.example}&rdquo;
                        </p>
                        <p className="mt-1 text-xs italic" style={{ color: activeIntent.color }}>
                          追问示例：&ldquo;请问您的{slot.label}是什么？{slot.description}，例如{slot.example}。&rdquo;
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 问法示例 */}
              <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#E8E4E0" }}>
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-lg">📝</span>
                  <h3 className="text-base font-semibold" style={{ color: "#2D2D2D" }}>
                    用户问法示例
                  </h3>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {activeIntent.examples.map((ex) => (
                    <div
                      key={ex.id}
                      className="rounded-lg border px-4 py-2.5 text-sm"
                      style={{ borderColor: "#E8E4E0", color: "#2D2D2D" }}
                    >
                      &ldquo;{ex.question}&rdquo;
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
