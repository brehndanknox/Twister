"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Agent } from "@/types";

interface AgentPanelProps {
  agents: Agent[];
  currentAgent: string | null;
  completedAgents: string[];
  agentThoughts: Record<string, string>;
}

export default function AgentPanel({
  agents,
  currentAgent,
  completedAgents,
  agentThoughts,
}: AgentPanelProps) {
  const getAgentStatus = (agentId: string) => {
    if (currentAgent === agentId) return "active";
    if (completedAgents.includes(agentId)) return "complete";
    return "pending";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-radar-cyan border-radar-cyan bg-radar-cyan/10";
      case "complete":
        return "text-radar-green border-radar-green/50 bg-radar-green/5";
      default:
        return "text-text-muted border-storm-border bg-transparent";
    }
  };

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
        Agent Pipeline
      </h3>
      
      {agents.map((agent, index) => {
        const status = getAgentStatus(agent.id);
        const thought = agentThoughts[agent.id];
        
        return (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div
              className={`
                relative p-3 rounded-lg border transition-all duration-300
                ${getStatusColor(status)}
                ${status === "active" ? "shadow-glow-cyan" : ""}
              `}
            >
              {/* Connection line to next agent */}
              {index < agents.length - 1 && (
                <div 
                  className={`
                    absolute left-6 -bottom-2 w-0.5 h-4 
                    ${completedAgents.includes(agent.id) ? "bg-radar-green/50" : "bg-storm-border"}
                  `}
                />
              )}
              
              <div className="flex items-center gap-3">
                {/* Status indicator */}
                <div className="relative">
                  <span className="text-lg">{agent.icon}</span>
                  {status === "active" && (
                    <motion.div
                      className="absolute -inset-1 bg-radar-cyan/30 rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                  {status === "complete" && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-radar-green rounded-full flex items-center justify-center">
                      <span className="text-[8px]">✓</span>
                    </div>
                  )}
                </div>
                
                {/* Agent info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`font-medium text-sm ${status === "active" ? "glow-text" : ""}`}>
                      {agent.name}
                    </span>
                    {status === "active" && (
                      <motion.span
                        className="text-xs text-radar-cyan"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        LIVE
                      </motion.span>
                    )}
                  </div>
                  <p className="text-xs text-text-muted truncate">
                    {agent.description}
                  </p>
                </div>
              </div>
              
              {/* Thought bubble */}
              <AnimatePresence>
                {status === "active" && thought && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 pt-2 border-t border-radar-cyan/20"
                  >
                    <p className="text-xs text-radar-cyan/80 italic">
                      "{thought}"
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
