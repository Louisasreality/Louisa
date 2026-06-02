import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto px-6 py-16"
    >
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground">About Me</h1>
          <div className="w-12 h-1 bg-primary/40 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-8 border-white shadow-xl bg-pink-50">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-100 to-white flex items-center justify-center">
              <span className="font-serif text-pink-300 italic text-xl">self portrait</span>
            </div>
          </div>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Hi, I'm <span className="font-medium text-foreground">Louisa</span> — 16 years old and so glad you found your way here. This little corner of the internet is a collection of everything that makes my heart feel full.
            </p>
            <p>
              I was born on <span className="font-medium text-foreground">November 23rd</span>, which I think perfectly explains why I love cozy things — blankets, warm drinks, and soft afternoons.
            </p>
            <p>
              Speaking of warm drinks, I am absolutely obsessed with matcha. Yes, I know — not everyone gets it. People always have opinions about it, but honestly? It's earthy, it's calming, and I will never stop. The matcha girlies understand.
            </p>
            <p>
              My aesthetic lives somewhere between a sunny spring morning and a bedroom lit only by fairy lights. I collect Sonny Angels, press flowers, and tie ribbons on anything that will let me.
            </p>
            <div className="pt-4 space-y-2">
              <h3 className="font-serif text-foreground text-xl">Current loves:</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Matcha (judge me, I dare you)</li>
                <li>Sonny Angel figurines</li>
                <li>Pressed flowers</li>
                <li>Overcast November afternoons</li>
                <li>Ribbons tied on everything</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
