import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Calendar, Trophy, Lightbulb, Zap, Heart, Car, MessageCircle, Battery } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Multipurpose IoT Vending Machine",
      status: "Published Dec 2024",
      description: "Smart vending solution with IoT connectivity, remote monitoring, and automated inventory management",
      icon: <Zap className="h-6 w-6" />,
      type: "Published"
    },
    {
      title: "IoT-Based Smart Gas Stove", 
      status: "Published Dec 2024",
      description: "Safety-enhanced cooking system with automated gas control and remote monitoring capabilities",
      icon: <Lightbulb className="h-6 w-6" />,
      type: "Published"
    },
    {
      title: "Adaptive Infant Care System",
      status: "Capstone Project",
      description: "AI-powered healthcare monitoring system for infant care with real-time health tracking",
      icon: <Heart className="h-6 w-6" />,
      type: "Capstone"
    },
    {
      title: "Edge AI Video Analytics Accelerator",
      status: "Capstone Project", 
      description: "High-performance edge computing solution for real-time video processing and analytics",
      icon: <Trophy className="h-6 w-6" />,
      type: "Capstone"
    },
    {
      title: "Voxify – Emotionally Intelligent AI Chatbot",
      status: "Research Project",
      description: "Advanced conversational AI with emotional intelligence and natural language processing",
      icon: <MessageCircle className="h-6 w-6" />,
      type: "Research"
    },
    {
      title: "Analog Frontend for EV Battery Management",
      status: "Industry Project",
      description: "Precision analog circuitry for electric vehicle battery monitoring and management systems",
      icon: <Battery className="h-6 w-6" />,
      type: "Industry"
    }
  ];

  const hackathon = {
    title: "Health Spark – Ideathon 2024",
    date: "23rd October 2024",
    description: "A 16-hour innovation sprint hosted in partnership with CICS and IEEE RAS Society. Held on IEEE Day, the event brought together interdisciplinary teams to solve health-tech challenges using IoT.",
    icon: <Trophy className="h-6 w-6" />
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Published': return 'bg-accent text-accent-foreground';
      case 'Capstone': return 'bg-secondary text-secondary-foreground';
      case 'Research': return 'bg-primary text-primary-foreground';
      case 'Industry': return 'bg-tech-green text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="projects" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Student Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing innovative solutions developed by our talented students across various domains
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {projects.map((project, index) => (
            <Card key={index} className="project-card group h-full">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="text-accent group-hover:text-secondary transition-colors duration-300">
                    {project.icon}
                  </div>
                  <Badge className={getTypeColor(project.type)}>
                    {project.type}
                  </Badge>
                </div>
                <CardTitle className="text-lg leading-tight group-hover:text-secondary transition-colors duration-300">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-accent font-medium">
                  <Calendar className="h-3 w-3" />
                  {project.status}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Hackathon Highlight */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-secondary">
            Event Highlight
          </h3>
          <Card className="tech-card border-accent/20 bg-gradient-card">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="text-accent flex-shrink-0">
                  {hackathon.icon}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                    <h4 className="text-2xl font-bold text-card-foreground">
                      {hackathon.title}
                    </h4>
                    <Badge variant="outline" className="border-accent text-accent w-fit">
                      <Calendar className="h-3 w-3 mr-1" />
                      {hackathon.date}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {hackathon.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;