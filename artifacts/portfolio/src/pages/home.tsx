import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-rose-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative mb-8 group">
          <div className="absolute inset-0 bg-primary/30 rounded-full filter blur-2xl transform group-hover:scale-110 transition-transform duration-700 ease-out" />
          <motion.img 
            src="/bunny.png" 
            alt="Sonny Angel Bunny" 
            className="w-64 h-64 md:w-72 md:h-72 object-contain relative z-10 drop-shadow-[0_0_20px_rgba(255,182,193,0.6)]"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-medium tracking-tight">
            a soft little world.
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto font-light">
            Welcome to my digital diary. Stay a while, have some tea, and look around.
          </p>
          
          <div className="pt-6 flex justify-center gap-4">
            <Link href="/about">
              <Button variant="default" className="rounded-full px-8 bg-primary/90 hover:bg-primary text-white shadow-[0_0_15px_rgba(244,114,182,0.3)] transition-all" data-testid="btn-home-about">
                Enter Diary
              </Button>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
