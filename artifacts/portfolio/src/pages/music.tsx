import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const animes = [
  {
    title: "Vinland Saga",
    tag: "revenge & redemption",
    description: "A story about war, loss, and what it truly means to be strong. Thorfinn lives rent-free in my head.",
    openingTitle: "MUKANJYO",
    artist: "Survive Said The Prophet",
    src: "/audio/vinland-saga-op.mp3",
    color: "#c0392b",
  },
  {
    title: "Bleach",
    tag: "soul reapers & chaos",
    description: "The vibes, the fights, the characters — Bleach is iconic and I will not hear otherwise. Ichigo era forever.",
    openingTitle: "Asterisk",
    artist: "Orange Range",
    src: "/audio/bleach-op.mp3",
    color: "#6c3483",
  },
  {
    title: "Nana",
    tag: "love & heartbreak",
    description: "The most real, gut-wrenching anime about friendship and growing up. Nana Osaki is everything.",
    openingTitle: "A Little Pain",
    artist: "Olivia Lufkin",
    src: "/audio/nana-op.mp3",
    color: "#c0392b",
  },
];

function formatTime(seconds: number) {
  if (!isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function AnimeCard({ anime, index, currentlyPlaying, onPlay }: {
  anime: typeof animes[0];
  index: number;
  currentlyPlaying: number | null;
  onPlay: (index: number) => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const isPlaying = currentlyPlaying === index;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime);
    setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) setDuration(audioRef.current.duration);
  };

  const handleEnded = () => {
    setProgress(0);
    setCurrentTime(0);
    onPlay(-1);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  };

  return (
    <motion.div
      key={anime.title}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.5 }}
      className="bg-white/60 backdrop-blur-sm rounded-2xl border border-pink-100 hover:border-pink-200 transition-colors shadow-sm overflow-hidden"
      data-testid={`card-anime-${index}`}
    >
      <audio
        ref={audioRef}
        src={anime.src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        preload="metadata"
      />

      <div className="p-5 flex items-center gap-4">
        {/* Play/Pause button */}
        <button
          onClick={() => onPlay(isPlaying ? -1 : index)}
          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 shadow-md"
          style={{ background: "linear-gradient(135deg, #f472b6, #ec4899)" }}
          data-testid={`btn-play-${index}`}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
              <rect x="3" y="2" width="3.5" height="12" rx="1" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
              <polygon points="4,2 14,8 4,14" />
            </svg>
          )}
        </button>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1 flex-wrap">
            <div>
              <p className="font-serif text-foreground text-base leading-tight">{anime.openingTitle}</p>
              <p className="text-xs text-muted-foreground">{anime.artist} &mdash; {anime.title} OP</p>
            </div>
            <span className="text-xs bg-pink-50 text-pink-500 border border-pink-100 px-2.5 py-0.5 rounded-full whitespace-nowrap">{anime.tag}</span>
          </div>

          {/* Progress bar */}
          <div
            className="relative h-1.5 bg-pink-100 rounded-full mt-2.5 cursor-pointer group"
            onClick={handleSeek}
            data-testid={`progress-${index}`}
          >
            <div
              className="h-full bg-gradient-to-r from-pink-300 to-pink-500 rounded-full transition-all duration-100 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-pink-500 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Times */}
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-muted-foreground">{formatTime(currentTime)}</span>
            <span className="text-[10px] text-muted-foreground">{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="px-5 pb-4 pt-0">
        <p className="text-xs text-muted-foreground leading-relaxed italic border-t border-pink-50 pt-3">{anime.description}</p>
      </div>
    </motion.div>
  );
}

export default function Music() {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<number | null>(null);

  const handlePlay = (index: number) => {
    setCurrentlyPlaying(index === -1 ? null : index);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto px-6 py-16 space-y-10"
    >
      <div className="text-center space-y-4">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">My Favorite Anime</h1>
        <p className="text-muted-foreground font-light">The shows that live in my heart permanently.</p>
        <div className="w-12 h-1 bg-primary/40 mx-auto rounded-full" />
      </div>

      <div className="space-y-4">
        {animes.map((anime, i) => (
          <AnimeCard
            key={anime.title}
            anime={anime}
            index={i}
            currentlyPlaying={currentlyPlaying}
            onPlay={handlePlay}
          />
        ))}
      </div>

      <div className="p-6 bg-pink-50/50 rounded-2xl border border-pink-100 text-center space-y-2">
        <h2 className="font-serif text-xl text-foreground">Why Anime?</h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
          Anime tells stories no other medium quite can — raw emotion, stunning art, and characters who feel like old friends. These three are my forever favorites.
        </p>
      </div>
    </motion.div>
  );
}
