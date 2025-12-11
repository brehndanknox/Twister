"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Loader2, Zap } from "lucide-react";

interface URLInputProps {
  url: string;
  setUrl: (url: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export default function URLInput({
  url,
  setUrl,
  onAnalyze,
  isAnalyzing,
}: URLInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url && !isAnalyzing) {
      onAnalyze();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && url && !isAnalyzing) {
      onAnalyze();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`
          relative flex items-center gap-3 p-2 rounded-xl border-2 transition-all duration-300
          ${isFocused 
            ? "border-radar-cyan bg-radar-cyan/5 shadow-glow-cyan" 
            : "border-storm-border bg-storm-bg hover:border-storm-hover"
          }
        `}
      >
        {/* Search icon */}
        <div className="pl-2">
          <Search 
            className={`w-5 h-5 transition-colors ${isFocused ? "text-radar-cyan" : "text-text-muted"}`} 
          />
        </div>
        
        {/* Input */}
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder="Enter URL to tear down (e.g., https://stripe.com)"
          className="flex-1 bg-transparent text-text-primary placeholder:text-text-muted outline-none text-sm"
          disabled={isAnalyzing}
        />
        
        {/* Analyze button */}
        <motion.button
          type="submit"
          disabled={!url || isAnalyzing}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all
            ${url && !isAnalyzing
              ? "bg-radar-green text-storm-bg hover:shadow-glow-green"
              : "bg-storm-border text-text-muted cursor-not-allowed"
            }
          `}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Analyzing</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Tear Down</span>
            </>
          )}
        </motion.button>
      </div>
      
      {/* Helper text */}
      <p className="mt-2 text-xs text-text-muted">
        Twister will analyze UI/UX, research competitors, critique positioning, and generate strategic recommendations.
      </p>
    </form>
  );
}
