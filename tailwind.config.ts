import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Storm radar palette
        storm: {
          bg: '#0a0e13',
          panel: '#0d1117',
          border: '#1c2432',
          hover: '#161d29',
        },
        radar: {
          green: '#00ff6a',
          cyan: '#00d4ff',
          blue: '#0088ff',
          purple: '#8b5cf6',
          red: '#ff3b5c',
          yellow: '#ffd93d',
          orange: '#ff6b35',
        },
        text: {
          primary: '#e6edf3',
          secondary: '#8b949e',
          muted: '#484f58',
        }
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(0, 255, 106, 0.3)',
        'glow-cyan': '0 0 20px rgba(0, 212, 255, 0.3)',
        'glow-purple': '0 0 20px rgba(139, 92, 246, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 2s ease-in-out infinite',
      },
      keyframes: {
        scan: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
};

export default config;
