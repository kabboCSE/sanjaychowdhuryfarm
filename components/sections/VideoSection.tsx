"use client";

import * as React from "react";
import { Pause, Play, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function VideoSection() {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(false);

  const togglePlay = React.useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const toggleMute = React.useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const handleFullscreen = React.useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  }, []);

  // Auto-pause when video scrolls out of viewport
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="video" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="ভিডিও পরিচিতি"
          title="দেখুন ইন্ডিয়ান সম্পা কাটারির মাঠ ও বাম্পার ফলন"
          subtitle="ভিডিওটি প্লে করে সরাসরি দেখে নিন আমাদের আসল ইন্ডিয়ান সম্পা কাটারি ধান বীজের গুণমান ও সোনালি ফসল।"
        />

        <div
          ref={containerRef}
          className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-2xl sm:p-4"
        >
          <div className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
            <video
              ref={videoRef}
              src="/videos/sompa-katari.mp4"
              poster="/images/hero-2.jpeg"
              preload="metadata"
              playsInline
              controls
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              className="h-full w-full object-cover"
            >
              আপনার ব্রাউজার ভিডিও প্লেব্যাক সমর্থন করে না।
            </video>

            {/* Center Play Button Overlay when paused */}
            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="ভিডিও চালু করুন"
                className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-black/35 transition-colors hover:bg-black/45"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#2E7D32] text-white shadow-2xl ring-8 ring-white/25 transition-transform duration-200 hover:scale-110 dark:bg-[#4CAF50] dark:text-[#0F1A12]">
                  <Play className="ml-1 h-9 w-9 fill-current" />
                </span>
              </button>
            )}
          </div>

          {/* Dedicated Play/Pause Control Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--surface-alt)] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "ভিডিও পজ করুন" : "ভিডিও প্লে করুন"}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[var(--primary-hover)] dark:text-[#0F1A12]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4 fill-current" />
                    পজ করুন (Pause)
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    চালু করুন (Play)
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "শব্দ চালু করুন" : "শব্দ বন্ধ করুন"}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="ফুলস্ক্রিন করুন"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs font-medium text-[var(--muted)] sm:text-sm">
              ইন্ডিয়ান সম্পা কাটারি · FARM : M/S. SANJAY CHOWDHURY
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
