"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Generates an optional, ultra-subtle courtyard room-tone atmosphere
 * using native Web Audio API filtered pink noise (zero external audio files).
 * Defaults strictly to OFF until clicked by the visitor.
 */
export function SpatialAudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const toggleSound = async () => {
    try {
      if (!ctxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;

        const ctx = new AudioCtx();
        const bufferSize = ctx.sampleRate * 4;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = buffer.getChannelData(0);

        // Pink noise synthesis (Paul Kellet's refined filter)
        let b0 = 0;
        let b1 = 0;
        let b2 = 0;
        let b3 = 0;
        let b4 = 0;
        let b5 = 0;
        let b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
          b6 = white * 0.115926;
        }

        const noiseSource = ctx.createBufferSource();
        noiseSource.buffer = buffer;
        noiseSource.loop = true;

        // Warm acoustic stone-room lowpass
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 280;
        filter.Q.value = 0.6;

        // Gentle architectural breeze LFO modulating cutoff frequency
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.08;
        lfoGain.gain.value = 95;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

        noiseSource.connect(filter);
        filter.connect(masterGain);
        masterGain.connect(ctx.destination);
        noiseSource.start();

        ctxRef.current = ctx;
        gainRef.current = masterGain;
      }

      const ctx = ctxRef.current;
      const gain = gainRef.current;
      if (!ctx || !gain) return;

      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      const now = ctx.currentTime;
      if (isPlaying) {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
        gain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
        setIsPlaying(false);
      } else {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.7);
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Mute ambient spatial soundscape" : "Play ambient spatial soundscape"}
      className="no-print fixed bottom-3.5 left-6 sm:left-8 md:left-12 lg:left-16 z-30 hidden sm:inline-flex items-center gap-2 px-2.5 py-1 bg-[#F3F0EA]/90 backdrop-blur-sm border border-[var(--hairline)] text-[#161514] hover:border-[#7A6A53] transition-colors cursor-pointer"
    >
      <span
        aria-hidden="true"
        className={`w-1.5 h-1.5 transition-colors ${
          isPlaying ? "bg-[#7A6A53] animate-pulse" : "bg-[#625D55]/45"
        }`}
      />
      <span className="font-ledger text-[10px] tracking-[0.14em] uppercase">
        SOUND: {isPlaying ? "ON" : "OFF"}
      </span>
    </button>
  );
}
