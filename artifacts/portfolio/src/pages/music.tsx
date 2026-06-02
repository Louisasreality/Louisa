import { motion } from "framer-motion";

const animes = [
  {
    title: "Vinland Saga",
    tag: "revenge & redemption",
    description: "A story about war, loss, and what it truly means to be strong. Thorfinn lives rent-free in my head.",
    openingTitle: "MUKANJYO — Survive Said The Prophet",
    youtubeId: "l5wAdQ-UkWY",
  },
  {
    title: "Bleach",
    tag: "soul reapers & chaos",
    description: "The vibes, the fights, the characters — Bleach is iconic and I will not hear otherwise. Ichigo era forever.",
    openingTitle: "Asterisk — Orange Range",
    youtubeId: "wW9TwZdWpjw",
  },
  {
    title: "Nana",
    tag: "love & heartbreak",
    description: "The most real, gut-wrenching anime about friendship and growing up. Nana Osaki is everything.",
    openingTitle: "A Little Pain — Olivia Lufkin",
    youtubeId: "-Kc9U_NZr0E",
  },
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
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">My Favorite Anime</h1>
        <p className="text-muted-foreground font-light">The shows that live in my heart permanently.</p>
        <div className="w-12 h-1 bg-primary/40 mx-auto rounded-full" />
      </div>

      <div className="grid gap-8">
        {animes.map((anime, i) => (
          <motion.div
            key={anime.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="bg-white/60 backdrop-blur-sm rounded-2xl border border-pink-100 hover:border-pink-300 transition-colors shadow-sm overflow-hidden"
            data-testid={`card-anime-${i}`}
          >
            <div className="flex items-start gap-5 p-6">
              <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center text-pink-400 font-serif italic text-xl flex-shrink-0">
                {anime.title[0]}
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-foreground text-lg">{anime.title}</h3>
                  <span className="text-xs bg-pink-50 text-pink-600 px-3 py-1 rounded-full border border-pink-100">
                    {anime.tag}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{anime.description}</p>
              </div>
            </div>

            <div className="px-6 pb-6 space-y-2">
              <p className="text-xs font-medium text-pink-400 uppercase tracking-widest pl-1">Opening Theme</p>
              <p className="text-sm text-muted-foreground italic pl-1 mb-3">{anime.openingTitle}</p>
              <div className="relative w-full rounded-xl overflow-hidden border border-pink-100" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${anime.youtubeId}?rel=0&modestbranding=1`}
                  title={`${anime.title} Opening`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  data-testid={`iframe-anime-${i}`}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-8 bg-pink-50/50 rounded-2xl border border-pink-100 text-center space-y-3">
        <h2 className="font-serif text-2xl text-foreground">Why Anime?</h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
          Anime tells stories no other medium quite can — raw emotion, stunning art, and characters who feel like old friends. These three are my forever favorites.
        </p>
      </div>
    </motion.div>
  );
}
