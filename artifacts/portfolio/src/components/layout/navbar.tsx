import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Me" },
    { href: "/music", label: "Music" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-pink-100">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-center">
        <ul className="flex items-center space-x-8">
          {links.map((link) => {
            const isActive = location === link.href;
            return (
              <li key={link.href}>
                <Link href={link.href}>
                  <div 
                    className="relative px-2 py-1 cursor-pointer transition-colors"
                    data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <span className={`font-serif text-sm md:text-base ${isActive ? "text-primary font-medium" : "text-muted-foreground hover:text-primary transition-colors"}`}>
                      {link.label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute -bottom-[10px] left-0 right-0 h-[2px] bg-primary rounded-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
