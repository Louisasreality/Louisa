import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate a network request
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll read it soon.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-xl mx-auto px-6 py-16 space-y-12"
    >
      <div className="text-center space-y-4">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Say Hello</h1>
        <p className="text-muted-foreground font-light">Leave a little note if you'd like.</p>
        <div className="w-12 h-1 bg-primary/40 mx-auto rounded-full" />
      </div>

      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-pink-100 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground">Name</Label>
            <Input 
              id="name" 
              required 
              className="bg-white/50 border-pink-100 focus-visible:ring-pink-300"
              placeholder="Your name"
              data-testid="input-contact-name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground">Email</Label>
            <Input 
              id="email" 
              type="email" 
              required 
              className="bg-white/50 border-pink-100 focus-visible:ring-pink-300"
              placeholder="Your email"
              data-testid="input-contact-email"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message" className="text-foreground">Message</Label>
            <Textarea 
              id="message" 
              required 
              rows={5}
              className="bg-white/50 border-pink-100 focus-visible:ring-pink-300 resize-none"
              placeholder="Write your message here..."
              data-testid="textarea-contact-message"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full rounded-full bg-primary/90 hover:bg-primary text-white shadow-sm"
            disabled={isSubmitting}
            data-testid="button-contact-submit"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
      
      <div className="flex justify-center space-x-6 pt-8">
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Instagram</a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Pinterest</a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Tumblr</a>
      </div>
    </motion.div>
  );
}
