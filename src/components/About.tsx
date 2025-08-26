import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const skills = [
    "C", "C++", "Java", "Python", "JavaScript", "React.js", 
    "Node.js", "Express.js", "HTML/CSS", "MySQL", "MongoDB", 
    "GitHub", "Postman"
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About <span className="hero-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              I am <span className="text-primary font-semibold">Abhishek Patwal</span>, 
              a final-year B.Tech CSE student at Graphic Era University (2022–2026). 
              My interests lie in <span className="text-primary font-semibold">Web Development</span> and{" "}
              <span className="text-primary font-semibold">Machine Learning</span>, 
              and I aim to build impactful software solutions that solve real-world problems.
            </p>

            <Card className="portfolio-card mb-8">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <GraduationCap className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold text-foreground">Education</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-foreground font-medium">Bachelor of Technology</p>
                  <p className="text-muted-foreground">Computer Science & Engineering</p>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>Graphic Era University, Dehradun</span>
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>2022 – 2026</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="animate-slide-up">
            <Card className="portfolio-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-6">
                  Technical Skills
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <span
                      key={skill}
                      className="tech-badge"
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animation: "fade-in 0.6s ease-out forwards"
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;