import { motion } from "framer-motion";

const songs = [
  { title: "Strawberry Blond", artist: "Mitski", mood: "picnic in the park" },
  { title: "Lover", artist: "Taylor Swift", mood: "fairy lights" },
  { title: "Sunday Kind of Love", artist: "Kacey Musgraves", mood: "lazy mornings" },
  { title: "Moon Song", artist: "Phoebe Bridgers", mood: "late night thoughts" },
  { title: "We Fell in Love in October", artist: "girl in red", mood: "crisp air" },
  { title: "Sofia", artist: "Clairo", mood: "dancing in the bedroom" },
];

export default function Music() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto px-6 py-16 space-y-12"
    >
      <div className="text-center space-y-4">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Current Rotation</h1>
        <p className="text-muted-foreground font-light">Songs that sound like the color pink.</p>
        <div className="w-12 h-1 bg-primary/40 mx-auto rounded-full" />
      </div>

      <div className="grid gap-4">
        {songs.map((song, i) => (
          <motion.div
            key={song.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="flex items-center p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-pink-100 hover:border-pink-300 transition-colors shadow-sm group"
          >
            <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-400 mr-4 group-hover:scale-105 transition-transform font-serif italic text-lg">
              m
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-foreground">{song.title}</h3>
              <p className="text-sm text-muted-foreground">{song.artist}</p>
            </div>
            <div className="hidden sm:block">
              <span className="text-xs bg-pink-50 text-pink-600 px-3 py-1 rounded-full border border-pink-100">
                {song.mood}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 p-8 bg-pink-50/50 rounded-2xl border border-pink-100 text-center space-y-4">
        <h2 className="font-serif text-2xl text-foreground">Moodboard</h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          Soft vocals, acoustic guitars, synth-pop dreams, and lyrics that feel like a warm hug.
        </p>
      </div>
    </motion.div>
  );
}
