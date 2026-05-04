import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  color: string;
  url: string;
}

const TRACKS: Track[] = [
  { 
    id: 1, 
    title: "NEON PURSUIT", 
    artist: "AI VOX-1", 
    duration: "3:42", 
    color: "#00F3FF",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
  },
  { 
    id: 2, 
    title: "SYNTHETIC DREAMS", 
    artist: "CHIP-TUNE", 
    duration: "2:58", 
    color: "#FF00E5",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  { 
    id: 3, 
    title: "PULSE GRID", 
    artist: "WAVE RUNNER", 
    duration: "4:15", 
    color: "#00FF9C",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    const handleEnded = () => {
      nextTrack();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const newProgress = (x / width) * 100;
    audio.currentTime = (x / width) * audio.duration;
    setProgress(newProgress);
  };

  return (
    <div className="h-full flex items-center px-8 gap-12 w-full max-w-screen-2xl mx-auto">
      <audio ref={audioRef} src={currentTrack.url} />

      {/* Track Info (Left) */}
      <div className="flex items-center gap-4 min-w-[240px] w-64 shrink-0">
        <div className="w-14 h-14 bg-zinc-800 rounded-lg overflow-hidden border border-zinc-700 relative shrink-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent" />
          <div className="w-full h-full flex flex-col items-center justify-center">
            <Music className="w-6 h-6 text-green-500 animate-pulse" />
          </div>
        </div>
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
            >
              <h3 className="text-sm font-bold text-white truncate uppercase tracking-tight">
                {currentTrack.title}
              </h3>
              <p className="text-[10px] text-zinc-500 truncate uppercase font-mono tracking-widest">
                {currentTrack.artist} • {currentTrack.duration}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Main Controls (Center) */}
      <div className="flex-1 flex flex-col items-center gap-2 max-w-2xl px-4">
        <div className="flex items-center gap-6">
          <button 
            onClick={prevTrack}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-1" />
            )}
          </button>

          <button 
            onClick={nextTrack}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>

        <div className="w-full flex items-center gap-3">
          <span className="text-[10px] font-mono text-zinc-500 w-8 text-right font-medium">
            {Math.floor((audioRef.current?.currentTime || 0) / 60)}:{(Math.floor((audioRef.current?.currentTime || 0) % 60)).toString().padStart(2, '0')}
          </span>
          
          <div 
            className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden relative cursor-pointer group"
            onClick={handleSeek}
          >
            <motion.div 
              className="absolute top-0 left-0 h-full bg-green-500 shadow-[0_0_10px_#22c55e]"
              style={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `${progress}%`, marginLeft: '-6px' }}
            />
          </div>
          
          <span className="text-[10px] font-mono text-zinc-500 w-8 font-medium">
            {currentTrack.duration}
          </span>
        </div>
      </div>

      {/* Volume (Right) */}
      <div className="w-64 flex items-center justify-end gap-4 shrink-0 px-2">
        <Volume2 className="w-4 h-4 text-zinc-500" />
        <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full w-2/3 bg-zinc-400 opacity-50" />
        </div>
      </div>
    </div>
  );
}
