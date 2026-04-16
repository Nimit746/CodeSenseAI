import React from "react";
import { AlertTriangle, Terminal as TerminalIcon } from "lucide-react";

const Terminal = () => {
  const codeLines = [
    { number: 12, content: "export async function getUser(id: string) {" },
    { number: 13, content: '  const user = await db.query(`SELECT * FROM users WHERE id = "${id}" `)' },
    { number: 14, content: "  " },
    { number: 15, content: "  if (!user) {" },
    { number: 16, content: "    return null;" },
    { number: 17, content: "  }" },
    { number: 18, content: "  " },
    { number: 19, content: "  return user;" },
    { number: 20, content: "}" },
  ];

  return (
    <div className="relative w-full max-w-2xl bg-[#0d1117] rounded-xl overflow-hidden border border-gray-800 shadow-2xl font-mono text-sm leading-relaxed group">
      {/* Terminal Header */}
      <div className="bg-[#161b22] px-4 py-2 flex items-center gap-2 border-b border-gray-800">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        </div>
        <div className="ml-4 text-gray-500 text-xs flex justify-between w-full font-sans">
            <span className="flex items-center gap-2">
                <TerminalIcon size={12} />
                user_service.ts — PR #242
            </span>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-6 overflow-x-auto min-h-[300px]">
        {codeLines.map((line) => (
          <div key={line.number} className="flex group/line">
            <span className="w-8 text-gray-600 text-right pr-4 select-none shrink-0 border-r border-gray-800 mr-4 group-hover/line:text-gray-400 transition-colors">
              {line.number}
            </span>
            <pre className="text-gray-300">
              {line.content.split(/(\".*?\"|SELECT|FROM|WHERE|export|async|function|await|const|if|return|null)/g).map((part, i) => {
                if (/^".*"$/.test(part)) return <span key={i} className="text-[#a5d6ff]">{part}</span>;
                if (/SELECT|FROM|WHERE/.test(part)) return <span key={i} className="text-[#ff7b72]">{part}</span>;
                if (/export|async|function|await|const|if|return/.test(part)) return <span key={i} className="text-[#ff7b72]">{part}</span>;
                if (part === 'null') return <span key={i} className="text-[#79c0ff]">{part}</span>;
                return part;
              })}
            </pre>
          </div>
        ))}
      </div>

      {/* AI Alert Overlay */}
      <div className="absolute top-20 left-12 right-12 bg-[#1c1c24]/90 border border-[#a78bf9]/50 rounded-lg p-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md z-20 transform group-hover:scale-[1.02] transition-all duration-500">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-[#a78bf9]/20 rounded-lg shrink-0 border border-[#a78bf9]/30">
             <AlertTriangle size={20} className="text-[#a78bf9]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-[#f87171] uppercase tracking-widest">CRITICAL: SQL Injection Risk</span>
            </div>
            <p className="text-gray-300 text-[13px] leading-snug mb-4 font-sans">
              Detected un-sanitized input in raw query. Recommend using parameterized queries to prevent exploitation.
            </p>
            <div className="flex gap-4">
              <button className="text-[11px] font-bold bg-[#a78bf9] text-black px-4 py-2 rounded shadow-[0_0_15px_rgba(167,139,249,0.3)] hover:bg-[#957fcb] transition-all font-sans">
                Apply Fix
              </button>
              <button className="text-[11px] font-bold text-gray-400 px-4 py-2 hover:text-white transition-colors border border-gray-700 rounded font-sans">
                Dismiss
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
