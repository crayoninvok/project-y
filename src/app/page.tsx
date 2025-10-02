"use client";

import { useState, useEffect, useRef } from "react";
import {
  Heart,
  Calendar,
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  X,
} from "lucide-react";

// Spotify-style Letter Popup Component
function LetterPopup({ onClose }: { onClose: () => void }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isVisible && !isClosing ? "bg-black/90 backdrop-blur-sm" : "bg-black/0"
      }`}
      onClick={handleClose}
    >
      <div
        className={`relative bg-gradient-to-b from-zinc-900 via-zinc-800 to-black rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto transition-all duration-500 transform border border-zinc-700 ${
          isVisible && !isClosing
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-95 opacity-0 translate-y-8"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Spotify style */}
        <div className="sticky top-0 bg-gradient-to-b from-rose-600 to-rose-700 p-6 md:p-8 rounded-t-lg">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center backdrop-blur-sm transition-all hover:scale-110"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-rose-800 rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-8 h-8 text-white fill-white animate-pulse" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-rose-100 font-semibold">
                Tolong Dibaca Yaa
              </p>
              <h1 className="text-3xl md:text-4xl font-black text-white">
                A Message For My Soulmate
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-rose-100">
            <Heart className="w-4 h-4 fill-rose-100" />
            <span className="font-semibold">From the heart</span>
            <span className="mx-2">•</span>
            <span>This Time</span>
          </div>
        </div>

        {/* Content Area - Spotify dark theme */}
        <div className="p-6 md:p-8 text-gray-100">
          {/* Letter greeting */}
          <div className="mb-8 pb-6 border-b border-zinc-700">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Hallo Yustia,
            </h2>
            <p className="text-sm text-gray-400">
              Proposal Perizinan Jika Boleh
            </p>
          </div>

          {/* Letter body - CUSTOMIZE YOUR MESSAGE HERE */}
          <div className="space-y-6 text-gray-200 leading-relaxed">
            <p className="text-base md:text-lg">
              Maaf yaa yus aku ga pandai nulis juga ga pandai rangkai kata kata tapi aku pandai ini hehehe.
              Sebelumnya aku juga mau minta maaf yaa karena perasaan aku.
            </p>

            <p className="text-base md:text-lg">
              You are my sunshine on cloudy days, my comfort in difficult times,
              and my greatest joy in life. The way you smile, the sound of your
              laughter, and the warmth of your embrace make every single day
              worth living.
            </p>

            <p className="text-base md:text-lg">
              This countdown represents not just the days until our anniversary,
              but each precious moment I get to spend thinking about you,
              dreaming about our future together, and falling even more deeply
              in love with you.
            </p>

            <div className="bg-zinc-800/50 rounded-lg p-6 border border-zinc-700 my-6">
              <p className="text-lg md:text-xl font-semibold text-rose-400 text-center">
                I love you more than words could ever express, today and always.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-700 text-right">
              <p className="text-gray-400 mb-1">Forever Yours,</p>
              <p className="text-xl md:text-2xl font-bold text-white">
                [Your Name]
              </p>
            </div>
          </div>

          {/* Action button */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleClose}
              className="px-8 py-3 bg-white hover:bg-gray-100 text-black font-bold rounded-full transition-all hover:scale-105 shadow-lg"
            >
              Continue to Countdown
            </button>
          </div>

          {/* Decorative hearts at bottom */}
          <div className="flex justify-center gap-3 mt-8">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 text-rose-500 fill-rose-500 animate-pulse`}
                style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: "2s",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Home Component
export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showLetter, setShowLetter] = useState(true);
  const [showStartScreen, setShowStartScreen] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setMounted(true);

    const anniversaryDate = new Date();
    anniversaryDate.setDate(anniversaryDate.getDate() + 30);
    anniversaryDate.setHours(0, 0, 0, 0);

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = anniversaryDate.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-play music when component mounts
  useEffect(() => {
    if (mounted && audioRef.current && !showStartScreen) {
      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log("Autoplay prevented:", error);
            setIsPlaying(false);
          });
      }
    }
  }, [mounted, showStartScreen]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleStartExperience = () => {
    setShowStartScreen(false);
    // Start playing music after user interaction
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((error) => console.log("Play error:", error));
    }
  };

  if (!mounted) {
    return null;
  }

  const anniversaryDate = new Date();
  anniversaryDate.setDate(anniversaryDate.getDate() + 30);
  const formattedDate = anniversaryDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Letter Popup - Shows on page load */}
      {showLetter && <LetterPopup onClose={() => setShowLetter(false)} />}

      <audio ref={audioRef} loop>
        <source src="/Feast-Tarot.mp3" type="audio/mpeg" />
      </audio>

      {/* Main Content */}
      <div className="pb-32">
        {/* Hero Section with Gradient */}
        <div className="relative bg-gradient-to-b from-rose-800 via-rose-900 to-black pt-16 px-4 md:px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-end">
              {/* Album Cover */}
              <div className="w-60 h-60 md:w-64 md:h-64 flex-shrink-0 shadow-2xl">
                <img
                  src="/iyus.jpg"
                  alt="Album Cover"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Track Info */}
              <div className="flex-1 pb-4">
                <p className="text-sm font-bold uppercase mb-2">Countdown</p>
                <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-6">
                  Our Anniversary
                </h1>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{formattedDate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          {/* Controls Section */}
          <div className="mb-8">
            <div className="flex items-center gap-6 mb-6">
              <button
                onClick={togglePlay}
                className="w-14 h-14 bg-green-500 hover:bg-green-400 hover:scale-105 rounded-full flex items-center justify-center shadow-lg transition-all"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-black fill-black" />
                ) : (
                  <Play className="w-6 h-6 text-black fill-black ml-1" />
                )}
              </button>
              <button className="w-8 h-8 text-gray-400 hover:text-white transition-colors">
                <Heart className="w-full h-full" />
              </button>
            </div>
          </div>

          {/* Countdown Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              Time Until Our Special Day
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-zinc-900 hover:bg-zinc-800 transition-colors rounded-lg p-6">
                <div className="text-5xl font-bold text-green-400 mb-2">
                  {timeLeft.days}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Days
                </div>
              </div>

              <div className="bg-zinc-900 hover:bg-zinc-800 transition-colors rounded-lg p-6">
                <div className="text-5xl font-bold text-green-400 mb-2">
                  {timeLeft.hours}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Hours
                </div>
              </div>

              <div className="bg-zinc-900 hover:bg-zinc-800 transition-colors rounded-lg p-6">
                <div className="text-5xl font-bold text-green-400 mb-2">
                  {timeLeft.minutes}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Minutes
                </div>
              </div>

              <div className="bg-zinc-900 hover:bg-zinc-800 transition-colors rounded-lg p-6">
                <div className="text-5xl font-bold text-green-400 mb-2">
                  {timeLeft.seconds}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Seconds
                </div>
              </div>
            </div>
          </div>

          {/* Message Section */}
          <div>
            <h2 className="text-xl font-bold mb-3">About</h2>
            <p className="text-gray-400 leading-relaxed">
              Counting down to our special day 💕 Every moment with you is a
              treasure. This countdown marks the days, hours, minutes, and
              seconds until we celebrate another beautiful milestone together.
            </p>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Player Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 px-4 py-3">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex items-center justify-between gap-4">
            {/* Currently Playing */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="relative w-14 h-14 flex-shrink-0">
                <div
                  className={`w-full h-full rounded ${
                    isPlaying ? "animate-spin" : ""
                  }`}
                  style={{
                    animationDuration: "8s",
                    animationTimingFunction: "linear",
                  }}
                >
                  <img
                    src="/iyus.jpg"
                    alt="Now Playing"
                    className="w-full h-full object-cover rounded"
                  />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full border border-gray-800"></div>
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-white truncate">
                  Our Anniversary
                </div>
                <div className="text-xs text-gray-400 truncate">Countdown</div>
              </div>
              <button className="text-gray-400 hover:text-white transition-colors flex-shrink-0">
                <Heart className="w-4 h-4" />
              </button>
            </div>

            {/* Center Controls */}
            <div className="hidden md:flex flex-col items-center gap-2 flex-1 max-w-2xl">
              <div className="flex items-center gap-4">
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Shuffle className="w-4 h-4" />
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  onClick={togglePlay}
                  className="w-8 h-8 bg-white hover:scale-105 rounded-full flex items-center justify-center transition-transform"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-black fill-black" />
                  ) : (
                    <Play className="w-4 h-4 text-black fill-black ml-0.5" />
                  )}
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <SkipForward className="w-5 h-5" />
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Repeat className="w-4 h-4" />
                </button>
              </div>
              <div className="w-full flex items-center gap-2">
                <span className="text-xs text-gray-400">0:00</span>
                <div className="flex-1 h-1 bg-zinc-700 rounded-full">
                  <div className="h-full bg-white rounded-full w-0"></div>
                </div>
                <span className="text-xs text-gray-400">3:45</span>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 flex-1 justify-end">
              <button
                onClick={toggleMute}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>
              <div className="hidden md:block w-24 h-1 bg-zinc-700 rounded-full">
                <div className="h-full bg-white rounded-full w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
