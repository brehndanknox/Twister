"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AgentPanel from "@/components/AgentPanel";
import URLInput from "@/components/URLInput";
import Report from "@/components/Report";
import { Agent, AnalysisState } from "@/types";

const AGENTS: Agent[] = [
  { id: "screenshot", name: "Screenshot", icon: "📸", description: "Capturing target" },
  { id: "vision", name: "Vision", icon: "👁️", description: "Analyzing UI/UX" },
  { id: "research", name: "Research", icon: "🔍", description: "Gathering intel" },
  { id: "positioning", name: "Positioning", icon: "🎯", description: "Analyzing messaging" },
  { id: "critique", name: "Critique", icon: "📝", description: "Synthesizing findings" },
  { id: "advocate", name: "Devil's Advocate", icon: "😈", description: "Challenging assumptions" },
  { id: "synthesis", name: "Synthesis", icon: "🔮", description: "Resolving debate" },
  { id: "strategy", name: "Strategy", icon: "🧠", description: "Generating recommendations" },
  { id: "generative", name: "Generative", icon: "✨", description: "Creating mockups" },
];

export default function Home() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentAgent, setCurrentAgent] = useState<string | null>(null);
  const [agentThoughts, setAgentThoughts] = useState<Record<string, string>>({});
  const [completedAgents, setCompletedAgents] = useState<string[]>([]);
  const [report, setReport] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = async () => {
    if (!url) return;
    
    setIsAnalyzing(true);
    setError(null);
    setReport(null);
    setCompletedAgents([]);
    setAgentThoughts({});

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) throw new Error("Analysis failed");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter(Boolean);

        for (const line of lines) {
          try {
            const data = JSON.parse(line);
            
            if (data.type === "agent_start") {
              setCurrentAgent(data.agent);
            } else if (data.type === "agent_thinking") {
              setAgentThoughts(prev => ({
                ...prev,
                [data.agent]: data.thought
              }));
            } else if (data.type === "agent_complete") {
              setCompletedAgents(prev => [...prev, data.agent]);
              setCurrentAgent(null);
            } else if (data.type === "report") {
              setReport(data.report);
            } else if (data.type === "error") {
              setError(data.message);
            }
          } catch (e) {
            // Skip malformed JSON lines
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setIsAnalyzing(false);
      setCurrentAgent(null);
    }
  };

  return (
    <div className="flex h-screen bg-storm-bg">
      {/* Left Panel - Agent Orchestration */}
      <div className="w-80 border-r border-storm-border bg-storm-panel flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-storm-border">
          <h1 className="text-2xl font-bold text-radar-green glow-text">
            🌪️ TWISTER
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            AI Product Teardown Engine
          </p>
        </div>

        {/* Agent List */}
        <div className="flex-1 overflow-y-auto p-4">
          <AgentPanel
            agents={AGENTS}
            currentAgent={currentAgent}
            completedAgents={completedAgents}
            agentThoughts={agentThoughts}
          />
        </div>

        {/* Status Bar */}
        <div className="p-4 border-t border-storm-border">
          {isAnalyzing ? (
            <div className="flex items-center gap-2 text-radar-cyan">
              <span className="animate-pulse">●</span>
              <span className="text-sm">Analysis in progress...</span>
            </div>
          ) : completedAgents.length > 0 ? (
            <div className="flex items-center gap-2 text-radar-green">
              <span>✓</span>
              <span className="text-sm">Analysis complete</span>
            </div>
          ) : (
            <div className="text-text-muted text-sm">
              Ready to analyze
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* URL Input Header */}
        <div className="p-6 border-b border-storm-border bg-storm-panel">
          <URLInput
            url={url}
            setUrl={setUrl}
            onAnalyze={runAnalysis}
            isAnalyzing={isAnalyzing}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {error ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-radar-red"
              >
                {error}
              </motion.div>
            ) : report ? (
              <Report report={report} />
            ) : isAnalyzing ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full"
              >
                <div className="w-32 h-32 relative">
                  <div className="absolute inset-0 border-4 border-radar-green/20 rounded-full" />
                  <div className="absolute inset-0 border-4 border-transparent border-t-radar-green rounded-full animate-spin" />
                  <div className="absolute inset-4 border-4 border-radar-cyan/20 rounded-full" />
                  <div className="absolute inset-4 border-4 border-transparent border-t-radar-cyan rounded-full animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
                </div>
                <p className="mt-6 text-text-secondary">Tearing down target...</p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                <div className="text-6xl mb-4">🌪️</div>
                <h2 className="text-2xl font-semibold text-text-primary mb-2">
                  Enter a URL to begin
                </h2>
                <p className="text-text-secondary max-w-md">
                  Twister will analyze the product's UI, research competitors, 
                  critique positioning, and generate strategic recommendations.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
