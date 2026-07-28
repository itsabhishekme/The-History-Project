"use client";

import { useRef, useState, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
} from "lucide-react";

interface VideoPlayerProps {
  title?: string;
  src?: string;
  poster?: string;
  autoPlay?: boolean;
  controls?: boolean;
}

export default function VideoPlayer({
  title = "Featured Documentary",
  src = "/videos/documentary.mp4",
  poster = "/images/documentary-poster.jpg",
  autoPlay = false,
  controls = false,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;

    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  const restartVideo = () => {
    if (!videoRef.current) return;

    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setPlaying(true);
  };

  const updateProgress = () => {
    if (!videoRef.current) return;

    const current = videoRef.current.currentTime;
    const total = videoRef.current.duration;

    setCurrentTime(current);
    setDuration(total);

    if (total > 0) {
      setProgress((current / total) * 100);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;

    const value = Number(e.target.value);

    videoRef.current.currentTime =
      (value / 100) * videoRef.current.duration;

    setProgress(value);
  };

  const toggleFullscreen = async () => {
    if (!videoRef.current) return;

    if (!document.fullscreenElement) {
      await videoRef.current.requestFullscreen();
      setFullscreen(true);
    } else {
      await document.exitFullscreen();
      setFullscreen(false);
    }
  };

  const formatTime = (time: number) => {
    if (!time || Number.isNaN(time)) return "00:00";

    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);

    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  return (
    <section className="w-full rounded-2xl overflow-hidden bg-zinc-950 shadow-2xl border border-zinc-800">
      <div className="relative">
        <video
          ref={videoRef}
          className="w-full aspect-video"
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          controls={controls}
          onTimeUpdate={updateProgress}
          onLoadedMetadata={updateProgress}
        />

        {!controls && (
          <>
            <button
              onClick={togglePlay}
              className="absolute inset-0 m-auto h-20 w-20 rounded-full bg-black/60 text-white flex items-center justify-center hover:scale-110 transition"
            >
              {playing ? (
                <Pause size={38} />
              ) : (
                <Play size={38} className="ml-1" />
              )}
            </button>

            <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-md p-4">
              <h2 className="text-white font-semibold text-lg mb-3">
                {title}
              </h2>

              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={handleSeek}
                className="w-full cursor-pointer"
              />

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="text-white hover:text-yellow-400"
                  >
                    {playing ? (
                      <Pause size={22} />
                    ) : (
                      <Play size={22} />
                    )}
                  </button>

                  <button
                    onClick={restartVideo}
                    className="text-white hover:text-yellow-400"
                  >
                    <RotateCcw size={20} />
                  </button>

                  <button
                    onClick={toggleMute}
                    className="text-white hover:text-yellow-400"
                  >
                    {muted ? (
                      <VolumeX size={22} />
                    ) : (
                      <Volume2 size={22} />
                    )}
                  </button>

                  <span className="text-sm text-gray-300">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <button
                  onClick={toggleFullscreen}
                  className="text-white hover:text-yellow-400"
                >
                  {fullscreen ? (
                    <Minimize size={22} />
                  ) : (
                    <Maximize size={22} />
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}