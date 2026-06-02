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
            {/* Placeholder for an image - using CSS to create a soft placeholder */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-100 to-white flex items-center justify-center">
              <span className="font-serif text-pink-300 italic text-xl">self portrait</span>
            </div>
          </div>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Hi there, I'm so glad you found your way here. This space is a little collection of everything that makes my heart feel full.
            </p>
            <p>
              I spend most of my days surrounded by soft blankets, sipping on floral teas, and collecting small, beautiful things that bring me joy — like Sonny Angels, vintage ribbons, and delicate stationery.
            </p>
            <p>
              My aesthetic is somewhere between a sunny spring morning and a cozy bedroom lit only by fairy lights. I believe in romanticizing the everyday, finding magic in the mundane, and wearing pink no matter the season.
            </p>
            <div className="pt-4 space-y-2">
              <h3 className="font-serif text-foreground text-xl">Current loves:</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Matcha lattes with honey</li>
                <li>Pressed flowers</li>
                <li>Overcast afternoons</li>
                <li>Ribbons tied on everything</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
