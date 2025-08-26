import { Heart, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h3 className="text-2xl font-bold hero-gradient mb-4">Abhishek Patwal</h3>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Building innovative solutions through code and creativity.
          </p>
          
          <div className="flex items-center justify-center gap-6 mb-8">
            <a
              href="https://github.com/Abhishek00013"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors duration-200 hover-glow"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/abhishekpatwal"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors duration-200 hover-glow"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
          
          <div className="flex items-center justify-center text-muted-foreground text-sm">
            <span>Designed with</span>
            <Heart className="h-4 w-4 text-primary mx-2 animate-pulse" />
            <span>by Abhishek Patwal.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;