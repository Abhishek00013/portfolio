import { ArrowDown, Github, Linkedin, Mail, Code, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import abhishekPortrait from "@/assets/abhishek-portrait.jpg";

const Hero = () => {
  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById("portfolio");
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-3/4 left-1/2 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating Code Symbols */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 text-primary/20 text-6xl font-mono animate-float">{'{'}</div>
        <div className="absolute top-40 right-20 text-primary/20 text-4xl font-mono animate-float" style={{ animationDelay: '0.5s' }}>{'</>'}</div>
        <div className="absolute bottom-40 left-40 text-primary/20 text-5xl font-mono animate-float" style={{ animationDelay: '1s' }}>{'[]'}</div>
        <div className="absolute bottom-20 right-40 text-primary/20 text-3xl font-mono animate-float" style={{ animationDelay: '1.5s' }}>{'//'}</div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center">
          <div className="animate-fade-in">
            {/* Enhanced Profile Picture */}
            <div className="relative inline-block mb-8">
              <div className="w-56 h-56 mx-auto relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/60 rounded-full animate-spin-slow"></div>
                <div className="absolute inset-2 bg-background rounded-full"></div>
                <img
                  src={abhishekPortrait}
                  alt="Abhishek Patwal"
                  className="absolute inset-4 w-48 h-48 object-cover rounded-full border-2 border-primary/20 shadow-2xl group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary/20 to-transparent group-hover:from-primary/30 transition-all duration-300"></div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold animate-bounce">
                  <Code className="h-4 w-4 inline mr-1" />
                  Developer
                </div>
              </div>
            </div>
            
            {/* Enhanced Typography */}
            <div className="space-y-6 mb-12">
              <div className="space-y-2">
                <p className="text-primary font-semibold text-lg tracking-wider uppercase">Hello World! I'm</p>
                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight">
                  <span className="block text-foreground">Abhishek</span>
                  <span className="block hero-gradient">Patwal</span>
                </h1>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent h-px"></div>
                <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground leading-relaxed max-w-5xl mx-auto px-4 py-8">
                  Final year <span className="text-primary font-bold">B.Tech CSE</span> student passionate about{" "}
                  <span className="relative">
                    <span className="text-primary font-bold">Web Development</span>
                    <div className="absolute -bottom-1 left-0 right-0 h-2 bg-primary/20 -skew-x-12"></div>
                  </span>{" "}
                  &{" "}
                  <span className="relative">
                    <span className="text-primary font-bold">Machine Learning</span>
                    <div className="absolute -bottom-1 left-0 right-0 h-2 bg-primary/20 skew-x-12"></div>
                  </span>
                  <br />
                  <span className="text-lg text-muted-foreground/80">Aspiring Software Engineer</span>
                </p>
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
              <Button
                onClick={scrollToPortfolio}
                size="lg"
                className="group bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-4 rounded-2xl hover-glow animate-glow-pulse text-lg relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="relative flex items-center">
                  View My Work
                  <ArrowDown className="ml-3 h-6 w-6 group-hover:translate-y-1 transition-transform duration-200" />
                </span>
              </Button>
              
              <Button
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="group border-2 border-primary/50 text-foreground hover:bg-primary hover:text-primary-foreground font-semibold px-10 py-4 rounded-2xl text-lg transition-all duration-300"
              >
                <Download className="mr-3 h-5 w-5 group-hover:translate-y-1 transition-transform duration-200" />
                Get Resume
              </Button>
            </div>

            {/* Enhanced Social Links */}
            <div className="flex items-center justify-center gap-6 mb-16">
              <div className="text-muted-foreground text-sm font-medium">Connect with me</div>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Abhishek00013"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-2xl bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-glow hover:scale-110"
                >
                  <Github className="h-6 w-6" />
                </a>
                <a
                  href="https://linkedin.com/in/abhishekpatwal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-2xl bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-glow hover:scale-110"
                >
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* Animated Scroll Indicator */}
            <div className="animate-bounce">
              <div className="flex flex-col items-center space-y-2">
                <div className="text-muted-foreground text-sm font-medium">Scroll to explore</div>
                <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
                  <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;