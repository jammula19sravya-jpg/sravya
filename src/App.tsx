/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music, Gamepad2, Radio, Sparkles, Play } from 'lucide-react';

export default function App() {
  return (
    <div className="h-screen bg-[#050505] text-zinc-100 font-sans flex flex-col overflow-hidden relative selection:bg-green-500 selection:text-black">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-grid-green" />
      
      {/* Header */}
      <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950/80 backdrop-blur-md z-20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center shadow-[0_0_15px_#22c55e]">
            <Radio className="w-5 h-5 text-black" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter uppercase italic">
            SynthArcade <span className="text-green-500">v2.0</span>
          </h1>
        </div>
        
        <div className="flex gap-8 items-center">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">Current Session</span>
            <span className="text-2xl font-mono text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.6)]">001,420</span>
          </div>
          <div className="w-px h-8 bg-zinc-800"></div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">Global High Score</span>
            <span className="text-2xl font-mono text-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.6)]">012,850</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex overflow-hidden z-10 relative">
        
        {/* Left Sidebar: Playlist Info */}
        <aside className="hidden lg:flex w-72 border-r border-zinc-800 bg-zinc-950/40 p-6 flex-col gap-6 backdrop-blur-sm self-stretch">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
              <Music className="w-3 h-3" />
              Playlist: Night City
            </h2>
            <div className="space-y-1">
              <div className="p-3 bg-zinc-900 border border-zinc-700 rounded-lg flex items-center gap-3 ring-1 ring-green-500/50">
                <div className="w-10 h-10 bg-zinc-800 rounded flex items-center justify-center text-green-400 shrink-0">
                  <Play className="w-4 h-4 animate-pulse fill-current" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-medium truncate text-green-400">Cyber Drift</p>
                  <p className="text-[10px] text-zinc-500 truncate">NEON_GHOST_AI</p>
                </div>
              </div>
              {[2, 3].map(i => (
                <div key={i} className="p-3 hover:bg-zinc-900/50 rounded-lg flex items-center gap-3 cursor-pointer border border-transparent transition-colors">
                  <div className="w-10 h-10 bg-zinc-900 rounded flex items-center justify-center text-zinc-600 shrink-0 font-mono text-xs">0{i}</div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-medium truncate text-zinc-300">Midnight Pulse</p>
                    <p className="text-[10px] text-zinc-500 truncate">SYNTH_WAVE_0{i}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-auto p-4 bg-pink-500/10 border border-pink-500/20 rounded-xl">
            <p className="text-[10px] text-pink-400 uppercase font-bold mb-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              SYSTEM TIP
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Collect the <span className="text-pink-400 font-bold">Neon Cells</span> to synchronize with the beat and boost score.
            </p>
          </div>
        </aside>

        {/* Center: Game Stage */}
        <section className="flex-1 bg-black flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/20 blur-[120px] rounded-full animate-pulse" />
          </div>
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="z-10 bg-zinc-950 p-8 border-4 border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,1)] rounded-sm"
          >
            <SnakeGame />
          </motion.div>
          
          <div className="absolute top-6 left-1/2 -translate-x-1/2 px-4 py-1 bg-zinc-900 border border-zinc-700/50 rounded-full text-[10px] uppercase tracking-widest text-zinc-500 font-mono">
            Location: District 09
          </div>
        </section>

        {/* Right Sidebar: Analytics */}
        <aside className="hidden xl:flex w-72 border-l border-zinc-800 bg-zinc-950/40 p-6 flex-col backdrop-blur-sm self-stretch">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-2">
            <Radio className="w-3 h-3" />
            Arcade Diagnostics
          </h2>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] text-zinc-500 uppercase tracking-tighter">
                <span className="font-mono">Energy Core</span>
                <span>84%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '84%' }}
                  className="h-full bg-green-500 shadow-[0_0_8px_#22c55e]" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] text-zinc-500 uppercase tracking-tighter">
                <span className="font-mono">Sync Rate</span>
                <span>Optimal</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '95%' }}
                  className="h-full bg-cyan-500 shadow-[0_0_8px_#06b6d4]" 
                />
              </div>
            </div>
          </div>
          
          <div className="mt-auto flex flex-col items-center gap-4">
            <div className="w-32 h-32 relative">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="#18181b" strokeWidth="2" />
                <motion.circle 
                  cx="18" cy="18" r="16" fill="none" stroke="#22c55e" strokeWidth="2" 
                  strokeDasharray="100, 100"
                  initial={{ strokeDasharray: "0, 100" }}
                  animate={{ strokeDasharray: "75, 100" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">x4</span>
                <span className="text-[8px] uppercase text-zinc-500 tracking-tighter font-mono">Multiplier</span>
              </div>
            </div>
            <p className="text-center text-[10px] text-zinc-500 italic font-mono uppercase tracking-widest">
              Live BPM: 128
            </p>
          </div>
        </aside>
      </main>

      {/* Footer: Music Player Fixed */}
      <footer className="relative h-24 border-t border-zinc-800 bg-zinc-950/90 backdrop-blur-xl z-20 shrink-0">
        <MusicPlayer />
      </footer>
    </div>
  );
}
