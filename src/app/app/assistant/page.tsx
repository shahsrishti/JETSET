"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Send, ThumbsUp, ThumbsDown, ArrowUpRight, X, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { searchKnowledge, type SearchResult } from "@/lib/knowledge-search";

interface Ticket {
  id: string;
  question: string;
  timestamp: string;
  priority: string;
  status: string;
  assignedTeam: string;
}

interface ChatMessage {
  id: string;
  type: "user" | "assistant" | "escalation";
  content: string;
  results?: SearchResult[];
  ticket?: Ticket;
  timestamp: Date;
}

const examplePrompts = [
  "How do instructors complete certification?",
  "How do I access onboarding documents?",
  "How do I prepare for studio opening?",
  "Where can I order equipment?",
];

let ticketCounter = 1000;
let messageCounter = 0;

export default function AssistantPage() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [, setTickets] = useState<Ticket[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    messageCounter++;
    const userMessage: ChatMessage = {
      id: `msg-${messageCounter}`,
      type: "user",
      content: searchQuery,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setQuery("");
    setIsSearching(true);

    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));

    const results = searchKnowledge(searchQuery);

    if (results.length > 0 && results[0].score > 0.35) {
      const best = results[0];
      messageCounter++;
      const assistantMessage: ChatMessage = {
        id: `msg-${messageCounter}`,
        type: "assistant",
        content: best.article.content,
        results,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } else {
      messageCounter++;
      const escalationMessage: ChatMessage = {
        id: `msg-${messageCounter}`,
        type: "escalation",
        content: searchQuery,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, escalationMessage]);
    }

    setIsSearching(false);
  };

  const handleEscalate = (question: string) => {
    ticketCounter++;
    const ticket: Ticket = {
      id: `OPS-${ticketCounter}`,
      question,
      timestamp: new Date().toLocaleString(),
      priority: "Medium",
      status: "Open",
      assignedTeam: "Operations Team",
    };
    setTickets((prev) => [...prev, ticket]);

    setMessages((prev) =>
      prev.map((msg) =>
        msg.type === "escalation" && msg.content === question
          ? { ...msg, ticket }
          : msg
      )
    );
  };

  const handleExampleClick = (prompt: string) => {
    handleSearch(prompt);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border px-6 py-4">
        <h1 className="text-lg font-semibold text-foreground">
          Operations Assistant
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Ask operational questions about Jetset Pilates franchise operations
        </p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mx-auto mb-4">
                <Search className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                How can I help?
              </h2>
              <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
                Search across 28+ Jetset Pilates operational SOPs and get
                instant answers.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 max-w-lg mx-auto">
                {examplePrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleExampleClick(prompt)}
                    className="text-left text-sm rounded-lg border border-border bg-card px-4 py-3 hover:bg-muted hover:border-primary/30 transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {message.type === "user" && (
                  <div className="flex justify-end">
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-sm px-4 py-2.5 max-w-[80%]">
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                )}

                {message.type === "assistant" && message.results && (
                  <div className="space-y-3">
                    {message.results.slice(0, 1).map((result) => (
                      <div
                        key={result.article.id}
                        className="rounded-xl border border-border bg-card overflow-hidden"
                      >
                        <div className="px-5 py-4 border-b border-border bg-muted/30">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-semibold text-foreground text-sm">
                                {result.article.title}
                              </h3>
                              <div className="flex items-center gap-2 mt-1.5">
                                <Badge variant="secondary" className="text-xs">
                                  {result.article.category}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  Confidence:{" "}
                                  {Math.round(result.score * 100)}%
                                </span>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-xs text-muted-foreground">
                                Response time
                              </p>
                              <p className="text-xs font-medium text-primary">
                                {result.article.responseTime}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="px-5 py-4">
                          <p className="text-sm text-foreground leading-relaxed">
                            {result.article.content}
                          </p>
                        </div>
                        <div className="px-5 py-3 border-t border-border flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">
                              Source: {result.article.id} — {result.matchType}{" "}
                              match
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 px-2 text-xs"
                            >
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              Helpful
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 px-2 text-xs"
                            >
                              <ThumbsDown className="h-3 w-3 mr-1" />
                              Not Helpful
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {message.type === "escalation" && !message.ticket && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <p className="text-sm text-amber-800 mb-3">
                      I couldn&apos;t confidently answer this question from the
                      existing knowledge base.
                    </p>
                    <p className="text-xs text-amber-700 mb-4">
                      Create an Operations Ticket to get this question answered
                      by the team?
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleEscalate(message.content)}
                        className="h-8 text-xs bg-amber-600 hover:bg-amber-700 text-white"
                      >
                        <ArrowUpRight className="h-3 w-3 mr-1" />
                        Escalate to Operations
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setMessages((prev) =>
                            prev.filter((m) => m.id !== message.id)
                          );
                        }}
                        className="h-8 text-xs"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                {message.type === "escalation" && message.ticket && (
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <p className="text-sm font-medium text-green-800">
                        Ticket Created — {message.ticket.id}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-green-700">Question:</span>
                        <p className="text-green-900 mt-0.5">
                          {message.ticket.question}
                        </p>
                      </div>
                      <div>
                        <span className="text-green-700">Priority:</span>
                        <p className="text-green-900 mt-0.5">
                          {message.ticket.priority}
                        </p>
                      </div>
                      <div>
                        <span className="text-green-700">Assigned:</span>
                        <p className="text-green-900 mt-0.5">
                          {message.ticket.assignedTeam}
                        </p>
                      </div>
                      <div>
                        <span className="text-green-700">Status:</span>
                        <p className="text-green-900 mt-0.5">
                          {message.ticket.status}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {isSearching && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm">Searching knowledge base...</span>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border px-6 py-4 bg-card">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch(query);
          }}
          className="max-w-3xl mx-auto flex gap-2"
        >
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask an operational question..."
            className="flex-1"
            disabled={isSearching}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!query.trim() || isSearching}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
