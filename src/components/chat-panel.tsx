"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar } from "@/components/ui/avatar";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const QUICK_QUESTIONS = [
  { label: "退换货申请", text: "我买的裙子太大了，想换个小一码" },
  { label: "物流查询", text: "我的订单什么时候发货？订单号是XD20260515001" },
  { label: "尺码推荐", text: "165cm，50kg穿什么码合适？" },
];

export function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent, scrollToBottom]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: "user",
        content: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsLoading(true);
      setStreamingContent("");

      const chatHistory = [...messages, userMsg].map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: chatHistory }),
        });

        if (!response.ok) {
          throw new Error("请求失败");
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("无法读取响应流");

        const decoder = new TextDecoder();
        let fullContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data);
                if (parsed.error) {
                  fullContent += `\n\n⚠️ ${parsed.error}`;
                  setStreamingContent(fullContent);
                } else if (parsed.content) {
                  fullContent += parsed.content;
                  setStreamingContent(fullContent);
                }
              } catch {
                // skip invalid JSON
              }
            }
          }
        }

        const assistantMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: fullContent,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, assistantMsg]);
        setStreamingContent("");
      } catch (error) {
        const errorMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "抱歉，网络出了点问题，请稍后重试。如需紧急帮助，请联系人工客服：400-XXX-XXXX",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMsg]);
        setStreamingContent("");
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setStreamingContent("");
  };

  const formatContent = (content: string) => {
    // Simple markdown-like formatting
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, "<br />");
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-6 py-4" style={{ borderColor: "#E8E4E0" }}>
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full text-lg"
            style={{ backgroundColor: "#F5E6DF" }}
          >
            👩‍💼
          </div>
          <div>
            <h2 className="text-base font-semibold" style={{ color: "#2D2D2D" }}>
              晓多智能客服
            </h2>
            <p className="text-xs" style={{ color: "#7A7A7A" }}>
              在线 · 女装售后咨询
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearChat}
          className="text-xs"
          style={{ color: "#7A7A7A" }}
        >
          清空对话
        </Button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6" style={{ backgroundColor: "#FAF8F6" }}>
        {messages.length === 0 && !streamingContent && (
          <div className="flex h-full flex-col items-center justify-center gap-6">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-full text-3xl"
              style={{ backgroundColor: "#F5E6DF" }}
            >
              👩‍💼
            </div>
            <div className="text-center">
              <h3 className="mb-2 text-lg font-semibold" style={{ color: "#2D2D2D" }}>
                您好，我是晓多智能客服
              </h3>
              <p className="text-sm" style={{ color: "#7A7A7A" }}>
                可以帮您处理退换货、物流查询、尺码推荐等问题
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q.label}
                  onClick={() => sendMessage(q.text)}
                  className="rounded-full border px-4 py-2 text-sm transition-all hover:scale-[1.02] hover:shadow-sm"
                  style={{
                    borderColor: "#E8E4E0",
                    color: "#C4836A",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  {q.label}
                </button>
              ))}
            </div>
            <div className="mt-2 grid max-w-lg grid-cols-1 gap-2 sm:grid-cols-3">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q.label + "-detail"}
                  onClick={() => sendMessage(q.text)}
                  className="rounded-xl border p-3 text-left text-xs transition-all hover:shadow-md"
                  style={{
                    borderColor: "#E8E4E0",
                    backgroundColor: "#FFFFFF",
                    color: "#2D2D2D",
                  }}
                >
                  <span className="mb-1 block font-medium" style={{ color: "#C4836A" }}>
                    {q.label}
                  </span>
                  <span style={{ color: "#7A7A7A" }}>&ldquo;{q.text}&rdquo;</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mx-auto max-w-2xl space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className="flex max-w-[80%] gap-2">
                {msg.role === "assistant" && (
                  <div
                    className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm"
                    style={{ backgroundColor: "#F5E6DF" }}
                  >
                    👩‍💼
                  </div>
                )}
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-md"
                      : "rounded-bl-md"
                  }`}
                  style={{
                    backgroundColor:
                      msg.role === "user" ? "#F5E6DF" : "#FFFFFF",
                    color: "#2D2D2D",
                    boxShadow:
                      msg.role === "assistant" ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: formatContent(msg.content),
                  }}
                />
              </div>
            </div>
          ))}

          {/* Streaming content */}
          {streamingContent && (
            <div className="flex justify-start">
              <div className="flex max-w-[80%] gap-2">
                <div
                  className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm"
                  style={{ backgroundColor: "#F5E6DF" }}
                >
                  👩‍💼
                </div>
                <div
                  className="rounded-2xl rounded-bl-md px-4 py-3 text-sm leading-relaxed"
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#2D2D2D",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    dangerouslySetInnerHTML={{
                      __html: formatContent(streamingContent),
                    }}
                  />
                  <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse" style={{ backgroundColor: "#C4836A" }} />
                </div>
              </div>
            </div>
          )}

          {/* Loading indicator */}
          {isLoading && !streamingContent && (
            <div className="flex justify-start">
              <div className="flex gap-2">
                <div
                  className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm"
                  style={{ backgroundColor: "#F5E6DF" }}
                >
                  👩‍💼
                </div>
                <div
                  className="flex items-center gap-1.5 rounded-2xl rounded-bl-md px-4 py-3"
                  style={{
                    backgroundColor: "#FFFFFF",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  }}
                >
                  <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#C4836A", animationDelay: "0ms" }} />
                  <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#E8957A", animationDelay: "150ms" }} />
                  <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#C4836A", animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="border-t px-4 py-3" style={{ borderColor: "#E8E4E0", backgroundColor: "#FFFFFF" }}>
        <div className="mx-auto flex max-w-2xl gap-2">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="请输入您的问题..."
            className="min-h-[44px] max-h-[120px] resize-none rounded-xl border-none text-sm"
            style={{
              backgroundColor: "#FAF8F6",
              color: "#2D2D2D",
            }}
            disabled={isLoading}
            rows={1}
          />
          <Button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            className="h-[44px] shrink-0 rounded-xl px-6 text-sm font-medium"
            style={{
              backgroundColor: input.trim() ? "#C4836A" : "#E8E4E0",
              color: input.trim() ? "#FFFFFF" : "#7A7A7A",
            }}
          >
            发送
          </Button>
        </div>
        <p className="mx-auto mt-2 max-w-2xl text-center text-xs" style={{ color: "#7A7A7A" }}>
          按 Enter 发送，Shift + Enter 换行
        </p>
      </div>
    </div>
  );
}
