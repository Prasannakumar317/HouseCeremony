import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { eventDetails } from '../config/eventDetails';

const SESSION_PREF_KEY = 'griha_pravesham_music_pref';

export default function MusicPlayer({ shouldAutoStart = false }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = new Audio(eventDetails.music.src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = eventDetails.music.defaultVolume ?? 0.3;
    audioRef.current = audio;

    try {
      const saved = sessionStorage.getItem(SESSION_PREF_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.muted === 'boolean') {
          audio.muted = parsed.muted;
          setIsMuted(parsed.muted);
        }
      }
    } catch {
      // Ignore storage errors
    }

    const handleEnded = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const savePreference = (playing, muted) => {
    try {
      sessionStorage.setItem(SESSION_PREF_KEY, JSON.stringify({ playing, muted }));
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (!shouldAutoStart || hasInteracted || !audioRef.current) return;
    setHasInteracted(true);

    let shouldSkipPlay = false;
    try {
      const saved = sessionStorage.getItem(SESSION_PREF_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.playing === false) {
          shouldSkipPlay = true;
        }
      }
    } catch {
      // Ignore
    }

    if (!shouldSkipPlay) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          savePreference(true, audioRef.current.muted);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [shouldAutoStart, hasInteracted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setHasInteracted(true);

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      savePreference(false, isMuted);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
        savePreference(true, isMuted);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
    savePreference(isPlaying, nextMuted);
  };

  return (
    <div
      className="fixed right-2.5 top-2.5 z-40 flex items-center gap-1.5 rounded-full border-2 border-[#D4AF37] bg-gradient-to-r from-[#064E3B]/95 to-[#0B3D47]/95 p-1 shadow-[0_0_0_1px_rgba(248,231,161,0.35),0_10px_28px_rgba(0,0,0,0.35)] backdrop-blur-md sm:right-5 sm:top-5 sm:p-1.5"
      role="region"
      aria-label="Traditional background music controls"
    >
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause Traditional Music' : 'Play Traditional Music'}
        className="font-ui flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#801B40] to-[#C52C72] px-3 py-1.5 text-xs font-semibold text-[#FFF8E7] shadow-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8E7A1] sm:px-3.5"
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
        <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play Music'}</span>
        {isPlaying && !isMuted ? (
          <span className="flex h-3 items-end gap-[2px] sm:hidden" aria-hidden="true">
            <span className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#F8E7A1]" style={{ animationDelay: '0ms' }} />
            <span className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#F8E7A1]" style={{ animationDelay: '220ms' }} />
            <span className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#F8E7A1]" style={{ animationDelay: '440ms' }} />
          </span>
        ) : null}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        title={isMuted ? 'Unmute' : 'Mute'}
        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF37] bg-[#FFF8E7] text-[#064E3B] transition hover:bg-[#F8E7A1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8E7A1] sm:h-8 sm:w-8"
      >
        {isMuted ? <VolumeX className="h-3.5 w-3.5 text-[#801B40]" /> : <Volume2 className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
