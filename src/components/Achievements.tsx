import { Trophy, Award, Users, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Achievements = () => {
  const achievements = [
    {
      icon: <Trophy className="h-8 w-8 text-primary" />,
      title: "Smart India Hackathon 2024",
      subtitle: "Top 5 Team Finalist",
      description: "Selected among the Top 5 teams out of 500+ participants in Smart India Hackathon 2024 Final @ IIT Tirupati",
      highlight: "Top 5 / 500+",
      color: "from-yellow-500/20 to-orange-500/20"
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "JP Morgan Code for Good 2024",
      subtitle: "Top 200 Participant",
      description: "Selected among the Top 200 participants from 53,000+ applicants in JP Morgan Code for Good 2024 Hackathon @ Bangalore",
      highlight: "Top 200 / 53,000+",
      color: "from-blue-500/20 to-purple-500/20"
    }
  ];

  const stats = [
    { number: "500+", label: "Teams Competed Against", icon: <Users className="h-6 w-6" /> },
    { number: "53K+", label: "Total Applicants", icon: <Target className="h-6 w-6" /> },
    { number: "2024", label: "Year of Excellence", icon: <Award className="h-6 w-6" /> }
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Key <span className="hero-gradient">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Recognition and accomplishments that showcase my dedication to excellence in technology and innovation.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="portfolio-card text-center">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4 text-primary">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <Card 
              key={index} 
              className="portfolio-card overflow-hidden"
              style={{
                animationDelay: `${index * 0.2}s`,
                animation: "slide-up 0.6s ease-out forwards"
              }}
            >
              <CardContent className="p-8">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${achievement.color} rounded-bl-full opacity-50`}></div>
                <div className="relative">
                  <div className="flex items-center mb-4">
                    {achievement.icon}
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-foreground">{achievement.title}</h3>
                      <p className="text-primary font-semibold">{achievement.subtitle}</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {achievement.description}
                  </p>
                  
                  <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full">
                    <span className="text-primary font-bold text-lg">{achievement.highlight}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;