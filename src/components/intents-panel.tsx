"use client";

import { useState } from "react";
import { INTENTS } from "@/lib/intents";
import type { Intent } from "@/lib/intents";
import { Badge } from "@/components/ui/badge";

export function IntentsPanel() {
  const [expandedIntent, setExpandedIntent] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedIntent(expandedIntent === id ? null : id);
  };

  return (
    <div className="h-full overflow-y-auto px-6 py-6" style={{ backgroundColor: "#FAF8F6" }}>
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h2 className="mb-2 text-xl font-semibold" style={{ color: "#2D2D2D" }}>
            意图配置
          </h2>
          <p className="text-sm" style={{ color: "#7A7A7A" }}>
            晓多智能客服支持 3 个核心意图，覆盖女装电商常见售后场景
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {INTENTS.map((intent: Intent) => (
            <div
              key={intent.id}
              className="cursor-pointer rounded-xl border bg-white p-5 transition-all hover:shadow-md"
              style={{ borderColor: expandedIntent === intent.id ? intent.color : "#E8E4E0" }}
              onClick={() => toggleExpand(intent.id)}
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="text-2xl">{intent.icon}</span>
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: "#2D2D2D" }}>
                    {intent.name}
                  </h3>
                  <p className="text-xs" style={{ color: "#7A7A7A" }}>
                    {intent.nameEn}
                  </p>
                </div>
              </div>

              <p className="mb-3 text-xs leading-relaxed" style={{ color: "#7A7A7A" }}>
                {intent.description}
              </p>

              {/* Required slots */}
              <div className="mb-3">
                <p className="mb-1.5 text-xs font-medium" style={{ color: "#2D2D2D" }}>
                  必填槽位
                </p>
                <div className="flex flex-wrap gap-1">
                  {intent.requiredSlots.map((slot) => (
                    <Badge
                      key={slot.name}
                      variant="outline"
                      className="text-xs"
                      style={{
                        borderColor: intent.color,
                        color: intent.color,
                        backgroundColor: `${intent.color}10`,
                      }}
                    >
                      {slot.label}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Examples count */}
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "#7A7A7A" }}>
                  {intent.examples.length} 条问法示例
                </span>
                <span
                  className="text-xs transition-transform"
                  style={{
                    color: intent.color,
                    transform: expandedIntent === intent.id ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  ▼
                </span>
              </div>

              {/* Expanded: examples */}
              {expandedIntent === intent.id && (
                <div className="mt-4 border-t pt-4" style={{ borderColor: "#E8E4E0" }}>
                  <p className="mb-2 text-xs font-medium" style={{ color: "#2D2D2D" }}>
                    问法示例
                  </p>
                  <div className="space-y-2">
                    {intent.examples.map((ex) => (
                      <div
                        key={ex.id}
                        className="rounded-lg px-3 py-2 text-xs"
                        style={{ backgroundColor: "#FAF8F6", color: "#2D2D2D" }}
                      >
                        &ldquo;{ex.question}&rdquo;
                      </div>
                    ))}
                  </div>

                  <div className="mt-3">
                    <p className="mb-2 text-xs font-medium" style={{ color: "#2D2D2D" }}>
                      槽位详情
                    </p>
                    <div className="space-y-2">
                      {intent.requiredSlots.map((slot) => (
                        <div
                          key={slot.name}
                          className="rounded-lg border p-2 text-xs"
                          style={{ borderColor: "#E8E4E0" }}
                        >
                          <span className="font-medium" style={{ color: intent.color }}>
                            {slot.label}
                          </span>
                          <span style={{ color: "#7A7A7A" }}> — {slot.description}</span>
                          <br />
                          <span style={{ color: "#7A7A7A" }}>
                            示例：{slot.example}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
