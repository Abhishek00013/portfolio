import { ExternalLink, Github, Code2, Brain, Database, Shield, Calculator, FileText, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Portfolio = () => {
  const projects = [
    {
      title: "AetherNet-DRFS",
      description: "Decentralized redundant file system with erasure coding and self-healing capabilities for distributed storage.",
      techStack: ["Node.js", "Express.js"],
      icon: <Database className="h-6 w-6" />,
      category: "Backend System",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Compiler Visualizer",
      description: "Interactive web-based compiler phase visualizer helping students understand compilation processes.",
      techStack: ["C", "React.js", "Data Structures", "Algorithms"],
      icon: <Code2 className="h-6 w-6" />,
      category: "Web Application",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "Movie Recommendation System",
      description: "Personalized movie recommendations using NLP techniques on a dataset of 5000+ movies.",
      techStack: ["NLP", "Python", "Streamlit", "Machine Learning"],
      icon: <Brain className="h-6 w-6" />,
      category: "Machine Learning",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Handwritten Character Recognition",
      description: "CNN-based character recognition system using EMNIST dataset achieving 87% accuracy.",
      techStack: ["CNN", "Python", "TensorFlow", "Image Processing"],
      icon: <FileText className="h-6 w-6" />,
      category: "Deep Learning",
      gradient: "from-orange-500/20 to-red-500/20"
    },
    {
      title: "Credit Card Fraud Detection",
      description: "Machine learning model for fraud detection on highly imbalanced dataset with advanced preprocessing.",
      techStack: ["ML", "Python", "Scikit-learn", "Data Analysis"],
      icon: <Shield className="h-6 w-6" />,
      category: "Machine Learning",
      gradient: "from-indigo-500/20 to-blue-500/20"
    },
    {
      title: "BigInteger Library in C",
      description: "Custom arbitrary precision arithmetic library implemented with linked list representation.",
      techStack: ["C", "Data Structures", "Algorithms", "Memory Management"],
      icon: <Calculator className="h-6 w-6" />,
      category: "Programming",
      gradient: "from-yellow-500/20 to-orange-500/20"
    },
    {
      title: "LSTM Toxic Comment Classifier",
      description: "Custom LSTM model for toxic comment classification using TensorFlow/Keras with advanced preprocessing.",
      techStack: ["LSTM", "TensorFlow", "Keras"],
      icon: <MessageCircle className="h-6 w-6" />,
      category: "Deep Learning",
      gradient: "from-teal-500/20 to-green-500/20"
    }
  ];

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            My <span className="hero-gradient">Portfolio</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A collection of projects showcasing my expertise in web development, machine learning, and system design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="portfolio-card overflow-hidden h-full"
              style={{
                animationDelay: `${index * 0.1}s`,
                animation: "fade-in 0.6s ease-out forwards"
              }}
            >
              <CardContent className="p-6 h-full flex flex-col">
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${project.gradient} rounded-bl-full opacity-60`}></div>
                
                <div className="relative flex-grow">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary mr-3">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{project.title}</h3>
                      <p className="text-sm text-primary font-medium">{project.category}</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-badge text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3 mt-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-primary/20 hover:bg-primary hover:text-primary-foreground"
                    asChild
                  >
                    <a
                      href="https://github.com/Abhishek00013"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                  {/* Demo button commented out - no demos available yet */}
                  {/* <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 hover:bg-muted"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Demo
                  </Button> */}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;